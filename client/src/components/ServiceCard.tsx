import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  price: string;
  features: string[];
  highlighted?: boolean;
  onLearnMore: () => void;
}

export function ServiceCard({
  icon: Icon,
  title,
  price,
  features,
  highlighted = false,
  onLearnMore,
}: ServiceCardProps) {
  return (
    <Card
      className={`p-8 transition-all duration-300 ${
        highlighted
          ? 'border-primary shadow-lg scale-105'
          : 'hover-elevate'
      }`}
      data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex flex-col h-full">
        <div className="mb-6">
          <div className="inline-flex p-3 bg-primary/10 rounded-lg mb-4">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-2">{title}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-muted-foreground">Starting at</span>
            <span className="text-4xl font-bold text-primary">${price}</span>
          </div>
        </div>

        <ul className="space-y-3 mb-8 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-chart-5 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          onClick={onLearnMore}
          variant={highlighted ? "default" : "outline"}
          className="w-full"
          data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Learn More
        </Button>
      </div>
    </Card>
  );
}
