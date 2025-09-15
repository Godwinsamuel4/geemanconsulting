import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  Star, 
  Play, 
  CheckCircle, 
  Download,
  Trophy,
  BookOpen,
  Video,
  FileText
} from "lucide-react";
import { useLocation } from "wouter";

// Sample course data - in real app this would come from API based on course ID
const courseData = {
  title: "Digital Marketing Fundamentals",
  subtitle: "Master the essentials of digital marketing to grow your business online",
  description: "Learn the fundamentals of digital marketing including SEO, social media marketing, content strategy, and analytics. This comprehensive course will equip you with the skills needed to develop and execute successful digital marketing campaigns.",
  instructor: "Sarah Johnson",
  instructorTitle: "Digital Marketing Expert",
  instructorBio: "Sarah has over 10 years of experience in digital marketing, having worked with Fortune 500 companies and startups alike.",
  level: "Beginner",
  duration: "8 weeks",
  totalHours: "24 hours",
  enrolled: 245,
  rating: 4.8,
  reviews: 156,
  price: "$299",
  originalPrice: "$399",
  category: "Marketing",
  skills: ["SEO Optimization", "Social Media Marketing", "Content Strategy", "Google Analytics", "Email Marketing", "PPC Advertising"],
  requirements: ["Basic computer skills", "Internet access", "Willingness to learn"],
  whatYouLearn: [
    "Develop comprehensive digital marketing strategies",
    "Master SEO techniques to improve search rankings",
    "Create engaging social media campaigns",
    "Use analytics tools to measure campaign performance",
    "Build effective email marketing campaigns",
    "Understand and implement content marketing",
    "Manage PPC advertising campaigns",
    "Optimize conversion rates and ROI"
  ]
};

const curriculum = [
  {
    module: "Module 1: Introduction to Digital Marketing",
    lessons: [
      { 
        title: "What is Digital Marketing?", 
        duration: "15 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Learn the fundamentals of digital marketing"
      },
      { 
        title: "Digital Marketing Landscape", 
        duration: "20 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Explore the current digital marketing ecosystem"
      },
      { 
        title: "Setting SMART Goals", 
        duration: "25 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Learn to set effective marketing goals"
      },
      { title: "Module 1 Assessment", duration: "10 min", type: "quiz" }
    ]
  },
  {
    module: "Module 2: Search Engine Optimization (SEO)",
    lessons: [
      { 
        title: "SEO Fundamentals", 
        duration: "30 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Master SEO basics and principles"
      },
      { 
        title: "Keyword Research", 
        duration: "35 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Learn effective keyword research techniques"
      },
      { 
        title: "On-Page Optimization", 
        duration: "40 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Optimize your web pages for search engines"
      },
      { title: "SEO Tools Workshop", duration: "45 min", type: "practical" },
      { title: "Module 2 Project", duration: "60 min", type: "project" }
    ]
  },
  {
    module: "Module 3: Social Media Marketing",
    lessons: [
      { 
        title: "Platform Overview", 
        duration: "25 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Overview of major social media platforms"
      },
      { 
        title: "Content Creation Strategies", 
        duration: "35 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Create engaging social media content"
      },
      { 
        title: "Community Management", 
        duration: "30 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Build and manage online communities"
      },
      { 
        title: "Social Media Analytics", 
        duration: "25 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Measure social media performance"
      },
      { title: "Campaign Creation Exercise", duration: "50 min", type: "practical" }
    ]
  },
  {
    module: "Module 4: Content Marketing",
    lessons: [
      { 
        title: "Content Strategy Development", 
        duration: "30 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Develop comprehensive content strategies"
      },
      { 
        title: "Blogging Best Practices", 
        duration: "25 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Master the art of effective blogging"
      },
      { 
        title: "Video Content Creation", 
        duration: "35 min", 
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        description: "Create compelling video content"
      },
      { title: "Content Calendar Planning", duration: "40 min", type: "practical" }
    ]
  }
];

const reviews = [
  {
    name: "John Smith",
    rating: 5,
    date: "2 weeks ago",
    text: "Excellent course! Sarah's teaching style is clear and practical. I was able to implement the strategies immediately and saw results within a month."
  },
  {
    name: "Emily Chen",
    rating: 5,
    date: "1 month ago",
    text: "This course exceeded my expectations. The content is comprehensive and up-to-date with current trends. Highly recommended!"
  },
  {
    name: "Michael Rodriguez",
    rating: 4,
    date: "3 weeks ago",
    text: "Great introduction to digital marketing. Perfect for beginners who want to understand the fundamentals before diving deeper."
  }
];

