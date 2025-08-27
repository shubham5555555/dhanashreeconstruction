"use client";

import { Lightbulb, Award } from "lucide-react";
import constructionSite from "@/assets/construction-site.jpg";
import CountUp from "react-countup";
import { motion } from "framer-motion";

export const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-6">
            <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
              Why Choose Us?
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 max-w-4xl mx-auto">
            Why we're your best choice
          </h2>

          <p className="text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed">
            Developed in close collaboration with our partners and clients, combines industry
            knowledge, decades of experience, ingenuity and adaptability to deliver excellence.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Feature */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="construction-card p-8 text-center bg-white shadow-lg rounded-2xl">
              <div className="w-16 h-16 bg-construction-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="h-8 w-8 text-construction-orange" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Innovation Solutions
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Simple actions make a difference. It starts and ends with each employee 
                striving to work safer every single day so they can return.
              </p>
              <div className="text-center border-t pt-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  <CountUp end={800} duration={3} />+
                </div>
                <div className="text-gray-500">Projects Completed</div>
              </div>
            </div>
          </motion.div>

          {/* Center Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="construction-card p-0 overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={constructionSite} 
                alt="Construction site" 
                className="w-full h-[600px] object-cover"
              />
            </div>
          </motion.div>

          {/* Right Feature */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="construction-card p-8 text-center bg-white shadow-lg rounded-2xl">
              <div className="w-16 h-16 bg-construction-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-construction-orange" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Quality Craftsmanship
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Simple actions make a difference. It starts and ends with each employee 
                striving to work safer every single day so they can return.
              </p>
              <div className="text-center border-t pt-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  <CountUp end={500} duration={3} />+
                </div>
                <div className="text-gray-500">Satisfied Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
