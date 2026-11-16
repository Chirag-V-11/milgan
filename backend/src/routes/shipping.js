const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const authMiddleware = require('../middleware/auth');
const { authenticatedRateLimiter } = require('../middleware/rateLimiter');
const { validate } = require('../middleware/validator');

router.use(authenticatedRateLimiter);

// 1. POST /api/shipping/upload
router.post('/upload', validate('orderUpload'), async (req, res) => {
  try {
    const orderData = req.body;
    
    // 1. Get present year
    const presentYear = new Date().getFullYear();

    // 2. Get product id from orderData.productId (or fallback to a default/cleaned string)
    const rawProductId = orderData.productId || '615df5ef';
    const productIdClean = String(rawProductId).replace(/[^a-zA-Z0-9]/g, '').substring(0, 8) || '615df5ef';
    const prefix = `${presentYear}${productIdClean}`;

    // 3. Find the highest existing sequence number used
    const { data: recentOrders } = await supabase
      .from('orders')
      .select('id')
      .order('created_at', { ascending: false })
      .limit(100);

    let maxSeq = 0;
    if (recentOrders && recentOrders.length > 0) {
      for (const order of recentOrders) {
        const idStr = String(order.id);
        if (idStr.startsWith(prefix)) {
          const suffix = idStr.slice(prefix.length);
          const num = parseInt(suffix, 10);
          if (!isNaN(num) && num > maxSeq) {
            maxSeq = num;
          }
        } else {
          const match = idStr.match(/\d+$/);
          if (match) {
            const num = parseInt(match[0], 10);
            if (!isNaN(num) && num > maxSeq && num < 1000000) {
              maxSeq = num;
            }
          }
        }
      }
    }

    // 4. Also get exact count as baseline
    const { count } = await supabase
      .from('orders')
      .select('*', { count: 'exact', head: true });

    let nextCount = Math.max(maxSeq + 1, (count || 0) + 1, 1);
    let generatedId = `${prefix}${nextCount}`;

    // 5. Ensure uniqueness before attempting insert
    let idExists = true;
    let checkAttempts = 0;
    while (idExists && checkAttempts < 50) {
      const { data: existing } = await supabase
        .from('orders')
        .select('id')
        .eq('id', generatedId)
        .maybeSingle();

      if (!existing) {
        idExists = false;
      } else {
        nextCount++;
        generatedId = `${prefix}${nextCount}`;
        checkAttempts++;
      }
    }

    // 6. Insert order with retry logic for concurrent requests
    let createdOrder = null;
    let insertAttempts = 0;
    const maxInsertAttempts = 5;

    while (!createdOrder && insertAttempts < maxInsertAttempts) {
      const newOrder = {
        id: generatedId,
        customer_name: orderData.customerName,
        phone: orderData.mobile,
        email: orderData.email || 'customer@example.com',
        address: orderData.address,
        pincode: orderData.pincode,
        city: orderData.city,
        state: orderData.state,
        items: orderData.description,
        declared_value: Number(orderData.declaredValue),
        payment_method: orderData.paymentMethod,
        status: 'Pending Booking'
      };

      const { data, error } = await supabase
        .from('orders')
        .insert([newOrder])
        .select()
        .single();

      if (error) {
        if (error.code === '23505' || (error.message && error.message.includes('unique constraint'))) {
          console.warn(`[Duplicate Order ID detected] ${generatedId}, retrying with next counter...`);
          insertAttempts++;
          nextCount++;
          generatedId = `${prefix}${nextCount}`;
          continue;
        }
        console.error('[Supabase Order Insert Error]', error.message);
        throw error;
      }

      createdOrder = data;
    }

    if (!createdOrder) {
      throw new Error('Failed to create order due to concurrent ID collisions. Please try again.');
    }

    // Map to camelCase for frontend compatibility
    const responseOrder = {
      id: createdOrder.id,
      customerName: createdOrder.customer_name,
      phone: createdOrder.phone,
      email: createdOrder.email,
      address: createdOrder.address,
      pincode: createdOrder.pincode,
      city: createdOrder.city,
      state: createdOrder.state,
      items: createdOrder.items,
      declaredValue: createdOrder.declared_value,
      paymentMethod: createdOrder.payment_method,
      status: createdOrder.status,
      createdAt: createdOrder.created_at
    };

    return res.status(200).json({
      success: true,
      message: 'Order registered successfully.',
      awbNumber: '', 
      order: responseOrder
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * @route   GET /api/shipping/orders
 * @desc    Get customer orders (Filter by phone/email or require Admin auth for full list)
 * @access  Public (filtered) / Admin (full list)
 */
router.get('/orders', async (req, res, next) => {
  const { phone, email, id, orderId } = req.query;
  if (!phone && !email && !id && !orderId) {
    return authMiddleware(req, res, () => handleGetOrders(req, res));
  }
  return handleGetOrders(req, res);
});

async function handleGetOrders(req, res) {
  try {
    const { phone, email, id, orderId } = req.query;
    let query = supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (id || orderId) {
      const searchId = (id || orderId).trim();
      query = query.ilike('id', searchId);
    } else if (phone) {
      const digits = phone.replace(/\D/g, '');
      const last10 = digits.slice(-10);
      if (last10.length === 10) {
        query = query.ilike('phone', `%${last10}`);
      } else {
        query = query.eq('phone', phone);
      }
    } else if (email) {
      query = query.ilike('email', email.trim());
    }

    const { data: orders, error } = await query;
    if (error) {
      console.error('[Supabase Orders Fetch Error]', error.message);
      throw error;
    }

    const mappedOrders = (orders || []).map(o => ({
      id: o.id,
      customerName: o.customer_name,
      phone: o.phone,
      email: o.email,
      address: o.address,
      pincode: o.pincode,
      city: o.city,
      state: o.state,
      items: o.items,
      declaredValue: Number(o.declared_value),
      paymentMethod: o.payment_method,
      status: o.status,
      createdAt: o.created_at
    }));

    return res.status(200).json({
      success: true,
      orders: mappedOrders
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}

// 3. PUT /api/shipping/orders/:id/status (Protected - Admin only)
router.put('/orders/:id/status', authMiddleware, validate('orderStatusUpdate'), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const { data: updatedOrder, error } = await supabase
      .from('orders')
      .update({ status: status })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('[Supabase Order Status Update Error]', error.message);
      throw error;
    }

    const responseOrder = {
      id: updatedOrder.id,
      customerName: updatedOrder.customer_name,
      phone: updatedOrder.phone,
      email: updatedOrder.email,
      address: updatedOrder.address,
      pincode: updatedOrder.pincode,
      city: updatedOrder.city,
      state: updatedOrder.state,
      items: updatedOrder.items,
      declaredValue: Number(updatedOrder.declared_value),
      paymentMethod: updatedOrder.payment_method,
      status: updatedOrder.status,
      createdAt: updatedOrder.created_at
    };

    return res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order: responseOrder
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

