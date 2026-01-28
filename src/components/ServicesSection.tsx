import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Shield, Target, BarChart3, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * Luxury 3D Services Carousel
 * - Navy + gold consulting aesthetic
 * - True 3D depth using translateZ + rotateY
 * - Auto-play with pause on hover
 * - Active card glow + CTA
 */

const services = [
  {
    id: 1,
    icon: Target,
    title: 'Advisory & Legal',
    description:
      'Expert legal and advisory services for complex business matters, regulatory compliance, and strategic decision-making.',
    gradient: 'from-emerald-400/20 to-teal-400/20',
    slug: 'advisory-legal',
  },
  {
    id: 2,
    icon: Shield,
    title: 'Compliance',
    description:
      'Comprehensive compliance solutions for all business types to ensure regulatory adherence and operational excellence.',
    gradient: 'from-blue-400/20 to-indigo-400/20',
    slug: 'compliance',
  },
  {
    id: 3,
    icon: TrendingUp,
    title: 'M&A Services',
    description:
      'Expert M&A and transaction advisory services for strategic business combinations and value creation.',
    gradient: 'from-purple-400/20 to-pink-400/20',
    slug: 'ma-services',
  },
  {
    id: 4,
    icon: BarChart3,
    title: 'Fundraising & Investment',
    description:
      'Comprehensive fundraising and investment advisory solutions for global capital market access and strategic growth.',
    gradient: 'from-amber-400/20 to-orange-400/20',
    slug: 'fundraising-investment',
  },
  {
    id: 5,
    icon: BarChart3,
    title: 'Corporate Restructuring',
    description:
      'Strategic restructuring solutions for organizational efficiency, value optimization, and business transformation.',
    gradient: 'from-rose-400/20 to-red-400/20',
    slug: 'corporate-restructuring',
  },
];

const getCardStyle = (offset) => {
  if (offset === 0)
    return 'translate-z-[320px] scale-100 opacity-100 z-30';

  if (offset === -1)
    return '-translate-x-[42%] translate-z-[40px] rotate-y-[28deg] scale-90 opacity-60 z-20';

  if (offset === 1)
    return 'translate-x-[42%] translate-z-[40px] rotate-y-[-28deg] scale-90 opacity-60 z-20';

  if (offset < -1)
    return '-translate-x-[80%] translate-z-[-300px] scale-75 opacity-20 z-10';

  if (offset > 1)
    return 'translate-x-[80%] translate-z-[-300px] scale-75 opacity-20 z-10';
};

const CarouselCard = ({ item, offset, isActive, onClick, onNavigate }) => {
  const Icon = item.icon;

  const handleClick = () => {
    onClick();
    if (isActive && onNavigate) {
      onNavigate(item.slug);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`
        absolute w-[320px] h-[460px] rounded-[28px]
        bg-white/10 backdrop-blur-2xl border border-white/20
        transition-all duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]
        cursor-pointer
        ${getCardStyle(offset)}
        ${isActive ? 'shadow-[0_0_80px_rgba(212,175,55,0.25)]' : ''}
      `}
    >
      <div className={`h-full p-8 rounded-[28px] bg-gradient-to-br ${item.gradient}`}>
        <div className="mb-6 p-4 rounded-xl bg-white/10 w-fit">
          <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
        </div>

        <h3 className="text-xl font-semibold mb-3">{item.title}</h3>

        <p className="text-sm text-white/75 leading-relaxed">
          {item.description}
        </p>

        {isActive && (
          <button className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#d4af37]">
            Explore Service <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default function Carousel3D() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef(null);
  const navigate = useNavigate();
  const total = services.length;

  const offsetFromActive = (index) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleNavigate = (slug: string) => {
    navigate(`/${slug}`);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, [total]);

  return (
    <section
      className="relative min-h-screen bg-[#0b1324] text-white flex flex-col items-center justify-center overflow-hidden"
      style={{ perspective: '2200px' }}
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#d4af37] to-[#f5d77a] bg-clip-text text-transparent">
          Our Advisory Services
        </h1>
        <p className="text-white/60 max-w-xl">
          High-impact corporate, financial, and strategic solutions crafted for long-term growth.
        </p>
      </div>

      {/* Carousel */}
      <div
        className="relative w-full h-[520px] flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
        onMouseEnter={() => clearInterval(intervalRef.current)}
        onMouseLeave={() =>
          (intervalRef.current = setInterval(
            () => setActive((p) => (p + 1) % total),
            4000
          ))
        }
      >
        {services.map((item, index) => {
          const offset = offsetFromActive(index);
          return (
            <CarouselCard
              key={item.id}
              item={item}
              offset={offset}
              isActive={offset === 0}
              onClick={() => setActive(index)}
              onNavigate={handleNavigate}
            />
          );
        })}
      </div>
    </section>
  );
}
