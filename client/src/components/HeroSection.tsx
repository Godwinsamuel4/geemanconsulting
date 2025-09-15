import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroBackground from "@assets/generated_images/Business_team_hero_background_6f93d952.png";

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

export default function HeroSection() {
  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50/30 via-amber-50/20 to-background pt-20 dark:from-background dark:via-background dark:to-muted/20"
      data-testid="hero-section"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBackground} 
          alt="Professional business team collaboration" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            data-testid="hero-title"
          >
            Empowering Growth,{" "}
            <span className="text-accent">Driving Excellence</span>
          </h1>

          <p 
            className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto"
            data-testid="hero-description"
          >
            Geeman Consulting Limited delivers innovative, client-focused solutions across 
            Information Technology, Travel & Tourism, Business Strategy, Education, and Artificial Intelligence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={() => scrollToSection('services')}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 text-lg group"
              data-testid="button-explore-services"
            >
              Explore Our Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('courses')}
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 px-8 py-4 text-lg group"
              data-testid="button-view-courses"
            >
              <Play className="mr-2 h-5 w-5" />
              View Courses
            </Button>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center" data-testid="stat-services">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">8+</div>
              <div className="text-white/80 text-sm md:text-base">Service Areas</div>
            </div>
            <div className="text-center" data-testid="stat-experience">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">5+</div>
              <div className="text-white/80 text-sm md:text-base">Years Experience</div>
            </div>
            <div className="text-center" data-testid="stat-clients">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">100+</div>
              <div className="text-white/80 text-sm md:text-base">Happy Clients</div>
            </div>
            <div className="text-center" data-testid="stat-projects">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">250+</div>
              <div className="text-white/80 text-sm md:text-base">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}