/*
 * detectors/apiDetector.js
 * Render backend API bridge with optional user-saved keys from storage.
 */

const DEFAULT_BACKEND_URL = 'https://inceptions404-backend.onrender.com/analyze';

async function getStoredApiConfig() {
  const storage = (typeof browser !== 'undefined' && browser.storage && browser.storage.local)
    ? browser.storage.local
    : chrome.storage.local;

  const data = await new Promise((resolve) => {
    storage.get(['backend_url', 'openrouter_api_key', 'virustotal_api_key'], resolve);
  });

  return {
    backendUrl: data?.backend_url?.trim() || DEFAULT_BACKEND_URL,
    openrouterKey: data?.openrouter_api_key?.trim() || '',
    virustotalKey: data?.virustotal_api_key?.trim() || ''
  };
}

/**
 * Send analysis payload to the Render FastAPI backend.
 * Reads user-saved keys from storage first before falling back to defaults.
 * @param {{ url: string, ml_score: number, dom_mismatch: boolean, extracted_dom: string }} payload
 * @returns {Promise<{ command: 'ALLOW' | 'BLOCK' }>}
 */
export async function analyzeWithBackend(payload) {
  try {
    const config = await getStoredApiConfig();
    const body = {
      url: payload.url,
      ml_score: payload.ml_score,
      dom_mismatch: payload.dom_mismatch,
      extracted_dom: payload.extracted_dom
    };

    if (config.openrouterKey) body.openrouter_api_key = config.openrouterKey;
    if (config.virustotalKey) body.virustotal_api_key = config.virustotalKey;

    const response = await fetch(config.backendUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      console.warn('[PhantomHook] Backend returned', response.status);
      return { command: 'ALLOW' };
    }

    const data = await response.json();

    if (data && (data.command === 'BLOCK' || data.command === 'ALLOW')) {
      return { command: data.command };
    }

    return { command: 'ALLOW' };
  } catch (err) {
    console.warn('[PhantomHook] Backend unreachable:', err.message);
    return { command: 'ALLOW' };
  }
}
