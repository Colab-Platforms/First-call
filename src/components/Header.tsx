import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown, TrendingUp, Shield, Target, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const navLinks = [
  // All items moved to dropdowns
];

const corporateRestructuringServices = [
  { id: 1, icon: TrendingUp, title: 'Merger & Amalgamation', description: 'Expert guidance on mergers and amalgamation processes.', slug: 'merger-amalgamation' },
  { id: 2, icon: Shield, title: 'Demerger', description: 'Strategic demerger planning and execution support.', slug: 'demerger' },
  { id: 3, icon: Target, title: 'Reduction of Capital', description: 'Capital reduction advisory and regulatory compliance.', slug: 'reduction-of-capital' },
  { id: 4, icon: BarChart3, title: 'Capital Restructuring', description: 'Comprehensive capital restructuring solutions.', slug: 'capital-restructuring' },
  { id: 5, icon: TrendingUp, title: 'Buyback of Shares', description: 'Share buyback planning and regulatory support.', slug: 'buyback-of-shares' },
  { id: 6, icon: Shield, title: 'Delisting', description: 'Delisting advisory and process management.', slug: 'delisting' },
];

const fundraisingInvestmentServices = [
  { id: 1, icon: TrendingUp, title: 'Foreign Direct Investment (FDI)', description: 'Complete FDI advisory and regulatory compliance support.', slug: 'foreign-direct-investment' },
  { id: 2, icon: Shield, title: 'Overseas Direct Investment (ODI)', description: 'ODI structuring and RBI approval assistance.', slug: 'overseas-direct-investment' },
  { id: 3, icon: Target, title: 'Preferential Allotment & Private Placement', description: 'Private placement and preferential allotment advisory.', slug: 'preferential-allotment-private-placement' },
  { id: 4, icon: BarChart3, title: 'ADR / GDR / FCCB Issues & ECB', description: 'International fundraising through ADR, GDR, FCCB and ECB.', slug: 'adr-gdr-fccb-ecb' },
  { id: 5, icon: TrendingUp, title: 'Public Issue / Rights Issue', description: 'IPO and rights issue planning and execution support.', slug: 'public-issue-rights-issue' },
];

const advisoryLegalServices = [
  { id: 1, icon: TrendingUp, title: 'Taxation Advisory', description: 'Comprehensive tax planning and advisory services.', slug: 'taxation-advisory' },
  { id: 2, icon: Shield, title: 'Transaction Advisory', description: 'Expert advisory for complex business transactions.', slug: 'transaction-advisory' },
  { id: 3, icon: Target, title: 'SEBI Regulations Advisory', description: 'SEBI compliance and regulatory advisory services.', slug: 'sebi-regulations-advisory' },
  { id: 4, icon: BarChart3, title: 'Foreign Exchange Laws (FEMA)', description: 'FEMA compliance and foreign exchange advisory.', slug: 'foreign-exchange-laws-fema' },
  { id: 5, icon: TrendingUp, title: 'SEBI Notices & Appeals before SAT', description: 'SEBI notice handling and SAT appeal representation.', slug: 'sebi-notices-appeals-sat' },
  { id: 6, icon: Shield, title: 'Compounding of Offences', description: 'Compounding applications for regulatory offences.', slug: 'compounding-of-offences' },
  { id: 7, icon: Target, title: 'Income Tax Litigations', description: 'Income tax litigation and dispute resolution.', slug: 'income-tax-litigations' },
  { id: 8, icon: BarChart3, title: 'Forensic Audit', description: 'Forensic audit and investigation services.', slug: 'forensic-audit' },
];

const complianceServices = [
  { id: 1, icon: TrendingUp, title: 'Listed Company Compliances', description: 'Complete compliance solutions for listed companies.', slug: 'listed-company-compliances' },
  { id: 2, icon: Shield, title: 'Unlisted Company Compliances', description: 'Regulatory compliance for unlisted companies.', slug: 'unlisted-company-compliances' },
  { id: 3, icon: Target, title: 'NBFC Compliance', description: 'NBFC regulatory compliance and RBI requirements.', slug: 'nbfc-compliance' },
  { id: 4, icon: BarChart3, title: 'Due Diligence', description: 'Comprehensive due diligence and compliance audit.', slug: 'due-diligence-compliance' },
];

