import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingUp, Gauge, Users } from "lucide-react";

interface CaseStudyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: {
    name: string;
    description: string;
    industry: string;
    challenge: string;
    solution: string;
    results: {
      performance: number;
      loadTime: string;
      conversion: string;
      engagement?: string;
    };
    testimonial: {
      quote: string;
      author: string;
    };
    technologies: string[];
    url: string;
  };
}

export function CaseStudyModal({ open, onOpenChange, project }: CaseStudyModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <DialogTitle className="text-3xl">{project.name}</DialogTitle>
            <Badge variant="secondary">{project.industry}</Badge>
          </div>
          <DialogDescription className="text-base">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-card rounded-lg border">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Gauge className="w-4 h-4 text-primary" />
                <span className="text-3xl font-bold text-primary">
                  {project.results.performance}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Performance Score</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary mb-1">
                {project.results.loadTime}
              </p>
              <p className="text-xs text-muted-foreground">Load Time</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="w-4 h-4 text-chart-5" />
                <span className="text-3xl font-bold text-chart-5">
                  {project.results.conversion}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Conversion Increase</p>
            </div>
            {project.results.engagement && (
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Users className="w-4 h-4 text-chart-2" />
                  <span className="text-3xl font-bold text-chart-2">
                    {project.results.engagement}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">User Engagement</p>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">The Challenge</h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Our Solution</h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.solution}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <Badge key={index} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
            <blockquote className="text-lg leading-relaxed mb-3">
              "{project.testimonial.quote}"
            </blockquote>
            <p className="text-sm font-semibold text-muted-foreground">
              — {project.testimonial.author}
            </p>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1" onClick={() => window.open(project.url, '_blank')}>
              <ExternalLink className="w-4 h-4 mr-2" />
              Visit Website
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
