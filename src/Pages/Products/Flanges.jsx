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

function Flanges() {
  const flangeTypes = useMemo(
    () => [
      {
        name: "Slip-On Flanges",
        image: "https://www.tirupatiforge.com/images/products/slip-on.png",
        description:
          "Easy to install, cost-effective flanges for low-pressure applications",
        specs: [
          "Pressure Rating: 150-2500#",
          "Material: Carbon Steel, Stainless Steel",
          'Size Range: 1/2" - 24"',
        ],
      },
      {
        name: "Weld Neck Flanges",
        image: "https://www.tirupatiforge.com/images/products/weld-neck.png",
        description: "High-strength flanges with excellent stress distribution",
        specs: [
          "Pressure Rating: 150-2500#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/2" - 24"',
        ],
      },
      {
        name: "Blind Flanges",
        image: "https://www.tirupatiforge.com/images/products/blind.png",
        description:
          "Used to seal the end of piping systems or pressure vessel openings",
        specs: [
          "Pressure Rating: 150-2500#",
          "Material: Carbon Steel, Stainless Steel",
          'Size Range: 1/2" - 24"',
        ],
      },
      {
        name: "Lap Joint Flanges",
        image: "https://www.tirupatiforge.com/images/products/lap-jiont.png",
        description:
          "Ideal for systems requiring frequent dismantling and inspection",
        specs: [
          "Pressure Rating: 150-2500#",
          "Material: Carbon Steel, Stainless Steel",
          'Size Range: 1/2" - 24"',
        ],
      },
      {
        name: "Socket Weld Flanges",
        image: "https://www.tirupatiforge.com/images/products/socket-weld.png",
        description: "Compact design for high-pressure applications",
        specs: [
          "Pressure Rating: 150-2500#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/2" - 24"',
        ],
      },
      {
        name: "Threaded Flanges",
        image:
          "https://media.istockphoto.com/id/596780280/photo/metal-mold-of-wheel-spacers-and-bolts-cnc-industry.jpg?s=612x612&w=0&k=20&c=GvmnVF6mfQ5lG7ygI_fO6a0DBOFvzWPimnxI4O03zms=",
        description:
          "Screw-on flanges for low-pressure, non-critical applications",
        specs: [
          "Pressure Rating: 150-900#",
          "Material: Carbon Steel, Stainless Steel",
          'Size Range: 1/2" - 4"',
        ],
      },
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src =
      "https://source.unsplash.com/800x600/?flange,industrial";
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
          particleColors={["#38bdf8", "#0ea5e9", "#0284c7"]}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          alphaParticles
          particleBaseSize={100}
          sizeRandomness={1.0}
          cameraDistance={24}
        />

        <div className="container-responsive space-y-6">
          <BlurText
            text="Industrial Flanges"
            className="text-responsive-h1 font-docade tracking-tight drop-shadow-[0_6px_30px_rgba(14,165,233,0.35)]"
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
            Comprehensive range of high-quality flanges engineered for demanding
            industrial applications. From standard to custom specifications, our
            flanges meet the highest quality standards.
          </motion.p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="#products"
              className="btn-responsive touch-target rounded-full bg-blue-500/90 hover:bg-blue-400 text-white font-medium shadow-responsive animate-responsive"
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
              Flange Types & Specifications
            </h2>
            <p className="text-neutral-400 text-responsive-body max-w-3xl mx-auto">
              Explore our comprehensive range of flanges designed for various
              industrial applications and pressure ratings.
            </p>
          </div>

          <div className="grid-responsive">
            {flangeTypes.map((flange, index) => (
              <motion.div
                key={flange.name}
                custom={index}
                variants={imageContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-blue-400/50"
              >
                <motion.img
                  src={flange.image}
                  alt={flange.name}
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
                      {flange.name}
                    </h4>
                    <p className="text-white/80 text-sm mb-3">
                      {flange.description}
                    </p>
                    <div className="space-y-1">
                      {flange.specs.map((spec, idx) => (
                        <p key={idx} className="text-blue-300/80 text-xs">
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
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/20 to-cyan-500/10 p-responsive shadow-responsive"
          >
            <div className="grid-responsive-2 gap-8">
              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Material Standards
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASTM A105 - Carbon Steel
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASTM A182 - Stainless Steel
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASTM A350 - Low Temperature Steel
                    </span>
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
                    <span className="text-white/90">100% Material Testing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">
                      Dimensional Inspection
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">
                      Surface Finish Verification
                    </span>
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

export default Flanges;
