import { Logo } from '../ui/Logo';
import { Card } from '../ui/Card';

export function LogoVariations() {
  return (
    <div className="space-y-12">
      {/* Primary Logo Section */}
      <section className="space-y-6">
        <h3 className="text-2xl font-tajawal font-bold text-brand-navy border-r-4 border-brand-gold pr-4">
          الشعار الأساسي — <span className="font-playfair font-medium text-brand-gold italic">Primary Logo</span>
        </h3>
        
        <Card variant="navy" padding="lg" className="flex flex-col items-center justify-center min-h-[350px]">
          <Logo variant="primary" size="large" />
          <div className="mt-8 text-center space-y-2">
            <p className="text-brand-gold text-4xl md:text-5xl font-tajawal font-extrabold tracking-tight">
              أباتشي
            </p>
            <p className="text-white/80 text-lg font-tajawal">
              للأقمشة الرجالية
            </p>
            <div className="pt-2">
              <p className="text-brand-gold text-sm font-playfair font-semibold tracking-[0.2em] uppercase">
                APACHE MEN'S FABRICS
              </p>
            </div>
          </div>
        </Card>
        
        <p className="text-brand-navy/60 font-tajawal text-center text-sm">
          الاستخدام الأساسي المعتمد على الخلفيات الداكنة لضمان أقصى درجات الفخامة والوضوح.
        </p>
      </section>

      {/* Logo Variations Grid */}
      <section className="space-y-6">
        <h3 className="text-2xl font-tajawal font-bold text-brand-navy border-r-4 border-brand-gold pr-4">
          خيارات الألوان — <span className="font-playfair font-medium text-brand-gold italic">Color Options</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <VariationCard 
            titleAr="نسخة بيضاء" 
            descAr="للخلفيات الداكنة جداً" 
            bgColor="bg-brand-navy"
          >
            <Logo variant="white" size="medium" />
          </VariationCard>

          <VariationCard 
            titleAr="نسخة ذهبية" 
            descAr="للخلفيات الفاتحة" 
            bgColor="bg-white border-2 border-gray-50"
          >
            <Logo variant="primary" size="medium" />
          </VariationCard>

          <VariationCard 
            titleAr="نسخة كحلية" 
            descAr="للخلفيات الذهبية" 
            bgColor="bg-brand-gold"
          >
            <Logo variant="navy" size="medium" />
          </VariationCard>

          <VariationCard 
            titleAr="نسخة مصغرة" 
            descAr="للأيقونات والأختام" 
            bgColor="bg-white border-2 border-gray-50"
          >
            <Logo variant="navy" size="small" />
          </VariationCard>
        </div>
      </section>

      {/* Safe Space Guidelines */}
      <section className="space-y-6">
        <h3 className="text-2xl font-tajawal font-bold text-brand-navy border-r-4 border-brand-gold pr-4">
          المساحة الآمنة — <span className="font-playfair font-medium text-brand-gold italic">Clear Space</span>
        </h3>
        
        <Card variant="glass" padding="lg" className="flex flex-col items-center justify-center">
          <div className="relative p-12">
            <Logo variant="navy" size="large" />
            {/* Safe space guides */}
            <div className="absolute -top-4 left-0 right-0 h-px bg-brand-gold/30 border-t border-dashed border-brand-gold/50" />
            <div className="absolute -bottom-4 left-0 right-0 h-px bg-brand-gold/30 border-t border-dashed border-brand-gold/50" />
            <div className="absolute top-0 bottom-0 -left-4 w-px bg-brand-gold/30 border-l border-dashed border-brand-gold/50" />
            <div className="absolute top-0 bottom-0 -right-4 w-px bg-brand-gold/30 border-l border-dashed border-brand-gold/50" />
            
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 font-playfair text-brand-gold font-bold">X</div>
            <div className="absolute top-1/2 -left-10 -translate-y-1/2 font-playfair text-brand-gold font-bold">X</div>
          </div>
        </Card>
        
        <p className="max-w-3xl mx-auto text-center text-brand-navy/70 font-tajawal leading-relaxed">
          يجب ترك مسافة خالية حول الشعار تعادل (X) لضمان عدم تداخله مع العناصر البصرية الأخرى والحفاظ على هويته المستقلة.
        </p>
      </section>
    </div>
  );
}

function VariationCard({ titleAr, descAr, bgColor, children }: { titleAr: string, descAr: string, bgColor: string, children: React.ReactNode }) {
  return (
    <div className="space-y-3 group">
      <div className={`${bgColor} h-48 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02] shadow-sm`}>
        {children}
      </div>
      <div className="text-right px-1">
        <h4 className="font-tajawal font-bold text-brand-navy">{titleAr}</h4>
        <p className="text-xs text-brand-navy/50 font-tajawal">{descAr}</p>
      </div>
    </div>
  );
}
