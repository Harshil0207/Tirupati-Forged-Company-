import React, { useState } from "react";
import { motion } from "framer-motion";
import Particles from "../../Components/utils/Particles.jsx";
import BlurText from "../../Components/utils/BlurText.jsx";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 },
};

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  const subjects = [
    "General Inquiry",
    "Product Information",
    "Technical Support",
    "Business Partnership",
    "Quality Assurance",
    "Investor Relations",
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required.";
    if (
      !formData.email.trim() ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)
    )
      newErrors.email = "Valid Email is required.";
    if (!formData.phone.trim() || !/^\+?\d{7,15}$/.test(formData.phone))
      newErrors.phone = "Valid Phone Number is required.";
    if (!formData.subject.trim())
      newErrors.subject = "Please select a subject.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    return newErrors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
      setTimeout(() => setSubmitSuccess(false), 4000);
    }, 1500);
  };

  const inputBase =
    "w-full rounded-lg bg-neutral-800/60 border border-neutral-700 text-neutral-100 px-4 pt-5 pb-2 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all";
  const labelBase =
    "absolute left-4 top-2 text-neutral-400 text-sm transition-all";

  return (
    <div className="relative bg-neutral-950 text-white">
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
            text="Contact Us"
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
            Get in touch with our team for inquiries, support, or business
            partnerships. We also welcome media inquiries, job applications, and
            collaboration proposals.
          </motion.p>
        </div>
      </section>
      <section className="container-responsive section-padding grid lg:grid-cols-2 gap-12">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="card-responsive shadow-responsive bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 p-8 space-y-6"
        >
          <h2 className="text-responsive-h2 font-docade">Get In Touch</h2>
          <p className="text-neutral-400 text-responsive-body">
            Reach out to us for customer service, supplier relations, media
            interviews, and any other queries.
          </p>
          {[
            {
              title: "Address",
              text: (
                <>
                  Kotda Sangani, Survey No.92, Rajkot Gondal National Highway,
                  <br />
                  27 Village, Hadamtala, Rajkot, Gujarat 360030
                </>
              ),
            },
            {
              title: "Phone",
              text: (
                <>
                  +91 9876543210
                  <br />
                  +91 9876543211
                </>
              ),
            },
            {
              title: "Email",
              text: (
                <>
                  info@manufacturing.com
                  <br />
                  sales@manufacturing.com
                </>
              ),
            },
            {
              title: "Working Hours",
              text: (
                <>
                  Mon - Fri: 8:00 AM - 8:00 PM
                  <br />
                  Sat: 9:00 AM - 6:00 PM
                  <br />
                  Sun: 10:00 AM - 4:00 PM
                </>
              ),
            },
            {
              title: "Social Media",
              text: (
                <>
                  Twitter: @manufacturing
                  <br />
                  LinkedIn: Manufacturing Ltd.
                </>
              ),
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-sm"
            >
              <h3 className="text-lg font-semibold text-white mb-1">
                {item.title}
              </h3>
              <p className="text-neutral-300 text-sm">{item.text}</p>
            </div>
          ))}
        </motion.div>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-responsive shadow-responsive bg-gradient-to-br from-neutral-900 to-neutral-800/60 border border-white/10 p-8"
        >
          <h2 className="text-responsive-h3 font-docade mb-6">Send Message</h2>
          {submitSuccess && (
            <div className="mb-6 p-4 bg-green-600/20 border border-green-500/30 text-green-300 rounded-lg">
              Thank you! Your message has been submitted successfully.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { name: "name", type: "text", label: "Full Name *" },
              { name: "email", type: "email", label: "Email Address *" },
              { name: "phone", type: "tel", label: "Phone Number *" },
              { name: "company", type: "text", label: "Company Name" },
            ].map((field, idx) => (
              <div key={idx} className="relative">
                <input
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  placeholder={
                    focusedField === field.name
                      ? ""
                      : field.label.replace(" *", "")
                  }
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField(field.name)}
                  onBlur={() => setFocusedField("")}
                  required={field.label.includes("*")}
                  className={`${inputBase}`}
                />
                {errors[field.name] && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors[field.name]}
                  </p>
                )}
              </div>
            ))}
            <div className="relative">
              <select
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("subject")}
                onBlur={() => setFocusedField("")}
                required
                className={`${inputBase} appearance-none pr-8 text-neutral-300`}
              >
                <option value="" disabled>
                  {focusedField === "subject" ? "" : "Select a subject"}
                </option>
                {subjects.map((sub, i) => (
                  <option key={i} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
              {errors.subject && (
                <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
              )}
            </div>
            <div className="relative">
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                placeholder={focusedField === "message" ? "" : "Message"}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField("")}
                required
                className={`${inputBase} resize-none`}
              />
              {errors.message && (
                <p className="text-red-400 text-xs mt-1">{errors.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-responsive touch-target rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 hover:from-sky-400 hover:to-cyan-300 text-white font-medium shadow-lg w-full transition-all duration-200"
            >
              {isSubmitting ? "Submitting..." : "Send Message"}
            </button>
          </form>
        </motion.div>
      </section>
      <section className="section-padding container-responsive">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-white/10 shadow-responsive"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.5004738436132!2d70.78896031495057!3d22.068695985444414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395837a30ef42767%3A0xf327747958dba840!2sTirupati%20Forge%20Ltd.!5e0!3m2!1sen!2sin!4v1677588684078!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Manufacturing Industrial Estate Location"
            className="w-full h-[70vh]"
          ></iframe>
        </motion.div>
      </section>
    </div>
  );
}

export default ContactUs;
