import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Shield, 
  Calendar, 
  TrendingUp, 
  Award,
  Clock
} from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user } = useAuth();

  const quickActions = [
    {
      title: "Browse Courses",
      description: "Explore our latest cybersecurity and cloud courses",
      icon: BookOpen,
      href: "/courses",
      color: "bg-blue-500",
    },
    {
      title: "Security Services",
      description: "Professional security assessments and consulting",
      icon: Shield,
      href: "/services",
      color: "bg-green-500",
    },
    {
      title: "Book Consultation",
      description: "Schedule a personal consultation session",
      icon: Calendar,
      href: "/consultation",
      color: "bg-purple-500",
    },
  ];

  const recentActivity = [
    {
      type: "course",
      title: "AWS Security Fundamentals",
      description: "New course available",
      time: "2 hours ago",
      badge: "New",
    },
    {
      type: "service",
      title: "Security Assessment",
      description: "Service updated with new features",
      time: "1 day ago",
      badge: "Updated",
    },
    {
      type: "team",
      title: "New Team Member",
      description: "Sarah Johnson joined as Senior Cloud Architect",
      time: "3 days ago",
      badge: "Team",
    },
  ];

  return (
    <div className="pt-20">
      <div className="container mx-auto px-6 py-12">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, {user?.firstName}!
              </h1>
              <p className="text-xl text-muted-foreground">
                Ready to continue your cybersecurity journey?
              </p>
            </div>
            {user?.isApproved ? (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Award className="h-4 w-4 mr-1" />
                Verified User
              </Badge>
            ) : (
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                <Clock className="h-4 w-4 mr-1" />
                Pending Approval
              </Badge>
            )}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <Card className="hover-scale cursor-pointer group h-full" data-testid={`quick-action-${action.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Link href={action.href}>
                      <CardHeader className="pb-3">
                        <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-lg">{action.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{action.description}</p>
                      </CardContent>
                    </Link>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Dashboard Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          <Card data-testid="stat-courses">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Available Courses</p>
                  <p className="text-3xl font-bold">15</p>
                </div>
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm text-green-600 mt-2">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                3 new this month
              </p>
            </CardContent>
          </Card>

          <Card data-testid="stat-services">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Services</p>
                  <p className="text-3xl font-bold">6</p>
                </div>
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm text-blue-600 mt-2">
                Professional grade
              </p>
            </CardContent>
          </Card>

          <Card data-testid="stat-experience">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Experience</p>
                  <p className="text-3xl font-bold">8+</p>
                </div>
                <Award className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm text-purple-600 mt-2">
                Years in field
              </p>
            </CardContent>
          </Card>

          <Card data-testid="stat-certifications">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Certifications</p>
                  <p className="text-3xl font-bold">25+</p>
                </div>
                <Badge className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm text-orange-600 mt-2">
                Industry recognized
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    data-testid={`activity-${index}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        {activity.type === 'course' && <BookOpen className="h-5 w-5 text-primary" />}
                        {activity.type === 'service' && <Shield className="h-5 w-5 text-primary" />}
                        {activity.type === 'team' && <Award className="h-5 w-5 text-primary" />}
                      </div>
                      <div>
                        <h4 className="font-semibold">{activity.title}</h4>
                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">{activity.badge}</Badge>
                      <span className="text-sm text-muted-foreground">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Call to Action */}
        {!user?.isApproved && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12"
          >
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Account Pending Approval</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Your account is currently under review. Once approved, you'll have access to all courses 
                  and can book consultation services. This typically takes 24-48 hours.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.href = 'mailto:support@waqarasghar.com'}
                  data-testid="button-contact-support"
                >
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
