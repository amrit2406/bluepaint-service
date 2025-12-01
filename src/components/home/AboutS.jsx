import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Target,
  History,
  HeartHandshake,
  PaintRoller,
} from "lucide-react"; // Using Lucide Icons
import abt from "../../assets/bps-about.png";

// --- Framer Motion Animation Variants ---
const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2, // Stagger the appearance of internal elements
    },
  },
};

// ------------------------------------------

const AboutSection = () => {
  return (
    <section className="bg-gray-100 py-18" id="about">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* --- Section Header (Purple Accent) --- */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-base font-semibold uppercase leading-7 text-purple-600">
            Our Story
          </p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Who We Are: Beyond The Brush
          </h2>
        </motion.div>

        {/* --- Content Grid --- */}
        <motion.div
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* --- Left Column: Visual & Stats (Red/Yellow Accent) --- */}
          <motion.div className="relative lg:order-last" variants={fadeIn}>
            {/* Image */}
            <div className="aspect-h-1 aspect-w-1 h-96 w-full overflow-hidden rounded-xl bg-gray-300 shadow-2xl">
              <img
                src={abt} // <-- put your image path here
                alt="Service Work"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating Experience Badge (Red/Yellow) */}
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-red-600 p-4 shadow-xl">
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-sm font-medium text-yellow-300">
                Years Experience
              </p>
            </div>
          </motion.div>

          {/* --- Right Column: Mission & Values (Purple Accent) --- */}
          <div className="lg:order-first">
            {/* Mission Statement */}
            <motion.p
              className="text-2xl font-semibold leading-8 text-gray-800 italic border-l-4 border-purple-600 pl-4"
              variants={fadeIn}
            >
              "Our mission is to deliver color confidence and perfection,
              transforming every space into a reflection of our clients' unique
              vision."
            </motion.p>

            <motion.p
              className="mt-6 text-lg leading-7 text-gray-600"
              variants={fadeIn}
            >
              Founded on the principles of integrity and unparalleled
              craftsmanship, Blue Paint Services has grown into a trusted name.
              We believe the right coat of paint does more than cover a wall—it
              protects your investment and enhances your quality of life.
            </motion.p>

            {/* Core Values List */}
            <dl className="mt-10 space-y-8">
              {/* Value 1 */}
              <motion.div className="relative pl-14" variants={fadeIn}>
                <dt className="text-xl font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                    <Award
                      className="h-6 w-6 text-purple-600"
                      aria-hidden="true"
                    />
                  </div>
                  Quality Craftsmanship
                </dt>
                <dd className="mt-2 text-base leading-6 text-gray-600">
                  We use only premium materials and proven techniques to ensure
                  a flawless, long-lasting finish every time.
                </dd>
              </motion.div>

              {/* Value 2 */}
              <motion.div className="relative pl-14" variants={fadeIn}>
                <dt className="text-xl font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100">
                    <HeartHandshake
                      className="h-6 w-6 text-yellow-600"
                      aria-hidden="true"
                    />
                  </div>
                  Client-Centric Approach
                </dt>
                <dd className="mt-2 text-base leading-6 text-gray-600">
                  Your satisfaction is our priority. We communicate clearly and
                  tailor our services to meet your specific needs.
                </dd>
              </motion.div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
