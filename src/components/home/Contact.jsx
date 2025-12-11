import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

// --- Framer Motion Animation Variants ---
const sectionFadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const formSlideIn = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: 0.2 },
  },
};

const infoSlideIn = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: 0.2 },
  },
};

// ------------------------------------------

const ContactUsSection = () => {
  // Placeholder state for form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you for your inquiry! We will be in touch soon.");
    // In a real application, you would handle API submission here
    setFormData({ name: "", email: "", subject: "", message: "" }); // Reset form
  };

  return (
    <section className="bg-gray-100 py-18" id="contact">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* --- Section Header (Purple Accent) --- */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={sectionFadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-base font-semibold uppercase leading-7 text-purple-600">
            Get In Touch
          </p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Let's Discuss Your Next Project
          </h2>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Fill out the form below or use the direct contact details to reach
            our team.
          </p>
        </motion.div>

        {/* --- Content Grid: Form (Left) & Info (Right) --- */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
          {/* --- Left Column: Contact Form --- */}
          <motion.div
            className="rounded-xl bg-white p-8 shadow-2xl"
            variants={formSlideIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 border p-3"
                />
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 border p-3"
                />
              </div>

              {/* Subject Input */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700"
                >
                  Subject / Project Type
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 border p-3"
                />
              </div>

              {/* Message Input */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700"
                >
                  Your Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 border p-3"
                />
              </div>

              {/* Submit Button (Red Accent) */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center rounded-lg border border-transparent bg-red-600 px-6 py-3 text-lg font-bold text-white shadow-md transition duration-300 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Submit Inquiry
                <Send className="ml-2 h-5 w-5 transition duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>

          {/* --- Right Column: Contact Information --- */}
          <motion.div
            className="p-8 lg:p-12 space-y-10 lg:sticky lg:top-20 lg:h-fit"
            variants={infoSlideIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Direct Contact
            </h3>
            <p className="text-lg text-gray-600 border-l-4 border-yellow-400 pl-4">
              Prefer to speak directly with our team? Contact us using the
              information below. We are available to answer your questions and
              provide quick estimates.
            </p>

            {/* Phone (Purple Accent) */}
            <div className="flex items-start">
              <Phone className="h-8 w-8 text-purple-600 flex-shrink-0 mt-1" />
              <div className="ml-4">
                <p className="text-xl font-semibold text-gray-900">Call Us</p>
                <a
                  href="tel:+918917579722"
                  className="text-lg text-gray-600 hover:text-red-600 transition"
                >
                  +91 8917579722
                </a>
                {/* <p className="text-sm text-gray-500">Mon - Sat, 9am - 6pm IST</p> */}
              </div>
            </div>
            {/* <div className="flex items-start">
              <Phone className="h-8 w-8 text-purple-600 flex-shrink-0 mt-1" />
              <div className="ml-4">
                <p className="text-xl font-semibold text-gray-900">Call Us</p>
                <a
                  href="tel:+918144220142"
                  className="text-lg text-gray-600 hover:text-red-600 transition"
                >
                  +91 8144220142
                </a>
              </div>
            </div> */}
            <div className="flex items-start">
              <FaWhatsapp className="h-7 w-7 text-purple-600 flex-shrink-0 mt-1" />
              <div className="ml-4">
                <p className="text-xl font-semibold text-gray-900">Whatsapp</p>
                <a
                  href="https://wa.me/918917579722"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-gray-600 hover:text-red-600 transition"
                >
                  +91 8917579722
                </a>
                {/* <p className="text-sm text-gray-500">Mon - Sat, 9am - 6pm IST</p> */}
              </div>
            </div>

            {/* Email (Purple Accent) */}
            <div className="flex items-start">
              <Mail className="h-8 w-8 text-purple-600 flex-shrink-0 mt-1" />
              <div className="ml-4">
                <p className="text-xl font-semibold text-gray-900">Email Us</p>
                <a
                  href="mailto:info@bluepaintservices.co.in"
                  className="text-lg text-gray-600 hover:text-red-600 transition"
                >
                  bluepaint579@gmail.com
                </a>
                <p className="text-sm text-gray-500">
                  We respond within 24 hours
                </p>
              </div>
            </div>

            {/* Address (Purple Accent) */}
            <div className="flex items-start">
              <MapPin className="h-8 w-8 text-purple-600 flex-shrink-0 mt-1" />
              <div className="ml-4">
                <p className="text-xl font-semibold text-gray-900">
                  Our Office
                </p>
                <p className="text-lg text-gray-600">
                  2345/10072 Canal Road, Saptasti Nagar
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsSection;
