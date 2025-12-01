
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, FileText } from 'lucide-react';
import { LuPaintbrush } from "react-icons/lu";
import { Link } from 'react-router-dom';

const pageFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const answerVariants = {
  open: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
  closed: { opacity: 0, height: 0, transition: { duration: 0.2 } },
};

const iconRotate = (isOpen) => ({
  rotate: isOpen ? 180 : 0,
  transition: { type: "spring", stiffness: 200, damping: 20 }
});



const FAQAccordion = ({ data, accentColor, title, titleIcon: TitleIcon }) => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => setOpenId(openId === id ? null : id);

  return (
    <div className="mx-auto max-w-5xl py-12">

      {/* Section Header */}
      <motion.div 
        className="flex items-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TitleIcon className={`h-8 w-8 mr-3 ${accentColor}`} />
        <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {title}
        </h3>
      </motion.div>

      {/* FAQ Card */}
      <motion.div 
        className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200 divide-y"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {data.map((faq) => (
          <div key={faq.id} className="p-6">

            {/* Question Row */}
            <button
              onClick={() => toggleFAQ(faq.id)}
              className="flex w-full items-center justify-between text-left group"
            >
              <span className="text-xl font-semibold text-gray-900 group-hover:text-purple-700 transition">
                {faq.question}
              </span>

              <motion.span
                className="ml-4 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 group-hover:bg-purple-100 transition"
                animate={iconRotate(openId === faq.id)}
              >
                <ChevronDown className={`${openId === faq.id ? accentColor : "text-gray-500"}`} />
              </motion.span>
            </button>

            {/* Answer Animation */}
            <AnimatePresence initial={false}>
              {openId === faq.id && (
                <motion.div
                  className="overflow-hidden"
                  initial="closed"
                  animate="open"
                  exit="closed"
                  variants={answerVariants}
                >
                  <p className="mt-4 text-gray-600 text-lg leading-relaxed border-l-4 pl-4"
                    style={{ borderColor: accentColor.includes('red') ? '#dc2626' : '#ca8a04' }}
                  >
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        ))}
      </motion.div>
    </div>
  );
};


/* ========================= */
/*  MAIN PAGE — HERO UNCHANGED  */
/* ========================= */

const FAQPage = () => {

  const companyFaqs = [
  {
    id: 1,
    question: "1. Do you provide a warranty for your work?",
    answer:
      "Yes, absolutely. Every project we complete is backed by a comprehensive 2-year workmanship warranty. This covers peeling, cracking, bubbling, or any application-related issues. We use premium materials, follow strict application standards, and ensure the surface is fully inspected before and after completion—so you receive 100% guaranteed workmanship."
  },
  {
    id: 2,
    question: "2. How long does the painting process take?",
    answer:
      "Most standard residential painting projects take 3 to 7 days, depending on surface condition, number of rooms, preparation requirements, and weather conditions for exteriors. Larger commercial or villa projects may take longer. Before we begin, our team provides a clear timeline, daily progress plan, and expected completion date to keep everything fully transparent."
  },
  {
    id: 3,
    question: "3. Are estimates really free?",
    answer:
      "Yes! Our estimates are 100% free and carry zero obligation. This includes an on-site inspection, a detailed measurement-based quotation, guidance on paint types, and personalized color recommendations. We believe pricing should always be transparent—no hidden fees, no surprise charges."
  },
  {
    id: 4,
    question: "4. What areas do you serve?",
    answer:
      "We proudly serve the entire Delhi NCR region, including Delhi, Noida, Gurgaon, Faridabad, and Ghaziabad. For larger commercial projects, we also operate across major metropolitan cities in North India. If you're unsure whether we cover your location, simply contact us—we’re always happy to assist."
  },
  {
    id: 5,
    question: "5. Are you insured?",
    answer:
      "Yes, we are fully licensed, bonded, and insured. All our painters are trained professionals and covered under insurance for both personal safety and property protection. This ensures complete peace of mind throughout the entire project—your home or workspace is always safe in our hands."
  },
];
const materialFaqs = [
  {
    id: 6,
    question: "6. Do I need to move furniture?",
    answer:
      "Our team handles all major preparation work. This includes moving and covering large furniture, protecting floors, taping edges, and ensuring all surfaces are fully secured. You only need to move small or fragile personal items. After the job is complete, we conduct a full cleanup—your space is returned clean, neat, and paint-free."
  },
  {
    id: 7,
    question: "7. What paint brands do you use?",
    answer:
      "We primarily use top-tier, long-lasting, low-VOC paints from brands like Asian Paints, Berger, Nerolac, and Dulux. The choice depends on your project goals—whether durability, washability, luxury finish, or budget optimization. We will explain differences and guide you to the best value and highest quality option."
  },
  {
    id: 8,
    question: "8. What is low-VOC paint?",
    answer:
      "VOC stands for Volatile Organic Compounds—chemicals that produce fumes and odors. Low-VOC paints release far fewer chemicals**, making them safer for children, pets, and people with allergies. They reduce indoor pollution, dry faster, smell less, and are recommended for bedrooms, offices, hospitals, and homes with elderly members."
  },
  {
    id: 9,
    question: "9. Do you provide color consultation?",
    answer:
      "Yes, we offer professional color consultation services. Our experts help you choose shades that match your furniture, lighting, finishes, and style preference. Whether you want calming neutrals, luxury finishes, or bold feature walls, we guide you using sample swatches, digital previews, and trending color palettes."
  },
  {
    id: 10,
    question: "10. When can I touch fresh paint?",
    answer:
      "Most paints become dry to the touch in 4 to 6 hours, depending on humidity and ventilation. However, full curing takes 7 to 14 days, during which the paint hardens completely. Avoid cleaning, wiping, or placing heavy items against freshly painted surfaces until curing is complete for best results."
  },
];


  return (
    <motion.main
      variants={pageFadeIn}
      initial="hidden"
      animate="visible"
      className="bg-gray-50"
    >

      {/* HERO — NOT TOUCHED */}
      <div className="bg-gray-100 py-24 sm:py-32 text-center">
        <h1 className="text-6xl font-extrabold text-purple-700 mb-6">Answers to Your Questions</h1>
        <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
          Find quick answers about our services, materials & quality commitment.
        </p>
      </div>

      {/* Beautiful Gradient Background Section */}
      <div className="bg-gradient-to-b from-white via-purple-50 to-yellow-50 py-2 pb-10">

        <FAQAccordion
          data={companyFaqs}
          accentColor="text-red-600"
          title="Company & Process"
          titleIcon={FileText}
        />

        <FAQAccordion
          data={materialFaqs}
          accentColor="text-yellow-600"
          title="Materials & Preparation"
          titleIcon={LuPaintbrush}
        />

        {/* CTA */}
        <div className="text-center mt-10">
          <p className="text-xl font-semibold text-gray-800 flex items-center justify-center">
            <HelpCircle className="h-6 w-6 text-purple-600 mr-2" />
            Still have questions?
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-block bg-purple-700 hover:bg-purple-800 text-white text-lg font-bold px-8 py-3 rounded-xl shadow-lg transition"
          >
            Contact Our Team
          </Link>
        </div>

      </div>

    </motion.main>
  );
};

export default FAQPage;
