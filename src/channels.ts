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
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(title)}</title><style>
  :root{color-scheme:dark;--bg:#080d18;--surface:#101a2b;--surface2:#142238;--line:#263852;--muted:#91a2bd;--text:#f4f7ff;--accent:#ff3855;--accent2:#ff7185}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 12% 0%,#172c4b 0,transparent 38%),radial-gradient(ellipse at 95% 8%,#321c37 0,transparent 30%),var(--bg);color:var(--text);font:15px Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;letter-spacing:.01em}main{max-width:1120px;margin:0 auto;padding:34px 22px 72px}.hero{position:relative;overflow:hidden;padding:34px 36px;border:1px solid #34435e;border-radius:26px;background:linear-gradient(115deg,rgba(25,43,70,.97),rgba(17,25,44,.96) 58%,rgba(48,26,48,.92));box-shadow:0 24px 70px #0005}.hero:after{content:"";position:absolute;width:260px;height:260px;right:-65px;top:-100px;border-radius:50%;background:radial-gradient(circle,#ff385533,transparent 68%);pointer-events:none}.hero .muted{letter-spacing:.16em;font-size:11px;font-weight:800;color:#a9bad5}.hero h1{margin:8px 0 10px;font-size:clamp(30px,5vw,46px);line-height:1.08;letter-spacing:-.04em}.hero p{max-width:650px;color:#bac7dc;line-height:1.7}.hero .pill{margin-top:8px}h2{font-size:19px;letter-spacing:-.02em;margin:0 0 8px}p{color:#b7c5da;line-height:1.6}.panel{margin-top:20px;padding:24px;border:1px solid var(--line);border-radius:20px;background:linear-gradient(145deg,rgba(17,28,46,.96),rgba(13,22,37,.97));box-shadow:0 12px 35px #0003}.panel>p{margin:5px 0 18px}.panel h2{display:flex;align-items:center;gap:10px}.panel h2:before{content:"";width:4px;height:19px;border-radius:5px;background:linear-gradient(var(--accent),var(--accent2))}label{display:block;font-size:13px;font-weight:700;color:#dce5f5;margin:12px 0 8px}input,select,textarea{width:100%;padding:13px 14px;border:1px solid #354762;border-radius:12px;background:#0a1424;color:#f7f9ff;margin:0 0 12px;font:inherit;outline:none;transition:border-color .18s,box-shadow .18s}input:focus,select:focus,textarea:focus{border-color:#ff6379;box-shadow:0 0 0 3px #ff385522}input::placeholder,textarea::placeholder{color:#71839f}button{border:1px solid transparent;border-radius:12px;padding:12px 17px;background:linear-gradient(135deg,#ff3855,#d91f42);color:white;font:700 14px inherit;cursor:pointer;box-shadow:0 8px 20px #e52d4526;transition:transform .18s,filter .18s,box-shadow .18s}button:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.08);box-shadow:0 11px 24px #e52d4538}button.secondary{background:#1c2c44;border-color:#354a69;color:#e8effb;box-shadow:none}button.danger{background:#452333;border-color:#713348;color:#ffbdc8;box-shadow:none}button:disabled{opacity:.48;cursor:not-allowed;box-shadow:none}.muted{color:var(--muted);font-size:13px}.status{padding:13px 15px;border:1px solid #2b405d;background:#0a1424;border-radius:12px;margin-top:14px;color:#b9c9df;white-space:pre-wrap;font-size:13px}.channel{display:flex;gap:16px;align-items:center;justify-content:space-between;padding:17px 0;border-bottom:1px solid #263852}.channel:last-child{border-bottom:0}.channel strong{display:block;overflow-wrap:anywhere;font-size:15px}.channel small{display:block;color:#91a2bd;margin-top:5px}.row{display:flex;gap:12px;flex-wrap:wrap}.pill{display:inline-flex;align-items:center;padding:7px 11px;border:1px solid #28634f;border-radius:999px;background:#15382f;color:#a8f1c8;font-size:12px;font-weight:700}a{color:#a9c4ff;text-decoration:none}a:hover{text-decoration:underline}#analytics-results>div{min-height:96px}#analytics-results strong{font-variant-numeric:tabular-nums;letter-spacing:-.03em}@media(min-width:900px){main{padding-top:42px}.panel{padding:27px}}@media(max-width:620px){main{padding:16px 12px 44px}.hero{padding:24px 21px;border-radius:20px}.panel{padding:19px 16px;border-radius:16px}.channel{align-items:flex-start;flex-direction:column}.channel .row{width:100%}.channel button{flex:1}.hero h1{font-size:32px}}
  </style></head><body><main><header class="hero"><p class="muted">CLOUDFLARE WORKER · YOUTUBE AI MCP</p><h1>YouTube Control Panel</h1><p>Connect and manage multiple YouTube channels securely. Channel tokens stay on the Worker and are never shown in this dashboard.</p><span class="pill">Private uploads by default</span></header>${body}</main></body></html>`, {
    status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'", "referrer-policy": "no-referrer" }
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
      <section class="panel"><h2>Admin sign-in</h2><p>Enter the Worker admin password you configured in Cloudflare. It is kept only in this tab's memory.</p><label for="password">Worker admin password</label><input id="password" type="password" autocomplete="current-password" placeholder="Admin password"><div class="row"><button id="login">Unlock dashboard</button><button id="connect" class="secondary" disabled>＋ Connect Google account / channels</button></div><div id="status" class="status" role="status">${esc(notice || "Sign in to load your connected channels.")}</div></section>
      <section class="panel"><h2>Upload a video</h2><p class="muted">Choose a video from your computer. It will be uploaded to the selected connected channel as PRIVATE.</p><label for="upload-channel">YouTube channel</label><select id="upload-channel" disabled style="width:100%;padding:12px;border:1px solid #394560;border-radius:10px;background:#0b1020;color:#fff;margin-bottom:12px"><option>Unlock dashboard first</option></select><label for="upload-file">Video file (MP4 recommended, max 47 MB)</label><input id="upload-file" type="file" accept="video/*" disabled><label for="upload-title">Video title</label><input id="upload-title" maxlength="100" value="" required placeholder="अपना YouTube वीडियो title लिखें" disabled><label for="upload-description">Description</label><textarea id="upload-description" rows="5" style="width:100%;padding:12px;border:1px solid #394560;border-radius:10px;background:#0b1020;color:#fff;margin-bottom:12px" disabled placeholder="वीडियो का description लिखें"></textarea><button id="upload-button" disabled>Upload video as Private</button><div id="upload-status" class="status" role="status">Unlock dashboard to upload.</div></section>
      <section class="panel"><h2>Channel Analytics</h2><p class="muted">View performance for the selected YouTube channel. Analytics data is supplied by YouTube and may have a reporting delay.</p><div class="row"><div style="flex:1;min-width:140px"><label for="analytics-start">Start date</label><input id="analytics-start" type="date" disabled></div><div style="flex:1;min-width:140px"><label for="analytics-end">End date</label><input id="analytics-end" type="date" disabled></div></div><button id="analytics-load" disabled>Load analytics</button><div id="analytics-status" class="status" role="status">Unlock dashboard and connect a channel to view analytics.</div><div id="analytics-results" class="row" style="margin-top:14px;gap:10px"></div></section>
      <section class="panel"><h2>Connected channels</h2><p class="muted">One Google account may expose multiple channels. Connect another Google account to add its channels too.</p><div id="channels"><p class="muted">Dashboard locked.</p></div></section>
      <script>
      (()=>{let adminPassword="";const $=id=>document.getElementById(id);const status=$("status"),list=$("channels"),login=$("login"),connect=$("connect"),uploadButton=$("upload-button"),uploadStatus=$("upload-status"),channelSelect=$("upload-channel");let defaultChannelId="";
      function say(t){status.textContent=t}
      async function api(path,opts={}){const headers=new Headers(opts.headers||{});headers.set("x-admin-password",adminPassword);if(opts.body&&!headers.has("content-type")&&!(opts.body instanceof FormData))headers.set("content-type","application/json");const r=await fetch(path,{...opts,headers});const d=await r.json().catch(()=>({error:"Invalid server response"}));if(!r.ok)throw new Error(d.error||"Request failed ("+r.status+")");return d}
      function draw(channels,defaultId=""){defaultChannelId=defaultId||"";channelSelect.replaceChildren();if(!channels.length){channelSelect.add(new Option("No connected channels",""));channelSelect.disabled=true;uploadButton.disabled=true;list.innerHTML="<p>No channels connected yet. Use Connect above to add one.</p>";return}channelSelect.disabled=false;uploadButton.disabled=false;for(const c of channels){const option=new Option(c.title,c.channelId);option.selected=c.channelId===defaultChannelId;channelSelect.add(option)}list.replaceChildren();for(const c of channels){const row=document.createElement("div");row.className="channel";const info=document.createElement("div");const name=document.createElement("strong");name.textContent=(c.title||"YouTube channel")+(c.channelId===defaultChannelId?" · DEFAULT UPLOAD CHANNEL":"");const id=document.createElement("small");id.textContent="Channel ID: "+c.channelId;info.append(name,id);const btn=document.createElement("button");btn.className="danger";btn.textContent="Disconnect";btn.addEventListener("click",async()=>{if(!confirm("Disconnect "+(c.title||c.channelId)+" from this Worker?"))return;try{await api("/dashboard/api/channels?channelId="+encodeURIComponent(c.channelId),{method:"DELETE"});say("Channel disconnected.");await load()}catch(e){say(e.message)}});const primary=document.createElement("button");primary.className="secondary";primary.textContent=c.channelId===defaultChannelId?"Default upload channel":"Set as default";primary.disabled=c.channelId===defaultChannelId;primary.addEventListener("click",async()=>{primary.disabled=true;try{await api("/dashboard/api/default",{method:"POST",body:JSON.stringify({channelId:c.channelId})});say("Default upload channel saved.");await load()}catch(e){say(e.message);primary.disabled=false}});const actions=document.createElement("div");actions.className="row";actions.append(primary,btn);row.append(info,actions);list.append(row)}}
      async function load(){try{const d=await api("/dashboard/api/channels");draw(d.channels||[],d.defaultChannelId||"");connect.disabled=false;say("Dashboard unlocked. "+(d.channels||[]).length+" channel(s) connected.")}catch(e){draw([]);say(e.message)}}
      login.addEventListener("click",async()=>{adminPassword=$("password").value;if(!adminPassword){say("Enter the Worker admin password.");return}connect.disabled=true;await load()});
      connect.addEventListener("click",async()=>{const label=prompt("Optional label for this Google account (e.g. Alpha Studio):","");if(label===null)return;connect.disabled=true;say("Opening Google authorization…");try{const d=await api("/dashboard/api/connect",{method:"POST",body:JSON.stringify({label})});if(!d.authorizationUrl)throw new Error("Google authorization URL missing.");location.assign(d.authorizationUrl)}catch(e){say(e.message);connect.disabled=false}});
      uploadButton.addEventListener("click",async()=>{const file=$("upload-file").files[0];if(!$("upload-title").value.trim()){uploadStatus.textContent="Enter a video title before uploading."; $("upload-title").focus();return}if(!file){uploadStatus.textContent="Choose a video file first.";return}if(file.size>47*1024*1024){uploadStatus.textContent="Video must be 47 MB or smaller.";return}if(!channelSelect.value){uploadStatus.textContent="Connect and select a channel first.";return}const form=new FormData();form.append("video",file);form.append("channelId",channelSelect.value);form.append("title",$("upload-title").value);form.append("description",$("upload-description").value);uploadButton.disabled=true;uploadStatus.textContent="Uploading video to YouTube as PRIVATE. Keep this tab open…";try{const d=await api("/dashboard/api/upload",{method:"POST",body:form});uploadStatus.textContent="Upload successful: "+d.title+" — "+d.url+" (PRIVATE)";}catch(e){uploadStatus.textContent=e.message}finally{uploadButton.disabled=false}});
      function localDate(daysAgo){const d=new Date();d.setDate(d.getDate()-daysAgo);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
      const analyticsStart=$("analytics-start"),analyticsEnd=$("analytics-end"),analyticsLoad=$("analytics-load"),analyticsStatus=$("analytics-status"),analyticsResults=$("analytics-results");
      analyticsStart.value=localDate(28);analyticsEnd.value=localDate(1);
      function analyticsCard(label,value){const card=document.createElement("div");card.style.cssText="flex:1 1 140px;padding:14px;border:1px solid #28324c;border-radius:12px;background:#0b1020";const heading=document.createElement("div");heading.className="muted";heading.textContent=label;const number=document.createElement("strong");number.style.cssText="display:block;font-size:22px;margin-top:6px";number.textContent=value;card.append(heading,number);analyticsResults.append(card)}
      function formatDuration(seconds){const n=Math.max(0,Math.floor(Number(seconds)||0));return Math.floor(n/60)+"m "+(n%60)+"s"}
      analyticsLoad.addEventListener("click",async()=>{if(!channelSelect.value){analyticsStatus.textContent="Select a connected YouTube channel first.";return}if(!analyticsStart.value||!analyticsEnd.value||analyticsStart.value>analyticsEnd.value){analyticsStatus.textContent="Choose a valid date range.";return}analyticsLoad.disabled=true;analyticsResults.replaceChildren();analyticsStatus.textContent="Loading analytics from YouTube…";try{const q=new URLSearchParams({startDate:analyticsStart.value,endDate:analyticsEnd.value,channelId:channelSelect.value});const d=await api("/dashboard/api/analytics?"+q.toString());const m=d.metrics||{};analyticsStatus.textContent=d.channelTitle+" · "+d.startDate+" to "+d.endDate;analyticsCard("Views",Number(m.views||0).toLocaleString());analyticsCard("Watch time",Number(m.estimatedMinutesWatched||0).toLocaleString()+" min");analyticsCard("Average view duration",formatDuration(m.averageViewDuration));analyticsCard("Subscribers gained",Number(m.subscribersGained||0).toLocaleString());analyticsCard("Subscribers lost",Number(m.subscribersLost||0).toLocaleString())}catch(e){analyticsStatus.textContent=e.message}finally{analyticsLoad.disabled=false}});
      channelSelect.addEventListener("change",()=>{analyticsResults.replaceChildren();analyticsStatus.textContent="Channel changed. Load analytics to refresh the report.";});
      if(location.hash==="#unlock")$("password").focus();
      })();
      </script>`;
    return html("YouTube Control Panel", body);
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
    for (const [key, value] of Object.entries({ ids: "channel==" + channelId, startDate, endDate, metrics: "views,estimatedMinutesWatched,averageViewDuration,subscribersGained,subscribersLost" })) reportUrl.searchParams.set(key, value);
    const report = await fetch(reportUrl, { headers: { authorization: "Bearer " + tokenData.access_token } });
    const reportData = await report.json().catch(() => ({})) as { columnHeaders?: Array<{ name?: string }>; rows?: Array<Array<string | number | null>>; error?: { message?: string } };
    if (!report.ok) return json({ error: reportData.error?.message || "YouTube Analytics API returned HTTP " + report.status }, 502);
    const headers = reportData.columnHeaders ?? [];
    const row = reportData.rows?.[0] ?? [];
    const metrics: Record<string, number> = {};
    for (const name of ["views", "estimatedMinutesWatched", "averageViewDuration", "subscribersGained", "subscribersLost"]) {
      const index = headers.findIndex((header) => header.name === name);
      metrics[name] = index < 0 || row[index] == null ? 0 : Number(row[index]);
    }
    return json({ channelId, channelTitle: channel.title, startDate, endDate, metrics, rows: reportData.rows?.length ?? 0 });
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
    const metadata = { snippet: { title, description, categoryId: "22" }, status: { privacyStatus: "private", selfDeclaredMadeForKids: false } };
    const init = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", { method: "POST", headers: { authorization: "Bearer " + token.access_token, "content-type": "application/json; charset=UTF-8", "x-upload-content-type": file.type || "video/mp4", "x-upload-content-length": String(file.size) }, body: JSON.stringify(metadata) });
    if (!init.ok) return json({ error: "YouTube upload initialization failed (HTTP " + init.status + "). Check YouTube API permissions." }, 502);
    const uploadUrl = init.headers.get("location");
    if (!uploadUrl || !uploadUrl.startsWith("https://")) return json({ error: "YouTube did not return a resumable upload URL." }, 502);
    const uploaded = await fetch(uploadUrl, { method: "PUT", headers: { authorization: "Bearer " + token.access_token, "content-type": file.type || "video/mp4", "content-length": String(file.size) }, body: await file.arrayBuffer() });
    const data = await uploaded.json().catch(() => ({})) as { id?: string; snippet?: { title?: string }; status?: { privacyStatus?: string } };
    if (!uploaded.ok || !data.id) return json({ error: "YouTube upload failed (HTTP " + uploaded.status + "). " + JSON.stringify(data).slice(0, 350) }, 502);
    return json({ uploaded: true, videoId: data.id, title: data.snippet?.title || title, privacyStatus: data.status?.privacyStatus || "private", url: "https://www.youtube.com/watch?v=" + data.id });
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
    auth.searchParams.set("scope", ["https://www.googleapis.com/auth/youtube.readonly", "https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/yt-analytics.readonly"].join(" "));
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
  const label = data.label ? " Account label: " + esc(data.label) + "." : "";
  return html("YouTube channels connected", `<p>Google authorization succeeded. ${items.length} channel(s) were saved securely in Cloudflare KV.${label}</p><p>Channel names and IDs are visible in the <a href="/dashboard">YouTube Control Panel</a>. Refresh tokens are not displayed.</p><p><a href="/dashboard">Return to dashboard</a></p>`);
}
