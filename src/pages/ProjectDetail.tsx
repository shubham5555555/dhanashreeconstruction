import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Calendar, Users, Clock, Award, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import constructionSite from "@/assets/construction-site.jpg";
import heroImage from "@/assets/hero-construction.jpg";
import constructionTeam from "@/assets/construction-team.jpg";

const ProjectDetail = () => {
  const { id } = useParams();

  // Mock project data - in a real app, this would come from an API
  const projects = {
    "1": {
      id: 1,
      title: "Modern Office Complex",
      category: "Commercial",
      location: "Downtown District",
      completedDate: "March 2024",
      client: "Tech Corporation",
      duration: "18 months",
      budget: "$2.5M",
      area: "15,000 sq ft",
      images: [heroImage, constructionSite, constructionTeam],
      description:
        "A comprehensive construction project that transformed an outdated office building into a state-of-the-art commercial complex. The project incorporated sustainable design principles, modern technology integration, and flexible workspace solutions to meet the evolving needs of today's businesses.",
      challenges: [
        "Working within a constrained urban environment",
        "Maintaining operations during renovation phases",
        "Integrating modern systems with existing infrastructure",
        "Meeting tight deadlines for business continuity",
      ],
      solutions: [
        "Phased construction approach to minimize disruption",
        "Advanced project management and coordination systems",
        "Innovative construction techniques for space optimization",
        "24/7 project monitoring and quality control",
      ],
      features: [
        "Energy-efficient HVAC systems",
        "Smart building automation",
        "Flexible workspace configurations",
        "Premium finishes and materials",
        "Advanced security systems",
        "Sustainable construction materials",
      ],
      testimonial: {
        text: "Dhanashree Construction  exceeded our expectations in every aspect of this project. Their attention to detail, professionalism, and commitment to quality were evident throughout the entire construction process.",
        author: "John Smith",
        position: "CEO, Tech Corporation",
      },
    },
    "2": {
      id: 2,
      title: "Luxury Residential Tower",
      category: "Residential",
      location: "Uptown Area",
      completedDate: "December 2023",
      client: "Private Developer",
      duration: "24 months",
      budget: "$4.2M",
      area: "25,000 sq ft",
      images: [constructionSite, heroImage, constructionTeam],
      description:
        "High-end residential tower with premium finishes and panoramic city views. This luxury development features state-of-the-art amenities and sustainable design elements.",
      challenges: [
        "Complex structural engineering requirements",
        "Premium material sourcing and logistics",
        "Coordinating with multiple high-end subcontractors",
        "Weather-related construction delays",
      ],
      solutions: [
        "Expert structural engineering consultation",
        "Strategic supplier partnerships for premium materials",
        "Detailed coordination and scheduling systems",
        "Weather-resistant construction methodologies",
      ],
      features: [
        "Luxury apartment units with premium finishes",
        "Panoramic city views from all units",
        "State-of-the-art fitness center",
        "Rooftop garden and recreation area",
        "Advanced building security systems",
        "Underground parking facility",
      ],
      testimonial: {
        text: "The quality of workmanship and attention to detail in this project is exceptional. Dhanashree Construction  delivered a world-class residential development that exceeds market standards.",
        author: "Sarah Johnson",
        position: "Project Manager, Private Developer",
      },
    },
  };

  const project = projects[id as keyof typeof projects];

  if (!project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
          <div className="text-center max-w-md mx-auto px-4">
            <div className="text-6xl font-bold text-construction-orange mb-4">404</div>
            <h1 className="text-2xl font-bold text-primary mb-4">Project Not Found</h1>
            <p className="text-gray-600 mb-8">
              Sorry, the project you're looking for doesn't exist.
            </p>
            <Button asChild className="btn-construction">
              <Link to="/projects">Back to Projects</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <Link
              to="/projects"
              className="inline-flex items-center space-x-2 text-construction-orange hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </Link>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-3 mb-6"
            >
              <span className="px-3 py-1 bg-construction-orange text-white text-sm font-medium rounded-full">
                {project.category}
              </span>
              <span className="text-gray-300">Project #{project.id}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              {project.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-xl text-gray-200 mb-8"
            >
              {project.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Info Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 bg-white border-b"
      >
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[ 
            { icon: MapPin, label: "Location", value: project.location },
            { icon: Calendar, label: "Completed", value: project.completedDate },
            { icon: Users, label: "Client", value: project.client },
            { icon: Clock, label: "Duration", value: project.duration },
            { icon: Award, label: "Budget", value: project.budget },
            { icon: CheckCircle, label: "Area", value: project.area },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <item.icon className="h-6 w-6 text-construction-orange mx-auto mb-2" />
              <div className="text-sm text-gray-500">{item.label}</div>
              <div className="font-semibold text-primary">{item.value}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-primary mb-12"
          >
            Project Gallery
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="overflow-hidden rounded-xl shadow-md"
              >
                <img
                  src={img}
                  alt={`${project.title}-${i}`}
                  className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h3 className="text-2xl font-bold text-primary mb-6">Project Challenges</h3>
            <ul className="space-y-4">
              {project.challenges.map((c, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start space-x-2"
                >
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2" />
                  <span className="text-gray-600">{c}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h3 className="text-2xl font-bold text-primary mb-6">Our Solutions</h3>
            <ul className="space-y-4">
              {project.solutions.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start space-x-2"
                >
                  <CheckCircle className="h-5 w-5 text-construction-orange mt-1" />
                  <span className="text-gray-600">{s}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-20 gradient-section text-white text-center"
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h3 className="text-2xl font-bold mb-8">Client Testimonial</h3>
          <motion.blockquote
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-xl italic mb-6 leading-relaxed"
          >
            "{project.testimonial.text}"
          </motion.blockquote>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <div className="font-bold text-construction-orange">{project.testimonial.author}</div>
            <div className="text-gray-300">{project.testimonial.position}</div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Interested in a Similar Project?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contact us to discuss your construction needs and see how we can help bring your vision to life with the same level of excellence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button asChild className="btn-construction">
              <Link to="/contact">Start Your Project</Link>
            </Button>
            <Button asChild variant="outline" className="btn-construction-outline">
              <Link to="/projects">View More Projects</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;
