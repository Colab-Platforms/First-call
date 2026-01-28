import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Shield, Target, BarChart3, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const services = [
  {
    id: 1,
    icon: Target,
    title: 'Advisory & Legal',
    description:
      'Expert legal and advisory services for complex business matters, regulatory compliance, and strategic decision-making.',
    gradient: 'from-royal/30 to-royal-light/20',
    iconBg: 'from-royal/40 to-royal-light/20',
    slug: 'advisory-legal',
  },
  {
    id: 2,
    icon: Shield,
    title: 'Compliance',
    description:
      'Comprehensive compliance solutions for all business types to ensure regulatory adherence and operational excellence.',
    gradient: 'from-silver/30 to-silver-light/20',
    iconBg: 'from-silver/40 to-silver-light/20',
    slug: 'compliance',
  },
  {
    id: 3,
    icon: TrendingUp,
    title: 'M&A Services',
    description:
      'Expert M&A and transaction advisory services for strategic business combinations and value creation.',
    gradient: 'from-royal-dark/30 to-royal/20',
    iconBg: 'from-royal-dark/40 to-royal/20',
    slug: 'ma-services',
  },
  {
    id: 4,
    icon: BarChart3,
    title: 'Fundraising & Investment',
    description:
      'Comprehensive fundraising and investment advisory solutions for global capital market access and strategic growth.',
    gradient: 'from-silver-dark/30 to-silver/20',
    iconBg: 'from-silver-dark/40 to-silver/20',
    slug: 'fundraising-investment',
  },
  {
    id: 5,
    icon: BarChart3,
    title: 'Corporate Restructuring',
    description:
      'Strategic restructuring solutions for organizational efficiency, value optimization, and business transformation.',
    gradient: 'from-royal-light/30 to-silver/20',
    iconBg: 'from-royal-light/40 to-silver/20',
    slug: 'corporate-restructuring',
  },
];

