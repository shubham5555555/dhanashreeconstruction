"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do you offer a free, no obligation quotation?",
      answer:
        "Our post-construction services give you peace of mind knowing that we are still here for you even after.",
      highlight: true,
    },
    {
      question: "What services do you offer?",
      answer:
        "We provide a full range of construction services including planning, execution, and project management.",
    },
    {
      question: "What types of projects do you specialize in?",
      answer:
        "We specialize in residential, commercial, and industrial construction projects of all sizes.",
    },
    {
      question: "How do I start a project with your company?",
      answer:
        "Simply contact us through our website or call our office. Our team will guide you through the next steps.",
    },
  ];

  return (
    <section className="bg-blue-50 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Left - Images */}
        <motion.div 
          className="grid grid-cols-2 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.2, duration: 0.6 }
            }
          }}
        >
          {[
            "https://images.unsplash.com/photo-1694521787193-9293daeddbaa?w=900&auto=format&fit=crop&q=60",
            "https://plus.unsplash.com/premium_photo-1663100465979-7d42b0f37bbc?q=80&w=2070&auto=format&fit=crop",
            "https://plus.unsplash.com/premium_photo-1663047318813-c99a68779632?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517089152318-42ec560349c0?q=80&w=1974&auto=format&fit=crop",
          ].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt="Construction"
              className="rounded-xl object-cover w-full h-48 sm:h-56 md:h-64 shadow-lg"
              whileHover={{ scale: 1.08, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            />
          ))}
        </motion.div>

        {/* Right - FAQ */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Got questions? we&apos;ve got answers
          </h2>
          <p className="text-gray-600 mb-8">
            We specialize in a wide range of construction services, including
            residential, commercial, and industrial projects.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className={`p-4 border rounded-xl bg-white shadow-md cursor-pointer relative overflow-hidden ${
                  faq.highlight ? "border-yellow-400" : "border-gray-200"
                }`}
                whileHover={{ scale: 1.02, boxShadow: "0px 8px 20px rgba(0,0,0,0.1)" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="flex justify-between items-center w-full text-left"
                >
                  <span
                    className={`text-lg font-medium ${
                      faq.highlight ? "text-yellow-500" : "text-gray-800"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0, scale: openIndex === index ? 1.2 : 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {faq.highlight ? (
                      <ArrowRight className="text-yellow-500 w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {(faq.highlight || openIndex === index) && (
                    <motion.p
                      className="mt-2 text-gray-600"
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.35 }}
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Glow animation for highlight */}
                {faq.highlight && (
                  <motion.div
                    className="absolute inset-0 rounded-xl border-yellow-400 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.2, 0.6, 0.2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
