import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-primary/20 via-background/40 to-accent/20" />
        <div className="absolute inset-0 video-overlay"></div>
      </div>
      
      {/* Floating Particles Animation */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: "2s"}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-30" style={{animationDelay: "4s"}}></div>
      </div>
      
      {/* Hero Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow animate-fade-in" data-testid="hero-title">
          <span className="gradient-text">Mobile-First</span><br />
          Visual Storytelling Meets<br />
          High-Performance Development
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-up" style={{animationDelay: "0.3s"}} data-testid="hero-subtitle">
          The only agency that builds mobile-optimized websites with fast, data-driven features, combining stunning visuals with cutting-edge technology
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{animationDelay: "0.6s"}}>
          <Link href="/portfolio" data-testid="button-view-work">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-semibold text-lg hover:scale-105 animate-glow">
              View Our Work
            </Button>
          </Link>
          <Link href="/contact" data-testid="button-get-quote">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-semibold text-lg">
              Get Free Quote
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce" data-testid="scroll-indicator">
        <ChevronDown className="text-primary text-2xl" />
      </div>
    </section>
  );
}
