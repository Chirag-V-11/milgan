import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Milgan Foods - Information handling, data collection, and privacy practices.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-28 px-6 md:px-12 lg:px-24 bg-transparent text-[#124B70] font-sans selection:bg-[#124B70]/10">
      <div className="max-w-4xl mx-auto space-y-12 bg-white/70 backdrop-blur-xl p-8 md:p-16 rounded-[3rem] border border-[#124B70]/10 shadow-lg">
        <div className="space-y-4 border-b border-[#124B70]/10 pb-8">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#124B70]/70">Legal Notice</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter">Privacy Policy</h1>
          <p className="text-xs font-black uppercase tracking-widest text-[#124B70]/60">
            Last Updated: October 2026 | Draft for Legal Review
          </p>
        </div>

        <div className="space-y-8 text-sm md:text-base font-serif leading-relaxed text-[#124B70]/90">
          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">1. Introduction</h2>
            <p>
              Milgan Foods ("we", "us", or "our"), operating in Karnataka, India, respects your privacy and is committed to protecting the personal data you share with us when purchasing our Vedic Bilona Ghee products or using our website (`milganfoods.com`).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">2. Information We Collect</h2>
            <p>We may collect personal information that you voluntarily provide to us, including:</p>
            <ul className="list-disc list-inside space-y-1 pl-4">
              <li>Full Name and contact details (email address, phone number).</li>
              <li>Delivery address, pincode, city, and state for order fulfillment.</li>
              <li>Inquiry messages sent through our contact and WhatsApp channels.</li>
              <li>Account login credentials (hashed passwords, verification OTPs).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">3. How We Use Your Information</h2>
            <p>Your data is strictly used for the following operational purposes:</p>
            <ul className="list-disc list-inside space-y-1 pl-4">
              <li>Processing orders, shipping, and order status updates.</li>
              <li>Responding to customer inquiries and providing support.</li>
              <li>Authenticating users and protecting against fraudulent activity.</li>
              <li>Complying with applicable Indian statutory regulations (FSSAI, GST, Consumer Protection Rules).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">4. Data Protection & Storage</h2>
            <p>
              We implement industry-standard encryption, HTTP-only secure tokens, password hashing (bcrypt), and database access controls (Supabase RLS) to prevent unauthorized access, alteration, or disclosure of your personal data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">5. Business Identifiers & Contact</h2>
            <p>
              <strong>Milgan Foods</strong><br />
              NO-5, Ramanna Layout, Gangasandra Main Road, Maralur, Tumkur, Karnataka - 572105, India.<br />
              Email: info@milganfoods.com | Phone: +91 81232 82168
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
