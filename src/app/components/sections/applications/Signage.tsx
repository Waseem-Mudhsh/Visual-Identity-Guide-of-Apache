import { Logo } from '../../ui/Logo';
import { Card } from '../../ui/Card';

export function Signage() {
  return (
    <div className="space-y-16 pt-12">
      <div className="border-r-8 border-brand-gold pr-6 py-2 mb-12">
        <h2 className="text-4xl font-tajawal font-black text-brand-navy">اللافتات والإرشادات</h2>
        <p className="text-xl font-playfair font-medium text-brand-gold italic opacity-80">Signage & Wayfinding</p>
      </div>

      {/* Store Front Signage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h3 className="text-3xl font-tajawal font-black text-brand-navy">اللافتة الخارجية</h3>
          <p className="text-xl font-playfair font-medium text-brand-gold italic">Store Front Sign</p>
          <p className="text-lg font-tajawal text-brand-navy/70 leading-relaxed">
            الواجهة هي نقطة اللقاء الأولى، تم تصميمها لتعكس هيبة وفخامة "أباتشي" باستخدام مواد عالية الجودة وإضاءة مدروسة.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SpecItem label="الإضاءة" value="LED خلفية دافئة" />
            <SpecItem label="المواد" value="ستانلس ستيل مذهب" />
            <SpecItem label="الخلفية" value="كحلي مطفي (Mate)" />
            <SpecItem label="الشعار" value="بارز ومضيء ثلاثي الأبعاد" />
          </div>
        </div>
        
        <Card variant="navy" padding="none" className="relative group h-80 flex flex-col items-center justify-center border-4 border-brand-gold/30 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
          <div className="relative z-10 flex flex-col items-center gap-6 p-12 text-center">
            <div className="p-6 bg-brand-navy rounded-full border border-brand-gold/50 shadow-[0_0_50px_rgba(201,163,90,0.2)]">
              <Logo variant="primary" size="large" />
            </div>
            <div className="space-y-2">
              <p className="text-brand-gold font-tajawal font-black text-4xl tracking-tighter">أباتشي</p>
              <p className="text-white font-tajawal text-sm opacity-80 tracking-widest uppercase">للأقمشة الرجالية الفاخرة</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Interior Signage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-100">
        <SignageCard icon="🏷️" titleAr="لافتات الأقسام" titleEn="Section Signs" desc="لوحات إرشادية داخل المتجر لتوجيه العملاء لأقسام الأقمشة المختلفة." />
        <SignageCard icon="📋" titleAr="لوحات الأسعار" titleEn="Price Displays" desc="عرض الأسعار بتصميم متناسق مع الهوية لضمان وضوح المعلومات." />
        <SignageCard icon="🎁" titleAr="ملصقات الحملات" titleEn="Campaign Stickers" desc="ملصقات ترويجية للعروض الموسمية بلمسات ذهبية جذابة." />
      </div>

      {/* Stamp / Seal Concept */}
      <Card variant="glass" padding="lg" className="bg-gray-50/50 mt-12 border-brand-navy/10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-2">
            <h3 className="text-3xl font-tajawal font-black text-brand-navy">الختم الرسمي</h3>
            <p className="text-xl font-playfair font-medium text-brand-gold italic">Official Stamp & Seal</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12">
            <StampItem variant="navy">
              <Logo variant="primary" size="small" />
            </StampItem>
            <StampItem variant="white">
              <Logo variant="navy" size="small" />
            </StampItem>
            <StampItem variant="gold">
              <Logo variant="navy" size="small" />
            </StampItem>
          </div>
          
          <p className="text-lg font-tajawal text-brand-navy/60 leading-relaxed italic border-t border-brand-gold/20 pt-8">
            "يُستخدم الشعار بنسخة مسطحة أحادية اللون للأختام الرسمية، الفواتير، وختم الشمع لضمان الوضوح التام."
          </p>
        </div>
      </Card>
    </div>
  );
}

function SignageCard({ icon, titleAr, titleEn, desc }: { icon: string, titleAr: string, titleEn: string, desc: string }) {
  return (
    <Card variant="white" padding="md" className="group">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-brand-navy flex items-center justify-center text-brand-gold text-2xl transition-transform duration-500 group-hover:rotate-12 shadow-xl">
          {icon}
        </div>
        <div>
          <h4 className="text-xl font-tajawal font-black text-brand-navy">{titleAr}</h4>
          <p className="text-sm font-playfair font-medium text-brand-gold italic">{titleEn}</p>
        </div>
      </div>
      <p className="text-brand-navy/60 font-tajawal leading-relaxed">
        {desc}
      </p>
    </Card>
  );
}

function StampItem({ variant, children }: { variant: 'navy' | 'white' | 'gold', children: React.ReactNode }) {
  const styles = {
    navy: "bg-brand-navy",
    white: "bg-white border-2 border-brand-navy/10",
    gold: "bg-brand-gold"
  };
  return (
    <div className={`${styles[variant]} w-32 h-32 rounded-full flex items-center justify-center shadow-xl transition-transform duration-500 hover:scale-110`}>
      {children}
    </div>
  );
}

function SpecItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
      <span className="text-brand-navy font-tajawal text-sm">
        <span className="font-bold underline decoration-brand-gold/30 underline-offset-4 decoration-2">{label}:</span> {value}
      </span>
    </div>
  );
}
