import { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Menu,
  Megaphone,
  Pause,
  Play,
  Radio,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { BREAKING_NEWS_TICKER, NAV_CATEGORIES, PortalStory } from '../data/articleData';

interface PortalHeaderProps {
  readingProgress: number;
  onOpenSearch: () => void;
  onSelectStory: (story: PortalStory) => void;
  onNotify: (message: string) => void;
}

export function ShabibaWordmark({ light = false, size = 'md' }: { light?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const heightClass = size === 'lg' ? 'h-10' : size === 'sm' ? 'h-7' : 'h-8';
  return (
    <span className={`inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0 ${heightClass}`}>
      <span
        className="inline-flex items-center justify-center rounded-sm font-black leading-none text-white px-2 py-1 text-base tracking-tight"
        style={{ backgroundColor: '#B5272D' }}
        aria-hidden="true"
      >
        ش
      </span>
      <span
        className={`font-black leading-none tracking-tight ${
          size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl'
        } ${light ? 'text-white' : 'text-[#1c1917]'}`}
      >
        الشبيبة
      </span>
    </span>
  );
}

export function PortalHeader({ readingProgress, onOpenSearch, onSelectStory, onNotify }: PortalHeaderProps) {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % BREAKING_NEWS_TICKER.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentStory = BREAKING_NEWS_TICKER[tickerIndex];

  const handleNext = () => {
    setTickerIndex((prev) => (prev + 1) % BREAKING_NEWS_TICKER.length);
  };

  const handlePrev = () => {
    setTickerIndex((prev) => (prev - 1 + BREAKING_NEWS_TICKER.length) % BREAKING_NEWS_TICKER.length);
  };

  const scrollToTarget = (selector: string) => {
    setMobileMenuOpen(false);
    if (selector === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="no-print">
      {/* Top dark utility bar matching shabiba.com */}
      <div className="hidden md:block bg-[#1f2226] text-white text-xs">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between h-9">
          <div className="flex items-center gap-2 text-neutral-200 whitespace-nowrap shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#f6bc25]" aria-hidden="true" />
            <span>الجمعة ٢٥ / ديسمبر / ٢٠٢٦</span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap shrink-0">
            <button
              type="button"
              onClick={() => onNotify('تم نسخ رابط حساب الشبيبة الرسمي')}
              className="px-2.5 h-9 text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="مشاركة منصة الشبيبة"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>تابعنا</span>
            </button>
            <button
              type="button"
              onClick={() => onNotify('بث الشبيبة الإذاعي متاح عبر الموقع الرسمي shabiba.fm')}
              className="h-9 px-3.5 bg-[#b5272d] hover:bg-[#9c2025] text-white font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Radio className="w-3.5 h-3.5" aria-hidden="true" />
              <span>بث الشبيبة</span>
            </button>
            <button
              type="button"
              onClick={() => onNotify('للاستفسارات الإعلانية: online@shabiba.com')}
              className="h-9 px-3.5 bg-[#31353b] hover:bg-[#3f444c] text-white font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>للإعلان</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar matching Al Shabiba .navSticky */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-neutral-200 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#top');
              }}
              className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5272d] rounded-sm"
              aria-label="الشبيبة الرئيسية"
            >
              <ShabibaWordmark size="md" />
            </a>

            <nav aria-label="الأقسام الرئيسية" className="hidden lg:flex items-center gap-5">
              {NAV_CATEGORIES.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToTarget(item.target)}
                  className="text-sm font-bold text-[#232323] hover:text-[#b5272d] transition-colors py-1 border-b-2 border-transparent hover:border-[#b5272d] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#1c1917] hover:bg-neutral-100 transition-colors cursor-pointer"
              aria-label="ابحث في الموقع"
              title="بحث"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-[#1c1917] hover:bg-neutral-100 transition-colors cursor-pointer"
              aria-label="فتح القائمة"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Reading progress hairline */}
        <div className="h-[3px] w-full bg-neutral-100 overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-[#b5272d] transition-transform duration-150 ease-out origin-right"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, readingProgress / 100))})` }}
          />
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#f8f9fa] border-t border-neutral-200 px-4 py-3">
            <div className="flex items-center gap-2 text-xs text-neutral-600 mb-3 pb-2 border-b border-neutral-200">
              <Calendar className="w-3.5 h-3.5 text-[#b5272d]" aria-hidden="true" />
              <span>الجمعة ٢٥ / ديسمبر / ٢٠٢٦</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {NAV_CATEGORIES.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToTarget(item.target)}
                  className="text-right px-3 py-2 text-sm font-bold text-[#1c1917] bg-white border border-neutral-200 rounded-sm hover:border-[#b5272d] hover:text-[#b5272d] transition-colors whitespace-nowrap truncate cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Iconic Al Shabiba Yellow Breaking News Bar */}
      <div className="bg-[#f6bc25] border-b border-[#e5ab14]">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center h-10 gap-3">
          <span className="bg-[#b5272d] text-white text-xs font-extrabold px-3 h-full inline-flex items-center whitespace-nowrap shrink-0">
            عاجل
          </span>

          <div className="flex-1 min-w-0 overflow-hidden">
            <button
              key={currentStory.id}
              type="button"
              onClick={() => {
                if (currentStory.featured) {
                  scrollToTarget('#article-start');
                } else {
                  onSelectStory(currentStory);
                }
              }}
              className="ticker-animate w-full text-right flex items-center gap-2 text-sm font-bold text-[#1c1917] hover:text-[#7f171c] transition-colors truncate cursor-pointer"
            >
              <span className="truncate">{currentStory.title}</span>
              <span className="hidden sm:inline text-xs font-semibold text-[#543c00] whitespace-nowrap shrink-0">
                · {currentStory.timeAgo}
              </span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="w-7 h-7 inline-flex items-center justify-center rounded-sm text-[#1c1917] hover:bg-black/10 transition-colors cursor-pointer"
              aria-label="الخبر السابق"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="w-7 h-7 inline-flex items-center justify-center rounded-sm text-[#1c1917] hover:bg-black/10 transition-colors cursor-pointer"
              aria-label={isPaused ? 'تشغيل الشريط' : 'إيقاف الشريط مؤقتًا'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-7 h-7 inline-flex items-center justify-center rounded-sm text-[#1c1917] hover:bg-black/10 transition-colors cursor-pointer"
              aria-label="الخبر التالي"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
