import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Github, Mail } from "lucide-react";
import type { TeamMember } from "@shared/schema";

export default function Team() {
  const { data: teamMembers, isLoading } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  if (isLoading) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted rounded-2xl h-96"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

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
            Meet Our <span className="gradient-text">Team</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert cybersecurity and cloud professionals dedicated to your success
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {teamMembers?.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="text-center hover-scale border border-border h-full" data-testid={`team-member-${index}`}>
                <CardContent className="p-8">
                  <div className="relative mb-6">
                    <img 
                      src={member.imageUrl || `https://images.unsplash.com/photo-${index % 2 === 0 ? '1472099645785-5658abf4ff4e' : '1507003211169-0a1dd7228f2d'}?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400`}
                      alt={`${member.name} - ${member.title}`}
                      className="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-lg"
                      data-testid={`member-image-${index}`}
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2" data-testid={`member-name-${index}`}>
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mb-4" data-testid={`member-title-${index}`}>
                    {member.title}
                  </p>
                  <p className="text-muted-foreground mb-6" data-testid={`member-description-${index}`}>
                    {member.description}
                  </p>
                  
                  <div className="flex justify-center space-x-4">
                    {member.linkedinUrl && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => member.linkedinUrl && window.open(member.linkedinUrl, '_blank')}
                        data-testid={`linkedin-${index}`}
                      >
                        <Linkedin className="h-5 w-5" />
                      </Button>
                    )}
                    {member.twitterUrl && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => member.twitterUrl && window.open(member.twitterUrl, '_blank')}
                        data-testid={`twitter-${index}`}
                      >
                        <Twitter className="h-5 w-5" />
                      </Button>
                    )}
                    {member.githubUrl && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => member.githubUrl && window.open(member.githubUrl, '_blank')}
                        data-testid={`github-${index}`}
                      >
                        <Github className="h-5 w-5" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => window.location.href = `mailto:${member.name.toLowerCase().replace(' ', '.')}@waqarasghar.com`}
                      data-testid={`email-${index}`}
                    >
                      <Mail className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )) || []}
        </div>

        {/* Join Our Team */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            We're always looking for talented cybersecurity and cloud professionals 
            who share our passion for innovation and excellence.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Collaborative Culture</h3>
              <p className="text-muted-foreground">
                Work with industry experts in a supportive, learning environment
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-rocket text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Cutting-Edge Projects</h3>
              <p className="text-muted-foreground">
                Work on innovative security solutions for enterprise clients
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-graduation-cap text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Growth Opportunities</h3>
              <p className="text-muted-foreground">
                Continuous learning and professional development support
              </p>
            </div>
          </div>

          <Button 
            size="lg"
            className="btn-primary text-white hover-scale"
            onClick={() => window.location.href = 'mailto:careers@waqarasghar.com'}
            data-testid="careers-button"
          >
            <Mail className="mr-2 h-5 w-5" />
            View Open Positions
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
