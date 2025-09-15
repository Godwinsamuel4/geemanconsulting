import CourseCard from "./CourseCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

//todo: remove mock functionality - this is sample course data for design prototype
const featuredCourses = [
  {
    id: 1,
    title: "Digital Marketing Fundamentals",
    description: "Master SEO, social media, and analytics to grow your business online.",
    duration: "8 weeks",
    level: "Beginner" as const,
    enrolled: 245,
    rating: 4.8,
    price: "$299",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
  },
  {
    id: 2,
    title: "Data Science & Analytics",
    description: "Learn data analysis, visualization, and machine learning techniques.",
    duration: "12 weeks",
    level: "Intermediate" as const,
    enrolled: 156,
    rating: 4.9,
    price: "$499",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop"
  },
  {
    id: 3,
    title: "Business Strategy & Leadership",
    description: "Develop strategic thinking and leadership skills for organizational growth.",
    duration: "10 weeks",
    level: "Advanced" as const,
    enrolled: 89,
    rating: 4.7,
    price: "$399",
    category: "Business",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop"
  },
  {
    id: 4,
    title: "AI & Machine Learning Basics",
    description: "Introduction to AI and ML concepts with practical business applications.",
    duration: "6 weeks",
    level: "Beginner" as const,
    enrolled: 312,
    rating: 4.6,
    price: "$249",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop"
  },
  {
    id: 5,
    title: "Financial Planning & Investment",
    description: "Personal finance, investment strategies, and wealth building techniques.",
    duration: "8 weeks",
    level: "Intermediate" as const,
    enrolled: 198,
    rating: 4.8,
    price: "$349",
    category: "Finance",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop"
  },
  {
    id: 6,
    title: "Project Management Professional",
    description: "Comprehensive PM methodologies, tools, and best practices.",
    duration: "14 weeks",
    level: "Intermediate" as const,
    enrolled: 267,
    rating: 4.9,
    price: "$599",
    category: "Management",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop"
  }
];

export default function CoursesSection() {
  const handleViewAllCourses = () => {
    window.location.href = "/courses";
  };

  const handleEnrollNow = () => {
    window.location.href = "/contact";
  };

  return (
    <section id="courses" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="courses-title"
          >
            Featured <span className="text-accent">Courses</span>
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8"
            data-testid="courses-description"
          >
            Enhance your skills with our comprehensive courses designed by industry experts. 
            From beginner to advanced levels, we have something for everyone.
          </p>
          
          {/* CTA for Course Platform */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-2">Ready to Start Learning?</h3>
            <p className="text-muted-foreground mb-4">
              Join thousands of students who have already transformed their careers with our courses.
            </p>
            <Button 
              onClick={handleEnrollNow}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              data-testid="button-enroll-now"
            >
              Enroll Now
            </Button>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredCourses.map((course, index) => (
            <CourseCard
              key={index}
              id={course.id}
              title={course.title}
              description={course.description}
              duration={course.duration}
              level={course.level}
              enrolled={course.enrolled}
              rating={course.rating}
              price={course.price}
              category={course.category}
              image={course.image}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            variant="outline"
            onClick={handleViewAllCourses}
            className="font-semibold px-8 py-4 group"
            data-testid="button-view-all-courses"
          >
            View All Courses
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}