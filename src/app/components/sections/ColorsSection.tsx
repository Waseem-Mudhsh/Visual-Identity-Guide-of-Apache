import { ColorPalette } from './ColorPalette';
import { SectionHeader } from '../ui/SectionHeader';

export default function ColorsSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-8">
      <SectionHeader 
        titleAr="لوحة الألوان الرسمية" 
        titleEn="Official Color Palette"
        description="تم اختيار هذه المجموعة من الألوان بعناية لتعكس التوازن بين الفخامة العصرية والتراث السعودي الأصيل."
      />
      <ColorPalette />
    </div>
  );
}
