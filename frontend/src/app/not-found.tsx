import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fdce47]/30 flex items-center justify-center px-6 py-24 text-center">
      <div className="max-w-xl mx-auto space-y-8 bg-white/70 backdrop-blur-xl p-10 md:p-14 rounded-[3rem] border border-[#124B70]/10 shadow-xl">
        <div className="flex justify-center">
          <Image
            src="/image/milgan logo-0.png"
            alt="Milgan Logo"
            width={80}
            height={80}
            className="w-20 h-20 object-contain"
            style={{ filter: "brightness(0) saturate(100%) invert(19%) sepia(21%) saturate(2377%) hue-rotate(193deg) brightness(93%) contrast(92%)" }}
          />
        </div>

        <div className="space-y-3">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#124B70]/70">404 — Page Not Found</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#124B70] tracking-tighter">
            Sanctuary <span className="italic font-light">Uncharted</span>
          </h1>
          <p className="text-[#124B70]/80 font-serif italic text-base leading-relaxed">
            The path you seek does not exist or has returned to nature. Allow us to guide you back to our sacred boutique.
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-block px-10 py-4 bg-[#124B70] text-[#FDFDFD] rounded-full font-black uppercase tracking-[0.4em] text-[10px] hover:scale-105 active:scale-95 transition-all shadow-md"
          >
            Return to Sanctuary
          </Link>
        </div>
      </div>
    </div>
  );
}
