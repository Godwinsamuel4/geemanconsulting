
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image?: string;
}

export default function TestimonialsSection() {
  const testimonials: Testimonial[] = [
    {
      name: "Sarah Johnson",
      position: "CEO",
      company: "TechStart Solutions",
      content: "Geeman Consulting transformed our IT infrastructure completely. Their expertise in cloud computing and cybersecurity helped us scale our operations efficiently while maintaining top-notch security.",
      rating: 5
    },
    {
      name: "Michael Chen",
      position: "Marketing Director",
      company: "GlobalReach Inc",
      content: "The digital marketing course I took was exceptional. The practical approach and real-world case studies helped me implement strategies that increased our online presence by 200%.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      position: "Operations Manager",
      company: "Bright Future Enterprises",
      content: "Their business consulting services were invaluable. The strategic planning and process optimization recommendations resulted in 35% improvement in our operational efficiency.",
      rating: 5
    },
    {
      name: "David Thompson",
      position: "Travel Agency Owner",
      company: "Adventure Seekers",
      content: "The travel management system they developed for us streamlined our booking process and improved customer satisfaction significantly. Excellent work!",
      rating: 4
    }
  ];

  const handleViewAllTestimonials = () => {
    console.log("Navigate to all testimonials page");
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="testimonials-title"
          >
            What Our <span className="text-accent">Clients Say</span>
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
            data-testid="testimonials-description"
          >
            Don't just take our word for it. Here's what our satisfied clients and course participants 
            have to say about their experience working with Geeman Consulting.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 shadow-sm border border-border hover:shadow-lg transition-all duration-300"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Quote className="h-8 w-8 text-accent/30" />
                </div>
                <div className="flex-1">
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center mb-2">
                    {renderStars(testimonial.rating)}
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.position} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            variant="outline"
            onClick={handleViewAllTestimonials}
            className="font-semibold px-8 py-4"
            data-testid="button-view-all-testimonials"
          >
            View All Testimonials
          </Button>
        </div>
      </div>
    </section>
  );
}
