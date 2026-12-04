/* 2026-12-04 대표님 요청: 모든 팝업 오른쪽 위 X는 그대로, 팝업 안이 길어 스크롤이 생길 때만 오른쪽 아래에도 X 표시 */
(function () {
  if (window.__jbPopX) return; window.__jbPopX = 1;
  var SEL = 'dialog[open], .seminar-overlay, .mm, .mz, .bio-ov, .shopv, .nt-reader, .gx, .zx, .jb-zv, [role="dialog"], [aria-modal="true"]';
  var SKIP = '#jbA2, .jba2';
  var CLOSE = '.mb-close, .seminar-close, .mm-x, .mz-x, .bio-x, .shopv-x, .nt-x, .gx-x, .zx-x, [aria-label*="닫기"], [aria-label*="close" i]';
  var css = document.createElement('style');
  css.textContent = '.jb-px2{position:fixed;z-index:2147483000;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:#031138;font:700 26px/46px system-ui,sans-serif;text-align:center;padding:0;cursor:pointer;box-shadow:0 6px 18px rgba(3,17,56,.22);display:none}.jb-px2:hover{background:#FEBE3E}.nt-x2w{display:none!important}';
  document.head.appendChild(css);
  var map = new Map();
  function vis(el) { if (!el.isConnected) return false; var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false; var r = el.getBoundingClientRect(); return r.width > 200 && r.height > 160 && r.bottom > 0 && r.top < innerHeight; }
  function scroller(ov) {
    var best = null, bh = 0, list = [ov].concat([].slice.call(ov.querySelectorAll('*')));
    for (var i = 0; i < list.length; i++) { var e = list[i]; if (e.scrollHeight - e.clientHeight < 60) continue; var oy = getComputedStyle(e).overflowY; if (oy !== 'auto' && oy !== 'scroll') continue; if (e.clientHeight > bh && e.clientHeight > 160) { best = e; bh = e.clientHeight; } }
    return best;
  }
  function panel(sc) { var r = sc.getBoundingClientRect(); if (r.width < innerWidth * 0.9) return sc; var q = [].slice.call(sc.children), d = 0; while (q.length && d < 4) { var nx = []; for (var i = 0; i < q.length; i++) { var e = q[i]; if (e.classList.contains('jb-px2')) continue; var er = e.getBoundingClientRect(), bg = getComputedStyle(e).backgroundColor, m = bg.match(/rgba?\(([^)]+)\)/), a = m ? (m[1].split(',')[3] == null ? 1 : +m[1].split(',')[3]) : 0; if (a > 0.9 && er.width > 200 && er.width < r.width * 0.95 && er.height > Math.min(innerHeight, r.height) * 0.6) return e; /* 2026-12-04: 팝업 안 작은 색 상자(예: 대표 약력 '현 중부산동심 대표')를 팝업으로 잘못 잡던 문제 → 충분히 큰 상자만 */ nx = nx.concat([].slice.call(e.children)); } q = nx; d++; } return sc; }
  function closer(ov) { var c = ov.querySelectorAll(CLOSE); for (var i = 0; i < c.length; i++) { if (!c[i].classList.contains('jb-px2') && c[i].tagName !== 'DIALOG' && !c[i].closest('.nt-x2w')) return c[i]; } return null; }
  function btn(ov) { var b = map.get(ov); if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'jb-px2'; b.setAttribute('aria-label', '닫기'); b.textContent = '×'; b.addEventListener('click', function (e) { e.preventDefault(); var c = closer(ov); if (c) c.click(); setTimeout(tick, 60); }); map.set(ov, b); } var host = ov.tagName === 'DIALOG' ? ov : document.body; if (b.parentNode !== host) host.appendChild(b); return b; }
  function tick() {
    var ovs = document.querySelectorAll(SEL), seen = new Set();
    for (var i = 0; i < ovs.length; i++) {
      var ov = ovs[i]; if (ov.matches(SKIP) || ov.closest(SKIP)) continue;
      if (ov.parentElement && ov.parentElement.closest(SEL) && vis(ov.parentElement.closest(SEL))) continue;
      if (getComputedStyle(ov).position !== 'fixed' && !ov.closest('[style*="fixed"]')) { var p = ov, fx = false; while (p && p !== document.body) { if (getComputedStyle(p).position === 'fixed') { fx = true; break; } p = p.parentElement; } if (!fx) continue; }
      if (!vis(ov) || !closer(ov)) continue;
      var sc = scroller(ov), b = btn(ov); seen.add(ov);
      if (ov.matches('.bio-ov') && (innerWidth <= 1180 || (matchMedia('(pointer:coarse)').matches && innerWidth <= 1440))) { b.style.display = 'none'; continue; } /* 2026-12-04 대표님 요청: 대표 약력은 휴대폰·태블릿에서 아래 X 없음 (PC는 그대로) */
      if (!sc) { b.style.display = 'none'; continue; }
      var r = panel(sc).getBoundingClientRect(), bottom = Math.min(r.bottom, innerHeight), right = Math.min(r.right, innerWidth);
      b.style.right = Math.max(8, innerWidth - right + 16) + 'px';
      b.style.bottom = Math.max(8, innerHeight - bottom + 16) + 'px';
      b.style.display = 'block';
    }
    map.forEach(function (b, ov) { if (!seen.has(ov)) b.style.display = 'none'; });
  }
  var q = 0; function soon() { if (q) return; q = requestAnimationFrame(function () { q = 0; tick(); }); }
  function start() { tick(); new MutationObserver(soon).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'open', 'hidden', 'aria-hidden'] }); addEventListener('resize', soon); addEventListener('hashchange', function () { setTimeout(tick, 50); }); addEventListener('load', soon); setInterval(tick, 700); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
