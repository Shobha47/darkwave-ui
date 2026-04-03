'use client';
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Aurora from "./Aurora";

export default function HeroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hero-bg", { force3D: true });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      
      {/* 🔥 Aurora Background */}
      <div className="absolute inset-0">
        <Aurora
          colorStops={["#7cff67","#B19EEF","#5227FF"]}
          blend={0.5}
          amplitude={1.0}
          speed={1}
        />
      </div>

      {/* 🔥 Dark overlay (important for readability) */}
      <div className="absolute inset-0 bg-black/40 -z-10" />

      {/* 🔥 Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-[900px]">
        
        {/* Top badge */}
        <div className="flex items-center gap-2 border border-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-md bg-white/5">
          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          <span className="text-[10px] tracking-widest text-gray-300">
            YOUR PROJECT 2026 IN REVIEW
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-white font-bold leading-[0.9] text-[clamp(40px,8vw,120px)] tracking-tight">
          DIGITAL <br /> DESIGNER
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-[600px] leading-relaxed">
          A creative human from Amsterdam making digital experiences.
        </p>

        {/* CTA */}
        <button className="mt-8 btn-gray">
          View Projects
        </button>

      </div>
    </section>
  );
}