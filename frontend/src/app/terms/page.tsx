import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for Milgan Foods - Terms of service, order policies, and return conditions.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen py-28 px-6 md:px-12 lg:px-24 bg-transparent text-[#124B70] font-sans selection:bg-[#124B70]/10">
      <div className="max-w-4xl mx-auto space-y-12 bg-white/70 backdrop-blur-xl p-8 md:p-16 rounded-[3rem] border border-[#124B70]/10 shadow-lg">
        <div className="space-y-4 border-b border-[#124B70]/10 pb-8">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#124B70]/70">Legal Notice</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter">Terms & Conditions</h1>
          <p className="text-xs font-black uppercase tracking-widest text-[#124B70]/60">
            Last Updated: October 2026 | Draft for Legal Review
          </p>
        </div>

        <div className="space-y-8 text-sm md:text-base font-serif leading-relaxed text-[#124B70]/90">
          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">1. Terms of Acceptance</h2>
            <p>
              By accessing our website or placing an order with Milgan Foods, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">2. Product Description & Food Claims</h2>
            <p>
              Milgan Foods produces artisanal Vedic Bilona Ghee using traditional methods. Product images, descriptions, and packaging details are representative. Statements regarding traditional Ayurvedic benefits are based on traditional cultural knowledge and have not been evaluated as pharmaceutical cures.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">3. Orders & Pricing</h2>
            <p>
              All prices listed on `milganfoods.com` are in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise. We reserve the right to modify prices or cancel orders in case of unforeseen inventory or pricing errors.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">4. Shipping & Returns</h2>
            <p>
              Orders are dispatched via trusted courier partners across India. Due to the perishable nature of food products, returns are accepted only in cases of damaged transit or incorrect shipments reported within 48 hours of delivery with unboxing video proof.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#124B70]">5. Governing Law & Jurisdiction</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Tumkur / Bengaluru, Karnataka, India.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