const buyingSellingServices = [
  { id: 1, icon: TrendingUp, title: 'Takeovers', description: 'Strategic takeover advisory and execution support.', slug: 'takeovers' },
  { id: 2, icon: Shield, title: 'Mergers & Acquisitions', description: 'End-to-end M&A advisory and transaction support.', slug: 'mergers-acquisitions' },
  { id: 3, icon: Target, title: 'Business Valuation', description: 'Professional business valuation and assessment services.', slug: 'business-valuation' },
  { id: 4, icon: BarChart3, title: 'Exit Strategy Planning', description: 'Strategic exit planning and execution advisory.', slug: 'exit-strategy-planning' },
];

const services = [
  {
    id: 1, 
    icon: TrendingUp, 
    title: 'Accounting & Taxation', 
    description: 'Professional accounting and taxation services including bookkeeping, tax compliance, and returns filing.',
    slug: 'accounting-taxation'
  },
  {
    id: 2, 
    icon: Shield, 
    title: 'Listing Services', 
    description: 'Complete listing solutions for BSE/NSE direct listing and SME platform listings.',
    slug: 'listing-services'
  },
  {
    id: 3, 
    icon: TrendingUp, 
    title: 'Insolvency Services', 
    description: 'Professional insolvency and bankruptcy services including IBC proceedings and liquidation support.',
    slug: 'insolvency-services'
  },
  {
    id: 4, 
    icon: TrendingUp, 
    title: 'Revival of Companies', 
    description: 'Company revival services including restoration of struck-off companies and director disqualification removal.',
    slug: 'revival-of-companies'
  },
  {
    id: 5, 
    icon: TrendingUp, 
    title: 'Startup Services', 
    description: 'Comprehensive startup solutions including company incorporation and business setup for NRIs.',
    slug: 'startup-services'
  }
];

