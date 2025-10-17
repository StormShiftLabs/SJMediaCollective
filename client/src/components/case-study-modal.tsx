import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, X, Clock, Target, CheckCircle, Quote } from "lucide-react";
import { useEffect, useState } from "react";

interface CaseStudyModalProps {
  project: any;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  if (!project) return null;

  const initialImage = Array.isArray(project.gallery) && project.gallery.length > 0
    ? project.gallery[0]
    : project.image;
  const [activeImage, setActiveImage] = useState<string>(initialImage);

  useEffect(() => {
    const nextImage = Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery[0]
      : project.image;
    setActiveImage(nextImage);
  }, [project]);

  return (
    <Dialog open={!!project} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-card border-border" data-testid="case-study-modal">
        <DialogHeader className="border-b border-border pb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Badge variant="outline" className="border-primary text-primary mb-2">
                {project.category.replace('-', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
              </Badge>
              <DialogTitle className="text-3xl font-bold mb-2" data-testid="modal-title">
                {project.title}
              </DialogTitle>
              <p className="text-muted-foreground text-lg" data-testid="modal-description">
                {project.description}
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="modal-close">
              <X size={20} />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-8 py-6">
          {/* Project Image/Video + Gallery */}
          <div className="relative">
            {project.videoUrl ? (
              <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden">
                <iframe
                  src={project.videoUrl}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0"
                  title={project.title}
                  data-testid="modal-video"
                ></iframe>
              </div>
            ) : (
              <img 
                src={activeImage} 
                alt={project.title}
                className="w-full h-96 md:h-[500px] object-contain bg-muted/20 rounded-lg"
                data-testid="modal-image"
              />
            )}
            {project.liveUrl && (
              <div className="absolute top-4 right-4">
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  data-testid="modal-live-link"
                >
                  <ExternalLink className="mr-2" size={16} />
                  View Live Site
                </a>
              </div>
            )}
          </div>

          {Array.isArray(project.gallery) && project.gallery.length > 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Gallery</h3>
              <div className="flex flex-wrap gap-4">
                {project.gallery.map((img: string, idx: number) => (
                  <button
                    key={img}
                    onClick={() => setActiveImage(img)}
                    className={`rounded-lg overflow-hidden border-2 transition-all duration-200 ${activeImage === img ? "border-primary shadow-lg shadow-primary/20" : "border-border hover:border-primary/50"} focus:outline-none focus:ring-2 focus:ring-primary/50`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${project.title} thumbnail ${idx + 1}`}
                      className="w-32 h-24 object-cover hover:scale-105 transition-transform duration-200"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Project Overview */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-secondary border-border">
              <CardContent className="p-6 text-center">
                <Target className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold mb-2">Challenge</h3>
                <p className="text-muted-foreground text-sm" data-testid="modal-challenge">
                  {project.challenge}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary border-border">
              <CardContent className="p-6 text-center">
                <CheckCircle className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold mb-2">Solution</h3>
                <p className="text-muted-foreground text-sm" data-testid="modal-solution">
                  {project.solution}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary border-border">
              <CardContent className="p-6 text-center">
                <Clock className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold mb-2">Timeline</h3>
                <p className="text-muted-foreground text-sm" data-testid="modal-timeline">
                  {project.timeline}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Technologies Used */}
          <div>
            <h3 className="text-xl font-bold mb-4">Technologies & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech: string, index: number) => (
                <Badge key={tech} variant="outline" className="border-primary text-primary" data-testid={`modal-tech-${index}`}>
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Results */}
          <div>
            <h3 className="text-xl font-bold mb-4">Results Achieved</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {project.results.map((result: string, index: number) => (
                <Card key={index} className="bg-primary/10 border-primary/20">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="text-primary mx-auto mb-2" size={24} />
                    <p className="font-semibold text-primary" data-testid={`modal-result-${index}`}>
                      {result}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          {project.testimonial && (
            <Card className="bg-secondary border-border">
              <CardContent className="p-8">
                <Quote className="text-primary mb-4" size={32} />
                <blockquote className="text-lg italic mb-4" data-testid="modal-testimonial-quote">
                  "{project.testimonial.quote}"
                </blockquote>
                <cite className="text-muted-foreground font-semibold" data-testid="modal-testimonial-author">
                  — {project.testimonial.author}
                </cite>
              </CardContent>
            </Card>
          )}

          {/* Call to Action */}
          <div className="text-center py-6 border-t border-border">
            <h3 className="text-xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss how we can help transform your business with a similar solution.
            </p>
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={onClose}
              data-testid="modal-cta"
            >
              Get Started Today
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
