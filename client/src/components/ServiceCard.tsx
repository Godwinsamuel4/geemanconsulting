import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  features: string[];
  href?: string;
}

export default function ServiceCard({ title, description, image, features, href }: ServiceCardProps) {
  const handleLearnMore = () => {
    if (href) {
      console.log(`Navigate to ${href}`);
    } else {
      console.log(`Learn more about ${title}`);
    }
  };

  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-300 h-full">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <CardContent className="p-6 flex flex-col h-[calc(100%-12rem)]">
        <h3 
          className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors"
          data-testid={`service-title-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {title}
        </h3>
        
        <p 
          className="text-muted-foreground mb-4 flex-grow"
          data-testid={`service-description-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {description}
        </p>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-foreground mb-2">Key Features:</h4>
          <ul className="space-y-1">
            {features.slice(0, 3).map((feature, index) => (
              <li 
                key={index} 
                className="text-sm text-muted-foreground flex items-center"
                data-testid={`service-feature-${index}`}
              >
                <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2 flex-shrink-0"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <Button 
          variant="outline" 
          onClick={handleLearnMore}
          className="w-full group/btn"
          data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Learn More
          <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}