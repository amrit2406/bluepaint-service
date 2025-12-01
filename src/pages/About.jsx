import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Target,
  HeartHandshake,
  Users,
  CalendarDays,
  PaintRoller,
} from "lucide-react";
import abt from "../assets/bps-about.png";
import WhyChooseUsSection from "../components/home/Why";
import FAQSection from "../components/home/Faq";

// --- Framer Motion Animation Variants ---
const pageFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemSlideUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100 },
  },
};

// --- Statistics Data (Red & Yellow Accents) ---
const stats = [
  {
    id: 1,
    name: "Years of Industry Experience",
    value: "15+",
    color: "text-red-600",
    icon: CalendarDays,
  },
  {
    id: 2,
    name: "Projects Successfully Completed",
    value: "1000+",
    color: "text-yellow-500",
    icon: Award,
  },
  {
    id: 3,
    name: "Certified & Trained Professionals",
    value: "50+",
    color: "text-purple-600",
    icon: Users,
  },
];

// --- Value Pillars Data (Purple & Yellow Accents) ---
const valuePillars = [
  {
    icon: HeartHandshake,
    title: "Integrity First",
    description:
      "Operating with transparency, honesty, and clear communication in every client interaction.",
  },
  {
    icon: Target,
    title: "Precision & Quality",
    description:
      "From meticulous preparation to the final inspection, we ensure a flawless, long-lasting finish.",
  },
  {
    icon: PaintRoller,
    title: "Innovation & Efficiency",
    description:
      "Leveraging the latest techniques and technology for fast, clean, and sustainable painting solutions.",
  },
];

// ------------------------------------------

const AboutUsPage = () => {
  // NOTE: In a real application, you would wrap this content with your Navbar and Footer components.
  // Example: <Navbar /> <motion.main>...</motion.main> <Footer />

  return (
    <motion.main
      className="bg-white min-h-screen"
      variants={pageFadeIn}
      initial="hidden"
      animate="visible"
    >
      {/* --- 1. Hero Header --- */}
      <div className="bg-gray-100 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.h1
            className="text-6xl font-extrabold tracking-tight text-purple-700 mb-4"
            variants={itemSlideUp}
          >
            Our Story: Beyond the Color
          </motion.h1>
          <motion.p
            className="text-2xl leading-8 text-gray-600 max-w-3xl mx-auto"
            variants={itemSlideUp}
          >
            For over 15 years, Blue Paint Services has been dedicated to
            transforming spaces and building client trust, one perfect coat at a
            time.
          </motion.p>
        </div>
      </div>
      ---
      {/* --- 2. Mission & History Block --- */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-20">
          {/* Mission */}
          <motion.div className="lg:col-span-2" variants={itemSlideUp}>
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-6">
              Our Commitment to Excellence
            </h2>
            <p className="text-xl leading-8 text-gray-700 mb-6 border-l-4 border-yellow-500 pl-4 italic">
              "We believe that a new coat of paint is more than aesthetics—it’s
              an investment in your property’s longevity and your quality of
              life. Our mission is to protect that investment with unparalleled
              craftsmanship."
            </p>
            <p className="text-lg leading-7 text-gray-600">
              Founded in New Delhi, Blue Paint Services began with a simple
              goal: to elevate the standard of painting services in the region.
              We focus heavily on meticulous preparation, using only premium,
              high-grade materials to ensure every finish is flawless and
              durable. Whether it's a large-scale commercial complex or a
              detailed residential renovation, our certified team approaches
              every project with the same level of dedication and
              professionalism.
            </p>
          </motion.div>

          {/* Image Box */}
          <motion.div
            className="rounded-xl overflow-hidden shadow-xl"
            variants={itemSlideUp}
          >
            <div className="h-full min-h-[300px] w-full bg-gray-100">
              <img
                src={abt} // ← Replace with your real image path
                alt="Service Visual"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
      ---
      {/* --- 3. Statistics (Red/Yellow/Purple) --- */}
      {/* <div className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.dl 
            className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat) => (
              <motion.div key={stat.id} className="mx-auto flex max-w-xs flex-col gap-y-4" variants={itemSlideUp}>
                <stat.icon className={`h-10 w-10 mx-auto ${stat.color}`} />
                <dt className="text-base leading-7 text-gray-600">{stat.name}</dt>
                <dd className={`order-first text-5xl font-semibold tracking-tight ${stat.color}`}>
                  {stat.value}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div> */}
      ---
      {/* --- 4. Core Values (Purple Background) --- */}
      <div className="bg-purple-900 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.h2
            className="text-center text-4xl font-bold text-white mb-12"
            variants={itemSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            The Pillars of Blue Paint Services
          </motion.h2>
          <motion.dl
            className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {valuePillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                className="relative pl-16"
                variants={itemSlideUp}
              >
                <dt className="text-xl font-semibold leading-7 text-white">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-red-600">
                    <pillar.icon
                      className="h-6 w-6 text-yellow-300"
                      aria-hidden="true"
                    />
                  </div>
                  {pillar.title}
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-300">
                  {pillar.description}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>

      <WhyChooseUsSection />
      <FAQSection />
    </motion.main>
  );
};

export default AboutUsPage;
