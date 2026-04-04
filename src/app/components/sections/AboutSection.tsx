import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';

export default function AboutSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-8">
      <SectionHeader 
        titleAr="عن العلامة" 
        titleEn="Brand Concept"
        description="تجسد علامة أباتشي الفخامة المتجذرة في التراث السعودي، حيث نسعى لتقديم تجربة فريدة تجمع بين القوة والأصالة."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="white" padding="lg" className="border-r-8 border-brand-gold">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-brand-gold flex items-center justify-center shadow-lg shadow-brand-gold/20">
              <span className="text-white text-3xl">👁</span>
            </div>
            <h3 className="text-3xl font-tajawal font-black text-brand-navy">الرؤية — <span className="font-playfair text-brand-gold italic text-xl">Vision</span></h3>
          </div>
          <p className="text-xl font-tajawal text-brand-navy/80 leading-relaxed">
            الريادة في تقديم أجود الأقمشة الرجالية التي تجمع بين فخامة التراث وعصرية التصميم، لنكون الوجهة الأولى للرجل السعودي الباحث عن التميز.
          </p>
        </Card>

        <Card variant="navy" padding="lg" className="border-r-8 border-brand-gold/50">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-brand-gold flex items-center justify-center shadow-lg shadow-brand-gold/20">
              <span className="text-white text-3xl">🎯</span>
            </div>
            <h3 className="text-3xl font-tajawal font-black text-white">الرسالة — <span className="font-playfair text-brand-gold italic text-xl">Mission</span></h3>
          </div>
          <p className="text-xl font-tajawal text-white/80 leading-relaxed">
            تقديم تجربة "أباتشي" الفريدة التي تعكس القوة، الدقة، والأصالة في كل خيط، مع الالتزام بأعلى معايير الجودة العالمية.
          </p>
        </Card>
      </div>

      <Card variant="glass" padding="lg">
        <h3 className="text-3xl font-tajawal font-black text-brand-navy text-center mb-12">
          القيم الأساسية — <span className="font-playfair text-brand-gold italic text-xl">Core Values</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <ValueItem icon="💎" titleAr="الفخامة" titleEn="Luxury" desc="جودة استثنائية في كل تفصيلة" />
          <ValueItem icon="⚡" titleAr="القوة" titleEn="Power" desc="تصاميم تعكس شخصية واثقة" />
          <ValueItem icon="🎨" titleAr="الأصالة" titleEn="Authenticity" desc="متجذرة في التراث والهوية" />
        </div>
      </Card>
    </div>
  );
}

function ValueItem({ icon, titleAr, titleEn, desc }: { icon: string, titleAr: string, titleEn: string, desc: string }) {
  return (
    <div className="text-center group">
      <div className="w-20 h-20 mx-auto rounded-2xl bg-brand-navy flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-12 shadow-xl shadow-brand-navy/20">
        <span className="text-brand-gold text-4xl">{icon}</span>
      </div>
      <h4 className="text-2xl font-tajawal font-black text-brand-navy mb-1">{titleAr}</h4>
      <p className="font-playfair text-brand-gold italic text-sm mb-3">{titleEn}</p>
      <p className="text-brand-navy/60 font-tajawal">{desc}</p>
    </div>
  );
}
