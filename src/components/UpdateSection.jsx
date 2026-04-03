'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import CircularText from '../components/ui/CircularText';

export default function UpdateSection() {
  const box1Ref = useRef();
  const box2Ref = useRef();
  const box3Ref = useRef();
  const sectionRef = useRef();

  useEffect(() => {
  const ctx = gsap.context(() => {

    gsap.to(
      box2Ref.current,
      {
        yPercent: -10,
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "center center",
          scrub: 2,
        }
      },
      0
    );
  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <section id="about" className="w-full flex flex-col items-center py-10 md:py-14">
      <div ref={sectionRef} className="w-full max-w-[1200px] px-4 md:px-6 flex flex-col gap-12 md:gap-16">

        <div className='bg-neutral-950'>
          <p className='text-gray-600 font-bold tracking-wid3 text-start text-md md:text-2xl'>Latest</p>
          <h1 className='text-gray-300 font-extrabold tracking-widest text-start text-2xl md:text-6xl'>Updates</h1>
        </div>  

        {/* WHY US */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

        {/* BLOG CARD 1 */}
        <div ref={box1Ref} className="group cursor-pointer">

            {/* Image */}
            <div className="relative w-full h-[280px] overflow-hidden">
            <img
                src="/images/tech/blog-tech-1.webp"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                alt="Blog"
            />
            </div>

            {/* Content */}
            <div className="mt-5 flex flex-col gap-3">

            {/* Author + Date */}
            <div className="flex items-center gap-3 text-sm text-gray-400">
                <img
                src="/images/tech/pfp.jpg"
                className="w-8 h-8 rounded-full object-cover"
                />
                <span>Shobha</span>
                <span className="opacity-50">•</span>
                <span>April 2, 2026</span>
            </div>

            {/* Title */}
            <h3 className="text-white text-xl md:text-2xl font-semibold leading-snug group-hover:text-green-400 transition">
                How Modern UI is Changing Web Design
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm md:text-base">
                Explore how minimal design, motion, and interactivity are shaping the next generation of digital experiences.
            </p>

            </div>
        </div>

        {/* BLOG CARD 2 */}
        <div ref={box2Ref} className="group cursor-pointer">

            <div className="relative w-full h-[280px] overflow-hidden">
            <img
                src="/images/tech/blog-tech-2.webp"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                alt="Blog"
            />
            </div>

            <div className="mt-5 flex flex-col gap-3">

            <div className="flex items-center gap-3 text-sm text-gray-400">
                <img
                src="/images/tech/pfp.jpg"
                className="w-8 h-8 rounded-full object-cover"
                />
                <span>Shobha</span>
                <span className="opacity-50">•</span>
                <span>April 1, 2026</span>
            </div>

            <h3 className="text-white text-xl md:text-2xl font-semibold leading-snug group-hover:text-green-400 transition">
                Building Smooth Animations with GSAP
            </h3>

            <p className="text-gray-500 text-sm md:text-base">
                Learn how to create buttery smooth animations that elevate your UI and keep users engaged.
            </p>

            </div>
        </div>

        </div>

      </div>
    </section>
  );

}