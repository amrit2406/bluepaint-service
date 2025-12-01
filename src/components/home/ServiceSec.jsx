import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// ------------------- SERVICE DATA ---------------------
const services = [
  {
    name: "College Project",
    img: "https://5.imimg.com/data5/SELLER/Default/2025/3/498502528/YK/OI/VI/121817630/commercial-building-painting-service.jpg",
    description:
      "High-quality painting, coating, and maintenance solutions for colleges, classrooms, hostels, and student facilities.",
  },
  {
    name: "Mall Project",
    img: "https://plus.unsplash.com/premium_photo-1683121602687-60c47b2222f0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvdXNlJTIwcGFpbnRlcnxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Large-scale mall and retail center painting with durable finishes made for high-traffic environments.",
  },
  {
    name: "Office Project",
    img: "https://media.istockphoto.com/id/2209017005/photo/group-of-housekeeping-staff-painting-the-walls-in-the-office.jpg?s=612x612&w=0&k=20&c=mDsbYa0AWJExpKc2qtSnxDGRZqtrvbb-qCWOw4Q9dhE=",
    description:
      "Premium, low-disruption painting services for office spaces, conference rooms, and corporate buildings.",
  },
  {
    name: "Commercial Project",
    img: "https://media.istockphoto.com/id/182841059/photo/house-painter.jpg?s=612x612&w=0&k=20&c=ELp8drSwuItweFW1mo6mSqEA1zTS7iijDVT_CfZC3yM=",
    description:
      "End-to-end painting for commercial buildings, complexes, and professional properties.",
  },
  {
    name: "Warehouse Project",
    img: "https://media.istockphoto.com/id/104698406/photo/commercial-painter.jpg?s=612x612&w=0&k=20&c=-u_LIGMwn59EPUj9YW73wdA8zDkoU5H09ZI1RkZVaws=",
    description:
      "Industrial-grade coatings designed to last in warehouses, factories, and storage facilities.",
  },
  {
    name: "Out House Project",
    img: "https://media.istockphoto.com/id/468120950/photo/house-painter-painting-the-trim-and-shutters-of-home.jpg?s=612x612&w=0&k=20&c=vYOc_5bIpw-sLKfwLSMU2l0vC3tNn2E14s2-hTvOscA=",
    description:
      "Exterior and interior painting for outhouses, sheds, garages, and additional property structures.",
  },
];

// ------------------- ANIMATIONS -----------------------
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.50 } },
};

const staggerParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18 },
  },
};

const cardAnim = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 140, damping: 14 },
  },
};

// ------------------- COMPONENT ------------------------
const ServicesSection = () => {
  return (
    <section className="bg-gradient-to-b from-white to-purple-50 py-18" id="services">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* ---------- HEADER ---------- */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-purple-700 text-sm font-semibold uppercase tracking-wide">
            Our Expertise
          </p>

          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold text-black">
            Specialized Project <span className="bg-gradient-to-r from-purple-700 to-fuchsia-500 bg-clip-text text-transparent">Painting Services </span>
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            From large commercial structures to industrial complexes — we deliver
            professional-grade painting with unmatched precision and quality.
          </p>
        </motion.div>

        {/* ---------- SERVICE CARDS GRID ---------- */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-20"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={cardAnim}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="group relative rounded-3xl overflow-hidden bg-white shadow-xl border border-gray-200 hover:border-purple-400 transition duration-300 backdrop-blur-sm"
            >
              {/* Service Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={service.img}
                  alt={service.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition">
                  {service.name}
                </h3>

                <p className="mt-3 text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Link */}
                {/* <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-purple-700 font-semibold hover:text-purple-900 transition"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                </Link> */}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ---------- CTA BUTTON ---------- */}
        <motion.div
          className="text-center mt-20"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-700">Looking for something else?</p>

          <Link
            to="/services"
            className="mt-5 inline-flex items-center gap-3 bg-purple-700 text-white px-10 py-4 rounded-xl text-xl font-bold shadow-lg hover:bg-purple-800 transition"
          >
            View All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
