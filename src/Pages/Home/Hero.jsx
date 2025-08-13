import React, { useEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lottie from "lottie-react";
import steelAnimation from "../../assets/Delivery Packaging.json";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

function Video() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const leftContentRef = useRef(null);
  const rightContentRef = useRef(null);

  const particleCount = useMemo(() => (window.innerWidth < 768 ? 8 : 15), []);
  const particleRefs = useRef([]);

  const particleMovement = useMemo(
    () =>
      Array.from({ length: particleCount }, () => {
        const isMobile = window.innerWidth < 768;
        const speedFactor = isMobile ? 0.3 : 1; // Slower speed on mobile
        return {
          size: Math.random() * 8 + 4,
          opacity: Math.random() * 0.6 + 0.2,
          left: Math.random() * 100,
          top: Math.random() * 100,
          speedX:
            (Math.random() * 0.5 + 0.5) *
            (Math.random() < 0.5 ? 1 : -1) *
            speedFactor,
          speedY:
            (Math.random() * 0.5 + 0.5) *
            (Math.random() < 0.5 ? 1 : -1) *
            speedFactor,
          offset: Math.random() * Math.PI * 2,
        };
      }),
    [particleCount]
  );

  useEffect(() => {
    const container = containerRef.current;
    const leftContent = leftContentRef.current;
    const rightContent = rightContentRef.current;
    const particles = particleRefs.current;

    gsap.set(container, { opacity: 0, scale: 0.9, y: 50 });
    gsap.set(leftContent, { opacity: 0, x: -150, y: 50 });
    gsap.set(rightContent, { opacity: 0, x: 150, scale: 0.8 });
    gsap.set(particles, { scale: 0, rotation: 0 });

    const tl = gsap.timeline();
    tl.to(container, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.2,
      ease: "power4.out",
    })
      .to(
        leftContent,
        { opacity: 1, x: 0, y: 0, duration: 1.4, ease: "power3.out" },
        "-=1"
      )
      .to(
        rightContent,
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.6,
          ease: "elastic.out(1, 0.8)",
        },
        "-=1.2"
      )
      .to(
        particles,
        {
          scale: 1,
          rotation: 360,
          duration: 2,
          ease: "power2.out",
          stagger: 0.1,
        },
        "-=1.5"
      );

    let scrollSpeedFactor = 1;
    ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollSpeedFactor = 1 + self.getVelocity() / 2000;
        scrollSpeedFactor = Math.max(0.5, Math.min(scrollSpeedFactor, 3));
      },
    });

    // Adjust gsap ticker for mobile slower oscillation
    const isMobile = window.innerWidth < 768;
    const oscillationFactor = isMobile ? 0.3 : 1;

    gsap.ticker.add(() => {
      const time = performance.now() / 1000;
      particles.forEach((p, i) => {
        const moveY =
          Math.sin(
            time *
              particleMovement[i].speedY *
              scrollSpeedFactor *
              oscillationFactor +
              particleMovement[i].offset
          ) * (isMobile ? 5 : 15);
        const moveX =
          Math.cos(
            time *
              particleMovement[i].speedX *
              scrollSpeedFactor *
              oscillationFactor +
              particleMovement[i].offset
          ) * (isMobile ? 3 : 10);
        gsap.set(p, { x: moveX, y: moveY });
      });
    });

    const setParticleY = gsap.quickSetter(particles, "y", "px");
    const setParticleRot = gsap.quickSetter(particles, "rotation", "deg");
    const setLeftY = gsap.quickSetter(leftContent, "y", "px");
    const setRightY = gsap.quickSetter(rightContent, "y", "px");

    // Slower scroll-linked movement for mobile
    ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const scrollFactor = isMobile ? 0.5 : 1; // slower on mobile
        setParticleY(p * -50 * scrollFactor);
        setParticleRot(p * 90 * scrollFactor);
        setLeftY(p * -30 * scrollFactor);
        setRightY(p * 20 * scrollFactor);
      },
    });

    const button = container.querySelector("button");
    if (button) {
      button.addEventListener("mouseenter", () => {
        gsap.to(button, {
          scale: 1.05,
          boxShadow: "0 20px 40px rgba(56,189,248,0.3)",
          duration: 0.3,
          ease: "power2.out",
        });
      });
      button.addEventListener("mouseleave", () => {
        gsap.to(button, {
          scale: 1,
          boxShadow: "0 10px 20px rgba(56,189,248,0.1)",
          duration: 0.3,
          ease: "power2.out",
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.kill();
    };
  }, [particleMovement]);

  return (
    <div
      ref={containerRef}
      className="relative bg-neutral-950 text-white section-padding overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800/60 z-0" />

      {/* Particles */}
      {particleMovement.map((style, i) => (
        <div
          key={i}
          ref={(el) => (particleRefs.current[i] = el)}
          className="floating-particle absolute rounded-full shadow-lg"
          style={{
            width: style.size,
            height: style.size,
            left: `${style.left}%`,
            top: `${style.top}%`,
            opacity: style.opacity,
            background: "linear-gradient(45deg, #60a5fa, #38bdf8, #93c5fd)",
          }}
        />
      ))}

      <div className="container-responsive relative z-10">
        <div className="grid lg:grid-cols-2 gap-responsive items-center">
          {/* Left */}
          <div ref={leftContentRef} className="space-y-6">
            <h1 className="text-responsive-h1 font-docade mt-15 tracking-tight drop-shadow-[0_6px_30px_rgba(56,189,248,0.35)]">
              <span className="bg-gradient-to-r from-sky-400/90 to-cyan-300/50  bg-clip-text text-transparent">
                TIRUPATI STEEL
              </span>
            </h1>
            <p className="text-responsive-body text-neutral-300 max-w-2xl">
              Building the future with strength and durability. Discover premium
              steel solutions for all your construction needs.
            </p>

            <ul className="space-y-3">
              {[
                "High-Quality Steel Products",
                "Customized Manufacturing Solutions",
                "Sustainable and Reliable",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-sky-400"></div>
                  <span className="text-neutral-300">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                onClick={() => navigate("/about")}
                className="btn-responsive rounded-full bg-white text-neutral-900 font-semibold hover:opacity-90 animate-responsive"
              >
                Get Started Today
              </button>
            </div>
          </div>

          {/* Right */}
          <div
            ref={rightContentRef}
            className="flex justify-center lg:justify-end"
          >
            <div className="card-responsive bg-gradient-to-br from-neutral-900/80 to-neutral-800/60 border border-white/10 rounded-3xl p-6 shadow-responsive max-w-2xl">
              <Lottie
                animationData={steelAnimation}
                loop
                autoplay
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .floating-particle {
          filter: blur(1px);
          mix-blend-mode: screen;
        }
      `}</style>
    </div>
  );
}

export default Video;
