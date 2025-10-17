import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Eye } from "lucide-react";
import { projects } from "@/data/projects";

interface PortfolioGridProps {
  activeCategory: string;
  onProjectSelect: (project: any) => void;
}

export default function PortfolioGrid({ activeCategory, onProjectSelect }: PortfolioGridProps) {
  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="py-20 bg-background" data-testid="portfolio-grid">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card 
              key={project.id} 
              className="bg-card border-border card-hover overflow-hidden cursor-pointer group"
              onClick={() => onProjectSelect(project)}
              data-testid={`project-card-${index}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  data-testid={`project-image-${index}`}
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <Eye className="text-primary" size={20} />
                    </div>
                    {project.liveUrl && (
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <ExternalLink className="text-primary" size={20} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="outline" className="border-primary text-primary">
                    {project.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Badge>
                  {project.status === "upcoming" && (
                    <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-600">
                      Coming Soon
                    </Badge>
                  )}
                </div>
                
                <h3 className="text-xl font-bold mb-2" data-testid={`project-title-${index}`}>
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.technologies.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span data-testid={`project-timeline-${index}`}>
                    {project.timeline}
                  </span>
                  <span className="flex items-center text-primary font-medium">
                    View Details
                    <Eye className="ml-1" size={14} />
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No projects found for the selected category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}