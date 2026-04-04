import { Card } from '../ui/Card';

interface ColorItemProps {
  name: string;
  nameEn: string;
  hex: string;
  rgb: string;
  description: string;
}

function ColorItem({ name, nameEn, hex, rgb, description }: ColorItemProps) {
  return (
    <Card variant="white" padding="none" className="group h-full">
      <div
        className="w-full h-48 sm:h-56 transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundColor: hex }}
      />
      <div className="p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="text-2xl font-tajawal font-black text-brand-navy">{name}</h3>
          <p className="text-sm font-playfair font-medium text-brand-gold italic">{nameEn}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="px-3 py-1 bg-gray-50 rounded-md border border-gray-100">
            <span className="font-mono text-xs text-brand-navy/60 font-bold uppercase">{hex}</span>
          </div>
          <div className="px-3 py-1 bg-gray-50 rounded-md border border-gray-100">
            <span className="font-mono text-xs text-brand-navy/60">{rgb}</span>
          </div>
        </div>
        <p className="text-brand-navy/70 font-tajawal leading-relaxed">
          {description}
        </p>
      </div>
    </Card>
  );
}

export function ColorPalette() {
  const colors: ColorItemProps[] = [
    {
      name: 'الكحلي الملكي',
      nameEn: 'Deep Navy',
      hex: '#1A2840',
      rgb: '13-26-44',
      description: 'جوهر الهوية وأساس الفخامة، يعبر عن الثقة والوقار في شخصية أباتشي.'
    },
    {
      name: 'الذهبي الميتاليك',
      nameEn: 'Metallic Gold',
      hex: '#C9A35A',
      rgb: '201-163-90',
      description: 'لمسة من التميز والجودة العالية، يضفي إشراقاً وبريقاً على عناصر الهوية.'
    },
    {
      name: 'الأبيض النقي',
      nameEn: 'Pure White',
      hex: '#FFFFFF',
      rgb: '255-255-255',
      description: 'مساحة الراحة والوضوح، يستخدم لخلق التوازن البصري الضروري.'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {colors.map((color) => (
        <ColorItem key={color.hex} {...color} />
      ))}
    </div>
  );
}
