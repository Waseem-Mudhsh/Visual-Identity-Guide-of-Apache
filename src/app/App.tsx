import { lazy, Suspense, useState } from 'react';
import { theme } from '../styles/theme';
import { SectionNav } from './components/SectionNav';
import type { Section, SectionItem } from './types';

const CoverSection = lazy(() => import('./components/CoverSection'));
const AboutSection = lazy(() => import('./components/AboutSection'));
const ConceptSection = lazy(() => import('./components/ConceptSection'));
const LogoSection = lazy(() => import('./components/LogoSection'));
const ColorsSection = lazy(() => import('./components/ColorsSection'));
const TypographySection = lazy(() => import('./components/TypographySection'));
const ApplicationsSection = lazy(() => import('./components/ApplicationsSection'));


export default function App() {
  const [currentSection, setCurrentSection] = useState<Section>('cover');

  const sections: SectionItem[] = [
    { id: 'cover', name: 'الغلاف', nameEn: 'Cover' },
    { id: 'about', name: 'عن العلامة', nameEn: 'Brand Concept' },
    { id: 'concept', name: 'مفهوم الشعار', nameEn: 'Logo Concept' },
    { id: 'logo', name: 'الشعار', nameEn: 'Logo Variations' },
    { id: 'colors', name: 'الألوان', nameEn: 'Color Palette' },
    { id: 'typography', name: 'الخطوط', nameEn: 'Typography' },
    { id: 'applications', name: 'التطبيقات', nameEn: 'Applications' }
  ];

  const renderContent = () => {
    switch (currentSection) {
      case 'cover':
        return <CoverSection />;

      case 'about':
        return <AboutSection />;

      case 'concept':
        return <ConceptSection />;

      case 'logo':
        return <LogoSection />;

      case 'colors':
        return <ColorsSection />;

      case 'typography':
        return <TypographySection />;

      case 'applications':
        return <ApplicationsSection />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" dir="rtl">
      {/* Navigation */}
      {currentSection !== 'cover' && (
        <SectionNav
          sections={sections}
          currentSection={currentSection}
          onSelectSection={setCurrentSection}
        />
      )}

      {/* Content */}
      <main className={currentSection === 'cover' ? '' : 'py-12 px-4'}>
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-[240px]">
              <div className="h-10 w-10 rounded-full border-4 border-[#C9A35A]/40 border-t-[#C9A35A] animate-spin" />
            </div>
          }
        >
          {renderContent()}
        </Suspense>
      </main>

      {/* Cover Page Navigation */}
      {currentSection === 'cover' && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => setCurrentSection('about')}
            className="px-8 py-3 bg-[#C9A35A] text-[#1A2840] rounded-full shadow-xl hover:bg-[#B8924A] transition-all"
            style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}
          >
            ابدأ التصفح →
          </button>
        </div>
      )}

      {/* Page Navigation */}
      {currentSection !== 'cover' && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
          <button
            onClick={() => {
              const currentIndex = sections.findIndex(s => s.id === currentSection);
              if (currentIndex > 0) {
                setCurrentSection(sections[currentIndex - 1].id);
              }
            }}
            disabled={sections.findIndex(s => s.id === currentSection) === 0}
            className={`px-6 py-2 rounded-full shadow-lg transition-all ${
              sections.findIndex(s => s.id === currentSection) === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-[#1A2840] text-white hover:bg-[#0f1824]'
            }`}
            style={{ fontFamily: theme.fonts.arabic, fontWeight: 600 }}
          >
            ← السابق
          </button>
          
          <button
            onClick={() => {
              const currentIndex = sections.findIndex(s => s.id === currentSection);
              if (currentIndex < sections.length - 1) {
                setCurrentSection(sections[currentIndex + 1].id);
              }
            }}
            disabled={sections.findIndex(s => s.id === currentSection) === sections.length - 1}
            className={`px-6 py-2 rounded-full shadow-lg transition-all ${
              sections.findIndex(s => s.id === currentSection) === sections.length - 1
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-[#C9A35A] text-[#1A2840] hover:bg-[#B8924A]'
            }`}
            style={{ fontFamily: theme.fonts.arabic, fontWeight: 600 }}
          >
            التالي →
          </button>
        </div>
      )}

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
