
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  features: string[];
  href?: string;
}

export default function ServiceCard({ title, description, image, features, href }: ServiceCardProps) {
  const [, navigate] = useLocation();
  
  const handleLearnMore = () => {
    if (href) {
      navigate(href);
    } else {
      console.log(`Learn more about ${title}`);
    }
  };

  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-300 h-full hover:scale-105 transform">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <CardContent className="p-4 flex flex-col h-[calc(100%-10rem)]">
        <h3 
          className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors"
          data-testid={`service-title-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {title}
        </h3>
        
        <p 
          className="text-sm text-muted-foreground mb-3 flex-grow line-clamp-2"
          data-testid={`service-description-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {description.split('.')[0]}.
        </p>

        <div className="mb-3">
          <ul className="space-y-1">
            {features.slice(0, 2).map((feature, index) => (
              <li 
                key={index} 
                className="text-xs text-muted-foreground flex items-center"
                data-testid={`service-feature-${index}`}
              >
                <span className="w-1 h-1 bg-accent rounded-full mr-2 flex-shrink-0"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <Button 
          variant="outline" 
          onClick={handleLearnMore}
          className="w-full group/btn text-sm py-2"
          data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Learn More
          <ArrowRight className="ml-2 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}
