import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import hero from "../../assets/bps-hero.png";

// --- Framer Motion Animation Variants ---
const sectionContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.15,
    },
  },
};

const textItem = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 120, damping: 15 },
  },
};

const visualItem = {
  hidden: { x: 50, opacity: 0, rotate: -5 },
  visible: {
    x: 0,
    opacity: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 80, damping: 15, delay: 0.3 },
  },
};

const HeroSectionV2 = () => {
  return (
    <section className="overflow-hidden bg-gray-50 py-6">
      <motion.div
        className="mx-auto max-w-7xl px-6 lg:px-8"
        variants={sectionContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-24">
          {/* -------------------------------- LEFT CONTENT -------------------------------- */}
          <div className="lg:py-12">
            {/* Tagline */}
            <motion.p
              className="text-sm font-semibold uppercase tracking-widest text-yellow-500"
              variants={textItem}
            >
              Your Vision, Our Canvas
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              className="mt-4 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl"
              variants={textItem}
            >
              The Art of Painting. Made{" "}
              <span className="text-purple-600">Simple.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="mt-6 text-xl leading-8 text-gray-600"
              variants={textItem}
            >
              We provide professional residential and commercial painting
              services, focusing on quality, cleanliness, and client
              satisfaction in every coat.
            </motion.p>

            {/* Features */}
            <motion.div className="mt-8 space-y-4" variants={textItem}>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
                <span className="ml-3 text-lg text-gray-700">
                  Detailed Planning & Cleanup
                </span>
              </div>

              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
                <span className="ml-3 text-lg text-gray-700">
                  Worry-Free, Guaranteed Quality
                </span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-x-6"
              variants={textItem}
            >
              {/* Primary Button */}
              <Link
                to="/quote"
                className="group inline-flex items-center justify-center w-full sm:w-auto rounded-lg bg-red-600 px-8 py-4 text-lg sm:text-xl font-bold text-white shadow-xl transition duration-300 hover:bg-red-700 hover:shadow-2xl"
              >
                Start Your Project Today
              </Link>

              {/* Secondary Button */}
              <Link
                to="/services"
                className="w-full sm:w-auto text-center text-base sm:text-lg font-semibold leading-6 text-gray-900 transition duration-300 hover:text-purple-600"
              >
                View Services →
              </Link>
            </motion.div>
          </div>

          {/* -------------------------------- RIGHT IMAGE -------------------------------- */}
          <motion.div className="mt-6 lg:mt-0 relative" variants={visualItem}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <img
                src={hero}
                alt="Hero Visual"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSectionV2;
