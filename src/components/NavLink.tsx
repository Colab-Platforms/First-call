import React, { useState } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Shield,
  Briefcase,
  FileCheck,
  Building2,
  Layers,
  ArrowRight,
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const services = [
    {
      title: 'Corporate Restructuring',
      items: [
        { name: 'Merger & Amalgamation', desc: 'Expert guidance on corporate mergers and acquisitions.' },
        { name: 'Demerger', desc: 'Strategic demerger planning and execution.' },
        { name: 'Reduction of Capital', desc: 'Capital reduction advisory and implementation.' },
        { name: 'Capital Restructuring', desc: 'Optimized capital structure for growth.' },
        { name: 'Buyback of Shares', desc: 'Share buyback management and compliance.' },
        { name: 'Delisting', desc: 'Complete delisting process support.' },
      ],
    },
    {
      title: 'Fundraising & Investment',
      items: [
        { name: 'Foreign Direct Investment', desc: 'FDI structuring and regulatory compliance.' },
        { name: 'Overseas Direct Investment', desc: 'Strategic ODI advisory services.' },
        { name: 'Preferential Allotment', desc: 'Private placement and fundraising solutions.' },
        { name: 'ADR / GDR / FCCB', desc: 'International fundraising instruments.' },
        { name: 'Public / Rights Issue', desc: 'Capital raising through equity markets.' },
      ],
    },
    {
      title: 'Advisory & Legal',
      items: [
        { name: 'Taxation Advisory', desc: 'Strategic tax planning and optimization.' },
        { name: 'Transaction Advisory', desc: 'End-to-end deal structuring support.' },
        { name: 'SEBI Regulations', desc: 'Securities law compliance and advisory.' },
        { name: 'Foreign Exchange Laws', desc: 'FEMA compliance and structuring.' },
        { name: 'Forensic Audit', desc: 'Investigative and forensic auditing.' },
      ],
    },
  ];

  return (
    <div className="bg-[#0b0e14]">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                FC
              </div>
              <div>
                <div className="text-white font-semibold text-lg">First Call</div>
                <div className="text-purple-400 text-sm">Advisory</div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden xl:flex items-center gap-2">
              {services.map((service, index) => (
                <button
                  key={index}
                  onMouseEnter={() => setActiveDropdown(index)}
                  className="px-5 py-3 text-gray-300 hover:text-white flex items-center gap-2 rounded-lg hover:bg-white/5 transition"
                >
                  {service.title}
                  <ChevronDown className="w-4 h-4" />
                </button>
              ))}
            </div>

            {/* Mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden text-gray-300"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* MEGA MENU */}
      {activeDropdown !== null && (
        <div
          className="fixed left-0 right-0 z-40 bg-gradient-to-br from-[#1a0b2e] via-[#2b0f46] to-[#14091f] backdrop-blur-xl border-t border-white/10"
          style={{ top: '96px' }}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <div className="max-w-[1400px] mx-auto px-10 py-16">
            {/* Header */}
            <div className="mb-14">
              <h3 className="text-4xl font-semibold text-white mb-3">
                Our Services
              </h3>
              <p className="text-gray-400 text-lg">
                Premium corporate & financial advisory solutions
              </p>
            </div>

            {/* TEXT-ONLY GRID */}
            <div className="grid grid-cols-3 gap-x-20 gap-y-12">
              {services[activeDropdown].items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 transition">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white text-lg font-medium group-hover:text-purple-300 transition">
                      {item.name}
                    </h4>
                    <p className="text-gray-400 text-sm mt-1 max-w-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
