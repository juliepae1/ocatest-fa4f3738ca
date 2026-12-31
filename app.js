window.OCA_BOOT={"mode":"enc","version":"v1.19.6","cache":"oca-v1.19.6-s"};
const ICONS={"home":"<path d=\"M3.5 11.5 12 4l8.5 7.5\"/><path d=\"M6 9.8V20h4.5v-5.5h3V20H18V9.8\"/>","calendar":"<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/><path d=\"M7.5 13.5h1M11.5 13.5h1M15.5 13.5h1M7.5 17h1M11.5 17h1\"/>","train":"<rect x=\"5.5\" y=\"3\" width=\"13\" height=\"13.5\" rx=\"3\"/><path d=\"M5.5 10h13M9.5 5.5h5\"/><circle cx=\"9\" cy=\"13.3\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"13.3\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/><path d=\"m8.5 16.5-2.2 4M15.5 16.5l2.2 4M7.4 19h9.2\"/>","bed":"<path d=\"M4 12.5V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4.5\"/><path d=\"M7 12.5v-2.2a1 1 0 0 1 1-1h2.6a1 1 0 0 1 1 1v2.2M12.4 12.5v-2.2a1 1 0 0 1 1-1H16a1 1 0 0 1 1 1v2.2\"/><rect x=\"2.5\" y=\"12.5\" width=\"19\" height=\"5.5\" rx=\"1.6\"/><path d=\"M4.5 18v2.5M19.5 18v2.5\"/>","compass":"<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3z\"/>","map":"<path d=\"M2.5 6.5v14l6-3 7 3 6-3v-14l-6 3-7-3z\"/><path d=\"M8.5 3.5v14M15.5 6.5v14\"/>","passport":"<rect x=\"5.5\" y=\"3\" width=\"13\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"10.5\" r=\"3.2\"/><path d=\"M8.8 10.5h6.4M12 7.3c-1 1-1.4 2-1.4 3.2s.4 2.2 1.4 3.2c1-1 1.4-2 1.4-3.2S13 8.3 12 7.3M9 17h6\"/>","wifi":"<path d=\"M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a7.6 7.6 0 0 1 11 0M9.5 16a3.3 3.3 0 0 1 5 0\"/><circle cx=\"12\" cy=\"19\" r=\".9\" fill=\"currentColor\"/>","wallet":"<path d=\"M19 9.5V7a2 2 0 0 0-2-2H5.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H17a2 2 0 0 0 2-2v-3.5\"/><path d=\"M20.5 9.5h-5a2.5 2.5 0 0 0 0 5h5z\"/>","shield":"<path d=\"M12 3.5 19 6v5.5c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6z\"/><path d=\"m9 12 2.2 2.2L15.5 10\"/>","grid":"<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/>"};
const MapOpen=(()=>{


const MAPS = /^https:\/\/www\.google\.com\/maps(\/|\?|$)/;
const isAndroid = (ua = globalThis.navigator?.userAgent ?? '') => /Android/i.test(ua);
const isMapsUrl = (url) => MAPS.test(String(url));

function mapOpenUrl(url, ua) {
  if (!isMapsUrl(url) || !isAndroid(ua)) return url;
  const rest = String(url).slice('https://'.length); // www.google.com/maps/dir/?api=1&…
  return `intent://${rest}#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url=${encodeURIComponent(url)};end`;
}

return{mapOpenUrl}})();
const Install=(()=>{







function installEnv(ua = '', { standalone = false, hasPrompt = false, maxTouch = 0, platform = '' } = {}) {
  const u = String(ua);
  const ipadOs = /Macintosh/.test(u) && maxTouch > 1; // iPadOS pretends to be a Mac
  const ios = /iPhone|iPad|iPod/.test(u) || ipadOs || platform === 'iPhone';
  const android = /Android/i.test(u);
  const inApp = /KAKAOTALK|FBAN|FBAV|FB_IAB|Instagram|Line\/|NAVER\(inapp|DaumApps|Snapchat|Twitter|; wv\)/i.test(u);
  const samsung = /SamsungBrowser/i.test(u);
  const iosBrowser = !ios ? null : /CriOS/.test(u) ? 'chrome' : /FxiOS/.test(u) ? 'firefox' : /EdgiOS/.test(u) ? 'edge' : 'safari';
  return { ios, android, inApp, samsung, iosBrowser, standalone, hasPrompt };
}
function installMode(env) {
  if (env.standalone) return 'hide';
  if (env.inApp) return 'inapp';
  if (env.hasPrompt) return 'prompt';
  if (env.ios) return 'ios';
  if (env.android) return 'android';
  return 'desktop';
}

function installSteps(env) {
  const mode = installMode(env);
  if (mode === 'ios') return env.iosBrowser === 'safari' ? ['iosShare', 'iosAdd', 'iosConfirm'] : ['iosOpenSafari', 'iosShare', 'iosAdd', 'iosConfirm'];
  if (mode === 'android') return env.samsung ? ['samsungMenu', 'samsungAdd', 'androidConfirm'] : ['androidMenu', 'androidAdd', 'androidConfirm'];
  if (mode === 'inapp') return ['inappOpen'];
  if (mode === 'desktop') return ['desktopNote'];
  return [];
}

return{installEnv,installMode}})();
const Update=(()=>{





async function checkVersion({ fetchJson, mine }) {
  let response;
  try { response = await fetchJson(); } catch { return 'unknown'; }
  if (response.status === 401 || response.status === 403 || response.type === 'opaqueredirect') return 'signin';
  if (!response.ok) return 'unknown';
  let remote;
  try { remote = (await response.json())?.version; } catch { return 'unknown'; }
  const own = await mine();
  if (!own || !remote) return 'unknown';
  return remote === own ? 'current' : 'behind';
}

return{checkVersion}})();
const Share=(()=>{

const shareIcon = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';

function shareTargets(cfg, env) {
  const msg = `${cfg.text}\n${cfg.url}`, e = encodeURIComponent(msg), ios = /iPhone|iPad|iPod/.test(env.ua) || (/Macintosh/.test(env.ua) && env.maxTouch > 1), phone = ios || /Android/.test(env.ua);
  return { msg, phone, sheet: !!env.canShare, whatsapp: `https://wa.me/?text=${e}`, sms: phone ? `sms:${ios ? '&' : '?'}body=${e}` : '' };
}

function qrMatrix(text, forceMask) {
  const b = [...new TextEncoder().encode(text)], CAP = [19, 34, 55, 80, 108], ECC = [7, 10, 15, 20, 26], i = CAP.findIndex((c) => b.length <= c - 2);
  if (i < 0) throw Error('QR에 넣기에는 주소가 길어요');
  const nd = CAP[i], ne = ECC[i], n = 21 + 4 * i, bits = []; const put = (v, l) => { for (let k = l - 1; k >= 0; k--) bits.push((v >> k) & 1); };
  put(4, 4); put(b.length, 8); b.forEach((x) => put(x, 8)); put(0, Math.min(4, nd * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const D = []; for (let k = 0; k < bits.length; k += 8) D.push(parseInt(bits.slice(k, k + 8).join(''), 2)); for (let p = 0xec; D.length < nd; p ^= 0xec ^ 0x11) D.push(p);
  const mul = (x, y) => { let r = 0; for (; y; y >>= 1, x = (x << 1) ^ (x & 128 ? 0x11d : 0)) if (y & 1) r ^= x; return r; };
  let g = [1]; for (let k = 0, a = 1; k < ne; k++, a = mul(a, 2)) { const h = [...g, 0]; g.forEach((c, j) => { h[j + 1] ^= mul(c, a); }); g = h; }
  const R = [...D, ...Array(ne).fill(0)]; for (let k = 0; k < nd; k++) { const f = R[k]; if (f) for (let j = 0; j <= ne; j++) R[k + j] ^= mul(g[j], f); }
  const code = [...D, ...R.slice(nd)].flatMap((x) => [7, 6, 5, 4, 3, 2, 1, 0].map((k) => (x >> k) & 1));
  const M = Array.from({ length: n }, () => Array(n).fill(null)), set = (y, x, v) => { if (y >= 0 && x >= 0 && y < n && x < n) M[y][x] = v ? 1 : 0; };
  for (const [y, x] of [[0, 0], [0, n - 7], [n - 7, 0]]) for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) set(y + r, x + c, r >= 0 && r < 7 && c >= 0 && c < 7 && (r % 6 === 0 || c % 6 === 0 || (r > 1 && r < 5 && c > 1 && c < 5)));
  if (i) for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) set(n - 7 + r, n - 7 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
  for (let k = 8; k < n - 8; k++) { set(6, k, k % 2 === 0); set(k, 6, k % 2 === 0); }
  const fmt = (m, Q) => { let v = (1 << 3) | m, r = v << 10; for (let k = 14; k > 9; k--) if ((r >> k) & 1) r ^= 0x537 << (k - 10); v = ((v << 10) | r) ^ 0x5412;
    for (let k = 0; k < 15; k++) { const t = (v >> k) & 1; Q[k < 6 ? k : k < 8 ? k + 1 : n - 15 + k][8] = t; Q[8][k < 8 ? n - 1 - k : k < 9 ? 7 : 14 - k] = t; } Q[n - 8][8] = 1; };
  fmt(0, M); const F = M.map((r) => r.map((v) => v !== null)); let p = 0;
  for (let x = n - 1, up = true; x > 0; x -= 2, up = !up) { if (x === 6) x--; for (let k = 0; k < n; k++) { const y = up ? n - 1 - k : k; for (const c of [x, x - 1]) if (!F[y][c]) M[y][c] = code[p++] || 0; } }
  const MK = [(y, x) => (y + x) % 2, (y) => y % 2, (y, x) => x % 3, (y, x) => (y + x) % 3, (y, x) => ((y >> 1) + Math.floor(x / 3)) % 2, (y, x) => (y * x) % 2 + (y * x) % 3, (y, x) => ((y * x) % 2 + (y * x) % 3) % 2, (y, x) => ((y + x) % 2 + (y * x) % 3) % 2];
  const make = (m) => { const Q = M.map((r, y) => r.map((v, x) => F[y][x] ? v : v ^ (MK[m](y, x) === 0 ? 1 : 0))); fmt(m, Q); return Q; };
  const cost = (Q) => { let s = 0; for (const L of [Q, Q[0].map((_, x) => Q.map((r) => r[x]))]) for (const r of L) { const t = r.join(''); for (const z of t.match(/0{5,}|1{5,}/g) || []) s += z.length - 2; for (const w of ['10111010000', '00001011101']) for (let k = t.indexOf(w); k >= 0; k = t.indexOf(w, k + 1)) s += 40; }
    for (let y = 1; y < n; y++) for (let x = 1; x < n; x++) if (Q[y][x] === Q[y - 1][x] && Q[y][x] === Q[y][x - 1] && Q[y][x] === Q[y - 1][x - 1]) s += 3;
    return s + 10 * Math.floor(Math.abs(Q.flat().reduce((a, v) => a + v, 0) * 20 / (n * n) - 10)); };
  return forceMask != null ? make(forceMask) : MK.map((_, m) => make(m)).reduce((a, q) => cost(q) < cost(a) ? q : a);
}
function qrSvg(text) { // 둘레의 흰 칸 4개는 카메라가 읽는 데 꼭 필요하다
  const M = qrMatrix(text), n = M.length + 8, d = M.flatMap((r, y) => r.map((v, x) => v ? `M${x + 4} ${y + 4}h1v1h-1z` : '')).join('');
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="QR 코드" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch { /* 아래 방법으로 한 번 더 */ }
  const e = document.createElement('textarea'); e.value = t; e.style.cssText = 'position:fixed;opacity:0'; (document.querySelector('dialog[open]') || document.body).append(e); e.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* 안 되면 false */ } e.remove(); return ok;
}

function openShare(cfg, say) {
  if (!/^https:\/\/[^\s?#@]+$/.test(cfg.url)) throw Error('공유 주소는 https 공개 대표 주소만. ?, #, @ 뒤에는 개인 정보가 붙을 수 있다');
  if (document.querySelector('dialog.share')) return; // 이미 열려 있다
  let qr = ''; try { qr = `<div class="q">${qrSvg(cfg.url)}<p class="sub">옆 사람은 카메라로 이 QR을 비추면 열려요</p></div>`; } catch { /* 주소가 길면 QR만 빼고 나머지는 쓴다 */ }
  const T = shareTargets(cfg, { ua: navigator.userAgent, maxTouch: navigator.maxTouchPoints, canShare: typeof navigator.share === 'function' }), d = document.createElement('dialog'), kakao = T.phone && T.sheet;
  d.className = 'share'; d.setAttribute('aria-labelledby', 'share-h');
  d.innerHTML = `<div class="sh"><h2 id="share-h"></h2><button class="x" data-sh="close" aria-label="닫기">✕</button></div><p class="u"></p>
    <div class="btns"><button class="b kko" data-sh="kakao">카카오톡</button><a class="b g" data-sh="link" target="_blank" rel="noopener noreferrer">WhatsApp</a>${T.sms ? '<a class="b" data-sh="sms">문자</a>' : ''}<button class="b" data-sh="copy">링크 복사</button>${T.sheet && !T.phone ? '<button class="b" data-sh="sheet">다른 앱으로</button>' : ''}</div>
    <p class="sub">${kakao ? '카카오톡을 누르면 공유 창이 떠요. 거기서 카카오톡을 골라요.' : '카카오톡을 누르면 링크가 복사돼요. 대화창에 붙여 넣어요.'}${T.sms ? ' 문자가 안 열리면 링크 복사를 써요.' : ''}</p>${qr}<p class="sub n"></p><p class="st" role="status"></p>`;
  d.querySelector('h2').textContent = cfg.title; d.querySelector('.u').textContent = cfg.url; d.querySelector('.n').textContent = cfg.note || ''; d.querySelector('[data-sh=link]').href = T.whatsapp; if (T.sms) d.querySelector('[data-sh=sms]').href = T.sms;
  const tell = (m) => { d.querySelector('.st').textContent = m; }, copy = async (m) => tell(await copyText(cfg.url) ? m : '복사하지 못했어요. 위의 주소를 길게 눌러 복사해 주세요.');
  const sheet = () => navigator.share({ title: cfg.title, text: cfg.text, url: cfg.url }).catch((e) => { if (e?.name !== 'AbortError') return copy('공유 창이 열리지 않아 링크를 복사했어요. 대화창에 붙여 넣어요.'); });
  d.addEventListener('click', (e) => { if (e.target === d) return d.close(); const k = e.target.closest('[data-sh]')?.dataset.sh; if (k === 'close') d.close(); else if (k === 'copy') copy('링크를 복사했어요'); else if (k === 'sheet') sheet(); else if (k === 'kakao') kakao ? sheet() : copy('링크를 복사했어요. 카카오톡 대화창에 붙여 넣어요.'); });
  const off = () => d.close(); d.addEventListener('close', () => { removeEventListener('hashchange', off); d.remove(); }); addEventListener('hashchange', off);
  document.body.append(d); if (d.showModal) d.showModal(); else { d.remove(); removeEventListener('hashchange', off); copyText(cfg.url).then((k) => k ? say?.('링크를 복사했어요') : prompt('이 주소를 복사해 주세요', cfg.url)); } // 아주 옛 브라우저
}

return{shareIcon,openShare}})();
const Cover=(()=>{


function coverCheck(c) { // 자료가 틀리면 무엇이 틀렸는지 글로 준다. 맞으면 빈 글. 만들 때(build) 부른다
  const num = (a, n) => Array.isArray(a) && a.length === n && a.every(Number.isFinite); const txt = (x) => typeof x === 'string' && x.trim(), geo = (a) => num(a, 2) && Math.abs(a[0]) <= 90 && Math.abs(a[1]) <= 180; if (!c || !num(c.box, 4)) return '지도 범위'; if (!txt(c.line)) return '한 줄 소개'; const [L, R, T, B] = c.box;
  if (!(R > L && R - L === T - B)) return '지도는 정사각형이어야 함'; if (!geo(c.home)) return '출발지'; if (!Array.isArray(c.stops) || !c.stops.length) return '나라가 없음';
  for (const s of c.stops) { if (!txt(s?.n) || !geo(s.ll)) return '나라 자료'; if (!['left', 'right', 'below', 'above'].includes(s.at)) return '이름 자리: ' + s.n; if (!(s.ll[1] > L && s.ll[1] < R && s.ll[0] < T && s.ll[0] > B)) return '지도 밖의 나라: ' + s.n + '. tests/tools/make_cover_map.mjs로 지도를 넓힌다'; } return '';
}

const filmHtml = (film, esc) => `<div class="ov"><img src="${esc(film.poster)}" alt=""><video muted playsinline preload="auto" aria-hidden="true"></video><button data-act="skip">건너뛰기</button></div>`;
const coverHtml = (cfg, o, esc) => `<section class="cover"><div class="ct"><h1><span>${esc(o.brand)}</span> <b>${esc(o.name)}</b></h1><p>${esc(cfg.line)}</p></div><div class="cm"><i style="background-image:url('${esc(o.img)}')"></i><svg role="img" aria-label="${esc('여행하는 길: ' + cfg.stops.map((s) => s.n).join(', '))}"></svg>${o.film ? filmHtml(o.film, esc) : ''}${o.replay ? '<button class="rp" data-act="film">▶ 영상 보기</button>' : ''}</div><div class="cg"><p class="cl">${esc(o.now)}</p>${o.links.map(([h, t]) => `<a href="#${esc(h)}">${esc(t)}</a>`).join('')}<small>위성사진: NASA Earth Observatory</small></div></section>`;
function coverFit(cfg, w, h) { // 모든 나라와 이름이 들어가는 가장 큰 크기. k는 지도 그림 한 변의 길이
  const [L, R, T, B] = cfg.box, D = R - L, la = cfg.stops.map((s) => s.ll[0]), lo = cfg.stops.map((s) => s.ll[1]), mid = (a) => (Math.min(...a) + Math.max(...a)) / 2, span = (a) => Math.max(...a) - Math.min(...a);
  let k = Math.min(w * D / (span(lo) + 11.5), h * D / (span(la) + 5.5)); if (w >= 600 && k > w * .94) k = w;
  const keep = (v, size) => k >= size ? Math.min(Math.max(v, 0), k - size) : (k - size) / 2;
  return { k, x: keep((mid(lo) - 2.5 - L) / D * k - w / 2, w), y: k >= h ? keep((T - mid(la)) / D * k - h / 2, h) : (T - mid(la)) / D * k - h / 2, at: ([a, o]) => [(o - L) / D * k, (T - a) / D * k] };
}
function coverDraw(root, cfg, esc) {
  const v = root.querySelector('.cm svg'), i = root.querySelector('.cm i'); if (!v || !cfg.stops?.length) return; const w = v.clientWidth, h = v.clientHeight; if (!w || !h) return;
  const F = coverFit(cfg, w, h), P = (ll) => { const [x, y] = F.at(ll); return [x - F.x, y - F.y]; }, q = cfg.stops.map((s) => P(s.ll)), home = P(cfg.home), f = Math.max(18, Math.min(24, w * .05)), n = (x) => x.toFixed(1);
  i.style.left = -F.x + 'px'; i.style.top = -F.y + 'px'; i.style.width = i.style.height = F.k + 'px'; i.classList.toggle('side', F.k < w - 1);
  const arc = ([a, b], [c, d], r) => `M${n(a)} ${n(b)}Q${n((a + c) / 2 + (d - b) * r)} ${n((b + d) / 2 - (c - a) * r)} ${n(c)} ${n(d)}`;
  const legs = q.slice(1).map((c, j) => [arc(q[j], c, Math.abs(c[1] - q[j][1]) > Math.abs(c[0] - q[j][0]) ? -.16 : j ? -.12 : .3), 0]);
  v.innerHTML = `<g class="r">${[[arc(home, q[0], w < 600 ? -.16 : -.05), 1], ...legs, [arc(q[q.length - 1], home, .16), 1]].map(([d, dot]) => `<path d="${d}"${dot ? ' class="dot"' : ''}/>`).join('')}</g>` + cfg.stops.map((s, j) => { const [x, y] = q[j], [dx, dy, a] = { left: [-13, 7, 'end'], right: [13, 7, 'start'], below: [0, f + 12, 'middle'], above: [26, -16, 'end'] }[s.at] ?? [0, f + 12, 'middle']; return `<circle cx="${n(x)}" cy="${n(y)}" r="7"/><text x="${n(a === 'end' ? Math.min(x + dx, w - 10) : x + dx)}" y="${n(y + dy)}" text-anchor="${a}" font-size="${f}">${esc(s.n)}</text>`; }).join('');
}



function coverPlay(root, url, keep, wait = 5000) {
  const m = root.querySelector('.cm'), o = m?.querySelector('.ov'), v = o?.querySelector('video'); if (!v) return () => {};
  let done = 0, src = '', late = 0; const stop = new AbortController(), on = { signal: stop.signal }, cut = () => end(true);
  const clean = () => { v.removeAttribute('src'); if (src) URL.revokeObjectURL(src); src = ''; o.remove(); };
  const end = (now) => {
    if (done) { if (now) clean(); return; } done = 1; clearTimeout(late); stop.abort(); v.pause();
    if (o.contains(document.activeElement)) root.focus({ preventScroll: true }); // 건너뛰기에 있던 초점만 옮긴다
    m.classList.toggle('cut', !!now); m.classList.remove('play'); o.inert = true; if (now) clean(); else setTimeout(clean, 1300);
  };
  m.classList.remove('cut'); m.classList.add('play'); late = setTimeout(cut, wait); v.muted = true;
  v.addEventListener('ended', () => end(), on); v.addEventListener('error', cut, on);
  v.addEventListener('playing', () => { clearTimeout(late); o.classList.add('on'); late = setTimeout(cut, (v.duration || 10) * 1000 + 4000); }, { ...on, once: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cut(); }, on); matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', cut, on);

  fetch(url).then((r) => { if (!r.ok) throw Error('영상'); return r.blob(); }).then((b) => { keep?.(b); if (done) return; src = URL.createObjectURL(b); v.src = src; return v.play(); }).catch(cut); return end;
}

return{coverCheck,coverHtml,coverDraw,coverPlay,filmHtml}})();
// 여행 정보 잠그기. 비밀문장 → PBKDF2(SHA-256, 60만 번) → AES-256-GCM. 비밀문장과 풀린 내용은 저장하지 않는다.
const Vault = (() => {
  const un = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const db = () => new Promise((ok, no) => { const r = indexedDB.open('oca-key', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const kv = async (mode, f) => { const d = await db(); return new Promise((ok, no) => { const q = f(d.transaction('k', mode).objectStore('k')); q.onsuccess = () => { ok(q.result); d.close(); }; q.onerror = () => no(q.error); }); };
  const file = async () => { const r = await fetch('trip.enc.json'); if (!r.ok) throw Error('file'); return r.json(); };
  const read = async (key, f) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(f.iv) }, key, un(f.data))));
  return {
    async open(pass, keep) {
      const f = await file(); if (f.v !== 1 || f.iter !== 600000) throw Error('file'); const raw = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass.normalize('NFC').trim()), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: un(f.salt), iterations: f.iter }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      const t = await read(key, f); if (keep) await kv('readwrite', (s) => s.put(key, 'key')).catch(() => {}); return t;
    },
    async remembered() { const key = await kv('readonly', (s) => s.get('key')); return key ? read(key, await file()) : null; },
    forget: () => kv('readwrite', (s) => s.delete('key')).then(() => true, () => false),
  };
})();

