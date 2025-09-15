import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart, Users, Award, Globe } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Integrity",
    description: "We uphold the highest ethical standards in all our dealings."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for quality, precision, and professionalism in every service."
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We embrace creativity and forward-thinking solutions."
  },
  {
    icon: Users,
    title: "Client-Centricity",
    description: "We place our clients at the heart of everything we do."
  },
  {
    icon: Globe,
    title: "Collaboration",
    description: "We believe in the power of teamwork and partnerships."
  }
];

export default function AboutSection() {
  const handleLearnMore = () => {
    console.log("Navigate to full about page");
  };

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="about-title"
          >
            About <span className="text-accent">Geeman Consulting</span>
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
            data-testid="about-description"
          >
            We are a forward-thinking consulting firm dedicated to empowering businesses 
            and individuals with innovative solutions that drive growth, efficiency, and long-term success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Vision & Mission */}
          <div className="space-y-8">
            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="h-6 w-6 text-accent" />
                  <h3 className="text-xl font-semibold text-foreground">Our Vision</h3>
                </div>
                <p className="text-muted-foreground" data-testid="vision-text">
                  To be the premier consulting firm that empowers businesses and individuals 
                  to achieve sustainable growth and innovation through client-centric solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="h-6 w-6 text-accent" />
                  <h3 className="text-xl font-semibold text-foreground">Our Mission</h3>
                </div>
                <p className="text-muted-foreground" data-testid="mission-text">
                  To deliver tailored solutions that enhance operational efficiency and drive 
                  long-term success for our clients, prioritizing their unique needs and goals.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Company Overview */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Who We Are</h3>
            <div className="space-y-4 text-muted-foreground">
              <p data-testid="company-overview-1">
                Geeman Consulting Limited is a multifaceted company offering comprehensive 
                solutions across Information Technology, Travel & Tourism, Business Consulting, 
                Support Services, Education, Artificial Intelligence, Clothing & Apparel, and Data Visualization.
              </p>
              <p data-testid="company-overview-2">
                With a focus on client-centric strategies, we combine deep industry expertise 
                with tailored approaches that address the unique needs of each client. Our team 
                of professionals is dedicated to fostering innovation, growth, and lasting impact.
              </p>
              <p data-testid="company-overview-3">
                We believe that every business and individual has the potential to grow beyond 
                current limitations, and we're here to help unlock that potential through innovative, 
                practical, and sustainable solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-8">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover-elevate">
                <CardContent className="p-6">
                  <value.icon className="h-8 w-8 text-accent mx-auto mb-4" />
                  <h4 
                    className="font-semibold text-foreground mb-2"
                    data-testid={`value-title-${value.title.toLowerCase()}`}
                  >
                    {value.title}
                  </h4>
                  <p 
                    className="text-sm text-muted-foreground"
                    data-testid={`value-description-${value.title.toLowerCase()}`}
                  >
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            onClick={handleLearnMore}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4"
            data-testid="button-learn-more-about-us"
          >
            Learn More About Us
          </Button>
        </div>
      </div>
    </section>
  );
}