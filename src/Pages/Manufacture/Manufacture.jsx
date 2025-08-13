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

function Manufacture() {
  const forgedProductImages = useMemo(
    () => [
      "https://e7.pngegg.com/pngimages/561/1008/png-clipart-flange-manufacturing-stainless-steel-valve-stainless-miscellaneous-company-thumbnail.png",
      "https://www.tirupatiforge.com/images/products/auto-part.png",
      "https://3.imimg.com/data3/KV/RN/MY-9357494/forged-cam-shaft-250x250.jpg",
      "https://cpimg.tistatic.com/10512451/b/6/Automotive-Transmission-Parts.png",
      "https://s.alicdn.com/@sc04/kf/Hacc4e5d022ea450d8cd1a02896f73b756/High-Quality-CNC-Forged-Wheel-Hub-Auto-Parts-and-Machinery-Made-From-Durable-Alloy-Brass-Carbon-Steel-Iron.png",
      "https://iacpl.co.in/wp-content/uploads/2018/12/Forged-Parts-3.png",
    ],
    []
  );

  const flangeProductImages = useMemo(
    () => [
      "https://www.tirupatiforge.com/images/products/weld-neck.png",
      "https://www.tirupatiforge.com/images/products/slip-on.png",
      "https://www.tirupatiforge.com/images/products/weld-neck.png",
      "https://www.tirupatiforge.com/images/products/blind.png",
      "https://www.tirupatiforge.com/images/products/lap-jiont.png",
      "https://www.tirupatiforge.com/images/products/socket-weld.png",
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src =
      "https://source.unsplash.com/1600x1066/?industry,metal";
  }, []);

  return (
    <div className="relative bg-neutral-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden section-padding">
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

        <div className="container-responsive space-y-6">
          <BlurText
            text="Manufacturing Excellence"
            className="text-responsive-h1 font-docade tracking-tight drop-shadow-[0_6px_30px_rgba(56,189,248,0.35)]"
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
            Precision forged components and high‑performance flanges engineered
            for demanding industries. Explore our process, materials, and
            quality that power real‑world reliability.
          </motion.p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="#catalog"
              className="btn-responsive touch-target rounded-full bg-sky-500/90 hover:bg-sky-400 text-white font-medium shadow-responsive animate-responsive"
            >
              View catalog
            </a>
            <a
              href="#forged"
              className="btn-responsive touch-target rounded-full border border-white/15 hover:bg-white/10 text-white/90 animate-responsive"
            >
              Forged products
            </a>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section
        id="catalog"
        className="container-responsive section-padding space-responsive"
      >
        {/* Forged products */}
        <motion.div
          id="forged"
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-responsive"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-responsive-h2 font-docade tracking-tight">
                Forged Products
              </h2>
              <p className="text-neutral-400 text-responsive-body mt-6 max-w-2xl">
                High‑strength, heat‑treated steel forgings built to exacting
                tolerances for critical applications.
              </p>
            </div>
          </div>

          <div className="card-responsive shadow-responsive bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 p-8">
            <div className="grid-responsive">
              {forgedProductImages.map((src, index) => (
                <motion.div
                  key={src}
                  custom={index}
                  variants={imageContainerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-sky-400/50"
                >
                  <motion.img
                    src={src}
                    alt="Forged product"
                    loading="lazy"
                    onError={handleImageError}
                    className="img-responsive h-56 sm:h-64 md:h-72 lg:h-64 xl:h-72 transition-all duration-700 group-hover:scale-110 object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                      <h4 className="text-white font-medium text-sm">
                        Forged Component
                      </h4>
                      <p className="text-white/70 text-xs">
                        High-strength steel
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Flanges */}
        <motion.div
          id="flanges"
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="space-responsive"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-responsive-h2 font-docade tracking-tight">
                Industrial Flanges
              </h2>
              <p className="text-neutral-400 text-responsive-body mt-6 max-w-2xl">
                A comprehensive range of flanges for pipelines and process
                plants — machined, inspected, and ready for service.
              </p>
            </div>
          </div>

          <div className="card-responsive shadow-responsive bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 p-8">
            <div className="grid-responsive">
              {flangeProductImages.map((src, index) => (
                <motion.div
                  key={src}
                  custom={index}
                  variants={imageContainerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-cyan-400/50"
                >
                  <motion.img
                    src={src}
                    alt="Flange product"
                    loading="lazy"
                    onError={handleImageError}
                    className="img-responsive h-56 sm:h-64 md:h-72 lg:h-64 xl:h-72 transition-all duration-700 group-hover:scale-110 object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                      <h4 className="text-white font-medium text-sm">
                        Industrial Flange
                      </h4>
                      <p className="text-white/70 text-xs">
                        Precision engineered
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-responsive">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sky-600/20 to-cyan-500/10 p-responsive shadow-responsive"
          >
            <div className="flex-responsive items-center gap-responsive">
              <div className="flex-1">
                <h3 className="text-responsive-h3 font-docade">
                  Need a custom forging or flange?
                </h3>
                <p className="mt-2 text-responsive-body text-white/80 max-w-2xl">
                  Share your drawings and specifications. Our team will
                  recommend materials, processes, and lead‑times tailored to
                  your project.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="#contact"
                  className="btn-responsive touch-target rounded-full bg-white text-neutral-900 font-semibold hover:opacity-90 animate-responsive"
                >
                  Get a quote
                </a>
                <a
                  href="#"
                  className="btn-responsive touch-target rounded-full border border-white/20 text-white/90 hover:bg-white/10 animate-responsive"
                >
                  Download catalog
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Manufacture;
