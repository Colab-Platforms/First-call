import { motion } from 'framer-motion';
import { Award, Users, Clock, CheckCircle2, Crown } from 'lucide-react';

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
    <section id="about" className="py-28 bg-premium-gradient relative overflow-hidden">
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Decorative glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-gold/3 rounded-full blur-2xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold/30 mb-6">
              <Crown className="w-4 h-4 text-gold" />
              <span className="text-gold font-medium text-sm tracking-wide">Why Choose Us</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Your Trusted Partner in{' '}
              <span className="relative inline-block">
                <span className="text-gradient-gold">Financial Excellence</span>
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-gold via-gold-light to-transparent rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </span>
            </h2>

            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-10 font-light">
              At First Call Advisory, we combine deep industry knowledge with personalized attention
              to deliver solutions that drive real results. Our commitment to excellence has made us
              a trusted partner for businesses and individuals alike.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              {['Certified Advisors', '100% Confidential', 'Results Driven'].map((badge, index) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="px-5 py-2.5 rounded-full glass border border-gold/30 hover:border-gold/50 transition-colors cursor-default"
                >
                  <span className="text-gold text-sm font-semibold">{badge}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Features Grid */}
          {/* Right - Features Grid (Frosted Premium Cards) */}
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
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                {/* Frosted Card */}
                <div className="relative h-full rounded-2xl p-6 overflow-hidden 
        bg-white/5 backdrop-blur-xl backdrop-saturate-150 backdrop-brightness-90
        border border-primary-foreground/10
        hover:border-gold/40
        transition-all duration-500
        hover:scale-[1.03]
        hover:shadow-[0_0_60px_rgba(212,175,55,0.15)]"
                >
                  {/* Subtle gradient sheen */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <div className="relative z-10 w-14 h-14 rounded-xl mb-5
          flex items-center justify-center
          bg-gradient-to-br from-gold/25 to-gold/5
          border border-gold/20
          group-hover:scale-110 transition-transform duration-500"
                  >
                    <feature.icon className="w-7 h-7 text-gold" />
                  </div>

                  {/* Content */}
                  <h3 className="relative z-10 font-display text-lg font-semibold text-primary-foreground mb-2
          group-hover:text-gold transition-colors duration-300"
                  >
                    {feature.title}
                  </h3>

                  <p className="relative z-10 text-primary-foreground/60 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
