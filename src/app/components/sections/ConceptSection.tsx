import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Logo } from '../ui/Logo';

export default function ConceptSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-8">
      <SectionHeader 
        titleAr="مفهوم الشعار" 
        titleEn="Logo Concept"
        description="رحلة البحث عن التوازن المثالي بين الرمزية الهندسية وفن نسيج الأقمشة الفاخرة."
      />

      <Card variant="navy" padding="lg" className="relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-150" />
        <div className="relative flex flex-col md:flex-row items-center gap-12">
          <div className="flex-shrink-0 bg-white/5 p-8 rounded-full backdrop-blur-sm border border-white/10 shadow-2xl">
            <Logo variant="primary" size="xl" />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-tajawal font-black text-brand-gold">
              الفكرة التصميمية — <span className="font-playfair text-white/50 italic text-xl">Design Idea</span>
            </h3>
            <p className="text-xl font-tajawal text-white/90 leading-relaxed max-w-2xl">
              تم استلهام الشعار من حرف <span className="text-brand-gold font-black">(A)</span> المدمج مع خطوط هندسية تجريدية ترمز إلى <span className="text-brand-gold">"نسيج الأقمشة"</span> والترابط، 
              مع زوايا حادة توحي باسم "أباتشي" — رمز القوة والسرعة والدقة في التصميم.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="white" padding="lg" className="border-t-4 border-brand-gold">
          <h4 className="text-2xl font-tajawal font-black text-brand-navy mb-8 flex items-center gap-3">
            <span className="text-brand-gold">◈</span> العناصر الرمزية
          </h4>
          <ul className="space-y-6">
            <SymbolicItem icon="▲" title="حرف A" desc="يمثل الحرف الأول من اسم العلامة بصورة هندسية معاصرة." />
            <SymbolicItem icon="═" title="الخطوط الأفقية" desc="ترمز لعملية نسج الأقمشة وتداخل الخيوط المتقنة." />
            <SymbolicItem icon="➤" title="السهم العلوي" desc="يمثل الطموح، القوة، والتوجه الدائم نحو قمة التميز." />
          </ul>
        </Card>

        <Card variant="white" padding="lg" className="border-t-4 border-brand-navy">
          <h4 className="text-2xl font-tajawal font-black text-brand-navy mb-8 flex items-center gap-3">
            <span className="text-brand-gold">✓</span> السمات التصميمية
          </h4>
          <div className="grid grid-cols-1 gap-4">
            <FeatureTag text="بسيط وسهل التذكر" />
            <FeatureTag text="عصري ومواكب للتطور" />
            <FeatureTag text="فاخر ويعكس الجودة العالية" />
            <FeatureTag text="قابل للتطبيق على مختلف الخامات" />
            <FeatureTag text="واضح في جميع الأحجام والتطبيقات" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function SymbolicItem({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <li className="flex items-start gap-4 group">
      <span className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold font-bold text-xl flex-shrink-0 group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300">
        {icon}
      </span>
      <div className="space-y-1">
        <p className="font-tajawal font-bold text-brand-navy text-lg">{title}</p>
        <p className="font-tajawal text-brand-navy/60 leading-relaxed">{desc}</p>
      </div>
    </li>
  );
}

function FeatureTag({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 group hover:border-brand-gold/30 transition-colors duration-300">
      <div className="w-2 h-2 rounded-full bg-brand-gold" />
      <span className="font-tajawal text-brand-navy/80 font-medium">{text}</span>
    </div>
  );
}
