import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Award, Users, Target, Lightbulb, Heart, Zap } from "lucide-react";
import { Link } from "wouter";
import AnimatedCounter from "@/components/animated-counter";

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Creative Director & Co-Founder",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    bio: "With over 8 years in visual storytelling, Sarah brings a keen eye for design and brand strategy. She specializes in photography and creative direction, ensuring every project tells a compelling visual story.",
    skills: ["Brand Strategy", "Photography", "Creative Direction", "Visual Storytelling"],
    interests: ["Hiking", "Sustainable Design", "Coffee Roasting"]
  },
  {
    name: "Jake Mitchell",
    role: "Technical Director & Co-Founder",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    bio: "Jake brings 10+ years of software development experience to the table. He leads our technical projects and ensures every digital solution is built with scalability and performance in mind.",
    skills: ["Full-Stack Development", "System Architecture", "DevOps", "Mobile Development"],
    interests: ["Open Source", "Rock Climbing", "Home Automation"]
  }
];

const values = [
  {
    icon: Target,
    title: "Excellence in Everything",
    description: "We don't compromise on quality. Every project receives our full attention and expertise, regardless of size or budget."
  },
  {
    icon: Lightbulb,
    title: "Innovation & Creativity",
    description: "We stay ahead of trends and technologies, always looking for new ways to solve problems and create impact."
  },
  {
    icon: Heart,
    title: "Client Partnership",
    description: "We believe in building long-term relationships. Your success is our success, and we're committed to your growth."
  },
  {
    icon: Zap,
    title: "Efficiency & Results",
    description: "We deliver on time and on budget while maintaining the highest standards of quality and effectiveness."
  }
];

const milestones = [
  {
    year: "2020",
    title: "First Clients, First Launches",
    description: "Humble beginnings—shoots, small sites, and quick wins for local businesses"
  },
  {
    year: "2021",
    title: "Engineering Meets Creative",
    description: "Introduced custom web builds and automation so visuals and tech worked as one"
  },
  {
    year: "2022",
    title: "Process and Performance",
    description: "Standardized a mobile‑first workflow focused on speed, accessibility, and SEO"
  },
  {
    year: "2023",
    title: "50+ Projects Delivered",
    description: "Referrals became our engine as we delivered measurable outcomes across industries"
  },
  {
    year: "2024",
    title: "SJ Media Collective Today",
    description: "A trusted, boutique partner for brands that want both beautiful creative and solid tech"
  }
];

