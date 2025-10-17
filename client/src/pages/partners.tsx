import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Shield, 
  FileText, 
  Calculator,
  CheckCircle,
  HandHeart,
  Briefcase,
  Building,
  UserCheck
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertPartnerApplication } from "@shared/schema";

const benefits = [
  {
    icon: DollarSign,
    title: "Competitive Commissions",
    description: "Earn 15-20% commission on all successful referrals with no caps on earnings"
  },
  {
    icon: Shield,
    title: "No Upfront Costs",
    description: "Join our program for free with no initial investment or monthly fees required"
  },
  {
    icon: HandHeart,
    title: "We Handle Everything",
    description: "We manage all client communication, project delivery, and billing - you just refer"
  },
  {
    icon: TrendingUp,
    title: "Regular Updates",
    description: "Get real-time updates on your referrals and commission status through our partner portal"
  },
  {
    icon: FileText,
    title: "Marketing Materials",
    description: "Access professional marketing materials, case studies, and sales resources"
  },
  {
    icon: UserCheck,
    title: "Dedicated Support",
    description: "Work with a dedicated partner manager who understands your business and goals"
  }
];

const idealPartners = [
  {
    icon: Briefcase,
    title: "Marketing Agencies",
    description: "Agencies looking to expand their service offerings without hiring in-house talent",
    examples: ["Digital Marketing Agencies", "PR Firms", "Advertising Agencies", "Brand Consultants"]
  },
  {
    icon: Calculator,
    title: "Business Consultants",
    description: "Consultants who work with businesses needing digital transformation",
    examples: ["Management Consultants", "Business Coaches", "Strategy Advisors", "Operations Consultants"]
  },
  {
    icon: Building,
    title: "Professional Services",
    description: "Service providers with established business relationships",
    examples: ["Accountants & CPAs", "Lawyers", "Real Estate Professionals", "Insurance Agents"]
  },
  {
    icon: Users,
    title: "Other Service Providers",
    description: "Any professional working with businesses that need our services",
    examples: ["Web Designers", "Freelancers", "IT Consultants", "Sales Professionals"]
  }
];

const processSteps = [
  {
    number: 1,
    title: "Apply to Join",
    description: "Fill out our simple application form and tell us about your business"
  },
  {
    number: 2,
    title: "Get Approved",
    description: "We'll review your application and get back to you within 48 hours"
  },
  {
    number: 3,
    title: "Start Referring",
    description: "Access your partner portal and begin referring clients to us"
  },
  {
    number: 4,
    title: "Earn Commissions",
    description: "Get paid monthly for all successful project completions"
  }
];


