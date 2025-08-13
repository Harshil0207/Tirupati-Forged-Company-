import React, { useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import BlurText from "../../Components/utils/BlurText.jsx";
import Particles from "../../Components/utils/Particles.jsx";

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

function AutoParts() {
  const autoParts = useMemo(
    () => [
      {
        name: "Camshafts",
        image:
          "https://3.imimg.com/data3/KV/RN/MY-9357494/forged-cam-shaft-250x250.jpg",
        description:
          "High-performance forged camshafts for engine optimization",
        specs: [
          "Material: Forged Steel",
          "Heat Treatment: Induction Hardened",
          "Surface Finish: Ground",
        ],
      },
      {
        name: "Crankshafts",
        image:
          "https://media.istockphoto.com/id/177322869/photo/shiny-metal-crankshaft.jpg?s=612x612&w=0&k=20&c=yDTYoKijMRrgHcNP-OTblkmPaEAYofR-Kiuteld8gnM=",
        description:
          "Precision balanced crankshafts for smooth engine operation",
        specs: [
          "Material: Forged Steel",
          "Balancing: Dynamic",
          'Tolerance: ±0.001"',
        ],
      },
      {
        name: "Connecting Rods",
        image:
          "https://media.istockphoto.com/id/489737484/photo/set-of-pistons-and-rods-for-automobile-engine.jpg?s=612x612&w=0&k=20&c=ljsgYscNOVwJk2uhmjRl4gZn2o-eTRnr0TxifeRJcUY=",
        description:
          "Lightweight forged connecting rods for high RPM applications",
        specs: [
          "Material: Forged Steel",
          "Weight: Optimized",
          "Strength: High Tensile",
        ],
      },
      {
        name: "Pistons",
        image:
          "https://media.istockphoto.com/id/490267829/photo/v6-engine-pistons-3d-image.jpg?s=612x612&w=0&k=20&c=-QVvExHKU7xyGd1KR2GC15wtXv-OS3TeZzlY6BtuViw=",
        description: "Forged pistons with advanced thermal management",
        specs: [
          "Material: Forged Aluminum",
          "Coating: Thermal Barrier",
          "Design: Optimized",
        ],
      },
      {
        name: "Valve Springs",
        image:
          "https://media.istockphoto.com/id/1814333775/photo/interstection-of-multifunctional-thermostatic-regulator-displayed-as-example-in-plastic.jpg?s=612x612&w=0&k=20&c=cd0bpNFS0HzIgyTrjiBZtWXQZYJ3OWr8HINhtap47cg=",
        description:
          "High-performance valve springs for aggressive cam profiles",
        specs: [
          "Material: Chrome Silicon",
          "Load: Variable Rate",
          "Life: Extended",
        ],
      },
      {
        name: "Gear Sets",
        image:
          "https://media.istockphoto.com/id/1310320376/photo/gear-machinery-and-titanium-concept.jpg?s=612x612&w=0&k=20&c=LJmy2b4sz2rXvvbNS8AYHs-ekr1N2XS_kw5bCJr_PTk=",
        description: "Precision cut gear sets for smooth power transmission",
        specs: [
          "Material: Forged Steel",
          "Cutting: CNC Precision",
          "Heat Treatment: Carburized",
        ],
      },
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src = "https://source.unsplash.com/800x600/?auto,part";
  }, []);

  return (
    <div className="relative bg-neutral-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden section-padding">
        <Particles
          className="absolute inset-0 -z-10"
          particleCount={250}
          particleSpread={8}
          speed={0.1}
          particleColors={["#10b981", "#059669", "#047857"]}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          alphaParticles
          particleBaseSize={100}
          sizeRandomness={1.0}
          cameraDistance={24}
        />

        <div className="container-responsive space-y-6">
          <BlurText
            text="Automotive Parts"
            className="text-responsive-h1 font-docade tracking-tight drop-shadow-[0_6px_30px_rgba(16,185,129,0.35)]"
            delay={120}
          />
          <motion.p
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="text-responsive-body max-w-3xl text-neutral-300"
          >
            High-performance forged automotive components engineered for
            reliability and performance. From engine internals to transmission
            parts, our components meet the highest quality standards.
          </motion.p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="#products"
              className="btn-responsive touch-target rounded-full bg-emerald-500/90 hover:bg-emerald-400 text-white font-medium shadow-responsive animate-responsive"
            >
              View Products
            </a>
            <a
              href="#applications"
              className="btn-responsive touch-target rounded-full border border-white/15 hover:bg-white/10 text-white/90 animate-responsive"
            >
              Applications
            </a>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section
        id="products"
        className="container-responsive section-padding space-responsive"
      >
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-responsive"
        >
          <div className="text-center space-y-4">
            <h2 className="text-responsive-h2 font-docade tracking-tight">
              Automotive Components
            </h2>
            <p className="text-neutral-400 text-responsive-body max-w-3xl mx-auto">
              Premium forged automotive parts designed for performance,
              reliability, and durability in demanding applications.
            </p>
          </div>

          <div className="grid-responsive">
            {autoParts.map((part, index) => (
              <motion.div
                key={part.name}
                custom={index}
                variants={imageContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-emerald-400/50"
              >
                <motion.img
                  src={part.image}
                  alt={part.name}
                  loading="lazy"
                  onError={handleImageError}
                  className="img-responsive h-48 sm:h-56 md:h-64 transition-all duration-700 group-hover:scale-110 object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <h4 className="text-white font-semibold text-lg mb-2">
                      {part.name}
                    </h4>
                    <p className="text-white/80 text-sm mb-3">
                      {part.description}
                    </p>
                    <div className="space-y-1">
                      {part.specs.map((spec, idx) => (
                        <p key={idx} className="text-emerald-300/80 text-xs">
                          • {spec}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Applications */}
      <section id="applications" className="section-padding bg-neutral-900/50">
        <div className="container-responsive">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-600/20 to-teal-500/10 p-responsive shadow-responsive"
          >
            <div className="grid-responsive-2 gap-8">
              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Performance Applications
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                    <span className="text-white/90">Racing & Motorsports</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                    <span className="text-white/90">
                      High-Performance Street
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                    <span className="text-white/90">Custom Engine Builds</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Quality Standards
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">ISO 9001 Certified</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">100% Material Testing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">Precision Machining</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default AutoParts;
