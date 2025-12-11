import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";

// --- Framer Motion Animation Variants ---
const pageFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8 } 
  },
};

const slideIn = (direction, delay = 0) => ({
    hidden: { 
        opacity: 0, 
        [direction === 'left' ? 'x' : 'x']: direction === 'left' ? -50 : 50 
    },
    visible: { 
        opacity: 1, 
        x: 0, 
        transition: { duration: 0.6, delay: delay } 
    },
});

// ------------------------------------------

const ContactPage = () => {
  // Placeholder state for form data
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Thank you for your inquiry! We will be in touch soon.');
    // In a real application, you would handle API submission here
    setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
  };

  // NOTE: In a real application, you would wrap this content with your Navbar and Footer components.
  // Example: <Navbar /> <motion.main>...</motion.main> <Footer />

  return (
    <motion.main
      className="bg-gray-100"
      variants={pageFadeIn}
      initial="hidden"
      animate="visible"
    >
      
      {/* --- 1. Page Header --- */}
      <div className="bg-gray-900 py-24 sm:py-32 text-center">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h1 className="text-6xl font-extrabold tracking-tight text-white mb-4">
            Contact Blue Paint Services
          </h1>
          <p className="text-2xl leading-8 text-gray-400">
            Ready for a quote or just have a question? We're here to help.
          </p>
        </div>
      </div>
      
      {/* --- 2. Main Content Grid: Form & Info --- */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-3">
            
            {/* --- Left/Center Column: Contact Form (2/3 width) --- */}
            <motion.div
              className="lg:col-span-2 rounded-xl bg-white p-8 shadow-2xl"
              variants={slideIn('left')}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-8 border-b-2 border-purple-600 pb-2">
                Get a Free Estimate
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Two-column layout for Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                      <input
                        type="text" name="name" id="name" value={formData.name} onChange={handleChange} required
                        className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 border p-3"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                      <input
                        type="email" name="email" id="email" value={formData.email} onChange={handleChange} required
                        className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 border p-3"
                      />
                    </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Project Type (e.g., Office Painting, Tile Service)</label>
                  <input
                    type="text" name="subject" id="subject" value={formData.subject} onChange={handleChange} required
                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 border p-3"
                  />
                </div>

                {/* Message Input */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Details of Your Project</label>
                  <textarea
                    name="message" id="message" rows="5" value={formData.message} onChange={handleChange} required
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

            {/* --- Right Column: Contact Information & Map (1/3 width) --- */}
            <motion.div
              className="space-y-10 lg:sticky lg:top-20 lg:h-fit"
              variants={slideIn('right')}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-yellow-500 pb-2">
                Direct Contact
              </h3>
              
              {/* Phone (Purple Accent) */}
              {/* <div className="flex items-start">
                <Phone className="h-7 w-7 text-purple-600 flex-shrink-0 mt-1" />
                <div className="ml-4">
                  <p className="text-xl font-semibold text-gray-900">Call Us</p>
                  <a href="tel:+918144220142" className="text-lg text-gray-600 hover:text-red-600 transition">
                    +91 8144220142
                  </a>
                </div>
              </div> */}
              <div className="flex items-start">
                <Phone className="h-7 w-7 text-purple-600 flex-shrink-0 mt-1" />
                <div className="ml-4">
                  <p className="text-xl font-semibold text-gray-900">Call Us</p>
                  <a href="tel:+918917579722" className="text-lg text-gray-600 hover:text-red-600 transition">
                    +91 8917579722
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <FaWhatsapp className="h-7 w-7 text-purple-600 flex-shrink-0 mt-1" />
                <div className="ml-4">
                   <p className="text-xl font-semibold text-gray-900">Whatsapp</p>
                  <a href="https://wa.me/918917579722" target="_blank" rel="noopener noreferrer" className="text-lg text-gray-600 hover:text-red-600 transition">
                    +91 8917579722
                  </a>
                  {/* <p className="text-sm text-gray-500">Mon - Sat, 9am - 6pm IST</p> */}
                </div>
              </div>

              {/* Email (Purple Accent) */}
              <div className="flex items-start">
                <Mail className="h-7 w-7 text-purple-600 flex-shrink-0 mt-1" />
                <div className="ml-4">
                  <p className="text-xl font-semibold text-gray-900">Email Us</p>
                  <a href="mailto:bluepaint579@gmail.com" className="text-lg text-gray-600 hover:text-red-600 transition">
                    bluepaint579@gmail.com
                  </a>
                  <p className="text-sm text-gray-500">We respond within 24 hours</p>
                </div>
              </div>
              
              {/* Map Placeholder */}
              {/* <div className="mt-8 rounded-xl overflow-hidden shadow-lg border border-gray-300">
                <div className="h-56 w-full bg-gray-300 flex items-center justify-center">
                   <MapPin className="h-10 w-10 text-yellow-500" />
                   <p className="ml-2 text-gray-600 font-medium">Map Location Placeholder</p>
                </div>
                <div className="p-4 bg-white">
                  <p className="text-lg font-semibold text-gray-900">Our Office Location</p>
                  <p className="text-sm text-gray-600">Unit 45, Paint Hub Plaza, New Delhi, 110001, India</p>
                </div>
              </div> */}

            </motion.div>
          </div>
        </div>
      </section>

    </motion.main>
  );
};

export default ContactPage;