import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  id: string;
}

export default function ServiceCard({ title, description, price, image, id }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all group">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-6 space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-display font-semibold" data-testid={`text-service-title-${id}`}>
            {title}
          </h3>
          <span className="text-lg font-semibold text-primary" data-testid={`text-price-${id}`}>
            {price}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-description-${id}`}>
          {description}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Link href="/booking">
          <Button data-testid={`button-book-${id}`} variant="outline" className="w-full rounded-full">
            Book Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
