import { theme } from '../../styles/theme';

export default function AboutSection() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 900 }}>
          عن العلامة
        </h2>
        <p className="text-xl opacity-70" style={{ fontFamily: theme.fonts.english }}>
          Brand Concept
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-[#C9A35A]/20">
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-[#C9A35A]/30">
              <div className="w-12 h-12 rounded-full bg-[#C9A35A] flex items-center justify-center">
                <span className="text-white text-2xl">👁</span>
              </div>
              <h3 className="text-2xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
                الرؤية
              </h3>
            </div>
            <p className="text-lg leading-relaxed" style={{ fontFamily: theme.fonts.arabic }}>
              الريادة في تقديم أجود الأقمشة الرجالية (ثياب سعودية) التي تجمع بين فخامة التراث وعصرية التصميم.
            </p>
          </div>
        </div>

        <div className="bg-[#1A2840] text-white rounded-2xl p-8 shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-[#C9A35A]/30">
              <div className="w-12 h-12 rounded-full bg-[#C9A35A] flex items-center justify-center">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
                الرسالة
              </h3>
            </div>
            <p className="text-lg leading-relaxed" style={{ fontFamily: theme.fonts.arabic }}>
              تقديم تجربة "أباتشي" الفريدة التي تعكس القوة، الدقة، والأصالة في كل خيط.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-br from-[#C9A35A]/10 to-[#1A2840]/10 rounded-2xl p-8 md:p-12">
        <div className="space-y-6">
          <h3 className="text-2xl text-center" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
            القيم الأساسية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#1A2840] flex items-center justify-center mb-3">
                <span className="text-[#C9A35A] text-2xl">💎</span>
              </div>
              <p className="text-xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>الفخامة</p>
              <p className="text-sm opacity-70" style={{ fontFamily: theme.fonts.arabic }}>
                جودة استثنائية في كل تفصيلة
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#1A2840] flex items-center justify-center mb-3">
                <span className="text-[#C9A35A] text-2xl">⚡</span>
              </div>
              <p className="text-xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>القوة</p>
              <p className="text-sm opacity-70" style={{ fontFamily: theme.fonts.arabic }}>
                تصاميم تعكس شخصية قوية
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#1A2840] flex items-center justify-center mb-3">
                <span className="text-[#C9A35A] text-2xl">🎨</span>
              </div>
              <p className="text-xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>الأصالة</p>
              <p className="text-sm opacity-70" style={{ fontFamily: theme.fonts.arabic }}>
                متجذرة في التراث السعودي
              </p>
            </div>
          </div>
        </div>
      </div>    </div>
  );
}