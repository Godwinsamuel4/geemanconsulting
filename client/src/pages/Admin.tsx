
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  ArrowLeft, 
  Users, 
  BookOpen, 
  Settings, 
  BarChart3, 
  Mail,
  FileText,
  Shield,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  X,
  UserPlus,
  BookPlus
} from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  joinedDate: string;
  lastActive: string;
}

interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  students: number;
  status: string;
  price: number;
  duration: string;
}

interface Inquiry {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  status: string;
  publishedAt: string;
}

export default function Admin() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [users, setUsers] = useState<User[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [dialogType, setDialogType] = useState<'user' | 'course' | 'inquiry' | 'blog'>('user');

  // Initialize mock data
  useEffect(() => {
    if (isAuthenticated) {
      // Mock users data
      setUsers([
        {
          id: 1,
          name: "John Smith",
          email: "john@example.com",
          role: "Student",
          status: "Active",
          joinedDate: "2024-01-15",
          lastActive: "2 hours ago"
        },
        {
          id: 2,
          name: "Sarah Johnson",
          email: "sarah@example.com",
          role: "Instructor",
          status: "Active",
          joinedDate: "2023-12-08",
          lastActive: "1 day ago"
        },
        {
          id: 3,
          name: "Mike Chen",
          email: "mike@example.com",
          role: "Student",
          status: "Inactive",
          joinedDate: "2024-02-20",
          lastActive: "1 week ago"
        }
      ]);

      // Mock courses data
      setCourses([
        {
          id: 1,
          title: "React Development Bootcamp",
          description: "Comprehensive React.js course for beginners to advanced",
          instructor: "Sarah Johnson",
          students: 245,
          status: "Active",
          price: 299,
          duration: "12 weeks"
        },
        {
          id: 2,
          title: "Business Analytics",
          description: "Learn data analysis and business intelligence",
          instructor: "Dr. Williams",
          students: 189,
          status: "Active",
          price: 399,
          duration: "8 weeks"
        },
        {
          id: 3,
          title: "Digital Marketing Mastery",
          description: "Complete guide to digital marketing strategies",
          instructor: "Emily Davis",
          students: 156,
          status: "Draft",
          price: 199,
          duration: "6 weeks"
        }
      ]);

      // Mock inquiries data
      setInquiries([
        {
          id: 1,
          name: "Alex Wilson",
          email: "alex@example.com",
          subject: "Course Pricing Inquiry",
          message: "I'm interested in the React bootcamp. Do you offer any discounts for students?",
          status: "Pending",
          createdAt: "2024-01-22"
        },
        {
          id: 2,
          name: "Lisa Brown",
          email: "lisa@example.com",
          subject: "Technical Support",
          message: "I'm having trouble accessing my course materials. Can you help?",
          status: "Resolved",
          createdAt: "2024-01-21"
        },
        {
          id: 3,
          name: "David Lee",
          email: "david@example.com",
          subject: "Partnership Opportunity",
          message: "We'd like to discuss potential corporate training partnerships.",
          status: "Pending",
          createdAt: "2024-01-20"
        }
      ]);

      // Mock blog posts data
      setBlogPosts([
        {
          id: 1,
          title: "The Future of Digital Marketing in 2024",
          excerpt: "Explore the latest trends and technologies shaping the digital marketing landscape this year.",
          content: "Digital marketing continues to evolve at a rapid pace...",
          author: "Sarah Johnson",
          category: "Marketing",
          tags: ["Digital Marketing", "Trends", "Technology"],
          status: "Published",
          publishedAt: "2024-01-15"
        },
        {
          id: 2,
          title: "Building Effective Data Visualization Dashboards",
          excerpt: "Learn best practices for creating dashboards that tell compelling data stories.",
          content: "Data visualization is more than just pretty charts...",
          author: "Dr. Michael Chen",
          category: "Data Science",
          tags: ["Data Visualization", "Analytics"],
          status: "Published",
          publishedAt: "2024-01-12"
        },
        {
          id: 3,
          title: "Leadership Strategies for Remote Teams",
          excerpt: "Essential techniques for managing and motivating distributed teams effectively.",
          content: "Remote work has fundamentally changed how we lead teams...",
          author: "Emily Davis",
          category: "Leadership",
          tags: ["Leadership", "Remote Work"],
          status: "Draft",
          publishedAt: ""
        }
      ]);
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === "admin" && loginData.password === "password") {
      setIsAuthenticated(true);
      toast({
        title: "Login successful",
        description: "Welcome to the admin dashboard!"
      });
    } else {
      toast({
        title: "Login failed",
        description: "Invalid credentials. Use username: admin, password: password",
        variant: "destructive"
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddUser = (userData: Partial<User>) => {
    const newUser: User = {
      id: users.length + 1,
      name: userData.name || "",
      email: userData.email || "",
      role: userData.role || "Student",
      status: "Active",
      joinedDate: new Date().toISOString().split('T')[0],
      lastActive: "Just now"
    };
    setUsers([...users, newUser]);
    toast({
      title: "User added",
      description: `${newUser.name} has been added successfully.`
    });
    setIsDialogOpen(false);
  };

  const handleEditUser = (userId: number, userData: Partial<User>) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, ...userData } : user
    ));
    toast({
      title: "User updated",
      description: "User information has been updated successfully."
    });
    setIsDialogOpen(false);
    setEditingItem(null);
  };

  const handleDeleteUser = (userId: number) => {
    setUsers(users.filter(user => user.id !== userId));
    toast({
      title: "User deleted",
      description: "User has been removed successfully."
    });
  };

  const handleAddCourse = (courseData: Partial<Course>) => {
    const newCourse: Course = {
      id: courses.length + 1,
      title: courseData.title || "",
      description: courseData.description || "",
      instructor: courseData.instructor || "",
      students: 0,
      status: "Draft",
      price: courseData.price || 0,
      duration: courseData.duration || ""
    };
    setCourses([...courses, newCourse]);
    toast({
      title: "Course added",
      description: `${newCourse.title} has been created successfully.`
    });
    setIsDialogOpen(false);
  };

  const handleEditCourse = (courseId: number, courseData: Partial<Course>) => {
    setCourses(courses.map(course => 
      course.id === courseId ? { ...course, ...courseData } : course
    ));
    toast({
      title: "Course updated",
      description: "Course information has been updated successfully."
    });
    setIsDialogOpen(false);
    setEditingItem(null);
  };

  const handleDeleteCourse = (courseId: number) => {
    setCourses(courses.filter(course => course.id !== courseId));
    toast({
      title: "Course deleted",
      description: "Course has been removed successfully."
    });
  };

  const handleUpdateInquiryStatus = (inquiryId: number, status: string) => {
    setInquiries(inquiries.map(inquiry => 
      inquiry.id === inquiryId ? { ...inquiry, status } : inquiry
    ));
    toast({
      title: "Inquiry updated",
      description: `Inquiry status changed to ${status}.`
    });
  };

  const dashboardStats = {
    totalUsers: users.length,
    activeStudents: users.filter(u => u.role === "Student" && u.status === "Active").length,
    totalCourses: courses.length,
    pendingInquiries: inquiries.filter(i => i.status === "Pending").length,
    publishedPosts: blogPosts.filter(p => p.status === "Published").length,
    totalRevenue: courses.reduce((acc, course) => acc + (course.students * course.price), 0),
    averageRating: courses.length > 0 ? (courses.reduce((acc, course) => acc + (course.students * 4.8), 0) / courses.reduce((acc, course) => acc + course.students, 0)).toFixed(1) : 0,
    conversionRate: users.length > 0 ? ((users.filter(u => u.role === "Student").length / users.length) * 100).toFixed(1) : 0,
    monthlyGrowth: 12.5,
    totalEnrollments: courses.reduce((acc, course) => acc + course.students, 0)
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>

        <div className="min-h-screen flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Shield className="h-12 w-12 text-accent" />
              </div>
              <CardTitle className="text-2xl">Admin Login</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Enter username"
                    value={loginData.username}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    value={loginData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Login
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                  Demo: username: <code>admin</code>, password: <code>password</code>
                </div>
              </form>
              <div className="mt-6 text-center">
                <Button
                  variant="ghost"
                  onClick={() => navigate("/")}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header />

      <main className="pt-20">
        <section className="py-6 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  onClick={() => navigate("/")}
                  className="text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              </div>
              <Button
                variant="ghost"
                onClick={() => setIsAuthenticated(false)}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                Logout
              </Button>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="blog">Blog</TabsTrigger>
              <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Users className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">{dashboardStats.totalUsers}</p>
                        <p className="text-muted-foreground text-sm">Total Users</p>
                        <p className="text-xs text-green-600">+{dashboardStats.monthlyGrowth}% this month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">{dashboardStats.totalEnrollments}</p>
                        <p className="text-muted-foreground text-sm">Total Enrollments</p>
                        <p className="text-xs text-blue-600">{dashboardStats.activeStudents} active</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <DollarSign className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">${dashboardStats.totalRevenue.toLocaleString()}</p>
                        <p className="text-muted-foreground text-sm">Total Revenue</p>
                        <p className="text-xs text-green-600">{dashboardStats.conversionRate}% conversion</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Star className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">{dashboardStats.averageRating}</p>
                        <p className="text-muted-foreground text-sm">Avg. Rating</p>
                        <p className="text-xs text-yellow-600">Based on {dashboardStats.totalEnrollments} reviews</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <BarChart3 className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">{dashboardStats.totalCourses}</p>
                        <p className="text-muted-foreground text-sm">Active Courses</p>
                        <p className="text-xs text-muted-foreground">{courses.filter(c => c.status === "Active").length} published</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <FileText className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">{dashboardStats.publishedPosts}</p>
                        <p className="text-muted-foreground text-sm">Published Posts</p>
                        <p className="text-xs text-muted-foreground">{blogPosts.filter(p => p.status === "Draft").length} drafts</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Mail className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">{dashboardStats.pendingInquiries}</p>
                        <p className="text-muted-foreground text-sm">Pending Inquiries</p>
                        <p className="text-xs text-orange-600">Needs attention</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Globe className="h-8 w-8 text-accent" />
                      <div>
                        <p className="text-2xl font-bold">8</p>
                        <p className="text-muted-foreground text-sm">Service Areas</p>
                        <p className="text-xs text-muted-foreground">IT, Business, Education</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Website Analytics Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                        <span className="text-sm">New user registration</span>
                        <span className="text-xs text-muted-foreground">2 hours ago</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                        <span className="text-sm">Course enrollment: React Development</span>
                        <span className="text-xs text-muted-foreground">4 hours ago</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                        <span className="text-sm">New blog post published</span>
                        <span className="text-xs text-muted-foreground">1 day ago</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                        <span className="text-sm">Contact inquiry received</span>
                        <span className="text-xs text-muted-foreground">2 days ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Performing Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {courses.sort((a, b) => b.students - a.students).slice(0, 4).map((course) => (
                        <div key={course.id} className="flex items-center justify-between p-3 bg-muted/30 rounded">
                          <div>
                            <p className="font-medium text-sm">{course.title}</p>
                            <p className="text-xs text-muted-foreground">{course.students} students</p>
                          </div>
                          <Badge variant={course.status === "Active" ? "default" : "secondary"}>
                            {course.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    onClick={() => {
                      setDialogType('user');
                      setEditingItem(null);
                      setIsDialogOpen(true);
                    }}
                    className="h-20 flex flex-col gap-2"
                  >
                    <UserPlus className="h-6 w-6" />
                    Add New User
                  </Button>
                  <Button 
                    onClick={() => {
                      setDialogType('course');
                      setEditingItem(null);
                      setIsDialogOpen(true);
                    }}
                    className="h-20 flex flex-col gap-2"
                  >
                    <BookPlus className="h-6 w-6" />
                    Create Course
                  </Button>
                  <Button 
                    onClick={() => navigate("/contact")}
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                  >
                    <Mail className="h-6 w-6" />
                    View Inquiries
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">User Management</h3>
                <Button 
                  onClick={() => {
                    setDialogType('user');
                    setEditingItem(null);
                    setIsDialogOpen(true);
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add User
                </Button>
              </div>
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{user.role}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.status === "Active" ? "default" : "secondary"}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.joinedDate}</TableCell>
                        <TableCell className="space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setDialogType('user');
                              setEditingItem(user);
                              setIsDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            {/* Courses Tab */}
            <TabsContent value="courses" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Course Management</h3>
                <Button 
                  onClick={() => {
                    setDialogType('course');
                    setEditingItem(null);
                    setIsDialogOpen(true);
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Course
                </Button>
              </div>
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.map((course) => (
                      <TableRow key={course.id}>
                        <TableCell className="font-medium">{course.title}</TableCell>
                        <TableCell>{course.instructor}</TableCell>
                        <TableCell>{course.students}</TableCell>
                        <TableCell>${course.price}</TableCell>
                        <TableCell>
                          <Badge variant={course.status === "Active" ? "default" : "secondary"}>
                            {course.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setDialogType('course');
                              setEditingItem(course);
                              setIsDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteCourse(course.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            {/* Blog Tab */}
            <TabsContent value="blog" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Blog Management</h3>
                <Button 
                  onClick={() => {
                    setDialogType('blog');
                    setEditingItem(null);
                    setIsDialogOpen(true);
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Post
                </Button>
              </div>
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Published</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {blogPosts.map((post) => (
                      <TableRow key={post.id}>
                        <TableCell className="font-medium">{post.title}</TableCell>
                        <TableCell>{post.author}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{post.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={post.status === "Published" ? "default" : "secondary"}>
                            {post.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{post.publishedAt || 'Not published'}</TableCell>
                        <TableCell className="space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(`/blog/${post.id}`, '_blank')}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setDialogType('blog');
                              setEditingItem(post);
                              setIsDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setBlogPosts(blogPosts.filter(p => p.id !== post.id));
                              toast({
                                title: "Post deleted",
                                description: "Blog post has been removed successfully."
                              });
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            {/* Inquiries Tab */}
            <TabsContent value="inquiries" className="space-y-4">
              <h3 className="text-lg font-semibold">Contact Inquiries</h3>
              <div className="grid gap-4">
                {inquiries.map((inquiry) => (
                  <Card key={inquiry.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-semibold">{inquiry.subject}</h4>
                          <p className="text-sm text-muted-foreground">
                            From: {inquiry.name} ({inquiry.email}) • {inquiry.createdAt}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant={inquiry.status === "Pending" ? "destructive" : "default"}>
                            {inquiry.status}
                          </Badge>
                          {inquiry.status === "Pending" && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => handleUpdateInquiryStatus(inquiry.id, "Resolved")}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Resolve
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                      <p className="text-sm">{inquiry.message}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>System Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-2">Site Configuration</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="site-title">Site Title</Label>
                        <Input id="site-title" defaultValue="Geeman Consulting" />
                      </div>
                      <div>
                        <Label htmlFor="admin-email">Admin Email</Label>
                        <Input id="admin-email" defaultValue="admin@geeman.com" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Email Settings</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="smtp-server">SMTP Server</Label>
                        <Input id="smtp-server" placeholder="smtp.gmail.com" />
                      </div>
                      <div>
                        <Label htmlFor="smtp-port">SMTP Port</Label>
                        <Input id="smtp-port" placeholder="587" />
                      </div>
                    </div>
                  </div>
                  <Button>Save Settings</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Dialog for Add/Edit Forms */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingItem ? 'Edit' : 'Add'} {dialogType === 'user' ? 'User' : 'Course'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const data = Object.fromEntries(formData);
              
              if (dialogType === 'user') {
                if (editingItem) {
                  handleEditUser(editingItem.id, data);
                } else {
                  handleAddUser(data);
                }
              } else if (dialogType === 'course') {
                const courseData = {
                  ...data,
                  price: Number(data.price)
                };
                if (editingItem) {
                  handleEditCourse(editingItem.id, courseData);
                } else {
                  handleAddCourse(courseData);
                }
              }
            }}>
              <div className="space-y-4">
                {dialogType === 'user' ? (
                  <>
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input 
                        id="name" 
                        name="name" 
                        defaultValue={editingItem?.name || ''} 
                        required 
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        name="email" 
                        type="email" 
                        defaultValue={editingItem?.email || ''} 
                        required 
                      />
                    </div>
                    <div>
                      <Label htmlFor="role">Role</Label>
                      <select 
                        id="role" 
                        name="role" 
                        className="w-full px-3 py-2 border rounded-md"
                        defaultValue={editingItem?.role || 'Student'}
                      >
                        <option value="Student">Student</option>
                        <option value="Instructor">Instructor</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <Label htmlFor="title">Course Title</Label>
                      <Input 
                        id="title" 
                        name="title" 
                        defaultValue={editingItem?.title || ''} 
                        required 
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea 
                        id="description" 
                        name="description" 
                        defaultValue={editingItem?.description || ''} 
                        required 
                      />
                    </div>
                    <div>
                      <Label htmlFor="instructor">Instructor</Label>
                      <Input 
                        id="instructor" 
                        name="instructor" 
                        defaultValue={editingItem?.instructor || ''} 
                        required 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="price">Price ($)</Label>
                        <Input 
                          id="price" 
                          name="price" 
                          type="number" 
                          defaultValue={editingItem?.price || ''} 
                          required 
                        />
                      </div>
                      <div>
                        <Label htmlFor="duration">Duration</Label>
                        <Input 
                          id="duration" 
                          name="duration" 
                          defaultValue={editingItem?.duration || ''} 
                          placeholder="e.g., 8 weeks"
                          required 
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="flex gap-2 mt-6">
                <Button type="submit" className="flex-1">
                  {editingItem ? 'Update' : 'Create'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </main>

      <Footer />
    </div>
  );
}
