import { motion } from 'framer-motion';
import { ArrowLeft, Phone, Mail, Shield, TrendingUp, Target, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Compliance = () => {
  const navigate = useNavigate();

  const services = [
    { 
      id: 1, 
      icon: TrendingUp, 
      title: 'Listed Company Compliances', 
      description: 'Complete compliance solutions for listed companies to meet SEBI and stock exchange requirements.',
      slug: 'listed-company-compliances'
    },
    { 
      id: 2, 
      icon: Shield, 
      title: 'Unlisted Company Compliances', 
      description: 'Regulatory compliance for unlisted companies to meet Companies Act and ROC requirements.',
      slug: 'unlisted-company-compliances'
    },
    { 
      id: 3, 
      icon: Target, 
      title: 'NBFC Compliance', 
      description: 'NBFC regulatory compliance and RBI requirements management for non-banking financial companies.',
      slug: 'nbfc-compliance'
    },
    { 
      id: 4, 
      icon: BarChart3, 
      title: 'Due Diligence', 
      description: 'Comprehensive due diligence and compliance audit services for informed business decisions.',
      slug: 'due-diligence-compliance'
    },
  ];

  const handleServiceClick = (slug: string) => {
    navigate(`/services/${slug}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-navy-dark via-navy to-navy-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                <Shield className="w-8 h-8 text-navy-dark" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground">
                Compliance Services
              </h1>
            </div>
            <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Comprehensive compliance solutions for all business types to ensure regulatory adherence and operational excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="advisory" size="lg">
                <Phone className="w-5 h-5 mr-2" />
                Get Started Today
              </Button>
              <Button variant="outline" size="lg">
                <Mail className="w-5 h-5 mr-2" />
                Request Information
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Compliance Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              End-to-end compliance management to keep your business aligned with regulatory requirements and industry standards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  onClick={() => handleServiceClick(service.slug)}
                  className="group relative cursor-pointer"
                >
                  {/* Frosted Card */}
                  <div
                    className="
                      relative h-full rounded-2xl p-8 overflow-hidden
                      bg-white/5 backdrop-blur-xl backdrop-saturate-150 backdrop-brightness-90
                      border border-border/40
                      transition-all duration-500
                      hover:border-gold/40
                      hover:scale-[1.03]
                      hover:shadow-[0_0_60px_rgba(212,175,55,0.15)]
                    "
                  >
                    {/* Glass sheen */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Icon */}
                    <div
                      className="
                        relative z-10 w-16 h-16 rounded-2xl mb-6
                        flex items-center justify-center
                        bg-gradient-to-br from-gold/25 to-gold/5
                        border border-gold/20
                        group-hover:scale-110 transition-transform duration-500
                      "
                    >
                      <Icon className="w-8 h-8 text-gold" />
                    </div>

                    {/* Content */}
                    <h3
                      className="
                        relative z-10 font-display text-xl font-bold text-foreground mb-3
                        group-hover:text-gold transition-colors duration-300
                      "
                    >
                      {service.title}
                    </h3>

                    <p className="relative z-10 text-muted-foreground leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* CTA */}
                    <div className="relative z-10 flex items-center text-gold font-medium group-hover:translate-x-2 transition-transform">
                      Learn More
                      <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-navy-dark to-navy">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Need Compliance Support?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Contact our compliance experts today for comprehensive regulatory solutions and peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="advisory" size="lg">
                <Phone className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/')}>
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Compliance;