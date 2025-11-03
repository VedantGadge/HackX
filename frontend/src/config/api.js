// Central API configuration for frontend
// Defaults to deployed Hugging Face Space; can be overridden via Vite env VITE_API_BASE_URL

const DEFAULT_API_BASE = 'https://lamaq-signlink-hackx.hf.space';

export const API_BASE = (import.meta?.env?.VITE_API_BASE_URL || DEFAULT_API_BASE).replace(/\/$/, '');

// Build a full API URL from a path (handles leading/trailing slashes)
export function apiUrl(path = '') {
  const p = String(path || '');
  return p.startsWith('/') ? `${API_BASE}${p}` : `${API_BASE}/${p}`;
}

// Given server response with { video_url: '/outputs/...' }, produce absolute URL
export function resolveVideoUrl(videoPath) {
  const vp = String(videoPath || '');
  return vp.startsWith('/') ? `${API_BASE}${vp}` : `${API_BASE}/${vp}`;
}
