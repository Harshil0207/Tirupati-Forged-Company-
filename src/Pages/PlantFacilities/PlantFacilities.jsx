import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlurText  from "../../Components/utils/BlurText";
import Particles from "../../Components/utils/Particles";

gsap.registerPlugin(ScrollTrigger);

function PlantFacilities() {
  const [activeTab, setActiveTab] = useState("manufacturing");
  const [selectedFacility, setSelectedFacility] = useState(null);

  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const facilitiesRef = useRef(null);
  const statsRef = useRef(null);
  const equipmentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 }
      );
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.6 }
      );

      gsap.fromTo(
        facilitiesRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: facilitiesRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        statsRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        equipmentRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: equipmentRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const facilityData = {
    manufacturing: [
      {
        id: 1,
        name: "Main Manufacturing Unit",
        image:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
        description:
          "State-of-the-art manufacturing facility with advanced automation systems",
        specs: [
          "Production Capacity: 50,000 units/month",
          "Automation Level: 85%",
          "Quality Control: ISO 9001:2015",
        ],
        area: "25,000 sq ft",
      },
      {
        id: 2,
        name: "Forging Department",
        image:
          "https://media.istockphoto.com/id/1353796808/photo/young-diverse-team-of-automotive-engineers-working-in-office-at-car-factory-industrial.jpg?s=612x612&w=0&k=20&c=QSFNB6lvgP9wRTntzh1xesQ_jJB2OQP42nLPshXuG-Q=",
        description:
          "Specialized forging operations with hydraulic and mechanical presses",
        specs: [
          "Press Capacity: 2000-8000 tons",
          "Temperature Control: ±10°C",
          "Material Handling: Automated",
        ],
        area: "15,000 sq ft",
      },
      {
        id: 3,
        name: "Machining Center",
        image:
          "https://media.istockphoto.com/id/1275786906/photo/smart-industry-robot-arms-for-digital-factory-production-technology.jpg?s=612x612&w=0&k=20&c=XKtjLs564SuaKCXtfRZYyq4A7JD1cGBNhRLYO3PAjbg=",
        description:
          "Precision machining with CNC technology and quality assurance",
        specs: [
          "CNC Machines: 25 units",
          "Tolerance: ±0.01mm",
          "Surface Finish: Ra 0.8",
        ],
        area: "20,000 sq ft",
      },
    ],
    quality: [
      {
        id: 4,
        name: "Quality Control Lab",
        image:
          "https://media.istockphoto.com/id/1329665165/photo/factory-digitalization-with-information-lines-lying-through-the-high-tech-modern-electronics.jpg?s=612x612&w=0&k=20&c=shxeXxata9vvwKwg6RG0J0KII47g-EBcMPlcSkonbY8=",
        description:
          "Advanced testing and inspection facilities for product validation",
        specs: [
          "Testing Equipment: 50+ units",
          "Certification: NABL accredited",
          "Coverage: 100% inspection",
        ],
        area: "8,000 sq ft",
      },
      {
        id: 5,
        name: "Metallurgical Lab",
        image:
          "https://media.istockphoto.com/id/1648830115/video/timelapse-of-fully-automated-pcb-assembly-line-equipped-with-advanced-high-precision-robot.avif?s=640x640&k=20&c=BefEojFa6Ywy4BupJSiQ-DW9IdMCyd8Pvwi8J9N_t_E=",
        description:
          "Material analysis and characterization for quality assurance",
        specs: [
          "Microscopes: 10 units",
          "Spectrometers: 5 units",
          "Testing Standards: ASTM/ISO",
        ],
        area: "5,000 sq ft",
      },
    ],
    storage: [
      {
        id: 6,
        name: "Raw Material Warehouse",
        image:
          "https://media.istockphoto.com/id/990083620/photo/forklift-handling-sugar-bags-for-stuffing-into-container-for-export.jpg?s=612x612&w=0&k=20&c=GdV8ZLDCVGqbDSR2Vxr7oeaNpMnej47F0h_XsDZR6mA=",
        description:
          "Organized storage for raw materials with inventory management",
        specs: [
          "Storage Capacity: 5000 tons",
          "Climate Control: Yes",
          "Security: 24/7 monitoring",
        ],
        area: "30,000 sq ft",
      },
      {
        id: 7,
        name: "Finished Goods Warehouse",
        image:
          "https://media.istockphoto.com/id/464219597/photo/various-sizes-steel-rods-and-iron-profiles-stacked-up.jpg?s=612x612&w=0&k=20&c=J8QLPsms7F3XTEsy9KUM0ERxxTlcgoUpP8msII80iC0=",
        description:
          "Efficient storage and dispatch system for finished products",
        specs: [
          "Storage Capacity: 10,000 units",
          "Loading Bays: 8 units",
          "Dispatch: Same day",
        ],
        area: "35,000 sq ft",
      },
    ],
  };

  const stats = [
    {
      label: "Total Area",
      value: "138,000 sq ft",
      icon: "🏭",
      description: "Manufacturing footprint",
    },
    {
      label: "Production Lines",
      value: "12",
      icon: "⚙️",
      description: "Active production units",
    },
    {
      label: "Daily Capacity",
      value: "2,000 units",
      icon: "📈",
      description: "Maximum output",
    },
    {
      label: "Employees",
      value: "450+",
      icon: "👥",
      description: "Skilled workforce",
    },
  ];

  const equipment = [
    { name: "CNC Machines", count: "25", category: "Machining" },
    { name: "Forging Presses", count: "8", category: "Forging" },
    { name: "Quality Testing", count: "50+", category: "Inspection" },
    { name: "Material Handling", count: "15", category: "Logistics" },
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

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
            text="Plant & Facilities"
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
            State-of-the-art manufacturing facilities equipped with cutting-edge
            technology and advanced automation systems for precision engineering
            excellence.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section
        ref={statsRef}
        className="container-responsive section-padding space-responsive"
      >
        <div className="grid-responsive">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="group card-responsive bg-gradient-to-br mt-[-80px] from-neutral-900 to-neutral-800/60 border border-white/10 p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-sky-400">
                {stat.value}
              </div>
              <div className="text-white/80">{stat.label}</div>
              <div className="text-xs text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Facilities Tabs */}
      <section
        ref={facilitiesRef}
        className="container-responsive section-padding space-responsive"
      >
        <div className="flex justify-center mb-10">
          <div className="bg-neutral-900/70 border border-white/10 rounded-full p-1 flex backdrop-blur-md shadow-inner">
            {Object.keys(facilityData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-sky-500 text-white shadow-lg"
                    : "text-white/70 hover:bg-white/10"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {facilityData[activeTab].map((facility) => (
            <motion.div
              key={facility.id}
              className="group rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 hover:border-sky-400/50 overflow-hidden shadow-lg hover:shadow-sky-500/20 transition-all duration-300 cursor-pointer"
              whileHover={{ y: -5 }}
              onClick={() => setSelectedFacility(facility)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-semibold">{facility.name}</h3>
                  <p className="text-sm text-white/70">{facility.area}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-neutral-300 mb-3">{facility.description}</p>
                <ul className="space-y-1 text-sm text-neutral-400">
                  {facility.specs.map((spec, i) => (
                    <li key={i} className="flex items-center">
                      <span className="w-2 h-2 bg-sky-400 rounded-full mr-2"></span>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Equipment */}
      <section
        ref={equipmentRef}
        className="container-responsive section-padding space-responsive"
      >
        <div className="grid-responsive">
          {equipment.map((item, index) => (
            <motion.div
              key={item.name}
              className="card-responsive bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl text-sky-400 mb-3">{item.count}</div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {item.name}
              </h3>
              <p className="text-neutral-400">{item.category}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-neutral-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="relative">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.name}
                className="w-full h-64 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-4">
                {selectedFacility.name}
              </h3>
              <p className="text-neutral-300 mb-4">
                {selectedFacility.description}
              </p>
              <div className="mb-4">
                <span className="text-sm font-medium text-sky-400 bg-sky-400/10 px-3 py-1 rounded-full">
                  {selectedFacility.area}
                </span>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Specifications:</h4>
                {selectedFacility.specs.map((spec, index) => (
                  <div
                    key={index}
                    className="flex items-center text-sm text-neutral-400"
                  >
                    <div className="w-2 h-2 bg-sky-400 rounded-full mr-3"></div>
                    {spec}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default PlantFacilities;
