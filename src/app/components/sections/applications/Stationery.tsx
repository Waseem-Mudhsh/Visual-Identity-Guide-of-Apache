import { Logo } from '../../ui/Logo';
import { Card } from '../../ui/Card';

export function Stationery() {
  return (
    <div className="space-y-16">
      <SectionSubHeader titleAr="المطبوعات الرسمية" titleEn="Official Stationery" />

      {/* Business Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h3 className="text-3xl font-tajawal font-black text-brand-navy">بطاقة الأعمال</h3>
          <p className="text-xl font-playfair font-medium text-brand-gold italic">Business Card</p>
          <p className="text-lg font-tajawal text-brand-navy/70 leading-relaxed">
            بطاقة أعمال فاخرة تمثل واجهة الاتصال الشخصية للعلامة، تجمع بين البساطة والرقي بلمسات ذهبية بارزة.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SpecItem label="المقاس" value="9 × 5 سم" />
            <SpecItem label="الورق" value="مطفي فاخر 350 جرام" />
            <SpecItem label="الطباعة" value="وجهين مع تذهيب بارز" />
            <SpecItem label="التشطيب" value="حواف حادة أو مستديرة" />
          </ul>
        </div>
        
        <div className="space-y-6">
          {/* Front Side */}
          <Card variant="navy" padding="none" className="relative h-64 flex flex-col items-center justify-center shadow-2xl border border-brand-gold/20 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-brand-gold) 0.5px, transparent 0.5px)', backgroundSize: '10px 10px' }} />
            <Logo variant="primary" size="medium" />
            <div className="mt-4 text-center">
              <p className="text-brand-gold text-2xl font-tajawal font-black">أباتشي للأقمشة الرجالية</p>
              <p className="text-white/40 text-[10px] font-playfair tracking-[0.3em] uppercase">APACHE MEN'S FABRICS</p>
            </div>
          </Card>
          
          {/* Back Side */}
          <Card variant="white" padding="lg" className="h-64 border-2 border-brand-navy flex flex-col justify-between">
            <div className="border-r-4 border-brand-gold pr-4">
              <p className="text-brand-navy font-tajawal font-black text-xl">محمد العتيبي</p>
              <p className="text-brand-navy/50 font-tajawal text-sm uppercase tracking-wider">SALES MANAGER — مدير المبيعات</p>
            </div>
            <div className="space-y-2 text-sm font-tajawal">
              <div className="flex items-center gap-3 text-brand-navy/70">
                <span className="w-5 h-5 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold text-[10px]">☎</span>
                <span dir="ltr">+966 50 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-brand-navy/70">
                <span className="w-5 h-5 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold text-[10px]">@</span>
                <span>info@apache.sa</span>
              </div>
              <div className="flex items-center gap-3 text-brand-navy/70">
                <span className="w-5 h-5 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold text-[10px]">🌐</span>
                <span>www.apache.sa</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Letterhead */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-12 border-t border-gray-100">
        <div className="order-2 lg:order-1 flex justify-center">
          <Card variant="white" padding="none" className="w-full max-w-md aspect-[1/1.414] shadow-2xl border border-gray-100 p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between border-b-2 border-brand-navy pb-6">
              <Logo variant="navy" size="small" />
              <div className="text-left">
                <p className="text-brand-navy font-tajawal font-black">أباتشي للأقمشة الرجالية</p>
                <p className="text-[10px] text-brand-navy/40 font-playfair tracking-widest uppercase">APACHE MEN'S FABRICS</p>
              </div>
            </div>
            <div className="flex-grow pt-8 space-y-4">
              <div className="h-2 w-3/4 bg-gray-50 rounded" />
              <div className="h-2 w-full bg-gray-50 rounded" />
              <div className="h-2 w-full bg-gray-50 rounded opacity-70" />
              <div className="h-2 w-1/2 bg-gray-50 rounded opacity-50" />
            </div>
            <div className="pt-6 border-t border-brand-gold/30 text-center">
              <p className="text-[10px] text-brand-navy/40 font-tajawal">الرياض • +966 50 123 4567 • info@apache.sa • www.apache.sa</p>
            </div>
          </Card>
        </div>
        
        <div className="space-y-6 order-1 lg:order-2">
          <h3 className="text-3xl font-tajawal font-black text-brand-navy">ورق الخطابات</h3>
          <p className="text-xl font-playfair font-medium text-brand-gold italic">Official Letterhead</p>
          <p className="text-lg font-tajawal text-brand-navy/70 leading-relaxed">
            ورق رسمي يضمن استمرارية الهوية البصرية في المراسلات والتقارير الرسمية، مع الحفاظ على مساحات بيضاء مريحة.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SpecItem label="المقاس" value="A4 (21×29.7 سم)" />
            <SpecItem label="الورق" value="أبيض فاخر 100 جرام" />
            <SpecItem label="الترويسة" value="شعار بارز مع بيانات التواصل" />
            <SpecItem label="التذييل" value="المعلومات القانونية والعنوان" />
          </ul>
        </div>
      </div>
    </div>
  );
}

function SectionSubHeader({ titleAr, titleEn }: { titleAr: string, titleEn: string }) {
  return (
    <div className="border-r-8 border-brand-gold pr-6 py-2 mb-12">
      <h2 className="text-4xl font-tajawal font-black text-brand-navy">{titleAr}</h2>
      <p className="text-xl font-playfair font-medium text-brand-gold italic opacity-80">{titleEn}</p>
    </div>
  );
}

function SpecItem({ label, value }: { label: string, value: string }) {
  return (
    <li className="flex items-center gap-3">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
      <span className="text-brand-navy font-tajawal text-sm underline decoration-brand-gold/20 underline-offset-4 decoration-2">
        <span className="font-bold">{label}:</span> {value}
      </span>
    </li>
  );
}
