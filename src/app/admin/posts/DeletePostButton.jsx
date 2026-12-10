'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, Loader2 } from 'lucide-react';

export default function DeletePostButton({ id, title }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!confirm(`Are you sure you want to delete post "${title}"?`)) {
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        router.refresh();
      } else {
        alert(data.error || 'Failed to delete post.');
      }
    } catch (err) {
      alert('Communication error with server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      type="button"
      className="p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-red-400 transition-colors cursor-pointer disabled:opacity-50"
      title="Delete Post"
    >
      {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
    </button>
  );
}
