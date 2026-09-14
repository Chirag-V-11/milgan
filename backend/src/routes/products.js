const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const authMiddleware = require('../middleware/auth');
const { publicRateLimiter } = require('../middleware/rateLimiter');
const { validate } = require('../middleware/validator');

// Get all products
router.get('/', publicRateLimiter, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    // Cache for 60s, allow stale content for up to 5 mins while revalidating in background
    res.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get product by ID
router.get('/:id', publicRateLimiter, async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      if (error.code === 'PGRST116') {
        // Not found
        return res.status(404).json({ error: 'Product not found' });
      }
      throw error;
    }
    // Cache individual product for 2 mins, allow stale for 10 mins
    res.set('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=600');
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a new product (Protected)
router.post('/', authMiddleware, validate('productSave'), async (req, res) => {
  try {
    const { name, description, image_url, image_urls, quantity_options, amazon_url, blinkit_url } = req.body;

    const payload = { name, description, image_url, quantity_options, amazon_url, blinkit_url };
    if (image_urls) payload.image_urls = image_urls;

    const { data, error } = await supabase
      .from('products')
      .insert([payload])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update an existing product (Protected)
router.put('/:id', authMiddleware, validate('productSave'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, image_url, image_urls, quantity_options, amazon_url, blinkit_url } = req.body;

    console.log(`[Updating Product ${id}]`, { name });

    const payload = { name, description, image_url, quantity_options, amazon_url, blinkit_url };
    if (image_urls) payload.image_urls = image_urls;

    const { data, error } = await supabase
      .from('products')
      .update(payload)
      .eq('id', id)
      .select();

    if (error) {
      console.error('[Supabase Error]', error);
      throw error;
    }

    if (!data || data.length === 0) {
      console.error('[Update Blocked] Zero rows updated. This is usually caused by Supabase Row Level Security (RLS) blocking the UPDATE operation.');
      return res.status(403).json({ error: 'Update blocked by Supabase database policies. Please disable RLS on the products table.' });
    }
    
    console.log('[Update Success]', data[0].name);
    res.status(200).json(data[0]);
  } catch (error) {
    console.error('[Update Failed]', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Delete a product (Protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`[Attempting to Delete Product ${id}]`);

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('[Delete Error]', error);
      throw error;
    }
    
    console.log('[Delete Success]', id);
    res.status(200).json({ message: 'Masterpiece removed from vault' });
  } catch (error) {
    console.error('[Delete Failed]', error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
