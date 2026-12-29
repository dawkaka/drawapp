// Base URL of the drawapp-backend API that stores shared drawings.
// Override it with VITE_API_URL to run against your own backend.
export const API_URL = (
  import.meta.env.VITE_API_URL || 'https://drawapp-backend.vercel.app'
).replace(/\/$/, '');

export const LINK_ENDPOINT = `${API_URL}/api/link`;
