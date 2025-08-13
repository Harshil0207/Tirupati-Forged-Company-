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

function HammerUnion() {
  const unionTypes = useMemo(
    () => [
      {
        name: "Standard Hammer Union",
        image:
          "https://media.istockphoto.com/id/1336220585/photo/heavy-duty-and-high-pressure-pipeline-with-hammer-union-connection.jpg?s=612x612&w=0&k=20&c=eLxQMqNNGQq-gjtXOYMIbfsoOHUpazXRZzjSDRtf3IU=",
        description: "High-pressure hammer union for oilfield applications",
        specs: [
          "Pressure: 2000-10000 PSI",
          "Material: Forged Steel",
          'Size: 1" - 6"',
        ],
      },
      {
        name: "High-Pressure Union",
        image:
          "https://media.istockphoto.com/id/830336690/photo/3d-illustration-industrial-part.jpg?s=612x612&w=0&k=20&c=RLd3hEdddgcCh3J2eHKNdnm6dyNwIdePBy6XxejbhVQ=",
        description: "Ultra-high pressure unions for critical applications",
        specs: [
          "Pressure: 10000-20000 PSI",
          "Material: Alloy Steel",
          'Size: 1" - 4"',
        ],
      },
      {
        name: "Corrosion Resistant",
        image:
          "https://media.istockphoto.com/id/1368532348/vector/waterproof-drop-resistant-pollution-protection-liquid-resistant-rain-protection-water.jpg?s=612x612&w=0&k=20&c=yUyufxojJBlapGzxm6bXmAfR1YSGcNI-56hXA1kSyaE=",
        description: "Stainless steel unions for harsh environments",
        specs: [
          "Material: 316L SS",
          "Pressure: 2000-10000 PSI",
          'Size: 1" - 6"',
        ],
      },
      {
        name: "Quick Connect",
        image:
          "https://media.istockphoto.com/id/2187323036/photo/looking-for-damage-on-the-hydraulic-system-concept-with-imaginary-city-map-and-icon-of-a.jpg?s=612x612&w=0&k=20&c=RP5o0tGWrB2A73PzodUWlJW_w1flw57qpNubSJCAiGI=",
        description: "Rapid connection unions for frequent operations",
        specs: [
          "Connection: Push-Pull",
          "Pressure: 2000-10000 PSI",
          'Size: 1" - 4"',
        ],
      },
      {
        name: "Low Temperature",
        image:
          "https://media.istockphoto.com/id/1309605706/video/thermometer-shows-drop-in-temperature-to-minus-degrees-celsius.avif?s=640x640&k=20&c=13RgJNRyqosavHUseEhkJ-zcgFGU_AI_WpsM8i6K6NE=",
        description: "Cryogenic unions for extreme cold applications",
        specs: [
          "Temperature: -196°C",
          "Material: Special Alloy",
          'Size: 1" - 6"',
        ],
      },
      {
        name: "Custom Unions",
        image:
          "https://media.istockphoto.com/id/1604848683/vector/labor-day-background-working-people-with-tools.jpg?s=612x612&w=0&k=20&c=ry3c1Pd5PJihxQSXAq0QeHi5GBhvz4L975FgPitQh8I=",
        description: "Specialty unions to customer specifications",
        specs: [
          "Design: Custom",
          "Material: Customer Choice",
          "Size: Tailored",
        ],
      },
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src =
      "https://source.unsplash.com/800x600/?union,industrial";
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
          particleColors={["#06b6d4", "#0891b2", "#0e7490"]}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          alphaParticles
          particleBaseSize={100}
          sizeRandomness={1.0}
          cameraDistance={24}
        />

        <div className="container-responsive space-y-6">
          <BlurText
            text="Hammer Unions"
            className="text-responsive-h1 font-docade tracking-tight drop-shadow-[0_6px_30px_rgba(6,182,212,0.35)]"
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
            High-performance hammer unions designed for demanding oilfield and
            industrial applications. Our unions provide reliable connections
            under extreme pressure and environmental conditions.
          </motion.p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="#products"
              className="btn-responsive touch-target rounded-full bg-cyan-500/90 hover:bg-cyan-400 text-white font-medium shadow-responsive animate-responsive"
            >
              View Products
            </a>
            <a
              href="#specifications"
              className="btn-responsive touch-target rounded-full border border-white/15 hover:bg-white/10 text-white/90 animate-responsive"
            >
              Specifications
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
              Union Types & Applications
            </h2>
            <p className="text-neutral-400 text-responsive-body max-w-3xl mx-auto">
              Comprehensive range of hammer unions engineered for various
              pressure ratings and environmental conditions.
            </p>
          </div>

          <div className="grid-responsive">
            {unionTypes.map((union, index) => (
              <motion.div
                key={union.name}
                custom={index}
                variants={imageContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-cyan-400/50"
              >
                <motion.img
                  src={union.image}
                  alt={union.name}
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
                      {union.name}
                    </h4>
                    <p className="text-white/80 text-sm mb-3">
                      {union.description}
                    </p>
                    <div className="space-y-1">
                      {union.specs.map((spec, idx) => (
                        <p key={idx} className="text-cyan-300/80 text-xs">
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

      {/* Specifications */}
      <section
        id="specifications"
        className="section-padding bg-neutral-900/50"
      >
        <div className="container-responsive">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-600/20 to-blue-500/10 p-responsive shadow-responsive"
          >
            <div className="grid-responsive-2 gap-8">
              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Industry Standards
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                    <span className="text-white/90">
                      API 6A - Wellhead Equipment
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                    <span className="text-white/90">ASME B16.5 - Flanges</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                    <span className="text-white/90">
                      NACE MR0175 - H2S Service
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Quality Features
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">100% Pressure Testing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">
                      Material Certification
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">Traceability</span>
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

export default HammerUnion;
