/* 중부산동심 공통 화면 보정 (2026-12-01, 홈페이지 점검 보고서 4·5번 항목 반영)
   - 모든 페이지에서 stats.js가 불러옵니다.
   - 휴대폰·태블릿 하단 메뉴 "더보기", 줄바꿈·터치 크기, 팝업 닫기(Esc·바깥 누르기) 통일,
     프로그램 결과 자동 스크롤, 휴대폰 카탈로그 크게 보기, OT 자료 용량 안내·미리보기, 책 페이지 이전/다음·공유 */
(function () {
  if (window.__jbUi) return; window.__jbUi = 1;
  var path = location.pathname.replace(/\/+$/, '').replace(/\.html$/, '') || '/';
  var page = path === '/' ? 'home' : path.slice(1);
  var isBook = /^book-\d{4}-\d{2}-\d{2}$/.test(page);
  var isOT = /^ot(2027|-ending|-graduation)$/.test(page);
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  var css = [
    /* 줄바꿈: 전화번호는 한 줄, 한글은 단어 단위 */
    'a[href^="tel:"]{white-space:nowrap}',
    'h1,h2,h3,h4,.lead,.eyebrow,.tag,p,li,dd,figcaption{word-break:keep-all;overflow-wrap:break-word}',
    /* 홈 첫 화면: 휴대폰에서 제목(중부산동심)이 화면 밖으로 잘리지 않게 */
    '@media(max-width:1080px){.home-hero>.wrap{grid-template-columns:minmax(0,1fr)!important}.home-hero>.wrap>*{min-width:0}}',
    /* 하단 메뉴 더보기 (휴대폰·태블릿) */
    '.dock .dock-more{display:none;border:0;background:none;font:inherit;cursor:pointer;justify-items:center;gap:5px;padding:8px 4px 6px;border-radius:20px;font-weight:800;color:#2B3B55;white-space:nowrap;letter-spacing:-.04em}',
    '.dock .dock-more i{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#EEF1F6}',
    '.dock .dock-more svg{width:22px;height:22px;fill:none;stroke:#12294A;stroke-width:1.9;stroke-linecap:round}',
    '.dock .dock-more.on i{background:var(--navy,#12294A)}.dock .dock-more.on svg{stroke:#fff}',
    '.jb-more{position:fixed;left:0;right:0;bottom:0;z-index:54;display:none;background:rgba(10,22,44,.45)}',
    '.jb-more.on{display:block;top:0}',
    '.jb-more-box{position:absolute;left:auto;right:10px;bottom:var(--jb-more-b,96px);width:min(250px,72vw);background:#fff;border-radius:20px;padding:12px;box-shadow:0 14px 40px rgba(0,0,0,.28);text-align:right}',
    '.jb-more-box::after{content:"";position:absolute;right:calc(var(--jb-more-x,40px) - 9px);bottom:-8px;width:18px;height:18px;background:#fff;transform:rotate(45deg);border-radius:3px}',
    '.jb-more-box b{display:block;font-size:13px;color:#6B7890;margin:2px 6px 8px}',
    '.jb-more-grid{display:grid;grid-template-columns:1fr;gap:8px}',
    '.jb-more-grid a{display:flex;align-items:center;justify-content:flex-end;text-align:right;gap:10px;min-height:52px;padding:10px 16px;border:1px solid #E3E8EF;border-radius:14px;background:#F8FAFD;color:#12294A;font-weight:800;font-size:15px;text-decoration:none}',
    '.jb-more-grid a.on{background:#12294A;color:#fff;border-color:#12294A}',
    '.jb-more-grid a .jb-mi{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center}',
    '.jb-more-grid a .jb-mi svg{width:22px;height:22px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '.jb-more-grid a.on .jb-mi{background:#fff!important}',
    '.jb-more-grid a small{display:block;font-size:11.5px;font-weight:600;opacity:.7}',
    '@media(max-width:1180px){',
    '  .dock a[data-p="support"],.dock a.dock-res{display:none!important}',
    '  .dock .dock-more{display:grid}',
    '}',
    '@media(max-width:680px){.dock .dock-more{flex:1;min-width:0;width:auto;font-size:11.5px;letter-spacing:-.05em;gap:4px;padding:7px 1px 5px}.dock .dock-more i{width:30px;height:30px}.dock .dock-more svg{width:19px;height:19px}}',
    '@media(min-width:681px) and (max-width:1180px){.dock .dock-more{flex:1;width:auto;min-width:0;font-size:13.5px;gap:6px}}',
    /* 2026-12-01 대표님 요청: 하단 메뉴 아이콘·글씨 키움 (휴대폰 +1, 태블릿 +2) */
    '@media(max-width:680px){.dock a,.dock .dock-more{font-size:12.5px!important}.dock i,.dock .dock-more i{width:32px!important;height:32px!important}.dock svg,.dock .dock-more svg{width:20px!important;height:20px!important}}',
    '@media(max-width:360px){.dock a,.dock .dock-more{font-size:11.5px!important}}',
    '@media(min-width:681px) and (max-width:1180px){.dock a,.dock .dock-more{font-size:15.5px!important}.dock i,.dock .dock-more i{width:46px!important;height:46px!important}.dock svg,.dock .dock-more svg{width:24px!important;height:24px!important}}',
    /* 태블릿 가로: 하단 메뉴 낮게 */
    '@media(min-width:681px) and (max-width:1180px) and (orientation:landscape) and (max-height:820px){',
    '  .dock{padding:4px 14px calc(4px + env(safe-area-inset-bottom,0px))!important}',
    '  .dock a,.dock .dock-more{font-size:15.5px!important;gap:2px!important;padding:3px 4px!important}',
    '  .dock i,.dock .dock-more i{width:46px!important;height:46px!important;border-radius:13px!important}',
    '  .dock svg{width:24px!important;height:24px!important}',
    '}',
    /* 태블릿·휴대폰 터치 크기 */
    '@media(max-width:1180px){',
    '  .card-links .card-link{min-height:44px;display:inline-flex;align-items:center}',
    '  .theme-video-actions a{min-height:44px;display:inline-flex;align-items:center;padding-left:12px;padding-right:12px}',
    '  .mb-close{min-width:44px;min-height:44px}',
    '  .bcard li>button{min-height:44px}',
    '  .pin-link::after{content:"";position:absolute;inset:-9px -4px}',
    '  .mb-chips button,.tr-chips button{min-height:44px}',
    '  .pv-toc a{min-height:44px;display:inline-flex;align-items:center}',
    '  .tr-title{display:inline-block;padding:10px 0}',
    '  .tr-files a{min-height:40px;display:inline-flex;align-items:center}',
    '  footer a[href^="tel:"],footer a[href^="mailto:"],main dd a[href^="tel:"],.fnote a,.pv-refuse a,.pv-agree a{display:inline-block;padding:11px 0;margin:-11px 0}',
    '  .pv-agree{padding:10px 0}',
    '  a.fpriv{padding:9px 0}',
    '}',
    /* 책 페이지: 위쪽 메뉴 한 줄 */
    '.bp-top nav{display:flex;flex-wrap:nowrap;align-items:center;gap:14px}.bp-top nav a{white-space:nowrap;margin-left:0!important}',
    '@media(max-width:560px){.bp-top .wrap{padding:10px 14px!important}.bp-top a.brand{font-size:0;gap:0}.bp-top a.brand img{width:34px;height:34px}.bp-top nav{gap:12px}.bp-top nav a{font-size:13px!important}}',
    '.bp{padding-bottom:120px!important}',
    '.jb-booknav{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin:26px 0 0;padding:16px 0 0;border-top:1px solid var(--line,#E3E8EF)}',
    '.jb-booknav a,.jb-booknav button{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 16px;border-radius:999px;border:1.5px solid #D5DCE7;background:#fff;color:#12294A;font:inherit;font-weight:800;font-size:14px;text-decoration:none;cursor:pointer;max-width:100%}',
    '.jb-booknav a span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:240px}',
    '.jb-booknav .sh{background:#12294A;color:#fff;border-color:#12294A}',
    /* 음악 미니창: 안내 문구 잘림 방지 */
    '.mbgm-label{white-space:normal!important}.mbgm.wait .mbgm-label::after{content:" · 눌러서 재생"!important}',
    /* PC: 상담 페이지 첫 화면에 신청서 */
    '@media(min-width:1081px){body.pg-contact .phero{padding-top:30px!important;padding-bottom:28px!important}body.pg-contact .phero h1{font-size:clamp(34px,3.3vw,46px)!important;margin-bottom:8px}body.pg-contact main>section.first{padding-top:26px!important}}',
    /* 대표인사말: 오른쪽 정보 카드 가운데 정렬, 약력 카드 글자 뒤 반투명 상자 */
    '@media(min-width:1081px){body.pg-about .info{display:flex;flex-direction:column;justify-content:center}}',
    /* 약력 카드 반투명 상자는 2026-12-01 대표님 요청으로 제거 */
    /* 리포트: 원본 크기 이상으로 늘리지 않기 (흐림 방지) */
    'img[src*="report-tk2027-"]{max-width:680px;margin-left:auto;margin-right:auto}',
    /* OT: 이야기 카드 표지가 포스터를 가리지 않게, 다운로드 버튼 글자와 그림 분리 */
    '.ot-art{padding-right:30%!important}.ot-art .ot-book{width:31%!important}',
    '.ot-body .ot-dl button[data-dl]{padding-right:calc(26% + 14px)!important}',
    /* OT: 포함 자료는 버튼이 아니라 목록 */
    '.ot-chips{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px}',
    '.ot-chips::before{content:"포함 자료";font-size:12.5px;font-weight:800;color:#6B7890;margin-right:2px}',
    '.ot-chips span{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important;cursor:default!important;font-weight:700;color:#2B3B55}',
    '.ot-chips span::before{content:"✓ ";color:#1F8A70;font-weight:900}',
    '.jb-zip{display:block;margin:6px 2px 0;font-size:12.5px;color:#6B7890;font-weight:600}',
    '.ot-dl+.jb-zip{margin-top:8px}',
    '.jb-ask{margin:12px 0 0;font-size:13.5px;color:#5A6780}.jb-ask a{font-weight:800;color:inherit}',
    /* OT 미리보기 크게 보기 */
    '.jb-zv{position:fixed;inset:0;z-index:300;background:rgba(8,18,36,.9);display:none;align-items:center;justify-content:center;padding:20px}',
    '.jb-zv.on{display:flex}.jb-zv img{max-width:min(1100px,100%);max-height:88vh;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.5)}',
    '.jb-zv button{position:absolute;top:14px;right:14px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:#12294A;font-size:26px;cursor:pointer}',
    /* 전자칠판 견적 안내 */
    '.mm-eb-note{margin:0;padding:10px 24px;background:#FFF8E6;color:#6B4E00;font-size:14px;font-weight:700;border-bottom:1px solid #F3E3B5}.mm-eb-note a{color:inherit}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'jb-ui-css'; st.textContent = css; document.head.appendChild(st);

  ready(function () {
    document.body.classList.add('pg-' + page.replace(/[^a-z0-9-]/gi, ''));

    /* 1) 하단 메뉴 더보기 */
    var dock = document.querySelector('nav.dock, .dock');
    if (dock && !dock.querySelector('.dock-more')) {
      var ITEMS = [['/support', 'support', '원운영상품', '교재·교구 포함', '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>', '#fdf0e0', '#a0611b'], ['/resources', 'resources', '자료실', '최신 동향·파트너 자료', '<path d="M4 4h4v16H4z"/><path d="M10 4h4v16h-4z"/><path d="M16.4 4.6l3.4 0.9-3.9 14.9-3.4-0.9z"/>', '#F3ECDD', '#9A7B3C'], ['/about', 'about', '대표인사말', '', '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>', '#efe9fb', '#6B4FD8']]; /* 2026-12-01 대표님 요청: 파트너 혜택·상담 문의 제외 */
      var cur = ITEMS.some(function (x) { return x[1] === page; });
      var mb = document.createElement('button'); mb.type = 'button'; mb.className = 'dock-more' + (cur ? ' on' : '');
      mb.setAttribute('aria-haspopup', 'dialog'); mb.setAttribute('aria-expanded', 'false');
      mb.innerHTML = '<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></i>더보기';
      dock.appendChild(mb);
      var sh = document.createElement('div'); sh.className = 'jb-more'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', '더보기 메뉴');
      sh.innerHTML = '<div class="jb-more-box"><b>더보기</b><div class="jb-more-grid">' + ITEMS.map(function (x) { return '<a href="' + x[0] + '"' + (x[1] === page ? ' class="on" aria-current="page"' : '') + '><span>' + x[2] + (x[3] ? '<small>' + x[3] + '</small>' : '') + '</span><i class="jb-mi" style="background:' + x[5] + '"><svg viewBox="0 0 24 24" aria-hidden="true" style="stroke:' + x[6] + '">' + x[4] + '</svg></i></a>'; }).join('') + '</div></div>';
      document.body.appendChild(sh);
      var place = function () { var dr = dock.getBoundingClientRect(), br = mb.getBoundingClientRect(); var bx = sh.querySelector('.jb-more-box'); bx.style.setProperty('--jb-more-b', Math.max(8, Math.round(window.innerHeight - dr.top + 12)) + 'px'); var w = bx.offsetWidth || 250, right = 10; var cx = window.innerWidth - right - (br.left + br.width / 2); bx.style.setProperty('--jb-more-x', Math.min(w - 20, Math.max(20, Math.round(cx))) + 'px'); };
      var openM = function (v) { if (v) place(); sh.classList.toggle('on', v); if (v) place(); mb.setAttribute('aria-expanded', v ? 'true' : 'false'); };
      window.addEventListener('resize', function () { if (sh.classList.contains('on')) place(); });
      mb.addEventListener('click', function () { openM(!sh.classList.contains('on')); });
      sh.addEventListener('click', function (e) { if (e.target === sh) openM(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sh.classList.contains('on')) openM(false); });
    }

    /* 2) 팝업 닫기 통일: Esc 와 바깥 누르기 */
    function closeTarget(t) {
      var x = t.querySelector('.seminar-close,[aria-label*="닫기"],a[class*="close"],button[class*="close"]');
      if (x) { x.click(); return; }
      history.pushState('', document.title, location.pathname + location.search);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
    function hashOverlay() {
      if (!location.hash || location.hash.length < 2) return null;
      var t; try { t = document.querySelector(location.hash); } catch (e) { return null; }
      if (!t) return null; var cs = getComputedStyle(t);
      return (cs.position === 'fixed' && cs.display !== 'none') ? t : null;
    }
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var mz = document.querySelector('.mz.on, .mz.open');
      if (mz) { var zx = mz.querySelector('.mz-x'); if (zx) { zx.click(); e.stopPropagation(); return; } }
      var mm = document.querySelector('.mm.on');
      if (mm) { var x = mm.querySelector('.mm-x'); if (x) { x.click(); e.stopPropagation(); return; } }
      var zv = document.querySelector('.jb-zv.on'); if (zv) { zv.classList.remove('on'); return; }
      var t = hashOverlay(); if (t) closeTarget(t);
    }, true);
    document.addEventListener('click', function (e) {
      var t = hashOverlay(); if (t && e.target === t) { e.preventDefault(); closeTarget(t); return; }
      var mm = e.target.classList && e.target.classList.contains('mm') && e.target.classList.contains('on') ? e.target : null;
      if (mm) { var x = mm.querySelector('.mm-x'); if (x) x.click(); }
    });

    /* 3) 2026-12-08 대표님 요청으로 해제: 영역을 눌러도 화면은 제자리 (site.js keep 처리) */
    var areaBtns = document.getElementById('areaBtns');
    if (false && areaBtns) areaBtns.addEventListener('click', function (e) {
      if (!e.target.closest('button') || window.innerWidth > 760) return;
      setTimeout(function () { var c = document.getElementById('count'); if (!c) return; var y = c.getBoundingClientRect().top + window.scrollY - 86; window.scrollTo({ top: y, behavior: 'smooth' }); }, 60);
    });

    /* 4) 휴대폰: 펼침면 카탈로그는 크게 보기로 열기 / 전자칠판 견적 안내 */
    var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
    function onModal() {
      var mm = document.querySelector('.mm.on'); if (!mm) return;
      var h = mm.querySelector('.mm-head h3'); var note = mm.querySelector('.mm-eb-note');
      var isEb = false; /* 2026-12-01 전자칠판 안내 삽입은 창 멈춤 위험으로 중지 */
      if (isEb && !note) { var head = mm.querySelector('.mm-head'); if (head) head.insertAdjacentHTML('afterend', '<p class="mm-eb-note">견적 문의: 중부산동심 <a href="tel:0519004777">051-900-4777</a> · 카탈로그 속 \'지사\'는 중부산동심을 뜻합니다.</p>'); }
      else if (!isEb && note) note.remove();
      if (window.innerWidth > 600 || !seen) return;
      var mv = mm.querySelector('.mv'); var img = mv && mv.querySelector('.mv-img');
      if (!mv || !img || seen.has(mv)) return;
      var go = function () { if (seen.has(mv) || !img.naturalWidth) return; seen.add(mv); if (img.naturalWidth > img.naturalHeight * 1.15 && mm.classList.contains('on')) { var b = mm.querySelector('.mv-big'); if (b) b.click(); } };
      if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go, { once: true });
    }
    if (window.MutationObserver) new MutationObserver(function () { onModal(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

    /* 5) OT 자료 페이지: 용량 안내, 미리보기 그림은 크게 보기만, 비밀번호 문의처 */
    if (isOT) {
      /* ZIP 용량·새 창 안내 문구는 2026-12-01 대표님 요청으로 표시하지 않음 */
      var zv = document.createElement('div'); zv.className = 'jb-zv'; zv.innerHTML = '<button type="button" aria-label="닫기">×</button><img alt="">'; document.body.appendChild(zv);
      zv.addEventListener('click', function (e) { if (e.target === zv || e.target.tagName === 'BUTTON') zv.classList.remove('on'); });
      document.querySelectorAll('.ot-thumb').forEach(function (t) { t.setAttribute('aria-label', '미리보기 크게 보기'); t.style.cursor = 'zoom-in'; });
      document.addEventListener('click', function (e) {
        var t = e.target.closest('.ot-thumb'); if (!t) return;
        e.preventDefault(); e.stopPropagation();
        var im = t.querySelector('img'); if (!im) return; zv.querySelector('img').src = im.currentSrc || im.src; zv.querySelector('img').alt = im.alt || ''; zv.classList.add('on');
      }, true);
      var gb = document.querySelector('.ot-gbox');
      if (gb && !gb.querySelector('.jb-ask')) gb.insertAdjacentHTML('beforeend', '<p class="jb-ask">비밀번호 문의: 사무실 <a href="tel:0519004777">051-900-4777</a></p>');
    }

    /* 6) 책 페이지: 이전/다음 책, 공유하기 */
    if (isBook && Array.isArray(window.MORNING_BOOKS)) {
      var now = new Date(Date.now() + 9 * 3600e3), today = now.toISOString().slice(0, 10), hr = now.getUTCHours();
      var pub = window.MORNING_BOOKS.filter(function (b) { return b.date < today || (b.date === today && hr >= 7); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      var me = page.slice(5), i = -1; pub.forEach(function (b, k) { if (b.date === me) i = k; });
      var cta = document.querySelector('.bp-cta');
      if (cta && !document.querySelector('.jb-booknav')) {
        var prev = i > 0 ? pub[i - 1] : null, next = i >= 0 && i < pub.length - 1 ? pub[i + 1] : null;
        var nv = document.createElement('nav'); nv.className = 'jb-booknav'; nv.setAttribute('aria-label', '다른 책 보기');
        nv.innerHTML = (prev ? '<a href="/book-' + prev.date + '" rel="prev">← <span>No.' + i + ' ' + prev.title + '</span></a>' : '<span></span>') +
          '<button type="button" class="sh">공유하기</button>' +
          (next ? '<a href="/book-' + next.date + '" rel="next"><span>No.' + (i + 2) + ' ' + next.title + '</span> →</a>' : '<span></span>');
        cta.parentNode.insertBefore(nv, cta);
        nv.querySelector('.sh').addEventListener('click', function () {
          var u = location.origin + location.pathname, t = document.title;
          if (navigator.share) { navigator.share({ title: t, url: u }).catch(function () {}); return; }
          var done = function () { var b = nv.querySelector('.sh'); b.textContent = '링크를 복사했어요'; setTimeout(function () { b.textContent = '공유하기'; }, 2200); };
          if (navigator.clipboard) navigator.clipboard.writeText(u).then(done, function () { prompt('링크를 복사해 주세요', u); }); else prompt('링크를 복사해 주세요', u);
        });
      }
    }
  });
})();


/* 2026-12-03 원운영데스크 (대표님 확정)
   - 위쪽 메뉴: 원운영데스크 맨 앞, 아침책방·파트너 혜택은 원운영데스크 안 분류로 이동 (홈 화면 아침책방 칸은 그대로)
   - 아래 메뉴: PC는 원운영데스크 맨 앞 / 휴대폰·태블릿은 홈 → 원운영데스크 → 프로그램 → 원내행사 → 부모교육 → 더보기 */
(function () {
  if (window.__jbDesk) return; window.__jbDesk = 1;
  var isDesk = /^\/desk(\.html)?\/?$/.test(location.pathname);
  try { var st = document.createElement('style'); st.textContent = 'nav.main a.nav-book,nav.main a[data-p="benefit"],.dock a.dock-book,.dock a[data-p="benefit"]{display:none!important}.dock a.dock-desk span{font-size:.86em;letter-spacing:-.07em;white-space:nowrap}'; document.head.appendChild(st); } catch (e) {}
  function run() {
    var nav = document.querySelector('nav.main');
    if (nav && !nav.querySelector('[data-p="desk"]')) {
      nav.querySelectorAll('a.nav-book,a[data-p="benefit"]').forEach(function (x) { x.remove(); });
      var a = document.createElement('a'); a.setAttribute('data-p', 'desk'); a.href = '/desk'; a.textContent = '원운영데스크';
      if (isDesk) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }
      nav.insertBefore(a, nav.firstElementChild);
    }
    /* 메뉴 페이지 번호 줄(.tabs): 1번 파트너 혜택 → 원운영데스크 */
    document.querySelectorAll('.tabs a[data-p="benefit"]').forEach(function (t) { t.setAttribute('data-p', 'desk'); t.href = '/desk'; t.innerHTML = '<i>1</i>원운영데스크'; });
    /* 6번 학부모 안내 → 자료실 */
    document.querySelectorAll('.tabs a[data-p="parents"]').forEach(function (t) { t.setAttribute('data-p', 'resources'); t.href = '/resources'; t.innerHTML = '<i>6</i>자료실'; t.classList.toggle('on', /^\/resources/.test(location.pathname)); });
    /* 7번 원가 제작 (2026-12-05 대표님 요청) */
    document.querySelectorAll('.tabs .wrap').forEach(function (w) { if (w.querySelector('a[data-p="wonga"]')) return; var g = document.createElement('a'); g.setAttribute('data-p', 'wonga'); g.href = '/wonga'; g.innerHTML = '<i>7</i>원가 제작'; if (/^\/wonga/.test(location.pathname)) { g.classList.add('on'); g.setAttribute('aria-current', 'page'); } w.appendChild(g); });
    /* 8번 우리원 스마트도서관 (2026-12-11 대표님 요청) */
    document.querySelectorAll('.tabs .wrap').forEach(function (w) { if (w.querySelector('a[data-p="smart-library"]')) return; var g = document.createElement('a'); g.setAttribute('data-p', 'smart-library'); g.href = '/smart-library'; g.innerHTML = '<i>8</i>우리원 스마트도서관'; if (/^\/smart-library/.test(location.pathname)) { g.classList.add('on'); g.setAttribute('aria-current', 'page'); } w.appendChild(g); });
    if (!document.getElementById('jb-tab7css')) { var cs = document.createElement('style'); cs.id = 'jb-tab7css'; cs.textContent = '.tabs a:nth-child(7) i{background:#E8590C}.tabs a.on:nth-child(7) i{background:var(--mustard)}.tabs a:nth-child(8) i{background:#2F7D4F}.tabs a.on:nth-child(8) i{background:var(--mustard)}'; document.head.appendChild(cs); }
    var d = document.querySelector('nav.dock');
    if (d && !d.querySelector('.dock-desk')) {
      var k = document.createElement('a'); k.className = 'dock-desk'; k.setAttribute('data-p', 'desk'); k.href = '/desk'; k.setAttribute('aria-label', '원운영데스크');
      k.innerHTML = '<i><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="12" rx="2"></rect><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"></path><path d="M3 12h18"></path></svg></i><span>원운영데스크</span>';
      if (isDesk) { d.querySelectorAll('a.on').forEach(function (x) { x.classList.remove('on'); }); k.classList.add('on'); k.setAttribute('aria-current', 'page'); }
      var old = d.querySelector('a.dock-book'); if (old) old.remove();
      var mq = window.matchMedia ? matchMedia('(max-width:1180px)') : null;
      var place = function () { var hm = d.querySelector('a[data-p="home"]'); if (mq && mq.matches && hm) { d.insertBefore(hm, d.firstElementChild); d.insertBefore(k, hm.nextSibling); } else { d.insertBefore(k, d.firstElementChild); } };
      place(); try { mq && mq.addEventListener('change', place); } catch (e) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 600);
})();
