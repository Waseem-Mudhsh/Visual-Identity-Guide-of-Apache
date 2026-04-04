import { Logo } from '../../ui/Logo';
import { Card } from '../../ui/Card';

export function Packaging() {
  return (
    <div className="space-y-16 pt-12">
      <div className="border-r-8 border-brand-gold pr-6 py-2 mb-12">
        <h2 className="text-4xl font-tajawal font-black text-brand-navy">تطبيقات التغليف</h2>
        <p className="text-xl font-playfair font-medium text-brand-gold italic opacity-80">Packaging Applications</p>
      </div>

      {/* Shopping Bags */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h3 className="text-3xl font-tajawal font-black text-brand-navy">أكياس التسوق</h3>
          <p className="text-xl font-playfair font-medium text-brand-gold italic">Shopping Bags</p>
          <p className="text-lg font-tajawal text-brand-navy/70 leading-relaxed">
            أكياس فاخرة تعكس قيمة المنتج وتمنح العميل تجربة تسوق راقية منذ اللحظة الأولى.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SpecItem label="مقاس كبير" value="35 × 45 سم" />
            <SpecItem label="مقاس متوسط" value="25 × 35 سم" />
            <SpecItem label="الخامة" value="ورق كرافت 200 جرام" />
            <SpecItem label="الطباعة" value="ذهبي حفر (Hot Stamping)" />
            <SpecItem label="المقابض" value="شريط كحلي مجدول" />
          </div>
        </div>
        
        <Card variant="navy" padding="lg" className="flex justify-center items-center h-80 relative overflow-hidden group">
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(45deg, transparent 45%, var(--color-brand-gold) 48%, var(--color-brand-gold) 52%, transparent 55%)', backgroundSize: '40px 40px' }} />
          <div className="bg-[#0f1824] rounded-2xl p-12 border-2 border-brand-gold/30 shadow-2xl transition-transform duration-500 group-hover:scale-110">
            <Logo variant="primary" size="large" />
            <div className="text-center mt-4">
              <p className="text-brand-gold font-tajawal font-black text-2xl">أباتشي</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Gift Boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-12 border-t border-gray-100">
        <div className="order-2 lg:order-1">
          <Card variant="glass" padding="lg" className="h-80 flex flex-col items-center justify-center space-y-8 bg-gradient-to-br from-brand-navy to-[#0f1824] border-brand-gold/20">
            <div className="w-full h-full absolute inset-0 opacity-5 pointer-events-none" style={{ background: 'repeating-conic-gradient(var(--color-brand-gold) 0% 25%, transparent 0% 50%) 50% / 40px 40px' }} />
            <div className="bg-brand-gold rounded-2xl p-10 flex flex-col items-center gap-6 shadow-2xl relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-brand-navy rounded-tl-xl" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-brand-navy rounded-br-xl" />
              <Logo variant="navy" size="large" />
            </div>
          </Card>
        </div>
        
        <div className="space-y-6 order-1 lg:order-2">
          <h3 className="text-3xl font-tajawal font-black text-brand-navy">صناديق الهدايا</h3>
          <p className="text-xl font-playfair font-medium text-brand-gold italic">Gift Boxes</p>
          <p className="text-lg font-tajawal text-brand-navy/70 leading-relaxed">
            صناديق فاخرة مصممة بعناية لتغليف الأقمشة التي تقدم كهدايا، تعكس تقدير العلامة لعملائها.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SpecItem label="الخامة" value="كرتون مقوى فاخر" />
            <SpecItem label="التبطين" value="ورق حريري مطبوع" />
            <SpecItem label="الطباعة" value="ذهبي مع خلفية كحلية" />
            <SpecItem label="الإكسسوار" value="شريط ستان مذهب" />
          </div>
        </div>
      </div>

      {/* Labels & Tags */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-gray-100">
        <div className="space-y-8">
          <Card variant="white" padding="lg" className="border-l-8 border-brand-navy">
            <h4 className="text-2xl font-tajawal font-black text-brand-navy mb-4">ليبل القماش — <span className="font-playfair text-brand-gold italic text-base">Fabric Label</span></h4>
            <div className="flex items-center gap-6 p-6 bg-brand-navy rounded-xl border border-brand-gold/30">
              <Logo variant="primary" size="small" />
              <div className="h-10 w-px bg-brand-gold/30" />
              <div>
                <p className="text-brand-gold font-tajawal font-black text-xl">أباتشي</p>
                <p className="text-white/40 font-playfair text-[8px] uppercase tracking-[0.3em]">APACHE</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-tajawal text-brand-navy/60">
              تطريز بارز على قماش ساتان فاخر يُخاط داخل الثوب.
            </p>
          </Card>
        </div>

        <div className="space-y-8">
          <Card variant="white" padding="lg" className="border-l-8 border-brand-gold">
            <h4 className="text-2xl font-tajawal font-black text-brand-navy mb-4">بطاقة المنتج — <span className="font-playfair text-brand-gold italic text-base">Product Tag</span></h4>
            <div className="flex justify-center">
              <div className="w-40 h-60 bg-white border-2 border-brand-gold/30 rounded-xl p-6 shadow-2xl flex flex-col items-center justify-between relative group hover:rotate-2 transition-transform duration-300">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-brand-gold bg-gray-50" />
                <Logo variant="navy" size="small" />
                <div className="text-center w-full space-y-4">
                  <div className="h-px w-full bg-brand-gold/20" />
                  <p className="text-brand-navy font-tajawal font-black text-sm">أباتشي</p>
                  <p className="text-[10px] text-brand-navy/40 font-tajawal">سوبر 120 • إيطالي</p>
                  <div className="h-px w-full bg-brand-gold/20" />
                  <p className="text-brand-gold font-tajawal font-black text-xl">٩٩٩ ر.س</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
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
