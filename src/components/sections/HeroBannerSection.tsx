"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { TextPlugin, ScrollTrigger } from "gsap/all";

gsap.registerPlugin(TextPlugin, ScrollTrigger);

export default function HeroBanner() {
  const heroRef = useRef(null);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll animations
      gsap.from(".hero-title span", {
        y: 80,
        opacity: 0,
        rotateX: -90,
        stagger: 0.2,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".hero-title",
          start: "top 80%", // start animation when hero-title is in view
        },
      });

      gsap.from(".hero-desc", {
        duration: 2,
        text: "",
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-desc",
          start: "top 85%",
        },
      });

      gsap.from(".hero-btn", {
        scale: 0.6,
        opacity: 0,
        duration: 1,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".hero-btn",
          start: "top 85%",
        },
      });

      gsap.from(".hero-img", {
        x: 150,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".hero-img",
          start: "top 90%",
        },
      });

      gsap.from(".stat", {
        opacity: 0,
        y: 40,
        scale: 0.8,
        stagger: 0.25,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: ".stat",
          start: "top 90%",
        },
      });

      // Counters (trigger when stats in view)
      ScrollTrigger.create({
        trigger: ".stat",
        start: "top 90%",
        once: true,
        onEnter: () => {
          const projectCounter = { val: 0 };
          gsap.to(projectCounter, {
            val: 250,
            duration: 2.5,
            ease: "power1.out",
            onUpdate: () => setProjects(Math.floor(projectCounter.val)),
          });

          const clientCounter = { val: 0 };
          gsap.to(clientCounter, {
            val: 120,
            duration: 2.7,
            ease: "power1.out",
            onUpdate: () => setClients(Math.floor(clientCounter.val)),
          });
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-[#0d1b2a] text-white overflow-hidden"
    >
      {/* Background Overlay */}
      <div className="hero-bg absolute inset-0 bg-gradient-to-r from-[#0d1b2a] via-[#1b263b] to-[#0d1b2a] opacity-90 bg-[length:400%_400%]"></div>

      <div className="relative container mx-auto px-6 lg:px-12 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
        
        {/* Left Content */}
        <div className="space-y-6 text-center lg:text-left relative z-10">
          <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
            <span>Let&apos;s</span> <span>build</span> <span>something</span>{" "}
            <span>great</span> <span>together!</span>
          </h1>

          <p className="hero-desc text-lg sm:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0">
            Don’t wait any longer to bring your construction dreams to life. 
            Partner with Buildup and experience unparalleled service and quality.
          </p>

          <div>
            <button className="hero-btn bg-yellow-400 hover:bg-yellow-500 text-[#0d1b2a] font-semibold px-6 py-3 rounded-lg shadow-lg transition flex items-center mx-auto lg:mx-0 relative overflow-hidden">
              Get Free Quote <span className="ml-2">→</span>
            </button>
          </div>

          {/* Stats */}
          <div className="pt-6 flex justify-center lg:justify-start gap-12">
            <div className="stat">
              <h2 className="text-4xl font-bold">{projects}+</h2>
              <p className="text-gray-400">Projects Completed</p>
            </div>
            <div className="stat">
              <h2 className="text-4xl font-bold">{clients}+</h2>
              <p className="text-gray-400">Happy Clients</p>
            </div>
            <div className="stat">
              <h2 className="text-4xl font-bold">15+</h2>
              <p className="text-gray-400">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end relative z-10">
          <img
            src="https://www.nicepng.com/png/full/130-1305655_construction-workers-png-contractors-people.png"
            alt="Construction Worker"
            className="hero-img w-[280px] sm:w-[350px] lg:w-[450px] object-contain transition-transform duration-500 hover:rotate-3 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
