import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

const caseStudies = [
  {
    image: "/assets/portfolio_web/Top Speed Cincy Website/topspeed-cover.png",
    title: "Top Speed Cincy Website & Photography",
    challenge: "Performance auto shop needed professional online presence to showcase their work and attract customers",
    solution: "Complete website development with custom WordPress design, professional photography integration, and comprehensive SEO optimization",
    result: "300%",
    resultLabel: "Increase in Organic Traffic"
  },
  {
    image: "/assets/portfolio_web/Rigdon Fitness Website/rigdon-cover.jpg",
    title: "Rigdon Fitness Website Success",
    challenge: "Personal trainer needed professional website to showcase services and attract new clients",
    solution: "Custom WordPress website with workout galleries, program information, and streamlined contact forms",
    result: "200%",
    resultLabel: "Increase in Client Inquiries"
  },
  {
    image: "/assets/portfolio_web/Evergreen Calibration Video Series/evergreen-series-cover.png",
    title: "Evergreen Calibration Video Series",
    challenge: "Create comprehensive video content that educates customers about calibration services while providing engaging content for social media",
    solution: "Produced 3 long-form educational videos and 2 short-form social media videos, each tailored to different audience needs and platforms",
    result: "Complete",
    resultLabel: "Video Content Library"
  }
];

export default function CaseStudies() {
  return (
    <section className="py-20 bg-background" data-testid="case-studies">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="case-studies-title">Featured Case Studies</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="case-studies-subtitle">
            Real results for real businesses - see how we've transformed our clients' digital presence
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {caseStudies.map((study, index) => (
            <Card key={study.title} className="bg-card border-border card-hover overflow-hidden flex flex-col h-full" data-testid={`case-study-${index}`}>
              <img 
                src={study.image} 
                alt={study.title} 
                className="w-full h-48 object-cover"
                data-testid={`case-study-image-${index}`}
              />
              <CardContent className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-4" data-testid={`case-study-title-${index}`}>{study.title}</h3>
                <div className="flex-grow">
                  <p className="text-muted-foreground mb-4" data-testid={`case-study-challenge-${index}`}>
                    <strong>Challenge:</strong> {study.challenge}
                  </p>
                  <p className="text-muted-foreground mb-4" data-testid={`case-study-solution-${index}`}>
                    <strong>Solution:</strong> {study.solution}
                  </p>
                  <div className="bg-secondary rounded-lg p-4 mb-4">
                    <div className="text-primary font-bold text-2xl" data-testid={`case-study-result-${index}`}>{study.result}</div>
                    <div className="text-sm text-muted-foreground" data-testid={`case-study-result-label-${index}`}>{study.resultLabel}</div>
                  </div>
                </div>
                <div className="mt-auto">
                  <Link href="/portfolio" data-testid={`case-study-link-${index}`}>
                    <Button variant="link" className="text-primary hover:underline p-0">
                      View Full Case Study →
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Link href="/portfolio" data-testid="button-view-all-projects">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold text-lg">
              View All Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
