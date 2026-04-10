'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Palette, Globe } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: Zap,
    title: 'Instant Multi-Platform',
    description: 'One topic generates content for LinkedIn, Instagram, Facebook & WhatsApp.',
  },
  {
    icon: Palette,
    title: 'Visual Content',
    description: 'Auto-generate images, carousels, and branded visuals.',
  },
  {
    icon: Globe,
    title: 'Multi-Language',
    description: 'Create content in English, Hindi, or Hinglish.',
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Background glow */}
      <div className="absolute inset-0 glow-bg pointer-events-none" />

      {/* Hero */}
      <section className="relative max-w-4xl mx-auto px-4 pt-24 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muted border border-border text-sm text-muted-foreground mb-8">
            <Sparkles size={14} className="text-primary" />
            Your personal content studio
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Turn any idea into{' '}
            <span className="gradient-brand-text">content</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Enter a topic. Get professional posts for every platform, carousels,
            images, and branded visuals — all in seconds.
          </p>

          <Link
            href="/generate"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-btn text-white font-semibold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
          >
            Start Creating
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid sm:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg gradient-brand flex items-center justify-center mb-4">
                <feature.icon size={20} className="text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
