import { motion } from 'framer-motion';
import { Star, Quote, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'CEO, TechVentures India',
    content: 'First Call Advisory helped us scale our business by 40%. Their strategic insights and hands-on approach made all the difference.',
    rating: 5,
    image: 'RS',
  },
  {
    name: 'Priya Mehta',
    role: 'Founder, GreenGrow Solutions',
    content: 'The team at First Call truly understands our business needs. Their financial planning expertise saved us lakhs in potential losses.',
    rating: 5,
    image: 'PM',
  },
  {
    name: 'Amit Patel',
    role: 'Director, BuildRight Construction',
    content: 'Exceptional service and professional guidance. They helped us navigate through complex regulatory challenges with ease.',
    rating: 5,
    image: 'AP',
  },
];

const clientLogos = [
  'TechVentures',
  'GreenGrow',
  'BuildRight',
  'FinanceFirst',
  'GlobalTrade',
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-28 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      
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
            <span className="text-gold font-medium text-sm tracking-wide">Client Success Stories</span>
          </motion.div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What Our <span className="text-gradient-gold">Clients</span> Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-light">
            Don't just take our word for it. Here's what our valued clients have to say about working with us.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="premium-card h-full p-8 rounded-2xl bg-card border border-border hover:border-gold/40 transition-all duration-500">
                {/* Quote Icon */}
                <div className="absolute -top-5 left-8">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold via-gold-light to-gold-dark flex items-center justify-center shadow-gold-intense">
                    <Quote className="w-5 h-5 text-navy-dark" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-5 mt-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground/80 leading-relaxed mb-8 italic text-[15px]">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-navy via-navy-light to-navy flex items-center justify-center border-2 border-gold/30 shadow-lg">
                    <span className="text-gold font-semibold text-lg">
                      {testimonial.image}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-muted-foreground text-sm mb-10 uppercase tracking-[0.2em] font-medium">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-8 py-4 rounded-xl bg-card border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-300 group"
              >
                <span className="font-display text-xl font-semibold text-charcoal-light group-hover:text-gold transition-colors duration-300">
                  {logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
