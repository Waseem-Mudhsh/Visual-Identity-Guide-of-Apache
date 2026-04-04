import { SectionHeader } from '../ui/SectionHeader';
import { Stationery } from './applications/Stationery';
import { Packaging } from './applications/Packaging';
import { Digital } from './applications/Digital';
import { Signage } from './applications/Signage';
import { Card } from '../ui/Card';

export default function ApplicationsSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 py-8">
      <SectionHeader 
        titleAr="تطبيقات الهوية" 
        titleEn="Brand Applications"
        description="استعراض لمدى مرونة وقوة تطبيقات الهوية البصرية لعلامة أباتشي في مختلف الوسائط المطبوعة والرقمية."
      />

      {/* Quick Navigation / Summary Card */}
      <Card variant="glass" padding="md" className="hidden lg:block border-brand-gold/10">
        <div className="flex justify-around items-center text-center">
          <NavQuickLink href="#stationery" ar="المطبوعات" en="Stationery" />
          <NavQuickLink href="#packaging" ar="التغليف" en="Packaging" />
          <NavQuickLink href="#digital" ar="الرقمية" en="Digital" />
          <NavQuickLink href="#signage" ar="اللافتات" en="Signage" />
          <NavQuickLink href="#pattern" ar="النمط" en="Patterns" />
        </div>
      </Card>

      <section id="stationery">
        <Stationery />
      </section>

      <section id="packaging">
        <Packaging />
      </section>

      <section id="digital">
        <Digital />
      </section>

      <section id="signage">
        <Signage />
      </section>

      {/* Pattern Section (kept simple as in original) */}
      <section id="pattern" className="space-y-12">
        <div className="border-r-8 border-brand-gold pr-6 py-2">
          <h2 className="text-4xl font-tajawal font-black text-brand-navy">النمط والزخرفة</h2>
          <p className="text-xl font-playfair font-medium text-brand-gold italic opacity-80">Brand Pattern</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-tajawal font-black text-brand-navy">باترن الهوية</h3>
            <p className="text-xl font-playfair font-medium text-brand-gold italic text-base">Identity Pattern</p>
            <p className="text-lg font-tajawal text-brand-navy/70 leading-relaxed">
              نمط متكرر مستوحى من نسيج الأقمشة وخطوط الشعار الهندسية، يضفي عمقاً بصرياً على خلفيات التصاميم.
            </p>
            <ul className="space-y-4">
              <SpecItem label="المصدر" value="مستوحى من زوايا حرف A وتداخل الخيوط" />
              <SpecItem label="الاستخدام" value="تبطين الصناديق، خلفيات المواقع، ورق التغليف" />
              <SpecItem label="التركيب" value="قابل للتكرار (Seamless) بجميع الاتجاهات" />
            </ul>
          </div>
          
          <Card variant="white" padding="lg" className="h-80 shadow-2xl overflow-hidden relative border-brand-gold/10">
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  45deg,
                  var(--color-brand-navy),
                  var(--color-brand-navy) 10px,
                  var(--color-brand-gold) 10px,
                  var(--color-brand-gold) 11px,
                  transparent 11px,
                  transparent 20px
                ), repeating-linear-gradient(
                  -45deg,
                  var(--color-brand-navy),
                  var(--color-brand-navy) 10px,
                  var(--color-brand-gold) 10px,
                  var(--color-brand-gold) 11px,
                  transparent 11px,
                  transparent 20px
                )`
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full border border-gray-100 font-tajawal text-xs text-brand-navy shadow-lg">
                معاينة النمط المتكرر الرسمي
              </span>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

function NavQuickLink({ href, ar, en }: { href: string, ar: string, en: string }) {
  return (
    <a href={href} className="group transition-transform duration-300 hover:-translate-y-1">
      <p className="font-tajawal font-bold text-brand-navy group-hover:text-brand-gold transition-colors">{ar}</p>
      <p className="font-playfair text-[10px] text-brand-gold underline underline-offset-4 decoration-brand-gold/10 group-hover:decoration-brand-gold transition-all">{en}</p>
    </a>
  );
}

function SpecItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
      <span className="text-brand-navy font-tajawal text-sm underline decoration-brand-gold/20 underline-offset-4 decoration-2">
        <span className="font-bold">{label}:</span> {value}
      </span>
    </div>
  );
}
