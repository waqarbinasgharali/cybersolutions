import { motion } from "framer-motion";
import { CalendarCheck, Eye, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ToolsShowcase } from "@/components/ToolsShowcase";

export default function Landing() {
  const stats = [
    { value: "8+", label: "Years Experience" },
    { value: "150+", label: "Projects Completed" },
    { value: "25+", label: "Certifications" },
  ];

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="gradient-text">Cybersecurity</span> & 
                <span className="gradient-text"> Cloud</span> Professional
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Specializing in AWS, Azure, GCP, DevOps, DevSecOps & Security Engineering. 
                Designing secure, scalable & automated cloud solutions for enterprise success.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button 
                  size="lg"
                  className="btn-primary text-white hover-scale text-lg font-semibold"
                  onClick={() => window.location.href = "/api/login"}
                  data-testid="button-consultation"
                >
                  <CalendarCheck className="mr-2 h-5 w-5" />
                  Book Consultation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg font-semibold hover-scale"
                  onClick={() => scrollToSection('tools')}
                  data-testid="button-portfolio"
                >
                  <Eye className="mr-2 h-5 w-5" />
                  View Portfolio
                </Button>
              </div>
              
              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:order-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
                alt="Waqar Asghar - Professional Portrait" 
                className="rounded-2xl shadow-2xl hover-scale w-full max-w-md mx-auto"
                data-testid="hero-image"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tools Showcase */}
      <div id="tools">
        <ToolsShowcase />
      </div>

      {/* Quick Services Preview */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Ready to Get Started?
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Join our platform to access exclusive courses and professional services
            </motion.p>
          </div>
          
          <motion.div 
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="hover-scale cursor-pointer group" data-testid="preview-courses">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-graduation-cap text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-bold mb-4">Expert Courses</h3>
                <p className="text-muted-foreground mb-6">
                  Master cybersecurity and cloud technologies with hands-on training
                </p>
                <ArrowRight className="h-5 w-5 mx-auto text-primary group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>

            <Card className="hover-scale cursor-pointer group" data-testid="preview-services">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-shield-alt text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-bold mb-4">Security Services</h3>
                <p className="text-muted-foreground mb-6">
                  Professional security assessments and cloud migration services
                </p>
                <ArrowRight className="h-5 w-5 mx-auto text-primary group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>

            <Card className="hover-scale cursor-pointer group" data-testid="preview-consultation">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-handshake text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-bold mb-4">Personal Consultation</h3>
                <p className="text-muted-foreground mb-6">
                  One-on-one expert guidance for your specific security challenges
                </p>
                <ArrowRight className="h-5 w-5 mx-auto text-primary group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button 
              size="lg"
              className="btn-primary text-white hover-scale text-lg font-semibold"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-get-started"
            >
              Get Started Today
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
