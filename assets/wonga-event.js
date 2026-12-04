/* 2026-12-04 2027 협약원 대상 무료 원가 만들기 프로젝트 - 홈 첫 화면 팝업
   - 한 화면에 들어가는 크기(스크롤 없음), 손 모양 '자세히 보기' 버튼 → 안내 페이지(/wonga)로 이동
   - LIVE=false 동안은 주소에 ?wonga=1 이 있을 때만 보임 (대표님 최종 확인용) */
(function(){
  if (window.__wongaEv) return; window.__wongaEv = 1;
  var LIVE = false;
  var force = /[?&]wonga=1/.test(location.search);
  if (!LIVE && !force) return;
  var KEY = 'jb-wonga-hide', today = new Date(Date.now() + 9*3600e3).toISOString().slice(0,10);
  if (!force) { try { if (localStorage.getItem(KEY) === today) return; } catch(e){} }
  var css = '.wg-ov{position:fixed;inset:0;z-index:9000;background:rgba(3,17,56,.6);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px)}'+
  '.wg-box{position:relative;width:min(400px,100%,calc((100vh - 190px)*0.8));background:#0b1b4a;border-radius:20px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.45);animation:wgIn .3s ease}'+
  '@keyframes wgIn{from{transform:translateY(14px) scale(.97);opacity:0}to{transform:none;opacity:1}}'+
  '.wg-box a.wg-img{display:block;line-height:0}.wg-box img{display:block;width:100%;height:auto;aspect-ratio:4/5}'+
  '.wg-act{padding:14px 16px 6px;background:#0b1b4a;text-align:center}'+
  '.wg-go{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;background:#FEBE3E;color:#031138;font:900 clamp(15px,4.4vw,17px)/1.2 Pretendard,system-ui,sans-serif;white-space:nowrap;text-decoration:none;padding:14px 12px;border-radius:14px;box-shadow:0 8px 20px rgba(254,190,62,.35);letter-spacing:-.4px}'+
  '.wg-go:hover{background:#ffcd5c}.wg-go .hand{font-size:22px;display:inline-block;animation:wgTap 1.1s ease-in-out infinite}'+
  '@keyframes wgTap{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px) rotate(-8deg)}}'+
  '.wg-foot{display:flex;justify-content:space-between;align-items:center;padding:8px 16px 12px;background:#0b1b4a}'+
  '.wg-foot button{letter-spacing:0;background:none;border:0;color:#c9d3f2;font:600 13.5px Pretendard,system-ui,sans-serif;cursor:pointer;padding:6px 2px}'+
  '.wg-x{position:absolute;top:10px;right:10px;z-index:3;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.95);color:#031138;font:700 22px/40px system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var ov = document.createElement('div'); ov.className = 'wg-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','2027 협약원 대상 무료 원가 만들기 프로젝트');
  ov.innerHTML = '<div class="wg-box"><button type="button" class="wg-x" aria-label="닫기">×</button>'+
    '<a class="wg-img" href="/wonga"><img src="/images/event/wonga-cover.jpg?v=2" alt="2027 협약 감사 이벤트 - 우리 원 원가 만들기 프로젝트. 중부산동심과 2027년 협약을 맺어 주시는 원에 원하시는 노랫말과 리듬으로 우리 원만의 원가를 무료로 만들어 드립니다."></a>'+
    '<div class="wg-act"><a class="wg-go" href="/wonga"><span class="hand">👆</span>원가 만들기 자세히 보기</a></div>'+
    '<div class="wg-foot"><button type="button" class="wg-hide">오늘 하루 보지 않기</button><button type="button" class="wg-cl">닫기</button></div></div>';
  function close(){ ov.remove(); document.documentElement.style.overflow = ''; }
  ov.addEventListener('click', function(e){
    if (e.target === ov || e.target.closest('.wg-x') || e.target.closest('.wg-cl')) return close();
    if (e.target.closest('.wg-hide')) { try { localStorage.setItem(KEY, today); } catch(_){} return close(); }
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov.isConnected) close(); });
  function show(){ document.body.appendChild(ov); document.documentElement.style.overflow = 'hidden'; }
  if (document.readyState === 'complete') setTimeout(show, 500); else addEventListener('load', function(){ setTimeout(show, 500); });
})();
