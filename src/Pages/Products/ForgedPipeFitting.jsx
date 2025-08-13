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

function ForgedPipeFitting() {
  const pipeFittings = useMemo(
    () => [
      {
        name: "Elbows",
        image:
          "https://media.istockphoto.com/id/1946203378/vector/metal-elbows-pipe-fittings-3d-rendering.jpg?s=612x612&w=0&k=20&c=HNK0zdqkX8isWpFLyPdDciFfDVq8qa8YbCeawgGT8GY=",
        description: "90° and 45° forged steel elbows for directional changes",
        specs: [
          "Pressure Rating: 3000-9000#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/8" - 4"',
        ],
      },
      {
        name: "Tees",
        image:
          "https://media.istockphoto.com/id/1085683650/photo/plumber-tightening-up-pipework.jpg?s=612x612&w=0&k=20&c=y8xOeoWyiPDYcafl0rdp6f8ibBt9DGZZw7SPI2XB3Fg=",
        description: "Equal and reducing tees for branching connections",
        specs: [
          "Pressure Rating: 3000-9000#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/8" - 4"',
        ],
      },
      {
        name: "Couplings",
        image:
          "https://media.istockphoto.com/id/1689687049/photo/brass-fittings-are-commonly-used-in-water-and-gas-fixtures.jpg?s=2048x2048&w=is&k=20&c=Jf6N4-Zmbxl1aW4pNgT-h9goZZYEB-IBvOgT2ab2Hs8=",
        description: "Full and half couplings for pipe joining applications",
        specs: [
          "Pressure Rating: 3000-9000#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/8" - 4"',
        ],
      },
      {
        name: "Unions",
        image:
          "https://media.istockphoto.com/id/1500226860/photo/plumber-working-in-the-bathroom-plumbing-repair-service-repairing-leaking-sinks-with.jpg?s=612x612&w=0&k=20&c=FiyuoIX7WqYLMAHQQAI59b1fs-e4JDk5SjbyL5fzwc4=",
        description: "Threaded unions for easy disassembly and maintenance",
        specs: [
          "Pressure Rating: 3000-9000#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/8" - 4"',
        ],
      },
      {
        name: "Bushings",
        image:
          "https://media.istockphoto.com/id/1474881554/photo/new-bushings-couplings-threaded-connections-and-nipples-made-of-stainless-steel-a-pile-of.jpg?s=612x612&w=0&k=20&c=R37OIuscaNu-83Cc08QvvncXSbJ7CJlLy_eL6AQU2zk=",
        description: "Reducing bushings for size transitions",
        specs: [
          "Pressure Rating: 3000-9000#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/8" - 4"',
        ],
      },
      {
        name: "Caps",
        image:
          "https://media.istockphoto.com/id/1137610547/photo/choosing-water-pipes-in-the-shop.jpg?s=612x612&w=0&k=20&c=yV4CU-AfnjC9GszTRlbgi32aLzujbBNK8GNbNL_skGQ=",
        description: "Threaded caps for pipe end closures",
        specs: [
          "Pressure Rating: 3000-9000#",
          "Material: Carbon Steel, Alloy Steel",
          'Size Range: 1/8" - 4"',
        ],
      },
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src =
      "https://source.unsplash.com/800x600/?pipe,fitting";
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
          particleColors={["#f59e0b", "#d97706", "#b45309"]}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          alphaParticles
          particleBaseSize={100}
          sizeRandomness={1.0}
          cameraDistance={24}
        />

        <div className="container-responsive space-y-6">
          <BlurText
            text="Forged Pipe Fittings"
            className="text-responsive-h1 font-docade tracking-tight drop-shadow-[0_6px_30px_rgba(217,119,6,0.35)]"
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
            High-strength forged steel pipe fittings designed for critical
            applications. Our fittings meet ASME B16.11 standards and are
            engineered for reliability in demanding environments.
          </motion.p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="#products"
              className="btn-responsive touch-target rounded-full bg-amber-500/90 hover:bg-amber-400 text-white font-medium shadow-responsive animate-responsive"
            >
              View Products
            </a>
            <a
              href="#standards"
              className="btn-responsive touch-target rounded-full border border-white/15 hover:bg-white/10 text-white/90 animate-responsive"
            >
              Standards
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
              Pipe Fitting Types
            </h2>
            <p className="text-neutral-400 text-responsive-body max-w-3xl mx-auto">
              Comprehensive range of forged steel pipe fittings for
              high-pressure and high-temperature applications in various
              industries.
            </p>
          </div>

          <div className="grid-responsive">
            {pipeFittings.map((fitting, index) => (
              <motion.div
                key={fitting.name}
                custom={index}
                variants={imageContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-amber-400/50"
              >
                <motion.img
                  src={fitting.image}
                  alt={fitting.name}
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
                      {fitting.name}
                    </h4>
                    <p className="text-white/80 text-sm mb-3">
                      {fitting.description}
                    </p>
                    <div className="space-y-1">
                      {fitting.specs.map((spec, idx) => (
                        <p key={idx} className="text-amber-300/80 text-xs">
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

      {/* Standards */}
      <section id="standards" className="section-padding bg-neutral-900/50">
        <div className="container-responsive">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-amber-600/20 to-orange-500/10 p-responsive shadow-responsive"
          >
            <div className="grid-responsive-2 gap-8">
              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  ASME Standards
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASME B16.11 - Forged Fittings
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                    <span className="text-white/90">ASME B16.5 - Flanges</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASME B16.9 - Wrought Fittings
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Material Grades
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASTM A105 - Carbon Steel
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASTM A182 - Stainless Steel
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">
                      ASTM A350 - Low Temperature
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

export default ForgedPipeFitting;
