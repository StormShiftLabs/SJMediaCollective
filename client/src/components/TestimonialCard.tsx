import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  rating: number;
}

export function TestimonialCard({ quote, author, rating }: TestimonialCardProps) {
  return (
    <Card className="p-6 h-full flex flex-col" data-testid={`card-testimonial-${author.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-chart-3 text-chart-3" />
        ))}
      </div>
      <blockquote className="text-base leading-relaxed mb-4 flex-grow">
        "{quote}"
      </blockquote>
      <p className="text-sm font-semibold text-muted-foreground">— {author}</p>
    </Card>
  );
}