const ServiceDropdownItem = ({ service, onNavigate }) => {
  const Icon = service.icon;
  return (
    <div 
      className="group flex items-start gap-3 p-3 rounded-lg hover:bg-gold/5 transition cursor-pointer"
      onClick={() => onNavigate(service.slug)}
    >
      <div className="mt-1 bg-gold/10 rounded-md p-2">
        <Icon className="w-4 h-4 text-gold group-hover:text-gold-light" />
      </div>
      <div>
        <h4 className="text-sm font-medium text-primary-foreground group-hover:text-gold transition">
          {service.title}
        </h4>
        <p className="text-xs text-primary-foreground/60 leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [corporateRestructuringOpen, setCorporateRestructuringOpen] = useState(false);
  const [fundraisingInvestmentOpen, setFundraisingInvestmentOpen] = useState(false);
  const [advisoryLegalOpen, setAdvisoryLegalOpen] = useState(false);
  const [complianceOpen, setComplianceOpen] = useState(false);
  const [buyingSellingOpen, setBuyingSellingOpen] = useState(false);
  const navigate = useNavigate();

  const handleServiceClick = (slug: string) => {
    setServicesOpen(false);
    navigate(`/${slug}`);
  };

  const handleCorporateRestructuringClick = (slug: string) => {
    setCorporateRestructuringOpen(false);
    navigate(`/services/${slug}`);
  };

  const handleFundraisingInvestmentClick = (slug: string) => {
    setFundraisingInvestmentOpen(false);
    navigate(`/services/${slug}`);
  };

  const handleAdvisoryLegalClick = (slug: string) => {
    setAdvisoryLegalOpen(false);
    navigate(`/services/${slug}`);
  };

  const handleComplianceClick = (slug: string) => {
    setComplianceOpen(false);
    navigate(`/services/${slug}`);
  };

  const handleBuyingSellingClick = (slug: string) => {
    setBuyingSellingOpen(false);
    navigate(`/services/${slug}`);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-navy-dark/98 backdrop-blur-xl shadow-xl border-b border-gold/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-2 lg:px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Shifted more to left */}
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 group cursor-pointer flex-shrink-0"
          >
            <div className="flex items-center gap-3">
              <img 
                src="/first-call-logo.png" 
                alt="First Call Advisory" 
                className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </button>

          {/* Desktop Navigation - More space for services */}
          <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center max-w-4xl mx-4">
            {navLinks.map((link) => (
              link.isRoute ? (
                <button
                  key={link.name}
                  onClick={() => navigate(link.href)}
                  className="relative px-4 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-sm tracking-wide group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </button>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-4 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-sm tracking-wide group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </a>
              )
            ))}

            {/* Advisory and Legal Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAdvisoryLegalOpen(true)}
              onMouseLeave={() => setAdvisoryLegalOpen(false)}
            >
              <button 
                className="flex items-center gap-1 px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-xs tracking-wide group"
                onClick={() => navigate('/advisory-legal')}
              >
                Advisory & Legal
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${advisoryLegalOpen ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </button>

              <AnimatePresence>
                {advisoryLegalOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setAdvisoryLegalOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[800px] max-w-[95vw] bg-navy-dark/95 backdrop-blur-xl rounded-2xl border border-gold/20 shadow-2xl p-6 z-50 mx-auto"
                      style={{
                        left: '50%',
                        marginLeft: '-400px',
                        maxWidth: 'calc(100vw - 40px)',
                      }}
                      onMouseEnter={() => setAdvisoryLegalOpen(true)}
                      onMouseLeave={() => setAdvisoryLegalOpen(false)}
                    >
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-primary-foreground">Advisory and Legal</h3>
                        <p className="text-primary-foreground/60 mt-1">
                          Expert legal and advisory services for complex business matters
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[70vh] overflow-y-auto">
                        {advisoryLegalServices.map(service => (
                          <ServiceDropdownItem 
                            key={service.id} 
                            service={service} 
                            onNavigate={handleAdvisoryLegalClick}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Compliance Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setComplianceOpen(true)}
              onMouseLeave={() => setComplianceOpen(false)}
            >
              <button 
                className="flex items-center gap-1 px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-xs tracking-wide group"
                onClick={() => navigate('/compliance')}
              >
                Compliance
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${complianceOpen ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </button>

              <AnimatePresence>
                {complianceOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setComplianceOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[600px] max-w-[95vw] bg-navy-dark/95 backdrop-blur-xl rounded-2xl border border-gold/20 shadow-2xl p-6 z-50 mx-auto"
                      style={{
                        left: '50%',
                        marginLeft: '-300px',
                        maxWidth: 'calc(100vw - 40px)',
                      }}
                      onMouseEnter={() => setComplianceOpen(true)}
                      onMouseLeave={() => setComplianceOpen(false)}
                    >
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-primary-foreground">Compliance</h3>
                        <p className="text-primary-foreground/60 mt-1">
                          Comprehensive compliance solutions for all business types
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
                        {complianceServices.map(service => (
                          <ServiceDropdownItem 
                            key={service.id} 
                            service={service} 
                            onNavigate={handleComplianceClick}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Buying & Selling of Companies Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setBuyingSellingOpen(true)}
              onMouseLeave={() => setBuyingSellingOpen(false)}
            >
              <button 
                className="flex items-center gap-1 px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-xs tracking-wide group"
                onClick={() => navigate('/ma-services')}
              >
                M&A Services
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${buyingSellingOpen ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </button>

              <AnimatePresence>
                {buyingSellingOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setBuyingSellingOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[600px] max-w-[95vw] bg-navy-dark/95 backdrop-blur-xl rounded-2xl border border-gold/20 shadow-2xl p-6 z-50 mx-auto"
                      style={{
                        left: '50%',
                        marginLeft: '-300px',
                        maxWidth: 'calc(100vw - 40px)',
                      }}
                      onMouseEnter={() => setBuyingSellingOpen(true)}
                      onMouseLeave={() => setBuyingSellingOpen(false)}
                    >
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-primary-foreground">Buying & Selling of Companies</h3>
                        <p className="text-primary-foreground/60 mt-1">
                          Expert M&A and transaction advisory services
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
                        {buyingSellingServices.map(service => (
                          <ServiceDropdownItem 
                            key={service.id} 
                            service={service} 
                            onNavigate={handleBuyingSellingClick}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Fundraising & Investment Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setFundraisingInvestmentOpen(true)}
              onMouseLeave={() => setFundraisingInvestmentOpen(false)}
            >
              <button 
                className="flex items-center gap-1 px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-xs tracking-wide group"
                onClick={() => navigate('/fundraising-investment')}
              >
                Fundraising & Investment
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${fundraisingInvestmentOpen ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </button>

              {/* Fundraising & Investment Dropdown Menu */}
              <AnimatePresence>
                {fundraisingInvestmentOpen && (
                  <>
                    {/* Backdrop - Click to close */}
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setFundraisingInvestmentOpen(false)}
                    />
                    
                    {/* Dropdown */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[750px] max-w-[95vw] bg-navy-dark/95 backdrop-blur-xl rounded-2xl border border-gold/20 shadow-2xl p-6 z-50 mx-auto"
                      style={{
                        left: '50%',
                        marginLeft: '-375px', // Half of 750px to center it
                        maxWidth: 'calc(100vw - 40px)', // Ensure it doesn't overflow
                      }}
                      onMouseEnter={() => setFundraisingInvestmentOpen(true)}
                      onMouseLeave={() => setFundraisingInvestmentOpen(false)}
                    >
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-primary-foreground">Fundraising & Investment</h3>
                        <p className="text-primary-foreground/60 mt-1">
                          Comprehensive fundraising and investment advisory solutions
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
                        {fundraisingInvestmentServices.map(service => (
                          <ServiceDropdownItem 
                            key={service.id} 
                            service={service} 
                            onNavigate={handleFundraisingInvestmentClick}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Corporate Restructuring Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCorporateRestructuringOpen(true)}
              onMouseLeave={() => setCorporateRestructuringOpen(false)}
            >
              <button 
                className="flex items-center gap-1 px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-xs tracking-wide group"
                onClick={() => navigate('/corporate-restructuring')}
              >
                Corporate Restructuring
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${corporateRestructuringOpen ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </button>

              {/* Corporate Restructuring Dropdown Menu */}
              <AnimatePresence>
                {corporateRestructuringOpen && (
                  <>
                    {/* Backdrop - Click to close */}
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setCorporateRestructuringOpen(false)}
                    />
                    
                    {/* Dropdown */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[700px] max-w-[95vw] bg-navy-dark/95 backdrop-blur-xl rounded-2xl border border-gold/20 shadow-2xl p-6 z-50 mx-auto"
                      style={{
                        left: '50%',
                        marginLeft: '-350px', // Half of 700px to center it
                        maxWidth: 'calc(100vw - 40px)', // Ensure it doesn't overflow
                      }}
                      onMouseEnter={() => setCorporateRestructuringOpen(true)}
                      onMouseLeave={() => setCorporateRestructuringOpen(false)}
                    >
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-primary-foreground">Corporate Restructuring</h3>
                        <p className="text-primary-foreground/60 mt-1">
                          Strategic restructuring solutions for organizational efficiency
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
                        {corporateRestructuringServices.map(service => (
                          <ServiceDropdownItem 
                            key={service.id} 
                            service={service} 
                            onNavigate={handleCorporateRestructuringClick}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-xs tracking-wide group">
                Other Services
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </button>

              {/* Services Dropdown Menu */}
              <AnimatePresence>
                {servicesOpen && (
                  <>
                    {/* Backdrop - Click to close */}
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setServicesOpen(false)}
                    />
                    
                    {/* Dropdown */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[850px] max-w-[95vw] bg-navy-dark/95 backdrop-blur-xl rounded-2xl border border-gold/20 shadow-2xl p-6 z-50 mx-auto"
                      style={{
                        left: '50%',
                        marginLeft: '-425px', // Half of 850px to center it
                        maxWidth: 'calc(100vw - 40px)', // Ensure it doesn't overflow
                      }}
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-primary-foreground">Our Services</h3>
                        <p className="text-primary-foreground/60 mt-1">
                          Premium corporate & financial advisory solutions
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[70vh] overflow-y-auto">
                        {services.map(service => (
                          <ServiceDropdownItem 
                            key={service.id} 
                            service={service} 
                            onNavigate={handleServiceClick}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* CTA Button - Shifted more to right */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            <Button variant="advisory" size="sm" className="shadow-gold-glow hover:shadow-gold-intense transition-shadow duration-500 text-xs px-3 py-2">
              <Phone className="w-3 h-3 mr-1" />
              Contact Us
            </Button>
            <a
              href="#about"
              className="relative px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300 font-medium text-xs tracking-wide group"
            >
              About Us
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-primary-foreground rounded-lg hover:bg-navy-light/30 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-dark"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link, index) => (
                link.isRoute ? (
                  <motion.button
                    key={link.name}
                    onClick={() => {
                      navigate(link.href);
                      setIsOpen(false);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="text-primary-foreground/80 hover:text-gold transition-colors py-3 px-4 font-medium rounded-lg hover:bg-navy-light/20 text-left"
                  >
                    {link.name}
                  </motion.button>
                ) : (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="text-primary-foreground/80 hover:text-gold transition-colors py-3 px-4 font-medium rounded-lg hover:bg-navy-light/20"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </motion.a>
                )
              ))}
              <Button variant="advisory" size="lg" className="mt-4 w-full shadow-gold-glow">
                <Phone className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
              <motion.a
                href="#about"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-primary-foreground/80 hover:text-gold transition-colors py-3 px-4 font-medium rounded-lg hover:bg-navy-light/20"
                onClick={() => setIsOpen(false)}
              >
                About Us
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
