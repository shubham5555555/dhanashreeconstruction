import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, Users, Award, Target, Phone } from "lucide-react";
import constructionTeam from "@/assets/construction-team.jpg";
import constructionSite from "@/assets/construction-site.jpg";

const About = () => {
  const stats = [
    { number: "800+", label: "Projects Completed" },
    { number: "15+", label: "Years Experience" },
    { number: "50+", label: "Expert Team Members" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To deliver exceptional construction services that exceed client expectations while maintaining the highest standards of quality, safety, and sustainability."
    },
    {
      icon: Users,
      title: "Our Vision",
      description: "To be the leading construction company recognized for innovation, excellence, and building lasting relationships with our clients and communities."
    },
    {
      icon: Award,
      title: "Our Values",
      description: "Integrity, quality craftsmanship, safety first, client satisfaction, environmental responsibility, and continuous improvement in everything we do."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-8">
              <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
                About Dhanashree Construction 
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Building Excellence Since{" "}
              <span className="text-construction-orange">2009</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              We are a leading construction company dedicated to transforming visions into reality 
              through exceptional craftsmanship and innovative solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-construction-orange mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 uppercase tracking-wider text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                Crafting structures that{" "}
                <span className="text-construction-orange">last a lifetime</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Since our founding, we have been committed to delivering construction services 
                that combine traditional craftsmanship with modern technology. Our team of 
                experienced professionals brings decades of collective expertise to every project.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We believe that every structure should be built to last, using the finest 
                materials and most advanced techniques available. Our holistic approach ensures 
                that every aspect of your project is handled with precision and care.
              </p>
              
              <div className="space-y-4">
                {[
                  "Advanced Construction Techniques",
                  "Sustainable Building Practices",
                  "24/7 Project Support",
                  "Licensed & Insured Professionals"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-construction-orange" />
                    <span className="text-primary font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img 
                src={constructionTeam} 
                alt="Our construction team" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>

          {/* Values Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="construction-card p-8 text-center">
                <div className="w-16 h-16 bg-construction-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-construction-orange" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-section text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and let's discuss how we can bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button asChild className="btn-construction">
              <Link to="/contact">Get Free Quote</Link>
            </Button>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-construction-orange" />
              <span className="text-lg">+1 809 120 6705</span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;