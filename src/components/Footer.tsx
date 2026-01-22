import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer id="contact" className="relative bg-premium-gradient pt-24 pb-8 overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      
      {/* Background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Premium CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 pb-16 border-b border-primary-foreground/10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold/30 mb-6">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-gold font-medium text-sm tracking-wide">Ready to Transform?</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Let's Build Your <span className="text-gradient-gold">Success Story</span>
          </h2>
          <p className="text-primary-foreground/60 text-lg max-w-xl mx-auto mb-8">
            Schedule a free consultation with our expert advisors today.
          </p>
          <Button variant="advisory" size="xl" className="shadow-gold-intense hover:scale-105 transition-all duration-300">
            <Phone className="w-5 h-5 mr-2" />
            Book Free Consultation
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold via-gold-light to-gold-dark flex items-center justify-center shadow-gold-glow">
                <span className="font-display font-bold text-navy-dark text-xl">FC</span>
              </div>
              <div>
                <span className="font-display text-lg font-semibold text-primary-foreground block">
                  First Call
                </span>
                <span className="font-display text-sm text-gold">
                  Advisory
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/60 leading-relaxed mb-6 text-sm">
              Your trusted partner for expert financial guidance and business growth strategies.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[Linkedin, Twitter, Facebook].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-11 h-11 rounded-xl glass border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:border-gold/50 hover:text-gold hover:shadow-gold-glow transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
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
                    className="text-primary-foreground/60 hover:text-gold transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold group-hover:w-3 transition-all duration-300" />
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
                <div className="w-10 h-10 rounded-lg glass border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-primary-foreground text-sm">+91 98765 43210</p>
                  <p className="text-primary-foreground/50 text-xs">Mon-Sat, 9am-6pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg glass border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-primary-foreground text-sm">info@firstcalladvisory.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg glass border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">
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
            <p className="text-primary-foreground/60 mb-4 text-sm">
              Subscribe to get the latest insights and exclusive updates.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="glass border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-gold/50"
              />
              <Button variant="advisory" size="icon" className="shadow-gold-glow flex-shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/40 text-sm">
              © 2024 First Call Advisory. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-primary-foreground/40 hover:text-gold text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/40 hover:text-gold text-sm transition-colors">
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
