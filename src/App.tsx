import { useCallback, useEffect, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  Link2,
  Printer,
  Quote,
  User,
} from 'lucide-react';
import {
  ARTICLE_META,
  ARTICLE_SECTIONS,
  ARTICLE_TAGS,
  AUTHOR_BIO_FIELDS,
  AUTHOR_IMAGE_PATH,
  CLOSING_SECTION,
  EXCERPTS_NOTE,
  FUTURE_VISION_SECTION,
  INTRO_PARAGRAPHS,
  LITERARY_EXCERPTS,
  OPINION_STORIES,
  PortalStory,
  TOC_ITEMS,
} from './data/articleData';
import { PortalHeader } from './components/PortalHeader';
import { BookStructureSection } from './components/BookStructureSection';
import { Sidebar } from './components/Sidebar';
import { PortalFooter } from './components/PortalFooter';
import { SearchOverlay, StoryPreviewModal } from './components/SearchAndPreviewModals';

type FontSizeOption = 'sm' | 'md' | 'lg';

const FONT_SCALE_MAP: Record<FontSizeOption, string> = {
  sm: 'text-[15px]',
  md: 'text-[17px]',
  lg: 'text-[19px]',
};

const BOOKMARK_KEY = 'shabiba_saved_sajjad_article_v1';

