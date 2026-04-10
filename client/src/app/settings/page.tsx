'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Key, Eye, EyeOff, Save, Trash2, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { getApiKeys, saveApiKeys, clearApiKeys, hasRequiredKeys, AI_PROVIDERS, type ApiKeys, type AiProvider } from '@/lib/keys';

const providerKeyMap: Record<AiProvider, keyof ApiKeys> = {
  gemini: 'geminiKey',
  openai: 'openaiKey',
  groq: 'groqKey',
  cohere: 'cohereKey',
};

export default function SettingsPage() {
  const [keys, setKeys] = useState<ApiKeys>({
    activeProvider: 'gemini',
    geminiKey: '',
    openaiKey: '',
    groqKey: '',
    cohereKey: '',
    cloudinaryCloudName: '',
    cloudinaryApiKey: '',
    cloudinaryApiSecret: '',
  });
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setKeys(getApiKeys());
  }, []);

  const handleChange = (key: keyof ApiKeys, value: string) => {
    setKeys((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleProviderChange = (provider: AiProvider) => {
    setKeys((prev) => ({ ...prev, activeProvider: provider }));
    setSaved(false);
  };

  const handleSave = () => {
    saveApiKeys(keys);
    setSaved(true);
    toast.success('API keys saved securely in your browser');
  };

  const handleClear = () => {
    clearApiKeys();
    setKeys({
      activeProvider: 'gemini',
      geminiKey: '',
      openaiKey: '',
      groqKey: '',
      cohereKey: '',
      cloudinaryCloudName: '',
      cloudinaryApiKey: '',
      cloudinaryApiSecret: '',
    });
    setSaved(false);
    toast.success('All API keys cleared');
  };

  const toggleShow = (key: string) => {
    setShowKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeKey = keys[providerKeyMap[keys.activeProvider]] as string;
  const isReady = !!activeKey.trim();

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      <div className="absolute inset-0 glow-bg pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-4 pt-12 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg gradient-brand flex items-center justify-center">
              <Key size={20} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold">Settings</h1>
          </div>
          <p className="text-muted-foreground mb-8">
            Add your API key to start generating content. Use whichever provider you have — keys are stored locally in your browser.
          </p>

          {/* Status banner */}
          <div
            className={`flex items-center gap-3 p-4 rounded-xl mb-8 border ${
              isReady
                ? 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400'
                : 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400'
            }`}
          >
            {isReady ? (
              <>
                <CheckCircle size={20} />
                <span className="text-sm font-medium">Ready to generate content using {AI_PROVIDERS.find(p => p.value === keys.activeProvider)?.label}</span>
              </>
            ) : (
              <>
                <AlertCircle size={20} />
                <span className="text-sm font-medium">Add an API key to get started</span>
              </>
            )}
          </div>

          {/* AI Provider Selection */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-medium mb-3">
              <Sparkles size={14} />
              Choose AI Provider
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {AI_PROVIDERS.map((provider) => {
                const isActive = keys.activeProvider === provider.value;
                const hasKey = !!(keys[providerKeyMap[provider.value]] as string).trim();
                return (
                  <button
                    key={provider.value}
                    onClick={() => handleProviderChange(provider.value)}
                    className={`relative p-3 rounded-xl text-sm font-medium transition-all border ${
                      isActive
                        ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20'
                        : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/30'
                    }`}
                  >
                    {provider.label}
                    {provider.free && (
                      <span className={`block text-[10px] mt-0.5 ${isActive ? 'text-primary-foreground/70' : 'text-green-500'}`}>
                        Free tier
                      </span>
                    )}
                    {hasKey && !isActive && (
                      <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-green-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Provider Key Input */}
          {AI_PROVIDERS.map((provider) => {
            if (provider.value !== keys.activeProvider) return null;
            const fieldKey = providerKeyMap[provider.value];
            return (
              <div key={provider.value} className="mb-8">
                <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                  {provider.label} API Key
                  <span className="text-red-500 text-xs">Required</span>
                </label>
                <div className="relative">
                  <input
                    type={showKeys[fieldKey] ? 'text' : 'password'}
                    value={keys[fieldKey] as string}
                    onChange={(e) => handleChange(fieldKey, e.target.value)}
                    placeholder={provider.placeholder}
                    className="w-full px-4 py-3 pr-12 rounded-xl bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground placeholder:text-muted-foreground font-mono text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => toggleShow(fieldKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showKeys[fieldKey] ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{provider.helpText}</p>
              </div>
            );
          })}

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">Optional — Image Features</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Cloudinary Fields */}
          <div className="space-y-5 mb-8">
            {[
              { key: 'cloudinaryCloudName' as keyof ApiKeys, label: 'Cloudinary Cloud Name', placeholder: 'your-cloud-name', helpText: 'Needed for image uploads & watermarks' },
              { key: 'cloudinaryApiKey' as keyof ApiKeys, label: 'Cloudinary API Key', placeholder: '123456789012345', helpText: 'Found in Cloudinary dashboard' },
              { key: 'cloudinaryApiSecret' as keyof ApiKeys, label: 'Cloudinary API Secret', placeholder: 'your-api-secret', helpText: 'Found in Cloudinary dashboard' },
            ].map((field) => (
              <div key={field.key}>
                <label className="text-sm font-medium mb-1.5 block">{field.label}</label>
                <div className="relative">
                  <input
                    type={showKeys[field.key] ? 'text' : 'password'}
                    value={keys[field.key] as string}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 pr-12 rounded-xl bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground placeholder:text-muted-foreground font-mono text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => toggleShow(field.key)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showKeys[field.key] ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{field.helpText}</p>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl gradient-btn text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-xl transition-all"
            >
              <Save size={18} />
              {saved ? 'Saved!' : 'Save Keys'}
            </button>
            <button
              onClick={handleClear}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border text-muted-foreground hover:text-red-500 hover:border-red-500/30 font-medium transition-colors"
            >
              <Trash2 size={18} />
              Clear All
            </button>
          </div>

          {/* Info box */}
          <div className="mt-8 p-4 rounded-xl bg-muted border border-border">
            <h3 className="text-sm font-semibold mb-2">How it works</h3>
            <ul className="text-xs text-muted-foreground space-y-1.5">
              <li>Pick any AI provider — use whichever key you have</li>
              <li>Keys are stored in your browser only — never sent to our servers</li>
              <li>Gemini, Groq & Cohere have generous free tiers</li>
              <li>You can add keys for multiple providers and switch anytime</li>
              <li>Cloudinary keys are optional (only needed for image features)</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
