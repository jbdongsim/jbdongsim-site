/* 중부산동심 방문 통계 (2026-11-29): 네이버 애널리틱스 + 구글 애널리틱스(ID 설정 시)
   내부 접속 제외: 한 번 https://jbdongsim.co.kr/?notrack=1 로 들어오면 그 기기·브라우저는 통계에서 빠짐 (?notrack=0 으로 해제) */
/* 움직이는 로고 불러오기 (모든 페이지 공통, 통계 제외와 무관) */
(function () { try { var P = document.createElement('script'); P.src = '/assets/pcview.js?v=1'; document.head.appendChild(P); } catch (e) {} })();
/* 팝업 아래 X (2026-12-04) */
(function () { try { var X = document.createElement('script'); X.src = '/assets/popup-x.js?v=6'; X.defer = true; document.head.appendChild(X); } catch (e) {} })();
/* 중부산동심 브랜드송 배경음악 - 모든 페이지 (2026-12-05) */
(function () { try { var B = document.createElement('script'); B.src = '/assets/brand-bgm.js?v=14'; B.defer = true; document.head.appendChild(B); } catch (e) {} })();
/* 홈 화면에 추가(앱처럼 바로 열기) 안내 2026-12-02 */
(function () { try { var A = document.createElement('script'); A.src = '/assets/a2hs.js?v=3'; A.defer = true; document.head.appendChild(A); } catch (e) {} })();
(function () { try { var U = document.createElement('script'); U.src = '/assets/ui.js?v=17'; document.head.appendChild(U); } catch (e) {} })();
(function () { try { var L = document.createElement('script'); L.src = '/assets/logo.js?v=11'; L.async = true; document.head.appendChild(L); } catch (e) {} })();
(function () {
  var NAVER_WA = '8c47d739786a28';
  var GA_ID = 'G-WM6P2QE5QQ'; // 구글 애널리틱스 (nyk150829@gmail.com, 계정 중부산동심)
  var off = false;
  try {
    var q = location.search;
    if (/[?&]notrack=1\b/.test(q)) localStorage.setItem('jb-notrack', '1');
    if (/[?&]notrack=0\b/.test(q)) localStorage.removeItem('jb-notrack');
    off = localStorage.getItem('jb-notrack') === '1';
  } catch (e) {}
  window.JBStats = { off: off, track: function (name, params) { if (off) return; try { if (name === 'generate_lead') name = 'qualify_lead'; /* 구글 기본 주요 이벤트(상담 신청) */ if (window.gtag && GA_ID) gtag('event', name, params || {}); } catch (e) {} } };
  if (off) { if (/[?&]notrack=1\b/.test(location.search)) window.addEventListener('load', function () { var d = document.createElement('div'); d.textContent = '이 기기는 홈페이지 통계에서 제외됩니다.'; d.style.cssText = 'position:fixed;left:50%;top:20px;transform:translateX(-50%);z-index:99999;background:#12294A;color:#fff;padding:12px 20px;border-radius:12px;font-weight:700;font-size:15px;box-shadow:0 10px 30px rgba(0,0,0,.25)'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4000); }); return; }
  function load(src, cb) { var s = document.createElement('script'); s.async = true; s.src = src; if (cb) s.onload = cb; document.head.appendChild(s); }
  // 네이버 애널리틱스
  window.wcs_add = window.wcs_add || {}; window.wcs_add['wa'] = NAVER_WA;
  load('https://wcs.pstatic.net/wcslog.js', function () { if (window.wcs) { try { window.wcs_do(); } catch (e) {} } });
  // 구글 애널리틱스
  if (GA_ID) {
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID);
    load('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
  }
  // 상담으로 이어지는 행동 기록 (전화·카카오 채널·상담 신청서 화면)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/^tel:/.test(h)) window.JBStats.track('call_click', { number: h.slice(4) });
    else if (/pf\.kakao\.com|kakao/.test(h)) window.JBStats.track('kakao_click', { link: h });
    else if (/contact/.test(h)) window.JBStats.track('contact_open', { from: location.pathname });
  }, true);
})();

/* 2026-12-07 날씨 효과(비·눈) */
(function () { try { var W = document.createElement('script'); W.src = '/assets/wx-fx.js?v=1'; W.defer = true; document.head.appendChild(W); } catch (e) {} })();
