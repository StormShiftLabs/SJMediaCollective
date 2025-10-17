import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Code, 
  Camera, 
  Video, 
  Cog, 
  Monitor, 
  Smartphone, 
  Database, 
  Search,
  CheckCircle,
  ArrowRight,
  Zap,
  Crown
} from "lucide-react";

const services = [
  {
    id: "web-development",
    icon: Code,
    title: "Web Development",
    description: "Custom websites, e-commerce platforms, and web applications built with modern technologies",
    technologies: ["React", "TypeScript", "WordPress", "Shopify", "Node.js"],
    startingPrice: "$3,500",
    features: [
      "Responsive design for all devices",
      "SEO optimization",
      "Performance optimization",
      "Content management systems",
      "E-commerce integration",
      "Custom functionality"
    ],
    process: ["Discovery", "Design", "Development", "Deploy"]
  },
  {
    id: "photography",
    icon: Camera,
    title: "Photography",
    description: "Professional photography services for businesses, products, events, and personal branding",
    technologies: ["Commercial", "Lifestyle", "Architectural", "Product", "Headshots"],
    startingPrice: "$200/session",
    features: [
      "Business headshots",
      "Product photography",
      "Event coverage",
      "Architectural photography",
      "Brand photography",
      "Post-production editing"
    ],
    process: ["Consultation", "Planning", "Shoot", "Editing"]
  },
  {
    id: "videography",
    icon: Video,
    title: "Videography",
    description: "Cinematic video production for brand storytelling, marketing, and social media content",
    technologies: ["4K Production", "Drone Footage", "Motion Graphics", "Color Grading"],
    startingPrice: "$800/project",
    features: [
      "Brand videos",
      "Product demonstrations",
      "Social media content",
      "Drone footage",
      "Motion graphics",
      "Professional editing"
    ],
    process: ["Pre-production", "Filming", "Post-production", "Delivery"]
  },
  {
    id: "software-development",
    icon: Cog,
    title: "Software Development",
    description: "Custom applications, mobile apps, and automation tools to solve business challenges",
    technologies: ["React Native", "Python", "Node.js", "APIs", "Cloud"],
    startingPrice: "$7,000",
    features: [
      "Custom applications",
      "Mobile app development",
      "API integrations",
      "Automation tools",
      "Cloud deployment",
      "Ongoing maintenance"
    ],
    process: ["Analysis", "Architecture", "Development", "Testing"]
  }
];

const packages = [
  {
    name: "Starter Package",
    price: "$3,500-5,000",
    description: "Perfect for small businesses getting their first professional website",
    features: [
      "Responsive WordPress website",
      "Up to 5 pages",
      "Mobile optimization",
      "Contact form integration",
      "Basic SEO setup",
      "Google Analytics integration",
      "2 rounds of revisions",
      "30-day support",
      "Content management training"
    ],
    timeline: "2-3 weeks",
    bestFor: "Small businesses, freelancers, local services",
    popular: false
  },
  {
    name: "Professional Package",
    price: "$7,000-10,000",
    description: "Custom web solutions with modern technology and advanced features",
    features: [
      "Custom React/TypeScript website",
      "Up to 10 pages",
      "Mobile-first design",
      "Advanced animations",
      "Custom contact forms",
      "SEO optimization",
      "Performance optimization",
      "Google Analytics + Search Console",
      "3 rounds of revisions",
      "60-day support",
      "Content management training",
      "Basic maintenance for 3 months"
    ],
    timeline: "3-4 weeks",
    bestFor: "Growing businesses, e-commerce, professional services",
    popular: true
  },
  {
    name: "Enterprise Package",
    price: "$12,000-15,000",
    description: "Complete digital transformation with automation, integrations, and optional mobile app",
    features: [
      "Full-stack web application",
      "Unlimited pages",
      "Mobile app (React Native)",
      "Workflow automation & integrations",
      "User authentication system",
      "Admin dashboard",
      "Advanced analytics",
      "API integration",
      "Custom animations",
      "Unlimited revisions",
      "90-day support",
      "6 months maintenance",
      "Priority support",
      "Monthly performance reports"
    ],
    timeline: "6-8 weeks",
    bestFor: "Established businesses, startups, complex projects",
    popular: false
  }
];

const processSteps = [
  {
    icon: Search,
    title: "Discovery",
    description: "We start by understanding your business, goals, and target audience"
  },
  {
    icon: Monitor,
    title: "Strategy",
    description: "Develop a comprehensive plan tailored to your specific needs"
  },
  {
    icon: Cog,
    title: "Creation",
    description: "Execute the plan with our team of creative and technical experts"
  },
  {
    icon: CheckCircle,
    title: "Delivery",
    description: "Launch your project and provide ongoing support for success"
  }
];