const CarouselCard = ({ item, offset, isActive, onClick, onNavigate }) => {
  const Icon = item.icon;

  const handleClick = () => {
    onClick();
    if (isActive && onNavigate) {
      onNavigate(item.slug);
    }
  };

  const getTransformStyle = () => {
    if (offset === 0) return { 
      x: 0, 
      z: 320, 
      rotateY: 0, 
      scale: 1, 
      opacity: 1 
    };
    if (offset === -1) return { 
      x: '-42%', 
      z: 40, 
      rotateY: 28, 
      scale: 0.9, 
      opacity: 0.7 
    };
    if (offset === 1) return { 
      x: '42%', 
      z: 40, 
      rotateY: -28, 
      scale: 0.9, 
      opacity: 0.7 
    };
    if (offset < -1) return { 
      x: '-80%', 
      z: -300, 
      rotateY: 45, 
      scale: 0.75, 
      opacity: 0.3 
    };
    return { 
      x: '80%', 
      z: -300, 
      rotateY: -45, 
      scale: 0.75, 
      opacity: 0.3 
    };
  };

  const style = getTransformStyle();

  return (
    <motion.div
      onClick={handleClick}
      className="absolute w-[320px] md:w-[360px] h-[480px] cursor-pointer"
      initial={false}
      animate={{
        x: style.x,
        z: style.z,
        rotateY: style.rotateY,
        scale: style.scale,
        opacity: style.opacity,
      }}
      transition={{
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      style={{
        transformStyle: 'preserve-3d',
        zIndex: isActive ? 30 : offset === -1 || offset === 1 ? 20 : 10,
      }}
      whileHover={isActive ? { scale: 1.02, y: -5 } : {}}
    >
      <motion.div 
        className={`
          h-full rounded-[32px] overflow-hidden
          bg-gradient-to-br ${item.gradient}
          backdrop-blur-2xl border border-white/20
          relative
        `}
        animate={isActive ? {
          boxShadow: [
            '0 0 60px rgba(139, 92, 246, 0.2), 0 0 120px rgba(139, 92, 246, 0.1)',
            '0 0 80px rgba(139, 92, 246, 0.3), 0 0 160px rgba(139, 92, 246, 0.15)',
            '0 0 60px rgba(139, 92, 246, 0.2), 0 0 120px rgba(139, 92, 246, 0.1)',
          ]
        } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Animated gradient overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"
          animate={isActive ? { opacity: [0.5, 0.8, 0.5] } : { opacity: 0.3 }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full"
          animate={isActive ? { x: ['−100%', '200%'] } : {}}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        />

        <div className="relative h-full p-8 flex flex-col">
          {/* Icon */}
          <motion.div 
            className={`mb-6 p-4 rounded-2xl bg-gradient-to-br ${item.iconBg} backdrop-blur-sm w-fit border border-white/20`}
            whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
          </motion.div>

          {/* Title */}
          <motion.h3 
            className="text-2xl font-display font-semibold mb-4 text-white"
            animate={isActive ? { 
              textShadow: ['0 0 20px rgba(255,255,255,0)', '0 0 20px rgba(255,255,255,0.3)', '0 0 20px rgba(255,255,255,0)']
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {item.title}
          </motion.h3>

          {/* Description */}
          <p className="text-sm text-white/75 leading-relaxed flex-grow">
            {item.description}
          </p>

          {/* CTA Button */}
          <AnimatePresence>
            {isActive && (
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-silver-light group"
              >
                <span className="relative">
                  Explore Service
                  <motion.span 
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-royal-light to-silver"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  />
                </span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight size={16} />
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-full" />
      </motion.div>
    </motion.div>
  );
};

export default function Carousel3D() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef(null);
  const navigate = useNavigate();
  const total = services.length;

  const offsetFromActive = (index) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleNavigate = (slug: string) => {
    navigate(`/${slug}`);
  };

  const goToPrev = () => setActive((prev) => (prev - 1 + total) % total);
  const goToNext = () => setActive((prev) => (prev + 1) % total);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [total]);

  return (
    <section
      className="relative min-h-screen bg-gradient-to-b from-background via-navy-dark to-background text-white flex flex-col items-center justify-center overflow-hidden py-20"
      style={{ perspective: '2200px' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-radial from-royal/20 to-transparent rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-gradient-radial from-silver/15 to-transparent rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>

      {/* Header */}
      <motion.div 
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.span 
          className="inline-block text-silver/60 text-sm tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          What We Offer
        </motion.span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
          <span className="text-gradient-gold">Our Advisory</span>{' '}
          <span className="text-white">Services</span>
        </h2>
        <p className="text-white/60 max-w-xl mx-auto text-lg">
          High-impact corporate, financial, and strategic solutions crafted for long-term growth.
        </p>
      </motion.div>

      {/* Carousel */}
      <div
        className="relative w-full h-[540px] flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
        onMouseEnter={() => clearInterval(intervalRef.current)}
        onMouseLeave={() =>
          (intervalRef.current = setInterval(
            () => setActive((p) => (p + 1) % total),
            5000
          ))
        }
      >
        {services.map((item, index) => {
          const offset = offsetFromActive(index);
          return (
            <CarouselCard
              key={item.id}
              item={item}
              offset={offset}
              isActive={offset === 0}
              onClick={() => setActive(index)}
              onNavigate={handleNavigate}
            />
          );
        })}
      </div>

      {/* Navigation Controls */}
      <motion.div 
        className="flex items-center gap-6 mt-8 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.button
          onClick={goToPrev}
          className="w-12 h-12 rounded-full glass border border-silver/30 flex items-center justify-center text-white hover:border-silver/50 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        {/* Dots indicator */}
        <div className="flex gap-2">
          {services.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActive(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === active 
                  ? 'w-8 bg-gradient-to-r from-royal to-silver' 
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        <motion.button
          onClick={goToNext}
          className="w-12 h-12 rounded-full glass border border-silver/30 flex items-center justify-center text-white hover:border-silver/50 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
