'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, AlertCircle, Loader2, X, Star, Plus } from 'lucide-react';

async function uploadSingleFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Upload failed. Ensure Cloudinary credentials are in .env.');
  }
  return data.url;
}

export default function CloudinaryUploader({ value, onChange, label = 'Cover / Screenshot Image' }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const url = await uploadSingleFile(file);
      onChange(url);
    } catch (err) {
      setError(err.message || 'Network communication failed during image upload.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400">
        {label}
      </label>

      {error && (
        <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {value ? (
        <div className="relative rounded-xl border border-neutral-700 bg-[#161524] p-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-16 h-12 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-700 shrink-0">
              <img src={value} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-mono text-emerald-400 truncate">{value}</div>
              <div className="text-[10px] text-neutral-400">Image attached successfully</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-red-400 transition-colors cursor-pointer"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-neutral-700 hover:border-emerald-500/50 rounded-xl p-6 text-center bg-[#131221] cursor-pointer transition-colors group"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="p-3 rounded-full bg-neutral-900 text-neutral-400 group-hover:text-emerald-400 group-hover:scale-105 transition-all">
              {uploading ? (
                <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
              ) : (
                <UploadCloud className="w-5 h-5" />
              )}
            </div>

            <div className="text-xs font-medium text-neutral-300">
              {uploading ? 'Transmitting to Cloudinary...' : 'Click to select image file to upload'}
            </div>

            <p className="text-[10px] font-mono text-neutral-500">
              PNG, JPG, WEBP, or SVG • Stored on Cloudinary
            </p>
          </div>
        </div>
      )}

      {/* Manual URL input fallback */}
      <div className="pt-1">
        <input
          type="text"
          placeholder="Or paste direct image URL (e.g. /images/Clubby.png or https://...)"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-1.5 rounded-lg bg-[#1a192a] border border-neutral-800 text-[11px] font-mono text-neutral-300 placeholder:text-neutral-600 focus:outline-none focus:border-neutral-600"
        />
      </div>
    </div>
  );
}

export function CloudinaryMultiUploader({
  values = [],
  onChange,
  label = 'Project Images (First image = Card Thumbnail, others = Detail Gallery)',
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [manualUrl, setManualUrl] = useState('');
  const fileInputRef = useRef(null);

  const handleFilesChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setError('');

    try {
      const uploadedUrls = [];
      for (const file of files) {
        const url = await uploadSingleFile(file);
        uploadedUrls.push(url);
      }
      onChange([...values, ...uploadedUrls]);
    } catch (err) {
      setError(err.message || 'Failed to upload one or more images.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddManualUrl = () => {
    const trimmed = manualUrl.trim();
    if (!trimmed) return;
    onChange([...values, trimmed]);
    setManualUrl('');
  };

  const handleRemove = (index) => {
    onChange(values.filter((_, i) => i !== index));
  };

  const handleSetThumbnail = (index) => {
    if (index === 0) return;
    const next = [...values];
    const [selected] = next.splice(index, 1);
    next.unshift(selected);
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400">
        {label}
      </label>

      {error && (
        <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Uploaded Images Grid */}
      {values.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {values.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className={`relative group rounded-xl overflow-hidden border bg-[#161524] ${
                idx === 0 ? 'border-emerald-500/60 ring-1 ring-emerald-500/30' : 'border-neutral-700'
              }`}
            >
              <div className="h-28 bg-neutral-900 overflow-hidden">
                <img src={url} alt={`Project image ${idx + 1}`} className="w-full h-full object-cover" />
              </div>

              <div className="p-2 flex items-center justify-between gap-1 text-[10px] font-mono">
                {idx === 0 ? (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 fill-emerald-400" />
                    Thumbnail
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSetThumbnail(idx)}
                    className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300 hover:text-emerald-400 transition-colors cursor-pointer"
                    title="Set as Card Thumbnail"
                  >
                    Make Thumbnail
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  className="p-1 rounded bg-neutral-800 text-neutral-400 hover:text-red-400 transition-colors cursor-pointer"
                  title="Remove image"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Multi-file Dropzone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-neutral-700 hover:border-emerald-500/50 rounded-xl p-5 text-center bg-[#131221] cursor-pointer transition-colors group"
      >
        <input
          type="file"
          multiple
          ref={fileInputRef}
          onChange={handleFilesChange}
          accept="image/*"
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-1.5">
          <div className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 group-hover:text-emerald-400 group-hover:scale-105 transition-all">
            {uploading ? (
              <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
            ) : (
              <UploadCloud className="w-5 h-5" />
            )}
          </div>

          <div className="text-xs font-medium text-neutral-300">
            {uploading ? 'Uploading to Cloudinary...' : 'Click to select one or multiple images'}
          </div>

          <p className="text-[10px] font-mono text-neutral-500">
            PNG, JPG, WEBP, or SVG • First image is used as the project card thumbnail
          </p>
        </div>
      </div>

      {/* Manual URL append fallback */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Or paste an image URL (e.g. https://res.cloudinary.com/...)"
          value={manualUrl}
          onChange={(e) => setManualUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAddManualUrl();
            }
          }}
          className="flex-1 px-3 py-1.5 rounded-lg bg-[#1a192a] border border-neutral-800 text-[11px] font-mono text-neutral-300 placeholder:text-neutral-600 focus:outline-none focus:border-neutral-600"
        />
        <button
          type="button"
          onClick={handleAddManualUrl}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px] font-mono cursor-pointer transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add URL</span>
        </button>
      </div>
    </div>
  );
}
