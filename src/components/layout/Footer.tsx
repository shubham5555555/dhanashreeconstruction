import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Building, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Github, Linkedin } from "lucide-react";
import Typed from "typed.js";

export const Footer = () => {
  const typedRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (typedRef.current) {
      const typed = new Typed(typedRef.current, {
        strings: ["Excellence.", "Brilliance.", "Perfection.", "Continuous Growth."],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 1500,
        loop: true,
      });

      return () => typed.destroy();
    }
  }, []);

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-construction-orange" />
              <span className="text-2xl font-bold">
                Dhanashree<span className="text-construction-orange">Construction</span>
              </span>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Building with <span ref={typedRef} className="text-construction-orange font-semibold"></span>
            </p>
          </div>

          {/* Our Services */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-construction-orange">Our Services</h3>
            <ul className="space-y-3">
              {[
                { name: "Building Construction", path: "/services/construction" },
                { name: "Architecture Design", path: "/services/architecture" },
                { name: "Building Renovation", path: "/services/renovation" },
                { name: "Flooring & Roofing", path: "/services/flooring" },
                { name: "Building Maintenance", path: "/services/maintenance" },
              ].map((service) => (
                <li key={service.name}>
                  <Link 
                    to={service.path}
                    className="text-gray-300 hover:text-construction-orange transition-colors duration-200 flex items-center space-x-2"
                  >
                    <span className="w-2 h-2 bg-construction-orange rounded-full"></span>
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-construction-orange">Company</h3>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Blog", path: "/blog" },
                { name: "Faqs", path: "/faqs" },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className="text-gray-300 hover:text-construction-orange transition-colors duration-200 flex items-center space-x-2"
                  >
                    <span className="w-2 h-2 bg-construction-orange rounded-full"></span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-construction-orange">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-construction-orange" />
                <span className="text-gray-300">+1 809 120 6705</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-construction-orange" />
                <span className="text-gray-300">info@domain.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-construction-orange mt-1" />
                <span className="text-gray-300">
                  37 San Juan Lane Graaf<br />
                  Florisstraat 22A,3021 CH
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              Copyright © 2024 Dhanashree Construction . All Rights Reserved.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Github, href: "#" },
                { icon: Linkedin, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-full border-2 border-construction-orange flex items-center justify-center text-construction-orange hover:bg-construction-orange hover:text-white transition-all duration-300"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
