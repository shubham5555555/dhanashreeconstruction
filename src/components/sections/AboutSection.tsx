"use client";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, Phone } from "lucide-react";
import constructionTeam from "@/assets/construction-team.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Fade in image
      gsap.from(".about-image", {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Floating card
      gsap.from(".about-card", {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Badge + Heading
      gsap.from(".about-badge, .about-heading", {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Paragraph
      gsap.from(".about-text", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Features (stagger)
      gsap.from(".about-feature", {
        x: -50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // CTA Button
      gsap.from(".about-btn", {
        scale: 0.8,
        opacity: 0,
        duration: 0.7,
        delay: 0.6,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative about-image">
            <div className="construction-card p-0 overflow-hidden">
              <img
                src={constructionTeam}
                alt="Professional construction team"
                className="w-full h-[500px] object-cover rounded-lg shadow-xl"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border-l-4 border-construction-orange about-card">
              <div className="flex items-center space-x-3">
                <Phone className="h-6 w-6 text-construction-orange" />
                <div>
                  <p className="text-sm text-gray-600">Call support center 24/7</p>
                  <p className="text-xl font-bold text-primary">+1 809 120 6705</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 about-badge">
              <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight about-heading">
              Crafting structures that{" "}
              <span className="text-construction-orange">last a lifetime</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 text-lg leading-relaxed about-text">
              Crafting structures that last a lifetime requires a holistic approach that 
              integrates advanced materials, resilient design, regular maintenance, and 
              sustainability practices. By learning from historical examples and leveraging 
              modern technology.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                "Comprehensive Services",
                "Advanced Technology",
                "Transparent Communication",
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 about-feature">
                  <div className="w-6 h-6 rounded-full bg-construction-orange/10 flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-construction-orange" />
                  </div>
                  <span className="text-primary font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button asChild className="btn-construction about-btn">
              <Link to="/contact">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
