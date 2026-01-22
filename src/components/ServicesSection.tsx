import { motion } from 'framer-motion';
import { TrendingUp, Shield, Target, BarChart3, ArrowRight, Sparkles } from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: 'Financial Planning',
    description: 'Comprehensive financial strategies tailored to your goals for sustainable growth and wealth creation.',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Identify, assess, and mitigate risks to protect your business and investments from uncertainties.',
    gradient: 'from-blue-500/20 to-indigo-500/20',
  },
  {
    icon: Target,
    title: 'Business Strategy',
    description: 'Data-driven strategies to scale your business, optimize operations, and maximize profitability.',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    icon: BarChart3,
    title: 'Market Analysis',
    description: 'In-depth market research and analysis to identify opportunities and stay ahead of competition.',
    gradient: 'from-orange-500/20 to-amber-500/20',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-28 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/3 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-navy/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-gold font-medium text-sm tracking-wide">Our Expertise</span>
          </motion.div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Premium <span className="text-gradient-gold">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-light">
            Delivering world-class advisory services that drive exceptional results and create lasting value.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="premium-card h-full p-8 rounded-2xl bg-card border border-border hover:border-gold/40 transition-all duration-500">
                {/* Icon with gradient background */}
                <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-navy to-navy-light opacity-90" />
                  <service.icon className="relative w-8 h-8 text-gold" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                  {service.description}
                </p>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-gold font-medium text-sm group/link"
                >
                  <span className="relative">
                    Learn More
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-gold group-hover/link:w-full transition-all duration-300" />
                  </span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
