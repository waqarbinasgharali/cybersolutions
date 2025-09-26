import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Award, Shield, Cloud, Code } from "lucide-react";

export default function About() {
  const certifications = [
    "AWS Solutions Architect Professional",
    "Azure Security Engineer",
    "Google Cloud Security Engineer",
    "CISSP Certified",
    "Kubernetes Security Specialist",
    "DevSecOps Foundation"
  ];

  const specializations = [
    "Cloud Security Architecture",
    "DevSecOps Implementation",
    "Infrastructure Automation",
    "Compliance & Risk Management",
    "Container Security",
    "Zero Trust Architecture"
  ];

  const achievements = [
    {
      icon: Shield,
      title: "Security Incidents Reduced",
      value: "85%",
      description: "Average reduction for client organizations"
    },
    {
      icon: Cloud,
      title: "Cloud Migrations",
      value: "150+",
      description: "Successful enterprise migrations"
    },
    {
      icon: Code,
      title: "Deployment Efficiency",
      value: "60%",
      description: "Improvement in deployment speed"
    },
    {
      icon: Award,
      title: "Client Satisfaction",
      value: "98%",
      description: "Overall satisfaction rate"
    }
  ];

  return (
    <div className="pt-20">
      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">
            About <span className="gradient-text">Waqar Asghar</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Transforming enterprise security landscapes through innovative cloud solutions 
            and comprehensive DevSecOps practices.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold mb-6">Professional Journey</h2>
            <p className="text-lg text-muted-foreground mb-6">
              With over 8 years of experience in cybersecurity and cloud engineering, I specialize in designing 
              secure, scalable, and automated solutions that drive business growth while maintaining the highest 
              security standards.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              My expertise spans across major cloud platforms (AWS, Azure, GCP), DevOps methodologies, 
              and advanced security practices. I've helped organizations reduce security incidents by 85% 
              and improve deployment efficiency by 60%.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="font-bold text-primary mb-3 flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Certifications
                </h4>
                <ul className="space-y-2 text-muted-foreground">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-start">
                      <Badge variant="outline" className="mr-2 mt-0.5 text-xs">✓</Badge>
                      <span className="text-sm">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-3 flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Specializations
                </h4>
                <ul className="space-y-2 text-muted-foreground">
                  {specializations.map((spec, index) => (
                    <li key={index} className="flex items-start">
                      <Badge variant="outline" className="mr-2 mt-0.5 text-xs">✓</Badge>
                      <span className="text-sm">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <Button 
              size="lg"
              className="btn-primary text-white hover-scale"
              data-testid="button-download-resume"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </motion.div>
          
          <motion.div 
            className="lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1551808525-51a94da548ce?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Cybersecurity Operations Center" 
              className="rounded-2xl shadow-2xl hover-scale w-full"
              data-testid="about-image"
            />
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12">
            Proven <span className="gradient-text">Results</span>
          </h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                >
                  <Card className="text-center hover-scale" data-testid={`achievement-${index}`}>
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="h-8 w-8 text-primary" />
                      </div>
                      <div className="text-3xl font-bold text-primary mb-2">{achievement.value}</div>
                      <h3 className="font-semibold mb-2">{achievement.title}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-6">My Philosophy</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            "Security is not a destination, but a journey. In today's rapidly evolving threat landscape, 
            organizations need adaptive, scalable security solutions that grow with their business. 
            My approach combines cutting-edge technology with proven methodologies to create robust 
            security frameworks that don't just protect—they enable innovation."
          </p>
          <div className="mt-8">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Waqar Asghar, Cybersecurity & Cloud Professional
            </Badge>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
