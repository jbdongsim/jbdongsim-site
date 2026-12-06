/* 2026-12-07 대표님 요청: 부산 실제 날씨에 따라 첫 화면·메뉴 머리에 비 오면 빗줄기, 눈 오면 눈송이 효과
   - 날씨: Open-Meteo (부산), 30분 캐시. 비=이슬비·비·소나기·뇌우, 눈=눈·소낙눈. 뇌우는 가끔 번쩍임
   - 휴대폰은 개수를 줄이고, 화면이 안 보일 때는 멈춤. '동작 줄이기' 설정이면 표시 안 함
   - 미리보기: 주소 뒤에 ?wx=rain / ?wx=snow / ?wx=storm  (LIVE=false 동안은 미리보기에서만 보임) */
(function () {
  if (window.__jbWxFx) return; window.__jbWxFx = 1;
  var LIVE = false;
  if (/^\/finance/.test(location.pathname)) return;
  try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  var q = null; try { q = new URLSearchParams(location.search).get('wx'); } catch (e) {}
  if (!q && !LIVE) return;
  function kind(c) { if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'snow'; if (c >= 95) return 'storm'; if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return 'rain'; return null; }
  function get(cb) {
    if (q) return cb(q === 'snow' || q === 'storm' || q === 'rain' ? q : null);
    try { var c = JSON.parse(sessionStorage.getItem('jb-wxfx') || 'null'); if (c && Date.now() - c.t < 30 * 60e3) return cb(c.k); } catch (e) {}
    fetch('https://api.open-meteo.com/v1/forecast?latitude=35.1796&longitude=129.0756&current=weather_code&timezone=Asia%2FSeoul')
      .then(function (r) { return r.json(); }).then(function (d) { var k = kind(d && d.current ? d.current.weather_code : -1); try { sessionStorage.setItem('jb-wxfx', JSON.stringify({ t: Date.now(), k: k })); } catch (e) {} cb(k); })
      .catch(function () { cb(null); });
  }
  function start(k) {
    if (!k) return;
    var hosts = [].slice.call(document.querySelectorAll('.home-hero,.phero,.ot-hero'));
    if (!hosts.length) return;
    var st = document.createElement('style');
    st.textContent = '.jb-wxfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}' +
      '.jb-wxflash{position:absolute;inset:0;pointer-events:none;z-index:1;background:#fff;opacity:0;transition:opacity .08s}' +
      (k !== 'snow' ? '.sn-snow{display:none!important}' : '');
    document.head.appendChild(st);
    var small = innerWidth < 700, items = [];
    hosts.forEach(function (h) {
      if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
      var cv = document.createElement('canvas'); cv.className = 'jb-wxfx'; cv.setAttribute('aria-hidden', 'true');
      h.insertBefore(cv, h.firstChild);
      var fl = null; if (k === 'storm') { fl = document.createElement('div'); fl.className = 'jb-wxflash'; h.insertBefore(fl, h.firstChild); }
      var o = { h: h, cv: cv, cx: cv.getContext('2d'), fl: fl, p: [] }; items.push(o); size(o);
    });
    function size(o) { var r = o.h.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); o.w = r.width; o.ht = r.height; o.cv.width = Math.round(r.width * dpr); o.cv.height = Math.round(r.height * dpr); o.cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = k === 'snow' ? (small ? 45 : 90) : (small ? 70 : 150); n = Math.round(n * Math.min(1.6, Math.max(.6, r.height / 900)));
      o.p = []; for (var i = 0; i < n; i++) o.p.push(mk(o, true)); }
    function mk(o, any) {
      if (k === 'snow') return { x: Math.random() * o.w, y: any ? Math.random() * o.ht : -10, r: 1.2 + Math.random() * 3.2, vy: .4 + Math.random() * 1.1, vx: -.3 + Math.random() * .6, ph: Math.random() * 6.28, a: .55 + Math.random() * .4 };
      var L = 14 + Math.random() * 22; return { x: Math.random() * (o.w + 200) - 100, y: any ? Math.random() * o.ht : -L, l: L, vy: 13 + Math.random() * 9, a: .18 + Math.random() * .32 };
    }
    var run = true, last = 0;
    document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) requestAnimationFrame(tick); });
    addEventListener('resize', function () { items.forEach(size); });
    function tick(t) {
      if (!run) return;
      var dt = Math.min(2.5, last ? (t - last) / 16.7 : 1); last = t;
      items.forEach(function (o) {
        var c = o.cx; c.clearRect(0, 0, o.w, o.ht);
        if (k === 'snow') {
          c.fillStyle = '#fff';
          o.p.forEach(function (s, i) { s.ph += .02 * dt; s.y += s.vy * dt; s.x += (s.vx + Math.sin(s.ph) * .4) * dt; if (s.y > o.ht + 8) o.p[i] = mk(o, false);
            c.globalAlpha = s.a; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill(); });
        } else {
          c.strokeStyle = 'rgba(235,242,255,1)'; c.lineWidth = 1.1; c.lineCap = 'round';
          o.p.forEach(function (d, i) { d.y += d.vy * dt; d.x -= d.vy * .18 * dt; if (d.y > o.ht + 10) o.p[i] = mk(o, false);
            c.globalAlpha = d.a; c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x + d.l * .18, d.y - d.l); c.stroke(); });
          if (o.fl && Math.random() < .0025 * dt) { o.fl.style.opacity = '.35'; setTimeout(function () { o.fl.style.opacity = '0'; }, 90); setTimeout(function () { o.fl.style.opacity = '.22'; setTimeout(function () { o.fl.style.opacity = '0'; }, 70); }, 200); }
        }
        c.globalAlpha = 1;
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function go() { get(start); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