// ONE CLICK ASIA 핵심 계산. 화면도 개인 정보도 없다. 브라우저와 node에서 똑같이 쓴다.
const Core = (() => {
  const MIN = 60000, DAY = 1440 * MIN;
  const at = (date, min, tz) => Date.parse(date + 'T00:00:00Z') + (min - tz) * MIN; // 현지 날짜와 분 → 실제 순간
  const local = (ms, tz) => { const d = new Date(ms + tz * MIN); return { date: d.toISOString().slice(0, 10), min: d.getUTCHours() * 60 + d.getUTCMinutes() }; };
  const hm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const WD = '일월화수목금토';
  const kdate = (date, wd = true) => { const [, m, d] = date.split('-').map(Number); return `${m}월 ${d}일` + (wd ? ` ${WD[new Date(date + 'T00:00:00Z').getUTCDay()]}요일` : ''); };
  const daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / DAY);
  // 오늘은 며칠째인가: 그날은 "그날 아침에 있는 곳"의 자정에 시작한다. 시간대를 넘어도 빈 날이나 겹치는 날이 없다.
  function phase(trip, now) {
    const D = trip.days, last = D[D.length - 1];
    if (now < at(D[0].date, 0, D[0].tz0)) return { phase: 'pre', left: daysBetween(local(now, 540).date, D[0].date), tz: 540, date: local(now, 540).date };
    if (now >= at(last.date, 1440, last.tz)) return { phase: 'post', tz: 540, date: local(now, 540).date };
    let day = D[0];
    for (const d of D) if (now >= at(d.date, 0, d.tz0)) day = d;
    let tz = day.tz0; // 비행기 도착 시각이 지나면 도착한 나라의 시간대로 바뀐다
    const fly = day.items.find((i) => i.kind === 'fly');
    if (day.tz !== day.tz0) { const after = day.items.find((i) => i.tz === day.tz && i.min != null); if (!fly || (after && now >= at(day.date, after.min, day.tz) - 60 * MIN)) tz = day.tz; }
    return { phase: 'trip', day, tz, date: day.date };
  }
  const moves = (trip) => trip.days.flatMap((d) => d.items.filter((i) => i.kind !== 'step' && i.min != null).map((i) => ({ day: d, item: i, ms: at(d.date, i.min, i.tz) })));
  const nextMove = (trip, now) => moves(trip).sort((a, b) => a.ms - b.ms).find((m) => m.ms > now - 15 * MIN) || null;
  // 부른 값이 보통 요금인지: ok 보통, ask 더 물어보기, high 많이 비쌈, low 너무 쌈
  const fareLevel = (f, amt) => { if (f.k === 'fixed') return amt <= f.amt ? 'ok' : f.alt2 && f.alt2.cur === f.cur && amt <= f.alt2.max ? 'ask' : 'high'; return amt < f.lo * 0.6 ? 'low' : amt <= f.hi ? 'ok' : amt <= f.max ? 'ask' : 'high'; };
  const kmFare = ([, cur, base, free, lo, hi], km) => { const x = Math.max(0, km - free), r = (n) => Math.round(base + x * n); return { k: 'live', cur, lo: r(lo), hi: Math.round(r(hi) * (lo === hi ? 1.3 : 1)), max: Math.round(r(hi) * (lo === hi ? 1.69 : 1.3)) }; };
  const deadlineMs = (d) => at(d.d, d.h ? +d.h.slice(0, 2) * 60 + +d.h.slice(3) : 1440, d.tz);
  const dueSoon = (trip, now, days) => trip.deadlines.map((d) => ({ ...d, ms: deadlineMs(d) })).filter((d) => d.ms > now && daysBetween(local(now, d.tz).date, d.d) <= days);

  // 거리: 두 좌표 사이의 직선. 걷는 시간은 길이 굽는 것을 생각해 1.3배, 시속 4.2km로 어림한다.
  const km = (a, b) => { const q = Math.PI / 180, h = Math.sin((b[0] - a[0]) * q / 2) ** 2 + Math.cos(a[0] * q) * Math.cos(b[0] * q) * Math.sin((b[1] - a[1]) * q / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  const walkMin = (k) => Math.max(1, Math.round(k * 1.3 / 4.2 * 60));
  const kmText = (k) => k < 1 ? `${Math.max(50, Math.round(k * 20) * 50)}m` : `${k.toFixed(1)}km`;

  // 링크
  const enc = encodeURIComponent, digits = (t) => String(t || '').replace(/\D/g, '');
  const pq = (p) => p.gps || [p.en || p.n, p.addr].filter(Boolean).join(', ').slice(0, 220);
  const mapSearch = (q) => 'https://www.google.com/maps/search/?api=1&query=' + enc(q);
  const mapDir = (to, from, mode) => 'https://www.google.com/maps/dir/?api=1' + (from ? '&origin=' + enc(from) : '') + '&destination=' + enc(to) + (mode ? '&travelmode=' + mode : '');
  const mapNear = (word, ll) => `https://www.google.com/maps/search/${enc(word)}/@${ll[0]},${ll[1]},15z`;
  const wa = (tel, msg) => 'https://wa.me/' + digits(tel) + (msg ? '?text=' + enc(msg) : '');
  const tel = (t) => 'tel:' + (String(t).trim().startsWith('+') ? '+' : '') + digits(t);
  const weather = (city) => 'https://www.google.com/search?q=' + enc('weather ' + city);

  // 돈. 사람은 J와 Y, 공동 현금은 P. 공동 비용은 절반씩.
  const krw = (amt, rate) => Math.round(amt * rate);
  const parseAmt = (t) => { const s = String(t).replace(/[,\s]/g, ''); return /^\d+(\.\d+)?$/.test(s) && +s > 0 && +s < 1e10 ? +s : null; };
  function money(list) {
    const r = { shared: 0, J: 0, Y: 0, total: 0, owe: 0, cash: 0, card: 0 };
    for (const e of list) {
      const k = e.krw; r.total += k; r[e.kind] += k; r[e.how === 'card' ? 'card' : 'cash'] += k;
      if (e.settled) continue; // owe > 0: Y가 J에게, owe < 0: J가 Y에게
      if (e.kind === 'shared') r.owe += e.payer === 'J' ? k / 2 : e.payer === 'Y' ? -k / 2 : 0;
      else if (e.payer === 'P') r.owe += e.kind === 'Y' ? k / 2 : -k / 2;
      else if (e.payer !== e.kind) r.owe += e.payer === 'J' ? k : -k;
    }
    r.owe = Math.round(r.owe); return r;
  }
  const cell = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s) && typeof v !== 'number') s = "'" + s; return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const PN = { J: 'A', Y: 'B', P: '공동 현금' }, KN = { shared: '공동', J: 'A 개인', Y: 'B 개인' }; // 이름은 여행 정보를 연 뒤에 넣는다
  const names = (list) => { for (const [k, n] of list) { PN[k] = n; KN[k] = n + ' 개인'; } };
  const csv = (list) => '\ufeff' + [['날짜', '국가', '도시', '항목', '결제자', '현지통화', '현지금액', '환율', '원화', '공동/개인', '현금/카드', '정산', '메모'], ...list.map((e) => [e.date, e.country, e.city, e.cat, PN[e.payer], e.cur, e.amt, e.rate, e.krw, KN[e.kind], e.how === 'card' ? '카드' : '현금', e.settled ? '완료 ' + e.settled : '전', e.note])].map((r) => r.map(cell).join(',')).join('\r\n');
  const okT = (v) => Number.isInteger(v) && v > 0 && v < 4102444800000; // 2100년 전의 시각만
  const okDay = (d) => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d + 'T00:00:00Z')) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d; // 달력에 있는 날만
  const okExp = (e) => e && typeof e.id === 'string' && okDay(e.date) && ['J', 'Y', 'P'].includes(e.payer) && ['shared', 'J', 'Y'].includes(e.kind) && [e.amt, e.rate, e.krw].every((n) => typeof n === 'number' && isFinite(n) && n >= 0 && n < 1e12) && e.krw === krw(e.amt, e.rate) && ['cat', 'cur', 'city', 'country'].every((k) => typeof e[k] === 'string' && e[k].length < 60) && ['cash', 'card'].includes(e.how) && (e.note === undefined || (typeof e.note === 'string' && e.note.length < 2000)) && (e.settled === undefined || okDay(e.settled)) && okT(e.t);
  // 휴대폰이나 백업에서 읽은 기록 다듬기: 모양이 틀린 것은 빼고, 몇 개를 뺐는지 알려 준다
  const obj = (o, ok) => Object.fromEntries(Object.entries(o && typeof o === 'object' && !Array.isArray(o) ? o : {}).filter(([, v]) => ok(v)));
  const str = (v) => typeof v === 'string' && v.length < 20000, num = (v) => typeof v === 'number' && isFinite(v) && v > 0 && v < 1e7;
  // 읽지 못한 지출을 사람이 다시 적을 수 있게 한 줄로 보여 준다
  const brief = (e, i) => `${i + 1}번째: ` + (e && typeof e === 'object' ? [['날짜', e.date], ['항목', e.cat], ['금액', e.amt], ['돈', e.cur], ['원화', e.krw], ['메모', e.note]].map(([k, v]) => `${k} ${v === undefined || v === null || v === '' || typeof v === 'object' ? '없음' : String(v).slice(0, 60)}`).join(', ') : '내용을 알아볼 수 없음');
  const size = (o) => o && typeof o === 'object' ? Object.keys(o).length : o ? 1 : 0;
  function clean(s) { const l = Array.isArray(s?.exp) ? s.exp : [], exp = l.filter(okExp); return { state: { exp, memo: obj(s?.memo, str), done: obj(s?.done, (v) => v === 1), rate: obj(s?.rate, num), esim: obj(s?.esim, str), del: obj(s?.del, okT), book: obj(s?.book, (v) => typeof v === 'string' && v.trim() && v.length <= 40), ins: str(s?.ins) ? s.ins : '', stayPick: str(s?.stayPick) ? s.stayPick : '' }, bad: l.length - exp.length, lost: l.flatMap((e, i) => okExp(e) ? [] : [brief(e, i)]) }; }
  // 백업 불러오기: 같은 기록은 더 나중에 고친 쪽을 남긴다. 한쪽에만 있는 기록은 모두 살린다.
  function merge(mine, other) {
    if (!other || other.app !== 'ONE CLICK ASIA' || !Array.isArray(other.exp)) return null;
    const c = clean(other), lost = [...c.lost]; for (const [k, n] of [['memo', '메모'], ['done', '할 일 표시'], ['del', '지운 표시']]) { const d = size(other[k]) - size(c.state[k]); if (d > 0) lost.push(`${n} ${d}개`); } // 정상 기록은 살리고 빠진 것은 모두 알린다
    other = c.state; const del = { ...mine.del }; for (const [k, v] of Object.entries(other.del)) del[k] = Math.max(del[k] || 0, v); // 지운 표시도 합친다
    const by = new Map(mine.exp.map((e) => [e.id, e])); let add = 0, upd = 0, gone = 0;
    const dead = (e) => del[e.id] >= (e.t || 0); for (const e of [...by.values()]) if (dead(e)) { by.delete(e.id); gone++; }
    for (const e of other.exp) { if (dead(e)) continue; const m = by.get(e.id); if (!m) { by.set(e.id, e); add++; } else if ((e.t || 0) > (m.t || 0)) { by.set(e.id, e); upd++; } }
    const memo = { ...mine.memo };
    for (const [k, v] of Object.entries(other.memo || {})) if (typeof v === 'string' && v && v !== memo[k]) memo[k] = memo[k] && !memo[k].includes(v) ? memo[k] + '\n---\n' + v : v;
    return { state: { ...mine, exp: [...by.values()].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.t || 0) - (b.t || 0)), memo, done: { ...other.done, ...mine.done }, del }, add, upd, gone, lost };
  }
  return { at, local, hm, kdate, daysBetween, phase, moves, nextMove, dueSoon, fareLevel, kmFare, deadlineMs, km, walkMin, kmText, pq, mapSearch, mapDir, mapNear, wa, tel, weather, krw, parseAmt, money, csv, merge, clean, okExp, names, PN, KN };
})();
if (typeof module !== 'undefined') module.exports = Core;

