'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import CircularText from '../components/ui/CircularText';

export default function AboutSection() {
  const box1Ref = useRef();
  const box2Ref = useRef();
  const box3Ref = useRef();
  const sectionRef = useRef();

  useEffect(() => {
  const ctx = gsap.context(() => {

    gsap.to(
      box1Ref.current,
      {
        yPercent: -30,
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          end: "center center",
          scrub: 2,
        }
      },
      0
    );
    gsap.to(
      box2Ref.current,
      {
        yPercent: -20,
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
    gsap.to(
      box3Ref.current,
      {
        yPercent: -10,
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "center center",
          scrub: 2,
        }
      },
      0.3
    );

  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <section id="about" className="w-full flex flex-col items-center py-10 md:py-14">
      <div ref={sectionRef} className="w-full max-w-[1200px] px-4 md:px-6 flex flex-col gap-12 md:gap-16">

        {/* WHY US */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-0">

        {/* CARD 1 */}
        <div ref={box1Ref} className="why-us-card pl-6 py-6 mx-auto my-10 text-start border-x border-t border-[#363636]">
          <div className="flex flex-col items-start gap-2 pl-10 pt-10">
            <h6 className="text-gray-200 text-[18px] md:text-[24px] font-instrument">
              Authentic Flavors
            </h6>
            <p className="text-[14px] text-start text-balance md:text-[16px] text-gray-500">
              We take pride in offering an array of dishes made with love & quality
            </p>
          </div>

          <div className="relative w-full h-[200px] mt-4 overflow-hidden">
            <img
              src="/images/tech/webiste.png"
              className="object-cover rounded-xl absolute top-6 left-10 w-full h-full"
              alt="Authentic Flavors"
            />
          </div>
        </div>

        {/* CARD 2 */}
        <div ref={box2Ref} className="why-us-card pl-6 py-6 mx-auto my-10 text-start border-t border-r border-[#363636]">
          <div className="flex flex-col items-start gap-2 pl-10 pt-10">
            <h6 className="text-gray-200 text-[18px] md:text-[24px] font-instrument">
              Cozy Ambiance
            </h6>
            <p className="text-[14px] text-start text-balance md:text-[16px] text-gray-500">
              Our restaurant provides the perfect setting to enjoy your food
            </p>
          </div>

          <div className="relative w-full h-[200px] mt-4 overflow-hidden">
            <img
              src="/images/tech/app.png"
              className="object-cover rounded-xl absolute top-6 left-10 w-full h-full"
              alt="Cozy Ambiance"
            />
          </div>
        </div>

        {/* CARD 3 */}
        <div ref={box3Ref} className="why-us-card pl-6 py-6 mx-auto my-10 text-start border-t border-r border-[#363636]">
          <div className="flex flex-col items-start gap-2 pl-10 pt-10">
            <h6 className="text-gray-200 text-[18px] md:text-[24px] font-instrument">
              Exceptional Service
            </h6>
            <p className="text-[14px] text-start text-balance md:text-[16px] text-gray-500">
              Our team is dedicated to making your dining experience smooth
            </p>
          </div>

          <div className="relative w-full h-[200px] mt-4 overflow-hidden">
            <img
              src="/images/tech/system-design.png"
              className="object-cover rounded-xl absolute top-6 left-10 w-full h-full"
              alt="Exceptional Service"
            />
          </div>
        </div>

      </div>

      </div>
    </section>
  );

}