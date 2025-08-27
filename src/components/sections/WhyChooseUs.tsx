"use client";

import { Lightbulb, Award } from "lucide-react";
import constructionSite from "@/assets/construction-site.jpg";
import CountUp from "react-countup";
import { motion } from "framer-motion";

export const WhyChooseUs = () => {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-4 md:mb-6">
            <span className="text-construction-orange font-medium text-xs md:text-sm uppercase tracking-wider">
              Why Choose Us?
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4 md:mb-6 max-w-4xl mx-auto px-2">
            Why we're your best choice
          </h2>

          <p className="text-gray-600 text-base sm:text-lg max-w-4xl mx-auto leading-relaxed px-2 sm:px-4">
            Developed in close collaboration with our partners and clients, combines industry
            knowledge, decades of experience, ingenuity and adaptability to deliver excellence.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
          {/* Left Feature */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6 md:space-y-8"
          >
            <div className="construction-card p-6 md:p-8 text-center bg-white shadow-md md:shadow-lg rounded-xl md:rounded-2xl">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-construction-orange/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Lightbulb className="h-6 w-6 md:h-8 md:w-8 text-construction-orange" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">
                Innovation Solutions
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                Simple actions make a difference. It starts and ends with each employee 
                striving to work safer every single day so they can return.
              </p>
              <div className="text-center border-t pt-4 md:pt-6">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 md:mb-2">
                  <CountUp end={800} duration={3} />+
                </div>
                <div className="text-gray-500 text-sm md:text-base">Projects Completed</div>
              </div>
            </div>
          </motion.div>

          {/* Center Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-50px" }}
            className="relative order-first lg:order-none my-6 md:my-0"
          >
            <div className="construction-card p-0 overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
              <img 
                src={constructionSite} 
                alt="Construction site" 
                className="w-full h-auto max-h-[400px] md:max-h-[500px] lg:h-[500px] object-cover"
              />
            </div>
          </motion.div>

          {/* Right Feature */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6 md:space-y-8"
          >
            <div className="construction-card p-6 md:p-8 text-center bg-white shadow-md md:shadow-lg rounded-xl md:rounded-2xl">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-construction-orange/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Award className="h-6 w-6 md:h-8 md:w-8 text-construction-orange" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">
                Quality Craftsmanship
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                Simple actions make a difference. It starts and ends with each employee 
                striving to work safer every single day so they can return.
              </p>
              <div className="text-center border-t pt-4 md:pt-6">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 md:mb-2">
                  <CountUp end={500} duration={3} />+
                </div>
                <div className="text-gray-500 text-sm md:text-base">Satisfied Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};