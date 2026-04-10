import { getApiHeaders } from './keys';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const keyHeaders = getApiHeaders();

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...keyHeaders,
      ...options.headers,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

export interface PlatformContent {
  linkedin: string;
  instagram: string;
  facebook: string;
  whatsapp: string;
}

export interface GenerateResponse {
  success: boolean;
  data: {
    topic: string;
    language: string;
    platforms: PlatformContent;
    carousel: { slides: string[] };
  };
}

export interface UnsplashImage {
  url: string;
  thumb: string;
  alt: string;
  credit: string;
  creditLink: string;
}

export interface ImageResponse {
  success: boolean;
  data: {
    images: UnsplashImage[];
  };
}

export interface Post {
  _id: string;
  topic: string;
  language: string;
  platforms: PlatformContent;
  carousel: { slides: string[] };
  images: { url: string; publicId: string }[];
  sourceLink: string;
  createdAt: string;
}

// --- localStorage fallback for history ---
const HISTORY_KEY = 'aashflow_history';

function getLocalHistory(): Post[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveLocalHistory(posts: Post[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(posts));
}

export const api = {
  generate: (topic: string, language = 'english', includeCarousel = true) =>
    request<GenerateResponse>('/generate', {
      method: 'POST',
      body: JSON.stringify({ topic, language, includeCarousel }),
    }),

  generateImage: (topic: string) =>
    request<ImageResponse>('/images', {
      method: 'POST',
      body: JSON.stringify({ topic }),
    }),

  getHistory: async (): Promise<{ success: boolean; data: Post[] }> => {
    try {
      return await request<{ success: boolean; data: Post[] }>('/history');
    } catch {
      // Fallback to localStorage
      return { success: true, data: getLocalHistory() };
    }
  },

  savePost: async (post: Partial<Post>): Promise<{ success: boolean; data: Post }> => {
    try {
      return await request<{ success: boolean; data: Post }>('/history', {
        method: 'POST',
        body: JSON.stringify(post),
      });
    } catch {
      // Fallback: save to localStorage
      const saved: Post = {
        _id: Date.now().toString(),
        topic: post.topic || '',
        language: post.language || 'english',
        platforms: post.platforms || { linkedin: '', instagram: '', facebook: '', whatsapp: '' },
        carousel: post.carousel || { slides: [] },
        images: [],
        sourceLink: post.sourceLink || '',
        createdAt: new Date().toISOString(),
      };
      const history = getLocalHistory();
      history.unshift(saved);
      saveLocalHistory(history);
      return { success: true, data: saved };
    }
  },

  deletePost: async (id: string): Promise<{ success: boolean }> => {
    try {
      return await request<{ success: boolean }>(`/history/${id}`, { method: 'DELETE' });
    } catch {
      // Fallback: delete from localStorage
      const history = getLocalHistory().filter((p) => p._id !== id);
      saveLocalHistory(history);
      return { success: true };
    }
  },
};
