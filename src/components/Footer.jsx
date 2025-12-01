import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import logo from "../assets/bps-logo.png";

// --- Footer Link Data ---
const companyLinks = [
  { name: "Gome", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Press", href: "/press" },
  { name: "Blog", href: "/blog" },
];

const serviceLinks = [
  { name: "Commercial Painting", href: "/services" },
  { name: "Residential Painting", href: "/services" },
  { name: "Request a Quote", href: "/quote" },
  { name: "FAQs", href: "/faq" },
];

// --- Framer Motion Animation Variants ---
const footerFadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

// ------------------------------------------

const Footer = () => {
  return (
    <motion.footer
      className="bg-gray-900 text-gray-300 border-t border-purple-950"
      variants={footerFadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-20">
          {/* Column 1: Logo & Mission */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <img
                src={logo} 
                alt="BluePaint Logo"
                className="h-14 w-24 object-contain"
              />
            </Link>

            <p className="text-sm leading-6">
              Dedicated to delivering color confidence and perfection across all
              commercial and residential projects.
            </p>

            {/* Social Icons (Red Hover) */}
            <div className="mt-6 flex space-x-5">
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-400 transition hover:text-red-600"
              >
                <FaFacebookF className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-gray-400 transition hover:text-red-600"
              >
                <FaTwitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-400 transition hover:text-red-600"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-gray-400 transition hover:text-red-600"
              >
                <FaLinkedinIn className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Company Links */}
          <div>
            <h3 className="text-lg font-semibold leading-6 text-white mb-4 border-b-2 border-yellow-400 w-fit pb-1">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm leading-6 text-gray-400 transition hover:text-red-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services & Support */}
          <div>
            <h3 className="text-lg font-semibold leading-6 text-white mb-4 border-b-2 border-yellow-400 w-fit pb-1">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm leading-6 text-gray-400 transition hover:text-red-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-lg font-semibold leading-6 text-white mb-4 border-b-2 border-yellow-400 w-fit pb-1">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="h-5 w-5 flex-shrink-0 text-purple-600 mr-3 mt-1" />
                <a
                  href="tel:+918144220142"
                  className="text-sm leading-6 text-gray-400 transition hover:text-red-600"
                >
                  +91 8144220142
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 flex-shrink-0 text-purple-600 mr-3 mt-1" />
                <a
                  href="mailto:bluepaint579@gmail.com"
                  className="text-sm leading-6 text-gray-400 transition hover:text-red-600"
                >
                  bluepaint579@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 flex-shrink-0 text-purple-600 mr-3 mt-1" />
                <address className="text-sm leading-6 text-gray-400 not-italic">
                  2345/10072 Canal Road, Saptasti Nagar
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* --- Copyright & Legal --- */}
        <div className="mt-16 border-t border-gray-700 pt-8">
          <p className="text-sm leading-5 text-gray-500 text-center">
            &copy; {new Date().getFullYear()} Blue Paint Services. All rights
            reserved. |
            <a href="https://nexprosolution.com/" className="ml-1 hover:text-red-600 transition">
              Made & Maintained by Nexpro Solution
            </a>
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