export default function CourseDetail() {
  const [, navigate] = useLocation();
  const [isEnrolled, setIsEnrolled] = useState(false);

  const handleEnroll = () => {
    navigate("/courses/1/enroll");
  };

  const handleContactInstructor = () => {
    navigate("/contact");
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />;
      case "quiz": return <FileText className="h-4 w-4" />;
      case "project": return <Trophy className="h-4 w-4" />;
      case "practical": return <BookOpen className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate("/courses")}
              data-testid="button-back-to-courses"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Courses
            </Button>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Badge data-testid="course-category">{courseData.category}</Badge>
                <Badge variant="outline" data-testid="course-level">{courseData.level}</Badge>
              </div>
              
              <h1 
                className="text-4xl md:text-5xl font-bold text-foreground mb-4"
                data-testid="course-title"
              >
                {courseData.title}
              </h1>
              
              <p 
                className="text-xl text-muted-foreground mb-6"
                data-testid="course-subtitle"
              >
                {courseData.subtitle}
              </p>

              <div className="flex items-center gap-6 mb-6 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium" data-testid="course-rating">{courseData.rating}</span>
                  <span className="text-muted-foreground">({courseData.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span data-testid="course-enrolled">{courseData.enrolled} enrolled</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span data-testid="course-duration">{courseData.duration}</span>
                </div>
              </div>

              <p 
                className="text-muted-foreground leading-relaxed"
                data-testid="course-description"
              >
                {courseData.description}
              </p>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span 
                        className="text-3xl font-bold text-foreground"
                        data-testid="course-price"
                      >
                        {courseData.price}
                      </span>
                      <span 
                        className="text-lg text-muted-foreground line-through"
                        data-testid="course-original-price"
                      >
                        {courseData.originalPrice}
                      </span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                      25% Off Limited Time
                    </Badge>
                  </div>

                  {!isEnrolled ? (
                    <Button 
                      onClick={handleEnroll}
                      className="w-full mb-4 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                      data-testid="button-enroll"
                    >
                      Enroll Now
                    </Button>
                  ) : (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="font-medium text-green-600 dark:text-green-400">Enrolled</span>
                      </div>
                      <Button 
                        className="w-full bg-primary hover:bg-primary/90"
                        data-testid="button-continue"
                      >
                        <Play className="mr-2 h-4 w-4" />
                        Continue Learning
                      </Button>
                    </div>
                  )}

                  <Button 
                    variant="outline" 
                    onClick={handleContactInstructor}
                    className="w-full mb-6"
                    data-testid="button-contact-instructor"
                  >
                    Contact Instructor
                  </Button>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span data-testid="enrollment-duration">{courseData.totalHours}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Level:</span>
                      <span data-testid="enrollment-level">{courseData.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Certificate:</span>
                      <span data-testid="enrollment-certificate">Yes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Lifetime Access:</span>
                      <span data-testid="enrollment-access">Yes</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="instructor">Instructor</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>What You'll Learn</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {courseData.whatYouLearn.map((item, index) => (
                        <li 
                          key={index}
                          className="flex items-start gap-2"
                          data-testid={`learning-outcome-${index}`}
                        >
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Requirements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {courseData.requirements.map((requirement, index) => (
                        <li 
                          key={index}
                          className="flex items-start gap-2"
                          data-testid={`requirement-${index}`}
                        >
                          <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                          <span>{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Skills You'll Gain</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {courseData.skills.map((skill, index) => (
                      <Badge 
                        key={index}
                        variant="outline"
                        data-testid={`skill-${index}`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="curriculum">
              <Card>
                <CardHeader>
                  <CardTitle>Course Curriculum</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {curriculum.map((module, moduleIndex) => (
                      <div key={moduleIndex} className="border rounded-lg p-4">
                        <h3 
                          className="font-semibold text-lg mb-4"
                          data-testid={`module-${moduleIndex}-title`}
                        >
                          {module.module}
                        </h3>
                        <div className="space-y-2">
                          {module.lessons.map((lesson, lessonIndex) => (
                            <div 
                              key={lessonIndex}
                              className="flex items-center justify-between p-3 hover:bg-muted/50 rounded border"
                              data-testid={`lesson-${moduleIndex}-${lessonIndex}`}
                            >
                              <div className="flex items-center gap-3 flex-1">
                                {getTypeIcon(lesson.type)}
                                <div className="flex-1">
                                  <div className="font-medium">{lesson.title}</div>
                                  {lesson.description && (
                                    <div className="text-sm text-muted-foreground">{lesson.description}</div>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  {lesson.duration}
                                </div>
                                {lesson.type === "video" && lesson.videoUrl && isEnrolled && (
                                  <Button
                                    size="sm"
                                    onClick={() => window.open(lesson.videoUrl, '_blank')}
                                    className="ml-2"
                                  >
                                    <Play className="h-3 w-3 mr-1" />
                                    Watch
                                  </Button>
                                )}
                                {lesson.type === "video" && !isEnrolled && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    disabled
                                  >
                                    <Play className="h-3 w-3 mr-1" />
                                    Enroll to Watch
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="instructor">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                      <Users className="h-12 w-12 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 
                        className="text-2xl font-semibold mb-2"
                        data-testid="instructor-name"
                      >
                        {courseData.instructor}
                      </h3>
                      <p 
                        className="text-accent font-medium mb-4"
                        data-testid="instructor-title"
                      >
                        {courseData.instructorTitle}
                      </p>
                      <p 
                        className="text-muted-foreground"
                        data-testid="instructor-bio"
                      >
                        {courseData.instructorBio}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="space-y-6">
                {reviews.map((review, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p 
                            className="font-semibold"
                            data-testid={`review-${index}-name`}
                          >
                            {review.name}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <span 
                          className="text-sm text-muted-foreground"
                          data-testid={`review-${index}-date`}
                        >
                          {review.date}
                        </span>
                      </div>
                      <p 
                        className="text-muted-foreground"
                        data-testid={`review-${index}-text`}
                      >
                        {review.text}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}