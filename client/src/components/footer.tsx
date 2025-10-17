import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="text-3xl font-bold font-mono gradient-text mb-4">
              SJ Media Collective
            </div>
            <p className="text-muted-foreground mb-6 max-w-md" data-testid="footer-description">
              Visual storytelling meets technical excellence. We're the only agency that handles both your creative vision and digital foundation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors" data-testid="social-facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors" data-testid="social-instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors" data-testid="social-linkedin">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors" data-testid="social-youtube">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/services" data-testid="footer-link-web-dev"><span className="hover:text-primary transition-colors cursor-pointer">Web Development</span></Link></li>
              <li><Link href="/services" data-testid="footer-link-photography"><span className="hover:text-primary transition-colors cursor-pointer">Photography</span></Link></li>
              <li><Link href="/services" data-testid="footer-link-videography"><span className="hover:text-primary transition-colors cursor-pointer">Videography</span></Link></li>
              <li><Link href="/services" data-testid="footer-link-software-dev"><span className="hover:text-primary transition-colors cursor-pointer">Software Development</span></Link></li>
              <li><Link href="/services" data-testid="footer-link-brand-packages"><span className="hover:text-primary transition-colors cursor-pointer">Brand Packages</span></Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center">
                <Phone className="mr-2 text-primary" size={16} />
                <a href="tel:+19527373551" className="hover:text-primary transition-colors" data-testid="footer-phone">(952) 737-3551</a>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 text-primary" size={16} />
                <a href="mailto:hello@sjmediacollective.com" className="hover:text-primary transition-colors" data-testid="footer-email">hello@sjmediacollective.com</a>
              </li>
              <li className="flex items-start">
                <MapPin className="mr-2 text-primary mt-1" size={16} />
                <span>Nationwide Service<br />Remote & On-Site</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="text-muted-foreground text-sm" data-testid="footer-copyright">
            © 2025 SJ Media Collective. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-muted-foreground mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors" data-testid="footer-privacy">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors" data-testid="footer-terms">Terms of Service</a>
            <a href="/sitemap.xml" className="hover:text-primary transition-colors" data-testid="footer-sitemap">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
