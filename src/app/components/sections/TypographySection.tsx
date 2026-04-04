import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';

export default function TypographySection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-8">
      <SectionHeader 
        titleAr="الخطوط المعتمدة" 
        titleEn="Brand Typography"
        description="تم اختيار الخطوط بدقة لتعكس هوية أباتشي التي تجمع بين الأصالة العربية والحداثة العالمية."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Arabic Typography */}
        <div className="space-y-6">
          <h3 className="text-2xl font-tajawal font-bold text-brand-navy border-r-4 border-brand-gold pr-4">
            الخط العربي — <span className="font-playfair font-medium text-brand-gold italic">Tajawal</span>
          </h3>
          
          <div className="space-y-6">
            <Card variant="white" padding="lg">
              <div className="space-y-8">
                <FontWeightRow label="Light - 300" fontClass="font-tajawal font-light" text="أباتشي للأقمشة الرجالية" />
                <FontWeightRow label="Regular - 400" fontClass="font-tajawal font-normal" text="أباتشي للأقمشة الرجالية" />
                <FontWeightRow label="Bold - 700" fontClass="font-tajawal font-bold" text="أباتشي للأقمشة الرجالية" />
                <FontWeightRow label="Black - 900" fontClass="font-tajawal font-black" text="أباتشي للأقمشة الرجالية" />
              </div>
            </Card>
            
            <Card variant="navy" padding="md" className="text-center">
              <p className="text-4xl md:text-5xl font-tajawal font-black text-brand-gold mb-2">أباتشي</p>
              <p className="text-white/70 font-tajawal">يُستخدم للعناوين الرئيسية والشعارات</p>
            </Card>
          </div>
        </div>

        {/* English Typography */}
        <div className="space-y-6">
          <h3 className="text-2xl font-tajawal font-bold text-brand-navy border-r-4 border-brand-gold pr-4">
            الخط الإنجليزي — <span className="font-playfair font-medium text-brand-gold italic">Playfair Display</span>
          </h3>
          
          <div className="space-y-6">
            <Card variant="white" padding="lg">
              <div className="space-y-8">
                <FontWeightRow label="Regular - 400" fontClass="font-playfair font-normal" text="Apache Men's Fabrics" />
                <FontWeightRow label="Semi Bold - 600" fontClass="font-playfair font-semibold" text="Apache Men's Fabrics" />
                <FontWeightRow label="Bold - 700" fontClass="font-playfair font-bold" text="Apache Men's Fabrics" />
                <FontWeightRow label="Black - 900" fontClass="font-playfair font-black" text="Apache Men's Fabrics" />
              </div>
            </Card>
            
            <Card variant="white" padding="md" className="text-center bg-brand-gold border-none">
              <p className="text-4xl md:text-5xl font-playfair font-black text-brand-navy mb-2 uppercase tracking-widest">APACHE</p>
              <p className="text-brand-navy/80 font-playfair font-semibold italic">Used for luxury headings and accent text</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function FontWeightRow({ label, fontClass, text }: { label: string, fontClass: string, text: string }) {
  return (
    <div className="group">
      <p className="text-[10px] text-brand-navy/40 font-tajawal font-bold uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-3xl md:text-4xl ${fontClass} text-brand-navy transition-colors duration-300 group-hover:text-brand-gold`}>
        {text}
      </p>
    </div>
  );
}
