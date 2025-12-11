import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Menu, X } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import logo from "../assets/bps-logo.png";

// --- Data for Navigation ---
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Faq", href: "/faq" }, // Added Portfolio link
  { name: "Contact", href: "/contact" },
];

// --- Top Header Component ---
const TopHeader = () => {
  return (
    <div className="hidden bg-gray-900 py-2 text-sm text-gray-400 lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Left Side: Contact Info */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center transition duration-300 hover:text-yellow-400">
            <Phone className="mr-2 h-4 w-4" />
            <a href="tel:+918144220142">+91 8917579722</a>
          </div>
          <div className="flex items-center transition duration-300 hover:text-yellow-400">
            <Mail className="mr-2 h-4 w-4" />
            <a href="mailto:info@bluepaintservices.co.in">
              bluepaint579@gmail.com
            </a>
          </div>
          <div className="flex items-center transition duration-300 hover:text-yellow-400">
            <MapPin className="mr-2 h-4 w-4" />
            <span>2345/10072 Canal Road, Saptasati Nagar</span>
          </div>
        </div>

        {/* Right Side: Social Media Icons (White/Yellow Hover) */}
        <div className="flex items-center space-x-4">
          <a
            href="#"
            aria-label="Facebook"
            className="text-gray-50 transition duration-300 hover:text-yellow-400"
          >
            <FaFacebookF className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="text-gray-50 transition duration-300 hover:text-yellow-400"
          >
            <FaTwitter className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-gray-50 transition duration-300 hover:text-yellow-400"
          >
            <FaInstagram className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-gray-50 transition duration-300 hover:text-yellow-400"
          >
            <FaLinkedinIn className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

// --- Main Navbar Component ---
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <>
      <TopHeader />

      <motion.nav
        className="sticky top-0 z-50 bg-white shadow-md"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        aria-label="Global"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={logo} // <-- your logo image path
                alt="BluePaint Logo"
                className="h-18 w-auto" // adjust size as needed
              />
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex lg:gap-x-10 lg:items-center">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-lg font-medium leading-6 text-gray-800 transition duration-300 hover:text-red-600"
                >
                  {item.name}
                </Link>
              ))}

              {/* Main CTA Button (Red Accent) */}
              <Link
                to="/quote"
                className="group inline-flex items-center rounded-lg bg-red-600 px-5 py-2 text-base font-semibold text-white shadow-md transition duration-300 hover:bg-red-700"
              >
                Free Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 lg:hidden"
              onClick={toggleMobileMenu}
              aria-expanded={mobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel (Hidden by default, shown when state is true) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-2 px-6 pt-4 pb-6">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 hover:text-red-600"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4">
                  <Link
                    to="/quote"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center rounded-lg bg-red-600 px-3 py-2 text-base font-semibold text-white hover:bg-red-700"
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
