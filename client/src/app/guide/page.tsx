'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Settings, Sparkles, LayoutDashboard, Download, Save, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '1',
    icon: Settings,
    title: 'Add Your API Key',
    description: 'Go to Settings and add your free API key. We support Google Gemini, OpenAI, Groq, and Cohere. Gemini, Groq & Cohere are completely free!',
    link: '/settings',
    linkText: 'Go to Settings',
    color: 'from-violet-600 to-purple-600',
  },
  {
    number: '2',
    icon: Sparkles,
    title: 'Enter Your Topic',
    description: 'Go to Create page. Type any topic you want to post about. Choose your language — English, Hindi, or Hinglish. Click "Generate Content".',
    link: '/generate',
    linkText: 'Start Creating',
    color: 'from-indigo-600 to-blue-600',
  },
  {
    number: '3',
    icon: LayoutDashboard,
    title: 'View Your Posts',
    description: 'Your content appears in the Dashboard with separate tabs — LinkedIn, Instagram, Facebook, WhatsApp, Carousel, and Images. Each post is optimized for that platform.',
    link: '/dashboard',
    linkText: 'View Dashboard',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    number: '4',
    icon: Download,
    title: 'Copy, Edit & Download',
    description: 'Copy any post with one click. Edit it if you want. Download carousel slides as images. Find stock photos for your topic in the Images tab.',
    link: null,
    linkText: null,
    color: 'from-cyan-600 to-teal-600',
  },
  {
    number: '5',
    icon: Save,
    title: 'Save for Later',
    description: 'Click Save to keep your generated content. Find it anytime in the History page. You can view, reuse, or delete old posts.',
    link: '/history',
    linkText: 'View History',
    color: 'from-teal-600 to-green-600',
  },
];

const faqs = [
  {
    q: 'Is it free to use?',
    a: 'Yes! Use a free API key from Gemini, Groq, or Cohere. No payment needed.',
  },
  {
    q: 'Where do I get an API key?',
    a: 'Go to aistudio.google.com (Gemini), console.groq.com (Groq), or dashboard.cohere.com (Cohere). Sign up and create a key — it takes 1 minute.',
  },
  {
    q: 'Are my API keys safe?',
    a: 'Yes. Your keys are stored only in your browser (localStorage). We never send them to our servers or store them anywhere.',
  },
  {
    q: 'What languages are supported?',
    a: 'English, Hindi (Devanagari script), and Hinglish (Hindi in English letters mixed with English).',
  },
  {
    q: 'Can I download carousel slides?',
    a: 'Yes! Click "Save Slide" to download the current slide, or "Save All" to download all 10 slides as PNG images.',
  },
  {
    q: 'What if my API key stops working?',
    a: 'Free keys have daily limits. Wait 24 hours or create a new key in a new project. You can also switch to a different provider in Settings.',
  },
];

export default function GuidePage() {
  return (
    <div className="relative">
      <div className="absolute inset-0 glow-bg pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 pt-12 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">
              How to Use <span className="gradient-brand-text">AashFlow</span>
            </h1>
            <p className="text-muted-foreground">
              Generate social media posts in 5 simple steps
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-6 mb-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/20 transition-colors"
              >
                {/* Step number */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                  <span className="text-white text-lg font-bold">{step.number}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1 flex items-center gap-2">
                    <step.icon size={18} className="text-primary" />
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                  {step.link && (
                    <Link
                      href={step.link}
                      className="inline-flex items-center gap-1 mt-2 text-sm text-primary hover:underline font-medium"
                    >
                      {step.linkText} <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Start */}
          <div className="text-center mb-16">
            <Link
              href="/settings"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-btn text-white font-semibold text-lg shadow-lg shadow-primary/25 hover:shadow-xl transition-all"
            >
              Get Started Now
              <ArrowRight size={20} />
            </Link>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-center">Common Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                  className="p-4 rounded-xl bg-card border border-border"
                >
                  <h4 className="font-medium mb-1">{faq.q}</h4>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