export default function Partners() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    businessType: "",
    experience: "",
    referralExpectation: "",
    message: ""
  });

  const { toast } = useToast();

  const partnerMutation = useMutation({
    mutationFn: async (data: InsertPartnerApplication) => {
      const response = await apiRequest("POST", "/api/partner-application", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted!",
        description: "Thank you for your interest! We'll review your application and get back to you within 48 hours.",
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        businessType: "",
        experience: "",
        referralExpectation: "",
        message: ""
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.company) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const submitData = {
      ...formData,
      referralExpectation: formData.referralExpectation ? parseInt(formData.referralExpectation) : null
    };

    partnerMutation.mutate(submitData);
  };

  return (
    <main className="pt-20" data-testid="partners-page">
      {/* Hero Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: "2s"}}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-20" style={{animationDelay: "4s"}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text" data-testid="partners-hero-title">
              Join Our Partner Network
            </h1>
            <p className="text-xl text-muted-foreground mb-6" data-testid="partners-hero-subtitle">
              Earn 15-20% commission on every successful referral
            </p>
            <div>
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 animate-glow mr-4" data-testid="partners-hero-cta">
                Apply Now
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="how-it-works-title">How It Works</h2>
            <p className="text-xl text-muted-foreground" data-testid="how-it-works-subtitle">
              Simple, transparent process with no hidden fees or complicated terms
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {processSteps.map((step, index) => (
              <Card key={step.number} className="bg-secondary border-border text-center card-hover" data-testid={`process-step-${index}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-4" data-testid={`process-step-title-${index}`}>{step.title}</h3>
                  <p className="text-muted-foreground" data-testid={`process-step-description-${index}`}>{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Commission Structure */}
          <div className="max-w-4xl mx-auto">
            <Card className="bg-primary/10 border-primary/20">
              <CardHeader>
                <CardTitle className="text-center text-2xl">Commission Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">15%</div>
                    <div className="font-semibold mb-2">Standard Projects</div>
                    <div className="text-sm text-muted-foreground">Projects under $25,000</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">18%</div>
                    <div className="font-semibold mb-2">Premium Projects</div>
                    <div className="text-sm text-muted-foreground">Projects $25,000 - $50,000</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">20%</div>
                    <div className="font-semibold mb-2">Enterprise Projects</div>
                    <div className="text-sm text-muted-foreground">Projects over $50,000</div>
                  </div>
                </div>
                <div className="text-center mt-6 text-sm text-muted-foreground">
                  <p>Commissions paid monthly within 30 days of project completion. No caps on earnings.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partner Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="benefits-title">Partner Benefits</h2>
            <p className="text-xl text-muted-foreground" data-testid="benefits-subtitle">
              Everything you need to succeed as our partner
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={benefit.title} className="bg-card border-border card-hover" data-testid={`benefit-${index}`}>
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="text-primary-foreground" size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-4" data-testid={`benefit-title-${index}`}>{benefit.title}</h3>
                    <p className="text-muted-foreground" data-testid={`benefit-description-${index}`}>{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ideal Partners */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="ideal-partners-title">Ideal Partners</h2>
            <p className="text-xl text-muted-foreground" data-testid="ideal-partners-subtitle">
              We work with various types of professionals and businesses
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {idealPartners.map((partner, index) => {
              const IconComponent = partner.icon;
              return (
                <Card key={partner.title} className="bg-secondary border-border card-hover" data-testid={`ideal-partner-${index}`}>
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-primary-foreground" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2" data-testid={`ideal-partner-title-${index}`}>{partner.title}</h3>
                        <p className="text-muted-foreground" data-testid={`ideal-partner-description-${index}`}>{partner.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {partner.examples.map((example, exampleIndex) => (
                        <Badge key={example} variant="outline" className="border-primary text-primary" data-testid={`ideal-partner-example-${index}-${exampleIndex}`}>
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Resources */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="resources-title">Partner Resources</h2>
            <p className="text-xl text-muted-foreground" data-testid="resources-subtitle">
              Tools and resources to help you succeed
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-card border-border text-center card-hover">
              <CardContent className="p-8">
                <FileText className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-lg font-bold mb-2">Referral Tracking</h3>
                <p className="text-muted-foreground text-sm">Real-time dashboard to track your referrals and commissions</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border text-center card-hover">
              <CardContent className="p-8">
                <Users className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-lg font-bold mb-2">Marketing Materials</h3>
                <p className="text-muted-foreground text-sm">Professional brochures, case studies, and presentation decks</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border text-center card-hover">
              <CardContent className="p-8">
                <Calculator className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-lg font-bold mb-2">Commission Calculator</h3>
                <p className="text-muted-foreground text-sm">Estimate potential earnings based on project values</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border text-center card-hover">
              <CardContent className="p-8">
                <Shield className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-lg font-bold mb-2">Partner Agreement</h3>
                <p className="text-muted-foreground text-sm">Clear terms and conditions protecting both parties</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>


      {/* Application Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="application-title">Apply to Become a Partner</h2>
              <p className="text-xl text-muted-foreground" data-testid="application-subtitle">
                Join our network and start earning commissions on referrals
              </p>
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="partner-application-form">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-base font-medium mb-3 block">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                        data-testid="input-partner-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-base font-medium mb-3 block">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                        data-testid="input-partner-email"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-base font-medium mb-3 block">Company Name *</Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="Enter your company name"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      required
                      data-testid="input-partner-company"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="businessType" className="text-base font-medium mb-3 block">Business Type</Label>
                      <Select value={formData.businessType} onValueChange={(value) => setFormData({...formData, businessType: value})}>
                        <SelectTrigger data-testid="select-business-type">
                          <SelectValue placeholder="Select your business type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="marketing-agency">Marketing Agency</SelectItem>
                          <SelectItem value="consultant">Business Consultant</SelectItem>
                          <SelectItem value="accountant">Accountant/CPA</SelectItem>
                          <SelectItem value="lawyer">Legal Professional</SelectItem>
                          <SelectItem value="real-estate">Real Estate Professional</SelectItem>
                          <SelectItem value="freelancer">Freelancer</SelectItem>
                          <SelectItem value="it-consultant">IT Consultant</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="experience" className="text-base font-medium mb-3 block">Years in Business</Label>
                      <Select value={formData.experience} onValueChange={(value) => setFormData({...formData, experience: value})}>
                        <SelectTrigger data-testid="select-experience">
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="less-than-1">Less than 1 year</SelectItem>
                          <SelectItem value="1-3">1-3 years</SelectItem>
                          <SelectItem value="3-5">3-5 years</SelectItem>
                          <SelectItem value="5-10">5-10 years</SelectItem>
                          <SelectItem value="more-than-10">More than 10 years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="referralExpectation" className="text-base font-medium mb-3 block">
                      Expected Referrals per Year
                    </Label>
                    <Input
                      id="referralExpectation"
                      type="number"
                      placeholder="Enter number of expected referrals"
                      value={formData.referralExpectation}
                      onChange={(e) => setFormData({...formData, referralExpectation: e.target.value})}
                      data-testid="input-referral-expectation"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-base font-medium mb-3 block">
                      Tell us about your business and why you'd be a great partner
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your business, client base, and how you plan to refer clients to us..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="min-h-[120px]"
                      data-testid="textarea-partner-message"
                    />
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 animate-glow"
                    disabled={partnerMutation.isPending}
                    data-testid="button-submit-application"
                  >
                    {partnerMutation.isPending ? "Submitting Application..." : "Submit Application"}
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    <p>We'll review your application and get back to you within 48 hours.</p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
