import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User, Tag, Clock } from "lucide-react";
import constructionSite from "@/assets/construction-site.jpg";
import heroImage from "@/assets/hero-construction.jpg";
import constructionTeam from "@/assets/construction-team.jpg";
import architectureDesign from "@/assets/architecture-design.jpg";

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: "The Future of Sustainable Construction: Trends and Innovations",
    excerpt: "Explore the latest trends in sustainable construction and how they're shaping the future of building design and environmental responsibility.",
    image: heroImage,
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Sustainability",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "Smart Building Technologies: Revolutionizing Modern Construction",
      excerpt: "Discover how IoT, AI, and smart systems are transforming the way we design and manage buildings.",
      image: constructionSite,
      author: "Mike Chen",
      date: "March 12, 2024",
      readTime: "6 min read",
      category: "Technology"
    },
    {
      id: 3,
      title: "Project Management Best Practices for Large-Scale Construction",
      excerpt: "Learn essential project management strategies that ensure successful completion of complex construction projects.",
      image: constructionTeam,
      author: "David Rodriguez",
      date: "March 10, 2024",
      readTime: "5 min read",
      category: "Management"
    },
    {
      id: 4,
      title: "Choosing the Right Materials for Your Construction Project",
      excerpt: "A comprehensive guide to selecting materials that balance quality, durability, and cost-effectiveness.",
      image: architectureDesign,
      author: "Emily Watson",
      date: "March 8, 2024",
      readTime: "7 min read",
      category: "Materials"
    },
    {
      id: 5,
      title: "Safety First: Latest Construction Safety Protocols and Standards",
      excerpt: "Stay updated on the latest safety regulations and best practices to ensure worker protection on construction sites.",
      image: constructionSite,
      author: "John Martinez",
      date: "March 5, 2024",
      readTime: "4 min read",
      category: "Safety"
    },
    {
      id: 6,
      title: "Architectural Design Trends: What's Popular in 2024",
      excerpt: "Explore the cutting-edge architectural design trends that are defining modern construction projects this year.",
      image: heroImage,
      author: "Lisa Thompson",
      date: "March 3, 2024",
      readTime: "6 min read",
      category: "Design"
    }
  ];

  const categories = ["All", "Technology", "Sustainability", "Management", "Materials", "Safety", "Design"];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-8">
              <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
                Our Blog
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Construction Insights &{" "}
              <span className="text-construction-orange">Industry News</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Stay informed with the latest trends, tips, and insights from the construction industry. 
              Our experts share valuable knowledge to help you succeed in your projects.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="construction-card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="relative">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-construction-orange text-white text-sm font-medium rounded-full">
                      Featured
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <Tag className="h-4 w-4 text-construction-orange" />
                    <span className="text-construction-orange font-medium">{featuredPost.category}</span>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <Link 
                    to={`/blog/${featuredPost.id}`}
                    className="text-construction-orange font-medium flex items-center space-x-2 hover:space-x-3 transition-all"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={category === "All" ? "btn-construction" : "btn-construction-outline"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="construction-card group">
                <div className="relative overflow-hidden rounded-t-2xl">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-construction-orange text-white text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-construction-orange transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <Link 
                      to={`/blog/${post.id}`}
                      className="text-construction-orange font-medium flex items-center space-x-2 group-hover:space-x-3 transition-all"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 gradient-section text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Stay Updated with Industry Insights
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and receive the latest construction trends, 
            project updates, and expert insights directly in your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border border-white/20 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:border-construction-orange"
            />
            <Button className="btn-construction bg-construction-orange hover:bg-construction-orange-dark">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;