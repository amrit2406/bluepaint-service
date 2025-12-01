import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom'; 
import { ChevronDown, HelpCircle } from 'lucide-react';

// --- FAQ Data Array ---
const faqData = [
  {
    question: '1. Do you provide a warranty for your work?',
    answer: 'Yes, we stand behind the quality of our craftsmanship. We offer a comprehensive **two-year warranty** on all labor and materials used, ensuring peace of mind for our clients.',
    id: 1,
  },
  {
    question: '2. How long does the typical painting process take?',
    answer: 'The timeline varies based on the project size and complexity (e.g., commercial vs. residential). We provide a **detailed timeline** with your quote, but most residential projects take between 3 to 7 days.',
    id: 2,
  },
  {
    question: '3. Are the estimates and color consultations truly free?',
    answer: 'Absolutely. We offer **100% free and no-obligation estimates** for all projects. This includes an on-site consultation and personalized color recommendations from our experts.',
    id: 3,
  },
  {
    question: '4. Do I need to move furniture or prepare the site?',
    answer: 'We recommend clearing small, valuable items, but our team handles all heavy lifting, including covering furniture, floors, and surrounding areas. **Meticulous cleanup** is part of our standard service.',
    id: 4,
  },
  {
    question: '5. What type of paint brands do you primarily use?',
    answer: 'We primarily use **premium-grade, low-VOC paints** from trusted national brands like Asian Paints, Berger, and Dulux, based on the specific requirements and budget of your project. Quality is always our priority.',
    id: 5,
  },
];

// --- Framer Motion Variants ---
const answerVariants = {
  open: { 
    opacity: 1, 
    height: "auto", 
    paddingTop: "1rem", 
    transition: { type: "spring", stiffness: 300, damping: 30 }
  },
  closed: { 
    opacity: 0, 
    height: 0, 
    paddingTop: 0, 
    transition: { duration: 0.3 }
  },
};

const iconRotate = (isOpen) => ({
  rotate: isOpen ? 180 : 0,
  transition: { type: "spring", stiffness: 300, damping: 20 }
});


// ------------------------------------------

const FAQSection = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    // Use a light, contrasting background
    <section className="bg-gray-100 py-18" id="faq">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        
        {/* --- Section Header --- */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-base font-semibold uppercase leading-7 text-red-600 tracking-widest">
            Got Questions?
          </p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* --- Accordion List (Card Style) --- */}
        <div className="mx-auto mt-16 space-y-4">
          {faqData.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div 
                key={faq.id} 
                className={`rounded-xl shadow-lg transition duration-300 overflow-hidden ${isOpen ? 'bg-white border-2 border-purple-500 shadow-purple-200/50' : 'bg-white border border-gray-200 hover:border-purple-300'}`}
                layout
              >
                
                {/* Question / Toggle Button */}
                <button
                  className={`flex w-full items-center justify-between text-left p-6 sm:p-8 focus:outline-none transition duration-300 ${isOpen ? 'bg-purple-50 text-purple-900' : 'text-gray-900 hover:bg-gray-100'}`}
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                >
                  <span className={`text-xl font-bold leading-7 transition duration-150 ${isOpen ? 'text-purple-700' : 'text-gray-900'}`}>
                    {faq.question}
                  </span>
                  
                  {/* Icon (Animated Rotation & Purple Accent) */}
                  <motion.span
                    className={`ml-6 flex h-8 w-8 items-center justify-center rounded-full transition duration-300 ${isOpen ? 'bg-purple-600' : 'bg-gray-200 group-hover:bg-purple-100'}`}
                    animate={iconRotate(isOpen)}
                  >
                    <ChevronDown className={`h-5 w-5 ${isOpen ? 'text-white' : 'text-gray-600'}`} aria-hidden="true" />
                  </motion.span>
                </button>

                {/* Answer Panel (Animated Disclosure) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      className="overflow-hidden px-6 pb-6 sm:px-8 sm:pb-8"
                      initial="closed"
                      animate="open"
                      exit="closed"
                      variants={answerVariants}
                      // Apply a subtle visual break for the answer content
                    >
                      <p className="text-lg leading-7 text-gray-700 border-l-4 border-yellow-400 pl-4 py-1">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
        
        {/* --- Contact CTA (Elevated Card Style) --- */}
        <div className="mt-20 text-center">
            <div className="inline-block p-6 rounded-xl bg-purple-900 shadow-2xl shadow-purple-900/40">
                <p className="text-xl font-bold text-white flex items-center justify-center">
                    <HelpCircle className="h-6 w-6 text-yellow-400 mr-3" />
                    Didn't find your answer?
                </p>
                {/* --- REACT ROUTER DOM LINK IMPLEMENTATION --- */}
                {/* Placeholder <a> tag used since Link component isn't available here: */}
                <Link to="/contact"
                  // If using React Router, replace <a> with: <Link to="/contact" ... >
                  className="mt-4 inline-block rounded-full bg-red-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:bg-red-700 hover:scale-[1.02] transform"
                >
                  Contact Our Support Team
                </Link>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;