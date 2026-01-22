import { motion } from 'framer-motion';
import { TrendingUp, Shield, Target, BarChart3, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: 'Financial Planning',
    description: 'Comprehensive financial strategies tailored to your goals for sustainable growth and wealth creation.',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Identify, assess, and mitigate risks to protect your business and investments from uncertainties.',
  },
  {
    icon: Target,
    title: 'Business Strategy',
    description: 'Data-driven strategies to scale your business, optimize operations, and maximize profitability.',
  },
  {
    icon: BarChart3,
    title: 'Market Analysis',
    description: 'In-depth market research and analysis to identify opportunities and stay ahead of competition.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-medium text-sm tracking-widest uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What We Do
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Delivering expert advisory services that drive results and create lasting value for your business.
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
              <div className="h-full p-8 rounded-2xl bg-card border border-border hover:border-gold/30 transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy to-navy-light flex items-center justify-center mb-6 group-hover:from-gold group-hover:to-gold-dark transition-all duration-500">
                  <service.icon className="w-7 h-7 text-gold group-hover:text-navy-dark transition-colors duration-500" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-gold font-medium text-sm group-hover:gap-2 transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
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
