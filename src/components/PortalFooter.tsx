import { Mail, MessageCircle } from 'lucide-react';
import { NAV_CATEGORIES, PARTNER_OUTLETS } from '../data/articleData';
import { ShabibaWordmark } from './PortalHeader';

interface PortalFooterProps {
  onNotify: (message: string) => void;
}

const EXTRA_FOOTER_LINKS = ['لايف ستايل', 'صحة وطب', 'سياحة وسفر'];

export function PortalFooter({ onNotify }: PortalFooterProps) {
  return (
    <footer className="mt-14 no-print">
      {/* Sister Network Strip inspired by shabiba.com */}
      <div className="bg-[#f3f4f6] border-t border-neutral-200 py-5">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {PARTNER_OUTLETS.map((outlet) => (
              <button
                key={outlet.name}
                type="button"
                onClick={() => onNotify(`إحدى منصات مجموعة الشبيبة الإعلامية: ${outlet.name}`)}
                className="bg-white border border-neutral-200 rounded-sm px-3 py-2.5 text-center hover:border-[#b5272d] transition-colors cursor-pointer"
              >
                <div className="text-xs font-extrabold text-[#1c1917] truncate" dir="ltr">
                  {outlet.name}
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 truncate">{outlet.role}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main gray footer */}
      <div className="bg-[#e9ecef] border-t border-neutral-300/80 py-8">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-neutral-300">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-bold text-[#1f2226]">
              {NAV_CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <a
                    href={cat.target}
                    className="hover:text-[#b5272d] transition-colors whitespace-nowrap"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
              {EXTRA_FOOTER_LINKS.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onNotify(`قسم «${label}» ضمن أرشيف منصة الشبيبة`)}
                    className="hover:text-[#b5272d] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="shrink-0">
              <ShabibaWordmark size="lg" />
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#1f2226]">
            <button
              type="button"
              onClick={() => onNotify('قناة الشبيبة الإخبارية على الواتساب لمتابعة آخر الأخبار')}
              className="text-right inline-flex items-start gap-2 hover:text-[#197e3f] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#197e3f] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-semibold leading-relaxed">
                لمتابعة آخر وأهم الأخبار المحلية والعربية والعالمية اشترك في قناة الشبيبة الإخبارية على الواتساب
              </span>
            </button>
            <div className="md:text-left">
              <p className="font-semibold text-neutral-600 mb-1">تواصل معنا لعرض مشكلتك أو مشاركة مقالاتك</p>
              <a
                href="mailto:online@shabiba.com"
                className="inline-flex items-center gap-1.5 font-bold text-[#1c1917] hover:text-[#b5272d] transition-colors"
                dir="ltr"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>online@shabiba.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom dark copyright strip */}
      <div className="bg-[#1f2226] text-neutral-200 py-4 text-xs">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => onNotify('من نحن — صحيفة الشبيبة العُمانية')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              من نحن
            </button>
            <button
              type="button"
              onClick={() => onNotify('للإعلان عبر منصة الشبيبة: online@shabiba.com')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              للإعلان
            </button>
            <button
              type="button"
              onClick={() => onNotify('تواصل معنا: online@shabiba.com')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              تواصل معنا
            </button>
            <button
              type="button"
              onClick={() => onNotify('جميع المواد المنشورة تخضع لحقوق النشر والملكية الفكرية.')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              حقوق النشر
            </button>
          </div>
          <div className="text-neutral-400">
            جميع الحقوق محفوظة © AL SHABIBA 2026
          </div>
        </div>
      </div>
    </footer>
  );
}
