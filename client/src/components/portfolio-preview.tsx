import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Eye } from "lucide-react";
import { useState } from "react";
import CaseStudyModal from "@/components/case-study-modal";
import { getProjectById } from "@/data/projects";

const portfolioPhotos = [
  {
    id: 1,
    title: "Family Portraits",
    image: "/assets/portfolio_web/The Bohn Family/LandscapeFamilyPortraitStandingOnTheBridge.jpg",
    category: "Photography",
    description: "Beautiful family moments captured with natural lighting and authentic emotions",
    projectId: 3 // Bohn Family project ID
  },
  {
    id: 2,
    title: "Business Headshots",
    image: "/assets/portfolio_web/Eva Barnes Nail Tech/EvaHoldingBrushPortrait.jpg",
    category: "Photography",
    description: "Professional headshots that build trust and enhance your brand presence",
    projectId: 4 // Eva Barnes project ID
  },
  {
    id: 3,
    title: "Professional Portraits",
    image: "/assets/portfolio_web/Leo Ramirez Tattoo Artist/LeoPerformingTattoo-7.jpg",
    category: "Photography",
    description: "Creative professional photography showcasing talent and expertise",
    projectId: 5 // Leo Ramirez project ID
  },
  {
    id: 4,
    title: "Corporate Photography",
    image: "/assets/portfolio_web/Katies Business Portraits/Katie'sBusinessPortraits-2.jpg",
    category: "Photography",
    description: "High-quality corporate headshots for professional branding",
    projectId: 6 // Katie's Business Portraits project ID
  }
];

export default function PortfolioPreview() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleViewProject = (projectId: number) => {
    const project = getProjectById(projectId);
    if (project) {
      setSelectedProject(project);
    }
  };

  return (
    <>
      <section className="py-20 bg-card" data-testid="portfolio-preview">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="portfolio-preview-title">Professional Photography</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="portfolio-preview-subtitle">
              Capturing life's precious moments with professional photography services for families, businesses, and special events
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {portfolioPhotos.map((photo, index) => (
              <Card key={photo.id} className="bg-secondary border-border card-hover overflow-hidden group flex flex-col h-full" data-testid={`portfolio-preview-${index}`}>
                <div className="relative overflow-hidden">
                  <img 
                    src={photo.image} 
                    alt={photo.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    data-testid={`portfolio-preview-image-${index}`}
                  />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleViewProject(photo.projectId)}
                      className="bg-primary/20 hover:bg-primary/30 text-primary-foreground border-primary/30"
                      data-testid={`button-view-project-${index}`}
                    >
                      <Eye className="mr-2" size={16} />
                      View Project
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold mb-2" data-testid={`portfolio-preview-title-${index}`}>{photo.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3 flex-grow" data-testid={`portfolio-preview-description-${index}`}>
                    {photo.description}
                  </p>
                  <div className="mt-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewProject(photo.projectId)}
                      className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      data-testid={`button-view-project-bottom-${index}`}
                    >
                      <Eye className="mr-2" size={16} />
                      View Project
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/portfolio" data-testid="button-view-full-portfolio">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold text-lg">
                View Full Portfolio
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