export default function App() {
  const [fontSize, setFontSize] = useState<FontSizeOption>('md');
  const [bookmarked, setBookmarked] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(BOOKMARK_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [copiedLink, setCopiedLink] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState<PortalStory | null>(null);
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(TOC_ITEMS[0].id);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setReadingProgress(Math.min(100, Math.max(0, pct)));

      // Determine active TOC section
      let current = TOC_ITEMS[0].id;
      for (const item of TOC_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = item.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleBookmark = () => {
    const next = !bookmarked;
    setBookmarked(next);
    try {
      window.localStorage.setItem(BOOKMARK_KEY, next ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
    showToast(next ? 'تم حفظ المقال في قائمة القراءة' : 'تمت إزالة المقال من قائمة القراءة');
  };

  const handleShareCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast('تم نسخ رابط المقال للمشاركة');
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      showToast('يمكنك نسخ الرابط مباشرة من شريط المتصفح');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const bodySizeClass = FONT_SCALE_MAP[fontSize];

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f6f7] text-[#1c1917]">
      <PortalHeader
        readingProgress={readingProgress}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectStory={(story) => setSelectedStory(story)}
        onNotify={showToast}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 py-6">
        {/* Breadcrumb matching news portal structure */}
        <nav
          aria-label="مسار التصفح"
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-neutral-600 mb-4 no-print"
        >
          <a href="#top" className="hover:text-[#b5272d] transition-colors">
            الرئيسية
          </a>
          <ChevronLeft className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
          <a href="#article-start" className="hover:text-[#197e3f] transition-colors">
            {ARTICLE_META.category}
          </a>
          <ChevronLeft className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
          <span className="text-[#1c1917]">{ARTICLE_META.subCategory}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Article Column (Al Shabiba col-lg-8) */}
          <article
            id="article-start"
            className="lg:col-span-8 bg-white border border-neutral-200 rounded-sm overflow-hidden scroll-mt-20"
          >
            {/* Al Shabiba signature section header strip */}
            <div className="border-b-2 border-[#197e3f] px-5 sm:px-8 pt-5 pb-0 flex items-center justify-between gap-4">
              <div className="inline-block bg-[#197e3f] text-white text-sm font-extrabold px-4 py-1.5">
                {ARTICLE_META.category}
              </div>
              <span className="text-xs font-semibold text-neutral-500 pb-1.5 hidden sm:inline">
                ملف ثقافي خاص
              </span>
            </div>

            <div className="px-5 sm:px-8 py-6 sm:py-8">
              {/* Headline & Deck */}
              <header className="mb-6">
                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1c1917] leading-[1.38] mb-4 [text-wrap:balance]">
                  {ARTICLE_META.headline}
                </h1>

                <p className="text-base sm:text-lg font-bold text-[#b5272d] leading-[1.7] mb-5">
                  {ARTICLE_META.deck}
                </p>

                {/* Unboxed metadata & toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3.5 border-y border-neutral-200">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-neutral-600">
                    <span className="text-[#1c1917] font-bold">{ARTICLE_META.authorLine}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ARTICLE_META.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ARTICLE_META.publishedTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ARTICLE_META.readTime}</span>
                  </div>

                  {/* Interactive reading & sharing controls */}
                  <div className="flex items-center gap-1.5 shrink-0 no-print">
                    <div
                      className="inline-flex items-center border border-neutral-200 rounded-sm bg-neutral-50 p-0.5"
                      role="group"
                      aria-label="حجم الخط"
                    >
                      <button
                        type="button"
                        onClick={() => setFontSize('sm')}
                        className={`px-2 py-1 text-xs font-bold rounded-sm transition-colors cursor-pointer ${
                          fontSize === 'sm' ? 'bg-white text-[#1c1917] shadow-sm' : 'text-neutral-500 hover:text-[#1c1917]'
                        }`}
                        aria-label="خط أصغر"
                        title="تصغير الخط"
                      >
                        A-
                      </button>
                      <button
                        type="button"
                        onClick={() => setFontSize('md')}
                        className={`px-2 py-1 text-xs font-bold rounded-sm transition-colors cursor-pointer ${
                          fontSize === 'md' ? 'bg-white text-[#1c1917] shadow-sm' : 'text-neutral-500 hover:text-[#1c1917]'
                        }`}
                        aria-label="حجم الخط الافتراضي"
                        title="الخط الافتراضي"
                      >
                        A
                      </button>
                      <button
                        type="button"
                        onClick={() => setFontSize('lg')}
                        className={`px-2 py-1 text-xs font-bold rounded-sm transition-colors cursor-pointer ${
                          fontSize === 'lg' ? 'bg-white text-[#1c1917] shadow-sm' : 'text-neutral-500 hover:text-[#1c1917]'
                        }`}
                        aria-label="خط أكبر"
                        title="تكبير الخط"
                      >
                        A+
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleToggleBookmark}
                      className={`h-8 px-2.5 inline-flex items-center gap-1.5 text-xs font-bold border rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        bookmarked
                          ? 'bg-[#b5272d] border-[#b5272d] text-white'
                          : 'bg-white border-neutral-200 text-[#1c1917] hover:border-[#b5272d] hover:text-[#b5272d]'
                      }`}
                      aria-label={bookmarked ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                    >
                      {bookmarked ? (
                        <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span className="hidden sm:inline">{bookmarked ? 'محفوظ' : 'حفظ'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleShareCopy}
                      className="h-8 px-2.5 inline-flex items-center gap-1.5 text-xs font-bold border border-neutral-200 bg-white text-[#1c1917] hover:border-[#197e3f] hover:text-[#197e3f] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      aria-label="نسخ رابط المقال"
                    >
                      {copiedLink ? (
                        <Check className="w-3.5 h-3.5 text-[#197e3f]" aria-hidden="true" />
                      ) : (
                        <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span className="hidden sm:inline">{copiedLink ? 'تم النسخ' : 'مشاركة'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePrint}
                      className="h-8 w-8 inline-flex items-center justify-center border border-neutral-200 bg-white text-[#1c1917] hover:border-neutral-400 rounded-sm transition-colors cursor-pointer"
                      aria-label="طباعة المقال"
                      title="طباعة"
                    >
                      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </header>

              {/* Hero Editorial Photograph using the user's attached image */}
              <figure className="mb-8">
                <div className="bg-[#f1f2f4] border border-neutral-200 rounded-sm overflow-hidden flex justify-center">
                  {!heroImgError ? (
                    <div className="w-full relative aspect-[4/3] sm:aspect-[16/10] bg-[#1a1816] overflow-hidden">
                      <img
                        src={AUTHOR_IMAGE_PATH}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover object-center blur-xl opacity-35 scale-110"
                      />
                      <img
                        src={AUTHOR_IMAGE_PATH}
                        alt="الكاتب سجاد حسن شمير الغياض"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="relative z-10 w-full h-full object-contain object-center"
                      />
                    </div>
                  ) : (
                    <div className="w-full aspect-[16/10] flex flex-col items-center justify-center bg-neutral-100 text-neutral-500 p-6">
                      <User className="w-12 h-12 mb-2" aria-hidden="true" />
                      <span className="text-sm font-bold text-[#1c1917]">سجاد حسن شمير الغياض</span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600 border-b border-neutral-200 pb-3">
                  <span className="font-semibold">{ARTICLE_META.imageCaption}</span>
                  <span className="text-neutral-500">{ARTICLE_META.imageCredit}</span>
                </figcaption>
              </figure>

              {/* Article Body Prose */}
              <div className="max-w-[72ch] mx-auto">
                {/* Intro Lead */}
                <div className="space-y-4 mb-9">
                  {INTRO_PARAGRAPHS.map((paragraph, index) => (
                    <p
                      key={index}
                      className={`${bodySizeClass} leading-[1.95] ${
                        index === 0 ? 'font-bold text-[#1c1917]' : 'text-[#292524]'
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* All Thematic Sections */}
                {ARTICLE_SECTIONS.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24 mb-9">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#1c1917] leading-snug mb-3.5 pb-2 border-b border-neutral-200">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx} className={`${bodySizeClass} text-[#292524] leading-[1.95]`}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}

                {/* Interactive Book Structure (4 parts, 20 chapters) */}
                <BookStructureSection fontScaleClass={bodySizeClass} />

                {/* Literary Excerpts Block using Amiri Editorial Serif */}
                <section id="literary-excerpts" className="scroll-mt-24 my-10">
                  <div className="border-b-2 border-[#b5272d] pb-2 mb-6 flex items-center justify-between gap-2">
                    <span className="bg-[#b5272d] text-white text-sm font-bold px-3.5 py-1.5 inline-flex items-center gap-2">
                      <Quote className="w-4 h-4" aria-hidden="true" />
                      <span>نماذج أدبية من التصور الإبداعي للكتاب</span>
                    </span>
                  </div>

                  <div className="divide-y divide-neutral-200 border-y border-neutral-200 bg-[#fbf9f5]">
                    {LITERARY_EXCERPTS.map((excerpt, idx) => (
                      <blockquote
                        key={idx}
                        className="px-5 sm:px-8 py-6 text-center"
                      >
                        <p className="font-serif text-xl sm:text-2xl text-[#1c1917] leading-[1.85]">
                          {excerpt}
                        </p>
                      </blockquote>
                    ))}
                  </div>

                  <p className="mt-4 text-xs font-semibold text-neutral-600 bg-neutral-100 border border-neutral-200 rounded-sm px-4 py-3 leading-relaxed">
                    {EXCERPTS_NOTE}
                  </p>
                </section>

                {/* Future Vision Section */}
                <section id={FUTURE_VISION_SECTION.id} className="scroll-mt-24 mb-10">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1c1917] leading-snug mb-3.5 pb-2 border-b border-neutral-200">
                    {FUTURE_VISION_SECTION.heading}
                  </h2>
                  <div className="space-y-4">
                    {FUTURE_VISION_SECTION.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className={`${bodySizeClass} text-[#292524] leading-[1.95]`}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Author Bio Structured Fact Sheet */}
                <section id="author-bio" className="scroll-mt-24 my-10">
                  <div className="border-b-2 border-[#1f2226] pb-2 mb-5 flex items-center justify-between gap-2">
                    <span className="bg-[#1f2226] text-white text-sm font-bold px-3.5 py-1.5">
                      السيرة التعريفية للكاتب سجاد حسن شمير الغياض
                    </span>
                  </div>

                  <dl className="border border-neutral-200 rounded-sm divide-y divide-neutral-200 overflow-hidden">
                    {AUTHOR_BIO_FIELDS.map((field) => (
                      <div
                        key={field.label}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3 bg-white even:bg-[#f9fafb]"
                      >
                        <dt className="text-sm font-extrabold text-[#1c1917]">{field.label}</dt>
                        <dd className="sm:col-span-2 text-sm font-semibold text-[#292524] leading-relaxed">
                          {field.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                {/* Closing Section */}
                <section id={CLOSING_SECTION.id} className="scroll-mt-24 mb-8">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1c1917] leading-snug mb-3.5 pb-2 border-b border-neutral-200">
                    {CLOSING_SECTION.heading}
                  </h2>
                  <div className="space-y-4">
                    {CLOSING_SECTION.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className={`${bodySizeClass} text-[#292524] leading-[1.95]`}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-7 py-5 px-5 sm:px-6 border-y-2 border-[#1c1917] bg-[#fafafa]">
                    <p className="text-base sm:text-lg font-extrabold text-[#1c1917] leading-[1.85]">
                      {CLOSING_SECTION.signature}
                    </p>
                  </div>
                </section>

                {/* Quiet unboxed tags & bottom actions */}
                <div className="pt-5 border-t border-neutral-200 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-neutral-600">
                    <span className="font-extrabold text-[#1c1917]">الكلمات المفتاحية:</span>
                    {ARTICLE_TAGS.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        <span className="hover:text-[#b5272d] transition-colors">{tag}</span>
                        {idx < ARTICLE_TAGS.length - 1 && (
                          <span className="text-neutral-300" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-100 no-print">
                    <span className="text-xs font-semibold text-neutral-500">
                      نُشر في القسم الثقافي — صحيفة الشبيبة
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleBookmark}
                        className="px-3.5 py-2 text-xs font-bold border border-neutral-200 bg-white text-[#1c1917] hover:border-[#b5272d] hover:text-[#b5272d] rounded-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {bookmarked ? (
                          <BookmarkCheck className="w-3.5 h-3.5 text-[#b5272d]" aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{bookmarked ? 'محفوظ في قائمتك' : 'حفظ المقال'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleShareCopy}
                        className="px-3.5 py-2 text-xs font-bold bg-[#b5272d] hover:bg-[#9c2025] text-white rounded-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>نسخ رابط الخبر</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Sticky Sidebar (Al Shabiba col-lg-4) */}
          <div className="lg:col-span-4">
            <Sidebar
              activeSectionId={activeSectionId}
              onSelectStory={(story) => setSelectedStory(story)}
            />
          </div>
        </div>

        {/* Related Stories Bottom Row matching Al Shabiba section cards */}
        <section className="mt-10 no-print" aria-label="اقرأ أيضًا في الشبيبة">
          <div className="border-b-2 border-[#b5272d] pb-2 mb-5 flex items-center justify-between">
            <h2 className="bg-[#b5272d] text-white text-sm font-extrabold px-4 py-1.5">
              اقرأ أيضًا في الشبيبة
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OPINION_STORIES.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setSelectedStory(story)}
                className="text-right bg-white border border-neutral-200 rounded-sm overflow-hidden hover:border-[#b5272d] transition-colors flex flex-col cursor-pointer group"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: story.categoryColor }}
                  aria-hidden="true"
                />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-semibold text-neutral-500 mb-2">
                    {story.category} · {story.timeAgo}
                  </div>
                  <h3 className="text-base font-extrabold text-[#1c1917] group-hover:text-[#b5272d] transition-colors leading-snug mb-2">
                    {story.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-auto pt-2">
                    {story.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <PortalFooter onNotify={showToast} />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectStory={(story) => setSelectedStory(story)}
      />

      <StoryPreviewModal story={selectedStory} onClose={() => setSelectedStory(null)} />

      {/* Subtle toast feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 bg-[#1f2226] text-white text-xs font-bold px-4 py-3 rounded-sm shadow-lg border border-white/10 no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
