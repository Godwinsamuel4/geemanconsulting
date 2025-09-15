
import Header from "@/components/Header";
import CoursesSection from "@/components/CoursesSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Clock, Users } from "lucide-react";
import { useLocation } from "wouter";

export default function Courses() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Theme Toggle - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Professional <span className="text-accent">Courses</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl">
              Enhance your skills with our comprehensive courses designed by industry experts. 
              From beginner to advanced levels, we have something for everyone.
            </p>
          </div>
        </section>

        {/* Course Stats */}
        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex items-center justify-center gap-4">
                <BookOpen className="h-8 w-8 text-accent" />
                <div>
                  <div className="text-2xl font-bold text-foreground">50+</div>
                  <div className="text-muted-foreground">Courses Available</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Users className="h-8 w-8 text-accent" />
                <div>
                  <div className="text-2xl font-bold text-foreground">1000+</div>
                  <div className="text-muted-foreground">Students Enrolled</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Clock className="h-8 w-8 text-accent" />
                <div>
                  <div className="text-2xl font-bold text-foreground">95%</div>
                  <div className="text-muted-foreground">Completion Rate</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <CoursesSection />

        {/* Learning Benefits */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Why Learn With Us?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3">Expert Instructors</h3>
                <p className="text-muted-foreground text-sm">
                  Learn from industry professionals with years of experience.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3">Flexible Learning</h3>
                <p className="text-muted-foreground text-sm">
                  Study at your own pace with lifetime access to materials.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3">Practical Projects</h3>
                <p className="text-muted-foreground text-sm">
                  Build real-world projects to showcase your skills.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3">Certification</h3>
                <p className="text-muted-foreground text-sm">
                  Earn certificates recognized by leading companies.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
