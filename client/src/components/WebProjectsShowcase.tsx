import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CaseStudyModal } from "./CaseStudyModal";
import { ExternalLink, Gauge, TrendingUp } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    name: "Top Speed Cincy",
    description: "Custom automotive service website with appointment booking",
    results: {
      performance: 98,
      loadTime: "1.2s",
      conversion: "+45%",
      engagement: "+38%",
    },
    industry: "Automotive Services",
    challenge: "Top Speed Cincy needed a modern, mobile-friendly website that could handle online appointment bookings and showcase their automotive services. Their previous site was slow, outdated, and didn't rank well in search engines.",
    solution: "We built a custom WordPress site with a streamlined booking system, optimized for speed and SEO. Implemented lazy loading for images, integrated Google Business Profile, and created a service showcase with clear CTAs. Added performance monitoring and analytics to track conversions.",
    testimonial: {
      quote: "The new website has transformed our business. We're getting more online bookings than ever, and customers constantly compliment how easy it is to use. Best investment we've made.",
      author: "Owner, Top Speed Cincy",
    },
    technologies: ["WordPress", "PHP", "JavaScript", "MySQL", "Google Analytics"],
    url: "#",
  },
  {
    name: "Rigdon Fitness",
    description: "Modern fitness studio website with class scheduling",
    results: {
      performance: 96,
      loadTime: "1.4s",
      conversion: "+62%",
      engagement: "+54%",
    },
    industry: "Fitness & Wellness",
    challenge: "Rigdon Fitness wanted to attract more members through their online presence and needed an integrated class scheduling system. Their old site wasn't converting visitors into trial signups.",
    solution: "Created a vibrant, energetic website with integrated class scheduling, membership sign-up flows, and trainer profiles. Implemented video backgrounds showcasing the gym atmosphere, optimized mobile experience for on-the-go bookings, and integrated with their CRM for automated follow-ups.",
    testimonial: {
      quote: "Our membership signups increased dramatically after launching the new site. The class booking system has reduced our admin work by hours every week. Couldn't be happier!",
      author: "Owner, Rigdon Fitness",
    },
    technologies: ["WordPress", "React", "Tailwind CSS", "REST API", "Stripe"],
    url: "#",
  },
];

export function WebProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  return (
    <section className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            High-Performance Websites
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Custom-built websites that convert visitors into customers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate group"
              data-testid={`card-project-${index}`}
            >
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 h-64 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/5" />
                <div className="relative z-10 text-center p-8">
                  <div className="inline-flex items-center gap-2 bg-background/90 backdrop-blur-md px-4 py-2 rounded-lg mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-sm font-medium">Live Site</span>
                  </div>
                  <h3 className="text-3xl font-bold">{project.name}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-muted-foreground mb-6">{project.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Gauge className="w-4 h-4 text-primary" />
                      <span className="text-2xl font-bold text-primary">
                        {project.results.performance}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Performance</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary mb-1">
                      {project.results.loadTime}
                    </p>
                    <p className="text-xs text-muted-foreground">Load Time</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <TrendingUp className="w-4 h-4 text-chart-5" />
                      <span className="text-2xl font-bold text-chart-5">
                        {project.results.conversion}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Conversion</p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedProject(project)}
                  data-testid={`button-view-project-${index}`}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Case Study
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {selectedProject && (
        <CaseStudyModal
          open={!!selectedProject}
          onOpenChange={(open) => !open && setSelectedProject(null)}
          project={selectedProject}
        />
      )}
    </section>
  );
}
