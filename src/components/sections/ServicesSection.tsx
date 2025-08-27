import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Hammer, Ruler, Wrench, HardHat } from "lucide-react";
import constructionSite from "@/assets/construction-site.jpg";
import architectureDesign from "@/assets/architecture-design.jpg";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
};

const zoomIn = {
  hidden: { scale: 0.8, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { duration: 0.5 } },
};

export const ServicesSection = () => {
  const services = [
    {
      icon: HardHat,
      title: "Building Construction",
      description: "Complete construction services from foundation to finishing.",
      image: constructionSite,
      link: "/services",
    },
    {
      icon: Ruler,
      title: "Architecture Design",
      description: "Innovative architectural designs tailored to your vision.",
      image: architectureDesign,
      link: "/services",
    },
    {
      icon: Hammer,
      title: "Building Renovation",
      description: "Transform existing spaces with expert renovation services.",
      image: constructionSite,
      link: "/services",
    },
    {
      icon: Wrench,
      title: "Building Maintenance",
      description: "Ongoing maintenance to keep your property in perfect condition.",
      image: constructionSite,
      link: "/services",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-6"
            variants={zoomIn}
          >
            <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
              Our Services
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6"
            variants={fadeInUp}
          >
            Our construction services
          </motion.h2>

          <motion.p
            className="text-gray-600 text-lg max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            We specialize in a wide range of construction services, including
            residential, commercial, and industrial projects.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="construction-card group cursor-pointer hover-scale"
              variants={fadeInUp}
            >
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>

                {/* Icon */}
                <motion.div
                  className="absolute bottom-4 left-4"
                  variants={zoomIn}
                >
                  <div className="w-12 h-12 bg-construction-orange rounded-full flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </motion.div>
              </div>

              <div className="p-6">
                <motion.h3
                  className="text-xl font-bold text-primary mb-3 group-hover:text-construction-orange transition-colors"
                  variants={fadeInUp}
                >
                  {service.title}
                </motion.h3>
                <motion.p className="text-gray-600 mb-4" variants={fadeInUp}>
                  {service.description}
                </motion.p>
                <motion.div variants={fadeInUp}>
                  <Link
                    to={service.link}
                    className="text-construction-orange font-medium flex items-center space-x-2 group-hover:space-x-3 transition-all story-link"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={zoomIn}
        >
          <Button asChild className="btn-construction hover-scale">
            <Link to="/services">View All Services</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