export default function Services() {
  return (
    <main className="pt-20" data-testid="services-page">
      {/* Hero Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: "2s"}}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-20" style={{animationDelay: "4s"}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text" data-testid="services-hero-title">
              Complete Creative & Digital Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8" data-testid="services-hero-subtitle">
              From visual storytelling to technical excellence, we provide end-to-end solutions that transform your business presence
            </p>
            <Link href="/contact" data-testid="services-hero-cta">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 animate-glow">
                Start Your Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" data-testid="services-section-title">Our Services</h2>
            <p className="text-xl text-muted-foreground" data-testid="services-section-subtitle">
              Comprehensive solutions for your creative and technical needs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-20">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={service.id} className="bg-secondary border-border card-hover" data-testid={`service-detail-${index}`}>
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                        <IconComponent className="text-primary-foreground" size={24} />
                      </div>
                      <div>
                        <CardTitle className="text-2xl" data-testid={`service-detail-title-${index}`}>{service.title}</CardTitle>
                        <div className="text-primary font-semibold" data-testid={`service-detail-price-${index}`}>Starting at {service.startingPrice}</div>
                      </div>
                    </div>
                    <p className="text-muted-foreground" data-testid={`service-detail-description-${index}`}>{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Technologies & Specialties:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, techIndex) => (
                          <Badge key={tech} variant="outline" className="border-primary text-primary" data-testid={`service-tech-${index}-${techIndex}`}>
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={feature} className="flex items-center text-sm" data-testid={`service-feature-${index}-${featureIndex}`}>
                            <CheckCircle className="text-primary mr-2" size={16} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Our Process:</h4>
                      <div className="flex justify-between">
                        {service.process.map((step, stepIndex) => (
                          <div key={step} className="text-center flex-1" data-testid={`service-process-${index}-${stepIndex}`}>
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold mx-auto mb-2">
                              {stepIndex + 1}
                            </div>
                            <div className="text-xs">{step}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link href="/contact" data-testid={`service-detail-cta-${index}`}>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Get Started
                        <ArrowRight className="ml-2" size={16} />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Package Offerings */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" data-testid="packages-title">Service Packages</h2>
            <p className="text-xl text-muted-foreground" data-testid="packages-subtitle">
              Choose the package that best fits your business needs and budget
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card key={pkg.name} className={`bg-card border-border card-hover relative ${pkg.popular ? 'ring-2 ring-primary' : ''}`} data-testid={`package-${index}`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl" data-testid={`package-name-${index}`}>{pkg.name}</CardTitle>
                  <div className="text-2xl font-bold text-primary" data-testid={`package-price-${index}`}>{pkg.price}</div>
                  <p className="text-muted-foreground text-sm" data-testid={`package-description-${index}`}>{pkg.description}</p>
                  <div className="text-sm text-muted-foreground mt-2">
                    <p><strong>Timeline:</strong> {pkg.timeline}</p>
                    <p><strong>Best for:</strong> {pkg.bestFor}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={feature} className="flex items-start text-sm" data-testid={`package-feature-${index}-${featureIndex}`}>
                        <CheckCircle className="text-primary mr-2 mt-0.5 flex-shrink-0" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" data-testid={`package-cta-${index}`}>
                    {pkg.popular ? (
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Choose Package
                      </Button>
                    ) : (
                      <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                        Choose Package
                      </Button>
                    )}
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" data-testid="why-choose-title">Why Choose SJ Media Collective?</h2>
            <p className="text-xl text-muted-foreground" data-testid="why-choose-subtitle">
              We're the only agency that handles both your visual story AND your digital foundation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-secondary border-border text-center card-hover" data-testid="guarantee-fast-delivery">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-primary-foreground" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">Fast Delivery</h3>
                <p className="text-muted-foreground mb-4">Most projects completed in 2-4 weeks with regular updates and transparent communication.</p>
                <div className="text-primary font-semibold">2-Week Delivery Guarantee</div>
              </CardContent>
            </Card>

            <Card className="bg-secondary border-border text-center card-hover" data-testid="guarantee-quality">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-primary-foreground" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">Quality Guarantee</h3>
                <p className="text-muted-foreground mb-4">Unlimited revisions until you're 100% satisfied with the final result.</p>
                <div className="text-primary font-semibold">Unlimited Revisions</div>
              </CardContent>
            </Card>

            <Card className="bg-secondary border-border text-center card-hover" data-testid="guarantee-support">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="text-primary-foreground" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">Ongoing Support</h3>
                <p className="text-muted-foreground mb-4">Free maintenance and support included with every package to ensure long-term success.</p>
                <div className="text-primary font-semibold">Free Maintenance Included</div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Mobile-First Development</h3>
            <p className="text-lg text-muted-foreground mb-6">
              Every website we build is mobile-optimized first, ensuring your business looks perfect on every device. 
              We guarantee mobile performance and show mobile vs desktop mockups in every proposal.
            </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="border-primary text-primary px-4 py-2">Mobile-First Design</Badge>
            <Badge variant="outline" className="border-primary text-primary px-4 py-2">Performance Optimized</Badge>
            <Badge variant="outline" className="border-primary text-primary px-4 py-2">Automation & Integrations</Badge>
          </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" data-testid="process-title">Our Process</h2>
            <p className="text-xl text-muted-foreground" data-testid="process-subtitle">
              A proven methodology that ensures project success from start to finish
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={step.title} className="text-center" data-testid={`process-step-${index}`}>
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" data-testid={`process-step-title-${index}`}>{step.title}</h3>
                  <p className="text-muted-foreground" data-testid={`process-step-description-${index}`}>{step.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link href="/contact" data-testid="process-cta">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 animate-glow">
                Ready to Start Your Project?
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
