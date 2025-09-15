
import Header from "@/components/Header";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Award, Target, Users } from "lucide-react";
import { useLocation } from "wouter";

export default function About() {
  const [, navigate] = useLocation();

  const team = [
    {
      name: "John Geeman",
      role: "CEO & Founder",
      description: "Visionary leader with 15+ years of consulting experience."
    },
    {
      name: "Sarah Johnson",
      role: "Head of Operations",
      description: "Expert in business operations and process optimization."
    },
    {
      name: "Michael Chen",
      role: "Technology Director",
      description: "Leading our IT and AI solutions with cutting-edge expertise."
    },
    {
      name: "Emily Davis",
      role: "Education Manager",
      description: "Passionate about developing impactful learning experiences."
    }
  ];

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
              About <span className="text-accent">Geeman Consulting</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl">
              We are a forward-thinking consulting firm dedicated to empowering businesses 
              and individuals with innovative solutions that drive growth, efficiency, and long-term success.
            </p>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Our Journey */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Our Journey
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-accent text-accent-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                        1
                      </div>
                      <h3 className="text-xl font-semibold">Foundation (2019)</h3>
                    </div>
                    <p className="text-muted-foreground">
                      Geeman Consulting was founded with a vision to bridge the gap between 
                      traditional business practices and modern technological solutions.
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-accent text-accent-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                        2
                      </div>
                      <h3 className="text-xl font-semibold">Growth & Expansion (2020-2022)</h3>
                    </div>
                    <p className="text-muted-foreground">
                      Expanded our service offerings across multiple industries and built a 
                      team of expert consultants and professionals.
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-accent text-accent-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                        3
                      </div>
                      <h3 className="text-xl font-semibold">Innovation Focus (2023-Present)</h3>
                    </div>
                    <p className="text-muted-foreground">
                      Embraced AI and cutting-edge technologies to deliver even more 
                      impactful solutions for our clients worldwide.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Our Leadership Team
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-accent font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Our Achievements
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Industry Recognition</h3>
                <p className="text-muted-foreground">
                  Awarded "Best Consulting Firm" by Business Excellence Awards 2023.
                </p>
              </div>
              <div className="text-center">
                <Target className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Client Success</h3>
                <p className="text-muted-foreground">
                  98% client satisfaction rate with over 250 successful projects delivered.
                </p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Team Growth</h3>
                <p className="text-muted-foreground">
                  Grown from 5 to 50+ team members across different specializations.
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
