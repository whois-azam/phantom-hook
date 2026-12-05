PhantomHook

Real-Time Phishing and Threat Detection Extension

Overview

PhantomHook is a Manifest V3 browser extension that checks websites for phishing in real time. It runs local domain list checks, URL heuristics, and login-form DOM inspection, then sends suspicious pages to a FastAPI backend for threat intelligence and AI analysis.

Detection Pipeline

1. User Whitelist and Temporary Bypass (`chrome.storage.local`)
2. Local Safelist and Blacklist (`assets/data/safelist.json`, `assets/data/blacklist.json`)
3. URL Lexical Analysis (`background.js`, `detectors/urlDetector.js`)
4. DOM Login Form Extraction (`content.js`)
5. Backend Threat Intelligence and AI Check (`https://inceptions404-backend.onrender.com/analyze`)

Install the Extension

From GitHub Releases (Recommended)

1. Download the archive for your browser from the Releases page:
   - Chrome, Edge, or Brave: `phantomhook-chromium-v1.0.zip`
   - Firefox: `phantomhook-firefox-v1.0.zip`
2. Unzip the downloaded file into a folder.
3. For Chrome, Edge, or Brave:
   - Open `chrome://extensions/`, `edge://extensions/`, or `brave://extensions/`.
   - Turn on Developer Mode.
   - Click Load Unpacked and select the unzipped folder.
4. For Firefox:
   - Open `about:debugging#/runtime/this-firefox`.
   - Click Load Temporary Add-on and select `manifest.json` inside the unzipped Firefox folder.

From Source

1. Clone this repository.
2. Open your browser's extension page, turn on Developer Mode, and click Load Unpacked on the repository folder.

Optional API Key Setup

PhantomHook works right after install using the hosted Render backend. You do not need to enter any API keys to use the extension.

On first install, PhantomHook opens `options/options.html` so you can optionally add your own keys:

- `OPENROUTER_API_KEY`: Get a key at https://openrouter.ai/keys. Used for AI page analysis if you want to use your own OpenRouter account.
- `VIRUSTOTAL_API_KEY`: Get a key at https://www.virustotal.com/gui/my-apikey. Used for VirusTotal URL reputation checks.
- `BACKEND_URL`: Optional custom `/analyze` endpoint URL if you self-host the FastAPI backend. Defaults to `https://inceptions404-backend.onrender.com/analyze`.

Click Skip to close setup and use the default backend. Any keys you enter are saved locally in `chrome.storage.local` (`openrouter_api_key`, `virustotal_api_key`, `backend_url`) and are read before falling back to defaults. You can add, edit, or clear your keys later by clicking "API Keys & Settings" in the extension popup.

Self-Hosting the Backend

1. Install Python dependencies:
   pip install fastapi uvicorn requests python-whois pydantic
2. Set environment variables:
   OPENROUTER_API_KEY=your_api_key
   VIRUSTOTAL_API_KEY=your_api_key
3. Start the server:
   uvicorn main:app --reload

Testing Demo Mode

Open any URL with `?demo-phish` (for example `https://example.com/?demo-phish`) to trigger the warning screen (`ui/warning.html`) without visiting a real phishing site.

Developer

Developed by Mohd Taha Azam
