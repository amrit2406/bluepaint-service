import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// -----------------------------------------
// SERVICES WITH IMAGE URLs INSTEAD OF ICONS
// -----------------------------------------
const services = [
  // ------- Core Painting -------
  { 
    name: 'College Project', 
    img: 'https://5.imimg.com/data5/SELLER/Default/2025/3/498502528/YK/OI/VI/121817630/commercial-building-painting-service.jpg',
    category: 'Core Painting',
    description: 'Expert painting for educational facilities, dormitories, and auditoriums.'
  },
  { 
    name: 'School Project', 
    img: 'https://media.istockphoto.com/id/1077270846/photo/male-hand-painting-wall-with-paint-roller-painting-apartment-renovating-with-blue-color-paint.jpg?s=612x612&w=0&k=20&c=lvKy9GsvnL3CZIP971m5hBFuKv5R-q6OmaB9EDjko18=',
    category: 'Core Painting',
    description: 'Safe, low-VOC paint solutions for primary and secondary educational buildings.'
  },
  { 
    name: 'Office Project', 
    img: 'https://media.istockphoto.com/id/2209017005/photo/group-of-housekeeping-staff-painting-the-walls-in-the-office.jpg?s=612x612&w=0&k=20&c=mDsbYa0AWJExpKc2qtSnxDGRZqtrvbb-qCWOw4Q9dhE=',
    category: 'Core Painting',
    description: 'Professional, low-disruption painting solutions for corporate environments.'
  },
  { 
    name: 'Mall Project', 
    img: 'https://plus.unsplash.com/premium_photo-1683121602687-60c47b2222f0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvdXNlJTIwcGFpbnRlcnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Core Painting',
    description: 'High-traffic, large-scale painting for retail centers and shopping complexes.'
  },
  { 
    name: 'Commercial Project', 
    img: 'https://media.istockphoto.com/id/182841059/photo/house-painter.jpg?s=612x612&w=0&k=20&c=ELp8drSwuItweFW1mo6mSqEA1zTS7iijDVT_CfZC3yM=',
    category: 'Core Painting',
    description: 'General services covering various non-residential construction projects.'
  },
  { 
    name: 'Warehouse Project', 
    img: 'https://media.istockphoto.com/id/104698406/photo/commercial-painter.jpg?s=612x612&w=0&k=20&c=-u_LIGMwn59EPUj9YW73wdA8zDkoU5H09ZI1RkZVaws=',
    category: 'Core Painting',
    description: 'Durable, industrial-grade coating for large storage and logistic spaces.'
  },
  { 
    name: 'Out House Project', 
    img: 'https://media.istockphoto.com/id/468120950/photo/house-painter-painting-the-trim-and-shutters-of-home.jpg?s=612x612&w=0&k=20&c=vYOc_5bIpw-sLKfwLSMU2l0vC3tNn2E14s2-hTvOscA=',
    category: 'Core Painting',
    description: 'Specialized finishing for detached structures, sheds, and exterior buildings.'
  },

  // ------- Specialized Finishing -------
  { 
    name: 'Restoration Project', 
    img: 'https://media.istockphoto.com/id/1461683093/photo/man-painting-wall-with-light-blue-dye-indoors-back-view.jpg?s=612x612&w=0&k=20&c=TDg87xVDJh-VA4zVClGlMnqpdqTh2QcZ--raihCv9XU=',
    category: 'Specialized Finishing',
    description: 'Revitalization for heritage buildings, historical structures, and old properties.'
  },
  { 
    name: 'Vehicle Painting', 
    img: 'https://media.istockphoto.com/id/1203343517/photo/car-painting.jpg?s=612x612&w=0&k=20&c=VztGjldNOM1X91qSum_n46YFKEl6Blk7pczNOXVdA4k=',
    category: 'Specialized Finishing',
    description: 'High-quality automotive paint finishes for commercial fleets and vehicles.'
  },
  { 
    name: 'Polish Work', 
    img: 'https://5.imimg.com/data5/SELLER/Default/2025/1/480787674/SF/UF/TC/239144462/wooden-polish-work.jpg',
    category: 'Specialized Finishing',
    description: 'Professional polishing for woodwork, metal, and finishing surfaces.'
  },

  // ------- Allied Services -------
  { 
    name: 'Tile Service', 
    img: 'https://media.istockphoto.com/id/1158040145/photo/ceramic-tiles-tiler-placing-ceramic-wall-tile-in-position-over-adhesive-with-lash-tile.jpg?s=612x612&w=0&k=20&c=4JAqt5_sOFd6kCBaOw5edpiu-_p_d5R5dPAUAZA7vRM=',
    category: 'Allied Services',
    description: 'Installation, repair, and grouting of ceramic and stone tiles.'
  },
  { 
    name: 'Marble Service', 
    img: 'https://media.istockphoto.com/id/629481486/photo/man-polishing-marble-floor-in-modern-office-building.jpg?s=612x612&w=0&k=20&c=c4BoM221GSpj-gDxGv8_zK4GSFpzz9YGZkQIPrLNqK8=',
    category: 'Allied Services',
    description: 'Polishing, sealing, and repair of natural marble and stone.'
  },
  { 
    name: 'Architect Service', 
    img: 'https://plus.unsplash.com/premium_photo-1661335257817-4552acab9656?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXJjaGl0ZWN0fGVufDB8fDB8fHww',
    category: 'Allied Services',
    description: 'Consultation and project support for architects and designers.'
  },
  { 
    name: 'Construction Service', 
    img: 'https://img.freepik.com/free-photo/civil-engineer-construction-worker-architects-wearing-hardhats-safety-vests-are-working-together-construction-site-building-home-cooperation-teamwork-concept_640221-172.jpg?semt=ais_hybrid&w=740&q=80',
    category: 'Allied Services',
    description: 'General construction support and coordination with contracting teams.'
  },

  // ------- Newly Added Services -------
  {
    name: 'Empty Container (Manufacturing)',
    img: 'https://img.freepik.com/free-psd/blue-cargo-container-transparent-background_35913-2614.jpg?semt=ais_hybrid&w=740&q=80',
    category: 'Manufacturing & Automotive',
    description: 'Production and fabrication of empty containers for commercial use.'
  },
  {
    name: 'Body Building And Welding (4 Wheeler)',
    img: 'https://t3.ftcdn.net/jpg/00/50/74/22/360_F_50742264_88VGbOT3Evw1zVLaExQUx8tOKs0qyxiw.jpg',
    category: 'Manufacturing & Automotive',
    description: 'Custom body fabrication and welding services for four-wheeler vehicles.'
  },
  {
    name: 'Vehicle Container Manufacturing',
    img: 'https://www.shutterstock.com/image-photo/semi-trailer-truck-driving-on-600nw-2300876247.jpg',
    category: 'Manufacturing & Automotive',
    description: 'Complete manufacturing solutions for vehicle-mounted cargo containers.'
  },
  {
    name: 'Vehicle Rent',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQluaHNpZbsQ54448-cC3fyrZscdKJDa_IKqQ&s',
    category: 'General Services',
    description: 'Rental services for commercial and utility vehicles.'
  },
  {
    name: 'Interior',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ0-sliHHq4F_XV00jsdkaf5dSZUgxMAMkTw&s',
    category: 'General Services',
    description: 'Interior designing, renovation, and finishing services.'
  }
];

