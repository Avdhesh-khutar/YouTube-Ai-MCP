import { isValidDateOnly } from "./date-validation";

export interface ChannelEnv {
  OAUTH_KV: KVNamespace;
  OAUTH_ADMIN_PASSWORD?: string;
  GOOGLE_OAUTH_CLIENT_ID?: string;
  GOOGLE_OAUTH_CLIENT_SECRET?: string;
}

const BASE = "https://youtube-ai-mcp.mkkhutar2.workers.dev";
const REDIRECT_URI = BASE + "/google/callback";
const CHANNEL_PREFIX = "yt-channel:";

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] ?? c));
}

function html(title: string, body: string, status = 200): Response {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(title)}</title><style>
  :root{color-scheme:light;--bg:#f4f7fb;--panel:#ffffff;--line:#e3e9f2;--muted:#68778d;--text:#182538;--accent:#e11d48}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:linear-gradient(135deg,#f6f8fc,#edf2f8 55%,#f8faff);color:var(--text);font:15px Inter,ui-sans-serif,system-ui,sans-serif}main{max-width:1440px;margin:0 auto;padding:28px 28px 72px}.hero{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:27px 32px;border:1px solid #e4eaf3;border-radius:22px;background:linear-gradient(110deg,#ffffff,#f7faff 65%,#fff4f6);box-shadow:0 12px 35px #243b5b0d}.brand{display:flex;align-items:center;gap:14px}.brand-mark{display:grid;place-items:center;width:50px;height:50px;border-radius:16px;background:linear-gradient(145deg,#ff637e,#c51e49);color:white;font-weight:900;font-size:20px;box-shadow:0 8px 22px #e83c5a2b}.eyebrow{color:#74839a;font-size:11px;font-weight:800;letter-spacing:.18em}.hero h1{margin:4px 0;font-size:clamp(24px,4vw,34px);letter-spacing:-.04em;color:#17263b}.hero p{margin:4px 0 0;color:#66768c;font-size:13px}.active-channel-name{margin-top:12px;font-size:clamp(21px,3.2vw,34px);line-height:1.12;font-weight:900;letter-spacing:.045em;text-transform:uppercase;color:#bd2448;overflow-wrap:anywhere}.hero-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.pill{display:inline-flex;padding:7px 11px;border:1px solid #bfe8d2;border-radius:99px;background:#edfbf3;color:#16804b;font-size:11px;font-weight:700}.workspace{display:grid;grid-template-columns:238px minmax(0,1fr);gap:22px;margin-top:22px}.side{align-self:start;padding:18px;border:1px solid var(--line);border-radius:18px;background:#fff;box-shadow:0 8px 25px #263b5708;position:sticky;top:18px}.side-label{font-size:10px;letter-spacing:.16em;color:#8996a9;font-weight:800;margin:3px 0 12px}.nav-item{display:flex;align-items:center;gap:11px;width:100%;padding:12px 13px;margin:4px 0;border:1px solid transparent;border-radius:11px;background:transparent;box-shadow:none;color:#53647b;font:600 13px system-ui;text-align:left;cursor:pointer}.nav-item:hover{background:#f4f7fb}.nav-item:focus-visible{outline:2px solid #f36a82;outline-offset:2px}.nav-item.active{background:#fff0f3;color:#b91c42;border:1px solid #ffd4de}.nav-icon{width:22px;text-align:center;color:#e04463;font-size:16px}.side-note{margin-top:24px;padding:14px;border-radius:12px;background:#f6f8fc;border:1px solid #e7edf5;color:#718097;font-size:12px;line-height:1.6}.content{min-width:0}.page-section{display:none}.page-section.active{display:block}.welcome{padding:4px 2px 10px}.welcome h2{font-size:23px;margin:0 0 5px;letter-spacing:-.03em}.welcome p{margin:0;color:var(--muted);font-size:13px}.panel{margin-top:17px;padding:23px;border:1px solid var(--line);border-radius:18px;background:#fff;box-shadow:0 9px 28px #263b5709;scroll-margin-top:18px}.panel h2{font-size:17px;margin:0 0 7px;letter-spacing:-.02em;color:#1c2b40}.panel>p{margin:4px 0 16px;color:#748198;font-size:13px;line-height:1.65}label{display:block;font-size:12px;font-weight:700;color:#526178;margin:12px 0 7px}input,select{width:100%;padding:12px 13px;border:1px solid #d9e1ec;border-radius:10px;background:#fbfcfe;color:#25344a;margin:0 0 10px;font:inherit;outline:none}input:focus,select:focus{border-color:#f16b83;box-shadow:0 0 0 3px #ff38551c}button{border:1px solid transparent;border-radius:10px;padding:11px 15px;background:linear-gradient(135deg,#ef4768,#d92d52);color:white;font:700 13px system-ui;cursor:pointer;box-shadow:0 7px 18px #e52d4522}button:hover:not(:disabled){filter:brightness(1.04)}button.secondary{background:#fff;border-color:#dce4ef;color:#34445b;box-shadow:none}button.danger{background:#fff5f6;border-color:#ffd4dc;color:#c02b4c;box-shadow:none}button:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}.muted{color:var(--muted);font-size:12px}.status{padding:12px 14px;border:1px solid #e2e9f2;background:#f7f9fc;border-radius:10px;margin-top:12px;color:#53647b;white-space:pre-wrap;font-size:12px}.channel{display:flex;gap:14px;align-items:center;justify-content:space-between;padding:15px 0;border-bottom:1px solid #edf1f6}.channel:last-child{border-bottom:0}.channel strong{display:block;overflow-wrap:anywhere;font-size:14px;color:#24344a}.channel small{display:block;color:#8794a7;margin-top:5px}.row{display:flex;gap:10px;flex-wrap:wrap}.metric{flex:1 1 135px;padding:17px;border:1px solid #e5ebf3;border-radius:14px;background:linear-gradient(145deg,#fff,#f7f9fd)}.metric strong{display:block;font-size:25px;margin-top:8px;color:#1e2d43;font-variant-numeric:tabular-nums}.metric-label{font-size:11px;color:#8290a4;text-transform:uppercase;letter-spacing:.08em}a{color:#c52b50;text-decoration:none}a:hover{text-decoration:underline}#analytics-results>div{min-height:98px}#analytics-results strong{font-variant-numeric:tabular-nums}.video-card{display:flex;gap:15px;align-items:center;padding:14px 0;border-bottom:1px solid #edf1f6}.video-card img{width:150px;aspect-ratio:16/9;object-fit:cover;border-radius:10px;background:#edf1f6}.video-card-info{min-width:0;flex:1}.video-card-info strong{display:block;color:#24344a;font-size:14px}.video-card-info small{display:block;color:#8290a4;margin:5px 0}.analytics-view[hidden]{display:none!important}.analytics-tabs{display:flex;gap:8px;overflow-x:auto;padding:14px 0 10px;border-bottom:1px solid #e8edf4}.analytics-tab{flex:0 0 auto;background:#f1f4f8;color:#53647b;box-shadow:none;border:1px solid #e3e9f2}.analytics-tab.active{background:#26364b;color:#fff;border-color:#26364b}.analytics-card{margin-top:15px;padding:18px;border:1px solid #e5ebf3;border-radius:14px;background:#fff}.analytics-card h3{margin:0 0 12px;font-size:15px;color:#24344a}.analytics-chart{height:170px;display:flex;align-items:end;gap:4px;padding:12px 4px 22px;border-bottom:1px solid #dfe6ef}.analytics-bar{flex:1;min-width:3px;background:linear-gradient(180deg,#18a6bd,#4b75c8);border-radius:5px 5px 0 0}.analytics-top-row{display:flex;align-items:center;gap:11px;padding:10px 0;border-bottom:1px solid #edf1f6}.analytics-top-row img{width:88px;aspect-ratio:16/9;object-fit:cover;border-radius:7px}.analytics-top-row strong{font-size:12px;color:#26364b}.analytics-top-row small{display:block;color:#8290a4;margin-top:4px}.analytics-report-row{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid #edf1f6;font-size:13px}.analytics-report-row strong{color:#24344a}.calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px}.calendar-day{min-height:100px;padding:10px;border:1px solid #e5ebf3;border-radius:11px;background:#fbfcfe}.calendar-day b{font-size:11px;color:#748198}.calendar-event{margin-top:8px;padding:7px;border-radius:7px;background:#fff0f3;color:#a92647;font-size:11px;overflow-wrap:anywhere}.toolbar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}@media(max-width:760px){main{padding:14px 12px 40px}.hero{align-items:flex-start;padding:20px;flex-direction:column;border-radius:16px}.workspace{grid-template-columns:1fr;gap:12px}.side{padding:10px;display:flex;gap:6px;overflow:auto;position:static}.side-label,.side-note{display:none}.nav-item{white-space:nowrap;margin:0;padding:10px 12px}.content{min-width:0}.panel{padding:18px 15px}.channel{align-items:flex-start;flex-direction:column}.channel .row{width:100%}.channel button{flex:1}.hero-actions{width:100%}.hero-actions button{flex:1}.video-card img{width:112px}.calendar-grid{gap:4px}.calendar-day{min-height:75px;padding:5px}.calendar-event{font-size:9px;padding:4px}} 
  </style></head><body><main><header class="hero"><p class="muted">CLOUDFLARE WORKER · YOUTUBE AI MCP</p><h1>YouTube Control Panel</h1><p>Connect and manage multiple YouTube channels securely. Channel tokens stay on the Worker and are never shown in this dashboard.</p><span class="pill">YouTube workspace</span></header>${body}</main></body></html>`, {
    status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' https://i.ytimg.com https://yt3.ggpht.com https://yt3.googleusercontent.com data:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'", "referrer-policy": "no-referrer" }
  });
}

function json(data: unknown, status = 200): Response {
  return Response.json(data, { status, headers: { "cache-control": "no-store", "x-content-type-options": "nosniff" } });
}

const STUDIO_SESSION_COOKIE = "alpha_studio_session";
const STUDIO_SESSION_SECONDS = 14 * 24 * 60 * 60;
function studioCookie(request: Request): string {
  for (const part of (request.headers.get("cookie") ?? "").split(";")) {
    const [key, ...value] = part.trim().split("=");
    if (key === STUDIO_SESSION_COOKIE) return value.join("=");
  }
  return "";
}
async function studioSessionValid(request: Request, secret: string): Promise<boolean> {
  const [timestamp, signature, extra] = studioCookie(request).split(".");
  if (!timestamp || !signature || extra || !/^\d+$/.test(timestamp)) return false;
  const issued = Number(timestamp), now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(issued) || issued > now + 60 || now - issued > STUDIO_SESSION_SECONDS) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(timestamp)));
  const expected = Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  if (expected.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}
async function authorized(request: Request, env: ChannelEnv): Promise<boolean> {
  const expected = env.OAUTH_ADMIN_PASSWORD ?? "";
  if (!expected) return false;
  const supplied = request.headers.get("x-admin-password") ?? "";
  if (supplied.length > 0 && supplied.length === expected.length && supplied === expected) return true;
  return studioSessionValid(request, expected);
}

export interface StoredYouTubeChannel {
  channelId: string;
  title: string;
  customUrl?: string;
  refreshToken: string;
  connectedAt: string;
}

export async function getChannelRefreshToken(env: ChannelEnv, channelId?: string): Promise<string | null> {
  if (channelId) {
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (raw) {
      try {
        const record = JSON.parse(raw) as StoredYouTubeChannel;
        if (record.channelId === channelId && record.refreshToken) return record.refreshToken;
      } catch { /* malformed record is ignored */ }
    }
    return null;
  }
  return env.OAUTH_KV.get("youtube-google-refresh-token");
}

export async function handleDashboard(request: Request, env: ChannelEnv): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname === "/dashboard" || url.pathname === "/dashboard/") {
    if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET" } });
    const connected = url.searchParams.get("connected");
    const notice = connected === "1" ? "Google authorization succeeded. Your channels are listed below." : "";
    const body = `
      <header class="hero"><div class="brand"><div class="brand-mark">YT</div><div><div class="eyebrow">CREATOR WORKSPACE · YOUTUBE AI MCP</div><h1>Channel Studio</h1><p>Your YouTube operations, analytics and channel access in one place.</p><div id="active-channel-name" class="active-channel-name">CHANNEL NOT CONNECTED</div></div></div><div class="hero-actions"><span class="pill">● Secure workspace</span><button id="connect" class="secondary" type="button">＋ Connect channel</button></div></header>
      <div class="workspace"><aside class="side"><div class="side-label">WORKSPACE</div><button type="button" class="nav-item active" data-target="section-overview"><span class="nav-icon">▦</span>Overview</button><button type="button" class="nav-item" data-target="section-analytics"><span class="nav-icon">◷</span>Analytics</button><button type="button" class="nav-item" data-target="section-videos"><span class="nav-icon">▶</span>Content</button><button type="button" class="nav-item" data-target="section-community"><span class="nav-icon">☷</span>Community</button><button type="button" class="nav-item" data-target="section-playlists"><span class="nav-icon">▤</span>Playlists</button><button type="button" class="nav-item" data-target="section-copyright"><span class="nav-icon">©</span>Copyright</button><button type="button" class="nav-item" data-target="section-earn"><span class="nav-icon">$</span>Earn</button><button type="button" class="nav-item" data-target="section-customization"><span class="nav-icon">✎</span>Customization</button><button type="button" class="nav-item" data-target="section-audio"><span class="nav-icon">♫</span>Audio Library</button><button type="button" class="nav-item" data-target="section-settings"><span class="nav-icon">⚙</span>Settings</button><button type="button" class="nav-item" data-target="section-planning"><span class="nav-icon">▦</span>Planning</button><button type="button" class="nav-item" data-target="section-channels"><span class="nav-icon">◎</span>Channels</button><div class="side-note">Your connected channel credentials are stored securely in Cloudflare and are never displayed here.</div></aside><div class="content"><div class="welcome page-section active" data-page="section-overview" id="section-overview"><h2>Channel dashboard</h2><p>Live channel performance from YouTube Studio APIs · Last 28 days</p><div id="overview-results" class="row" style="margin-top:16px;gap:10px"><div class="metric"><div class="metric-label">Subscribers</div><strong>—</strong></div><div class="metric"><div class="metric-label">Views</div><strong>—</strong></div><div class="metric"><div class="metric-label">Watch time</div><strong>—</strong></div><div class="metric"><div class="metric-label">Likes</div><strong>—</strong></div></div><div class="analytics-card"><h3>Latest videos</h3><div id="overview-latest" class="analytics-top"><span class="muted">Connect a channel to load your latest videos.</span></div></div></div>
      <section class="panel page-section active" data-page="section-overview"><h2>Workspace access</h2><p>Unlock your private workspace using the admin password configured in Cloudflare.</p><label for="password">Admin password</label><input id="password" type="password" autocomplete="current-password" placeholder="Enter your admin password"><div class="row"><button id="login">Unlock workspace</button></div><div id="status" class="status" role="status">${esc(notice || "Sign in to load your connected channels.")}</div></section>
      <section class="panel page-section" data-page="section-analytics" id="section-analytics"><div class="toolbar"><div><h2>YouTube Studio Analytics</h2><p>Channel performance, content, audience and revenue insights.</p></div><span class="pill">YouTube data</span></div><label for="analytics-channel">YouTube channel</label><select id="analytics-channel" disabled><option>Unlock workspace first</option></select><div class="row"><div style="flex:1;min-width:140px"><label for="analytics-start">From</label><input id="analytics-start" type="date" disabled></div><div style="flex:1;min-width:140px"><label for="analytics-end">To</label><input id="analytics-end" type="date" disabled></div></div><button id="analytics-load" disabled>↻ Load analytics</button><div id="analytics-status" class="status" role="status">Unlock workspace and connect a channel to view analytics.</div><div class="analytics-tabs" role="tablist"><button class="analytics-tab active" data-tab="overview">Overview</button><button class="analytics-tab" data-tab="content">Content</button><button class="analytics-tab" data-tab="audience">Audience</button><button class="analytics-tab" data-tab="revenue">Revenue</button><button class="analytics-tab" data-tab="trends">Trends</button></div><div id="analytics-overview" class="analytics-view"><div id="analytics-results" class="row" style="margin-top:14px;gap:10px"></div><div class="analytics-card"><h3>Views over time</h3><div id="analytics-chart" class="analytics-chart"><span class="muted">Load analytics to see your trend.</span></div></div><div class="analytics-card"><h3>Top content · Views</h3><div id="analytics-top-content" class="analytics-top"><span class="muted">Your best-performing videos will appear here.</span></div></div><div class="analytics-card"><h3>Realtime</h3><p class="muted">Realtime 48-hour reporting is not provided by the standard YouTube Analytics API. Use YouTube Studio for live views.</p></div></div><div id="analytics-content" class="analytics-view" hidden><div class="analytics-card"><h3>Content performance</h3><div id="analytics-content-report" class="analytics-top">Load analytics to view content performance.</div></div><div class="analytics-card"><h3>How viewers find your content</h3><div id="analytics-traffic" class="analytics-top">Traffic-source reporting will appear when available.</div></div></div><div id="analytics-audience" class="analytics-view" hidden><div class="analytics-card"><h3>Audience overview</h3><div id="analytics-audience-report" class="analytics-top">Load analytics to view audience reports.</div></div><div class="analytics-card"><h3>Device type</h3><div id="analytics-device" class="analytics-top">Device reporting will appear when available.</div></div></div><div id="analytics-revenue" class="analytics-view" hidden><div class="analytics-card"><h3>Estimated revenue</h3><div id="analytics-revenue-report" class="analytics-top">Revenue data is available only for eligible monetized channels.</div></div></div><div id="analytics-trends" class="analytics-view" hidden><div class="analytics-card"><h3>Explore topics</h3><p>Topic and search-interest suggestions are not exposed by the standard YouTube Analytics API. This section will show channel search terms when the API makes them available.</p><div id="analytics-trends-report" class="muted">No trend data loaded.</div></div></div></section>
      <section class="panel page-section" data-page="section-community" id="section-community"><div class="toolbar"><div><h2>Community</h2><p>Recent comments from your channel videos, loaded from YouTube.</p></div><button id="community-refresh" class="secondary">↻ Refresh comments</button></div><div id="community-status" class="status">Unlock workspace to load recent comments.</div><div id="community-list"><p class="muted">Your recent comments will appear here.</p></div><p class="muted">Replying, pinning and moderation actions require additional YouTube permissions; this view is read-only for now.</p></section><section class="panel page-section" data-page="section-playlists" id="section-playlists"><div class="toolbar"><div><h2>Playlists</h2><p>Your channel playlists from YouTube · real API data</p></div><button id="playlist-refresh" class="secondary">↻ Refresh playlists</button></div><div id="playlist-status" class="status">Unlock workspace to load playlists.</div><div id="playlist-list" class="row" style="margin-top:14px"></div></section><section class="panel page-section" data-page="section-copyright" id="section-copyright"><h2>Copyright</h2><p>Copyright claims, takedowns and Content ID matches.</p><div class="status">YouTube does not expose the full Studio Copyright dashboard to ordinary channel OAuth through the public Data API. No claim data will be fabricated here.</div><a href="https://studio.youtube.com/channel/copyright" target="_blank" rel="noopener noreferrer">Open Copyright in YouTube Studio ↗</a></section><section class="panel page-section" data-page="section-earn" id="section-earn"><div class="toolbar"><div><h2>Earn · Monetization</h2><p>Estimated revenue and ad performance from YouTube Analytics, when eligible.</p></div><button id="earn-refresh" class="secondary">↻ Refresh revenue</button></div><div id="earn-status" class="status">Unlock workspace to load monetization reports.</div><div id="earn-metrics" class="row" style="margin-top:14px"></div><p class="muted">Eligibility status and monetization switches remain in official YouTube Studio.</p><a href="https://studio.youtube.com/channel/monetization" target="_blank" rel="noopener noreferrer">Open Earn in YouTube Studio ↗</a></section><section class="panel page-section" data-page="section-customization" id="section-customization"><div class="toolbar"><div><h2>Channel customization</h2><p>Live channel identity and branding details returned by YouTube.</p></div><button id="profile-refresh" class="secondary">↻ Refresh channel profile</button></div><div id="profile-status" class="status">Unlock workspace to load channel profile.</div><div id="profile-content" class="analytics-card">Channel details will appear here.</div><a href="https://studio.youtube.com/channel/UC/customization" target="_blank" rel="noopener noreferrer">Edit branding and layout in YouTube Studio ↗</a></section><section class="panel page-section" data-page="section-audio" id="section-audio"><h2>Audio Library</h2><p>Browse music and sound effects available for YouTube videos.</p><div class="status">The YouTube Audio Library does not provide a public API for listing tracks or downloading files into third-party dashboards.</div><a href="https://studio.youtube.com/channel/UC/music" target="_blank" rel="noopener noreferrer">Open YouTube Audio Library ↗</a></section><section class="panel page-section" data-page="section-settings" id="section-settings"><div class="toolbar"><div><h2>Channel settings</h2><p>Read-only channel status and account details.</p></div><button id="settings-refresh" class="secondary">↻ Refresh settings</button></div><div id="settings-status" class="status">Unlock workspace to load channel settings.</div><div id="settings-content" class="analytics-card">Settings will appear here.</div><a href="https://studio.youtube.com/channel/UC/settings" target="_blank" rel="noopener noreferrer">Manage full settings in YouTube Studio ↗</a></section><section class="panel page-section" data-page="section-videos" id="section-videos"><div class="toolbar"><div><h2>Video library</h2><p>Videos published or uploaded to your connected YouTube channel.</p></div><button id="video-refresh" class="secondary" disabled>↻ Refresh videos</button></div><label for="video-channel">YouTube channel</label><select id="video-channel" disabled><option>Unlock workspace first</option></select>
      <div class="analytics-card" style="margin-top:16px">
        <h3 style="margin:0 0 6px;color:#1c2b40">Upload a video</h3>
        <p class="muted" style="margin:0 0 12px">Upload directly to the selected channel. New uploads are always saved as <strong>Private</strong>.</p>
        <form id="video-upload-form">
          <label for="upload-video-file">Video file (MP4 recommended, maximum 47 MB)</label>
          <input id="upload-video-file" name="video" type="file" accept="video/*" required>
          <label for="upload-video-title">Video title</label>
          <input id="upload-video-title" name="title" type="text" maxlength="100" placeholder="Enter your YouTube video title" required>
          <label for="upload-video-description">Description</label>
          <textarea id="upload-video-description" name="description" rows="3" maxlength="5000" placeholder="Write a video description..." style="width:100%;padding:12px 13px;border:1px solid #d9e1ec;border-radius:10px;background:#fbfcfe;color:#25344a;font:inherit;resize:vertical"></textarea>
          <div class="row" style="align-items:center;margin-top:10px"><button id="video-upload-button" type="submit" disabled>↑ Upload as Private</button><span class="muted">Privacy: Private · You can publish later in YouTube Studio</span></div>
        </form>
        <div id="video-upload-status" class="status" role="status">Unlock workspace and select a channel to enable upload.</div>
      </div>
      <div id="video-status" class="status" role="status">Unlock workspace to load your YouTube videos.</div><div id="video-list"><p class="muted">Your recent YouTube videos will appear here.</p></div></section><section class="panel page-section" data-page="section-planning" id="section-planning"><h2>Publishing calendar</h2><p>A calendar view of videos already published or scheduled on YouTube. This view does not upload or change videos.</p><div class="toolbar"><button id="calendar-prev" class="secondary">← Previous week</button><strong id="calendar-range">This week</strong><button id="calendar-next" class="secondary">Next week →</button></div><div id="calendar-grid" class="calendar-grid" style="margin-top:14px"></div><div class="muted" style="margin-top:10px">Calendar dates are based on YouTube video publish dates returned by the channel.</div></section><section class="panel page-section" data-page="section-channels" id="section-channels"><h2>Your channels</h2><p>Connected YouTube channels and default channel settings.</p><div id="channels"><p class="muted">Workspace locked.</p></div></section>
      </div></div>
      <script>
      (()=>{let adminPassword="";const $=id=>document.getElementById(id);const status=$("status"),list=$("channels"),login=$("login"),connect=$("connect"),channelSelect=$("analytics-channel"),videoChannel=$("video-channel"),videoStatus=$("video-status"),videoList=$("video-list"),videoRefresh=$("video-refresh"),uploadForm=$("video-upload-form"),uploadFile=$("upload-video-file"),uploadTitle=$("upload-video-title"),uploadButton=$("video-upload-button"),uploadStatus=$("video-upload-status"),communityStatus=$("community-status"),communityList=$("community-list");let loadedVideos=[];let calendarOffset=0;let defaultChannelId="";function showPage(page,updateUrl=true){const valid=["section-overview","section-analytics","section-videos","section-community","section-playlists","section-copyright","section-earn","section-customization","section-audio","section-settings","section-planning","section-channels"];if(!valid.includes(page))page="section-overview";document.querySelectorAll(".page-section").forEach(el=>el.classList.toggle("active",el.dataset.page===page));document.querySelectorAll(".nav-item[data-target]").forEach(el=>{const active=el.dataset.target===page;el.classList.toggle("active",active);el.setAttribute("aria-current",active?"page":"false")});if(updateUrl)history.replaceState(null,"","#"+page);window.scrollTo({top:0,behavior:"smooth"})}document.querySelectorAll(".nav-item[data-target]").forEach(item=>item.addEventListener("click",()=>showPage(item.dataset.target)));const initialPage=location.hash.startsWith("#section-")?location.hash.slice(1):"section-overview";showPage(initialPage,false);
      function say(t){status.textContent=t}
      async function api(path,opts={}){const headers=new Headers(opts.headers||{});headers.set("x-admin-password",adminPassword);if(opts.body&&!headers.has("content-type")&&!(opts.body instanceof FormData))headers.set("content-type","application/json");const r=await fetch(path,{...opts,headers});const d=await r.json().catch(()=>({error:"Invalid server response"}));if(!r.ok)throw new Error(d.error||"Request failed ("+r.status+")");return d}
      function draw(channels,defaultId=""){defaultChannelId=defaultId||"";channels=[...channels].sort((a,b)=>a.channelId===defaultChannelId?-1:b.channelId===defaultChannelId?1:a.title.localeCompare(b.title));const active=channels.find(c=>c.channelId===defaultChannelId)||channels[0];$("active-channel-name").textContent=active?(active.title||"YouTube channel").toLocaleUpperCase("en-US"):"CHANNEL NOT CONNECTED";channelSelect.replaceChildren();videoChannel.replaceChildren();if(!channels.length){channelSelect.add(new Option("No connected channels",""));channelSelect.disabled=true;list.innerHTML="<p>No channels connected yet. Use Connect channel above to add one.</p>";return}channelSelect.disabled=false;for(const c of channels){const option=new Option(c.title,c.channelId);option.selected=c.channelId===defaultChannelId;channelSelect.add(option);videoChannel.add(new Option(c.title,c.channelId));}videoChannel.value=defaultChannelId||channels[0].channelId;uploadButton.disabled=false;list.replaceChildren();for(const c of channels){const row=document.createElement("div");row.className="channel";const info=document.createElement("div");const name=document.createElement("strong");name.textContent=(c.title||"YouTube channel")+(c.channelId===defaultChannelId?" · DEFAULT CHANNEL":"");const id=document.createElement("small");id.textContent="Channel ID: "+c.channelId;info.append(name,id);const btn=document.createElement("button");btn.className="danger";btn.textContent="Disconnect";btn.addEventListener("click",async()=>{if(!confirm("Disconnect "+(c.title||c.channelId)+" from this Worker?"))return;try{await api("/dashboard/api/channels?channelId="+encodeURIComponent(c.channelId),{method:"DELETE"});say("Channel disconnected.");await load()}catch(e){say(e.message)}});const primary=document.createElement("button");primary.className="secondary";primary.textContent=c.channelId===defaultChannelId?"Default channel":"Set as default";primary.disabled=c.channelId===defaultChannelId;primary.addEventListener("click",async()=>{primary.disabled=true;try{await api("/dashboard/api/default",{method:"POST",body:JSON.stringify({channelId:c.channelId})});say("Default channel saved.");await load()}catch(e){say(e.message);primary.disabled=false}});const actions=document.createElement("div");actions.className="row";actions.append(primary,btn);row.append(info,actions);list.append(row)}}
      async function load(){try{const d=await api("/dashboard/api/channels");draw(d.channels||[],d.defaultChannelId||"");connect.disabled=false;say("Workspace unlocked · "+(d.channels||[]).length+" channel(s) connected.");$("analytics-start").disabled=false;$("analytics-end").disabled=false;$("analytics-load").disabled=!(d.channels||[]).length;for(const id of ["video-channel","video-refresh"])$(id).disabled=!(d.channels||[]).length;await refreshVideos();if(channelSelect.value){await loadAnalytics();analyticsLoadedFor=channelSelect.value+"|"+analyticsStart.value+"|"+analyticsEnd.value;await refreshCommunity();await refreshPlaylists();await refreshChannelProfile();await refreshEarn()}}catch(e){connect.disabled=false;draw([]);say(e.message)}}
      login.addEventListener("click",async()=>{adminPassword=$("password").value;if(!adminPassword){say("Enter the Worker admin password.");return}connect.disabled=false;say("Unlocking workspace…");await load()});
      connect.addEventListener("click",async()=>{if(!adminPassword){const entered=prompt("Enter your Worker admin password to connect a YouTube channel:");if(entered===null)return;if(!entered.trim()){alert("Admin password is required.");return}adminPassword=entered.trim()}connect.disabled=true;connect.textContent="Connecting to Google…";say("Requesting Google authorization…");try{const d=await api("/dashboard/api/connect",{method:"POST",body:JSON.stringify({})});if(!d.authorizationUrl)throw new Error("Google authorization URL missing.");location.href=d.authorizationUrl}catch(e){say("Connect failed: "+e.message);alert("Connect failed: "+e.message);connect.disabled=false;connect.textContent="＋ Connect channel"}});
      function localDate(daysAgo){const d=new Date();d.setDate(d.getDate()-daysAgo);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
      const analyticsStart=$("analytics-start"),analyticsEnd=$("analytics-end"),analyticsLoad=$("analytics-load"),analyticsStatus=$("analytics-status"),analyticsResults=$("analytics-results");analyticsStart.value=localDate(28);analyticsEnd.value=localDate(1);
      function analyticsCard(label,value){const card=document.createElement("div");card.className="metric";const heading=document.createElement("div");heading.className="metric-label";heading.textContent=label;const number=document.createElement("strong");number.textContent=value;card.append(heading,number);analyticsResults.append(card)}
      function formatDuration(seconds){const n=Math.max(0,Math.floor(Number(seconds)||0));return Math.floor(n/60)+"m "+(n%60)+"s"}
      async function analyticsReport(mode){const q=new URLSearchParams({startDate:analyticsStart.value,endDate:analyticsEnd.value,channelId:channelSelect.value,mode});return api("/dashboard/api/analytics?"+q.toString())}
      function reportRows(target,rows,headers,formatter){const el=$(target);el.replaceChildren();if(!rows||!rows.length){el.textContent="No report data available for this period.";return}for(const row of rows){const line=document.createElement("div");line.className="analytics-report-row";const label=document.createElement("span");label.textContent=String(row[0]??"—").replace(/_/g," ");const value=document.createElement("strong");value.textContent=formatter?formatter(row,headers):String(row[row.length-1]??"—");line.append(label,value);el.append(line)}}
      function renderDaily(data){const el=$("analytics-chart");el.replaceChildren();const headers=data.headers||[],di=headers.indexOf("views");const rows=data.rows||[];if(!rows.length||di<0){el.textContent="No daily trend data available.";return}const max=Math.max(1,...rows.map(r=>Number(r[di]||0)));for(const row of rows){const bar=document.createElement("div");bar.className="analytics-bar";bar.style.height=Math.max(3,Number(row[di]||0)/max*130)+"px";bar.title=String(row[0])+": "+Number(row[di]||0).toLocaleString()+" views";el.append(bar)}}
      function renderTop(data){const el=$("analytics-top-content");el.replaceChildren();const hi=(data.headers||[]).indexOf("video"),vi=(data.headers||[]).indexOf("views");for(const row of data.rows||[]){const id=String(row[hi]||"");const video=loadedVideos.find(v=>v.videoId===id);const line=document.createElement("div");line.className="analytics-top-row";const img=document.createElement("img");img.src=video?.thumbnail||("https://i.ytimg.com/vi/"+encodeURIComponent(id)+"/mqdefault.jpg");img.alt="Video thumbnail";img.loading="lazy";line.append(img);const info=document.createElement("div");const title=document.createElement("strong");title.textContent=video?.title||("YouTube video "+id);const meta=document.createElement("small");meta.textContent=Number(row[vi]||0).toLocaleString()+" views";info.append(title,meta);line.append(info);line.style.cursor="pointer";line.title="Open video on YouTube";line.addEventListener("click",()=>window.open("https://www.youtube.com/watch?v="+encodeURIComponent(id),"_blank","noopener"));el.append(line)}if(!el.children.length)el.textContent="No top-content data available."}
      async function loadAnalytics(){if(!channelSelect.value){analyticsStatus.textContent="Select a connected YouTube channel first.";return}if(!analyticsStart.value||!analyticsEnd.value||analyticsStart.value>analyticsEnd.value){analyticsStatus.textContent="Choose a valid date range.";return}analyticsLoad.disabled=true;analyticsStatus.textContent="Loading YouTube Studio reports…";analyticsResults.replaceChildren();try{const modes=["summary","daily","topVideos","traffic","audience","devices","revenue"];const results=await Promise.all(modes.map(async mode=>{try{return [mode,await analyticsReport(mode)]}catch(error){return [mode,{error:error.message}]} }));const data=Object.fromEntries(results);const summary=data.summary;if(summary.error)throw new Error(summary.error);const m=Object.fromEntries((summary.headers||[]).map((h,i)=>[h,(summary.rows?.[0]||[])[i]]));const ov=$("overview-results");ov.replaceChildren();for(const [label,value] of [["Views",Number(m.views||0).toLocaleString()],["Watch time",Number(m.estimatedMinutesWatched||0).toLocaleString()+" min"],["Subscribers gained",Number(m.subscribersGained||0).toLocaleString()],["Likes",Number(m.likes||0).toLocaleString()]]){const card=document.createElement("div");card.className="metric";const l=document.createElement("div");l.className="metric-label";l.textContent=label;const v=document.createElement("strong");v.textContent=value;card.append(l,v);ov.append(card)}const latest=$("overview-latest");latest.replaceChildren();for(const v of loadedVideos.slice(0,5)){const line=document.createElement("div");line.className="analytics-top-row";const img=document.createElement("img");img.src=v.thumbnail;img.alt="";const info=document.createElement("div");const t=document.createElement("strong");t.textContent=v.title;const meta=document.createElement("small");meta.textContent=Number(v.views||0).toLocaleString()+" views";info.append(t,meta);line.append(img,info);latest.append(line)}if(!latest.children.length)latest.textContent="No video details loaded yet.";analyticsStatus.textContent=summary.channelTitle+" · "+summary.startDate+" to "+summary.endDate;analyticsCard("Views",Number(m.views||0).toLocaleString());analyticsCard("Watch time",Number(m.estimatedMinutesWatched||0).toLocaleString()+" min");analyticsCard("Avg. view duration",formatDuration(m.averageViewDuration));analyticsCard("Subscribers gained",Number(m.subscribersGained||0).toLocaleString());analyticsCard("Subscribers lost",Number(m.subscribersLost||0).toLocaleString());analyticsCard("Likes",Number(m.likes||0).toLocaleString());analyticsCard("Comments",Number(m.comments||0).toLocaleString());analyticsCard("Shares",Number(m.shares||0).toLocaleString());analyticsCard("Net subscribers",(Number(m.subscribersGained||0)-Number(m.subscribersLost||0)).toLocaleString());if(!data.daily.error)renderDaily(data.daily);else $("analytics-chart").textContent=data.daily.error;if(!data.topVideos.error)renderTop(data.topVideos);else $("analytics-top-content").textContent=data.topVideos.error;if(!data.traffic.error)reportRows("analytics-traffic",data.traffic.rows,data.traffic.headers,(r,h)=>Number(r[h.indexOf("views")]||0).toLocaleString()+" views");else $("analytics-traffic").textContent=data.traffic.error;if(!data.audience.error)reportRows("analytics-audience-report",data.audience.rows,data.audience.headers,(r,h)=>Number(r[h.indexOf("viewerPercentage")]||0).toFixed(1)+"%");else $("analytics-audience-report").textContent=data.audience.error;if(!data.devices.error)reportRows("analytics-device",data.devices.rows,data.devices.headers,(r,h)=>Number(r[h.indexOf("views")]||0).toLocaleString()+" views");else $("analytics-device").textContent=data.devices.error;if(!data.revenue.error)reportRows("analytics-revenue-report",data.revenue.rows,data.revenue.headers,(r,h)=>r.map((v,i)=>h[i]+": "+v).join(" · "));else $("analytics-revenue-report").textContent="Revenue report unavailable: "+data.revenue.error;$("analytics-content-report").textContent="Top videos are shown in Overview. Traffic sources are listed below.";$("analytics-trends-report").textContent="YouTube search and topic trend discovery is not available through this Analytics API connection."}catch(e){analyticsStatus.textContent=e.message}finally{analyticsLoad.disabled=false}}
      let analyticsLoadedFor="";analyticsLoad.addEventListener("click",async()=>{analyticsLoadedFor="";await loadAnalytics();if(channelSelect.value)analyticsLoadedFor=channelSelect.value+"|"+analyticsStart.value+"|"+analyticsEnd.value});
      document.querySelectorAll(".analytics-tab").forEach(tab=>tab.addEventListener("click",async()=>{document.querySelectorAll(".analytics-tab").forEach(x=>{x.classList.toggle("active",x===tab);x.setAttribute("aria-selected",String(x===tab))});document.querySelectorAll(".analytics-view").forEach(view=>{view.hidden=view.id!=="analytics-"+tab.dataset.tab});if(channelSelect.value&&analyticsLoadedFor!==channelSelect.value+"|"+analyticsStart.value+"|"+analyticsEnd.value){await loadAnalytics();analyticsLoadedFor=channelSelect.value+"|"+analyticsStart.value+"|"+analyticsEnd.value}$("section-analytics").scrollIntoView({behavior:"smooth",block:"start"})}));
      channelSelect.addEventListener("change",()=>{analyticsLoadedFor="";analyticsResults.replaceChildren();analyticsStatus.textContent="Channel changed. Loading its reports…";if(channelSelect.value)loadAnalytics()});
      async function refreshCommunity(){if(!channelSelect.value){communityStatus.textContent="Connect a YouTube channel first.";return}communityStatus.textContent="Loading recent comments…";communityList.replaceChildren();try{const d=await api("/dashboard/api/comments?channelId="+encodeURIComponent(channelSelect.value));const rows=d.comments||[];if(!rows.length){communityList.textContent="No recent comments were returned by YouTube.";return}for(const c of rows){const card=document.createElement("div");card.className="analytics-card";const author=document.createElement("strong");author.textContent=c.author||"YouTube user";const date=document.createElement("small");date.textContent=c.publishedAt?new Date(c.publishedAt).toLocaleString():"";const body=document.createElement("p");body.textContent=c.text||"";const video=document.createElement("a");video.href=c.videoUrl;video.target="_blank";video.rel="noopener noreferrer";video.textContent="Open video ↗";card.append(author,date,body,video);communityList.append(card)}communityStatus.textContent="Loaded "+rows.length+" recent comment(s)."}catch(e){communityStatus.textContent=e.message}}
             async function refreshPlaylists(){const el=$("playlist-list"),st=$("playlist-status");if(!channelSelect.value){st.textContent="Connect a YouTube channel first.";return}st.textContent="Loading playlists from YouTube…";el.replaceChildren();try{const d=await api("/dashboard/api/playlists?channelId="+encodeURIComponent(channelSelect.value));const rows=d.playlists||[];if(!rows.length){el.textContent="No user-created playlists were returned for this channel.";st.textContent="Loaded 0 playlists.";return}for(const p of rows){const card=document.createElement("div");card.className="analytics-card";card.style.cssText="flex:1 1 260px;min-width:230px;max-width:360px";if(p.thumbnail){const img=document.createElement("img");img.src=p.thumbnail;img.alt="";img.style.cssText="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:9px";card.append(img)}const title=document.createElement("strong");title.textContent=p.title;title.style.display="block";title.style.marginTop="9px";const meta=document.createElement("p");meta.className="muted";meta.textContent=p.itemCount+" videos · "+p.privacyStatus+" · "+(p.publishedAt?new Date(p.publishedAt).toLocaleDateString():"");const desc=document.createElement("p");desc.className="muted";desc.textContent=p.description||"No description";const link=document.createElement("a");link.href=p.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open playlist ↗";card.append(title,meta,desc,link);el.append(card)}st.textContent="Loaded "+rows.length+" playlists from YouTube."}catch(e){st.textContent=e.message}}
       async function refreshChannelProfile(){if(!channelSelect.value){$("profile-status").textContent="Connect a YouTube channel first.";return}for(const id of ["profile-status","settings-status"])$(id).textContent="Loading channel information…";try{const p=await api("/dashboard/api/channel-profile?channelId="+encodeURIComponent(channelSelect.value));const render=(target,full)=>{const el=$(target);el.replaceChildren();if(p.banner){const banner=document.createElement("img");banner.src=p.banner;banner.alt="Channel banner";banner.style.cssText="width:100%;max-height:180px;object-fit:cover;border-radius:10px";el.append(banner)}const top=document.createElement("div");top.className="row";top.style.alignItems="center";if(p.thumbnail){const img=document.createElement("img");img.src=p.thumbnail;img.alt="Channel avatar";img.style.cssText="width:76px;height:76px;border-radius:50%;object-fit:cover";top.append(img)}const name=document.createElement("div");const h=document.createElement("h3");h.textContent=p.title;const handle=document.createElement("p");handle.className="muted";handle.textContent=p.customUrl||p.channelId;name.append(h,handle);top.append(name);el.append(top);const desc=document.createElement("p");desc.textContent=p.description||"No channel description";el.append(desc);const grid=document.createElement("div");grid.className="row";for(const [label,value] of [["Total views",Number(p.views).toLocaleString()],["Subscribers",p.hiddenSubscribers?"Hidden":Number(p.subscribers).toLocaleString()],["Videos",Number(p.videoCount).toLocaleString()],["Country",p.country||"Not set"],["Created",p.publishedAt?new Date(p.publishedAt).toLocaleDateString():"—"],["Channel status",p.privacyStatus]]){const card=document.createElement("div");card.className="metric";card.style.flex="1 1 130px";const l=document.createElement("div");l.className="metric-label";l.textContent=label;const v=document.createElement("strong");v.style.fontSize="16px";v.textContent=value;card.append(l,v);grid.append(card)}el.append(grid);if(full){const extras=document.createElement("p");extras.className="muted";extras.textContent="Default language: "+(p.defaultLanguage||"Not set")+" · Made for kids: "+(p.madeForKids?"Yes":"No")+" · Long uploads: "+p.longUploadsStatus;el.append(extras)}};render("profile-content",false);render("settings-content",true);$("profile-status").textContent="Live channel profile loaded from YouTube.";$("settings-status").textContent="Live channel status loaded from YouTube."}catch(e){$("profile-status").textContent=e.message;$("settings-status").textContent=e.message}}
       async function refreshEarn(){if(!channelSelect.value){$("earn-status").textContent="Connect a YouTube channel first.";return}const el=$("earn-metrics");el.replaceChildren();$("earn-status").textContent="Loading revenue report…";try{const d=await analyticsReport("revenue");const headers=d.headers||[],row=(d.rows||[])[0];if(!row){$("earn-status").textContent="YouTube returned no revenue rows for this period. This can happen when the channel is not monetized or data is unavailable.";return}for(let i=0;i<headers.length;i++){const card=document.createElement("div");card.className="metric";const label=document.createElement("div");label.className="metric-label";label.textContent=headers[i].replace(/([A-Z])/g," $1");const value=document.createElement("strong");value.textContent=row[i]==null?"—":Number(row[i]).toLocaleString(undefined,{maximumFractionDigits:2});card.append(label,value);el.append(card)}$("earn-status").textContent="Revenue report returned by YouTube Analytics for "+analyticsStart.value+" to "+analyticsEnd.value+"."}catch(e){$("earn-status").textContent=e.message}}
       $("playlist-refresh").addEventListener("click",refreshPlaylists);$("profile-refresh").addEventListener("click",refreshChannelProfile);$("settings-refresh").addEventListener("click",refreshChannelProfile);$("earn-refresh").addEventListener("click",refreshEarn);
function renderCalendar(){const grid=$("calendar-grid");if(!grid)return;grid.replaceChildren();const start=new Date();start.setDate(start.getDate()-((start.getDay()+6)%7)+calendarOffset*7);const names=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];const end=new Date(start);end.setDate(start.getDate()+6);$("calendar-range").textContent=start.toLocaleDateString(undefined,{month:"short",day:"numeric"})+" – "+end.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});for(let i=0;i<7;i++){const d=new Date(start);d.setDate(start.getDate()+i);const cell=document.createElement("div");cell.className="calendar-day";const label=document.createElement("b");label.textContent=names[i]+" · "+d.getDate();cell.append(label);const events=loadedVideos.filter(v=>{const date=new Date(v.publishAt||v.publishedAt);return Number.isFinite(date.getTime())&&date.toDateString()===d.toDateString()});for(const v of events.slice(0,3)){const event=document.createElement("div");event.className="calendar-event";event.textContent=v.title;cell.append(event)}grid.append(cell)}}
      async function refreshVideos(){if(!videoChannel.value){videoList.innerHTML="<p class='muted'>Connect a channel first.</p>";return}videoRefresh.disabled=true;videoStatus.textContent="Loading videos from YouTube…";try{const d=await api("/dashboard/api/videos?channelId="+encodeURIComponent(videoChannel.value));loadedVideos=d.videos||[];videoList.replaceChildren();if(!loadedVideos.length)videoList.innerHTML="<p class='muted'>No videos found for this channel.</p>";else for(const v of loadedVideos){const row=document.createElement("div");row.className="video-card";if(v.thumbnail){const img=document.createElement("img");img.src=v.thumbnail;img.alt="";img.loading="lazy";row.append(img)}const info=document.createElement("div");info.className="video-card-info";const title=document.createElement("strong");title.textContent=v.title;const meta=document.createElement("small");meta.textContent=(v.publishAt?"SCHEDULED · "+new Date(v.publishAt).toLocaleString():(v.privacyStatus||"").toUpperCase()+" · "+(v.publishedAt?new Date(v.publishedAt).toLocaleDateString():""))+" · "+Number(v.views||0).toLocaleString()+" views";const link=document.createElement("a");link.href=v.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Watch on YouTube ↗";info.append(title,meta,link);row.append(info);videoList.append(row)}videoStatus.textContent="Loaded "+loadedVideos.length+" YouTube video(s).";renderCalendar()}catch(e){videoStatus.textContent=e.message}finally{videoRefresh.disabled=false}}
      uploadForm.addEventListener("submit",async event=>{event.preventDefault();if(!videoChannel.value){uploadStatus.textContent="Select a connected YouTube channel first.";return}const file=uploadFile.files&&uploadFile.files[0];if(!file){uploadStatus.textContent="Choose a video file.";return}if(file.size>47*1024*1024){uploadStatus.textContent="This file is larger than 47 MB. Choose a smaller video.";return}if(!uploadTitle.value.trim()){uploadStatus.textContent="Enter a video title.";return}const form=new FormData(uploadForm);form.set("channelId",videoChannel.value);uploadButton.disabled=true;videoRefresh.disabled=true;uploadStatus.textContent="Uploading video to YouTube as Private… Keep this page open until it finishes.";try{const result=await api("/dashboard/api/upload",{method:"POST",body:form});uploadStatus.textContent="Upload successful. Privacy: "+(result.privacyStatus||"private").toUpperCase()+". Video ID: "+result.videoId+".";uploadForm.reset();await refreshVideos()}catch(error){uploadStatus.textContent="Upload failed: "+error.message}finally{uploadButton.disabled=!videoChannel.value;videoRefresh.disabled=false}});
      videoRefresh.addEventListener("click",refreshVideos);videoChannel.addEventListener("change",()=>{uploadButton.disabled=!videoChannel.value;refreshVideos()});$("community-refresh").addEventListener("click",refreshCommunity);$("calendar-prev").addEventListener("click",()=>{calendarOffset--;renderCalendar()});$("calendar-next").addEventListener("click",()=>{calendarOffset++;renderCalendar()});

      if(location.hash==="#unlock")$("password").focus();
      })();
      </script>`;    return html("YouTube Control Panel", body);
  }

  if (url.pathname === "/dashboard/api/channels") {
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard with the Worker admin password." }, 401);
    if (request.method === "GET") {
      // Migrate the existing single-channel OAuth token into the channel registry on first dashboard visit.
      const existing = await env.OAUTH_KV.list({ prefix: CHANNEL_PREFIX, limit: 1 });
      const legacyRefreshToken = await env.OAUTH_KV.get("youtube-google-refresh-token");
      if (existing.keys.length === 0 && legacyRefreshToken && env.GOOGLE_OAUTH_CLIENT_ID && env.GOOGLE_OAUTH_CLIENT_SECRET) {
        try {
          const refresh = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: legacyRefreshToken, grant_type: "refresh_token" }) });
          if (refresh.ok) {
            const token = await refresh.json() as { access_token?: string };
            if (token.access_token) {
              const response = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true&maxResults=50", { headers: { authorization: "Bearer " + token.access_token } });
              if (response.ok) {
                const data = await response.json() as { items?: Array<{ id?: string; snippet?: { title?: string; customUrl?: string } }> };
                for (const c of data.items ?? []) {
                  if (!c.id || !c.snippet?.title) continue;
                  const record: StoredYouTubeChannel = { channelId: c.id, title: c.snippet.title, customUrl: c.snippet.customUrl, refreshToken: legacyRefreshToken, connectedAt: new Date().toISOString() };
                  await env.OAUTH_KV.put(CHANNEL_PREFIX + record.channelId, JSON.stringify(record));
                }
              }
            }
          }
        } catch { /* Keep the legacy token intact; user can reconnect from dashboard if migration fails. */ }
      }
      const keys = await env.OAUTH_KV.list({ prefix: CHANNEL_PREFIX, limit: 100 });
      const channels: Array<{ channelId: string; title: string; customUrl?: string; connectedAt: string }> = [];
      for (const key of keys.keys) {
        const raw = await env.OAUTH_KV.get(key.name);
        if (!raw) continue;
        try {
          const c = JSON.parse(raw) as StoredYouTubeChannel;
          if (c.channelId && c.title) channels.push({ channelId: c.channelId, title: c.title, customUrl: c.customUrl, connectedAt: c.connectedAt });
        } catch { /* skip malformed channel entry */ }
      }
      channels.sort((a, b) => a.title.localeCompare(b.title));
      const defaultChannelId = await env.OAUTH_KV.get("youtube-default-channel-id") ?? channels[0]?.channelId ?? "";
      if (defaultChannelId && !(await env.OAUTH_KV.get("youtube-default-channel-id"))) await env.OAUTH_KV.put("youtube-default-channel-id", defaultChannelId);
      return json({ channels, defaultChannelId });
    }
    if (request.method === "DELETE") {
      const channelId = url.searchParams.get("channelId") ?? "";
      if (!/^UC[A-Za-z0-9_-]{20,}$/.test(channelId)) return json({ error: "Invalid channel ID." }, 400);
      await env.OAUTH_KV.delete(CHANNEL_PREFIX + channelId);
      if ((await env.OAUTH_KV.get("youtube-default-channel-id")) === channelId) {
        const remaining = await env.OAUTH_KV.list({ prefix: CHANNEL_PREFIX, limit: 1 });
        const next = remaining.keys[0]?.name.slice(CHANNEL_PREFIX.length) ?? "";
        if (next) await env.OAUTH_KV.put("youtube-default-channel-id", next); else await env.OAUTH_KV.delete("youtube-default-channel-id");
      }
      return json({ disconnected: true, channelId });
    }
    return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET, DELETE" } });
  }

  if (url.pathname === "/dashboard/api/videos") {
    if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return json({ error: "Google OAuth credentials are not configured." }, 503);
    const channelId = url.searchParams.get("channelId") ?? await env.OAUTH_KV.get("youtube-default-channel-id") ?? "";
    if (!/^UC[A-Za-z0-9_-]{20,}$/.test(channelId)) return json({ error: "Select a connected YouTube channel." }, 400);
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (!raw) return json({ error: "This channel is not connected." }, 401);
    let channel: StoredYouTubeChannel; try { channel = JSON.parse(raw) as StoredYouTubeChannel; } catch { return json({ error: "Invalid channel record." }, 500); }
    if (channel.channelId !== channelId || !channel.refreshToken) return json({ error: "Channel token is missing." }, 401);
    const refresh = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: channel.refreshToken, grant_type: "refresh_token" }) });
    if (!refresh.ok) return json({ error: "Google token refresh failed. Reconnect the channel." }, 401);
    const token = await refresh.json() as { access_token?: string }; if (!token.access_token) return json({ error: "Google access token missing." }, 401);
    const headers = { authorization: "Bearer " + token.access_token };
    const ch = await fetch("https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id="+encodeURIComponent(channelId), { headers });
    const chData = await ch.json().catch(()=>({})) as { items?: Array<{contentDetails?:{relatedPlaylists?:{uploads?:string}}}> };
    const playlistId = chData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
    if (!ch.ok || !playlistId) return json({ error: "Could not find the channel uploads playlist." }, 502);
    const pl = await fetch("https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&playlistId="+encodeURIComponent(playlistId)+"&maxResults=50", { headers });
    const plData = await pl.json().catch(()=>({})) as { items?: Array<{contentDetails?:{videoId?:string}}> ; error?:{message?:string} };
    if (!pl.ok) return json({ error: plData.error?.message || "Could not load uploads." }, 502);
    const ids = (plData.items??[]).map(x=>x.contentDetails?.videoId).filter((x):x is string=>Boolean(x));
    if (!ids.length) return json({ channelId, videos: [] });
    const detail = await fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet,status,statistics&id="+ids.map(encodeURIComponent).join(","), { headers });
    const data = await detail.json().catch(()=>({})) as { items?: Array<{id?:string;snippet?:{title?:string;publishedAt?:string;thumbnails?:{medium?:{url?:string};default?:{url?:string}}};status?:{privacyStatus?:string;publishAt?:string};statistics?:{viewCount?:string}}> ; error?:{message?:string} };
    if (!detail.ok) return json({ error: data.error?.message || "Could not load video details." }, 502);
    const videos = (data.items??[]).map(v=>({ videoId:v.id, title:v.snippet?.title??"Untitled video", publishedAt:v.snippet?.publishedAt??"", privacyStatus:v.status?.privacyStatus??"unknown", publishAt:v.status?.publishAt??"", views:Number(v.statistics?.viewCount??0), thumbnail:v.snippet?.thumbnails?.medium?.url??v.snippet?.thumbnails?.default?.url??"", url:"https://www.youtube.com/watch?v="+v.id }));
    return json({ channelId, videos });
  }

  if (url.pathname === "/dashboard/api/analytics") {
    if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return json({ error: "Google OAuth client credentials are not configured." }, 503);
    const startDate = url.searchParams.get("startDate") ?? "";
    const endDate = url.searchParams.get("endDate") ?? "";
    const channelId = url.searchParams.get("channelId") ?? await env.OAUTH_KV.get("youtube-default-channel-id") ?? "";
    if (!isValidDateOnly(startDate) || !isValidDateOnly(endDate)) return json({ error: "Use valid dates in YYYY-MM-DD format." }, 400);
    if (startDate > endDate) return json({ error: "Start date must be on or before end date." }, 400);
    if (endDate > new Date().toISOString().slice(0, 10)) return json({ error: "End date cannot be in the future." }, 400);
    if (!/^UC[A-Za-z0-9_-]{20,}$/.test(channelId)) return json({ error: "Select a connected YouTube channel first." }, 400);
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (!raw) return json({ error: "This channel is not connected. Reconnect it in the dashboard." }, 401);
    let channel: StoredYouTubeChannel;
    try { channel = JSON.parse(raw) as StoredYouTubeChannel; } catch { return json({ error: "Connected channel record is invalid." }, 500); }
    if (channel.channelId !== channelId || !channel.refreshToken) return json({ error: "Connected channel token is missing." }, 401);
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: channel.refreshToken, grant_type: "refresh_token" }) });
    if (!tokenResponse.ok) return json({ error: "Google token refresh failed. Reconnect this channel." }, 401);
    const tokenData = await tokenResponse.json() as { access_token?: string };
    if (!tokenData.access_token) return json({ error: "Google did not return an access token." }, 401);
    const reportUrl = new URL("https://youtubeanalytics.googleapis.com/v2/reports");
    const reportMode = url.searchParams.get("mode") ?? "summary";
    const reportConfig: Record<string,{metrics:string;dimensions?:string;sort?:string}> = {
      summary:{metrics:"views,estimatedMinutesWatched,averageViewDuration,subscribersGained,subscribersLost,likes,comments,shares"},
      daily:{metrics:"views,estimatedMinutesWatched,subscribersGained",dimensions:"day",sort:"day"},
      topVideos:{metrics:"views,estimatedMinutesWatched,averageViewDuration",dimensions:"video",sort:"-views"},
      traffic:{metrics:"views",dimensions:"insightTrafficSourceType",sort:"-views"},
      audience:{metrics:"viewerPercentage",dimensions:"ageGroup,gender"},
      devices:{metrics:"views,estimatedMinutesWatched",dimensions:"deviceType",sort:"-views"},
      revenue:{metrics:"estimatedRevenue,adImpressions,cpm"}
    };
    const config=reportConfig[reportMode];
    if(!config) return json({error:"Unknown analytics report."},400);
    for (const [key,value] of Object.entries({ids:"channel=="+channelId,startDate,endDate,metrics:config.metrics,...(config.dimensions?{dimensions:config.dimensions}:{}),...(config.sort?{sort:config.sort}:{}),maxResults:"10"})) reportUrl.searchParams.set(key,value);
    const report=await fetch(reportUrl,{headers:{authorization:"Bearer "+tokenData.access_token}});
    const reportData=await report.json().catch(()=>({})) as {columnHeaders?:Array<{name?:string}>;rows?:Array<Array<string|number|null>>;error?:{message?:string}};
    if(!report.ok) return json({error:reportData.error?.message||"YouTube Analytics API returned HTTP "+report.status,reportMode},502);
    return json({channelId,channelTitle:channel.title,startDate,endDate,mode:reportMode,headers:(reportData.columnHeaders??[]).map(h=>h.name??""),rows:reportData.rows??[]});
  }

  if (url.pathname === "/dashboard/api/playlists") {
    if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return json({ error: "Google OAuth credentials are not configured." }, 503);
    const channelId = url.searchParams.get("channelId") ?? await env.OAUTH_KV.get("youtube-default-channel-id") ?? "";
    if (!/^UC[A-Za-z0-9_-]{20,}$/.test(channelId)) return json({ error: "Select a connected YouTube channel." }, 400);
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (!raw) return json({ error: "This channel is not connected." }, 401);
    let channel: StoredYouTubeChannel; try { channel = JSON.parse(raw) as StoredYouTubeChannel; } catch { return json({ error: "Invalid channel record." }, 500); }
    const refresh = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: channel.refreshToken, grant_type: "refresh_token" }) });
    if (!refresh.ok) return json({ error: "Google token refresh failed. Reconnect this channel." }, 401);
    const token = await refresh.json() as { access_token?: string }; if (!token.access_token) return json({ error: "Google access token missing." }, 401);
    const response = await fetch("https://www.googleapis.com/youtube/v3/playlists?part=snippet,status,contentDetails&mine=true&maxResults=50", { headers: { authorization: "Bearer " + token.access_token } });
    const data = await response.json().catch(()=>({})) as { items?: Array<{id?:string;snippet?:{title?:string;description?:string;publishedAt?:string;thumbnails?:{medium?:{url?:string}}};status?:{privacyStatus?:string};contentDetails?:{itemCount?:number}}>; error?:{message?:string} };
    if (!response.ok) return json({ error: data.error?.message || "Could not load playlists." }, 502);
    return json({ channelId, playlists: (data.items??[]).map(p=>({id:p.id,title:p.snippet?.title??"Untitled playlist",description:p.snippet?.description??"",publishedAt:p.snippet?.publishedAt??"",privacyStatus:p.status?.privacyStatus??"unknown",itemCount:p.contentDetails?.itemCount??0,thumbnail:p.snippet?.thumbnails?.medium?.url??"",url:"https://www.youtube.com/playlist?list="+p.id})) });
  }

  if (url.pathname === "/dashboard/api/channel-profile") {
    if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return json({ error: "Google OAuth credentials are not configured." }, 503);
    const channelId = url.searchParams.get("channelId") ?? await env.OAUTH_KV.get("youtube-default-channel-id") ?? "";
    if (!/^UC[A-Za-z0-9_-]{20,}$/.test(channelId)) return json({ error: "Select a connected YouTube channel." }, 400);
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (!raw) return json({ error: "This channel is not connected." }, 401);
    let channel: StoredYouTubeChannel; try { channel = JSON.parse(raw) as StoredYouTubeChannel; } catch { return json({ error: "Invalid channel record." }, 500); }
    const refresh = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: channel.refreshToken, grant_type: "refresh_token" }) });
    if (!refresh.ok) return json({ error: "Google token refresh failed. Reconnect this channel." }, 401);
    const token = await refresh.json() as { access_token?: string }; if (!token.access_token) return json({ error: "Google access token missing." }, 401);
    const response = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,brandingSettings,status,contentDetails&id="+encodeURIComponent(channelId), { headers: { authorization: "Bearer " + token.access_token } });
    const data = await response.json().catch(()=>({})) as { items?: Array<{id?:string;snippet?:{title?:string;description?:string;customUrl?:string;publishedAt?:string;country?:string;thumbnails?:{high?:{url?:string};medium?:{url?:string}}};statistics?:{viewCount?:string;subscriberCount?:string;videoCount?:string;hiddenSubscriberCount?:boolean};brandingSettings?:{image?:{bannerExternalUrl?:string};channel?:{keywords?:string;defaultLanguage?:string;country?:string}};status?:{privacyStatus?:string;isLinked?:boolean;longUploadsStatus?:string;madeForKids?:boolean}}>; error?:{message?:string} };
    if (!response.ok) return json({ error: data.error?.message || "Could not load channel profile." }, 502);
    const c = data.items?.[0]; if (!c) return json({ error: "YouTube returned no channel profile." }, 404);
    return json({ channelId, title:c.snippet?.title??channel.title, description:c.snippet?.description??"", customUrl:c.snippet?.customUrl??"", publishedAt:c.snippet?.publishedAt??"", country:c.snippet?.country??c.brandingSettings?.channel?.country??"", thumbnail:c.snippet?.thumbnails?.high?.url??c.snippet?.thumbnails?.medium?.url??"", banner:c.brandingSettings?.image?.bannerExternalUrl??"", views:Number(c.statistics?.viewCount??0),subscribers:c.statistics?.hiddenSubscriberCount?null:Number(c.statistics?.subscriberCount??0),hiddenSubscribers:Boolean(c.statistics?.hiddenSubscriberCount),videoCount:Number(c.statistics?.videoCount??0),privacyStatus:c.status?.privacyStatus??"unknown",longUploadsStatus:c.status?.longUploadsStatus??"unknown",madeForKids:Boolean(c.status?.madeForKids),defaultLanguage:c.brandingSettings?.channel?.defaultLanguage??"" });
  }

  if (url.pathname === "/dashboard/api/comments") {
    if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    const channelId = url.searchParams.get("channelId") ?? await env.OAUTH_KV.get("youtube-default-channel-id") ?? "";
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (!raw) return json({ error: "This channel is not connected." }, 401);
    let channel: StoredYouTubeChannel; try { channel = JSON.parse(raw) as StoredYouTubeChannel; } catch { return json({ error: "Invalid channel record." }, 500); }
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return json({ error: "Google OAuth credentials are not configured." }, 503);
    const refresh = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: channel.refreshToken, grant_type: "refresh_token" }) });
    if (!refresh.ok) return json({ error: "Google token refresh failed. Reconnect this channel." }, 401);
    const token = await refresh.json() as { access_token?: string }; if (!token.access_token) return json({ error: "Google access token missing." }, 401);
    const response = await fetch("https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&allThreadsRelatedToChannelId="+encodeURIComponent(channelId)+"&maxResults=20&order=time", { headers: { authorization: "Bearer "+token.access_token } });
    const data = await response.json().catch(()=>({})) as { items?: Array<{snippet?:{topLevelComment?:{snippet?:{authorDisplayName?:string;textDisplay?:string;publishedAt?:string;videoId?:string}}}}>; error?:{message?:string} };
    if (!response.ok) return json({ error: data.error?.message || "Could not load channel comments." }, 502);
    const comments=(data.items??[]).map(x=>{const c=x.snippet?.topLevelComment?.snippet;return {author:c?.authorDisplayName??"YouTube user",text:c?.textDisplay??"",publishedAt:c?.publishedAt??"",videoUrl:"https://www.youtube.com/watch?v="+(c?.videoId??"")}});
    return json({channelId,comments});
  }

  if (url.pathname === "/dashboard/api/default") {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { allow: "POST" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    const body = await request.json().catch(() => ({})) as { channelId?: string };
    const channelId = String(body.channelId ?? "");
    if (!/^UC[A-Za-z0-9_-]{20,}$/.test(channelId)) return json({ error: "Invalid channel ID." }, 400);
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (!raw) return json({ error: "Choose a channel that is connected in this dashboard." }, 404);
    await env.OAUTH_KV.put("youtube-default-channel-id", channelId);
    return json({ defaultChannelId: channelId, saved: true });
  }

  if (url.pathname === "/dashboard/api/upload") {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { allow: "POST" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return json({ error: "Google OAuth client credentials are not configured." }, 503);
    const length = Number(request.headers.get("content-length") ?? "0");
    if (length > 49 * 1024 * 1024) return json({ error: "Request exceeds the 49 MB upload limit." }, 413);
    let form: FormData;
    try { form = await request.formData(); } catch { return json({ error: "Expected multipart video upload." }, 400); }
    const video = form.get("video");
    const channelId = String(form.get("channelId") ?? "");
    const title = String(form.get("title") ?? "").trim().slice(0, 100);
    const description = String(form.get("description") ?? "").slice(0, 5000);
    if (!video || typeof video !== "object" || typeof (video as File).arrayBuffer !== "function") return json({ error: "Choose a video file." }, 400);
    const file = video as File;
    if (!/^UC[A-Za-z0-9_-]{20,}$/.test(channelId)) return json({ error: "Select a valid connected channel." }, 400);
    if (!title) return json({ error: "Enter a video title." }, 400);
    if (file.size < 1 || file.size > 47 * 1024 * 1024 || !file.type.startsWith("video/")) return json({ error: "Video must be a valid video file no larger than 47 MB." }, 413);
    const raw = await env.OAUTH_KV.get(CHANNEL_PREFIX + channelId);
    if (!raw) return json({ error: "This channel is not connected. Reconnect it in the dashboard." }, 401);
    let channel: StoredYouTubeChannel;
    try { channel = JSON.parse(raw) as StoredYouTubeChannel; } catch { return json({ error: "Connected channel record is invalid." }, 500); }
    if (channel.channelId !== channelId || !channel.refreshToken) return json({ error: "Connected channel token is missing." }, 401);
    const refresh = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: channel.refreshToken, grant_type: "refresh_token" }) });
    if (!refresh.ok) return json({ error: "Google token refresh failed. Reconnect this channel from the dashboard." }, 401);
    const token = await refresh.json() as { access_token?: string };
    if (!token.access_token) return json({ error: "Google did not return an access token." }, 401);
    const publishAt = String(form.get("publishAt") ?? "").trim();
    let scheduledAt = "";
    if (publishAt) { const date = new Date(publishAt); if (!Number.isFinite(date.getTime()) || date.getTime() <= Date.now() + 60_000) return json({ error: "Schedule time must be at least one minute in the future." }, 400); scheduledAt = date.toISOString(); }
    const metadata = { snippet: { title, description, categoryId: "22" }, status: { privacyStatus: "private", selfDeclaredMadeForKids: false, ...(scheduledAt ? { publishAt: scheduledAt } : {}) } };
    const init = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", { method: "POST", headers: { authorization: "Bearer " + token.access_token, "content-type": "application/json; charset=UTF-8", "x-upload-content-type": file.type || "video/mp4", "x-upload-content-length": String(file.size) }, body: JSON.stringify(metadata) });
    if (!init.ok) return json({ error: "YouTube upload initialization failed (HTTP " + init.status + "). Check YouTube API permissions." }, 502);
    const uploadUrl = init.headers.get("location");
    if (!uploadUrl || !uploadUrl.startsWith("https://")) return json({ error: "YouTube did not return a resumable upload URL." }, 502);
    const uploaded = await fetch(uploadUrl, { method: "PUT", headers: { authorization: "Bearer " + token.access_token, "content-type": file.type || "video/mp4", "content-length": String(file.size) }, body: await file.arrayBuffer() });
    const data = await uploaded.json().catch(() => ({})) as { id?: string; snippet?: { title?: string }; status?: { privacyStatus?: string } };
    if (!uploaded.ok || !data.id) return json({ error: "YouTube upload failed (HTTP " + uploaded.status + "). " + JSON.stringify(data).slice(0, 350) }, 502);
    return json({ uploaded: true, scheduled: Boolean(scheduledAt), publishAt: scheduledAt || null, videoId: data.id, title: data.snippet?.title || title, privacyStatus: data.status?.privacyStatus || "private", url: "https://www.youtube.com/watch?v=" + data.id });
  }

  if (url.pathname === "/dashboard/api/connect") {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { allow: "POST" } });
    if (!await authorized(request, env)) return json({ error: "Unauthorized. Unlock the dashboard first." }, 401);
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return json({ error: "Google OAuth client ID/secret are not configured in Cloudflare Worker secrets." }, 503);
    const body = await request.json().catch(() => ({})) as { label?: string };
    const label = String(body.label ?? "").trim().slice(0, 80);
    const state = crypto.randomUUID();
    const verifierBytes = crypto.getRandomValues(new Uint8Array(32));
    const verifier = btoa(String.fromCharCode(...verifierBytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
    const challenge = btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    await env.OAUTH_KV.put("google-oauth-state:" + state, JSON.stringify({ verifier, createdAt: Date.now(), mode: "dashboard", label }), { expirationTtl: 600 });
    const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    auth.searchParams.set("client_id", env.GOOGLE_OAUTH_CLIENT_ID);
    auth.searchParams.set("redirect_uri", REDIRECT_URI);
    auth.searchParams.set("response_type", "code");
    auth.searchParams.set("scope", ["https://www.googleapis.com/auth/youtube.readonly", "https://www.googleapis.com/auth/youtube.force-ssl", "https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/yt-analytics.readonly", "https://www.googleapis.com/auth/yt-analytics-monetary.readonly"].join(" "));
    auth.searchParams.set("access_type", "offline");
    auth.searchParams.set("prompt", "consent select_account");
    auth.searchParams.set("include_granted_scopes", "true");
    auth.searchParams.set("state", state);
    auth.searchParams.set("code_challenge", challenge);
    auth.searchParams.set("code_challenge_method", "S256");
    return json({ authorizationUrl: auth.toString() });
  }
  return null;
}

export async function completeDashboardGoogleOAuth(request: Request, env: ChannelEnv): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== "/google/callback") return null;
  const state = url.searchParams.get("state") ?? "";
  if (!state) return null;
  const stateKey = "google-oauth-state:" + state;
  const raw = await env.OAUTH_KV.get(stateKey);
  if (!raw) return null;
  let data: { verifier?: string; createdAt?: number; mode?: string; label?: string };
  try { data = JSON.parse(raw) as typeof data; } catch { return null; }
  if (data.mode !== "dashboard") return null;
  await env.OAUTH_KV.delete(stateKey);
  const error = url.searchParams.get("error");
  if (error) return html("Google connection cancelled", "<p>Google authorization was cancelled. Return to the dashboard and try again.</p>", 400);
  const code = url.searchParams.get("code");
  if (!code || !data.verifier || !data.createdAt || Date.now() - data.createdAt > 600_000) return html("Authorization expired", "<p>Authorization code or state is missing/expired. Please reconnect from the dashboard.</p>", 400);
  if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) return html("OAuth setup required", "<p>Google OAuth client credentials are not configured.</p>", 503);
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code, client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, redirect_uri: REDIRECT_URI, grant_type: "authorization_code", code_verifier: data.verifier }) });
  if (!tokenResponse.ok) return html("Google token exchange failed", "<p>Could not exchange the authorization code. Check OAuth settings and reconnect.</p>", 502);
  const tokens = await tokenResponse.json() as { access_token?: string; refresh_token?: string };
  if (!tokens.access_token || !tokens.refresh_token) return html("Google token missing", "<p>Google did not return the required access/refresh token. Revoke this app in your Google account and reconnect with consent.</p>", 502);
  const channelResponse = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails&mine=true&maxResults=50", { headers: { authorization: "Bearer " + tokens.access_token } });
  if (!channelResponse.ok) return html("Could not read YouTube channels", "<p>YouTube channel lookup failed. Ensure YouTube Data API v3 is enabled and reconnect.</p>", 502);
  const channelData = await channelResponse.json() as { items?: Array<{ id?: string; snippet?: { title?: string; customUrl?: string } }> };
  const items = (channelData.items ?? []).filter((c) => c.id && c.snippet?.title);
  if (!items.length) return html("No YouTube channels found", "<p>This Google account did not return a YouTube channel. Create/select a channel and connect again.</p>", 404);
  const connectedAt = new Date().toISOString();
  for (const c of items) {
    const record: StoredYouTubeChannel = { channelId: c.id!, title: c.snippet!.title!, customUrl: c.snippet?.customUrl, refreshToken: tokens.refresh_token, connectedAt };
    await env.OAUTH_KV.put(CHANNEL_PREFIX + record.channelId, JSON.stringify(record));
  }
  // Keep the existing single-channel MCP/workflow compatible with the first connected channel.
  if (!(await env.OAUTH_KV.get("youtube-google-refresh-token"))) await env.OAUTH_KV.put("youtube-google-refresh-token", tokens.refresh_token);
  return Response.redirect(BASE + "/dashboard?connected=1", 302);
}
