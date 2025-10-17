import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone, Mail, MapPin, Clock, Send, ChevronRight, Check } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertContactSubmission } from "@shared/schema";

const faqs = [
  {
    question: "What's included in your web development service?",
    answer: "Our web development service includes custom design, responsive development, content management system, SEO optimization, performance optimization, security implementation, and 3 months of support and maintenance."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope. A basic website takes 4-6 weeks, photography sessions are completed within 1-2 weeks, videography projects take 3-4 weeks, and custom software development ranges from 2-6 months depending on complexity."
  },
  {
    question: "Do you work with clients outside your local area?",
    answer: "Yes! We serve clients nationwide. Many of our services can be delivered remotely, and we're happy to travel for photography and videography projects. We use modern collaboration tools to ensure seamless communication regardless of location."
  },
  {
    question: "What are your payment terms?",
    answer: "We typically work with a 50% deposit to start the project and 50% upon completion. For larger projects, we can arrange milestone-based payments. We accept bank transfers, checks, and major credit cards."
  },
  {
    question: "Can you maintain our website after launch?",
    answer: "Absolutely! We offer ongoing maintenance packages that include regular updates, security monitoring, backups, performance optimization, and content updates. We believe in long-term partnerships with our clients."
  },
  {
    question: "Do you provide training on how to use our new website?",
    answer: "Yes, we provide comprehensive training on your content management system, including video tutorials and live training sessions. We also provide documentation and ongoing support to ensure you're comfortable managing your site."
  },
  {
    question: "What if we need revisions during the project?",
    answer: "We include a reasonable number of revisions in our project scope. We work collaboratively with you throughout the process to ensure the final result meets your expectations. Additional revisions beyond the agreed scope are charged at our hourly rate."
  },
  {
    question: "How do you handle project communication?",
    answer: "We use a combination of email, scheduled video calls, project management tools, and shared workspaces. You'll have a dedicated project manager who will keep you updated on progress and coordinate all communication."
  }
];

const contactMethods = [
  {
    icon: Phone,
    title: "Phone",
    description: "Call us during business hours",
    contact: "(952) 737-3551",
    href: "tel:+19527373551"
  },
  {
    icon: Mail,
    title: "Email",
    description: "Send us a detailed message",
    contact: "hello@sjmediacollective.com",
    href: "mailto:hello@sjmediacollective.com"
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Monday - Friday",
    contact: "9:00 AM - 6:00 PM EST",
    href: null
  }
];

const steps = [
  {
    number: 1,
    title: "Project Details",
    description: "Tell us about your project and needs"
  },
  {
    number: 2,
    title: "Budget & Timeline",
    description: "Help us understand your constraints"
  },
  {
    number: 3,
    title: "Contact Information",
    description: "How can we reach you?"
  }
];

