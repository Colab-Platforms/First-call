import { motion } from 'framer-motion';
import { Award, Users, Clock, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: '10+ Years Experience',
    description: 'A decade of industry expertise serving clients across diverse sectors.',
  },
  {
    icon: Users,
    title: 'Tailored Solutions',
    description: 'Personalized advice and strategies crafted specifically for each client.',
  },
  {
    icon: CheckCircle2,
    title: '500+ Successful Projects',
    description: 'Proven track record of delivering results that exceed expectations.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance to address your concerns whenever needed.',
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 bg-navy-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold font-medium text-sm tracking-widest uppercase mb-4 block">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Your Trusted Partner in{' '}
              <span className="text-gradient-gold">Financial Success</span>
            </h2>
            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-8">
              At First Call Advisory, we combine deep industry knowledge with personalized attention 
              to deliver solutions that drive real results. Our commitment to excellence has made us 
              a trusted partner for businesses and individuals alike.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 rounded-full bg-gold/10 border border-gold/30">
                <span className="text-gold text-sm font-medium">Certified Advisors</span>
              </div>
              <div className="px-4 py-2 rounded-full bg-gold/10 border border-gold/30">
                <span className="text-gold text-sm font-medium">100% Confidential</span>
              </div>
              <div className="px-4 py-2 rounded-full bg-gold/10 border border-gold/30">
                <span className="text-gold text-sm font-medium">Results Driven</span>
              </div>
            </div>
          </motion.div>

          {/* Right - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-navy-light/30 backdrop-blur-sm border border-navy-light/20 hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-lg font-semibold text-primary-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
