import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Shield, Users, Sparkles } from 'lucide-react';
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Premium Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Professional advisory background"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/98 via-navy-dark/90 to-navy-dark/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-navy-dark/50" />
        
        {/* Premium decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gold/3 rounded-full blur-2xl" />
      </div>

      {/* Animated particles/dots */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-24 pt-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Premium Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-gold/30 mb-8 shadow-gold-glow"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-gold text-sm font-semibold tracking-wide">Trusted by 300+ Elite Businesses</span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6">
              Expert Guidance for
              <br />
              <span className="relative">
                <span className="text-gradient-gold">Exceptional Growth</span>
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-gold via-gold-light to-transparent rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-primary-foreground/70 mb-12 max-w-2xl leading-relaxed font-light">
              Transform complex challenges into strategic opportunities. 
              <span className="text-primary-foreground font-medium"> Your journey to financial excellence starts here.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <Button variant="advisory" size="xl" className="group shadow-gold-intense hover:scale-105 transition-all duration-300">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="advisoryOutline" size="xl" className="backdrop-blur-sm hover:bg-primary-foreground/10 transition-all duration-300">
                Learn More
              </Button>
            </div>
          </motion.div>

          {/* Premium Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="group relative"
              >
                <div className="flex items-center gap-4 p-5 rounded-2xl glass border border-primary-foreground/10 hover:border-gold/30 transition-all duration-500 hover:shadow-gold-glow">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center border border-gold/20 group-hover:border-gold/40 transition-colors">
                    <stat.icon className="w-7 h-7 text-gold" />
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-primary-foreground tracking-tight">{stat.value}</p>
                    <p className="text-primary-foreground/50 text-sm font-medium">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
