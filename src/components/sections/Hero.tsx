import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const Hero = () => {
  const words = ["Excellence", "Brilliance", "Perfection", "Continuity"];
  const [currentWord, setCurrentWord] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    let forward = true;

    const interval = setInterval(() => {
      if (forward) {
        if (i < words[currentWord].length) {
          setDisplayedText(words[currentWord].slice(0, i + 1));
          i++;
        } else {
          forward = false;
        }
      } else {
        if (i > 0) {
          setDisplayedText(words[currentWord].slice(0, i - 1));
          i--;
        } else {
          forward = true;
          setCurrentWord((prev) => (prev + 1) % words.length);
        }
      }
    }, 120);

    return () => clearInterval(interval);
  }, [currentWord]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Construction site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-6"
          >
            <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
              Welcome to Dhanashree Construction 
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            Building with{" "}
            <span className="block text-construction-orange">Excellence</span>
          </motion.h1>

          {/* Typing Animation Subtitle */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xl md:text-3xl font-semibold text-gray-200 mb-10 max-w-2xl mx-auto min-h-[40px]"
          >
            {displayedText}
            <span className="animate-pulse">|</span>
          </motion.h2>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Button
              asChild
              size="lg"
              className="btn-construction text-lg px-8 py-6 hover-scale"
            >
              <Link to="/contact" className="flex items-center space-x-2">
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="btn-construction-outline text-lg px-8 py-6 hover-scale"
            >
              <Link to="/projects" className="flex items-center space-x-2">
                <Play className="h-5 w-5" />
                <span>View Projects</span>
              </Link>
            </Button>
          </motion.div>

          {/* Stats with Counting Effect */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
            {[
              { end: 800, suffix: "+", label: "Projects" },
              { end: 15, suffix: "+", label: "Years" },
              { end: 100, suffix: "%", label: "Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + index * 0.3, duration: 0.7 }}
                className="text-center hover-scale"
              >
                <div className="text-4xl md:text-5xl font-bold text-construction-orange mb-2">
                  <CountUp end={stat.end} duration={3} suffix={stat.suffix} />
                </div>
                <div className="text-gray-300 uppercase tracking-wider text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
};
