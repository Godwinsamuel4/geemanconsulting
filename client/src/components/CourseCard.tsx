import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, BookOpen } from "lucide-react";
import { useLocation } from "wouter";

interface CourseCardProps {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  enrolled: number;
  rating: number;
  price: string;
  category: string;
  image?: string;
}

export default function CourseCard({ 
  id,
  title, 
  description, 
  duration, 
  level, 
  enrolled, 
  rating, 
  price, 
  category,
  image 
}: CourseCardProps) {
  const [, navigate] = useLocation();

  const handleEnroll = () => {
    navigate(`/courses/${id}/enroll`);
  };

  const handleViewDetails = () => {
    navigate(`/courses/${id}`);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Intermediate": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Advanced": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-300 h-full">
      {/* Course Image/Icon */}
      <div className="relative overflow-hidden">
        {image ? (
          <img 
            src={image} 
            alt={title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-48 bg-gradient-to-br from-primary/10 to-accent/10">
            <BookOpen className="h-16 w-16 text-accent" />
          </div>
        )}
        <Badge 
          className={`absolute top-3 right-3 ${getLevelColor(level)} backdrop-blur-sm`}
          data-testid={`course-level-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {level}
        </Badge>
      </div>
      
      <CardContent className="p-6 flex flex-col h-[calc(100%-12rem)]">
        {/* Category */}
        <Badge 
          variant="outline" 
          className="w-fit mb-3"
          data-testid={`course-category-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {category}
        </Badge>

        {/* Title */}
        <h3 
          className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2"
          data-testid={`course-title-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {title}
        </h3>
        
        {/* Description */}
        <p 
          className="text-muted-foreground mb-4 flex-grow line-clamp-2 text-sm"
          data-testid={`course-description-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {description.length > 80 ? `${description.substring(0, 80)}...` : description}
        </p>

        {/* Course Stats */}
        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1" data-testid={`course-duration-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            <Clock className="h-4 w-4" />
            {duration}
          </div>
          <div className="flex items-center gap-1" data-testid={`course-enrolled-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            <Users className="h-4 w-4" />
            {enrolled} enrolled
          </div>
          <div className="flex items-center gap-1" data-testid={`course-rating-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            {rating}
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between mt-auto">
          <div 
            className="text-2xl font-bold text-accent"
            data-testid={`course-price-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {price}
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleViewDetails}
              data-testid={`button-view-details-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              Details
            </Button>
            <Button 
              size="sm"
              onClick={handleEnroll}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              data-testid={`button-enroll-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              Enroll
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}