import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';

const stats = [
  { icon: TrendingUp, value: '500+', label: 'Successful Projects' },
  { icon: Shield, value: '10+', label: 'Years Experience' },
  { icon: Users, value: '300+', label: 'Happy Clients' },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Professional advisory background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/85 to-navy-dark/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-16">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-8">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-gold text-sm font-medium">Trusted by 300+ businesses</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight mb-6">
              Expert Guidance for Your{' '}
              <span className="text-gradient-gold">Financial Growth</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl leading-relaxed">
              Hum aapko complex problems ke simple aur effective solutions provide karte hain. 
              Your first step to smarter decisions starts here.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Button variant="advisory" size="xl">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="advisoryOutline" size="xl">
                Learn More
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-12"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-navy-light/20 backdrop-blur-sm border border-navy-light/20"
              >
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-primary-foreground">{stat.value}</p>
                  <p className="text-primary-foreground/60 text-sm">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
