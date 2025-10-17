import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PortfolioGrid from "@/components/portfolio-grid";
import CaseStudyModal from "@/components/case-study-modal";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "web-development", label: "Web Development" },
  { id: "photography", label: "Photography" },
  { id: "videography", label: "Videography" },
  { id: "software", label: "Software Development" }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="pt-20" data-testid="portfolio-page">
      {/* Hero Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: "2s"}}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-20" style={{animationDelay: "4s"}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text" data-testid="portfolio-hero-title">
              Our Portfolio
            </h1>
            <p className="text-xl text-muted-foreground mb-8" data-testid="portfolio-hero-subtitle">
              Explore our diverse range of creative and technical projects that have helped businesses transform their digital presence
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4" data-testid="portfolio-filters">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`transition-all duration-300 ${
                  activeCategory === category.id 
                    ? "bg-primary text-primary-foreground" 
                    : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
                data-testid={`filter-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <PortfolioGrid 
        activeCategory={activeCategory} 
        onProjectSelect={setSelectedProject}
      />

      {/* Case Study Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </main>
  );
}
