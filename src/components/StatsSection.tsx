import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { useReveal } from '@/hooks/use-reveal';
import { useCountUp } from '@/hooks/use-count-up';

const stats = [
  { value: '25', suffix: '', label: 'Ans d\'expérience' },
  { value: '05', suffix: '+', label: 'Projets réussis' },
  { value: '10', suffix: '+', label: 'Experts Partenaires' },
  { value: '100', suffix: '%', label: 'Local' },
];

const StatItem = ({ stat, index, isVisible }: { stat: typeof stats[0]; index: number; isVisible: boolean }) => {
  const target = parseInt(stat.value, 10);
  const count = useCountUp(target, isVisible);
  const display = String(count).padStart(stat.value.length, '0');

  return (
    <div
      className="text-center transition-all duration-500 ease-out"
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="flex items-baseline justify-center gap-1 mb-2">
        <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-blue">
          {display}
        </span>
        <span className="text-2xl md:text-3xl font-bold text-primary">
          {stat.suffix}
        </span>
      </div>
      <p className="text-muted-foreground text-sm md:text-base font-medium">
        {stat.label}
      </p>
    </div>
  );
};

const StatsSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { ref: statsRef, isVisible: statsVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="expertise" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5" />
      
      <div className="container-custom relative z-10">
        {/* Expertise Text - Two Column Layout */}
        <Reveal className="glass-card p-8 md:p-12 mb-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            {/* Left Column - Title */}
            <div className="lg:col-span-2">
              <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
                Notre Expertise
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Une Expertise Reconnue
              </h2>
            </div>
            
            {/* Right Column - Text with Progressive Disclosure */}
            <div className="lg:col-span-3">
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-4">
                AAA Consulting Services accompagne les entreprises dans leur transformation. Notre expertise repose sur une expérience approfondie de contextes complexes et réglementés, au croisement de la stratégie, de l'organisation et de l'exécution.
              </p>
              
              {/* Expandable Content */}
              <div 
                className="grid transition-all duration-300 ease-out"
                style={{
                  gridTemplateRows: isExpanded ? '1fr' : '0fr',
                  opacity: isExpanded ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed pb-2">
                    Dans un environnement marqué par l'incertitude et la complexité des chaînes de valeur, notre approche collaborative et notre engagement envers l'excellence nous permettent de délivrer des solutions concrètes et mesurables.
                  </p>
                </div>
              </div>
              
              {/* Read More Toggle */}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="group flex items-center gap-2 text-primary font-medium text-sm hover:text-primary/80 transition-colors duration-200 mt-2"
              >
                <span>{isExpanded ? 'Réduire' : 'Lire la suite'}</span>
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
                />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Stats Grid */}
        <div ref={statsRef} className="glass-card p-8 md:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <StatItem key={stat.label} stat={stat} index={index} isVisible={statsVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
