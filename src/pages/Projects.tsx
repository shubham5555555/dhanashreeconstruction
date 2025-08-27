import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Calendar, Users, Search } from "lucide-react";
import { motion } from "framer-motion";

import constructionSite from "@/assets/construction-site.jpg";
import heroImage from "@/assets/hero-construction.jpg";
import constructionTeam from "@/assets/construction-team.jpg";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const projects = [
    {
      id: 1,
      title: "Modern Office Complex",
      category: "Commercial",
      location: "Downtown District",
      completedDate: "2024",
      image: heroImage,
      description: "A state-of-the-art office complex featuring sustainable design and modern amenities.",
      client: "Tech Corporation",
      duration: "18 months",
    },
    {
      id: 2,
      title: "Luxury Residential Tower",
      category: "Residential",
      location: "Uptown Area",
      completedDate: "2023",
      image: constructionSite,
      description: "High-end residential tower with premium finishes and panoramic city views.",
      client: "Private Developer",
      duration: "24 months",
    },
    {
      id: 3,
      title: "Industrial Warehouse",
      category: "Industrial",
      location: "Industrial Zone",
      completedDate: "2023",
      image: constructionTeam,
      description: "Large-scale warehouse facility with advanced logistics and storage systems.",
      client: "Logistics Company",
      duration: "12 months",
    },
    {
      id: 4,
      title: "Shopping Center Renovation",
      category: "Renovation",
      location: "City Center",
      completedDate: "2024",
      image: heroImage,
      description: "Complete renovation and modernization of existing shopping center.",
      client: "Retail Group",
      duration: "8 months",
    },
    {
      id: 5,
      title: "Hospital Extension",
      category: "Healthcare",
      location: "Medical District",
      completedDate: "2023",
      image: constructionSite,
      description: "Modern hospital extension with specialized medical facilities and equipment.",
      client: "Healthcare System",
      duration: "20 months",
    },
    {
      id: 6,
      title: "Educational Campus",
      category: "Educational",
      location: "University District",
      completedDate: "2024",
      image: constructionTeam,
      description: "Multi-building educational campus with modern classrooms and laboratories.",
      client: "Educational Institution",
      duration: "30 months",
    },
  ];

  const categories = ["All", "Commercial", "Residential", "Industrial", "Renovation", "Healthcare", "Educational"];

  // Filter projects
  const filteredProjects = useMemo(() => {
    let result = projects;

    if (selectedCategory !== "All") {
      result = result.filter((project) => project.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.location.toLowerCase().includes(query) ||
          project.client.toLowerCase().includes(query)
      );
    }

    return result;
  }, [selectedCategory, searchQuery, projects]);

  const handleProjectClick = (projectId: number) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <motion.div
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
                Our Projects
              </span>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Our Latest{" "}
              <span className="text-construction-orange">Construction Projects</span>
            </motion.h1>
            <motion.p
              className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Explore our portfolio of successful construction projects across various sectors,
              showcasing our expertise and commitment to excellence.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Filter Section */}
      <motion.section
        className="py-12 bg-white border-b"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <h2 className="text-2xl font-bold text-primary">Browse Our Projects</h2>

            {/* Search Box */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search projects..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-construction-orange focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
              >
                <Button
                  onClick={() => setSelectedCategory(category)}
                  variant={category === selectedCategory ? "default" : "outline"}
                  className={`transition-all duration-300 ${
                    category === selectedCategory
                      ? "btn-construction shadow-lg scale-105"
                      : "btn-construction-outline hover:shadow-md"
                  }`}
                >
                  {category}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="construction-card group hover-scale cursor-pointer"
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                onClick={() => handleProjectClick(project.id)}
              >
                <div className="relative overflow-hidden rounded-t-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>

                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-construction-orange text-white text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-construction-orange transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">{project.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>Completed {project.completedDate}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Users className="h-4 w-4" />
                      <span>{project.client}</span>
                    </div>
                  </div>

                  <div className="text-construction-orange font-medium flex items-center space-x-2 group-hover:space-x-3 transition-all duration-300">
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No Projects Found */}
          {filteredProjects.length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Projects Found</h3>
              <p className="text-gray-500">
                No projects match your search criteria. Try a different filter or search term.
              </p>
              <Button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 btn-construction"
              >
                Clear Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        className="py-20 gradient-section text-white"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Have a Project in Mind?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Let's discuss your construction project and how we can help bring your vision to life with our
            expertise and proven track record.
          </p>
          <Button asChild className="btn-construction hover-scale">
            <Link to="/contact">Start Your Project</Link>
          </Button>
        </div>
      </motion.section>
    </Layout>
  );
};

export default Projects;
