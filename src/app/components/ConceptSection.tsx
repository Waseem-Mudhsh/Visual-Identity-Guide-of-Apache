import { Logo } from '../components/Logo';
import { theme } from '../../styles/theme';

export default function ConceptSection() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 900 }}>
          مفهوم الشعار
        </h2>
        <p className="text-xl opacity-70" style={{ fontFamily: theme.fonts.english }}>
          Logo Concept
        </p>
      </div>

      <div className="bg-gradient-to-br from-[#1A2840] to-[#0f1824] rounded-2xl p-12 text-white">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-shrink-0">
            <Logo variant="primary" size="large" />
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl mb-3" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
                الفكرة التصميمية
              </h3>
              <p className="text-lg leading-relaxed opacity-90" style={{ fontFamily: theme.fonts.arabic }}>
                تم استلهام الشعار من حرف (A) المدمج مع خطوط هندسية تجريدية ترمز إلى "نسيج الأقمشة" والترابط،
                مع لمسة حادة توحي باسم "أباتشي" (السهم أو الريشة التجريدية).
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
          <h4 className="text-xl mb-4 pb-3 border-b border-[#C9A35A]/30" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
            العناصر الرمزية
          </h4>
          <ul className="space-y-3" style={{ fontFamily: theme.fonts.arabic }}>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A] text-xl flex-shrink-0">▲</span>
              <span>حرف A يمثل الحرف الأول من اسم العلامة</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A] text-xl flex-shrink-0">═</span>
              <span>الخطوط الأفقية ترمز لنسيج الأقمشة المتداخلة</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A] text-xl flex-shrink-0">➤</span>
              <span>السهم العلوي يمثل القوة والتوجه نحو التميز</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
          <h4 className="text-xl mb-4 pb-3 border-b border-[#C9A35A]/30" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
            السمات التصميمية
          </h4>
          <ul className="space-y-3" style={{ fontFamily: theme.fonts.arabic }}>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A]">✓</span>
              <span>بسيط وسهل التذكر</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A]">✓</span>
              <span>عصري ومواكب للتطور</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A]">✓</span>
              <span>فاخر ويعكس الجودة العالية</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A]">✓</span>
              <span>قابل للتطبيق على مختلف الخامات</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#C9A35A]">✓</span>
              <span>واضح في جميع الأحجام</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}