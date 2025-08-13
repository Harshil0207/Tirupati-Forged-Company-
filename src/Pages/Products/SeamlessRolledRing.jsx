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

function SeamlessRolledRing() {
  const ringTypes = useMemo(
    () => [
      {
        name: "Bearing Rings",
        image:
          "https://media.istockphoto.com/id/2159789889/photo/ball-bearing-on-white-background-close-up.jpg?s=612x612&w=0&k=20&c=zMd5RFiWc40JTqCxtnGOeGTTmGneoBR0ssd7EU3jtCw=",
        description: "High-precision bearing rings for industrial applications",
        specs: [
          "Material: Forged Steel",
          'Tolerance: ±0.001"',
          "Surface: Ground",
        ],
      },
      {
        name: "Flange Rings",
        image:
          "https://media.istockphoto.com/id/659070160/photo/flange-detail.jpg?s=612x612&w=0&k=20&c=2fzgHoqJSGboaDmaNyxQu84Ffc7jia-JphIRvm9W1vk=",
        description: "Seamless rings for flange manufacturing",
        specs: [
          "Material: Carbon Steel",
          'Size: 2" - 60"',
          "Pressure: 150-2500#",
        ],
      },
      {
        name: "Valve Rings",
        image:
          "https://media.istockphoto.com/id/871512954/photo/pipes-with-valves-isolated.jpg?s=612x612&w=0&k=20&c=ep6DIokPFCVBP8P7aBA15eiiI02bVnQo0MFswnLTKQA=",
        description: "Precision rings for valve applications",
        specs: [
          "Material: Stainless Steel",
          'Tolerance: ±0.0005"',
          "Finish: Polished",
        ],
      },
      {
        name: "Pump Rings",
        image:
          "https://media.istockphoto.com/id/1031288068/photo/fragment-of-the-sealing-system-of-the-industrial-pump.jpg?s=612x612&w=0&k=20&c=UzlIwvfHixyFILfDyF7WguVKmBUtAsEbrbuPCHR6QzY=",
        description: "Corrosion-resistant rings for pump systems",
        specs: [
          "Material: Alloy Steel",
          "Hardness: 45-55 HRC",
          "Coating: Optional",
        ],
      },
      {
        name: "Compressor Rings",
        image:
          "https://media.istockphoto.com/id/1134644428/photo/storage-of-refrigerant-compressors.jpg?s=612x612&w=0&k=20&c=WgC8KhE3Yu7ZdbiFUHVMqYP8Uri8BQSpaFzJ3zgVzuo=",
        description: "High-strength rings for compressor applications",
        specs: [
          "Material: Forged Steel",
          "Temperature: -40°C to +400°C",
          "Pressure: High",
        ],
      },
      {
        name: "Custom Rings",
        image:
          "https://media.istockphoto.com/id/1188393107/photo/industrial-pipes-with-valve-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=5t42u-3AbL797NUkZs6a4vRHcXb2YSFWlLsU2cISNhM=",
        description: "Specialty rings to customer specifications",
        specs: ["Material: Customer Choice", "Size: Custom", "Specs: Tailored"],
      },
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src =
      "https://source.unsplash.com/800x600/?ring,industrial";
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
          particleColors={["#ec4899", "#db2777", "#be185d"]}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          alphaParticles
          particleBaseSize={100}
          sizeRandomness={1.0}
          cameraDistance={24}
        />

        <div className="container-responsive space-y-6">
          <BlurText
            text="Seamless Rolled Rings"
            className="text-responsive-h1 font-docade tracking-tight drop-shadow-[0_6px_30px_rgba(236,72,153,0.35)]"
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
            High-quality seamless rolled rings manufactured using advanced
            forging technology. Our rings provide superior strength and
            dimensional accuracy for critical industrial applications.
          </motion.p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="#products"
              className="btn-responsive touch-target rounded-full bg-pink-500/90 hover:bg-pink-400 text-white font-medium shadow-responsive animate-responsive"
            >
              View Products
            </a>
            <a
              href="#process"
              className="btn-responsive touch-target rounded-full border border-white/15 hover:bg-white/10 text-white/90 animate-responsive"
            >
              Manufacturing Process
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
              Ring Types & Applications
            </h2>
            <p className="text-neutral-400 text-responsive-body max-w-3xl mx-auto">
              Comprehensive range of seamless rolled rings designed for various
              industrial applications and performance requirements.
            </p>
          </div>

          <div className="grid-responsive">
            {ringTypes.map((ring, index) => (
              <motion.div
                key={ring.name}
                custom={index}
                variants={imageContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-pink-400/50"
              >
                <motion.img
                  src={ring.image}
                  alt={ring.name}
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
                      {ring.name}
                    </h4>
                    <p className="text-white/80 text-sm mb-3">
                      {ring.description}
                    </p>
                    <div className="space-y-1">
                      {ring.specs.map((spec, idx) => (
                        <p key={idx} className="text-pink-300/80 text-xs">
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

      {/* Manufacturing Process */}
      <section id="process" className="section-padding bg-neutral-900/50">
        <div className="container-responsive">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-pink-600/20 to-rose-500/10 p-responsive shadow-responsive"
          >
            <div className="grid-responsive-2 gap-8">
              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Manufacturing Process
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                    <span className="text-white/90">Hot Forging</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                    <span className="text-white/90">Ring Rolling</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                    <span className="text-white/90">Heat Treatment</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Quality Assurance
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">100% Inspection</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">Material Testing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">Dimensional Control</span>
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

export default SeamlessRolledRing;
