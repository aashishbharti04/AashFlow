'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { PostCard } from '@/components/dashboard/PostCard';
import { CarouselPreview } from '@/components/dashboard/CarouselPreview';
import { ImageStudio } from '@/components/dashboard/ImageStudio';
import { api, type GenerateResponse } from '@/lib/api';
import { platformIcons, platformLabels } from '@/lib/utils';

const tabs = ['linkedin', 'instagram', 'facebook', 'whatsapp', 'carousel', 'images'] as const;
type Tab = (typeof tabs)[number];

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<GenerateResponse['data'] | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('linkedin');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('aashflow_result');
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      const sourceLink = sessionStorage.getItem('aashflow_source_link') || '';
      await api.savePost({
        topic: data.topic,
        language: data.language,
        platforms: data.platforms,
        carousel: data.carousel,
        sourceLink,
      });
      toast.success('Saved to history!');
    } catch (error) {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-24 text-center">
        <p className="text-muted-foreground mb-4">No content generated yet.</p>
        <button
          onClick={() => router.push('/generate')}
          className="px-6 py-3 rounded-xl gradient-btn text-white font-medium"
        >
          Create Content
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">{data.topic}</h1>
            <p className="text-sm text-muted-foreground capitalize">{data.language}</p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg gradient-btn text-white text-sm font-medium disabled:opacity-50"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab === 'carousel'
                ? 'Carousel'
                : tab === 'images'
                ? 'Images'
                : `${platformIcons[tab] || ''} ${platformLabels[tab] || tab}`}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          {activeTab === 'carousel' ? (
            <CarouselPreview slides={data.carousel.slides} topic={data.topic} />
          ) : activeTab === 'images' ? (
            <ImageStudio topic={data.topic} />
          ) : (
            <PostCard
              platform={activeTab}
              content={data.platforms[activeTab as keyof typeof data.platforms]}
              icon={platformIcons[activeTab] || ''}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
