import { Check } from "lucide-react";
import AnimatedCounter from "./animated-counter";

const benefits = [
  {
    title: "Creative Excellence",
    description: "Award-winning visual storytelling"
  },
  {
    title: "Technical Mastery",
    description: "Cutting-edge development solutions"
  },
  {
    title: "Full-Service Approach",
    description: "One agency for all your digital needs"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-card" data-testid="why-choose-us">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="why-choose-us-title">Why Choose SJ Media Collective</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="why-choose-us-subtitle">
            Experience the difference of working with a team that combines creative vision with technical expertise
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-4" data-testid="stat-experience">
              <AnimatedCounter end={10} suffix="+" />
            </div>
            <div className="text-xl font-semibold mb-2">Years Combined Experience</div>
            <div className="text-muted-foreground">Proven track record in creative and technical excellence</div>
          </div>
          
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-4" data-testid="stat-projects">
              <AnimatedCounter end={50} suffix="+" />
            </div>
            <div className="text-xl font-semibold mb-2">Successful Projects</div>
            <div className="text-muted-foreground">From startups to enterprises across multiple industries</div>
          </div>
          
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-4" data-testid="stat-satisfaction">
              <AnimatedCounter end={100} suffix="%" />
            </div>
            <div className="text-xl font-semibold mb-2">Client Satisfaction</div>
            <div className="text-muted-foreground">Every client becomes a long-term partner and advocate</div>
          </div>
        </div>
        
        {/* Team Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6" data-testid="team-title">Meet the Creative Minds</h3>
            <p className="text-lg text-muted-foreground mb-6" data-testid="team-description">
              SJ Media Collective was born from the merger of two successful agencies, combining years of expertise in visual storytelling and technical innovation. Our unique approach ensures your brand gets both stunning creative work and rock-solid technical implementation.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={benefit.title} className="flex items-center space-x-4" data-testid={`benefit-${index}`}>
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Check className="text-primary-foreground" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold" data-testid={`benefit-title-${index}`}>{benefit.title}</div>
                    <div className="text-muted-foreground" data-testid={`benefit-description-${index}`}>{benefit.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="SJ Media Collective team working together" 
              className="rounded-xl shadow-2xl w-full"
              data-testid="team-image"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-6 shadow-lg">
              <div className="text-2xl font-bold">Since 2020</div>
              <div className="text-sm">Serving Clients Nationwide</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
