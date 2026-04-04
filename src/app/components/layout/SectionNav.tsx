import { Logo } from '../ui/Logo';
import type { SectionItem, Section } from '../../types';

type SectionNavProps = {
  sections: SectionItem[];
  currentSection: Section;
  onSelectSection: (section: Section) => void;
};

export function SectionNav({ sections, currentSection, onSelectSection }: SectionNavProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-brand-gold/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => onSelectSection('cover')}>
            <div className="p-1.5 bg-brand-navy rounded-lg group-hover:bg-brand-gold transition-colors duration-300">
              <Logo variant="white" size="small" />
            </div>
            <div className="hidden sm:block">
              <p className="text-brand-navy font-tajawal font-black text-sm leading-tight uppercase tracking-tighter">
                دليل الهوية البصرية
              </p>
              <p className="text-brand-gold font-playfair font-bold text-[10px] tracking-widest leading-tight uppercase">
                Apache 2026
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-2 px-1">
            {sections.filter(s => s.id !== 'cover').map((section) => (
              <button
                key={section.id}
                onClick={() => onSelectSection(section.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-tajawal font-bold text-sm transition-all duration-300 ${
                  currentSection === section.id
                    ? 'bg-brand-navy text-white shadow-lg shadow-brand-navy/20 scale-105'
                    : 'bg-transparent text-brand-navy/60 hover:text-brand-navy hover:bg-brand-gold/10'
                }`}
              >
                {section.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
