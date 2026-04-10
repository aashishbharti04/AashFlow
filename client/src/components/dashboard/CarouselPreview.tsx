'use client';

import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Copy, Check, Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { copyToClipboard } from '@/lib/utils';
import html2canvas from 'html2canvas';

interface CarouselPreviewProps {
  slides: string[];
  topic?: string;
}

const SLIDE_COLORS = [
  { bg: 'linear-gradient(135deg, #4F46E5, #9333EA, #06B6D4)', accent: '#06B6D4' },
  { bg: 'linear-gradient(135deg, #7C3AED, #4F46E5)', accent: '#818CF8' },
  { bg: 'linear-gradient(135deg, #7E22CE, #DB2777)', accent: '#F472B6' },
  { bg: 'linear-gradient(135deg, #2563EB, #06B6D4)', accent: '#22D3EE' },
  { bg: 'linear-gradient(135deg, #4338CA, #3B82F6)', accent: '#60A5FA' },
  { bg: 'linear-gradient(135deg, #C026D3, #9333EA)', accent: '#C084FC' },
  { bg: 'linear-gradient(135deg, #0891B2, #2563EB)', accent: '#38BDF8' },
  { bg: 'linear-gradient(135deg, #6D28D9, #D946EF)', accent: '#E879F9' },
  { bg: 'linear-gradient(135deg, #1D4ED8, #6366F1)', accent: '#A5B4FC' },
  { bg: 'linear-gradient(135deg, #9333EA, #4F46E5, #06B6D4)', accent: '#06B6D4' },
];

function getSlideLayout(index: number, total: number, text: string) {
  if (index === 0) return 'hook';
  if (index === total - 1) return 'cta';
  return 'content';
}

export function CarouselPreview({ slides, topic }: CarouselPreviewProps) {
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);

  if (!slides || slides.length === 0) return null;

  const handleCopyAll = async () => {
    const allText = slides.map((s, i) => `Slide ${i + 1}: ${s}`).join('\n\n');
    await copyToClipboard(allText);
    setCopied(true);
    toast.success('All slides copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSlide = async (index: number) => {
    const el = slideRef.current;
    if (!el) return null;

    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: null,
      useCORS: true,
    });
    return canvas;
  };

  const handleDownloadCurrent = async () => {
    setDownloading(true);
    try {
      const canvas = await downloadSlide(current);
      if (!canvas) return;
      const link = document.createElement('a');
      link.download = `slide-${current + 1}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.success('Slide downloaded!');
    } catch {
      toast.error('Download failed');
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadAll = async () => {
    setDownloading(true);
    try {
      const original = current;
      for (let i = 0; i < slides.length; i++) {
        setCurrent(i);
        await new Promise((r) => setTimeout(r, 100));
        const canvas = await downloadSlide(i);
        if (!canvas) continue;
        const link = document.createElement('a');
        link.download = `slide-${i + 1}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        await new Promise((r) => setTimeout(r, 200));
      }
      setCurrent(original);
      toast.success(`${slides.length} slides downloaded!`);
    } catch {
      toast.error('Download failed');
    } finally {
      setDownloading(false);
    }
  };

  const layout = getSlideLayout(current, slides.length, slides[current]);
  const colors = SLIDE_COLORS[current % SLIDE_COLORS.length];

  // Random corners for branding and slide number per slide index
  const corners = ['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'];
  const brandCorner = corners[(current * 3 + 1) % 4];
  const numberCorner = corners[(current * 7 + 2) % 4];

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="font-semibold">Carousel ({slides.length} slides)</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyAll}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm hover:bg-muted transition-colors text-muted-foreground"
          >
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            Copy All
          </button>
          <button
            onClick={handleDownloadCurrent}
            disabled={downloading}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm hover:bg-muted transition-colors text-muted-foreground"
          >
            <Download size={14} />
            Save Slide
          </button>
          <button
            onClick={handleDownloadAll}
            disabled={downloading}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm gradient-btn text-white transition-colors"
          >
            {downloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
            Save All
          </button>
        </div>
      </div>

      {/* Slide preview */}
      <div
        ref={slideRef}
        className="relative aspect-square max-w-sm mx-auto rounded-2xl p-1 mb-4 overflow-hidden"
        style={{ background: colors.bg }}
      >
        {/* Inner card */}
        <div className="w-full h-full rounded-xl bg-black/20 backdrop-blur-sm flex flex-col relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />

          {/* Slide number - random corner */}
          <div className={`absolute ${numberCorner} w-7 h-7 rounded-full bg-white/15 flex items-center justify-center`}>
            <span className="text-white/70 text-[10px] font-bold">{current + 1}</span>
          </div>

          {/* Branding - random corner */}
          <div className={`absolute ${brandCorner}`}>
            <span className="text-white/20 text-[6px] font-medium">created by AashFlow</span>
          </div>

          {/* Content area */}
          <div className="flex-1 flex flex-col justify-center px-8 py-12">
            {layout === 'hook' && (
              <>
                {topic && (
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white/80 text-[10px] font-medium uppercase tracking-wider">
                      {topic.slice(0, 30)}
                    </span>
                  </div>
                )}
                <h2 className="text-white text-2xl font-bold leading-tight">
                  {slides[current]}
                </h2>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-8 h-1 rounded-full bg-white/60" />
                  <span className="text-white/50 text-xs">Swipe to read</span>
                </div>
              </>
            )}

            {layout === 'content' && (
              <>
                <div className="mb-4" style={{ borderLeft: `3px solid ${colors.accent}`, paddingLeft: '12px' }}>
                  <span className="text-white/50 text-xs font-medium uppercase tracking-wider">
                    Point {current}
                  </span>
                </div>
                <p className="text-white text-base font-medium leading-relaxed">
                  {slides[current]}
                </p>
              </>
            )}

            {layout === 'cta' && (
              <div className="text-center">
                <p className="text-white text-lg font-bold leading-relaxed mb-6">
                  {slides[current]}
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/20 border border-white/30">
                  <span className="text-white text-sm font-semibold">Follow for more</span>
                  <span className="text-white">→</span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom bar */}
          <div className="px-6 pb-4 flex items-center justify-between">
            <div className="flex gap-1">
              {slides.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all ${
                    i === current ? 'w-4 bg-white' : 'w-1.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-white/40 text-[10px]">{current + 1}/{slides.length}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setCurrent(Math.max(0, current - 1))}
          disabled={current === 0}
          className="p-2 rounded-lg hover:bg-muted disabled:opacity-30 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all ${
                i === current ? 'w-6 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-border hover:bg-muted-foreground'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrent(Math.min(slides.length - 1, current + 1))}
          disabled={current === slides.length - 1}
          className="p-2 rounded-lg hover:bg-muted disabled:opacity-30 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