export default function About() {
  return (
    <main className="pt-20" data-testid="about-page">
      {/* Hero Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: "2s"}}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-20" style={{animationDelay: "4s"}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text" data-testid="about-hero-title">
                Meet the Creative Minds at SJ Media Collective
              </h1>
              <p className="text-xl text-muted-foreground mb-8" data-testid="about-hero-subtitle">
                We’re a small, hands‑on team that pairs visual storytelling with reliable engineering. Every project gets senior attention, clear communication, and results your customers can feel—especially on mobile.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="SJ Media Collective team collaboration" 
                className="rounded-xl shadow-2xl w-full"
                data-testid="about-hero-image"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-6 shadow-lg">
                <div className="text-2xl font-bold">5 Years</div>
                <div className="text-sm">Combined Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="story-title">Our Story</h2>
            <p className="text-xl text-muted-foreground" data-testid="story-subtitle">
              Built on craft. Driven by outcomes.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-4">The Beginning</h3>
              <p className="text-muted-foreground mb-6" data-testid="story-beginning">
                We started simply—helping local businesses look great online with honest photography and clean, fast websites. Word spread quickly. As projects grew, clients kept asking for one team that could handle both the creative and the technical without the usual agency runaround.
              </p>
              <p className="text-muted-foreground mb-6">
                That insight shaped our studio: a single partner that can plan, shoot, design, build, and launch—so your brand feels consistent and your project stays on time.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">The Vision</h3>
              <p className="text-muted-foreground mb-6" data-testid="story-vision">
                Pair stunning visuals with dependable engineering so brands don’t have to choose. We obsess over mobile performance, clear messaging, and measurable outcomes—leads, bookings, and sales.
              </p>
              <p className="text-muted-foreground mb-6">
                Today, clients come to us for the full journey: strategy, content, design, development, and ongoing improvements—all from one aligned team.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-12">Our Journey</h3>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex items-start space-x-8" data-testid={`milestone-${index}`}>
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold mb-2" data-testid={`milestone-title-${index}`}>{milestone.title}</h4>
                    <p className="text-muted-foreground" data-testid={`milestone-description-${index}`}>{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - Commented out temporarily */}
      {/* <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="team-title">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="team-subtitle">
              The passionate individuals who make the magic happen
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={member.name} className="bg-card border-border card-hover" data-testid={`team-member-${index}`}>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                      data-testid={`team-member-image-${index}`}
                    />
                    <h3 className="text-2xl font-bold mb-2" data-testid={`team-member-name-${index}`}>{member.name}</h3>
                    <p className="text-primary font-semibold mb-4" data-testid={`team-member-role-${index}`}>{member.role}</p>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 text-center" data-testid={`team-member-bio-${index}`}>
                    {member.bio}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Specializations:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, skillIndex) => (
                        <Badge key={skill} variant="outline" className="border-primary text-primary" data-testid={`team-member-skill-${index}-${skillIndex}`}>
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Personal Interests:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.interests.map((interest, interestIndex) => (
                        <Badge key={interest} variant="secondary" data-testid={`team-member-interest-${index}-${interestIndex}`}>
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Values & Mission */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="values-title">Our Values & Mission</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="values-subtitle">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto mb-16">
            <Card className="bg-secondary border-border p-8 text-center">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Our Mission</h3>
                <p className="text-lg text-muted-foreground mb-6" data-testid="mission-statement">
                  To bridge the gap between creative vision and technical implementation, delivering cohesive digital experiences that drive real business results. We believe that when art meets code, extraordinary things happen.
                </p>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div className="text-left">
                    <h4 className="text-lg font-semibold mb-2 text-primary">The Learning Developer Approach</h4>
                    <p className="text-sm text-muted-foreground">
                      We learn new technologies for every project, ensuring your business gets cutting-edge solutions. 
                      No outdated approaches - just the latest tools and techniques that deliver results.
                    </p>
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-semibold mb-2 text-primary">Mobile-First Philosophy</h4>
                    <p className="text-sm text-muted-foreground">
                      Every website we build is mobile-optimized first. We guarantee mobile performance and 
                      show mobile vs desktop mockups in every proposal because mobile is where your customers are.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={value.title} className="bg-secondary border-border card-hover text-center" data-testid={`value-${index}`}>
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="text-primary-foreground" size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-4" data-testid={`value-title-${index}`}>{value.title}</h3>
                    <p className="text-muted-foreground" data-testid={`value-description-${index}`}>{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="stats-title">Our Impact</h2>
            <p className="text-xl text-muted-foreground" data-testid="stats-subtitle">
              Numbers that reflect our commitment to excellence
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-4" data-testid="stat-projects">
                <AnimatedCounter end={75} suffix="+" />
              </div>
              <div className="text-xl font-semibold mb-2">Projects Completed</div>
              <div className="text-muted-foreground">Across all service areas</div>
            </div>
            
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-4" data-testid="stat-clients">
                <AnimatedCounter end={40} suffix="+" />
              </div>
              <div className="text-xl font-semibold mb-2">Happy Clients</div>
              <div className="text-muted-foreground">Long-term partnerships</div>
            </div>
            
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-4" data-testid="stat-experience">
                <AnimatedCounter end={5} suffix="+" />
              </div>
              <div className="text-xl font-semibold mb-2">Years Combined Experience</div>
              <div className="text-muted-foreground">In creative and technical fields</div>
            </div>
            
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-4" data-testid="stat-satisfaction">
                <AnimatedCounter end={100} suffix="%" />
              </div>
              <div className="text-xl font-semibold mb-2">Client Satisfaction</div>
              <div className="text-muted-foreground">Measured by project success</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="cta-title">Ready to Work Together?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto" data-testid="cta-subtitle">
            Let's discuss how our unique combination of creative vision and technical expertise can transform your business.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" data-testid="cta-contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 animate-glow">
                Start Your Project
              </Button>
            </Link>
            <Link href="/portfolio" data-testid="cta-portfolio">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
