'use client';
import React from 'react';

export default function Footer() {
  return (
    <footer className="relative w-full h-screen bg-black text-white flex flex-col justify-between overflow-hidden">

      {/* 🔥 BIG BACKGROUND TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[18vw] font-bold tracking-tight text-white/5 select-none leading-none">
          LET’S CONNECT
        </h1>
      </div>

      {/* 🔥 TOP CONTENT */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-20">
        
        <h2 className="text-3xl md:text-5xl font-semibold leading-tight max-w-[600px]">
          Let’s build something <br /> meaningful together.
        </h2>

        <p className="mt-6 text-gray-400 max-w-[500px] text-lg">
          Available for freelance projects, collaborations, or just a friendly hello.
        </p>

        {/* CTA */}
        <a
          href="mailto:testing@gmail.com"
          className="inline-block mt-8 px-8 py-4 mb-4 rounded-full border border-white/20 
          backdrop-blur-md bg-white/5 hover:bg-white/10 transition-all duration-300"
        >
          Get in touch →
        </a>

      </div>

      {/* 🔥 MIDDLE GRID */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-white/10">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-semibold">Marioria</h3>
          <p className="text-gray-500 mt-4">
            A modern premium digital experience studio.
          </p>
        </div>

        {/* MENU */}
        <div>
          <p className="text-sm uppercase text-gray-500 mb-4">Menu</p>
          <div className="flex flex-col gap-2">
            <a href="#" >Home</a>
            <a href="#" >About</a>
            <a href="#">Gallery</a>
            <a href="#" >Blog</a>
          </div>
        </div>

        {/* SOCIAL */}
        <div>
          <p className="text-sm uppercase text-gray-500 mb-4">Social</p>
          <div className="flex flex-col gap-2">
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
            <a href="#">TikTok</a>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <p className="text-sm uppercase text-gray-500 mb-4">Contact</p>
          <div className="flex flex-col gap-3">
            <a href="mailto:testing@gmail.com">testing@gmail.com</a>
            <a href="tel:+123456789">+123 456 789</a>
            <p>Mumbai, India</p>
          </div>
        </div>

      </div>

      {/* 🔥 BOTTOM BAR */}
      <div className="relative z-10 w-full flex justify-between items-center px-6 pb-6 text-sm text-gray-600">
        <p>© 2026 Marioria</p>
        <p>Designed & Developed by You</p>
      </div>

    </footer>
  );
}