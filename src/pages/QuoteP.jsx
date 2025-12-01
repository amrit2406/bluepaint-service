import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

// ⚠️ IMPORTANT: REPLACE THIS WITH YOUR ACTUAL WHATSAPP NUMBER (Country Code + Number, no + or spaces)
const WHATSAPP_NUMBER = "918917579722";

// List of all services created in the Services Page for the dropdown
const serviceOptions = [
  "Residential Painting",
  "Commercial Painting",
  "College Project",
  "Mall Project",
  "Office Project",
  "Warehouse Project",
  "School Project",
  "Restoration Project",
  "Vehicle Painting",
  "Tile Service",
  "Marble Service",
  "Polish Work",
  "Architect Service",
  "Construction Service",
  "Other",
];

// --- Framer Motion Animation Variants ---
const pageFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const formSectionSlideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, type: "spring", stiffness: 100, damping: 20 },
  },
};

// --- Custom Form Components (To handle repetitive styling) ---
const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  accent = "purple",
}) => (
  <div className="col-span-1">
    <label
      htmlFor={name}
      className="block text-sm font-semibold text-gray-700 mb-1"
    >
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      // Note: Tailwind requires color classes to be fully present to be compiled,
      // so dynamic classes like `focus:border-${accent}-500` might not work without
      // a configuration file or explicitly listing common variants.
      // For this code, we rely on the colors being used elsewhere (like in SectionHeader)
      // or assume a configuration that supports them.
      className={`mt-1 block w-full rounded-lg border-2 border-gray-200 shadow-sm p-3 transition duration-200 focus:border-${accent}-500 focus:ring-1 focus:ring-${accent}-500`}
    />
  </div>
);

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  accent = "purple",
}) => (
  <div className="col-span-1">
    <label
      htmlFor={name}
      className="block text-sm font-semibold text-gray-700 mb-1"
    >
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      required={required}
      className={`mt-1 block w-full rounded-lg border-2 border-gray-200 shadow-sm p-3 transition duration-200 focus:border-${accent}-500 focus:ring-1 focus:ring-${accent}-500 bg-white`}
    >
      {options.map((opt, index) => (
        <option key={index} value={opt.value || opt.label}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

// ------------------------------------------

const QuotePage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    serviceType: "",
    timeline: "",
    isCommercial: "No",
    areaSize: "",
    scopeDescription: "",
    budget: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /**
   * 🟢 UPDATED: This function now formats the form data and opens a WhatsApp link.
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Format the data into a readable message string using URL encoding (%0A for new line, etc.)
    const message =
      `*NEW QUOTE REQUEST (Web Form)*%0A%0A` +
      `*Section 1: Contact Details*%0A` +
      `Name: ${formData.name}%0A` +
      `Email: ${formData.email}%0A` +
      `Phone: ${formData.phone}%0A` +
      `Project Type: ${
        formData.isCommercial === "Yes" ? "Commercial" : "Residential"
      }%0A%0A` +
      `*Section 2: Project Logistics*%0A` +
      `Location: ${formData.address}%0A` +
      `Service: ${formData.serviceType}%0A` +
      `Timeline: ${formData.timeline}%0A%0A` +
      `*Section 3: Scope & Details*%0A` +
      `Area Size: ${formData.areaSize}%0A` +
      `Budget: ${formData.budget || "N/A"}%0A` +
      `Description:%0A${formData.scopeDescription.replace(
        /\n/g,
        "%0A"
      )}%0A%0A` +
      `_Submitted via Website_`;

    // 2. We use encodeURIComponent to ensure all characters are safely handled in the URL
    const encodedMessage = encodeURIComponent(message);

    // 3. Construct the final WhatsApp API URL
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // 4. Open the WhatsApp link in a new tab
    window.open(whatsappUrl, "_blank");

    // Optional: Provide instant feedback to the user on the site
    alert(
      "Redirecting to WhatsApp! Please check the new tab to send your pre-filled quote request."
    );

    // Optional: Clear the form after redirection (uncomment if desired)
    // setFormData({ name: '', email: '', phone: '', address: '', serviceType: '', timeline: '', isCommercial: 'No', areaSize: '', scopeDescription: '', budget: '' });
  };

  const SectionHeader = ({ number, title, accent }) => (
    <h2 className="flex items-center text-3xl font-extrabold text-gray-900 pb-3 mb-8 relative">
      <span
        // Dynamically sets background color using the accent prop
        className={`h-12 w-12 flex items-center justify-center rounded-full bg-${accent}-600 text-white text-xl font-mono mr-4 shadow-md`}
      >
        {number}
      </span>
      {title}
      {/* Decorative underline */}
      <span
        className={`absolute bottom-0 left-0 w-full h-1 bg-${accent}-200`}
      />
    </h2>
  );

  return (
    <motion.main
      className="bg-gray-100"
      variants={pageFadeIn}
      initial="hidden"
      animate="visible"
    >
      {/* --- 1. Page Header --- */}
      <div className="bg-purple-700 py-20 text-center text-white relative overflow-hidden">
        {/* Visual Accent */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-800 to-purple-500 opacity-90"></div>
        <div className="absolute top-0 right-0 h-40 w-40 bg-red-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

        <div className="mx-auto max-w-4xl px-6 lg:px-8 relative z-10">
          <h1 className="text-6xl font-extrabold tracking-tight mb-4">
            Get Your Free Estimate
          </h1>
          <p className="text-xl leading-8 font-light opacity-90">
            Tell us about your project. The more detail you provide, the more
            accurate and tailored your estimate will be.
          </p>
          <div className="mt-6 flex justify-center space-x-6 text-yellow-300">
            <span className="flex items-center text-lg">
              <CheckCircle className="h-5 w-5 mr-2" /> No Obligation
            </span>
            <span className="flex items-center text-lg">
              <CheckCircle className="h-5 w-5 mr-2" /> Expert Consultation
            </span>
          </div>
        </div>
      </div>

      {/* --- 2. Main Form Area --- */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-14 bg-white p-8 md:p-14 rounded-3xl shadow-2xl shadow-gray-300/60 border border-gray-200"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* --- Section 1: Contact Information (Purple Accent) --- */}
            <motion.div variants={formSectionSlideUp}>
              <SectionHeader
                number="1"
                title="Your Contact Details"
                accent="purple"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  accent="purple"
                />
                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  accent="purple"
                />
                <InputField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  accent="purple"
                />

                <SelectField
                  label="Is this a commercial project?"
                  name="isCommercial"
                  value={formData.isCommercial}
                  onChange={handleChange}
                  required
                  accent="purple"
                  options={[
                    { label: "No (Residential)", value: "No" },
                    { label: "Yes (Commercial)", value: "Yes" },
                  ]}
                />
              </div>
            </motion.div>

            {/* --- Section 2: Project Logistics (Red Accent) --- */}
            <motion.div variants={formSectionSlideUp}>
              <SectionHeader
                number="2"
                title="Project Logistics"
                accent="red"
              />
              <div className="space-y-8">
                <InputField
                  label="Project Address / Location"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  accent="red"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <SelectField
                    label="Primary Service Required"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                    accent="red"
                    options={[
                      { label: "-- Select a Service --", value: "" },
                      ...serviceOptions.map((s) => ({ label: s, value: s })),
                    ]}
                  />

                  <SelectField
                    label="Desired Start Timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    required
                    accent="red"
                    options={[
                      { label: "-- Select Timeline --", value: "" },
                      { label: "Within 1-2 Weeks", value: "1-2 Weeks" },
                      { label: "1 Month", value: "1 Month" },
                      { label: "2-3 Months", value: "2-3 Months" },
                      {
                        label: "Just Exploring / Flexible",
                        value: "Exploring",
                      },
                    ]}
                  />
                </div>
              </div>
            </motion.div>

            {/* --- Section 3: Scope of Work (Yellow Accent) --- */}
            <motion.div variants={formSectionSlideUp}>
              {/* ✅ TAILWIND SAFELIST FOR YELLOW (required for dynamic classes) */}
              <div className="hidden">
                bg-yellow-600 bg-yellow-200 focus:border-yellow-500
                focus:ring-yellow-500 border-yellow-500 text-yellow-600
              </div>

              <SectionHeader
                number="3"
                title="Scope & Details"
                accent="yellow"
              />

              <div className="space-y-8">
                <InputField
                  label="Approximate Area Size (Sq. Ft / Rooms)"
                  name="areaSize"
                  value={formData.areaSize}
                  onChange={handleChange}
                  placeholder="e.g., 1500 Sq. Ft, 4 Rooms & Hall, Exterior only"
                  accent="yellow"
                />

                <div>
                  <label
                    htmlFor="scopeDescription"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    Detailed Description of Work Needed{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    name="scopeDescription"
                    id="scopeDescription"
                    rows="5"
                    value={formData.scopeDescription}
                    onChange={handleChange}
                    required
                    placeholder="E.g., Interior walls, minor patching needed, trim and ceiling excluded, specific colors/brands desired."
                    className="mt-1 block w-full rounded-lg border-2 border-gray-200 shadow-sm p-3 transition duration-200 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
                  />
                </div>

                <InputField
                  label="Target Budget Range (Optional, helps us tailor solutions)"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="e.g., ₹50,000 - ₹75,000, or leave blank"
                  accent="yellow"
                />
              </div>
            </motion.div>

            {/* --- Final Submit Button (Red CTA) --- */}
            <motion.div variants={formSectionSlideUp} className="pt-2">
              <button
                type="submit"
                className="group flex w-full items-center justify-center rounded-full border border-transparent bg-red-600 px-4 py-4 text-xl font-bold text-white shadow-xl shadow-red-600/30 transition duration-300 hover:bg-red-700 hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-offset-2"
              >
                Submit Quote Request via WhatsApp
                <Send className="ml-3 h-6 w-6 transition duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </motion.form>
        </div>
      </section>
    </motion.main>
  );
};

export default QuotePage;
