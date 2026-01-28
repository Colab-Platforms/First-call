import { motion } from 'framer-motion';
import { ArrowLeft, Phone, Mail, Target, TrendingUp, Shield, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const AdvisoryLegal = () => {
  const navigate = useNavigate();

  const services = [
    {
      id: 1,
      icon: TrendingUp,
      title: 'Taxation Advisory',
      description: 'Comprehensive tax planning and advisory services for optimal tax efficiency.',
      slug: 'taxation-advisory'
    },
    {
      id: 2,
      icon: Shield,
      title: 'Transaction Advisory',
      description: 'Expert advisory for complex business transactions and strategic decisions.',
      slug: 'transaction-advisory'
    },
    {
      id: 3,
      icon: Target,
      title: 'SEBI Regulations Advisory',
      description: 'SEBI compliance and regulatory advisory services for capital market participants.',
      slug: 'sebi-regulations-advisory'
    },
    {
      id: 4,
      icon: BarChart3,
      title: 'Foreign Exchange Laws (FEMA)',
      description: 'FEMA compliance and foreign exchange advisory for cross-border transactions.',
      slug: 'foreign-exchange-laws-fema'
    },
    {
      id: 5,
      icon: TrendingUp,
      title: 'SEBI Notices & Appeals before SAT',
      description: 'SEBI notice handling and SAT appeal representation for regulatory disputes.',
      slug: 'sebi-notices-appeals-sat'
    },
    {
      id: 6,
      icon: Shield,
      title: 'Compounding of Offences',
      description: 'Compounding applications for regulatory offences and violation resolution.',
      slug: 'compounding-of-offences'
    },
    {
      id: 7,
      icon: Target,
      title: 'Income Tax Litigations',
      description: 'Income tax litigation and dispute resolution services for complex tax matters.',
      slug: 'income-tax-litigations'
    },
    {
      id: 8,
      icon: BarChart3,
      title: 'Forensic Audit',
      description: 'Forensic audit and investigation services to detect fraud and irregularities.',
      slug: 'forensic-audit'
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
                <Target className="w-8 h-8 text-navy-dark" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground">
                Advisory & Legal Services
              </h1>
            </div>
            <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Expert legal and advisory services for complex business matters, regulatory compliance, and strategic decision-making.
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

      <section className="py-20 bg-gradient-to-br from-navy-dark via-navy to-navy-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Our Advisory & Legal Services
            </h2>
            <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
              Comprehensive legal and advisory solutions to navigate complex regulatory landscapes and make informed business decisions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50, rotateX: -15 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.1 * index,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                  whileHover={{ 
                    y: -10,
                    rotateX: 5,
                    rotateY: 5,
                    scale: 1.02,
                    transition: { duration: 0.3 }
                  }}
                  onClick={() => handleServiceClick(service.slug)}
                  className="group relative cursor-pointer perspective-1000"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* 3D Card Container */}
                  <div
                    className="
                      relative h-full rounded-3xl p-8 overflow-hidden
                      backdrop-blur-2xl backdrop-saturate-200
                      border border-purple-400/30
                      shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_0_1px_rgba(147,51,234,0.1)]
                      transition-all duration-500 ease-out
                      hover:border-purple-400/60
                      hover:shadow-[0_20px_60px_rgba(147,51,234,0.4),0_8px_32px_rgba(0,0,0,0.4),0_0_0_1px_rgba(147,51,234,0.3)]
                      transform-gpu
                    "
                    style={{
                      background: `
                        linear-gradient(135deg, 
                          rgba(15, 23, 42, 0.95) 0%, 
                          rgba(30, 41, 59, 0.9) 25%,
                          rgba(51, 65, 85, 0.85) 50%,
                          rgba(30, 41, 59, 0.9) 75%,
                          rgba(15, 23, 42, 0.95) 100%
                        ),
                        radial-gradient(circle at 20% 80%, rgba(147,51,234,0.15) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(192,192,192,0.08) 0%, transparent 50%),
                        radial-gradient(circle at 40% 40%, rgba(168,85,247,0.06) 0%, transparent 50%)
                      `,
                      boxShadow: `
                        inset 0 1px 0 rgba(192, 192, 192, 0.1),
                        inset 0 -1px 0 rgba(0, 0, 0, 0.2),
                        0 0 0 1px rgba(147, 51, 234, 0.1)
                      `
                    }}
                  >
                    {/* Animated Background Orbs */}
                    <div className="absolute inset-0 overflow-hidden">
                      <motion.div
                        className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-xl"
                        style={{
                          background: `
                            radial-gradient(circle, 
                              rgba(147,51,234,0.3) 0%, 
                              rgba(147,51,234,0.15) 40%, 
                              transparent 70%
                            )
                          `
                        }}
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.4, 0.7, 0.4],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      <motion.div
                        className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full blur-xl"
                        style={{
                          background: `
                            radial-gradient(circle, 
                              rgba(192,192,192,0.25) 0%, 
                              rgba(192,192,192,0.1) 40%, 
                              transparent 70%
                            )
                          `
                        }}
                        animate={{
                          scale: [1.2, 1, 1.2],
                          opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1
                        }}
                      />
                      <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full blur-lg"
                        style={{
                          background: `
                            radial-gradient(circle, 
                              rgba(168,85,247,0.2) 0%, 
                              rgba(168,85,247,0.08) 40%, 
                              transparent 70%
                            )
                          `
                        }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 2
                        }}
                      />
                    </div>

                    {/* Premium Glass Reflection */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `
                          linear-gradient(135deg, 
                            rgba(192, 192, 192, 0.15) 0%, 
                            rgba(147, 51, 234, 0.1) 25%,
                            transparent 50%, 
                            rgba(168, 85, 247, 0.05) 75%,
                            rgba(192, 192, 192, 0.08) 100%
                          )
                        `
                      }}
                    />
                    
                    {/* Enhanced Shimmer Effect */}
                    <div 
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12"
                      style={{
                        background: `
                          linear-gradient(90deg, 
                            transparent 0%, 
                            rgba(192, 192, 192, 0.1) 25%,
                            rgba(147, 51, 234, 0.2) 50%,
                            rgba(192, 192, 192, 0.1) 75%,
                            transparent 100%
                          )
                        `
                      }}
                    />

                    {/* Icon Container with 3D Effect */}
                    <motion.div
                      className="relative z-10 mb-6"
                      whileHover={{ 
                        rotateY: 15,
                        rotateX: -10,
                        transition: { duration: 0.3 }
                      }}
                    >
                      <div
                        className="
                          w-20 h-20 rounded-2xl
                          flex items-center justify-center
                          border border-purple-400/40
                          shadow-[0_8px_24px_rgba(147,51,234,0.3),inset_0_1px_0_rgba(192,192,192,0.2)]
                          group-hover:shadow-[0_12px_32px_rgba(147,51,234,0.5),inset_0_1px_0_rgba(192,192,192,0.3)]
                          transition-all duration-500
                          backdrop-blur-sm
                        "
                        style={{
                          background: `
                            linear-gradient(135deg, 
                              rgba(147,51,234,0.4) 0%, 
                              rgba(147,51,234,0.25) 25%,
                              rgba(147,51,234,0.15) 50%,
                              rgba(147,51,234,0.25) 75%,
                              rgba(147,51,234,0.35) 100%
                            ),
                            radial-gradient(circle at 30% 30%, rgba(192,192,192,0.25) 0%, transparent 70%),
                            radial-gradient(circle at 70% 70%, rgba(147,51,234,0.2) 0%, transparent 50%)
                          `,
                          boxShadow: `
                            inset 0 1px 0 rgba(192, 192, 192, 0.2),
                            inset 0 -1px 0 rgba(0, 0, 0, 0.1),
                            0 0 0 1px rgba(147, 51, 234, 0.3)
                          `
                        }}
                      >
                        <Icon className="w-10 h-10 text-purple-300 group-hover:text-silver drop-shadow-[0_2px_8px_rgba(147,51,234,0.5)]" />
                      </div>
                    </motion.div>

                    {/* Content with Staggered Animation */}
                    <div className="relative z-10">
                      <motion.h3
                        className="
                          font-display text-xl font-bold mb-4
                          text-white group-hover:text-purple-300 
                          transition-colors duration-300
                          drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]
                        "
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        {service.title}
                      </motion.h3>

                      <motion.p 
                        className="text-slate-300 group-hover:text-slate-200 leading-relaxed mb-6 text-sm transition-colors duration-300"
                        whileHover={{ x: 3 }}
                        transition={{ duration: 0.2, delay: 0.05 }}
                      >
                        {service.description}
                      </motion.p>

                      {/* Enhanced CTA */}
                      <motion.div 
                        className="flex items-center text-purple-400 group-hover:text-purple-300 font-medium text-sm transition-colors duration-300"
                        whileHover={{ x: 8 }}
                        transition={{ duration: 0.2, delay: 0.1 }}
                      >
                        <span className="mr-2">Learn More</span>
                        <motion.div
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <ArrowLeft className="w-4 h-4 rotate-180" />
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Premium Bottom Glow */}
                    <div 
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `
                          linear-gradient(90deg, 
                            transparent 0%, 
                            rgba(147,51,234,0.6) 25%,
                            rgba(147,51,234,0.8) 50%,
                            rgba(147,51,234,0.6) 75%,
                            transparent 100%
                          )
                        `,
                        boxShadow: '0 0 8px rgba(147,51,234,0.4)'
                      }}
                    />
                  </div>

                  {/* Enhanced 3D Shadow */}
                  <div 
                    className="absolute inset-0 rounded-3xl -z-10 translate-y-2 translate-x-1 group-hover:translate-y-4 group-hover:translate-x-2 transition-transform duration-300"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 100%)',
                      filter: 'blur(12px)' 
                    }}
                  />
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
              Need Advisory & Legal Support?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Contact our advisory and legal experts today for comprehensive solutions to your business challenges.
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

export default AdvisoryLegal;