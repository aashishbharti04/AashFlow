'use client';

import { useState } from 'react';
import { Copy, Check, RotateCcw, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import { copyToClipboard } from '@/lib/utils';

interface PostCardProps {
  platform: string;
  content: string;
  icon: string;
  onRegenerate?: () => void;
}

export function PostCard({ platform, content, icon, onRegenerate }: PostCardProps) {
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState(content);

  const handleCopy = async () => {
    await copyToClipboard(editing ? editContent : content);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl bg-card border border-border p-5 hover:border-primary/20 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <h3 className="font-semibold capitalize">{platform}</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setEditing(!editing)}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            title="Edit"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            title="Copy"
          >
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              title="Regenerate"
            >
              <RotateCcw size={16} />
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <textarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          rows={8}
          className="w-full p-3 rounded-lg bg-muted border border-border text-sm focus:border-primary outline-none resize-none"
        />
      ) : (
        <p className="text-sm whitespace-pre-wrap leading-relaxed text-muted-foreground">
          {content}
        </p>
      )}
    </div>
  );
}
