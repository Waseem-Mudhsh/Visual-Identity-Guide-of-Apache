import { theme } from '../../styles/theme';
import { Logo } from './Logo';
import type { SectionItem, Section } from '../types';

type SectionNavProps = {
  sections: SectionItem[];
  currentSection: Section;
  onSelectSection: (section: Section) => void;
};

export  function SectionNav({ sections, currentSection, onSelectSection }: SectionNavProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo variant="primary" size="small" />
            <div>
              <p className="text-sm" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
                دليل الهوية البصرية
              </p>
              <p className="text-xs opacity-60" style={{ fontFamily: theme.fonts.arabic }}>
                أباتشي 2026
              </p>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => onSelectSection(section.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  currentSection === section.id
                    ? 'bg-[#1A2840] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                style={{ fontFamily: theme.fonts.arabic }}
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
