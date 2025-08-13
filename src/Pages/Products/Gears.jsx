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

function Gears() {
  const gearTypes = useMemo(
    () => [
      {
        name: "Spur Gears",
        image:
          "https://media.istockphoto.com/id/1220591821/photo/robot-and-human-hand-with-gears.jpg?s=612x612&w=0&k=20&c=pq02J6tiAVLKD6jjkMI1AJgIAJqcZV2Y2ZCEeINYvdU=",
        description: "Straight-cut gears for parallel shaft applications",
        specs: [
          "Pressure Angle: 20°",
          "Material: Forged Steel",
          "Teeth: 12-200",
        ],
      },
      {
        name: "Helical Gears",
        image:
          "https://media.istockphoto.com/id/1180360844/photo/mechanical-gearbox-cross-section-helical-gear-close-up.jpg?s=612x612&w=0&k=20&c=K0gUcRoqt8v9mDEJXhHtPtc_-i8JapgBFu0SDyy1LiU=",
        description: "Angled teeth for smooth, quiet operation",
        specs: [
          "Helix Angle: 15°-45°",
          "Material: Forged Steel",
          "Teeth: 12-200",
        ],
      },
      {
        name: "Bevel Gears",
        image:
          "https://media.istockphoto.com/id/1157362208/photo/spiral-bevel-gear.jpg?s=612x612&w=0&k=20&c=fupvH6cVLbydJ5RmP0l1w2ioMyigoVOZz93_qUUMbaA=",
        description: "Conical gears for intersecting shaft applications",
        specs: [
          "Pressure Angle: 20°",
          "Material: Forged Steel",
          "Teeth: 12-200",
        ],
      },
      {
        name: "Worm Gears",
        image:
          "https://media.istockphoto.com/id/837246710/photo/worm-gear-worm-wheel-and-shaft.jpg?s=612x612&w=0&k=20&c=TjiCP5x9wQaV7KIbakiJ3H86UTC9cay3CHAuAeDF2r4=",
        description: "High reduction ratio gears for heavy loads",
        specs: [
          "Ratio: 5:1 to 100:1",
          "Material: Forged Steel",
          "Efficiency: 60-90%",
        ],
      },
      {
        name: "Rack & Pinion",
        image:
          "https://media.istockphoto.com/id/1157663895/photo/linear-rack-gear-with-a-pinion-gear-mechanism-for-linear-precision-mechanical-motion-often.jpg?s=612x612&w=0&k=20&c=Zfkcffu66YabXQyK1NTe3CHhUGYIT_fW0BRuYiZtJZY=",
        description: "Linear motion conversion systems",
        specs: ["Module: 1-10", "Material: Forged Steel", "Length: Custom"],
      },
      {
        name: "Planetary Gears",
        image:
          "https://media.istockphoto.com/id/503889417/photo/planetary-reducer-from-metallic-gear-on-white-background.jpg?s=612x612&w=0&k=20&c=PHbc5MLC8dPNGM1BmgIFsLsTU_NiNGchCqOFjVopfDQ=",
        description: "Compact, high-torque gear systems",
        specs: [
          "Ratio: 3:1 to 10:1",
          "Material: Forged Steel",
          "Efficiency: 95%+",
        ],
      },
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src =
      "https://source.unsplash.com/800x600/?gear,industrial";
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
          particleColors={["#8b5cf6", "#7c3aed", "#6d28d9"]}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          alphaParticles
          particleBaseSize={100}
          sizeRandomness={1.0}
          cameraDistance={24}
        />

        <div className="container-responsive space-y-6">
          <BlurText
            text="Precision Gears"
            className="text-responsive-h1 font-docade tracking-tight drop-shadow-[0_6px_30px_rgba(139,92,246,0.35)]"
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
            High-precision forged steel gears engineered for demanding
            applications. From power transmission to motion control, our gears
            deliver reliable performance and long service life.
          </motion.p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="#products"
              className="btn-responsive touch-target rounded-full bg-violet-500/90 hover:bg-violet-400 text-white font-medium shadow-responsive animate-responsive"
            >
              View Products
            </a>
            <a
              href="#capabilities"
              className="btn-responsive touch-target rounded-full border border-white/15 hover:bg-white/10 text-white/90 animate-responsive"
            >
              Capabilities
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
              Gear Types & Applications
            </h2>
            <p className="text-neutral-400 text-responsive-body max-w-3xl mx-auto">
              Comprehensive range of precision gears designed for various
              industrial applications and power transmission requirements.
            </p>
          </div>

          <div className="grid-responsive">
            {gearTypes.map((gear, index) => (
              <motion.div
                key={gear.name}
                custom={index}
                variants={imageContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-violet-400/50"
              >
                <motion.img
                  src={gear.image}
                  alt={gear.name}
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
                      {gear.name}
                    </h4>
                    <p className="text-white/80 text-sm mb-3">
                      {gear.description}
                    </p>
                    <div className="space-y-1">
                      {gear.specs.map((spec, idx) => (
                        <p key={idx} className="text-violet-300/80 text-xs">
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

      {/* Capabilities */}
      <section id="capabilities" className="section-padding bg-neutral-900/50">
        <div className="container-responsive">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 to-purple-500/10 p-responsive shadow-responsive"
          >
            <div className="grid-responsive-2 gap-8">
              <div>
                <h3 className="text-responsive-h3 font-docade mb-4">
                  Manufacturing Capabilities
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-violet-400 rounded-full"></div>
                    <span className="text-white/90">CNC Gear Hobbing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-violet-400 rounded-full"></div>
                    <span className="text-white/90">Precision Grinding</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-violet-400 rounded-full"></div>
                    <span className="text-white/90">Heat Treatment</span>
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
                    <span className="text-white/90">AGMA Standards</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">DIN Standards</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-white/90">Custom Specifications</span>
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

export default Gears;
