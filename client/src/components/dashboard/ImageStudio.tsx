'use client';

import { useState, useRef } from 'react';
import { Download, Loader2, ImageIcon, Check } from 'lucide-react';
import { toast } from 'sonner';
import { api, type UnsplashImage } from '@/lib/api';
import html2canvas from 'html2canvas';

interface ImageStudioProps {
  topic: string;
}

export function ImageStudio({ topic }: ImageStudioProps) {
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [selected, setSelected] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [overlay, setOverlay] = useState(true);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await api.generateImage(topic);
      setImages(result.data.images);
      setSelected(0);
      toast.success(`${result.data.images.length} images found!`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Image search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!previewRef.current) return;
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        backgroundColor: null,
        useCORS: true,
        allowTaint: true,
      });
      const link = document.createElement('a');
      link.download = `aashflow-${topic.slice(0, 20).replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.success('Image downloaded!');
    } catch {
      // Fallback: direct download
      if (images[selected]) {
        const link = document.createElement('a');
        link.href = images[selected].url;
        link.download = `aashflow-${topic.slice(0, 20).replace(/\s+/g, '-')}.png`;
        link.target = '_blank';
        link.click();
      }
    }
  };

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex items-center gap-2">
          <ImageIcon size={18} />
          Image Studio
        </h3>
        {images.length > 0 && (
          <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={overlay}
              onChange={(e) => setOverlay(e.target.checked)}
              className="rounded accent-primary"
            />
            Brand overlay
          </label>
        )}
      </div>

      {images.length > 0 ? (
        <div className="space-y-4">
          {/* Main preview with branding overlay */}
          <div
            ref={previewRef}
            className="relative rounded-xl overflow-hidden aspect-square max-w-md mx-auto"
          >
            <img
              src={images[selected].url}
              alt={images[selected].alt}
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />

            {overlay && (
              <>
                {/* Bottom gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />

                {/* Topic text */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-bold text-lg leading-tight drop-shadow-lg">
                    {topic.length > 60 ? topic.slice(0, 60) + '...' : topic}
                  </p>
                </div>

                {/* Branding */}
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/40 backdrop-blur-sm">
                  <span className="text-white/70 text-[8px] font-medium">created by AashFlow</span>
                </div>
              </>
            )}
          </div>

          {/* Photo credit */}
          <p className="text-center text-[10px] text-muted-foreground">
            Photo by{' '}
            <a href={images[selected].creditLink} target="_blank" rel="noopener noreferrer" className="underline">
              {images[selected].credit}
            </a>
          </p>

          {/* Image grid - choose from options */}
          <div className="grid grid-cols-6 gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  i === selected ? 'border-primary ring-2 ring-primary/30' : 'border-transparent hover:border-border'
                }`}
              >
                <img src={img.thumb} alt={img.alt} className="w-full h-full object-cover" />
                {i === selected && (
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                    <Check size={16} className="text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2 justify-center">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg gradient-btn text-white text-sm font-medium"
            >
              <Download size={16} />
              Download
            </button>
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-muted border border-border text-sm font-medium hover:bg-border transition-colors"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : null}
              Find More
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-16 rounded-xl border-2 border-dashed border-border hover:border-primary/50 transition-colors flex flex-col items-center gap-3 text-muted-foreground"
        >
          {loading ? (
            <>
              <Loader2 size={32} className="animate-spin" />
              <span className="text-sm">Finding images...</span>
            </>
          ) : (
            <>
              <ImageIcon size={32} />
              <span className="text-sm font-medium">Click to find images for this topic</span>
              <span className="text-xs">Free stock photos with branded overlay</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
