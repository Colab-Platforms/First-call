import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  return (
    <footer id="contact" className="bg-navy-dark pt-20 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                <span className="font-display font-bold text-navy-dark text-xl">FC</span>
              </div>
              <span className="font-display text-xl font-semibold text-primary-foreground">
                First Call Advisory
              </span>
            </div>
            <p className="text-primary-foreground/60 leading-relaxed mb-6">
              Your trusted partner for expert financial guidance and business growth strategies.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-navy-light/30 flex items-center justify-center text-primary-foreground/60 hover:bg-gold hover:text-navy-dark transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-navy-light/30 flex items-center justify-center text-primary-foreground/60 hover:bg-gold hover:text-navy-dark transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-navy-light/30 flex items-center justify-center text-primary-foreground/60 hover:bg-gold hover:text-navy-dark transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-primary-foreground mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {['Home', 'Services', 'About Us', 'Case Studies', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    className="text-primary-foreground/60 hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold text-primary-foreground mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="text-primary-foreground">+91 98765 43210</p>
                  <p className="text-primary-foreground/60 text-sm">Mon-Sat, 9am-6pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="text-primary-foreground">info@firstcalladvisory.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="text-primary-foreground/60">
                    123 Business Park, Sector 5,<br />
                    Mumbai, Maharashtra 400001
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-lg font-semibold text-primary-foreground mb-6">
              Newsletter
            </h3>
            <p className="text-primary-foreground/60 mb-4">
              Subscribe to get the latest insights and updates.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-navy-light/30 border-navy-light/30 text-primary-foreground placeholder:text-primary-foreground/40"
              />
              <Button variant="advisory" size="icon">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-navy-light/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © 2024 First Call Advisory. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-primary-foreground/50 hover:text-gold text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/50 hover:text-gold text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
