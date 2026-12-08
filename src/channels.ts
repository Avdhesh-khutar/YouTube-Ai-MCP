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
  :root{color-scheme:dark;--bg:#080d18;--panel:#111b2c;--line:#26364e;--muted:#91a2ba;--text:#f4f7fc;--accent:#ff4d67}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:linear-gradient(135deg,#080d18,#0d1728 55%,#10101c);color:var(--text);font:15px Inter,ui-sans-serif,system-ui,sans-serif}main{max-width:1180px;margin:0 auto;padding:26px 24px 70px}.hero{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:26px 30px;border:1px solid #293b55;border-radius:20px;background:linear-gradient(110deg,#172943,#111c30 65%,#211b2d);box-shadow:0 18px 50px #0005}.brand{display:flex;align-items:center;gap:14px}.brand-mark{display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:linear-gradient(145deg,#ff526d,#a91e48);font-weight:900;font-size:20px;box-shadow:0 8px 22px #f34b6738}.eyebrow{color:#9fb1cb;font-size:11px;font-weight:800;letter-spacing:.18em}.hero h1{margin:4px 0;font-size:clamp(24px,4vw,34px);letter-spacing:-.04em}.hero p{margin:4px 0 0;color:#aebdd1;font-size:13px}.hero-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.pill{display:inline-flex;padding:7px 11px;border:1px solid #28634f;border-radius:99px;background:#15382f;color:#a8f1c8;font-size:11px;font-weight:700}.workspace{display:grid;grid-template-columns:250px minmax(0,1fr);gap:20px;margin-top:20px}.side{align-self:start;padding:20px;border:1px solid var(--line);border-radius:18px;background:#101a2a}.side-label{font-size:10px;letter-spacing:.16em;color:#71839c;font-weight:800;margin:3px 0 12px}.nav-item{display:flex;align-items:center;gap:11px;width:100%;padding:12px 13px;margin:4px 0;border:1px solid transparent;border-radius:10px;background:transparent;box-shadow:none;color:#b8c7db;font:600 13px system-ui;text-align:left;cursor:pointer}.nav-item:hover{background:#1a2940}.nav-item:focus-visible{outline:2px solid #ff7185;outline-offset:2px}.nav-item.active{background:#24334b;color:#fff;border:1px solid #344b6a}.nav-icon{width:22px;text-align:center;color:#ff7185;font-size:16px}.side-note{margin-top:24px;padding:14px;border-radius:12px;background:#0a1423;border:1px solid #26364e;color:#94a6bf;font-size:12px;line-height:1.6}.content{min-width:0}.welcome{padding:4px 2px 10px}.welcome h2{font-size:22px;margin:0 0 5px;letter-spacing:-.03em}.welcome p{margin:0;color:var(--muted);font-size:13px}.panel{margin-top:16px;padding:22px;border:1px solid var(--line);border-radius:17px;background:linear-gradient(145deg,#121e30,#0f1929);box-shadow:0 12px 32px #0003}.panel h2{font-size:17px;margin:0 0 7px;letter-spacing:-.02em}.panel>p{margin:4px 0 16px;color:#99aac1;font-size:13px;line-height:1.65}label{display:block;font-size:12px;font-weight:700;color:#d8e2f0;margin:12px 0 7px}input,select{width:100%;padding:12px 13px;border:1px solid #354761;border-radius:10px;background:#091321;color:#f7f9ff;margin:0 0 10px;font:inherit;outline:none}input:focus,select:focus{border-color:#ff6379;box-shadow:0 0 0 3px #ff38551c}button{border:1px solid transparent;border-radius:10px;padding:11px 15px;background:linear-gradient(135deg,#ff4d67,#d9284a);color:white;font:700 13px system-ui;cursor:pointer;box-shadow:0 7px 18px #e52d4522}button:hover:not(:disabled){filter:brightness(1.08)}button.secondary{background:#1c2b41;border-color:#354a66;color:#e8effb;box-shadow:none}button.danger{background:#452333;border-color:#713348;color:#ffbdc8;box-shadow:none}button:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}.muted{color:var(--muted);font-size:12px}.status{padding:12px 14px;border:1px solid #293d58;background:#091321;border-radius:10px;margin-top:12px;color:#b9c9df;white-space:pre-wrap;font-size:12px}.channel{display:flex;gap:14px;align-items:center;justify-content:space-between;padding:15px 0;border-bottom:1px solid #26364e}.channel:last-child{border-bottom:0}.channel strong{display:block;overflow-wrap:anywhere;font-size:14px}.channel small{display:block;color:#91a2bd;margin-top:5px}.row{display:flex;gap:10px;flex-wrap:wrap}.metric{flex:1 1 135px;padding:16px;border:1px solid #2a3d58;border-radius:13px;background:linear-gradient(145deg,#15253a,#0b1728)}.metric strong{display:block;font-size:23px;margin-top:8px;color:#fff;font-variant-numeric:tabular-nums}.metric-label{font-size:11px;color:#91a6c2;text-transform:uppercase;letter-spacing:.08em}a{color:#a9c4ff;text-decoration:none}#analytics-results>div{min-height:94px}#analytics-results strong{font-variant-numeric:tabular-nums}@media(max-width:760px){main{padding:14px 12px 40px}.hero{align-items:flex-start;padding:20px;flex-direction:column;border-radius:16px}.workspace{grid-template-columns:1fr;gap:12px}.side{padding:10px;display:flex;gap:6px;overflow:auto}.side-label,.side-note{display:none}.nav-item{white-space:nowrap;margin:0;padding:10px 12px}.content{min-width:0}.panel{padding:18px 15px}.channel{align-items:flex-start;flex-direction:column}.channel .row{width:100%}.channel button{flex:1}.hero-actions{width:100%}.hero-actions button{flex:1}}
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
      <header class="hero"><div class="brand"><div class="brand-mark">YT</div><div><div class="eyebrow">CREATOR WORKSPACE · YOUTUBE AI MCP</div><h1>Channel Studio</h1><p>Your YouTube operations, analytics and channel access in one place.</p></div></div><div class="hero-actions"><span class="pill">● Secure workspace</span><button id="connect" class="secondary" disabled>＋ Connect channel</button></div></header>
      <div class="workspace"><aside class="side"><div class="side-label">WORKSPACE</div><button type="button" class="nav-item active" data-target="section-overview"><span class="nav-icon">▦</span>Overview</button><button type="button" class="nav-item" data-target="section-analytics"><span class="nav-icon">◷</span>Analytics</button><button type="button" class="nav-item" data-target="section-videos"><span class="nav-icon">▶</span>Videos</button><button type="button" class="nav-item" data-target="section-channels"><span class="nav-icon">◎</span>Channels</button><div class="side-note">Your connected channel credentials are stored securely in Cloudflare and are never displayed here.</div></aside><div class="content"><div class="welcome" id="section-overview"><h2>Welcome back</h2><p>Manage your connected YouTube channels and understand their performance.</p></div>
      <section class="panel"><h2>Workspace access</h2><p>Unlock your private workspace using the admin password configured in Cloudflare.</p><label for="password">Admin password</label><input id="password" type="password" autocomplete="current-password" placeholder="Enter your admin password"><div class="row"><button id="login">Unlock workspace</button></div><div id="status" class="status" role="status">${esc(notice || "Sign in to load your connected channels.")}</div></section>
      <section class="panel" id="section-analytics"><h2>Performance overview</h2><p>Choose a channel and reporting period to view its YouTube performance.</p><label for="analytics-channel">YouTube channel</label><select id="analytics-channel" disabled><option>Unlock workspace first</option></select><div class="row"><div style="flex:1;min-width:140px"><label for="analytics-start">From</label><input id="analytics-start" type="date" disabled></div><div style="flex:1;min-width:140px"><label for="analytics-end">To</label><input id="analytics-end" type="date" disabled></div></div><button id="analytics-load" disabled>Generate report</button><div id="analytics-status" class="status" role="status">Unlock workspace and connect a channel to view analytics.</div><div id="analytics-results" class="row" style="margin-top:14px;gap:10px"></div></section>
      <section class="panel" id="section-videos"><h2>Video planner</h2><p>Upload videos to YouTube now as private, or schedule them to become public at a future date and time.</p><label for="video-channel">YouTube channel</label><select id="video-channel" disabled><option>Unlock workspace first</option></select><label for="video-file">Video file (maximum 47 MB)</label><input id="video-file" type="file" accept="video/*" disabled><label for="video-title">Video title</label><input id="video-title" maxlength="100" placeholder="Enter video title" disabled><label for="video-description">Description</label><textarea id="video-description" maxlength="5000" rows="4" placeholder="Video description" disabled style="width:100%;padding:12px;border:1px solid #354761;border-radius:10px;background:#091321;color:#f7f9ff;font:inherit"></textarea><label for="video-schedule">Publish date &amp; time (leave blank to upload privately)</label><input id="video-schedule" type="datetime-local" disabled><div class="row"><button id="video-upload" disabled>Upload / Schedule</button><button id="video-refresh" class="secondary" disabled>Refresh videos</button></div><div id="video-status" class="status" role="status">Unlock workspace to manage videos.</div><h2 style="margin-top:22px">Your YouTube videos</h2><div id="video-list"><p class="muted">No videos loaded yet.</p></div></section><section class="panel" id="section-channels"><h2>Your channels</h2><p>Connected YouTube channels and default channel settings.</p><div id="channels"><p class="muted">Workspace locked.</p></div></section>
      </div></div>
      <script>
      (()=>{let adminPassword="";const $=id=>document.getElementById(id);const status=$("status"),list=$("channels"),login=$("login"),connect=$("connect"),channelSelect=$("analytics-channel"),videoChannel=$("video-channel"),videoStatus=$("video-status"),videoList=$("video-list"),videoUpload=$("video-upload"),videoRefresh=$("video-refresh");let defaultChannelId="";document.querySelectorAll(".nav-item[data-target]").forEach(item=>item.addEventListener("click",()=>{const target=$(item.dataset.target);if(!target)return;document.querySelectorAll(".nav-item[data-target]").forEach(x=>x.classList.toggle("active",x===item));target.scrollIntoView({behavior:"smooth",block:"start"});}));
      function say(t){status.textContent=t}
      async function api(path,opts={}){const headers=new Headers(opts.headers||{});headers.set("x-admin-password",adminPassword);if(opts.body&&!headers.has("content-type")&&!(opts.body instanceof FormData))headers.set("content-type","application/json");const r=await fetch(path,{...opts,headers});const d=await r.json().catch(()=>({error:"Invalid server response"}));if(!r.ok)throw new Error(d.error||"Request failed ("+r.status+")");return d}
      function draw(channels,defaultId=""){defaultChannelId=defaultId||"";channelSelect.replaceChildren();videoChannel.replaceChildren();if(!channels.length){channelSelect.add(new Option("No connected channels",""));channelSelect.disabled=true;list.innerHTML="<p>No channels connected yet. Use Connect channel above to add one.</p>";return}channelSelect.disabled=false;for(const c of channels){const option=new Option(c.title,c.channelId);option.selected=c.channelId===defaultChannelId;channelSelect.add(option);videoChannel.add(new Option(c.title,c.channelId));}videoChannel.value=defaultChannelId||channels[0].channelId;list.replaceChildren();for(const c of channels){const row=document.createElement("div");row.className="channel";const info=document.createElement("div");const name=document.createElement("strong");name.textContent=(c.title||"YouTube channel")+(c.channelId===defaultChannelId?" · DEFAULT CHANNEL":"");const id=document.createElement("small");id.textContent="Channel ID: "+c.channelId;info.append(name,id);const btn=document.createElement("button");btn.className="danger";btn.textContent="Disconnect";btn.addEventListener("click",async()=>{if(!confirm("Disconnect "+(c.title||c.channelId)+" from this Worker?"))return;try{await api("/dashboard/api/channels?channelId="+encodeURIComponent(c.channelId),{method:"DELETE"});say("Channel disconnected.");await load()}catch(e){say(e.message)}});const primary=document.createElement("button");primary.className="secondary";primary.textContent=c.channelId===defaultChannelId?"Default channel":"Set as default";primary.disabled=c.channelId===defaultChannelId;primary.addEventListener("click",async()=>{primary.disabled=true;try{await api("/dashboard/api/default",{method:"POST",body:JSON.stringify({channelId:c.channelId})});say("Default channel saved.");await load()}catch(e){say(e.message);primary.disabled=false}});const actions=document.createElement("div");actions.className="row";actions.append(primary,btn);row.append(info,actions);list.append(row)}}
      async function load(){try{const d=await api("/dashboard/api/channels");draw(d.channels||[],d.defaultChannelId||"");connect.disabled=false;say("Workspace unlocked · "+(d.channels||[]).length+" channel(s) connected.");$("analytics-start").disabled=false;$("analytics-end").disabled=false;$("analytics-load").disabled=!(d.channels||[]).length;for(const id of ["video-channel","video-file","video-title","video-description","video-schedule","video-upload","video-refresh"])$(id).disabled=!(d.channels||[]).length;await refreshVideos()}catch(e){draw([]);say(e.message)}}
      login.addEventListener("click",async()=>{adminPassword=$("password").value;if(!adminPassword){say("Enter the Worker admin password.");return}connect.disabled=true;await load()});
      connect.addEventListener("click",async()=>{const label=prompt("Optional label for this Google account (e.g. Alpha Studio):","");if(label===null)return;connect.disabled=true;say("Opening Google authorization…");try{const d=await api("/dashboard/api/connect",{method:"POST",body:JSON.stringify({label})});if(!d.authorizationUrl)throw new Error("Google authorization URL missing.");location.assign(d.authorizationUrl)}catch(e){say(e.message);connect.disabled=false}});
      function localDate(daysAgo){const d=new Date();d.setDate(d.getDate()-daysAgo);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
      const analyticsStart=$("analytics-start"),analyticsEnd=$("analytics-end"),analyticsLoad=$("analytics-load"),analyticsStatus=$("analytics-status"),analyticsResults=$("analytics-results");analyticsStart.value=localDate(28);analyticsEnd.value=localDate(1);
      function analyticsCard(label,value){const card=document.createElement("div");card.className="metric";const heading=document.createElement("div");heading.className="metric-label";heading.textContent=label;const number=document.createElement("strong");number.textContent=value;card.append(heading,number);analyticsResults.append(card)}
      function formatDuration(seconds){const n=Math.max(0,Math.floor(Number(seconds)||0));return Math.floor(n/60)+"m "+(n%60)+"s"}
      analyticsLoad.addEventListener("click",async()=>{if(!channelSelect.value){analyticsStatus.textContent="Select a connected YouTube channel first.";return}if(!analyticsStart.value||!analyticsEnd.value||analyticsStart.value>analyticsEnd.value){analyticsStatus.textContent="Choose a valid date range.";return}analyticsLoad.disabled=true;analyticsResults.replaceChildren();analyticsStatus.textContent="Loading analytics from YouTube…";try{const q=new URLSearchParams({startDate:analyticsStart.value,endDate:analyticsEnd.value,channelId:channelSelect.value});const d=await api("/dashboard/api/analytics?"+q.toString());const m=d.metrics||{};analyticsStatus.textContent=d.channelTitle+" · "+d.startDate+" to "+d.endDate;analyticsCard("Views",Number(m.views||0).toLocaleString());analyticsCard("Watch time",Number(m.estimatedMinutesWatched||0).toLocaleString()+" min");analyticsCard("Avg. view duration",formatDuration(m.averageViewDuration));analyticsCard("Subscribers gained",Number(m.subscribersGained||0).toLocaleString());analyticsCard("Subscribers lost",Number(m.subscribersLost||0).toLocaleString())}catch(e){analyticsStatus.textContent=e.message}finally{analyticsLoad.disabled=false}});
      channelSelect.addEventListener("change",()=>{analyticsResults.replaceChildren();analyticsStatus.textContent="Channel changed. Generate a new report to refresh analytics.";});
      async function refreshVideos(){if(!videoChannel.value){videoList.innerHTML="<p class='muted'>Connect a channel first.</p>";return}videoRefresh.disabled=true;videoStatus.textContent="Loading videos from YouTube…";try{const d=await api("/dashboard/api/videos?channelId="+encodeURIComponent(videoChannel.value));videoList.replaceChildren();if(!d.videos?.length)videoList.innerHTML="<p class='muted'>No recent videos found.</p>";else for(const v of d.videos){const row=document.createElement("div");row.className="channel";const info=document.createElement("div");const title=document.createElement("strong");title.textContent=v.title;const meta=document.createElement("small");meta.textContent=(v.publishAt?"SCHEDULED · "+new Date(v.publishAt).toLocaleString():(v.privacyStatus||"").toUpperCase()+" · "+(v.publishedAt?new Date(v.publishedAt).toLocaleDateString():""));const link=document.createElement("a");link.href=v.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open on YouTube";info.append(title,meta,link);row.append(info);videoList.append(row)}videoStatus.textContent="Loaded "+d.videos.length+" video(s)."}catch(e){videoStatus.textContent=e.message}finally{videoRefresh.disabled=false}}
      videoRefresh.addEventListener("click",refreshVideos);videoChannel.addEventListener("change",refreshVideos);
      videoUpload.addEventListener("click",async()=>{const file=$("video-file").files[0],title=$("video-title").value.trim(),scheduled=$("video-schedule").value;if(!file){videoStatus.textContent="Choose a video file.";return}if(!title){videoStatus.textContent="Enter a title.";return}let publishAt="";if(scheduled){const dt=new Date(scheduled);if(!Number.isFinite(dt.getTime())||dt.getTime()<=Date.now()+60000){videoStatus.textContent="Choose a future time at least 1 minute from now.";return}publishAt=dt.toISOString()}const form=new FormData();form.append("video",file);form.append("channelId",videoChannel.value);form.append("title",title);form.append("description",$("video-description").value);if(publishAt)form.append("publishAt",publishAt);videoUpload.disabled=true;videoStatus.textContent=publishAt?"Uploading and scheduling…":"Uploading to YouTube as private…";try{const d=await api("/dashboard/api/upload",{method:"POST",body:form});videoStatus.textContent=(d.scheduled?"Scheduled":"Uploaded privately")+" · "+d.title+" · "+d.url;$("video-file").value="";await refreshVideos()}catch(e){videoStatus.textContent=e.message}finally{videoUpload.disabled=false}});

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
    const pl = await fetch("https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&playlistId="+encodeURIComponent(playlistId)+"&maxResults=25", { headers });
    const plData = await pl.json().catch(()=>({})) as { items?: Array<{contentDetails?:{videoId?:string}}> ; error?:{message?:string} };
    if (!pl.ok) return json({ error: plData.error?.message || "Could not load uploads." }, 502);
    const ids = (plData.items??[]).map(x=>x.contentDetails?.videoId).filter((x):x is string=>Boolean(x));
    if (!ids.length) return json({ channelId, videos: [] });
    const detail = await fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id="+ids.map(encodeURIComponent).join(","), { headers });
    const data = await detail.json().catch(()=>({})) as { items?: Array<{id?:string;snippet?:{title?:string;publishedAt?:string};status?:{privacyStatus?:string;publishAt?:string}}> ; error?:{message?:string} };
    if (!detail.ok) return json({ error: data.error?.message || "Could not load video details." }, 502);
    const videos = (data.items??[]).map(v=>({ videoId:v.id, title:v.snippet?.title??"Untitled video", publishedAt:v.snippet?.publishedAt??"", privacyStatus:v.status?.privacyStatus??"unknown", publishAt:v.status?.publishAt??"", url:"https://www.youtube.com/watch?v="+v.id }));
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
