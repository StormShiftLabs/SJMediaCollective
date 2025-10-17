import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Camera, Video, Cog } from "lucide-react";
import { Link } from "wouter";

const services = [
      {
        icon: Code,
        title: "Mobile-First Web Development",
        description: "Custom websites optimized for mobile first, with performance-focused features and modern tech stacks",
        href: "/services#web-development"
      },
  {
    icon: Camera,
    title: "Professional Photography",
    description: "Visual storytelling that captures your brand essence and drives engagement across all platforms",
    href: "/services#photography"
  },
  {
    icon: Video,
    title: "Cinematic Videography",
    description: "High-impact video content that tells your story and converts viewers into customers",
    href: "/services#videography"
  },
      {
        icon: Cog,
        title: "Automation & Integrations",
        description: "Custom applications, workflows, and third‑party integrations that solve complex business challenges",
        href: "/services#software-development"
      }
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-card" data-testid="services-preview">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
    <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="services-title">Mobile-First Creative & Technical Solutions</h2>
    <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="services-subtitle">
      Complete creative and technical solutions optimized for mobile-first experiences with performance and automation built‑in
    </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.title} className="bg-secondary border-border card-hover group flex flex-col h-full" data-testid={`service-card-${index}`}>
                <CardContent className="p-8 flex flex-col flex-grow">
                  <div className="text-primary text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={48} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4" data-testid={`service-title-${index}`}>{service.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-grow" data-testid={`service-description-${index}`}>
                    {service.description}
                  </p>
                  <div className="mt-auto">
                    <Link href={service.href} data-testid={`service-link-${index}`}>
                      <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
