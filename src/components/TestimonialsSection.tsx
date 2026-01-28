import { motion } from "framer-motion";
import { Star, Quote, Sparkles, BadgeCheck } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "CEO, TechVentures India",
    content:
      "First Call Advisory helped us scale our business by 40%. Their strategic insights and execution were flawless.",
    rating: 5,
    initials: "RS",
  },
  {
    name: "Priya Mehta",
    role: "Founder, GreenGrow Solutions",
    content:
      "Their financial planning saved us lakhs. Clear thinking, honest advice, and excellent follow-through.",
    rating: 5,
    initials: "PM",
  },
  {
    name: "Amit Patel",
    role: "Director, BuildRight Construction",
    content:
      "They simplified complex regulatory challenges and gave us total confidence in our decisions.",
    rating: 5,
    initials: "AP",
  },
];

const TestimonialsModern = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-background">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gold/10 blur-3xl rounded-full" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-navy/20 blur-3xl rounded-full" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold">
              Trusted by Founders & Leaders
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Real Stories.{" "}
            <span className="text-gradient-gold">Real Impact.</span>
          </h2>

          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            We partner with ambitious businesses and help them make confident,
            high-impact decisions.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition-all duration-500 hover:border-gold/40 hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.35)]">
                
                {/* Quote icon */}
                <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/30" />

                {/* Rating */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-gold text-gold"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground/80 leading-relaxed mb-8">
                  “{t.content}”
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 mt-auto">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-navy font-semibold text-lg shadow-lg">
                      {t.initials}
                    </div>
                    <BadgeCheck className="absolute -bottom-1 -right-1 w-5 h-5 text-gold" />
                  </div>

                  <div>
                    <p className="font-semibold flex items-center gap-2">
                      {t.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsModern;
