import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, Download } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertAuditRequest } from "@shared/schema";

export default function LeadMagnet() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: ""
  });

  const { toast } = useToast();

  const auditMutation = useMutation({
    mutationFn: async (data: InsertAuditRequest) => {
      const response = await apiRequest("POST", "/api/audit-request", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your audit request has been submitted. We'll be in touch soon!",
      });
      setFormData({ name: "", email: "", company: "", projectType: "" });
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
    if (!formData.name || !formData.email) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    auditMutation.mutate(formData);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10" data-testid="lead-magnet">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="lead-magnet-title">Get Your Free Photography Guide</h2>
          <p className="text-xl text-muted-foreground mb-8" data-testid="lead-magnet-subtitle">
            Master professional photography techniques with our comprehensive guide. 
            Learn lighting, composition, and editing secrets that will transform your photos - completely free.
          </p>
          
          <Card className="bg-card border-border shadow-2xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6" data-testid="audit-form">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium mb-2">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    data-testid="input-name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium mb-2">Business Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    data-testid="input-email"
                  />
                </div>
                
                <div>
                  <Label htmlFor="company" className="block text-sm font-medium mb-2">Company Name</Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Your company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    data-testid="input-company"
                  />
                </div>
                
                <div>
                  <Label htmlFor="projectType" className="block text-sm font-medium mb-2">Photography Interest</Label>
                  <Select value={formData.projectType} onValueChange={(value) => setFormData({ ...formData, projectType: value })}>
                    <SelectTrigger data-testid="select-project-type">
                      <SelectValue placeholder="Select your interest" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="portrait-photography">Portrait Photography</SelectItem>
                      <SelectItem value="business-photography">Business Photography</SelectItem>
                      <SelectItem value="family-photography">Family Photography</SelectItem>
                      <SelectItem value="product-photography">Product Photography</SelectItem>
                      <SelectItem value="general-learning">General Photography Learning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="md:col-span-2">
                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold text-lg animate-glow"
                    disabled={auditMutation.isPending}
                    data-testid="button-submit-audit"
                  >
                    {auditMutation.isPending ? "Submitting..." : "Get My Free Photography Guide"}
                  </Button>
                </div>
              </form>
              
              <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Check className="text-primary mr-2" size={16} />
                  No spam, ever
                </div>
                <div className="flex items-center">
                  <Check className="text-primary mr-2" size={16} />
                  Professional tips included
                </div>
                <div className="flex items-center">
                  <Check className="text-primary mr-2" size={16} />
                  Instant download
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-8">
            <p className="text-lg mb-4">Plus, download our free resources:</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground" data-testid="button-photography-guide">
                <Download className="mr-2" size={16} />
                Photography Lighting Guide
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground" data-testid="button-website-checklist">
                <Download className="mr-2" size={16} />
                Portrait Posing Tips
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