// ONE CLICK ASIA 화면. 여행 정보는 trip(비공개)과 guide(공개)에서만 읽는다.
(() => {
  'use strict';
  let T = null, G = null;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ic = (k) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ''}</svg>`;

  // ── 휴대폰 안의 기록 ──
  const KEY = 'oca.state.v1', blank = () => ({ exp: [], memo: {}, done: {}, rate: {}, esim: {}, del: {}, book: {}, ins: '', stayPick: '' });
  let S = blank(), canSave = true, kept = null, broken = '', stuck = false, missed = [];
  const MISS = 'oca.missed', miss = (l) => { missed = l; try { l.length ? localStorage.setItem(MISS, JSON.stringify(l)) : localStorage.removeItem(MISS); return true; } catch { return false; } };
  function load() { // 읽을 수 없는 기록은 지우지 않고 따로 보관한다
    try { localStorage.setItem('oca.t', '1'); kept = localStorage.getItem(KEY); } catch { canSave = false; return; }
    try { const l = JSON.parse(localStorage.getItem(MISS) || '[]'); missed = Array.isArray(l) ? l.filter((x) => typeof x === 'string') : []; } catch { missed = []; }
    if (!kept) { S = blank(); return; }
    let c = null; try { c = Core.clean(JSON.parse(kept)); } catch { /* 아래에서 보관한다 */ }
    if (!c || c.bad) { broken = '읽지 못한 기록이 있어 따로 보관했어요. CLO에게 알려 주세요.'; try { localStorage.setItem('oca.broken.' + Date.now(), kept); } catch { stuck = true; canSave = false; broken = '읽지 못한 기록이 있어요. 지키려고 새 저장을 멈췄어요. CLO에게 알려 주세요.'; } }
    if (c?.bad && !miss([...new Set([...missed, ...c.lost])])) { stuck = true; canSave = false; broken = '읽지 못한 기록이 있어요. 지키려고 새 저장을 멈췄어요. CLO에게 알려 주세요.'; } // 안내를 남길 수 없으면 원본도 덮어쓰지 않는다
    S = c ? { ...blank(), ...c.state } : blank(); if (broken && canSave) save();
  }
  function save() { // 저장에 실패하면 화면도 마지막으로 저장된 상태로 되돌린다
    const t = JSON.stringify(S); try { if (stuck) throw Error('stuck'); localStorage.setItem(KEY, t); if (localStorage.getItem(KEY) !== t) throw Error('check'); kept = t; canSave = true; return true; } catch { canSave = false; let k = null; try { k = JSON.parse(kept); } catch { /* 읽을 수 없으면 빈 화면으로 둔다 */ } S = { ...blank(), ...Core.clean(k).state }; toast('저장하지 못했어요. 적은 내용을 따로 적어 두고 다시 눌러 주세요.'); return false; } }
  addEventListener('storage', (e) => { if (e.key === KEY) { load(); if (T && !document.activeElement?.closest('form,textarea')) draw(1); } }); // 창을 두 개 열어도 서로 덮어쓰지 않게
  let tt; function toast(m) { const e = $('toast'); e.textContent = m; e.className = 'on'; clearTimeout(tt); tt = setTimeout(() => { e.className = ''; }, 3200); }

  // ── 시각. 시험용으로 다른 날짜를 골라 볼 수 있다 ──
  let shift = 0; try { shift = +sessionStorage.getItem('oca.shift') || 0; } catch { /* 없어도 된다 */ }
  const now = () => Date.now() + shift;
  const ph = () => Core.phase(T, now());

  // ── 작은 조각 ──
  const ST = { ok: ['확정', 'ok'], book: ['PENDING · 예약 전', 'wait'], reply: ['PENDING · 답 기다림', 'wait'], seat: ['예약·결제 완료 · 좌석 확인 전', 'wait'], spot: ['현장에서', ''], pick: ['둘 중 하나', 'wait'], drop: ['취소 대상', 'bad'], todo: ['할 일', 'wait'], none: ['예비', ''], free: ['자유', ''], plan: ['신청 예정', 'wait'], entryday: ['승인 전 · 공항에서 심사', 'wait'], check: ['확인 필요', 'bad'] };
  const tag = (k) => { const [t, c] = ST[k] || ['확인 필요', 'bad']; return `<span class="tag ${c}">${t}</span>`; };
  const stag = (s) => s.st === 'ok' ? '<span class="tag ok">예약 확정</span>' : tag(s.st); // 예약과 결제는 다르다. 결제는 따로 적는다
  const PS = { V: ['공식 확인', 'ok'], S: ['자료로 확인', ''], M: ['지도 자료만', 'wait'] };
  const link = (url, t, c = '') => `<a class="b ${c}" href="${esc(url)}" ${/^(tel|mailto):/.test(url) ? '' : 'target="_blank" rel="noopener noreferrer"'}>${t}</a>`;
  const go = (h, t, c = '') => `<a class="b ${c}" href="#${h}">${t}</a>`;
  const btns = (...a) => `<div class="btns">${a.flat(2).filter(Boolean).join('')}</div>`;
  const dl = (rows) => `<dl>${rows.filter((r) => r[1]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${/^확인 필요$/.test(v) ? '<span class="tag wait">확인 필요</span>' : esc(v)}</dd>`).join('')}</dl>`;
  const SHARE = { url: 'https://asia.blueoceank.com', title: 'ONE CLICK ASIA 공유', text: 'ONE CLICK ASIA', note: '주소만 보내요. 여행 정보는 비밀문장이 있어야 열려요.' };
  const top2 = `<button class="shr" data-act="share" aria-label="공유하기">${Share.shareIcon}</button><a class="sos" href="#sos">SOS</a>`;
  const fin = (t, by) => `<li class="fin"><span aria-hidden="true">✅</span><span><span class="vh">완료: </span>${by ? `<b class="by">${esc(by)}</b> ` : ''}${esc(t)}</span></li>`; // 끝난 일. 자료에서 정하고 휴대폰에서 끄지 않는다
  const visa = () => `<section class="card" id="visa"><h3>비자와 입국 허가</h3><p class="sub">신청, 승인, 출력은 서로 달라요. 따로 확인해요.</p>${T.visa.map((v) => `<div class="vs"><h3>${flag(v.c)} ${esc(v.n)}</h3><dl><dt>신청</dt><dd>✅ ${esc(v.apply)}</dd><dt>승인</dt><dd><span class="tag ${v.st === 'ok' ? 'ok' : 'wait'}">${esc(v.ok)}</span></dd></dl>${v.note ? `<p class="sub">${esc(v.note)}</p>` : ''}<ul class="chk">${v.todo.map(([id, x]) => check(id, x)).join('')}</ul></div>`).join('')}</section>`;
  const check = (id, t, by) => `<li><label><input type="checkbox" data-done="${esc(id)}" ${S.done[id] ? 'checked' : ''}><span>${by ? `<b class="by">${esc(by)}</b> ` : ''}${esc(t)}</span></label></li>`;
  const net = '<p class="sub">인터넷이 필요해요: 지도, WhatsApp, 날씨, 예약 사이트</p>';
  const tip = (k) => [G.cities[k].tip, T.cityTips[k]].filter(Boolean).join('. ');
  const city = (k) => G.cities[k], flag = (c) => esc(G.countries[c][1]), cname = (c) => G.countries[c][0];
  const pic = (k) => window.PICS_DATA?.[k] || `img/${k}.jpg`;
  const pk = () => T.stays[S.stayPick]?.st === 'pick' ? S.stayPick : ''; // 정하기가 끝난 뒤에는 예전에 고른 기록을 쓰지 않는다. 기록은 지우지 않는다
  const near = (d) => { // 그날 묵는 숙소. 두 곳이면 고른 곳
    const l = d.stay.length ? d.stay : [T.days[d.n - 2]?.stay?.[0]].filter(Boolean);
    return l.length > 1 && pk() && l.includes(pk()) ? [pk()] : l;
  };
  const swap = (t) => (T.swap[pk()] || []).reduce((s, [a, b]) => s.replaceAll(a, b), String(t));
  const wayOf = (i) => i.alt?.[pk()] || i.way;
  const cityOfStay = (k) => T.days.find((d) => d.stay.includes(k))?.city;

  // 되는 것을 확인한 번호만 초록 단추. 확인 전인 번호는 흰 단추에 그렇게 적는다
  const waBtn = (p, msg) => p.wa ? link(Core.wa(p.tel, msg), 'WhatsApp', 'g') : p.wm ? link(Core.wa(p.tel, msg), 'WhatsApp (확인 전)') : '';
  function talk(k, msg) { // 전화와 WhatsApp. 답을 기다리는 곳에는 새 문장을 넣지 않는다
    const p = T.points[k] || T.stays[k]; if (!p?.tel) return p?.mail ? btns(link('mailto:' + p.mail + (msg ? '?subject=' + encodeURIComponent('Booking question') + '&body=' + encodeURIComponent(msg) : ''), '메일 쓰기')) + '<p class="sub">전화번호를 찾지 못했어요. 메일이나 예약 사이트 메시지로 물어보세요. 내용은 읽어 보고 직접 보내요.</p>' : '';
    const hold = T.hold[k];
    return (hold ? `<p class="card warn" style="margin-top:12px">${esc(hold)}</p>` : '') + btns(waBtn(p, hold ? '' : msg), link(Core.tel(p.tel), '전화')) + (!p.wa && p.wm ? '<p class="sub">이 번호로 WhatsApp이 되는지는 확인 전이에요. 안 되면 전화나 예약 사이트 메시지를 쓰세요.</p>' : '') + (msg && !hold && (p.wa || p.wm) ? '<p class="sub">누르면 영어 문장이 미리 적혀 있어요. 읽어 보고 직접 보내요.</p>' : '');
  }
  // ── 요금: 보통 값과 부른 값을 견준다 ──
  const SG = { INR: '₹', USD: 'US$', EUR: '€', LKR: 'LKR ', MYR: 'RM ', NPR: 'NPR ', KRW: '' };
  const cash = (n, c) => c === 'KRW' ? won(n) : SG[c] + Number(n).toLocaleString('ko-KR'), inWon = (n, c) => c === 'KRW' ? '' : `약 ${won(Math.round(n * rateOf(c) / 100) * 100)}`;
  const WD2 = { VERIFIED: ['확인됨', 'ok'], CONFIRMED: ['확정', 'ok'], ESTIMATED: ['예상', ''], PENDING: ['PENDING · 미확인', 'wait'], QUOTE: ['PENDING · 견적', 'wait'] };
  const fst = (f) => WD2[f.k === 'fixed' && f.st === 'PENDING' ? 'QUOTE' : f.st] || WD2.PENDING;
  const LV = { ok: ['초록 · 보통 값이에요', 'go'], ask: ['노랑 · 보통 값보다 높아요. 통행료, 짐값, 차 등급, 시간대 할증 때문인지 확인하세요', 'warn'], high: ['빨강 · 보통 값보다 많이 높아요. 바가지라는 뜻은 아니에요. 할증과 차 등급을 보고, 타기 전에 다른 앱이나 차와 비교하세요', 'bad'], low: ['노랑 · 너무 싸요. 가게에 들르는 조건인지 물어보세요', 'warn'] };
  const range = (f) => f.k === 'fixed' ? (f.amt ? `${cash(f.amt, f.cur)} (${inWon(f.amt, f.cur)})` : '무료') : `${cash(f.lo, f.cur)} ~ ${cash(f.hi, f.cur)}${f.cur === 'KRW' ? '' : ` (약 ${won(Math.round(f.lo * rateOf(f.cur) / 100) * 100)} ~ ${won(Math.round(f.hi * rateOf(f.cur) / 100) * 100)})`}`;
  const asker = (attr, cur, who = '기사가') => `<label class="f" style="margin-top:12px">${esc(who)} 부른 값 (차 한 대, ${esc(cur)})<input inputmode="decimal" autocomplete="off" placeholder="0" data-ask="${esc(attr)}"></label><p class="lv" role="status" aria-live="polite"></p>`;
  function callCard(i, to) { // 나라별 호출 앱. 앱을 여는 단추만 있고 저절로 부르지 않는다
    const z = T.fares.call?.legs[i.id]; if (!z) return ''; const A = z[1].map((k) => T.fares.call.apps[k]), own = !A.some(([n]) => z[0].includes(n));
    return `<div class="fare"><p style="margin:0"><b>추천: ${esc(z[0])}</b></p>${own ? '<p class="sub">아래 앱은 그 차가 안 될 때 쓰는 예비예요.</p>' : ''}${btns(...A.map(([n, u]) => link(u, n + ' 열기', own ? '' : 'p')))}<p class="sub">${esc(z[2])}<br>${A.map(([n, , t]) => `${esc(n)}: ${esc(t)}`).join('<br>')}</p>${to ? `<p class="sub">앱에 넣을 도착지: <b lang="en">${esc(Core.pq(to))}</b></p>` : ''}</div>`;
  }
  function fareCard(id) {
    const f = T.fares.legs[id]; if (!f || f.k === 'paid') return ''; if (f.k === 'none') return `<p class="sub">${f.st ? `<span class="tag ${fst(f)[1]}">${fst(f)[0]}</span> ` : ''}${esc(f.note)}</p>`;
    const two = f.alt2;
    return `<div class="fare"><p style="margin:0"><b>${f.k === 'fixed' ? '미리 정한 값' : '보통 값'} · 차 한 대, 두 사람 합계</b> <span class="tag ${fst(f)[1]}">${fst(f)[0]}</span></p><div class="sum">${esc(range(f))}</div>${two ? `<p>다른 방법: ${esc(two.veh)} ${esc(range({ ...two, k: 'live' }))}</p>` : ''}<p>${esc(f.note)}</p>${f.amt === 0 ? '' : asker(id, two ? two.cur : f.cur, two ? two.veh + '가' : undefined)}${dl([['통행료', f.toll], ['짐값', f.bag]])}<details><summary>더 받는지 확인하는 기준과 자료</summary>${dl([['차', f.veh], ['밤 요금', f.night], ['노랑', f.k === 'live' || two ? cash((two || f).hi, (two || f).cur) + '을 넘을 때' : ''], ['빨강', f.k === 'live' || two ? cash((two || f).max, (two || f).cur) + '을 넘을 때' + ((two || f).rule ? ' (보통 값의 1.3배, 앱이 정한 기준)' : '') : ''], ['조사한 날', T.fares.asof]])}<p class="sub" style="margin-top:8px">자료: ${f.src.map(([n, u]) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>` : esc(n)).join(', ')}<br>${esc(T.fares.verify)}. 앱에서 부를 때 나오는 값은 시간마다 달라요.</p></details></div>`;
  }
  function askNow(e) { // 부른 값을 적으면 바로 색으로 알려 준다
    const o = e.closest('label').nextElementSibling, [id, n] = e.dataset.ask.split(':'), a = Core.parseAmt(e.value); let f;
    if (id === 'km') { const c = e.form.elements, k = Core.parseAmt(c.km.value), r = T.fares.km[c.city.value]?.[+c.how.value]; if (r && k) f = Core.kmFare(r, k); c.base.textContent = f ? `보통 ${cash(f.lo, f.cur)} ~ ${cash(f.hi, f.cur)} (약 ${won(f.lo * rateOf(f.cur))} ~ ${won(f.hi * rateOf(f.cur))})` : '거리를 적어 주세요'; } else { f = T.fares.legs[id]; if (f.alt2) f = { ...f.alt2, k: 'live' }; }
    if (!f || !a) { o.className = 'lv'; o.textContent = ''; return; }
    const l = Core.fareLevel(f, a); o.className = 'lv card ' + LV[l][1]; o.textContent = LV[l][0] + (f.cur === 'KRW' ? '' : `. 부른 값은 ${inWon(a, f.cur)}`);
  }
  const booked = (k, open) => `<details class="bk" ${open ? 'open' : ''}><summary>예약번호 ${S.book[k] ? `<b>${esc(S.book[k])}</b>` : '적어 두기'}</summary><label class="f">이 휴대폰에만 저장돼요<input data-book="${esc(k)}" maxlength="40" autocomplete="off" value="${esc(S.book[k])}"></label>${T.proof[k] ? `<p class="sub">증빙: ${esc(T.proof[k])}</p>` : ''}</details>`;
  function legCard(d, i, inDay) { // 날짜 화면에서는 위의 '꼭 할 일'과 같은 줄을 되풀이하지 않는다
    const w = wayOf(i), to = w && T.points[w[w.length - 1]], from = w && T.points[w[0]], fly = i.kind === 'fly', train = /기차/.test(i.title);
    const f = i.facts.map(([k, v]) => [k, swap(v)]);
    return `<section class="card" id="${i.id}"><p class="sub">DAY ${d.n} · ${Core.kdate(d.date)}</p><h3>${esc(swap(i.when))}</h3><h3>${esc(swap(i.title))} ${tag(i.st)}</h3>
      <p>${esc(swap(i.now))}</p>${T.photos?.[i.tag] ? `<img class="ph" src="${T.photos[i.tag]}" alt="호텔이 보내 준 공항 만나는 곳 사진" loading="lazy"><p class="sub">호텔이 보내 준 만나는 곳 사진</p>` : ''}
      ${dl([...f.filter(([k]) => k !== '비용' || !['live', 'fixed'].includes(T.fares.legs[i.id]?.k)), ['짐', i.bag], ['걷기', i.walk]])}${callCard(i, to)}${fareCard(i.id)}${fly || train ? booked(i.id) : ''}
      ${i.miss?.length ? `<p style="margin-top:10px"><span class="tag wait">확인 필요</span> ${esc(i.miss.join(', '))}</p>` : ''}
      ${i.trouble ? `<div class="card warn" style="margin:12px 0 0"><b>${T.fares.call?.legs[i.id] ? '차가 안 잡히거나 문제가 생기면' : '문제가 생기면'}</b><br>${esc(swap(i.trouble))}</div>` : ''}
      ${i.list ? `<ul class="chk">${i.list.map((x, n) => inDay && d.todo.includes(x) ? '' : check(i.id + n, x)).join('')}</ul>` : ''}
      ${to && !fly ? btns(link(Core.mapDir(Core.pq(to)), '여기서 길찾기', 'p'), link(Core.mapDir(Core.pq(to), Core.pq(from), train ? 'transit' : 'driving'), '전체 구간 지도')) : fly && to ? btns(link(Core.mapDir(Core.pq(from)), '출발 공항 길찾기', 'p')) : ''}
      ${i.mail ? `<h3>메일 증빙</h3><ul class="mail">${i.mail.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}${i.call ? talk(i.alt?.[pk()] && T.stays[i.call]?.st === 'pick' ? pk() : i.call, i.msg) : ''}</section>`;
  }
  function stayMini(k) {
    const s = T.stays[k];
    return `<section class="card"><h3>${ic('bed').replace('class="i"', 'class="i" style="width:26px;vertical-align:-6px"')} ${esc(s.n)} ${stag(s)}</h3><p class="sub">${esc(s.addr)}</p>${dl([['체크인', s.ci], ['체크아웃', s.co], ['결제', s.pay]])}${booked(k)}${btns(link(Core.mapDir(Core.pq(s)), '숙소로 길찾기', 'p'), waBtn(s, ''), s.tel ? link(Core.tel(s.tel), '전화') : '', go('stay/' + k, '자세히'))}</section>`;
  }
  const base = (c) => { // 거리를 재는 기준 숙소
    const p = ph(), d = p.phase === 'trip' && p.day.city === c ? p.day : T.days.find((x) => x.city === c && x.stay.length);
    const k = d && near(d)[0]; return k && cityOfStay(k) ? k : null;
  };
  const stayFor = (p, d) => { // d는 추천된 날. 없으면 여행 중에는 오늘, 아니면 처음 추천된 날
    const q = ph(); d ||= q.phase === 'trip' && q.day.city === p.city ? q.day : T.days.find((x) => x.picks.includes(p.id));
    const prev = d && T.days[d.n - 2], k = [d, prev].map((x) => x?.stay.length ? near(x)[0] : null).find((x) => x && cityOfStay(x) === p.city); return k || base(p.city);
  };
  function dist(p, day) {
    const k = stayFor(p, day); if (!p.ll || !k) return '확인 필요';
    const s = T.stays[k], d = Core.km(s.ll, p.ll), m = Core.walkMin(d);
    return `${s.n}에서 직선 약 ${Core.kmText(d)}. ${m <= 45 ? `걸어서 약 ${m}분 (어림)` : '차로 가는 거리. 시간은 지도에서 확인'}${s.approx ? '. 숙소 위치가 정확하지 않아 차이가 날 수 있어요' : ''}`;
  }
  const placeRow = (p, day) => { const k = stayFor(p, day), d = p.ll && k ? Core.km(T.stays[k].ll, p.ll) : null, m = d != null ? Core.walkMin(d) : 0; return `<div class="card spot"><span class="side"><span class="tag ${PS[p.st][1]}">${PS[p.st][0]}</span>${link(Core.mapSearch(p.q || p.en), '지도')}</span><a class="x" href="#place/${p.id}${day ? '/' + day.n : ''}"><h3>${esc(p.ko)}<small lang="en">${esc(p.en)}</small></h3><span>${esc(p.why)}</span><br><span class="sub">이동: ${d != null ? `${esc(T.stays[k].n)}에서 직선 약 ${Core.kmText(d)}, ${m <= 45 ? `걸어서 약 ${m}분` : '차로'} (추정)` : '거리 미확인'}<br>머무는 시간: ${esc(p.stay)}</span></a></div>`; };
  const dueCard = (days, title) => { const l = Core.dueSoon(T, now(), days).filter((d) => !d.fin && !S.done[d.id]); return l.length ? `<section class="card warn"><h3>${title}</h3><ul class="chk">${l.map((d) => check(d.id, d.x, d.t)).join('')}</ul></section>` : ''; };
  const MENU = [['today', 'home', 'TODAY', '오늘의 여행'], ['days', 'calendar', '30 DAYS', '30일 일정'], ['transport', 'train', 'TRANSPORT', '교통'], ['stay', 'bed', 'STAY', '숙소'], ['explore', 'compass', 'EXPLORE', '볼 곳, 먹을 곳'], ['map', 'map', 'MAP', '지도'], ['entry', 'passport', 'ENTRY', '입국과 비자'], ['net', 'wifi', 'INTERNET', 'eSIM'], ['money', 'wallet', 'MONEY', '가계부'], ['sos', 'shield', 'SOS', '긴급 도움']];
  const menu = () => `<nav class="menu" aria-label="전체 메뉴">${MENU.map(([h, i, a, b]) => `<a href="#${h}">${ic(i)}<span>${a}<small>${b}</small></span></a>`).join('')}</nav>`;

  // ── 01 TODAY ──
  function today() {
    const p = ph(); if (p.phase === 'pre') return pre(p); if (p.phase === 'post') return post();
    const d = p.day, c = city(d.city), L = Core.local(now(), p.tz), K = Core.local(now(), 540), N = Core.nextMove(T, now()), sameDay = N && N.day.n === d.n, cc = p.tz === d.tz0 && d.tz !== d.tz0 ? T.days[d.n - 2]?.city : d.city, here = cc ? city(cc) : c;
    const w = N && wayOf(N.item), to = w && T.points[w[w.length - 1]], ck = N && (N.item.alt?.[pk()] && T.stays[N.item.call]?.st === 'pick' ? pk() : N.item.call), who = ck && (T.points[ck] || T.stays[ck]);
    return `<section class="card hero"><div class="in"><div class="d">DAY ${d.n} · ${Core.kdate(d.date)}</div><div class="big">${flag(c.c)} ${esc(d.title)}</div><p class="plan">${esc(d.plan)}</p>
      <div class="clock"><span>${cc ? esc(here.ko) : '한국'} <b data-tz="${p.tz}">${Core.hm(L.min)}</b></span>${p.tz !== 540 ? `<span>한국 <b data-tz="540">${Core.hm(K.min)}</b></span>` : ''}</div></div></section>
      ${N ? `<section class="card next"><p class="sub">${sameDay ? '오늘 다음 이동' : `오늘 남은 이동은 없어요. 다음 이동은 DAY ${N.day.n}, ${Core.kdate(N.day.date)}`}</p><div class="time">${esc(Core.hm(N.item.min))}</div><h3>${esc([by1(N.item), swap(N.item.title)].filter(Boolean).join(' · '))} ${tag(N.item.st)}</h3><p>${esc(swap(N.item.now))}</p>${btns(go('leg/' + N.item.id, '자세히', 'p'), to && N.item.kind !== 'fly' ? link(Core.mapDir(Core.pq(to)), '길찾기') : '', who?.tel ? [waBtn(who, ''), link(Core.tel(who.tel), '전화')] : [])}${who?.tel ? `<p class="sub">연락처: ${esc(who.n)}</p>` : ''}</section>` : ''}
      ${rides(d, N?.item.id) ? '<h2>오늘의 다른 이동</h2>' + rides(d, N?.item.id) : ''}
      <h2>숙소</h2>${bed(d)}
      ${dueCard(1, '오늘과 내일까지 할 일')}
      ${d.todo.length ? `<section class="card"><h3>오늘 꼭 할 일</h3><ul class="chk">${d.todo.map((x, i) => check(`t${d.n}-${i}`, x)).join('')}</ul></section>` : ''}
      ${d.picks.length ? `<h2>오늘 추천</h2>${d.free ? '' : '<p class="sub">시간이 남을 때만 가요</p>'}<div class="grid">${d.picks.map((x) => placeRow(G.places.find((q) => q.id === x), d)).join('')}</div>` : ''}
      ${btns(link(Core.weather(here.en), '날씨 보기'), go('day/' + d.n, '오늘 일정 전체', 'p'))}<h2>전체 메뉴</h2>${menu()}${foot()}`;
  }
  function pre(p) {
    return `<section class="card hero"><div class="in"><div class="d">출국 준비 · ${Core.kdate(p.date)}</div><div class="big">출발까지 ${p.left}일</div><p class="plan">${esc(T.preText)}</p>${T.gift && p.date <= T.gift.until ? `<p class="gift">${esc(T.gift.text)}</p>` : ''}</div></section>
      ${dueCard(3, '3일 안에 할 일')}
      ${visa()}
      <section class="card"><h3>출발 전에 끝낼 일</h3><ul class="chk">${T.deadlines.filter((d) => d.d <= T.days[0].date && (d.fin || S.done[d.id] || !Core.dueSoon(T, now(), 3).some((x) => x.id === d.id))).map((d) => d.fin ? fin(d.x, d.t) : check(d.id, d.x, d.t)).join('')}</ul></section>
      <section class="card"><h3>가방에 넣을 것</h3><ul class="chk">${T.packing.map((x, i) => check('pk' + i, x)).join('')}</ul></section>
      ${btns(go('day/1', '첫날 일정 보기', 'p'), go('entry', '입국과 비자'), go('net', 'eSIM 준비'))}<h2>전체 메뉴</h2>${menu()}${foot()}`;
  }
  const post = () => `<section class="card hero"><div class="in"><div class="d">${Core.kdate(T.days[0].date)} ~ ${Core.kdate(T.days[T.days.length - 1].date)}</div><div class="big">30일 여행을 마쳤어요</div><p class="plan">일정, 메모, 가계부가 이 휴대폰에 그대로 남아 있어요</p></div></section>${btns(go('days', '30일 다시 보기', 'p'), go('money', '가계부와 정산'))}<h2>전체 메뉴</h2>${menu()}${foot()}`;
  const foot = () => `<p class="sub" style="margin-top:22px">여행 원장 ${esc(T.ledger)} 기준. 관광 정보 ${esc(G.checked)} 확인. 예약이 바뀌면 이 앱은 저절로 바뀌지 않아요.</p>${btns(`<button class="b" data-act="preview">다른 날짜로 미리 보기</button>`)}`;

  const count = () => { // 숙박 예정 숙소와 추가 후보, 박수를 일정에서 센다
    const N = T.days.filter((d) => d.stay.length), all = [...new Set(N.flatMap((d) => near(d)))], main = new Set(N.map((d) => near(d)[0])).size, gone = Object.values(T.stays).filter((s) => s.st === 'drop').map((s) => s.n), extra = all.length - main, c = extra ? T.stays[all.find((k) => T.stays[k].st === 'pick')].city : '';
    return `<b>숙박 예정 ${main}곳${extra ? `, ${esc(c)} 추가 후보 ${extra}곳` : ''}</b> · 숙소 ${N.length}박, 기내 ${T.days.filter((d) => !d.stay.length && d.n < T.days.length).length}박${gone.length ? ` · 취소 대상 ${gone.length}곳 (${esc(gone.join(', '))})` : ''}`;
  };
  // ── 02 30 DAYS ──
  function days() {
    const p = ph(), t = p.phase === 'trip' ? p.day.n : p.phase === 'post' ? 99 : 0; let last = '';
// 한 화면 달력: 어느 나라, 어느 도시에서 자는지 색으로 보여 준다. 첫 칸은 첫날의 요일에 맞춘다
    const wd = (d) => (new Date(d.date + 'T00:00:00Z').getUTCDay() + 6) % 7, md = (d) => { const [, m, x] = d.date.split('-').map(Number); return m + '/' + x; }, open = (d) => d.items.some((i) => ['book', 'reply', 'seat'].includes(i.st));
    const nm = (x) => { x = x.replace(/ 근처$/, ''); const h = Math.ceil(x.length / 2); return x.length > 3 ? esc(x.slice(0, h)) + '<br>' + esc(x.slice(h)) : esc(x); };
    const cs = [...new Set(T.days.map((d) => city(d.city).c))], cell = (d) => { const c = city(d.city), mv = d.items.some((i) => i.kind === 'fly') ? '비행' : d.items.some((i) => i.kind === 'move') ? '이동' : ''; return `<a class="k${cs.indexOf(c.c)} ${d.n === t ? 'now' : d.n < t ? 'past' : ''}" href="#day/${d.n}" aria-label="${Core.kdate(d.date)} ${esc(d.title)}${open(d) ? ' 미확정 있음' : ''}${d.n === t ? ' 오늘' : ''}"><b><small>DAY ${d.n}</small>${md(d)}</b><span>${nm(c.ko)}</span><i${open(d) ? ' class="w"' : ''}>${mv}</i></a>`; };
    const cal = `<div class="cal">${[...'월화수목금토일'].map((x) => `<em>${x}</em>`).join('')}${'<u></u>'.repeat(wd(T.days[0]))}${T.days.map(cell).join('')}</div><div class="key">${cs.map((k, i) => `<span class="k${i}">${esc(cname(k))} ${T.days.filter((d) => city(d.city).c === k).length}일</span>`).join('')}</div>`;
    // 숙소 요약: 날짜와 박수는 일정에서 센다. 따로 적어 두지 않아 달력과 어긋나지 않는다
    const nights = (k) => T.days.filter((d) => d.stay.includes(k)), mdx = (x) => x.slice(5).split('-').map(Number).join('/');
    const stays = Object.entries(T.stays).filter(([k]) => nights(k).length && !(T.stays[k].st === 'pick' && pk() && pk() !== k)).sort((a, b) => nights(a[0])[0].n - nights(b[0])[0].n);
    const sum = `<h2>숙소</h2><p>${count()}</p><div class="sl">${stays.map(([k, s]) => { const N = nights(k), out = T.days[N[N.length - 1].n]; return `<a class="k${cs.indexOf(s.country)}" href="#stay/${k}"><b>${esc(s.city)} · ${mdx(N[0].date)} → ${mdx(out.date)} · ${N.length}박${s.st === 'pick' && !pk() ? ' · 두 곳 중 하나' : ''}</b><strong>${esc(s.n)}</strong><span>체크인 ${esc(s.ci)}</span><span>체크아웃 ${esc(s.co)}</span></a>`; }).join('')}</div>`;
    return `<h1>30일 한눈에</h1>${cal}<p class="sub"><b class="w">●</b> 차나 기차에 아직 확정되지 않은 것이 있는 날. 비행기는 모두 예약했어요<br>날짜를 누르면 그날의 숙소, 교통, 예약이 열려요</p>${t && t < 99 ? btns(go('day/' + t, '오늘로 가기', 'p')) : ''}${sum}<details><summary>하루씩 글로 보기</summary>` + T.days.map((d) => { const c = city(d.city), h = c.c !== last ? `<h2>${flag(c.c)} ${esc(cname(c.c))}</h2>` : ''; last = c.c; return `${h}<a class="card row ${d.n === t ? 'now' : d.n < t ? 'past' : ''}" href="#day/${d.n}"><span class="n">${d.n}</span><span class="x"><span class="sub">${Core.kdate(d.date)}${d.n === t ? ' · <b>오늘</b>' : ''}</span><h3>${esc(d.title)}</h3><span class="sub">${esc(d.plan)}</span></span></a>`; }).join('') + '</details>';
  }
  // 그날의 이동: 시각과 탈것만 한 줄씩. 누르면 그 이동의 자세한 화면
  const by1 = (i) => i.by ? i.by.split(/\. | \(|, /)[0] : i.kind === 'fly' ? '비행기' : '', at1 = (i) => /\d:\d\d|\d시/.test(i.when) ? swap(i.when) : Core.hm(i.min) + '쯤';
  const rides = (d, skip) => { const l = d.items.filter((i) => i.id !== skip && ['fly', 'move'].includes(i.kind)); return l.length ? `<div class="sl">${l.map((i) => `<a class="k" href="#leg/${i.id}"><b>${esc([at1(i), by1(i)].filter(Boolean).join(' · '))}</b><strong>${esc(swap(i.title))} ${tag(i.st)}</strong></a>`).join('')}</div>` : ''; };
  function bed(d) { // 그날 나가는 숙소 한 줄과 자는 숙소 카드
    const was = T.days[d.n - 2]?.stay || [], out = (was.length > 1 && was.includes(pk()) ? [pk()] : was).filter((k) => !d.stay.includes(k));
    return (out.length ? `<div class="sl">${out.map((k) => `<a class="k" href="#stay/${k}"><b>나가는 숙소 · 체크아웃 ${esc(T.stays[k].co)}</b><strong>${esc(T.stays[k].n)}</strong></a>`).join('')}</div>` : '') + (d.stay.length ? `<div class="grid">${near(d).map(stayMini).join('')}</div>` : `<section class="card"><p>${d.n === 29 ? '비행기에서 자요' : '집에서 자요'}</p></section>`);
  }
  function day(n) {
    const d = T.days[n - 1]; if (!d) return days(); const c = city(d.city), L = d.items;
    return `<p class="sub">DAY ${n} · ${Core.kdate(d.date)}</p><h1>${flag(c.c)} ${esc(d.title)}</h1>${rides(d)}<h2>숙소</h2>${bed(d)}
      ${d.todo.length ? `<section class="card"><h3>꼭 할 일</h3><ul class="chk">${d.todo.map((x, i) => check(`t${n}-${i}`, x)).join('')}</ul></section>` : ''}
      ${T.deadlines.some((x) => x.d === d.date) ? `<section class="card warn"><h3>이날 마감</h3><ul>${T.deadlines.filter((x) => x.d === d.date).map((x) => `<li>${esc(x.h)} ${esc(x.x)}</li>`).join('')}</ul></section>` : ''}
      <section class="card"><h3>${esc(d.plan)}</h3>${d.info ? `<p>${esc(d.info)}</p>` : ''}<p class="sub">${esc(tip(d.city))}</p>${d.tz === 540 && d.tz0 === 540 ? '' : `<p class="sub">시각은 모두 현지 시각이에요. 한국은 ${(540 - d.tz) / 60 === Math.floor((540 - d.tz) / 60) ? (540 - d.tz) / 60 + '시간' : Math.floor((540 - d.tz) / 60) + '시간 ' + (540 - d.tz) % 60 + '분'} 빨라요.</p>`}</section>
      ${L.length ? `<h2>움직이는 순서</h2><div class="grid">${L.map((i) => legCard(d, i, 1)).join('')}</div>` : '<section class="card"><h3>이동 없는 날</h3><p>빈 시간은 그대로 두어도 좋아요.</p></section>'}
      ${d.picks.length ? `<h2>추천 <span class="tag">확정 아님</span></h2><div class="grid">${d.picks.map((x) => placeRow(G.places.find((q) => q.id === x), d)).join('')}</div>${btns(go('explore/' + d.city, esc(c.ko) + ' 더 보기'))}` : ''}
      <h2>메모</h2><section class="card"><label class="f">이 휴대폰에만 저장돼요<textarea data-memo="${n}" placeholder="먹은 것, 본 것, 기억할 것">${esc(S.memo[n])}</textarea></label></section>
      ${d.img ? `<img class="ph" src="${pic(d.img)}" alt="" loading="lazy"><p class="sub">자료 사진, Pexels</p>` : ''}
      ${btns(link(Core.weather(c.en), '날씨 보기'), go('money', '돈 적기'), go('sos/' + (G.sos[c.c] ? c.c : 'IN'), '긴급 도움 SOS', 'r'))}
      <div class="pn">${n > 1 ? go('day/' + (n - 1), '이전 날') : ''}${go('days', '30일')}${n < 30 ? go('day/' + (n + 1), '다음 날', 'p') : ''}</div>`;
  }
  // ── 03 TRANSPORT ──
  function fair() { // 바가지 막기: 타기 전 확인, 나라별 앱, 가까운 길 요금
    const p = ph(), ck = p.phase === 'trip' ? p.day.city : 'delhi', c = T.fares.km[ck] ? ck : 'delhi', cc = city(ck).c, X = T.fares, KM = Object.keys(X.km);
    return `<details class="card" ${p.phase === 'trip' ? '' : 'open'} id="fair"><summary>타기 전에: 보통 값 확인</summary><ol>${X.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ol><p><b>기사에게 보여 주는 영어</b></p>${X.say.map((s) => `<p lang="en" style="font-size:19px;font-weight:700">${esc(s)}</p>`).join('')}
      <form data-form="km"><h3>가까운 길 요금 (식당, 마트, 볼 곳)</h3><div class="two"><label class="f">도시<select name="city" data-km>${KM.map((k) => `<option value="${k}" ${k === c ? 'selected' : ''}>${esc(city(k).ko)}</option>`).join('')}</select></label><label class="f">탈것<select name="how">${X.km[c].map((r, i) => `<option value="${i}">${esc(r[0])}</option>`).join('')}</select></label></div><label class="f">지도에 나온 거리 (km)<input name="km" inputmode="decimal" autocomplete="off" placeholder="3"></label><output name="base">거리를 적어 주세요</output>${asker('km', '현지 돈')}<p class="sub">인도: ${esc(X.kmsrc.IN)}<br>스리랑카: ${esc(X.kmsrc.LK)}<br>아그라, 네팔, 쿠알라룸푸르는 믿을 만한 1km 요금을 찾지 못해 넣지 않았어요. 앱에 나온 값을 보세요.</p></form>
      ${Object.entries(X.apps).map(([k, l]) => `<details ${k === cc ? 'open' : ''}><summary>${flag(k)} ${esc(cname(k))}에서 쓰는 것</summary>${l.map(([n, s, t]) => `<p><b>${esc(n)}</b> <span class="tag ${s === '확정' ? 'ok' : ''}">${esc(s)}</span><br>${esc(t)}</p>`).join('')}</details>`).join('')}</details>`;
  }
  function transport(f) {
    const M = Core.moves(T), F = { all: ['전체', () => 1], fly: ['비행기', (i) => i.kind === 'fly'], train: ['기차', (i) => /기차/.test(i.title)], todo: ['정할 것', (i) => ['book', 'reply', 'seat', 'todo'].includes(i.st)] }; f = F[f] ? f : 'all';
    const L = M.filter((m) => F[f][1](m.item)), n = now();
    return `<h1>교통</h1><div class="tabs">${Object.entries(F).map(([k, v]) => `<a href="#transport/${k}" ${k === f ? 'aria-current="true"' : ''}>${v[0]} ${M.filter((m) => v[1](m.item)).length}</a>`).join('')}</div>${fair()}` + L.map(({ day: d, item: i, ms }) => `<a class="card row ${ms < n ? 'past' : ''}" href="#leg/${i.id}"><span class="n">${d.n}</span><span class="x"><span class="sub">${Core.kdate(d.date)} ${Core.hm(i.min)}</span><h3>${esc(swap(i.title))} ${tag(i.st)}</h3><span class="sub">${esc(i.by || (i.kind === 'fly' ? '비행기' : ''))}</span></span></a>`).join('');
  }
  function leg(id) { for (const d of T.days) for (const i of d.items) if (i.id === id) { const M = Core.moves(T), x = M.findIndex((m) => m.item.id === id); return legCard(d, i) + (x >= 0 ? `<div class="pn">${x ? go('leg/' + M[x - 1].item.id, '이전 이동') : ''}${go('day/' + d.n, '이날 일정')}${M[x + 1] ? go('leg/' + M[x + 1].item.id, '다음 이동', 'p') : ''}</div>` : '') + net; } return transport(); }
  // ── 04 STAY ──
  function stay(k) {
    const E = Object.entries(T.stays).sort((a, b) => (a[1].st === 'drop') - (b[1].st === 'drop'));
    if (!T.stays[k]) return `<h1>숙소</h1><p>${count()}</p>` + E.map(([i, s]) => `<a class="card row" href="#stay/${i}"><span class="n">${flag(s.country)}</span><span class="x"><span class="sub">${esc(s.when)} · ${esc(s.city)}</span><h3>${esc(s.n)} ${pk() === i ? '<span class="tag ok">고른 곳</span>' : stag(s)}</h3><span class="sub">${/결제/.test(s.pay) ? '' : '결제: '}${esc(s.pay)}</span></span></a>`).join('') + (T.gone.length ? `<details><summary>취소한 예약 ${T.gone.length}곳 (기록)</summary>${T.gone.map(([n, w, t]) => `<section class="card"><h3>${esc(n)} <span class="tag bad">취소됨</span></h3><p class="sub">${esc(w)}</p><p>${esc(t)}</p></section>`).join('')}</details>` : '');
    const s = T.stays[k], WORD = { supermarket: ['슈퍼와 가게', 'supermarket'], pharmacy: ['약국', 'pharmacy'], hospital: ['병원', 'hospital'], atm: ['현금 찾는 곳', 'ATM'] };
    return `<p class="sub">${flag(s.country)} ${esc(s.city)} · ${esc(s.when)}</p><h1>${esc(s.n)} ${stag(s)}</h1>${s.st === 'drop' ? `<section class="card bad"><b>${esc(s.warn)}</b><p style="margin:8px 0 0">${esc(s.charge)}</p></section>` : ''}
      <section class="card"><p class="sub">기사에게 보여 주세요</p><h3 lang="en">${esc(s.en)}</h3><p lang="en" style="font-size:20px;font-weight:700">${esc(s.addr)}</p>${s.local ? `<p style="font-size:20px">${esc(s.local)}</p><p class="sub">현지 글자로 쓴 동네 이름이에요. 전체 주소는 영어로 보여 주세요.</p>` : ''}${s.approx ? '<p class="sub">지도마다 위치가 조금 달라요. 이름과 주소로 찾고, 기사에게 주소와 전화번호를 함께 보여 주세요.</p>' : ''}${btns(link(Core.mapDir(Core.pq(s)), '숙소로 길찾기', 'p'), link(Core.mapSearch(Core.pq(s)), '지도에서 보기'), link(s.link, '실제 사진 보기'))}${talk(k, '')}${s.tel2 ? btns(link(Core.tel(s.tel2), '리셉션 전화')) : ''}${s.mail ? `<p class="sub">메일 ${esc(s.mail)}</p>` : ''}</section>
      <section class="card">${dl([['체크인', s.ci], ['체크아웃', s.co], ['객실', s.rooms || s.mode], ['예약', s.rooms ? s.mode : ''], ['조식', s.breakfast], ['결제', s.pay], ['자동결제', s.charge], ['무료취소', s.free], ['올 때', s.inn], ['갈 때', s.out], ['추가 침대', s.extra]])}</section>
      ${booked(k)}${T.safety[k] ? `<section class="card"><h3>안전과 편안함</h3><dl>${T.safety[k].map(([a, v, t]) => `<dt>${esc(a)}</dt><dd>${t ? esc(t) + ' ' : ''}${v === 'U' ? '<span class="tag wait">미확인</span>' : v === 'S' ? '<span class="tag">자료로 확인</span>' : '<span class="tag ok">확인됨</span>'}</dd>`).join('')}</dl></section>` : ''}${s.warn && s.st !== 'drop' ? `<section class="card warn"><b>알아 둘 것</b><p>${esc(s.warn)}</p></section>` : ''}
      ${s.st === 'pick' ? `<section class="card"><h3>숙소 두 곳 가운데 아직 정하지 않았어요</h3><p>정한 뒤에 누르면 오늘 화면과 길찾기가 이 숙소로 바뀌어요. 예약이 취소되지는 않아요.</p>${btns(`<button class="b ${pk() === k ? 'g' : 'p'}" data-pick="${k}">${pk() === k ? '여기로 골랐어요. 다시 누르면 취소' : '이 숙소로 보기'}</button>`)}</section>` : ''}
      <h2>걸어갈 만한 곳</h2><section class="card">${Object.entries(WORD).map(([t, [w, q]]) => `<h3 style="margin-top:10px">${w}</h3>${(s.near?.[t] || []).map((e) => `<p>${esc(e[0])}<br><span class="sub">직선 약 ${Core.kmText(e[1])}${Core.walkMin(e[1]) <= 45 ? `, 걸어서 약 ${Core.walkMin(e[1])}분` : ''}${e[4] ? ' · ' + esc(e[4]) : ''}</span></p>`).join('') || '<p class="sub">지도 자료를 찾지 못했어요. 아래 버튼으로 찾아요.</p>'}${btns(link(Core.mapNear(q, s.ll), w + ' 찾기'))}`).join('')}<p class="sub" style="margin-top:12px">© OpenStreetMap contributors. 영업 중인지, 병원에 응급실이 있는지는 전화나 지도에서 확인해요. 급하면 SOS를 열어요.</p></section>${net}`;
  }
  // ── 05 EXPLORE ──
  const CAT = { pick: '오늘 추천', see: '볼 곳', eat: '먹을 곳', shop: '장보기', walk: '산책', ess: '생활·긴급' };
  function explore(ck, cat) {
    const p = ph(); ck = G.cities[ck] && ck !== 'incheon' ? ck : p.phase === 'trip' && p.day.city !== 'incheon' ? p.day.city : 'delhi'; cat = CAT[cat] ? cat : 'pick';
    const c = city(ck), P = G.places.filter((x) => x.city === ck); let body;
    if (cat === 'pick') { const ds = p.phase === 'trip' && p.day.city === ck ? [p.day] : T.days.filter((d) => d.city === ck && d.picks.length); body = ds.map((d) => `<h2>DAY ${d.n} · ${Core.kdate(d.date)}</h2>${d.picks.length ? `<div class="grid">${d.picks.map((x) => placeRow(G.places.find((q) => q.id === x), d)).join('')}</div>` : '<p>오늘은 이동하는 날이라 추천을 비웠어요.</p>'}`).join(''); }
    else if (cat === 'ess') { const ks = [...new Set(T.days.filter((d) => d.city === ck).flatMap((d) => d.stay))]; body = ks.map((k) => `<section class="card"><a class="row" href="#stay/${k}"><span class="x"><h3>${esc(T.stays[k].n)} 둘레</h3><span class="sub">가까운 슈퍼, 약국, 병원, 현금 찾는 곳 목록</span></span></a>${btns([['약국', 'pharmacy'], ['병원', 'hospital'], ['ATM', 'ATM'], ['슈퍼', 'supermarket']].map(([w, q]) => link(Core.mapNear(q, T.stays[k].ll), w + ' 지도')))}</section>`).join('') + btns(go('sos', '긴급 도움 SOS', 'call')); }
    else body = `<div class="grid">${P.filter((x) => x.cat === cat).map((x) => placeRow(x)).join('')}</div>` + (P.some((x) => x.cat === cat) ? '' : '<p>아직 확인한 곳이 없어요.</p>') + (base(ck) ? btns(link(Core.mapNear({ see: 'tourist attraction', eat: 'restaurant', shop: 'supermarket', walk: 'park' }[cat], T.stays[base(ck)].ll), '숙소 근처 더 찾기')) : '');
    return `<h1>${flag(c.c)} ${esc(c.ko)}</h1><form style="margin-bottom:14px"><label class="f">도시 바꾸기<select data-city>${Object.entries(G.cities).filter(([k]) => k !== 'incheon').map(([k, v]) => `<option value="${k}" ${k === ck ? 'selected' : ''}>${flag(v.c)} ${esc(v.ko)}</option>`).join('')}</select></label></form><div class="tabs">${Object.entries(CAT).map(([k, v]) => `<a href="#explore/${ck}/${k}" ${k === cat ? 'aria-current="true"' : ''}>${v}</a>`).join('')}</div><section class="card"><p>${esc(tip(ck))}</p><p class="sub">${esc(c.ride)}</p></section>${body}`;
  }
  function place(id, n) {
    const p = G.places.find((x) => x.id === id); if (!p) return explore(); const c = city(p.city), day = T.days[n - 1], k = stayFor(p, day), q = p.q || p.en;
    return `<p class="sub">${flag(c.c)} ${esc(c.ko)} · ${CAT[p.cat]}</p><h1>${esc(p.ko)}</h1><p class="sub" lang="en">${esc(p.en)}</p><section class="card"><h3>${esc(p.why)}</h3>${p.story ? `<p>${esc(p.story)}</p>` : ''}${btns(link(Core.mapDir(q), '여기서 길찾기', 'p'), k ? link(Core.mapDir(q, Core.pq(T.stays[k])), '숙소에서 가는 길') : '', link(p.url || Core.mapSearch(q), p.url ? '공식 사이트' : '사진과 지도'), p.url ? link(Core.mapSearch(q), '사진과 지도') : '')}</section>
      <section class="card"><span class="tag ${PS[p.st][1]}">${PS[p.st][0]}</span>${dl([['시간', p.hours], ['요금', p.fee], ['좋은 때', p.best], ['머무는 시간', p.stay], ['이동 거리', dist(p, day)], ['교통비', c.ride], ['주의', p.note]])}<p class="sub" style="margin-top:12px">확인한 날 ${esc(p.checked)}<br>자료: ${p.src.map((s) => G.sources[s]).map(([n, u]) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>` : esc(n)).join(', ')}</p></section>
      ${btns(go(`explore/${p.city}/${p.cat}`, esc(c.ko) + ' ' + CAT[p.cat]))}${net}`;
  }
  // ── 06 MAP ──
  function map() {
    const p = ph(), cur = p.phase === 'trip' ? p.day.city : null;
    return `<h1>지도</h1><p>누르면 Google 지도가 열려요. 인터넷이 필요해요.</p>${btns(link('https://www.google.com/maps', '내 위치 보기', 'p'), go('net', '오프라인 지도 받기'))}` + Object.entries(G.cities).filter(([k]) => k !== 'incheon').map(([k, c]) => { const ks = [...new Set(T.days.filter((d) => d.city === k).flatMap((d) => d.stay))], P = G.places.filter((x) => x.city === k && x.ll && x.cat !== 'eat').slice(0, 6); return `<details ${k === cur ? 'open' : ''} class="card"><summary>${flag(c.c)} ${esc(c.ko)}</summary>${ks.map((s) => btns(link(Core.mapDir(Core.pq(T.stays[s])), '숙소: ' + esc(T.stays[s].n), 'p'))).join('')}${btns(P.map((x) => link(Core.mapDir(x.q || x.en), esc(x.ko))))}</details>`; }).join('');
  }
  // ── 07 ENTRY ──
  const entry = () => `<h1>입국과 비자</h1><p>나라마다 여권에 따라 규칙이 다를 수 있어 따로 적었어요.</p><div class="grid">${T.entry.map((e, n) => `<section class="card"><h3>${flag(e.c)} ${esc(cname(e.c))} <span class="tag">${esc(e.when)}</span></h3>${e.both ? `<p>${esc(e.both)}</p>` : ''}<dl><dt>${T.people[0][2]} ${Core.PN.J}</dt><dd>${esc(e.J[0])} ${e.J[1] === 'ok' ? '' : tag(e.J[1])}</dd><dt>${T.people[1][2]} ${Core.PN.Y}</dt><dd>${esc(e.Y[0])} ${e.Y[1] === 'ok' ? '' : tag(e.Y[1])}</dd><dt>입국 서류</dt><dd>${esc(e.card)}</dd><dt>쓰는 때</dt><dd>${esc(e.fill)}</dd></dl><ul class="chk">${e.docs.map((x, i) => check(`en${n}-${i}`, x)).join('')}</ul>${btns(link(e.link[1], esc(e.link[0]), 'p'))}<p class="sub">확인한 날 ${esc(e.checked)}. 떠나기 전에 공식 사이트에서 다시 확인해요.</p></section>`).join('')}</div><p class="sub">여권번호와 비자 원본은 이 앱에 넣지 않아요.</p>`;
  // ── 08 INTERNET ──
  function netv() {
    const E = G.esim, O = ['PENDING (구매 전)', '샀어요', '설치했어요', '쓰고 있어요']; const li = (a, o) => `<${o}>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</${o}>`;
    return `<h1>인터넷 eSIM</h1><p>${esc(E.note)} ${esc(T.esimNote)}</p><div class="grid">${E.rows.map(([c, u]) => { const [d0, h0, d1, h1, buy] = T.esim[c], st = O.includes(S.esim[c]) ? S.esim[c] : O[0]; return `<section class="card" data-net="${c}"><h3>${flag(c)} ${esc(cname(c))} <span class="tag ${st === O[0] ? 'wait' : 'ok'}">${st === O[0] ? 'PENDING' : esc(st)}</span></h3>${dl([['살 날수', buy], ['도착', `${Core.kdate(d0)} ${h0}`], ['출국', `${Core.kdate(d1)} ${h1}`], ['켜는 때', '도착한 뒤']])}<label class="f" style="margin-top:12px">구매와 설치<select data-esim="${c}">${O.map((o) => `<option ${st === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label><label class="f" style="margin-top:12px">활성화한 날<input type="date" data-esim="${c}.on" value="${esc(S.esim[c + '.on'] || '')}"></label>${btns(link(u, 'Trip.com 상품 보기'))}</section>`; }).join('')}</div>
      <section class="card"><h3>사기 전에 볼 것</h3>${li(E.rules, 'ul')}</section><section class="card"><h3>eSIM 바꾸는 법 (갤럭시)</h3>${li(E.steps, 'ol')}</section><section class="card"><h3>오프라인 지도 받기</h3>${li(E.maps, 'ol')}</section><section class="card"><h3>인터넷이 안 될 때</h3>${li(E.nonet, 'ul')}</section><p class="sub">자료 확인 ${esc(G.checked)}. QR 코드와 활성화 코드는 이 앱에 넣지 않아요.</p>`;
  }
  // ── 09 MONEY ──
  const won = (n) => Math.round(n).toLocaleString('ko-KR') + '원';
  const CATS = ['식비', '교통', '숙소', '관광', '장보기', '선물', '통신', '비자', '병원·약', '기타'];
  const rateOf = (c) => S.rate[c] || T.money.rate[c];
  let editing = null;
  function money() {
    const m = Core.money(S.exp), M = T.money, paid = M.groups[0].lo, all = paid + m.total, left = M.target - all, p = ph(), d = p.phase === 'trip' ? p.day : T.days[0], C = G.countries[city(d.city).c], e = editing && S.exp.find((x) => x.id === editing);
    const v = e || { date: p.date, cur: C[2], amt: '', payer: 'J', kind: 'shared', how: 'cash', cat: '식비', note: '' };
    const opt = (a, s) => a.map(([k, t]) => `<option value="${esc(k)}" ${k === s ? 'selected' : ''}>${esc(t)}</option>`).join('');
    const byCity = {}; for (const x of S.exp) byCity[x.city] = (byCity[x.city] || 0) + x.krw;
    return `<h1>가계부</h1>${canSave ? '' : '<section class="card bad"><b>이 화면에서는 기록이 저장되지 않아요.</b></section>'}${broken ? `<section class="card bad"><b>${broken}</b></section>` : ''}${missed.length ? `<section class="card bad" id="missed"><h3>불러오지 못한 기록 ${missed.length}건</h3><p>아래 기록은 모양이 깨져 빠졌어요. 합계와 정산에 들어 있지 않으니 보고 다시 적어 주세요. 원래 백업 파일은 지우지 마세요.</p><ul>${missed.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${btns('<button class="b" data-act="missok">모두 확인했어요</button>')}</section>` : ''}
      <section class="card"><p class="sub">두 사람 합계 목표 ${won(M.target)}</p><div class="sum">${left >= 0 ? won(left) + ' 남음' : won(-left) + ' 넘음'}</div><div class="meter"><i style="width:${Math.min(100, all / M.target * 100)}%"></i></div>${dl([['이미 낸 예약', won(paid) + ' (잠정. 항공, 숙소, 기차)'], ['적은 지출', won(m.total)], ['합계', won(all)], ['앞으로 낼 돈', `약 ${won(M.groups[1].lo + M.groups[2].lo)} ~ ${won(M.groups[1].hi + M.groups[2].hi)} (출발 전 예상. 식비 제외)`]])}<p class="sub">남은 돈은 앞으로 낼 돈을 아직 빼지 않은 값이에요. 이미 낸 예약은 위에 들어 있으니 지출로 다시 적지 않아요.</p></section>
      <section class="card"><h3>정산</h3><div class="sum" style="font-size:22px">${m.owe === 0 ? '주고받을 돈이 없어요' : m.owe > 0 ? `${Core.PN.Y} → ${Core.PN.J}<br>${won(m.owe)}` : `${Core.PN.J} → ${Core.PN.Y}<br>${won(-m.owe)}`}</div>${dl([['공동', won(m.shared)], [Core.KN.J, won(m.J)], [Core.KN.Y, won(m.Y)], ['현금 / 카드', won(m.cash) + ' / ' + won(m.card)], ['공동 현금 남은 돈', `약 ${won(1000 * rateOf('USD') - S.exp.filter((x) => x.payer === 'P').reduce((a, x) => a + x.krw, 0))} (US$1,000에서 시작)`]])}<p class="sub">공동 비용은 절반씩. 이미 낸 예약은 누가 냈는지 기록이 없어 정산에 넣지 않았어요.</p>${m.owe ? btns('<button class="b" data-act="settle">정산 끝났어요</button>') : ''}</section>
      <section class="card" id="form"><h3>${e ? '지출 고치기' : '지출 적기'}</h3><form data-form="exp"><div class="two"><label class="f">금액<input name="amt" inputmode="decimal" autocomplete="off" required value="${esc(v.amt)}" placeholder="0"></label><label class="f">돈<select name="cur">${opt(Object.keys(M.rate).map((k) => [k, k]), v.cur)}</select></label></div><p class="sub" id="conv" aria-live="polite"></p>
        <div class="two"><label class="f">무엇에<select name="cat">${opt(CATS.map((x) => [x, x]), v.cat)}</select></label><label class="f">누가 냈나<select name="payer">${opt(Object.entries(Core.PN), v.payer)}</select></label></div><div class="two"><label class="f">누구 비용<select name="kind">${opt(Object.entries(Core.KN), v.kind)}</select></label><label class="f">방법<select name="how">${opt([['cash', '현금'], ['card', '카드']], v.how)}</select></label></div>
        <label class="f">날짜<input type="date" name="date" required value="${esc(v.date)}"></label><label class="f">메모<input name="note" maxlength="200" value="${esc(v.note)}"></label><button class="b p">${e ? '고친 내용 저장' : '저장'}</button>${e ? '<button type="button" class="b" data-act="cancel">그만두기</button>' : ''}</form></section>
      <h2>적은 지출 ${S.exp.length}개</h2>${[...S.exp].reverse().map((x) => `<section class="card"><p class="sub">${Core.kdate(x.date)} · ${esc(x.city)}</p><h3>${esc(x.cat)} ${Number(x.amt).toLocaleString('ko-KR')} ${esc(x.cur)} = ${won(x.krw)}</h3><p>${Core.PN[x.payer]} 결제 · ${Core.KN[x.kind]} · ${x.how === 'card' ? '카드' : '현금'}${x.settled ? ' · 정산 완료' : ''}${x.note ? '<br>' + esc(x.note) : ''}</p>${btns(`<button class="b" data-edit="${esc(x.id)}">고치기</button><button class="b r" data-del="${esc(x.id)}">지우기</button>`)}</section>`).join('') || '<p>아직 적은 지출이 없어요.</p>'}
      ${Object.keys(byCity).length ? `<section class="card"><h3>도시별</h3>${dl(Object.entries(byCity).map(([k, n]) => [k, won(n)]))}</section>` : ''}
      <details class="card"><summary>앞으로 낼 돈 (예상)</summary>${M.groups.filter((g) => g.k === 'due' || g.k === 'open').map((g) => `<h3 style="margin-top:14px">${esc(g.t)}: ${g.lo === g.hi ? won(g.lo) : won(g.lo) + ' ~ ' + won(g.hi)}</h3><ul>${g.rows.map((r) => `<li>${esc(r[0])}: ${esc(r[1])}${r[2] ? `<br><span class="sub">${esc(r[2])}</span>` : ''}</li>`).join('')}</ul>`).join('')}<ul>${M.not.map((x) => `<li class="sub">${esc(x)}</li>`).join('')}</ul><p class="sub">실제로 내면 위에 지출로 적어 주세요.</p></details>
      <details class="card"><summary>이미 낸 예약</summary><ul>${M.groups[0].rows.map((r) => `<li>${esc(r[0])}: ${won(r[3])}</li>`).join('')}</ul></details>
      ${M.groups.filter((g) => g.k === 'refund').map((g) => `<section class="card"><h3>환불</h3>${g.rows.map((r) => { const id = 'rf-' + r[0]; return `<p>${esc(r[0])}: ${esc(r[1])} (약 ${won(r[3])}) <span class="tag ${S.done[id] ? 'ok' : 'wait'}">${S.done[id] ? '들어왔어요' : '기다리는 중'}</span><br><span class="sub">${esc(r[2])}</span></p><ul class="chk">${check(id, '카드에 환불이 들어온 것을 확인했어요')}</ul>`; }).join('')}<p class="sub">환불은 위 합계에 넣지 않았어요.</p></section>`).join('')}
      <details class="card"><summary>현금 계획</summary>${dl(M.cashPlan)}</details>
      <details class="card"><summary>환율 고치기</summary><p class="sub">${esc(M.rateDate)} 어림 환율이에요. 이미 적은 지출은 바뀌지 않아요.</p><form data-form="rate"><div class="two">${Object.keys(M.rate).filter((k) => k !== 'KRW').map((k) => `<label class="f">1 ${k} = 원<input name="${k}" inputmode="decimal" value="${rateOf(k)}"></label>`).join('')}</div><button class="b p">환율 저장</button></form></details>
      <section class="card warn"><h3>기준은 ${Core.PN.J} 휴대폰이에요</h3><p>두 휴대폰의 기록은 저절로 합쳐지지 않아요. 예약번호는 백업 파일에 넣지 않아요. 휴대폰을 바꾸면 다시 적어 주세요. ${Core.PN.Y} 휴대폰의 백업 파일을 ${Core.PN.J} 휴대폰에서 불러와 합쳐요.</p>${btns('<button class="b p" data-act="backup">백업 파일 저장</button><button class="b" data-act="csv">엑셀용 CSV 저장</button><button class="b" data-act="import">백업 불러오기</button>')}<input type="file" id="file" accept=".json,application/json" hidden></section>`;
  }
  // ── 10 SOS ──
  function sos(ck) {
    const p = T ? ph() : null; const cur = p?.phase === 'trip' ? city(p.tz === p.day.tz0 && p.day.tz !== p.day.tz0 ? T.days[p.day.n - 2]?.city || 'incheon' : p.day.city).c : 'IN'; ck = G.sos[ck] ? ck : cur; const s = G.sos[ck];
    const hot = T ? Object.entries(T.stays).filter(([, x]) => x.country === ck && x.st !== 'drop') : [];
    return `<h1>긴급 도움 SOS</h1><div class="tabs">${Object.keys(G.sos).map((k) => `<a href="#sos/${k}" ${k === ck ? 'aria-current="true"' : ''}>${flag(k)} ${esc(cname(k))}</a>`).join('')}</div>
      <section class="card bad"><h3>${flag(ck)} ${esc(cname(ck))} 긴급전화</h3>${btns(s.num.map(([t, n]) => link(Core.tel(n), `${esc(t)}<br>${esc(n)}`, 'call')))}<p class="sub" style="margin-top:10px">자료: ${s.numsrc[1] ? `<a href="${esc(s.numsrc[1])}" target="_blank" rel="noopener noreferrer">${esc(s.numsrc[0])}</a>` : esc(s.numsrc[0])}, ${esc(G.checked)} 확인</p></section>
      ${s.us || s.kr ? `<section class="card"><h3>대사관</h3>${[['🇺🇸 미국 여권', s.us], ['🇰🇷 한국 여권', s.kr]].filter((x) => x[1]).map(([w, e]) => `<p style="margin-top:10px"><b>${w} · ${esc(e[0])}</b><br><span class="sub">${esc(e[2])}</span></p>${btns(link(Core.tel(e[1]), '전화 ' + esc(e[1]), 'p'), link(e[3], '공식 사이트'), link(Core.mapDir((ck === 'IN' ? 'New Delhi ' : ck === 'NP' ? 'Kathmandu ' : ck === 'LK' ? 'Colombo ' : 'Kuala Lumpur ') + (w.includes('미국') ? 'Embassy of the United States' : 'Embassy of the Republic of Korea')), '길찾기'))}`).join('')}</section>` : ''}
      <section class="card"><h3>24시간 상담</h3>${btns(G.world.map(([n, t]) => link(Core.tel(t), `${esc(n)}<br>${esc(t)}`)))}</section>
      ${s.hosp.length ? `<section class="card"><h3>병원</h3>${s.hosp.map(([w, n, t]) => `<p style="margin-top:10px"><b>${esc(w)}</b> · <span lang="en">${esc(n)}</span>${t ? '' : '<br><span class="sub">전화번호 확인 필요. 급하면 위의 긴급전화</span>'}</p>${btns(t ? link(Core.tel(t), '전화') : '', link(Core.mapDir(n), '길찾기', 'p'))}`).join('')}</section>` : ''}
      ${T ? `<section class="card"><h3>약국과 병원 찾기</h3>${btns(link(Core.mapSearch('pharmacy near me'), '가까운 약국'), link(Core.mapSearch('hospital near me'), '가까운 병원'))}</section>
      <section class="card"><h3>여행자 보험</h3><p>${esc(T.insurance)}</p><label class="f">보험회사와 긴급 전화 (이 휴대폰에만 저장)<textarea data-ins placeholder="회사 이름, 24시간 전화번호">${esc(S.ins)}</textarea></label></section>
      ${hot.length ? `<section class="card"><h3>숙소 전화</h3>${hot.map(([, x]) => `<p style="margin-top:10px"><b>${esc(x.n)}</b></p>${x.tel ? btns(link(Core.tel(x.tel), esc(x.tel))) : `<p class="sub">전화번호를 찾지 못했어요. 급하면 위의 긴급전화를 누르세요.</p>${x.mail ? btns(link('mailto:' + x.mail, '메일 쓰기')) : ''}`}`).join('')}</section>` : ''}` : ''}
      <section class="card"><h3>영어로 이렇게 말해요</h3><p lang="en"><b>I need a doctor.</b> 의사가 필요해요<br><b>Please call an ambulance.</b> 구급차를 불러 주세요<br><b>I lost my passport.</b> 여권을 잃어버렸어요</p></section><p class="sub">이 화면은 인터넷 없이도 열려요. 전화는 통신이 돼야 걸려요.</p>`;
  }
  async function ready() { // 비행기 모드에서 열 준비가 됐는지 실제 저장소를 보고 말한다
    const e = $('ready'); if (!e) return; if (window.PICS_DATA) { e.textContent = '이 파일 안에 모두 들어 있어 인터넷 없이도 열려요.'; return; }
    const c = navigator.serviceWorker?.controller && await caches.open((await caches.keys()).find((k) => k.startsWith('oca-')) || 'oca-none').catch(() => null), n = c ? (await c.keys()).filter((r) => r.url.includes('/img/') && !r.url.endsWith('.mp4')).length : 0, all = new Set([T.cover?.img, T.cover?.poster, ...T.days.map((d) => d.img)].filter(Boolean)).size;
    e.textContent = !c ? '아직 인터넷 없이 열 준비가 안 됐어요. 인터넷이 될 때 앱을 닫았다 다시 열어 주세요.' : n < all ? `인터넷 없이 열 수 있어요. 사진은 ${n}/${all}장 저장했어요.` : '인터넷 없이 열 준비가 모두 끝났어요.';
  }
  const more = () => { const inst = Install.installMode(Install.installEnv(navigator.userAgent, { standalone: matchMedia('(display-mode: standalone)').matches, hasPrompt: !!ask, maxTouch: navigator.maxTouchPoints, platform: navigator.platform })); const web = location.protocol.startsWith('http') && navigator.serviceWorker; setTimeout(ready, 30); return `<h1>전체 메뉴</h1>${menu()}<p class="sub" id="ready" role="status"></p><h2>이 앱</h2><section class="card">${web && inst === 'prompt' ? btns('<button class="b p" data-act="install">휴대폰에 설치하기</button>') : web && inst === 'android' ? '<p>브라우저 메뉴 → 홈 화면에 추가를 눌러 설치해요.</p>' : ''}<p>인터넷 없이 열리는 것: 30일 일정, 숙소와 주소, 교통, 예약 상태, 관광 설명, 긴급전화, 가계부</p><p>인터넷이 필요한 것: 지도, WhatsApp, 날씨, 예약 사이트</p><p class="sub">버전 ${esc(window.OCA_BOOT?.version || '')}</p></section>${btns('<button class="b" data-act="preview">다른 날짜로 미리 보기</button>', window.OCA_BOOT?.mode === 'enc' ? '<button class="b r" data-act="lock">잠그기</button>' : '')}`; };
  const preview = () => `<h1>다른 날짜로 미리 보기</h1><p>그날 아침 화면이 어떻게 보이는지 시험해요. 진짜 날짜는 바뀌지 않아요.</p>${btns('<button class="b p" data-shift="0">진짜 오늘로 돌아가기</button>')}<div class="tabs" style="margin-top:14px">${T.days.map((d) => `<button data-shift="${d.n}">DAY ${d.n}<small style="margin-left:6px">${Core.kdate(d.date, false)}</small></button>`).join('')}<button data-shift="31">여행 뒤</button></div>`;

  // ── 첫 화면 ── 앱을 열면 먼저 나온다. 위의 이름을 누르면 다시 볼 수 있다
  // 오프닝은 앱을 열고 한 번만. 움직임 줄이기나 데이터 절약을 켰거나 2G이면 지도만 보인다
  let shown = false, endFilm = () => {}; const hasFilm = () => T.cover.film && !window.PICS_DATA, filmSrc = () => ({ poster: pic(T.cover.poster), url: `img/${T.cover.film}.mp4` }), film = () => !shown && !document.hidden && hasFilm() && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType ?? '') ? filmSrc() : null;
  // 받은 영상을 이 버전의 저장소에 넣는다. 저장소가 이미 새 버전으로 바뀌었으면 넣지 않는다
  const keepFilm = async (url, b) => { try { await navigator.serviceWorker?.ready; const k = window.OCA_BOOT?.cache; if (!k || !navigator.serviceWorker || !await caches.has(k)) return; const c = await caches.open(k); if (!await c.match(url)) await c.put(url, new Response(b, { headers: { 'content-type': 'video/mp4' } })); } catch { /* 저장 못 해도 앱은 그대로 */ } };
  function cover() {
    const p = ph(), [now, links] = p.phase === 'pre' ? [`출발까지 ${p.left}일`, [['today', '출국 준비 보기'], ['days', '30일 일정 보기']]] : p.phase === 'post' ? ['30일 여행을 마쳤어요', [['days', '30일 다시 보기'], ['money', '가계부와 정산']]] : [`${p.day.n}일째, ${city(p.day.city).ko}`, [['today', '오늘 일정 보기'], ['days', '30일 일정'], ['money', '가계부']]];
    return Cover.coverHtml(T.cover, { brand: 'ONE CLICK', name: 'ASIA', img: pic(T.cover.img), now, links, film: film(), replay: hasFilm() }, esc);
  }
  const fit = () => { if (T && parse()[0] === 'cover') try { Cover.coverDraw($('main'), T.cover, esc); } catch { /* 지도를 못 그려도 단추와 SOS는 그대로 쓴다 */ } }; addEventListener('resize', fit);

  // ── 화면 바꾸기 ──
  const V = { cover, today, days, day: (n) => day(+n), transport, leg, stay, explore, place, map, entry, net: netv, money, sos, more, preview };
  const BAR = [['today', 'home', '오늘'], ['days', 'calendar', '30일'], ['explore', 'compass', '둘러보기'], ['money', 'wallet', '가계부'], ['more', 'grid', '메뉴']];
  const parse = () => { let h; try { h = decodeURIComponent(location.hash.slice(1)).split('/'); } catch { h = ['today']; } if (!h[0]) h = ['cover']; return Object.hasOwn(V, h[0]) && (h[0] !== 'cover' || !T || !Cover.coverCheck(T.cover)) ? h : ['today']; }; // 깨진 주소, 모르는 주소, 첫 화면 자료가 틀렸을 때는 오늘 화면
  function draw(keep) {
    const [v, a, b] = parse(); if (!T && v !== 'sos') return locked();
    document.body.classList.toggle('cv', v === 'cover');
    $('top').innerHTML = v === 'cover' ? `<span class="logo" role="img" aria-label="HELLO VOYAGER"></span>${top2}` : `${v !== 'today' ? '<button class="back" data-act="back" aria-label="뒤로">‹</button>' : ''}<${T ? 'a href="#cover"' : 'div'} class="t">ONE CLICK ASIA<small>HELLO VOYAGER</small></${T ? 'a' : 'div'}>${top2}`;
    $('bar').innerHTML = T ? BAR.map(([h, i, t]) => `<a href="#${h}" ${h === v || (h === 'days' && v === 'day') || (h === 'explore' && v === 'place') ? 'aria-current="page"' : ''}>${ic(i)}${t}</a>`).join('') : '';
    $('main').innerHTML = (shift && T ? `<section class="card prev"><b>미리 보기 중이에요.</b> 진짜 오늘이 아니에요.${btns('<button class="b" data-shift="0">진짜 오늘로 돌아가기</button>')}</section>` : '') + V[v](a, b);
    endFilm(true); endFilm = () => {}; if (v === 'cover' && T) { const f = film(); fit(); if (f) { shown = true; endFilm = Cover.coverPlay($('main'), f.url, (b) => keepFilm(f.url, b)); } } fixMaps(); if (v === 'money') conv(); if (!keep) { scrollTo(0, 0); $('main').focus({ preventScroll: true }); }
  }
  function fixMaps() { for (const a of $('main').querySelectorAll('a[href^="https://www.google.com/maps"]')) { const u = MapOpen.mapOpenUrl(a.href); if (u !== a.href) { a.href = u; a.removeAttribute('target'); } } }
  function conv() { const f = document.querySelector('[data-form=exp]'); if (!f) return; const a = Core.parseAmt(f.amt.value), e = editing && S.exp.find((x) => x.id === editing), r = e && e.cur === f.cur.value ? e.rate : rateOf(f.cur.value); $('conv').textContent = a ? `약 ${won(Core.krw(a, r))} (1 ${f.cur.value} = ${r}원)` : ''; }
  function download(name, text, type) { const u = URL.createObjectURL(new Blob([text], { type })), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000); toast('파일을 저장했어요. 내 파일의 다운로드에서 찾아요.'); }
  const stamp = () => new Date().toISOString().slice(0, 16).replace(/\D/g, '');
  const cityOn = (date) => { const d = T.days.find((x) => x.date === date); return d ? city(d.city) : date < T.days[0].date ? { ko: '출발 전', c: 'KR' } : { ko: '여행 뒤', c: 'KR' }; };
  let ask = null; addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ask = e; if (T && parse()[0] === 'more') draw(1); });
  const ACT = {
    share: () => Share.openShare(SHARE, toast),
    skip: () => endFilm(),
    // 직접 눌렀을 때는 절전, 움직임 줄이기와 상관없이 틀고 20초까지 기다린다
    film: () => { const b = document.querySelector('.cm .rp'); if (!b || document.querySelector('.ov')) return; const f = filmSrc(); b.insertAdjacentHTML('beforebegin', Cover.filmHtml(f, esc)); shown = true; endFilm = Cover.coverPlay($('main'), f.url, (x) => keepFilm(f.url, x), 20000); },
    back: () => history.length > 1 ? history.back() : (location.hash = 'today'),
    preview: () => { location.hash = 'preview'; },
    cancel: () => { editing = null; draw(1); },
    missok: () => { if (confirm('빠진 기록을 모두 보셨나요? 이 안내를 지워요.')) { miss([]); draw(1); } },
    settle: () => { if (!confirm('지금까지의 지출을 모두 정산 완료로 표시할까요? 지출 기록은 남아요.')) return; const t = Date.now(); S.exp = S.exp.map((e) => e.settled ? e : { ...e, settled: Core.local(t, ph().tz).date, t }); if (save()) toast('정산 완료로 표시했어요'); draw(1); },
    backup: () => download(`ONE_CLICK_ASIA_backup_${stamp()}.json`, JSON.stringify({ app: 'ONE CLICK ASIA', v: 1, at: new Date().toISOString(), ...S, book: undefined }, null, 1), 'application/json'),
    csv: () => download(`ONE_CLICK_ASIA_${stamp()}.csv`, Core.csv(S.exp), 'text/csv;charset=utf-8'),
    import: () => $('file').click(),
    install: async () => { if (ask) { ask.prompt(); await ask.userChoice; ask = null; draw(1); } },
    lock: async () => { if (!await Vault.forget()) return toast('잠그지 못했어요. 앱을 닫고 다시 해 주세요.'); T = null; $('main').innerHTML = ''; location.hash = 'today'; location.reload(); }, // 다시 불러와 메모리의 여행 정보도 비운다
  };
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return; const D = b.dataset;
    if (D.act) ACT[D.act]?.();
    else if (D.edit) { editing = D.edit; draw(1); $('form').scrollIntoView(); }
    else if (D.del) { const x = S.exp.find((e) => e.id === D.del); if (x && confirm(`${x.cat} ${won(x.krw)} 기록을 지울까요?`)) { S.exp = S.exp.filter((e) => e !== x); S.del[x.id] = Math.max(Date.now(), x.t || 0); if (editing === x.id) editing = null; save(); draw(1); } }
    else if (D.pick) { S.stayPick = S.stayPick === D.pick ? '' : D.pick; save(); draw(1); }
    else if (D.shift != null) { const n = +D.shift, d = T.days[Math.min(n, 30) - 1]; shift = n ? Core.at(d.date, n > 30 ? 1500 : n === 1 ? 420 : 480, n > 30 ? 540 : d.tz0) - Date.now() : 0; try { sessionStorage.setItem('oca.shift', shift); } catch { /* 저장 못 해도 이번 화면에는 쓰인다 */ } if (parse()[0] === 'today') draw(); else location.hash = 'today'; }
  });
  document.addEventListener('change', (ev) => {
    const e = ev.target, D = e.dataset;
    if (D.done) { if (e.checked) S.done[D.done] = 1; else delete S.done[D.done]; if (!save()) e.checked = !!S.done[D.done]; for (const o of document.querySelectorAll('[data-done]')) if (o.dataset.done === D.done) o.checked = e.checked; } // 저장하지 못하면 표시도 되돌린다
    else if (D.km !== undefined) { e.form.elements.how.innerHTML = T.fares.km[e.value].map((r, i) => `<option value="${i}">${esc(r[0])}</option>`).join(''); askNow(e.form.querySelector('[data-ask]')); }
    else if (D.city !== undefined) location.hash = `explore/${e.value}`;
    else if (D.esim) { S.esim[D.esim] = e.value; if (save()) toast('저장했어요'); draw(1); }
    else if (e.id === 'file' && e.files[0]) { const f = e.files[0]; e.value = ''; if (f.size > 5e6) return toast('파일이 너무 커요'); f.text().then((t) => { let r = null, bad = false; try { r = Core.merge(S, JSON.parse(t)); } catch { bad = true; } if (!r) return toast(bad ? '파일이 깨져 읽을 수 없어요. 아무것도 바꾸지 않았어요' : 'ONE CLICK ASIA 백업 파일이 아니에요'); const was = missed; if (r.lost.length && !miss([...new Set([...missed, ...r.lost])])) { missed = was; return toast('저장 공간이 모자라 합치지 않았어요. 바뀐 것은 없어요. 백업 파일을 지우지 마세요.'); } S = r.state; if (!save()) { miss(was); draw(1); } else { draw(1); toast(r.lost.length ? `정상 기록만 합쳤어요. 새 지출 ${r.add}개, 빠진 것 ${r.lost.length}건` : `합쳤어요. 새 지출 ${r.add}개, 바뀐 지출 ${r.upd}개${r.gone ? `, 지운 지출 ${r.gone}개` : ''}`); } }); }
  });
  document.addEventListener('input', (ev) => { const e = ev.target, D = e.dataset; if (D.ask) askNow(e); else if (e.form?.dataset.form === 'km') askNow(e.form.querySelector('[data-ask]')); else if (D.book) { const o = S.book[D.book]; if (e.value.trim()) S.book[D.book] = e.value.trim(); else delete S.book[D.book]; if (!save()) { S.book[D.book] = o || ''; e.classList.add('unsaved'); } } else if (D.memo) { S.memo[D.memo] = e.value; e.classList.toggle('unsaved', !save()); } else if (D.ins !== undefined) { S.ins = e.value; e.classList.toggle('unsaved', !save()); } else if (e.form?.dataset.form === 'exp') conv(); });
  document.addEventListener('submit', (ev) => {
    ev.preventDefault(); const f = ev.target, F = Object.fromEntries(new FormData(f));
    if (f.dataset.form === 'exp') {
      const amt = Core.parseAmt(F.amt); if (!amt) return toast('금액을 숫자로 적어 주세요'); if (!/^\d{4}-\d\d-\d\d$/.test(F.date)) return toast('날짜를 골라 주세요');
      const dn = T.days.findIndex((x) => x.date === F.date), dup = !editing && F.cat === '숙소' && dn >= 0 && [...new Set([dn, dn - 1].flatMap((x) => T.days[x]?.stay || []))].map((k) => T.stays[k]).find((x) => /^결제 완료/.test(x.pay));
      if (dup && !confirm(`${dup.n} 숙박비는 '이미 낸 예약'에 들어 있어요. 이 지출은 다른 돈인가요? 다른 돈이면 확인을 눌러 저장해요.`)) return;
      const old = editing && S.exp.find((x) => x.id === editing), rate = old && old.cur === F.cur ? old.rate : rateOf(F.cur), c = cityOn(F.date);
      const e = { id: old?.id || Date.now().toString(36) + Math.random().toString(36).slice(2, 7), t: Date.now(), date: F.date, country: cname(c.c), city: c.ko, cat: F.cat, payer: F.payer, cur: F.cur, amt, rate, krw: Core.krw(amt, rate), kind: F.kind, how: F.how, note: F.note.trim(), ...(old?.settled ? { settled: old.settled } : {}) };
      S.exp = [...S.exp.filter((x) => x.id !== e.id), e].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.t - b.t); if (!save()) return; // 저장하지 못하면 적던 내용을 화면에 그대로 둔다
      editing = null; navigator.storage?.persist?.(); toast(`저장했어요. ${won(e.krw)}`); draw(1);
    } else if (f.dataset.form === 'rate') { for (const [k, v] of Object.entries(F)) { const n = Core.parseAmt(v); if (!n) return toast(k + ' 환율을 숫자로 적어 주세요'); S.rate[k] = n; } if (save()) toast('환율을 저장했어요'); draw(1); }
    else if (f.dataset.form === 'open') { const b = f.querySelector('button'); b.disabled = true; b.textContent = '여는 중'; Vault.open(F.pw, F.keep === 'on').then((t) => { T = t; Core.names(T.people); navigator.storage?.persist?.(); draw(); }).catch((x) => { b.disabled = false; b.textContent = '열기'; toast(x?.name === 'OperationError' ? '비밀문장이 맞지 않아요' : '여행 정보를 받지 못했어요. 인터넷을 켜고 다시 눌러 주세요.'); }); }
  });
  function locked() {
    document.body.classList.remove('cv');
    $('top').innerHTML = '<div class="t">ONE CLICK ASIA<small>HELLO VOYAGER</small></div>' + top2; $('bar').innerHTML = '';
    const env = Install.installEnv(navigator.userAgent), here = location.href.split('#')[0];
    $('main').innerHTML = (env.inApp ? `<section class="card warn"><h3>Chrome에서 열어 주세요</h3><p>카카오톡 같은 앱 안에서 열면 기록이 남지 않고 설치도 안 돼요.</p>${env.android ? btns(`<a class="b p" href="${esc('intent://' + here.replace(/^https?:\/\//, '') + '#Intent;scheme=' + location.protocol.slice(0, -1) + ';package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(here) + ';end')}">Chrome에서 열기</a>`) : ''}</section>` : '') + '<h1>우리 여행 열기</h1><section class="card"><form data-form="open"><label class="f">비밀문장<input type="password" name="pw" autocomplete="current-password" required></label><label style="display:flex;gap:12px;align-items:center;min-height:48px"><input type="checkbox" name="keep" checked style="width:26px;height:26px">이 휴대폰에서 기억하기</label><button class="b p">열기</button></form><p class="sub" style="margin-top:12px">여행 정보는 잠긴 채로 저장돼 있어요. SOS는 잠겨 있어도 열려요.</p></section>';
  }
  setInterval(() => { if (!T || document.hidden) return; for (const e of document.querySelectorAll('[data-tz]')) e.textContent = Core.hm(Core.local(now(), +e.dataset.tz).min); }, 15000);
  let seen = ''; const mark = () => { const p = ph(); return p.phase + (p.day?.n || p.left || '') + (Core.nextMove(T, now())?.item.id || ''); };
  document.addEventListener('visibilitychange', () => { if (T && !document.hidden && ['today', 'cover'].includes(parse()[0]) && mark() !== seen) { seen = mark(); draw(1); } });
  addEventListener('hashchange', () => { if (parse()[0] !== 'money') editing = null; draw(); });

  async function boot() {
    load(); const B = window.OCA_BOOT || {};
    try { G = B.guide || await (await fetch('guide.json')).json(); } catch { $('main').innerHTML = '<h1>열지 못했어요</h1><p>인터넷을 켜고 다시 열어 주세요.</p>'; return; }
    if (B.trip) T = B.trip; else if (B.mode === 'enc') T = await Vault.remembered().catch(() => null); else T = await (await fetch('trip.json')).json();
    if (T) Core.names(T.people); draw(); if (T) seen = mark();
    if (B.mode && location.protocol.startsWith('http') && navigator.serviceWorker) {
      const r = await navigator.serviceWorker.register('sw.js').catch(() => null); if (!r) return;
      (await navigator.serviceWorker.ready).active?.postMessage({ type: 'store' });
      Update.checkVersion({ fetchJson: () => fetch('version.json', { cache: 'no-store' }), mine: () => Promise.resolve(B.version) }).then((s) => { if (s === 'behind') { r.update(); toast('새 버전을 받고 있어요. 앱을 닫았다 다시 열어 주세요.'); } });
    }
  }
  window.OCA_TEST = { get T() { return T; }, get G() { return G; }, get S() { return S; } };
  boot();
})();
