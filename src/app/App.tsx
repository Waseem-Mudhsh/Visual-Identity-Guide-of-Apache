import { lazy, Suspense, useState, useEffect } from 'react';
import { SectionNav } from './components/layout/SectionNav';
import { Button } from './components/ui/Button';
import type { Section, SectionItem } from './types';

// Lazy loading sections from the new directory structure
const CoverSection = lazy(() => import('./components/sections/CoverSection'));
const AboutSection = lazy(() => import('./components/sections/AboutSection'));
const ConceptSection = lazy(() => import('./components/sections/ConceptSection'));
const LogoSection = lazy(() => import('./components/sections/LogoSection'));
const ColorsSection = lazy(() => import('./components/sections/ColorsSection'));
const TypographySection = lazy(() => import('./components/sections/TypographySection'));
const ApplicationsSection = lazy(() => import('./components/sections/ApplicationsSection'));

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

  // Scroll to top when section changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSection]);

  const renderContent = () => {
    switch (currentSection) {
      case 'cover': return <CoverSection />;
      case 'about': return <AboutSection />;
      case 'concept': return <ConceptSection />;
      case 'logo': return <LogoSection />;
      case 'colors': return <ColorsSection />;
      case 'typography': return <TypographySection />;
      case 'applications': return <ApplicationsSection />;
      default: return null;
    }
  };

  const currentIndex = sections.findIndex(s => s.id === currentSection);

  return (
    <div className="min-h-screen bg-gray-50 text-brand-navy selection:bg-brand-gold/30" dir="rtl">
      {/* Dynamic Navigation */}
      {currentSection !== 'cover' && (
        <SectionNav
          sections={sections}
          currentSection={currentSection}
          onSelectSection={setCurrentSection}
        />
      )}

      {/* Main Content Area */}
      <main className={`${currentSection === 'cover' ? '' : 'pb-32 pt-4 px-4 sm:px-6 lg:px-8'}`}>
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
              <div className="h-16 w-16 rounded-full border-4 border-brand-gold/20 border-t-brand-gold animate-spin" />
              <p className="font-tajawal font-bold text-brand-navy/40 animate-pulse uppercase tracking-widest text-xs">
                جاري تحميل الهوية...
              </p>
            </div>
          }
        >
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {renderContent()}
          </div>
        </Suspense>
      </main>

      {/* Global Pagination & Actions */}
      {currentSection === 'cover' ? (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-20">
          <Button 
            onClick={() => setCurrentSection('about')} 
            size="lg" 
            variant="primary"
            className="shadow-2xl shadow-brand-gold/40 ring-4 ring-white/10"
          >
            استكشاف الهوية البصرية <span className="mr-3">←</span>
          </Button>
        </div>
      ) : (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-40 bg-white/80 backdrop-blur-xl p-3 rounded-full border border-brand-gold/20 shadow-2xl transition-all duration-500 hover:scale-[1.02]">
          <Button
            onClick={() => setCurrentSection(sections[currentIndex - 1].id)}
            disabled={currentIndex === 0}
            variant="ghost"
            size="sm"
            className="!px-4 hidden sm:flex"
          >
            السابق
          </Button>
          
          <div className="flex gap-1 px-2">
            {sections.filter(s => s.id !== 'cover').map((s) => (
              <div 
                key={s.id} 
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentSection === s.id ? 'w-8 bg-brand-gold' : 'w-2 bg-gray-200'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={() => {
              if (currentIndex < sections.length - 1) {
                setCurrentSection(sections[currentIndex + 1].id);
              }
            }}
            disabled={currentIndex === sections.length - 1}
            variant="secondary"
            size="sm"
            className="!px-6 group shadow-none"
          >
            {currentIndex === sections.length - 1 ? 'نهاية الدليل' : (
              <>التالي <span className="mr-2 group-hover:translate-x-[-4px] transition-transform">←</span></>
            )}
          </Button>
        </div>
      )}

      {/* Global Scrollbar Decoration (Tailwind v4 theme based) */}
      <style>{`
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f8fafc; }
        ::-webkit-scrollbar-thumb { 
          background: #C9A35A50; 
          border-radius: 10px; 
          border: 2px solid #f8fafc;
        }
        ::-webkit-scrollbar-thumb:hover { background: #C9A35A; }
      `}</style>
    </div>
  );
}
