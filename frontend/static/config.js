// API Configuration
// Central place to set the backend API base URL for static pages
// Priority: window.API_BASE_URL (if set at runtime) -> deployed default
const DEPLOYED_DEFAULT = 'https://lamaq-signlink-hackx.hf.space';
const API_BASE_URL = (typeof window !== 'undefined' && window.API_BASE_URL) ? window.API_BASE_URL : DEPLOYED_DEFAULT;

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_BASE_URL };
}
