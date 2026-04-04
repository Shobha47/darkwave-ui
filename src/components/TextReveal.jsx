import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WordReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const curtains = gsap.utils.toArray(".curtain");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "30% center",
          end: "center center",
          scrub: 3,
        }
      });

      curtains.forEach((curtain, i) => {
        tl.to(
          curtain,
          {
            y: "-100%", // 🔥 curtain moves UP
            duration: 1,
            ease: "none",
            scrub: true
          },
          i
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0a0a0a"
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0px"
        }}
      >
        {["NUMBERS", "VENDORS", "BUSINESS PLANS", "SCOPES"].map((word, i) => (
          <div
            key={i}
            style={{
              position: "relative",
              overflow: "hidden",
              height: "8em"
            }}
          >
            {/* TEXT (stays fixed) */}
            <p
              style={{
                position: "relative",
                top: '10px',
                margin: '20px',
                fontFamily: "Boldonse",
                fontSize: "clamp(40px, 6vw, 96px)",
                fontWeight: 700,
                lineHeight: 1,
                color: "#fff",
                textAlign: "center"
              }}
            >
              {word}
            </p>

            {/* CURTAIN */}
            <div
              className="curtain"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "#0a0a0a", // same as bg
                transform: "translateY(0%)",
                willChange: "transform"
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
