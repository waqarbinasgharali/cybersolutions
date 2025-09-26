import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Clock, Users, Star, BookOpen, CreditCard, CheckCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Course } from "@shared/schema";

export default function Courses() {
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [filterLevel, setFilterLevel] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: courses, isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const { data: enrollments } = useQuery({
    queryKey: ["/api/user/enrollments"],
    enabled: isAuthenticated,
    retry: false,
  });

  const enrollmentMutation = useMutation({
    mutationFn: async (courseId: string) => {
      return await apiRequest("POST", "/api/user/enroll", { courseId });
    },
    onSuccess: () => {
      toast({
        title: "Successfully Enrolled",
        description: "You've been enrolled in the course. Check your dashboard for access.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/user/enrollments"] });
      setCheckoutOpen(false);
      setSelectedCourse(null);
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Enrollment Failed",
        description: "Failed to enroll in course. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEnrollment = (course: Course) => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to enroll in courses.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
      return;
    }

    if (!user?.isApproved) {
      toast({
        title: "Account Approval Required",
        description: "Your account needs to be approved before you can enroll in courses.",
        variant: "destructive",
      });
      return;
    }

    setSelectedCourse(course);
    setCheckoutOpen(true);
  };

  const handlePaymentSuccess = () => {
    if (selectedCourse) {
      enrollmentMutation.mutate(selectedCourse.id);
    }
  };

  const isEnrolled = (courseId: string) => {
    return enrollments?.some((enrollment: any) => enrollment.courseId === courseId);
  };

  const filteredCourses = courses?.filter(course => {
    const matchesLevel = filterLevel === "all" || course.level.toLowerCase() === filterLevel.toLowerCase();
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  }) || [];

  if (isLoading) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
            Professional <span className="gradient-text">Courses</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master cybersecurity and cloud technologies with expert-led training programs
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-12"
        >
          <div className="flex-1">
            <Input
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
              data-testid="search-courses"
            />
          </div>
          <Select value={filterLevel} onValueChange={setFilterLevel}>
            <SelectTrigger className="w-[180px]" data-testid="filter-level">
              <SelectValue placeholder="Filter by level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="rounded-2xl overflow-hidden shadow-lg hover-scale border border-border h-full" data-testid={`course-${index}`}>
                <div className="relative">
                  <img 
                    src={course.imageUrl || `https://images.unsplash.com/photo-${index % 3 === 0 ? '1558494949-ef010cbdcc31' : index % 3 === 1 ? '1667372393119-3d4c48d07fc9' : '1667372335962-5fd503a8ae5b'}?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400`}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  {isEnrolled(course.id) && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-500 text-white">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Enrolled
                      </Badge>
                    </div>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge 
                      variant="outline" 
                      className={`${
                        course.level === 'Beginner' ? 'bg-green-100 text-green-800 border-green-200' :
                        course.level === 'Intermediate' ? 'bg-orange-100 text-orange-800 border-orange-200' :
                        'bg-red-100 text-red-800 border-red-200'
                      }`}
                    >
                      {course.level}
                    </Badge>
                    <span className="text-2xl font-bold text-primary">
                      ${parseFloat(course.price).toLocaleString()}
                    </span>
                  </div>
                  
                  <CardTitle className="text-xl mb-3">{course.title}</CardTitle>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {course.description}
                  </p>
                  
                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{course.duration}</span>
                    <Users className="h-4 w-4 ml-4 mr-2" />
                    <span>{course.studentsCount} students</span>
                  </div>
                  
                  {course.rating && parseFloat(course.rating) > 0 && (
                    <div className="flex items-center mb-6">
                      <div className="flex text-yellow-400 mr-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {course.rating} ({course.reviewsCount} reviews)
                      </span>
                    </div>
                  )}
                  
                  <Button
                    onClick={() => handleEnrollment(course)}
                    disabled={isEnrolled(course.id) || enrollmentMutation.isPending}
                    className="btn-primary text-white w-full hover-scale"
                    data-testid={`enroll-button-${index}`}
                  >
                    {isEnrolled(course.id) ? (
                      <>
                        <BookOpen className="mr-2 h-4 w-4" />
                        Access Course
                      </>
                    ) : (
                      <>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Enroll Now
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No courses found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </motion.div>
        )}

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Not Sure Where to Start?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Our learning paths are designed to take you from beginner to expert 
            in cybersecurity and cloud technologies.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-play text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Start with Fundamentals</h3>
              <p className="text-muted-foreground">
                Build a strong foundation with our beginner-friendly courses
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-tools text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Hands-on Practice</h3>
              <p className="text-muted-foreground">
                Apply your knowledge with real-world projects and labs
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-certificate text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Get Certified</h3>
              <p className="text-muted-foreground">
                Earn industry-recognized certifications to advance your career
              </p>
            </div>
          </div>

          <Button 
            size="lg"
            className="btn-primary text-white hover-scale"
            onClick={() => window.location.href = 'mailto:support@waqarasghar.com?subject=Learning Path Guidance'}
            data-testid="learning-path-button"
          >
            Get Learning Path Guidance
          </Button>
        </motion.div>

        {/* Checkout Modal */}
        <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
          <DialogContent className="sm:max-w-[500px]" data-testid="checkout-modal">
            <DialogHeader>
              <DialogTitle>Course Enrollment</DialogTitle>
            </DialogHeader>
            
            {selectedCourse && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <img 
                    src={selectedCourse.imageUrl || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120'}
                    alt={selectedCourse.title}
                    className="w-20 h-12 rounded object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{selectedCourse.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedCourse.level} • {selectedCourse.duration}</p>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-primary">${parseFloat(selectedCourse.price).toLocaleString()}</span>
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <i className="fas fa-info-circle mr-2"></i>
                    This is a one-time payment for lifetime access to the course content.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setCheckoutOpen(false)}
                    className="flex-1"
                    data-testid="cancel-checkout"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handlePaymentSuccess}
                    disabled={enrollmentMutation.isPending}
                    className="btn-primary text-white flex-1"
                    data-testid="proceed-payment"
                  >
                    {enrollmentMutation.isPending ? "Processing..." : "Enroll Now"}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
