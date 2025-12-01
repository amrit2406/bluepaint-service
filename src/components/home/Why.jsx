import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; 
import { ShieldCheck, Palette, Zap, MapPin } from 'lucide-react';

// --- Key Feature Data Array ---
const advantages = [
  { 
    title: 'Guaranteed Quality & Warranty', 
    icon: ShieldCheck, 
    iconBg: 'bg-red-600', 
    description: 'We back our work with a comprehensive warranty. Our focus on preparation ensures a finish that lasts for years, giving you complete peace of mind.' 
  },
  { 
    title: 'Expert Color Consultation', 
    icon: Palette, 
    iconBg: 'bg-yellow-500', 
    description: 'Our specialists provide professional color advice, helping you select the perfect palette that harmonizes with your space, light, and brand identity.' 
  },
  { 
    title: 'Clean, Efficient & On-Time', 
    icon: Zap, 
    iconBg: 'bg-indigo-400', 
    description: 'We prioritize minimizing disruption. Expect meticulous preparation, hyper-efficient execution, and thorough clean-up daily until the project is complete.' 
  },
  { 
    title: 'Local & Trusted Professionals', 
    icon: MapPin, 
    iconBg: 'bg-green-500', 
    description: 'As a local business, we understand the regional environment and are deeply committed to building trust within our community through transparent service.' 
  },
];

// --- Framer Motion Animation Variants ---
const headerFadeIn = {
  hidden: { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const featureCard = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// ------------------------------------------

const WhyChooseUsSection = () => {
  return (
    <section className="bg-gray-900 py-18 relative overflow-hidden" id="why-choose-us">
      {/* Abstract Background Visuals */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {/* The abstract geometric background pattern adds texture and professionalism. */}
        

[Image of an abstract geometric pattern background]

      </div>
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* --- Section Header --- */}
        <motion.div
          className="mx-auto max-w-4xl text-center"
          variants={headerFadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-lg font-semibold uppercase leading-7 tracking-widest text-yellow-400">
            Our Difference
          </p>
          <h2 className="mt-2 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
            Why We Are Your Best Choice
          </h2>
          <p className="mt-6 text-xl leading-8 text-gray-300">
            Choosing a painting contractor is a big decision. We offer clear, non-negotiable advantages that guarantee peace of mind and superior results on every project.
          </p>
        </motion.div>

        {/* --- Features Grid (The Premium Cards) --- */}
        <motion.div
          className="mx-auto mt-20 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {advantages.map((advantage) => (
            <motion.div 
              key={advantage.title} 
              // Glassmorphism/Neumorphism style card for a premium look on a dark background
              className="relative p-7 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-3xl transition duration-500 hover:bg-white/10 hover:border-yellow-400/50 hover:shadow-yellow-500/30 group cursor-pointer"
              variants={featureCard}
            >
              {/* Icon (High-Contrast Accent) */}
              <div className={`flex h-16 w-16 items-center justify-center rounded-xl shadow-lg transition duration-300 group-hover:scale-105 ${advantage.iconBg}`}>
                <advantage.icon className="h-8 w-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="mt-6 text-2xl font-bold leading-8 text-white">
                {advantage.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-base leading-7 text-gray-400">
                {advantage.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Secondary CTA (Red/Yellow Accent) --- */}
        <motion.div
            className="mt-20 text-center"
            variants={headerFadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            <p className="text-2xl font-bold text-white mb-4">
                Ready to transform your property?
            </p>
            
            {/* --- REACT ROUTER DOM LINK IMPLEMENTATION ---
              If you have imported { Link } from 'react-router-dom', use the following component:
            */}
            <Link
              to="/quote" 
              className="inline-block rounded-full bg-red-600 px-10 py-4 text-xl font-bold text-white shadow-lg transition duration-300 hover:bg-red-700 hover:shadow-2xl hover:scale-[1.05] transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Get Your Free Estimate Now
            </Link>


        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUsSection;