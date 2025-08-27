"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "We specialize in a wide range of construction services, including residential, commercial, and industrial projects. From initial design to final inspection, we work closely with our clients to understand their unique needs and vision.",
    name: "Jane Smith",
    role: "Interior Designer",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    text: "We specialize in a wide range of construction services, including residential, commercial, and industrial projects. From initial design to final inspection, we work closely with our clients to understand their unique needs and vision.",
    name: "Chris Martinez",
    role: "Logistics Coordinator",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    text: "We specialize in a wide range of construction services, including residential, commercial, and industrial projects. From initial design to final inspection, we work closely with our clients to understand their unique needs and vision.",
    name: "Alis White",
    role: "Structural Engineer",
    img: "https://randomuser.me/api/portraits/men/76.jpg",
  },
  {
    text: "We specialize in a wide range of construction services, including residential, commercial, and industrial projects. From initial design to final inspection, we work closely with our clients to understand their unique needs and vision.",
    name: "Sophia Taylor",
    role: "Project Manager",
    img: "https://randomuser.me/api/portraits/women/45.jpg",
  },
];

export default function TestimonialCarousel() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-yellow-500 uppercase tracking-widest font-semibold"
        >
          Testimonials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
        >
          What people are saying about us
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-gray-600 mb-14 max-w-2xl mx-auto"
        >
          We specialize in a wide range of construction services, including
          residential, commercial, and industrial projects.
        </motion.p>

        {/* Swiper */}
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          spaceBetween={30}
          centeredSlides
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white shadow-xl rounded-2xl p-8 border h-full flex flex-col justify-between transform hover:-translate-y-2 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex text-yellow-400 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="w-5 h-5"
                    >
                      <path d="M12 .587l3.668 7.425 8.2 1.192-5.934 5.787 1.402 8.18L12 18.896l-7.336 3.875 1.402-8.18L.132 9.204l8.2-1.192z" />
                    </svg>
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {item.text}
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-yellow-400"
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                    <p className="text-gray-500 text-sm">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
