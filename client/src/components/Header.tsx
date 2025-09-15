import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useLocation } from "wouter";
import geemanLogoLight from "@assets/Geeman-logo light_1757955110284.png";
import geemanLogoDark from "@assets/Geeman logo dark_1757955110283.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (path: string, sectionId?: string) => {
    setIsMobileMenuOpen(false);
    
    if (location === "/" && sectionId) {
      // If we're on home page and clicking section link, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to page
      navigate(path);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm border-b' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button onClick={() => handleNavigation('/', 'home')} className="focus:outline-none">
              <img 
                src={geemanLogoLight} 
                alt="Geeman Consulting" 
                className="h-14 w-auto dark:hidden cursor-pointer"
                data-testid="logo-light"
              />
              <img 
                src={geemanLogoDark} 
                alt="Geeman Consulting" 
                className="h-14 w-auto hidden dark:block cursor-pointer"
                data-testid="logo-dark"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavigation('/', 'home')}
              className="text-foreground hover:text-accent transition-colors font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigation('/services', 'services')}
              className="text-foreground hover:text-accent transition-colors font-medium"
              data-testid="nav-services"
            >
              Services
            </button>
            <button 
              onClick={() => handleNavigation('/courses', 'courses')}
              className="text-foreground hover:text-accent transition-colors font-medium"
              data-testid="nav-courses"
            >
              Courses
            </button>
            <button 
              onClick={() => handleNavigation('/about', 'about')}
              className="text-foreground hover:text-accent transition-colors font-medium"
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => handleNavigation('/contact', 'contact')}
              className="text-foreground hover:text-accent transition-colors font-medium"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              onClick={() => handleNavigation('/contact', 'contact')}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => handleNavigation('/', 'home')}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => handleNavigation('/services', 'services')}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-services"
              >
                Services
              </button>
              <button
                onClick={() => handleNavigation('/courses', 'courses')}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-courses"
              >
                Courses
              </button>
              <button
                onClick={() => handleNavigation('/about', 'about')}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button
                onClick={() => handleNavigation('/contact', 'contact')}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <div className="px-3 py-2">
                <Button 
                  onClick={() => handleNavigation('/contact', 'contact')}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  data-testid="mobile-button-get-started"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}