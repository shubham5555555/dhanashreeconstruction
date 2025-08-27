"use client";

import { useState, useEffect } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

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

  const images = [
    "https://images.unsplash.com/photo-1694521787193-9293daeddbaa?w=900&auto=format&fit=crop&q=60",
    "https://plus.unsplash.com/premium_photo-1663100465979-7d42b0f37bbc?q=80&w=2070&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1663047318813-c99a68779632?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517089152318-42ec560349c0?q=80&w=1974&auto=format&fit=crop",
  ];

  return (
    <section className="bg-blue-50 py-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
        
        {/* Left - Images */}
        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-4 w-full overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { staggerChildren: 0.15 }
            }
          }}
        >
          {images.map((src, i) => (
            <motion.div
              key={i}
              className="overflow-hidden rounded-lg md:rounded-xl shadow-md"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <motion.img
                src={src}
                alt="Construction"
                className="w-full h-auto aspect-square sm:aspect-[4/3] object-cover"
                whileHover={!isMobile ? { scale: 1.03 } : {}}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Right - FAQ */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-50px" }}
          className="w-full"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Got questions? We&apos;ve got answers
          </h2>
          <p className="text-gray-600 mb-6 text-base sm:text-lg">
            We specialize in a wide range of construction services, including residential, commercial, and industrial projects.
          </p>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className={`relative p-3 sm:p-4 bg-white border rounded-lg md:rounded-xl shadow-sm cursor-pointer overflow-hidden ${
                  faq.highlight ? "border-yellow-400" : "border-gray-200"
                }`}
                whileHover={!isMobile ? { scale: 1.01 } : {}}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-20px" }}
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="flex justify-between items-start w-full text-left gap-2"
                >
                  <span
                    className={`text-sm sm:text-base font-medium leading-snug flex-1 ${
                      faq.highlight ? "text-yellow-600" : "text-gray-800"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ 
                      rotate: openIndex === index ? 180 : 0, 
                      scale: openIndex === index && !isMobile ? 1.1 : 1 
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="flex-shrink-0 mt-0.5"
                  >
                    {faq.highlight ? (
                      <ArrowRight className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5" />
                    ) : (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    )}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {(faq.highlight || openIndex === index) && (
                    <motion.p
                      className="mt-2 text-gray-600 text-xs sm:text-sm leading-relaxed pr-4"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Subtle glow animation for highlight */}
                {faq.highlight && (
                  <motion.div
                    className="absolute inset-0 rounded-xl border-yellow-400 pointer-events-none"
                    initial={{ opacity: 0, boxShadow: "0 0 0 rgba(234, 179, 8, 0)" }}
                    animate={{ 
                      opacity: 1,
                      boxShadow: ["0 0 0 rgba(234, 179, 8, 0)", "0 0 10px rgba(234, 179, 8, 0.4)", "0 0 0 rgba(234, 179, 8, 0)"]
                    }}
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