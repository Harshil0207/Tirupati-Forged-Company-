import React, { useEffect, useRef, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import Particles from "../../Components/utils/Particles.jsx";
import Machine from "../../assets/Machine.json";
import Machine2 from "../../assets/factory industry house home building maison mocca animation.json";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 },
};

const imageContainerVariants = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06 } }),
};

function AboutUs() {
  const aboutRef = useRef(null);
  const credoRef = useRef(null);
  const leftImageRef = useRef(null);
  const rightImageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = [
      aboutRef.current,
      credoRef.current,
      leftImageRef.current,
      rightImageRef.current,
    ];
    elements.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative bg-neutral-950 text-white min-h-screen overflow-hidden">
      {/* Particle Background */}
      <Particles
        className="absolute inset-0 -z-10"
        particleCount={300}
        particleSpread={10}
        speed={0.12}
        particleColors={["#60a5fa", "#38bdf8", "#93c5fd"]}
        moveParticlesOnHover
        particleHoverFactor={0.8}
        alphaParticles
        particleBaseSize={120}
        sizeRandomness={1.2}
        cameraDistance={26}
      />

      {/* Title */}
      <section className="section-padding container-responsive">
        <motion.h1
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-responsive-h1 font-docade tracking-tight text-center drop-shadow-[0_6px_30px_rgba(56,189,248,0.35)]"
        >
          About Tirupati Forge
        </motion.h1>
      </section>

      {/* About Us Section */}
      <section className="container-responsive section-padding space-responsive">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
        >
          {/* Text */}
          <div ref={aboutRef} className="space-y-4">
            <h2 className="text-responsive-h2 font-docade tracking-tight text-sky-400">
              About Us
            </h2>
            <p className="text-neutral-300 text-responsive-body text-justify">
              We were incorporated in the year 2012 with focus to manufacturing
              mass quantity Carbon Steel Forged Flanges, Forged components and
              other automotive components. We got ourselves equipped with the
              most modern CNC Machine Shop and full proof infrastructure
              required for the meticulous machining centre to be supported by
              quality assurance dept.
            </p>
            <p className="text-neutral-300 text-responsive-body text-justify">
              We had astounding growth focusing its activities for catering the
              need of international market by 90% of product utilization. We
              ensure every customer's complain is heard promptly. Having
              installed capacity of 15000 TONS per annum.
            </p>
            <p className="text-neutral-300 text-responsive-body text-justify">
              Our stringent quality control measure and full proof system got us
              accredited with ISO-9001:2015 certification, PED - AD 2000, IATF
              16949-2016 and CRN (Canadian Registration Number) With Tirupati
              brand name.
            </p>
            <p className="text-neutral-300 text-responsive-body text-justify">
              Our forged flanges and forged components largely shipped to
              U.S.A., European and African Countries. We are equipped with the
              most modern forge shop and machining facilities available under
              one roof adhering to stringent quality control measure. The entire
              system is backed by proper documentation, traceability until the
              end product, with full proof checks required as per ISO
              regulations.
            </p>
          </div>

          {/* Lottie Animation */}
          <motion.div
            ref={rightImageRef}
            custom={0}
            variants={imageContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-sky-400/50"
          >
            <Lottie
              animationData={Machine}
              loop
              autoplay
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                <h4 className="text-white font-medium text-sm">
                  Modern Forge Facility
                </h4>
                <p className="text-white/70 text-xs">
                  State-of-the-art equipment
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Chairman's Credo */}
      <section className="container-responsive section-padding space-responsive">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start lg:flex-row-reverse"
        >
          {/* Lottie Animation */}
          <motion.div
            ref={leftImageRef}
            custom={0}
            variants={imageContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-cyan-400/50"
          >
            <Lottie
              animationData={Machine2}
              loop
              autoplay
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                <h4 className="text-white font-medium text-sm">
                  CNC Machine Shop
                </h4>
                <p className="text-white/70 text-xs">Precision engineering</p>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <div ref={credoRef} className="space-y-4">
            <h2 className="text-responsive-h2 font-docade tracking-tight text-cyan-400">
              Chairman's Credo
            </h2>
            <p className="text-neutral-300 text-responsive-body text-justify">
              It's the impeccable 'pedigree' of Tirupati that breeds the Culture
              of enterprise. Successful companies facing global competition gain
              confidence by knowing that they are properly equipped with right
              'Technology' that's why many industrial giants stick to Tirupati
              products for their needs that gives them that Muscle Power of
              Steel Forging Ahead for Better Tomorrow....!
            </p>
            <p className="text-neutral-300 text-responsive-body text-justify">
              In fact when technology becomes more and more sophisticated our
              successful clients looks at Tirupati group of industries for their
              changing requirements. We are coming up with Backward Integration
              Technology to give solution to your Complex Requirement all under
              one Wide Accredited Roof.
            </p>
            <p className="text-neutral-300 text-responsive-body text-justify">
              This helps arrive at the optimum product requirements, building
              relationship that stand the test of Time. We assure as usual our
              stringent Quality Assurance.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default AboutUs;
