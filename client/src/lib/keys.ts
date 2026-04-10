const STORAGE_KEY = 'aashflow_api_keys';

export type AiProvider = 'gemini' | 'openai' | 'groq' | 'cohere';

export interface ApiKeys {
  activeProvider: AiProvider;
  geminiKey: string;
  openaiKey: string;
  groqKey: string;
  cohereKey: string;
  cloudinaryCloudName: string;
  cloudinaryApiKey: string;
  cloudinaryApiSecret: string;
}

export const AI_PROVIDERS: { value: AiProvider; label: string; placeholder: string; helpText: string; free: boolean }[] = [
  { value: 'gemini', label: 'Google Gemini', placeholder: 'AIzaSy...', helpText: 'Free tier at aistudio.google.com', free: true },
  { value: 'openai', label: 'OpenAI', placeholder: 'sk-...', helpText: 'Paid — get key at platform.openai.com', free: false },
  { value: 'groq', label: 'Groq', placeholder: 'gsk_...', helpText: 'Free tier at console.groq.com', free: true },
  { value: 'cohere', label: 'Cohere', placeholder: '...', helpText: 'Free tier at dashboard.cohere.com', free: true },
];

const EMPTY_KEYS: ApiKeys = {
  activeProvider: 'gemini',
  geminiKey: '',
  openaiKey: '',
  groqKey: '',
  cohereKey: '',
  cloudinaryCloudName: '',
  cloudinaryApiKey: '',
  cloudinaryApiSecret: '',
};

export function getApiKeys(): ApiKeys {
  if (typeof window === 'undefined') return EMPTY_KEYS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_KEYS;
    return { ...EMPTY_KEYS, ...JSON.parse(raw) };
  } catch {
    return EMPTY_KEYS;
  }
}

export function saveApiKeys(keys: ApiKeys): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
}

export function clearApiKeys(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function hasRequiredKeys(): boolean {
  const keys = getApiKeys();
  const providerKey = getActiveProviderKey(keys);
  return !!providerKey;
}

function getActiveProviderKey(keys: ApiKeys): string {
  switch (keys.activeProvider) {
    case 'gemini': return keys.geminiKey;
    case 'openai': return keys.openaiKey;
    case 'groq': return keys.groqKey;
    case 'cohere': return keys.cohereKey;
    default: return '';
  }
}

export function getApiHeaders(): Record<string, string> {
  const keys = getApiKeys();
  const headers: Record<string, string> = {};

  headers['x-ai-provider'] = keys.activeProvider;

  const providerKey = getActiveProviderKey(keys);
  if (providerKey) headers['x-ai-key'] = providerKey;

  if (keys.cloudinaryCloudName) headers['x-cloudinary-cloud-name'] = keys.cloudinaryCloudName;
  if (keys.cloudinaryApiKey) headers['x-cloudinary-api-key'] = keys.cloudinaryApiKey;
  if (keys.cloudinaryApiSecret) headers['x-cloudinary-api-secret'] = keys.cloudinaryApiSecret;
  return headers;
}
