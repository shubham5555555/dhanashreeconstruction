import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, HardHat, Ruler, Hammer, Wrench, Home, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import constructionSite from "@/assets/construction-site.jpg";
import architectureDesign from "@/assets/architecture-design.jpg";

const Services = () => {
  const services = [
    {
      icon: HardHat,
      title: "Building Construction",
      description: "Complete construction services from foundation to finishing with modern techniques and quality materials.",
      features: ["New Construction", "Commercial Buildings", "Residential Projects", "Industrial Facilities"],
      image: constructionSite,
      link: "/services/construction"
    },
    {
      icon: Ruler,
      title: "Architecture Design",
      description: "Innovative architectural designs that combine functionality with aesthetic appeal for all project types.",
      features: ["Custom Designs", "3D Modeling", "Planning & Permits", "Interior Design"],
      image: architectureDesign,
      link: "/services/architecture"
    },
    {
      icon: Hammer,
      title: "Building Renovation",
      description: "Transform existing spaces with expert renovation services that enhance value and functionality.",
      features: ["Home Renovations", "Office Remodeling", "Restoration Work", "Modernization"],
      image: constructionSite,
      link: "/services/renovation"
    },
    {
      icon: Wrench,
      title: "Building Maintenance",
      description: "Comprehensive maintenance services to keep your property in excellent condition year-round.",
      features: ["Preventive Maintenance", "Emergency Repairs", "HVAC Services", "Facility Management"],
      image: constructionSite,
      link: "/services/maintenance"
    },
    {
      icon: Home,
      title: "Flooring & Roofing",
      description: "Professional flooring and roofing solutions using premium materials and expert installation.",
      features: ["All Flooring Types", "Roof Installation", "Roof Repairs", "Waterproofing"],
      image: constructionSite,
      link: "/services/flooring"
    },
    {
      icon: Building2,
      title: "Project Management",
      description: "End-to-end project management ensuring timely delivery within budget and quality standards.",
      features: ["Project Planning", "Budget Management", "Quality Control", "Timeline Coordination"],
      image: constructionSite,
      link: "/services/management"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white overflow-hidden">
        <motion.div 
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
                Our Services
              </span>
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Comprehensive{" "}
              <span className="text-construction-orange">Construction Services</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              From initial design to final construction, we offer a complete range of services 
              to bring your vision to life with exceptional quality and craftsmanship.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="construction-card group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="relative overflow-hidden rounded-t-2xl">
                  <motion.img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    whileHover={{ scale: 1.1 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                  
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 bg-construction-orange rounded-full flex items-center justify-center shadow-lg">
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-construction-orange transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-500 flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-construction-orange rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    to={service.link}
                    className="text-construction-orange font-medium flex items-center space-x-2 group-hover:space-x-3 transition-all"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-section text-white">
        <motion.div 
          className="container mx-auto px-4 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Our experienced team can create tailored solutions for your unique construction needs. 
            Contact us to discuss your project requirements.
          </p>
          <Button asChild className="btn-construction">
            <Link to="/contact">Get Free Consultation</Link>
          </Button>
        </motion.div>
      </section>
    </Layout>
  );
};

export default Services;
