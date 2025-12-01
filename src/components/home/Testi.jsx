import React from 'react';
import { motion } from 'framer-motion';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
// Import required modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Quote } from 'lucide-react';

// --- Testimonial Data Array (Using original data) ---
const testimonials = [
  {
    id: 1,
    quote: "Blue Paint Services transformed our old office space into a vibrant, modern environment. The team was professional, clean, and finished ahead of schedule. Highly recommended!",
    author: "Rohan Sharma",
    company: "Tech Solutions Pvt. Ltd.",
    image: "https://media.istockphoto.com/id/1130884625/vector/user-member-vector-icon-for-ui-user-interface-or-profile-face-avatar-app-in-circle-design.jpg?s=612x612&w=0&k=20&c=1ky-gNHiS2iyLsUPQkxAtPBWH1BZt0PKBB1WBtxQJRE=" // Placeholder image
  },
  {
    id: 2,
    quote: "We were amazed by the attention to detail and the quality of work on our college project. The paint job looks fantastic and has held up perfectly against heavy student traffic. Exceptional service!",
    author: "Priya Singh",
    company: "University of Technology",
    image: "https://media.istockphoto.com/id/1130884625/vector/user-member-vector-icon-for-ui-user-interface-or-profile-face-avatar-app-in-circle-design.jpg?s=612x612&w=0&k=20&c=1ky-gNHiS2iyLsUPQkxAtPBWH1BZt0PKBB1WBtxQJRE=" // Placeholder image
  },
  {
    id: 3,
    quote: "From the initial consultation to the final brushstroke, Blue Paint Services exceeded our expectations. Our mall now has a fresh, inviting look that customers love. Their color expertise was invaluable.",
    author: "Amit Patel",
    company: "Grand Central Mall",
    image: "https://media.istockphoto.com/id/1130884625/vector/user-member-vector-icon-for-ui-user-interface-or-profile-face-avatar-app-in-circle-design.jpg?s=612x612&w=0&k=20&c=1ky-gNHiS2iyLsUPQkxAtPBWH1BZt0PKBB1WBtxQJRE=" // Placeholder image
  },
  {
    id: 4,
    quote: "Professionalism at its best! The team handled our warehouse painting with incredible efficiency and precision. The industrial coatings are top-notch and look very durable. Will definitely use them again.",
    author: "Sneha Reddy",
    company: "Logistics Hub India",
    image: "https://media.istockphoto.com/id/1130884625/vector/user-member-vector-icon-for-ui-user-interface-or-profile-face-avatar-app-in-circle-design.jpg?s=612x612&w=0&k=20&c=1ky-gNHiS2iyLsUPQkxAtPBWH1BZt0PKBB1WBtxQJRE=" // Placeholder image
  },
];

// --- Framer Motion Animation Variants ---
const headerFadeIn = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ------------------------------------------

const TestimonialSection = () => {
  return (
    // Section Background: Lightest gray for contrast
    <section className="bg-gray-50 py-18" id="testimonials">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* --- Section Header (Enhanced Typography) --- */}
        <motion.div
          className="mx-auto max-w-4xl text-center"
          variants={headerFadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-lg font-semibold uppercase leading-7 tracking-widest text-red-600">
            Client Success Stories ✨
          </p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Hear From Our Happy Customers
          </h2>
          <p className="mt-4 text-xl leading-8 text-gray-600">
            Trusted by commercial and institutional clients across the region.
          </p>
        </motion.div>

        {/* --- Swiper Testimonial Carousel --- */}
        <motion.div
          className="mx-auto mt-16 max-w-full lg:max-w-6xl relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Swiper
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            // pagination={{
            //   clickable: true,
            // }}
            // navigation={true}
            breakpoints={{
              // Mobile (default)
              0: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              // Medium devices (md)
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              // Large devices (lg) - **Shows 3 cards as requested**
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper p-4 pb-12 swiper-custom-styles"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                {/* --- Redesigned Testimonial Card --- */}
                <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 border-t-4 border-purple-600 hover:shadow-xl ">
                  
                  {/* Quote Content */}
                  <div className="relative mb-8 flex-grow">
                    <Quote className="absolute -top-4 left-0 h-12 w-12 text-red-600 opacity-80" />
                    <p className="text-lg leading-7 text-gray-800 pt-4 mt-4 pl-4 italic">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  
                  {/* Author / Company Footer */}
                  <div className="mt-6 flex items-center pt-4 border-t border-gray-100">
                    <img 
                      className="h-16 w-16 rounded-full border-4 border-yellow-400 object-cover shadow-md" 
                      src={testimonial.image} 
                      alt={testimonial.author} 
                    />
                    <div className="ml-5">
                      <div className="text-xl font-bold text-gray-900">{testimonial.author}</div>
                      {/* <div className="text-sm font-medium uppercase tracking-wider text-purple-600 mt-0.5">{testimonial.company}</div> */}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;