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

function Shareholding() {
  const majorShareholders = useMemo(
    () => [
      {
        name: "John Smith",
        stake: "35%",
        img: "https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg?s=612x612&w=0&k=20&c=buXwOYjA_tjt2O3-kcSKqkTp2lxKWJJ_Ttx2PhYe3VM=",
      },
      {
        name: "Global Investments Ltd.",
        stake: "25%",
        img: "https://media.istockphoto.com/id/511061090/photo/business-office-building-in-london-england.jpg?s=612x612&w=0&k=20&c=nYAn4JKoCqO1hMTjZiND1PAIWoABuy1BwH1MhaEoG6w=",
      },
      {
        name: "Mary Johnson",
        stake: "15%",
        img: "https://media.istockphoto.com/id/1915382108/photo/smiling-friendly-confident-millennial-caucasian-lady-manager-teacher-in-formal-wear-with.jpg?s=612x612&w=0&k=20&c=TkrRP273eXURjstyDZHFH4lkrE6OFmVJ9ZCrgLoPfIw=",
      },
      {
        name: "Institutional Fund A",
        stake: "10%",
        img: "https://media.istockphoto.com/id/1312550959/photo/the-city-of-london-skyline-at-night-united-kingdom.jpg?s=612x612&w=0&k=20&c=Ro-QI9Khk3I9ILVW4hBc26NEmIViFRGveaqVuvWeVJs=",
      },
      {
        name: "Other Investors",
        stake: "15%",
        img: "https://media.istockphoto.com/id/1460172015/photo/businessmen-making-handshake-with-partner-greeting-dealing-merger-and-acquisition-business.jpg?s=612x612&w=0&k=20&c=IyQrIahedSW3WKsHSNsqtvX8dnzI1augnrtRrVeN3Dw=",
      },
    ],
    []
  );

  const ownershipStructure = useMemo(
    () => [
      {
        name: "Promoters",
        stake: "50%",
        img: "https://media.istockphoto.com/id/1424006543/photo/smartphone-blank-screen-with-empty-space-for-mobile-app-on-screen-on-hand-cheerful-asian-woman.jpg?s=612x612&w=0&k=20&c=nGKBzjcg41TP5Yq40rrjWNYJ4ATFL5rftb6JojPJBWA=",
      },
      {
        name: "Institutional Investors",
        stake: "35%",
        img: "https://media.istockphoto.com/id/1047549798/photo/indian-team-working-together-and-looking-on-a-screen-of-laptop.jpg?s=612x612&w=0&k=20&c=gJqsl_4VH3es693-7_-Bdx0v-2Mj_QBAheuFPxrBAdA=",
      },
      {
        name: "Public Shareholding",
        stake: "15%",
        img: "https://media.istockphoto.com/id/513439341/photo/portrait-of-enthusiastic-business-people-in-circle.jpg?s=612x612&w=0&k=20&c=oxwsq8WGFT0ixmSojntYBEZqifne4P7DlqOWbXCqWUk=",
      },
    ],
    []
  );

  const handleImageError = useCallback((event) => {
    event.currentTarget.src =
      "https://source.unsplash.com/1600x1066/?business,corporate";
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
            text="Shareholding Information"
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
            Transparent and up-to-date shareholding structure for stakeholders
            and investors. Explore our major shareholders and ownership
            distribution.
          </motion.p>
        </div>
      </section>

      {/* Major Shareholders */}
      <section className="container-responsive section-padding space-responsive">
        <motion.div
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
                Major Shareholders
              </h2>
              <p className="text-neutral-400 text-responsive-body mt-6 max-w-2xl">
                The following table highlights our largest individual and
                institutional stakeholders.
              </p>
            </div>
          </div>

          <div className="card-responsive shadow-responsive bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 p-8">
            <div className="grid-responsive">
              {majorShareholders.map((shareholder, index) => (
                <motion.div
                  key={shareholder.name}
                  custom={index}
                  variants={imageContainerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-sky-400/50"
                >
                  <motion.img
                    src={shareholder.img}
                    alt={shareholder.name}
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
                        {shareholder.name}
                      </h4>
                      <p className="text-white/70 text-xs">
                        Stake: {shareholder.stake}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Ownership Structure */}
        <motion.div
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
                Ownership Structure
              </h2>
              <p className="text-neutral-400 text-responsive-body mt-6 max-w-2xl">
                Our shareholding is diversified across promoters, institutions,
                and public investors.
              </p>
            </div>
          </div>

          <div className="card-responsive shadow-responsive bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 p-8">
            <div className="grid-responsive">
              {ownershipStructure.map((owner, index) => (
                <motion.div
                  key={owner.name}
                  custom={index}
                  variants={imageContainerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-cyan-400/50"
                >
                  <motion.img
                    src={owner.img}
                    alt={owner.name}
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
                        {owner.name}
                      </h4>
                      <p className="text-white/70 text-xs">
                        Stake: {owner.stake}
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
                  Want detailed investor reports?
                </h3>
                <p className="mt-2 text-responsive-body text-white/80 max-w-2xl">
                  Download our latest shareholding pattern and annual investor
                  report for in-depth insights.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="#contact"
                  className="btn-responsive touch-target rounded-full bg-white text-neutral-900 font-semibold hover:opacity-90 animate-responsive"
                >
                  Contact IR Team
                </a>
                <a
                  href="#"
                  className="btn-responsive touch-target rounded-full border border-white/20 text-white/90 hover:bg-white/10 animate-responsive"
                >
                  Download Report
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Shareholding;
