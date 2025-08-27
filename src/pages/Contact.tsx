import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Number",
      details: ["+1 809 120 6705", "+1 809 120 6706"],
      description: "Call us for immediate assistance"
    },
    {
      icon: Mail,
      title: "Email Address",
      details: ["info@Dhanashree Construction .com", "projects@Dhanashree Construction .com"],
      description: "Send us your project details"
    },
    {
      icon: MapPin,
      title: "Office Location",
      details: ["37 San Juan Lane Graaf", "Florisstraat 22A, 3021 CH"],
      description: "Visit our main office"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Fri: 8:00 AM - 6:00 PM", "Sat: 9:00 AM - 4:00 PM"],
      description: "Emergency services available 24/7"
    }
  ];

  const services = [
    "Building Construction",
    "Architecture Design", 
    "Building Renovation",
    "Building Maintenance",
    "Project Management",
    "Consultation Services"
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-construction-orange/10 border border-construction-orange/20 mb-8">
              <span className="text-construction-orange font-medium text-sm uppercase tracking-wider">
                Contact Us
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Let's Build Something{" "}
              <span className="text-construction-orange">Amazing Together</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Ready to start your construction project? Get in touch with our expert team 
              for a free consultation and detailed project quote.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="construction-card">
                <CardContent className="p-8">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-primary mb-4">Send Us a Message</h2>
                    <p className="text-gray-600">
                      Fill out the form below and we'll get back to you within 24 hours.
                    </p>
                  </div>

                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input 
                          id="firstName" 
                          placeholder="John" 
                          className="border-gray-300 focus:border-construction-orange focus:ring-construction-orange"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input 
                          id="lastName" 
                          placeholder="Doe" 
                          className="border-gray-300 focus:border-construction-orange focus:ring-construction-orange"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="john@example.com" 
                          className="border-gray-300 focus:border-construction-orange focus:ring-construction-orange"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          placeholder="+1 (555) 123-4567" 
                          className="border-gray-300 focus:border-construction-orange focus:ring-construction-orange"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service Interested In</Label>
                      <select 
                        id="service" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-construction-orange focus:ring-construction-orange focus:outline-none"
                      >
                        <option value="">Select a service...</option>
                        {services.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget">Project Budget Range</Label>
                      <select 
                        id="budget" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-construction-orange focus:ring-construction-orange focus:outline-none"
                      >
                        <option value="">Select budget range...</option>
                        <option value="under-50k">Under $50,000</option>
                        <option value="50k-100k">$50,000 - $100,000</option>
                        <option value="100k-250k">$100,000 - $250,000</option>
                        <option value="250k-500k">$250,000 - $500,000</option>
                        <option value="500k-1m">$500,000 - $1,000,000</option>
                        <option value="over-1m">Over $1,000,000</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Project Details</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about your project requirements, timeline, and any specific needs..."
                        rows={6}
                        className="border-gray-300 focus:border-construction-orange focus:ring-construction-orange"
                      />
                    </div>

                    <Button type="submit" className="btn-construction w-full md:w-auto">
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="construction-card p-6">
                <h3 className="text-xl font-bold text-primary mb-6 flex items-center">
                  <MessageCircle className="h-5 w-5 text-construction-orange mr-2" />
                  Get In Touch
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-construction-orange/10 rounded-lg flex items-center justify-center">
                        <info.icon className="h-6 w-6 text-construction-orange" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary mb-1">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                        ))}
                        <p className="text-xs text-gray-500 mt-1">{info.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Contact */}
              <Card className="construction-card bg-gradient-section text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Emergency Services</h3>
                  <p className="text-gray-200 mb-4">
                    Need immediate assistance? Our emergency response team is available 24/7.
                  </p>
                  <Button className="btn-construction bg-white text-primary hover:bg-gray-100">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Emergency Line
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Visit Our Office</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stop by our office to discuss your project in person. Our team is ready to 
              help you plan and execute your construction vision.
            </p>
          </div>
          
          <div className="construction-card p-0 overflow-hidden">
            <div className="bg-gray-200 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-construction-orange mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">Interactive Map</h3>
                <p className="text-gray-600">
                  37 San Juan Lane Graaf<br />
                  Florisstraat 22A, 3021 CH
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;