// -----------------------------------------
// Animation Variants
// -----------------------------------------
const sectionFadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const cardAnim = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 12 }
  }
};

// -----------------------------------------
// Group Services by Category
// -----------------------------------------
const groupedServices = services.reduce((acc, service) => {
  acc[service.category] = acc[service.category] || [];
  acc[service.category].push(service);
  return acc;
}, {});

// -----------------------------------------

const ServicesPage = () => {
  const accents = {
    'Core Painting': 'from-purple-500 to-purple-700',
    'Specialized Finishing': 'from-red-500 to-red-700',
    'Allied Services': 'from-yellow-500 to-yellow-700'
  };

  return (
    <motion.main 
      className="min-h-screen bg-white"
      initial="hidden"
      animate="visible"
      variants={sectionFadeIn}
    >

      {/* ------------------------------------------------ */}
      {/* HERO BANNER (unchanged exactly as you requested) */}
      {/* ------------------------------------------------ */}
      <div className="bg-gray-900 py-24 sm:py-32 text-center">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h1 className="text-6xl font-extrabold tracking-tight text-white mb-4">
            Our Complete Service Catalog
          </h1>
          <p className="text-xl leading-8 text-gray-400">
            We offer comprehensive solutions across every phase of property enhancement.
          </p>
          {/* <Link 
            to="/quote" 
            className="mt-8 inline-block rounded-lg bg-red-600 px-8 py-3 text-lg font-bold text-white shadow-md hover:bg-red-700 transition"
          >
            Request a Free Estimate Today
          </Link> */}
        </div>
      </div>

      {/* ------------------------------------------------ */}
      {/* SERVICES CATEGORIES WITH NEW CARD DESIGN */}
      {/* ------------------------------------------------ */}
      {Object.entries(groupedServices).map(([category, list]) => (
        
        <section key={category} className="py-10 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            
            <motion.h2
              className="text-4xl font-bold text-center text-gray-900 mb-14"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {category}
              <div 
                className={`mx-auto mt-3 h-1 w-28 rounded-full bg-gradient-to-r ${accents[category]}`}
              ></div>
            </motion.h2>

            <motion.div 
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              
              {list.map((service) => (
                <motion.div 
                  key={service.name}
                  className="rounded-2xl overflow-hidden shadow-md bg-white/60 backdrop-blur-xl border border-gray-200 hover:shadow-2xl hover:scale-[1.03] transition-all duration-300"
                  variants={cardAnim}
                >
                  {/* Image */}
                  <div className="h-40 w-full overflow-hidden">
                    <img 
                      src={service.img}
                      alt={service.name}
                      className="h-full w-full object-cover hover:scale-110 transition duration-500"
                    />
                  </div>

                  {/* Text Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {service.name}
                    </h3>
                    <p className="mt-3 text-gray-600 leading-6">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}

            </motion.div>
          </div>
        </section>
      ))}
    </motion.main>
  );
};

export default ServicesPage;