export default function Contact() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budgetRange: "",
    timeline: "",
    message: ""
  });

  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your message has been sent. We'll get back to you within 24 hours!",
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        projectType: "",
        budgetRange: "",
        timeline: "",
        message: ""
      });
      setCurrentStep(1);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.projectType && formData.message;
      case 2:
        return formData.budgetRange && formData.timeline;
      case 3:
        return formData.name && formData.email;
      default:
        return false;
    }
  };

  return (
    <main className="pt-20" data-testid="contact-page">
      {/* Hero Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: "2s"}}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-20" style={{animationDelay: "4s"}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text" data-testid="contact-hero-title">
              Let's Start Something Amazing
            </h1>
            <p className="text-xl text-muted-foreground mb-8" data-testid="contact-hero-subtitle">
              Ready to transform your digital presence? Get in touch and let's discuss how we can bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <Card key={method.title} className="bg-secondary border-border text-center card-hover" data-testid={`contact-method-${index}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="text-primary-foreground" size={24} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" data-testid={`contact-method-title-${index}`}>{method.title}</h3>
                    <p className="text-muted-foreground text-sm mb-3" data-testid={`contact-method-description-${index}`}>{method.description}</p>
                    {method.href ? (
                      <a 
                        href={method.href} 
                        className="text-primary hover:text-primary/80 font-medium"
                        data-testid={`contact-method-link-${index}`}
                      >
                        {method.contact}
                      </a>
                    ) : (
                      <span className="text-primary font-medium" data-testid={`contact-method-text-${index}`}>
                        {method.contact}
                      </span>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Multi-step Contact Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="form-title">Get Your Free Quote</h2>
              <p className="text-xl text-muted-foreground" data-testid="form-subtitle">
                Tell us about your project and we'll provide a detailed proposal
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex justify-center mb-12">
              <div className="flex items-center space-x-8">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex items-center" data-testid={`step-indicator-${index}`}>
                    <div className={`flex items-center space-x-4 ${index < steps.length - 1 ? 'mr-8' : ''}`}>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                        currentStep >= step.number 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary text-muted-foreground'
                      }`}>
                        {currentStep > step.number ? <Check size={20} /> : step.number}
                      </div>
                      <div className="hidden md:block">
                        <div className={`font-semibold ${currentStep >= step.number ? 'text-primary' : 'text-muted-foreground'}`}>
                          {step.title}
                        </div>
                        <div className="text-sm text-muted-foreground">{step.description}</div>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <ChevronRight className="text-muted-foreground mx-4" size={20} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} data-testid="contact-form">
                  {/* Step 1: Project Details */}
                  {currentStep === 1 && (
                    <div className="space-y-6" data-testid="form-step-1">
                      <div>
                        <Label htmlFor="projectType" className="text-base font-medium mb-3 block">
                          What type of project do you have in mind? *
                        </Label>
                        <Select value={formData.projectType} onValueChange={(value) => setFormData({...formData, projectType: value})}>
                          <SelectTrigger data-testid="select-project-type">
                            <SelectValue placeholder="Select your project type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="website-development">Website Development</SelectItem>
                            <SelectItem value="e-commerce">E-Commerce Platform</SelectItem>
                            <SelectItem value="photography">Photography Services</SelectItem>
                            <SelectItem value="videography">Videography & Video Production</SelectItem>
                            <SelectItem value="software-development">Custom Software Development</SelectItem>
                            <SelectItem value="complete-package">Complete Brand Package</SelectItem>
                            <SelectItem value="consultation">Strategy Consultation</SelectItem>
                            <SelectItem value="other">Other (please specify in message)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="message" className="text-base font-medium mb-3 block">
                          Tell us about your project *
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="Describe your project goals, requirements, and any specific features you need..."
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          className="min-h-[120px]"
                          required
                          data-testid="textarea-message"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Budget & Timeline */}
                  {currentStep === 2 && (
                    <div className="space-y-6" data-testid="form-step-2">
                      <div>
                        <Label htmlFor="budgetRange" className="text-base font-medium mb-3 block">
                          What's your budget range for this project? *
                        </Label>
                        <Select value={formData.budgetRange} onValueChange={(value) => setFormData({...formData, budgetRange: value})}>
                          <SelectTrigger data-testid="select-budget-range">
                            <SelectValue placeholder="Select your budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="under-5k">Under $5,000</SelectItem>
                            <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                            <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                            <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                            <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                            <SelectItem value="over-100k">Over $100,000</SelectItem>
                            <SelectItem value="discuss">Let's discuss</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="timeline" className="text-base font-medium mb-3 block">
                          When do you need this project completed? *
                        </Label>
                        <Select value={formData.timeline} onValueChange={(value) => setFormData({...formData, timeline: value})}>
                          <SelectTrigger data-testid="select-timeline">
                            <SelectValue placeholder="Select your timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="asap">As soon as possible</SelectItem>
                            <SelectItem value="1-month">Within 1 month</SelectItem>
                            <SelectItem value="2-3-months">2-3 months</SelectItem>
                            <SelectItem value="3-6-months">3-6 months</SelectItem>
                            <SelectItem value="6-months-plus">6+ months</SelectItem>
                            <SelectItem value="flexible">Timeline is flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Contact Information */}
                  {currentStep === 3 && (
                    <div className="space-y-6" data-testid="form-step-3">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="name" className="text-base font-medium mb-3 block">
                            Full Name *
                          </Label>
                          <Input
                            id="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required
                            data-testid="input-name"
                          />
                        </div>

                        <div>
                          <Label htmlFor="email" className="text-base font-medium mb-3 block">
                            Email Address *
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            required
                            data-testid="input-email"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="company" className="text-base font-medium mb-3 block">
                          Company Name
                        </Label>
                        <Input
                          id="company"
                          type="text"
                          placeholder="Enter your company name (optional)"
                          value={formData.company}
                          onChange={(e) => setFormData({...formData, company: e.target.value})}
                          data-testid="input-company"
                        />
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between mt-8">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={handlePrevious}
                      disabled={currentStep === 1}
                      data-testid="button-previous"
                    >
                      Previous
                    </Button>

                    {currentStep < 3 ? (
                      <Button 
                        type="button" 
                        onClick={handleNext}
                        disabled={!isStepValid(currentStep)}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                        data-testid="button-next"
                      >
                        Next
                        <ChevronRight className="ml-2" size={16} />
                      </Button>
                    ) : (
                      <Button 
                        type="submit"
                        disabled={!isStepValid(currentStep) || contactMutation.isPending}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                        data-testid="button-submit"
                      >
                        {contactMutation.isPending ? "Sending..." : "Send Message"}
                        <Send className="ml-2" size={16} />
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" data-testid="service-areas-title">Service Areas</h2>
            <p className="text-xl text-muted-foreground" data-testid="service-areas-subtitle">
              We serve clients nationwide with remote and on-site capabilities
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="bg-secondary border-border">
              <CardContent className="p-8 text-center">
                <MapPin className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-4">Nationwide Service</h3>
                <p className="text-muted-foreground mb-6">
                  While we're based in the United States, we work with clients across the country. 
                  Our remote collaboration tools allow us to work effectively with teams anywhere, 
                  and we're available for on-site visits when needed.
                </p>
                <div className="grid md:grid-cols-3 gap-6 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Remote Services</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>Web Development</li>
                      <li>Software Development</li>
                      <li>Strategy Consulting</li>
                      <li>Project Management</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">On-Site Services</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>Photography Sessions</li>
                      <li>Video Production</li>
                      <li>Event Coverage</li>
                      <li>Team Training</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Hybrid Approach</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>Complete Brand Packages</li>
                      <li>Large-scale Projects</li>
                      <li>Ongoing Partnerships</li>
                      <li>Enterprise Solutions</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" data-testid="faq-title">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground" data-testid="faq-subtitle">
              Get answers to common questions about our services and process
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4" data-testid="faq-accordion">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-left hover:no-underline py-6" data-testid={`faq-question-${index}`}>
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-muted-foreground" data-testid={`faq-answer-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </main>
  );
}
