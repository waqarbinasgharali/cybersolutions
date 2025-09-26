import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  Users, 
  GraduationCap, 
  Cog, 
  MessageSquare, 
  TrendingUp, 
  DollarSign,
  Clock,
  Shield,
  Plus,
  Edit,
  Trash,
  Check,
  X,
  Eye
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { User, Service, Course, TeamMember, ContactMessage, ServiceInquiry } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [createType, setCreateType] = useState<'service' | 'course' | 'team'>('service');

  // Redirect if not admin
  useEffect(() => {
    if (!isAuthenticated) {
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

    if (user && !user.isAdmin) {
      toast({
        title: "Access Denied",
        description: "You don't have admin privileges.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
      return;
    }
  }, [user, isAuthenticated, toast]);

  // Queries
  const { data: pendingUsers } = useQuery<User[]>({
    queryKey: ["/api/admin/pending-users"],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: services } = useQuery<Service[]>({
    queryKey: ["/api/services"],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: courses } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: teamMembers } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: contactMessages } = useQuery<ContactMessage[]>({
    queryKey: ["/api/admin/contact-messages"],
    enabled: isAuthenticated && user?.isAdmin,
  });

  const { data: serviceInquiries } = useQuery<ServiceInquiry[]>({
    queryKey: ["/api/admin/service-inquiries"],
    enabled: isAuthenticated && user?.isAdmin,
  });

  // Mutations
  const approveUserMutation = useMutation({
    mutationFn: async ({ id, isApproved }: { id: string; isApproved: boolean }) => {
      return await apiRequest("PATCH", `/api/admin/users/${id}/approve`, { isApproved });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "User status updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/pending-users"] });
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
        title: "Error",
        description: "Failed to update user status.",
        variant: "destructive",
      });
    },
  });

  const createServiceMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/services", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Service created successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      setCreateDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "Failed to create service.",
        variant: "destructive",
      });
    },
  });

  const createCourseMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/courses", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Course created successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/courses"] });
      setCreateDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "Failed to create course.",
        variant: "destructive",
      });
    },
  });

  const createTeamMemberMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/team", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Team member added successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/team"] });
      setCreateDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "Failed to add team member.",
        variant: "destructive",
      });
    },
  });

  const handleCreateSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    if (createType === 'service') {
      const serviceData = {
        title: formData.get('title'),
        description: formData.get('description'),
        features: (formData.get('features') as string).split('\n').filter(f => f.trim()),
        price: formData.get('price'),
        icon: formData.get('icon'),
      };
      createServiceMutation.mutate(serviceData);
    } else if (createType === 'course') {
      const courseData = {
        title: formData.get('title'),
        description: formData.get('description'),
        price: formData.get('price'),
        level: formData.get('level'),
        duration: formData.get('duration'),
        imageUrl: formData.get('imageUrl'),
      };
      createCourseMutation.mutate(courseData);
    } else if (createType === 'team') {
      const teamData = {
        name: formData.get('name'),
        title: formData.get('title'),
        description: formData.get('description'),
        imageUrl: formData.get('imageUrl'),
        linkedinUrl: formData.get('linkedinUrl'),
        twitterUrl: formData.get('twitterUrl'),
        githubUrl: formData.get('githubUrl'),
        order: parseInt(formData.get('order') as string) || 0,
      };
      createTeamMemberMutation.mutate(teamData);
    }
  };

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6 py-12 text-center">
          <Shield className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            <span className="gradient-text">Admin Panel</span>
          </h1>
          <p className="text-muted-foreground">Manage your website content and users</p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6" data-testid="admin-tabs">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center gap-2">
              <Cog className="h-4 w-4" />
              Services
            </TabsTrigger>
            <TabsTrigger value="courses" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Team
            </TabsTrigger>
            <TabsTrigger value="messages" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Messages
            </TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
              <Card data-testid="stat-total-users">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-muted-foreground">Total Users</h3>
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold">{pendingUsers?.length || 0}</div>
                  <p className="text-sm text-orange-500 mt-2">
                    {pendingUsers?.filter(u => !u.isApproved).length || 0} pending approval
                  </p>
                </CardContent>
              </Card>

              <Card data-testid="stat-active-courses">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-muted-foreground">Active Courses</h3>
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold">{courses?.length || 0}</div>
                  <p className="text-sm text-green-500 mt-2">All courses active</p>
                </CardContent>
              </Card>

              <Card data-testid="stat-services">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-muted-foreground">Services</h3>
                    <Cog className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold">{services?.length || 0}</div>
                  <p className="text-sm text-blue-500 mt-2">Professional services</p>
                </CardContent>
              </Card>

              <Card data-testid="stat-inquiries">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-muted-foreground">New Inquiries</h3>
                    <MessageSquare className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold">
                    {(contactMessages?.filter(m => !m.isRead).length || 0) + 
                     (serviceInquiries?.filter(i => !i.isRead).length || 0)}
                  </div>
                  <p className="text-sm text-orange-500 mt-2">Requires attention</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending User Approvals</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Background</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingUsers?.filter(user => !user.isApproved).map((user) => (
                      <TableRow key={user.id} data-testid={`pending-user-${user.id}`}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-sm font-semibold text-primary">
                                {user.firstName?.[0]}{user.lastName?.[0]}
                              </span>
                            </div>
                            <span>{user.firstName} {user.lastName}</span>
                          </div>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{user.professionalBackground}</Badge>
                        </TableCell>
                        <TableCell>
                          {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              onClick={() => approveUserMutation.mutate({ id: user.id, isApproved: true })}
                              disabled={approveUserMutation.isPending}
                              className="bg-green-600 hover:bg-green-700 text-white"
                              data-testid={`approve-user-${user.id}`}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => approveUserMutation.mutate({ id: user.id, isApproved: false })}
                              disabled={approveUserMutation.isPending}
                              data-testid={`reject-user-${user.id}`}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services */}
          <TabsContent value="services" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Services Management</h2>
              <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    onClick={() => setCreateType('service')}
                    className="btn-primary text-white"
                    data-testid="create-service"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Service
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>

            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {services?.map((service) => (
                <Card key={service.id} className="hover-scale" data-testid={`service-card-${service.id}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                      <Badge variant={service.isActive ? "default" : "secondary"}>
                        {service.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{service.description}</p>
                    <div className="text-2xl font-bold text-primary mb-4">
                      ${parseFloat(service.price).toLocaleString()}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" data-testid={`edit-service-${service.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" data-testid={`delete-service-${service.id}`}>
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Courses */}
          <TabsContent value="courses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Courses Management</h2>
              <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    onClick={() => setCreateType('course')}
                    className="btn-primary text-white"
                    data-testid="create-course"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Course
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>

            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {courses?.map((course) => (
                <Card key={course.id} className="hover-scale" data-testid={`course-card-${course.id}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <Badge variant={course.isActive ? "default" : "secondary"}>
                        {course.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <Badge>{course.level}</Badge>
                      <span className="text-lg font-bold text-primary">
                        ${parseFloat(course.price).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" data-testid={`edit-course-${course.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" data-testid={`delete-course-${course.id}`}>
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Team */}
          <TabsContent value="team" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Team Management</h2>
              <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    onClick={() => setCreateType('team')}
                    className="btn-primary text-white"
                    data-testid="create-team-member"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Team Member
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>

            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {teamMembers?.map((member) => (
                <Card key={member.id} className="hover-scale" data-testid={`team-card-${member.id}`}>
                  <CardContent className="p-6 text-center">
                    <img 
                      src={member.imageUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'}
                      alt={member.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="font-bold mb-1">{member.name}</h3>
                    <p className="text-primary text-sm mb-3">{member.title}</p>
                    <div className="flex justify-center gap-2">
                      <Button size="sm" variant="outline" data-testid={`edit-member-${member.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" data-testid={`delete-member-${member.id}`}>
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Messages */}
          <TabsContent value="messages" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Service Interest</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contactMessages?.map((message) => (
                        <TableRow key={message.id} data-testid={`contact-message-${message.id}`}>
                          <TableCell>{message.firstName} {message.lastName}</TableCell>
                          <TableCell>{message.email}</TableCell>
                          <TableCell>{message.serviceInterest}</TableCell>
                          <TableCell>
                            {message.createdAt ? new Date(message.createdAt).toLocaleDateString() : '-'}
                          </TableCell>
                          <TableCell>
                            <Badge variant={message.isRead ? "default" : "destructive"}>
                              {message.isRead ? "Read" : "Unread"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline" data-testid={`view-message-${message.id}`}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Service Inquiries</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Budget</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {serviceInquiries?.map((inquiry) => (
                        <TableRow key={inquiry.id} data-testid={`service-inquiry-${inquiry.id}`}>
                          <TableCell>{inquiry.firstName} {inquiry.lastName}</TableCell>
                          <TableCell>{inquiry.email}</TableCell>
                          <TableCell>{inquiry.company || '-'}</TableCell>
                          <TableCell>{inquiry.budget || '-'}</TableCell>
                          <TableCell>
                            <Badge variant={
                              inquiry.status === 'pending' ? 'destructive' :
                              inquiry.status === 'contacted' ? 'default' :
                              inquiry.status === 'quoted' ? 'secondary' : 'outline'
                            }>
                              {inquiry.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline" data-testid={`view-inquiry-${inquiry.id}`}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Create/Edit Dialog */}
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogContent className="sm:max-w-[600px]" data-testid="create-dialog">
            <DialogHeader>
              <DialogTitle>
                Add New {createType === 'service' ? 'Service' : createType === 'course' ? 'Course' : 'Team Member'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              {createType === 'service' && (
                <>
                  <div>
                    <Label htmlFor="title">Service Title</Label>
                    <Input id="title" name="title" required />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" required />
                  </div>
                  <div>
                    <Label htmlFor="features">Features (one per line)</Label>
                    <Textarea id="features" name="features" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price</Label>
                      <Input id="price" name="price" type="number" required />
                    </div>
                    <div>
                      <Label htmlFor="icon">Icon (FontAwesome class)</Label>
                      <Input id="icon" name="icon" placeholder="fas fa-cloud" required />
                    </div>
                  </div>
                </>
              )}

              {createType === 'course' && (
                <>
                  <div>
                    <Label htmlFor="title">Course Title</Label>
                    <Input id="title" name="title" required />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" required />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="price">Price</Label>
                      <Input id="price" name="price" type="number" required />
                    </div>
                    <div>
                      <Label htmlFor="level">Level</Label>
                      <Select name="level">
                        <SelectTrigger>
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">Intermediate</SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="duration">Duration</Label>
                      <Input id="duration" name="duration" placeholder="12 weeks" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="imageUrl">Image URL</Label>
                    <Input id="imageUrl" name="imageUrl" type="url" />
                  </div>
                </>
              )}

              {createType === 'team' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" required />
                    </div>
                    <div>
                      <Label htmlFor="title">Title</Label>
                      <Input id="title" name="title" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" required />
                  </div>
                  <div>
                    <Label htmlFor="imageUrl">Image URL</Label>
                    <Input id="imageUrl" name="imageUrl" type="url" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                      <Input id="linkedinUrl" name="linkedinUrl" type="url" />
                    </div>
                    <div>
                      <Label htmlFor="twitterUrl">Twitter URL</Label>
                      <Input id="twitterUrl" name="twitterUrl" type="url" />
                    </div>
                    <div>
                      <Label htmlFor="githubUrl">GitHub URL</Label>
                      <Input id="githubUrl" name="githubUrl" type="url" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="order">Display Order</Label>
                    <Input id="order" name="order" type="number" defaultValue="0" />
                  </div>
                </>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCreateDialogOpen(false)}
                  className="flex-1"
                  data-testid="cancel-create"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="btn-primary text-white flex-1"
                  disabled={createServiceMutation.isPending || createCourseMutation.isPending || createTeamMemberMutation.isPending}
                  data-testid="submit-create"
                >
                  Create
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
