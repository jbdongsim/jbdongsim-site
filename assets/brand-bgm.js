/* 2026-12-05 대표님 요청: 홈에 들어오면 중부산동심 브랜드송 '함께해요 중부산동심'이 배경음악으로 잔잔하게 흐르고,
   왼쪽 아래 버튼으로 언제든 끄고 켤 수 있음 (끈 상태는 이 기기에 기억 → 다음 방문에도 꺼진 채로)
   - 브라우저가 소리 자동재생을 막으면, 화면을 처음 누르는 순간부터 재생
   - 다른 음악·영상(아침책방 음악, 제품영상 등)이 나오면 잠시 멈췄다가, 끝나면 다시 이어서 재생 */
(function(){
  if (window.__jbBrandBgm) return; window.__jbBrandBgm = 1;
  /* 2026-12-05: 홈페이지 모든 메뉴에서 이어서 재생 (재무관리 화면 제외). 페이지를 옮겨도 듣던 위치부터 이어짐 */
  if (/^\/finance/.test(location.pathname) || document.body && document.body.getAttribute('data-page')==='finance') return;
  var TK='jb-bbgm-t-'+((function(){var m=new Date(Date.now()+9*3600e3).getUTCMonth()+1;return (m===12||m<=2)?'w':'s';})());
  /* 2026-12-05: 12~2월(겨울)은 겨울 편곡 브랜드송, 3~11월은 원래 봄 브랜드송 (한국 시간 기준 자동 전환) */
  var MON = new Date(Date.now()+9*3600e3).getUTCMonth()+1, WINTER = (MON===12 || MON<=2);
  var KEY='jb-brandbgm', SRC = WINTER ? '/assets/jbdongsim-brandsong-winter2.mp3?v=1' : '/assets/jbdongsim-brandsong.mp3?v=1', VOL=0.32;
  var off=false; try{ off = localStorage.getItem(KEY)==='off'; }catch(e){}
  var a=new Audio(); a.src=SRC; a.loop=true; a.preload='auto'; a.volume=VOL; a.setAttribute('data-brandbgm','1');
  try{ var sv=parseFloat(sessionStorage.getItem(TK)); if(sv>0){ a.addEventListener('loadedmetadata', function(){ if(sv < (a.duration||9999)-1) a.currentTime=sv; }, {once:true}); } }catch(e){}
  function saveT(){ try{ if(!isNaN(a.currentTime)) sessionStorage.setItem(TK, String(a.currentTime)); }catch(e){} }
  setInterval(function(){ if(!a.paused) saveT(); }, 1500);
  var yielded=false, waiting=false;
  var css='.jb-bbgm{position:fixed;left:14px;z-index:8500;display:flex;align-items:center;gap:8px;border:1.5px solid rgba(3,17,56,.14);background:rgba(255,255,255,.95);backdrop-filter:blur(6px);color:#031138;border-radius:999px;padding:7px 14px 7px 10px;font:800 13px/1 "Pretendard Variable",Pretendard,system-ui,sans-serif;box-shadow:0 6px 18px rgba(3,17,56,.16);cursor:pointer;transition:transform .2s}'+
  '.jb-bbgm:hover{transform:translateY(-2px)}.jb-bbgm .eq{display:inline-flex;align-items:flex-end;gap:2px;width:18px;height:14px}'+
  '.jb-bbgm .eq i{display:block;width:3px;height:4px;background:#E8590C;border-radius:2px}'+
  '.jb-bbgm.on .eq i{animation:jbEq .9s ease-in-out infinite}.jb-bbgm.on .eq i:nth-child(2){animation-delay:.2s}.jb-bbgm.on .eq i:nth-child(3){animation-delay:.4s}.jb-bbgm.on .eq i:nth-child(4){animation-delay:.1s}'+
  '@keyframes jbEq{0%,100%{height:4px}50%{height:14px}}'+
  '.jb-bbgm .st{font-weight:900;color:#9aa3b5;margin-left:2px}.jb-bbgm.on .st{color:#11735A}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var b=document.createElement('button'); b.type='button'; b.className='jb-bbgm';
  b.innerHTML='<span class="eq"><i></i><i></i><i></i><i></i></span><span>브랜드송</span><span class="st">OFF</span>';
  function ui(){ var on=!a.paused; b.classList.toggle('on', on); b.querySelector('.st').textContent = on ? 'ON' : (off ? 'OFF' : '▶'); b.setAttribute('aria-label', on ? '브랜드송 배경음악 끄기' : '브랜드송 배경음악 켜기'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  function place(){ var d=document.querySelector('nav.dock'), bt=16; if(d){ var r=d.getBoundingClientRect(); if(r.height && getComputedStyle(d).display!=='none') bt=Math.max(16, innerHeight - r.top + 12); } b.style.bottom=bt+'px'; }
  function others(){ return [].slice.call(document.querySelectorAll('audio,video')).some(function(m){ return m!==a && !m.paused && !m.muted && !m.ended; }); }
  function play(){ if(off || others()) return; var p=a.play(); if(p&&p.catch) p.catch(function(){ wait(); }); }
  function wait(){ if(waiting) return; waiting=true; var go=function(e){ if(e && e.target && e.target.closest && e.target.closest('.jb-bbgm')) return; rm(); waiting=false; play(); }; var rm=function(){ ['pointerdown','keydown','touchend'].forEach(function(t){ removeEventListener(t,go,true); }); }; ['pointerdown','keydown','touchend'].forEach(function(t){ addEventListener(t,go,true); }); }
  b.addEventListener('click', function(){ if(a.paused){ off=false; try{localStorage.removeItem(KEY);}catch(e){} yielded=false; var p=a.play(); if(p&&p.catch) p.catch(function(){}); } else { off=true; try{localStorage.setItem(KEY,'off');}catch(e){} a.pause(); } ui(); });
  a.addEventListener('play', ui); a.addEventListener('pause', ui);
  document.addEventListener('play', function(e){ if(document.hidden){ try{ e.target.pause(); }catch(_){} return; } var m=e.target; if(m!==a && m.tagName && !m.muted){ if(!a.paused){ yielded=true; a.pause(); } } }, true);
  var resumeT; function maybeResume(){ clearTimeout(resumeT); resumeT=setTimeout(function(){ if(yielded && !off && !others()){ yielded=false; play(); } }, 600); }
  document.addEventListener('pause', function(e){ if(e.target!==a) maybeResume(); }, true);
  document.addEventListener('ended', function(e){ if(e.target!==a) maybeResume(); }, true);
  /* 2026-12-05: 휴대폰에서 앱을 닫거나 다른 앱·탭으로 가면 멈추고, 다시 돌아오면 이어서 재생 */
  var hidP=false;
  function stopAll(){ if(!a.paused){ hidP=true; a.pause(); } [].slice.call(document.querySelectorAll('audio,video')).forEach(function(m){ if(m!==a && !m.paused){ try{ m.pause(); }catch(e){} } }); }
  document.addEventListener('visibilitychange', function(){ if(document.hidden){ stopAll(); } else if(hidP){ hidP=false; if(!off) play(); } });
  document.addEventListener('freeze', stopAll);
  addEventListener('pagehide', function(){ saveT(); stopAll(); });
  addEventListener('beforeunload', saveT);
  addEventListener('blur', function(){ setTimeout(function(){ if(document.hidden) stopAll(); }, 300); });
  function start(){ document.body.appendChild(b); place(); ui(); addEventListener('resize', place); setTimeout(place, 1200); if(!off) play(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
