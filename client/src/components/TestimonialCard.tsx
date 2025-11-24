import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  service: string;
  rating: number;
  testimonial: string;
  id: string;
}

export default function TestimonialCard({ name, service, rating, testimonial, id }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6 space-y-4">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < rating ? "fill-primary text-primary" : "text-muted"
              }`}
            />
          ))}
        </div>
        <p className="text-sm leading-relaxed italic" data-testid={`text-testimonial-${id}`}>
          "{testimonial}"
        </p>
        <div className="pt-2 border-t">
          <p className="font-semibold" data-testid={`text-name-${id}`}>{name}</p>
          <p className="text-xs text-muted-foreground" data-testid={`text-service-${id}`}>{service}</p>
        </div>
      </CardContent>
    </Card>
  );
}
