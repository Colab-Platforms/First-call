import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowRight, TrendingUp, Shield, Users, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';
import { useRef } from 'react';

const stats = [
  { icon: TrendingUp, value: '500+', label: 'Successful Projects' },
  { icon: Shield, value: '10+', label: 'Years Experience' },
  { icon: Users, value: '300+', label: 'Happy Clients' },
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
};

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background Image */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: backgroundY }}
      >
        <img
          src={heroBg}
          alt="Professional advisory background"
          className="w-full h-[120%] object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/98 via-navy-dark/90 to-navy-dark/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-navy-dark/50" />
      </motion.div>

      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-royal/20 via-royal/5 to-transparent rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-radial from-silver/15 via-silver/5 to-transparent rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-royal-light/10 to-transparent rounded-full blur-3xl" 
        />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-[15%] w-20 h-20 rounded-2xl bg-gradient-to-br from-silver/20 to-silver/5 backdrop-blur-sm border border-silver/20 flex items-center justify-center"
        >
          <Star className="w-8 h-8 text-silver/60" />
        </motion.div>
        <motion.div
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-32 right-[25%] w-16 h-16 rounded-xl bg-gradient-to-br from-royal/20 to-royal/5 backdrop-blur-sm border border-royal/20"
        />
        <motion.div
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 left-[10%] w-12 h-12 rounded-lg bg-gradient-to-br from-silver/15 to-transparent backdrop-blur-sm border border-silver/10"
        />
      </div>

      {/* Animated particles with trails */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.7 ? '3px' : '2px',
              height: Math.random() > 0.7 ? '3px' : '2px',
              background: Math.random() > 0.5 
                ? 'linear-gradient(135deg, hsl(270 60% 60%), hsl(240 15% 78%))' 
                : 'hsl(240 15% 78% / 0.5)',
              boxShadow: '0 0 10px hsl(270 60% 60% / 0.3)'
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content with Parallax */}
      <motion.div 
        className="container mx-auto px-4 lg:px-8 relative z-10 py-24 pt-32"
        style={{ y: textY, opacity }}
      >
        <motion.div 
          className="max-w-4xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Premium Badge */}
          <motion.div 
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-silver/30 mb-8 shadow-gold-glow group hover:border-silver/50 transition-all duration-500 cursor-default"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-silver" />
            </motion.div>
            <span className="text-silver text-sm font-semibold tracking-wide">Trusted by 300+ Elite Businesses</span>
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-royal to-silver animate-pulse" />
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={fadeUpVariant}
            className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6"
          >
            Expert Guidance for
            <br />
            <span className="relative inline-block">
              <motion.span 
                className="text-gradient-gold"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Exceptional Growth
              </motion.span>
              <motion.span 
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-royal via-silver to-transparent rounded-full"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
              />
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p 
            variants={fadeUpVariant}
            className="text-lg md:text-xl text-primary-foreground/70 mb-12 max-w-2xl leading-relaxed font-light"
          >
            Transform complex challenges into strategic opportunities. 
            <span className="text-primary-foreground font-medium"> Your journey to financial excellence starts here.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={fadeUpVariant}
            className="flex flex-col sm:flex-row gap-4 mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="advisory" size="xl" className="group shadow-gold-intense relative overflow-hidden">
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 flex items-center">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="advisoryOutline" size="xl" className="backdrop-blur-sm hover:bg-primary-foreground/10 relative group">
                <span className="relative z-10">Learn More</span>
                <motion.span
                  className="absolute inset-0 rounded-md border-2 border-silver/50"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </motion.div>
          </motion.div>

          {/* Premium Stats */}
          <motion.div
            variants={fadeUpVariant}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <motion.div 
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-royal/20 to-silver/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="relative flex items-center gap-4 p-6 rounded-2xl glass border border-primary-foreground/10 hover:border-silver/40 transition-all duration-500 overflow-hidden">
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                  />
                  <motion.div 
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-royal/30 to-silver/10 flex items-center justify-center border border-silver/20 group-hover:border-silver/40 transition-colors relative"
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <stat.icon className="w-7 h-7 text-silver" />
                  </motion.div>
                  <div>
                    <motion.p 
                      className="font-display text-3xl font-bold text-primary-foreground tracking-tight"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + index * 0.1 }}
                    >
                      {stat.value}
                    </motion.p>
                    <p className="text-primary-foreground/50 text-sm font-medium">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 cursor-pointer group"
        >
          <span className="text-primary-foreground/40 text-xs tracking-widest uppercase group-hover:text-silver/60 transition-colors">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/20 group-hover:border-silver/40 transition-colors flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-3 rounded-full bg-gradient-to-b from-silver to-royal"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
    </section>
  );
};

export default HeroSection;