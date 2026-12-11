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
  /* 2026-12-09 대표님 요청: 휴대폰이 진동·무음(음소거) 모드면 브랜드송이 안 나오고, 벨소리 모드일 때만 나오게
     - 아이폰(iOS 17 이상, 사파리): 오디오 세션을 'ambient'로 두면 옆면 무음 스위치를 따름 → 무음이면 소리 안 남
     - 다른 영상·음악을 직접 틀 때는 'auto'로 돌려 그 소리는 정상으로 나오게
     - 안드로이드·PC는 웹에서 벨소리/진동 상태를 알 수 있는 방법이 없음(브라우저 제한) */
  function amb(on){ try{ if(navigator.audioSession) navigator.audioSession.type = on ? 'ambient' : 'auto'; }catch(e){} }
  amb(true);
  var a=new Audio(); a.src=SRC; a.loop=true; a.preload='none'; /* 2026-12-08 점검: 재생할 때만 노래 파일을 받음(첫 화면 데이터 1.6MB 절약) */ a.volume=VOL; a.setAttribute('data-brandbgm','1');
  /* 2026-12-06 대표님 요청: 메뉴를 옮길 때 끊김을 줄임
     - 떠나는 순간 위치와 시각을 함께 저장 → 새 페이지에서는 흐른 시간만큼 앞으로 이어서 재생(같은 소절 반복 없음)
     - 떠날 때 짧게 줄이고, 새 페이지에서 부드럽게 키움(페이드) / 페이지가 그려지기 전에 바로 재생 시작 */
  var resumed=false;
  try{ var raw=sessionStorage.getItem(TK), sv=0, sat=0, sp=0; if(raw){ if(raw.charAt(0)==='{'){ var o=JSON.parse(raw); sv=+o.t||0; sat=+o.at||0; sp=+o.p||0; } else sv=parseFloat(raw)||0; }
    if(sv>0){ resumed=true; a.volume=0; a.addEventListener('loadedmetadata', function(){ var d=a.duration||0, el=(sat && Date.now()-sat<60000 && !sp) ? (Date.now()-sat)/1000 : 0, t=sv+el; if(d){ t=t%d; } if(!d || t < d-0.3) a.currentTime=t; }, {once:true}); } }catch(e){}
  function saveT(){ try{ if(!isNaN(a.currentTime)) sessionStorage.setItem(TK, JSON.stringify({t:a.currentTime, at:Date.now(), p:a.paused?1:0})); }catch(e){} }
  setInterval(function(){ if(!a.paused) saveT(); }, 500);
  var fadeT; function fadeTo(v, ms){ clearInterval(fadeT); var s=a.volume, n=Math.max(1, Math.round(ms/40)), i=0; fadeT=setInterval(function(){ i++; a.volume=Math.max(0, Math.min(1, s+(v-s)*i/n)); if(i>=n) clearInterval(fadeT); }, 40); }
  a.addEventListener('playing', function(){ if(a.volume<VOL*0.9) fadeTo(VOL, resumed ? 700 : 300); });
  /* 사이트 안 링크를 누르는 순간: 위치 저장 + 짧게 소리 줄이기 (이동은 막지 않음) */
  addEventListener('click', function(e){ var l=e.target && e.target.closest && e.target.closest('a[href]'); if(!l || e.defaultPrevented || l.target==='_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return; var u; try{ u=new URL(l.href, location.href); }catch(_){ return; } if(u.origin!==location.origin || (u.pathname===location.pathname && u.hash)) return; saveT(); if(!a.paused) fadeTo(0.06, 160); }, true);
  var yielded=false, waiting=false;
  var css='.jb-bbgm{position:fixed;right:14px;z-index:8500;display:flex;align-items:center;gap:8px;border:1.5px solid rgba(3,17,56,.14);background:rgba(255,255,255,.95);backdrop-filter:blur(6px);color:#031138;border-radius:999px;padding:7px 14px 7px 10px;font:800 13px/1 "Pretendard Variable",Pretendard,system-ui,sans-serif;box-shadow:0 6px 18px rgba(3,17,56,.16);cursor:pointer;transition:transform .2s}'+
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
  function play(){ if(off || others()) return; amb(true); var p=a.play(); if(p&&p.catch) p.catch(function(){ wait(); }); }
  function wait(){ if(waiting) return; waiting=true; var go=function(e){ if(e && e.target && e.target.closest && e.target.closest('.jb-bbgm')) return; rm(); waiting=false; play(); }; var rm=function(){ ['pointerdown','keydown','touchend'].forEach(function(t){ removeEventListener(t,go,true); }); }; ['pointerdown','keydown','touchend'].forEach(function(t){ addEventListener(t,go,true); }); }
  b.addEventListener('click', function(){ if(a.paused){ off=false; try{localStorage.removeItem(KEY);}catch(e){} yielded=false; amb(true); var p=a.play(); if(p&&p.catch) p.catch(function(){}); } else { off=true; try{localStorage.setItem(KEY,'off');}catch(e){} a.pause(); } ui(); });
  a.addEventListener('play', ui); a.addEventListener('pause', ui);
  document.addEventListener('play', function(e){ if(document.hidden){ try{ e.target.pause(); }catch(_){} return; } var m=e.target; if(m!==a && m.tagName && !m.muted){ amb(false); if(!a.paused){ yielded=true; a.pause(); } } }, true);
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

  /* 2026-12-07 대표님 요청: 카탈로그·영상·사진 등 팝업이 열리면 브랜드송 버튼을 숨겨 팝업 버튼과 겹치지 않게 (음악은 그대로) */
  function modalOpen(){ var bd=document.body; if(!bd) return false; if (/(^|\s)[\w-]+-lock(\s|$)/.test(bd.className)) return true; if (document.querySelector('dialog[open]')) return true; var vw=innerWidth, vh=innerHeight, ks=bd.children; for (var i=0;i<ks.length;i++){ var e=ks[i]; if (e===b || e.matches('nav.dock,header,script,style,.jb-bbgm')) continue; var s=getComputedStyle(e); if (s.position!=='fixed' || s.display==='none' || s.visibility==='hidden' || +s.opacity===0) continue; var r=e.getBoundingClientRect(); if (r.width*r.height > vw*vh*0.55 && (parseInt(s.zIndex,10)||0) >= 50) return true; } return false; }
  /* 2026-12-07 대표님 요청: 원내행사 등 팝업 안에서 유튜브·드라이브 영상이 열리면 브랜드송을 멈추고, 팝업을 닫으면 다시 이어서 재생 */
  function mediaOpen(){ var fs=document.querySelectorAll('iframe'); for (var i=0;i<fs.length;i++){ var f=fs[i], r=f.getBoundingClientRect(); if (r.width>120 && r.height>80 && /youtube|youtu\.be|vimeo|drive\.google|tv\.naver|tiktok|instagram/.test(f.src||'')) return true; } return false; }
  /* 2026-12-11 대표님 요청: 어느 화면이든 영상이 나오면 브랜드송 자동 중지 (팝업이 아닌 본문 영상 포함)
     - 눌러서 재생하는 유튜브(자동재생 주소)나, 사용자가 직접 눌러 재생한 영상 창이 화면에 보이는 동안 멈춤
     - 영상 창을 닫거나 화면 밖으로 내리면 다시 이어서 재생 */
  var VRE=/youtube|youtu\.be|vimeo|drive\.google|tv\.naver|tiktok|instagram|kakao|play-tv|naver\.com\/v/;
  var touched=[];
  function onScreen(f){ if(!f.isConnected) return false; var r=f.getBoundingClientRect(); if(r.width<=120 || r.height<=80) return false; if(r.bottom<=0 || r.top>=innerHeight || r.right<=0 || r.left>=innerWidth) return false; var s=getComputedStyle(f); return s.display!=='none' && s.visibility!=='hidden'; }
  function framePlaying(){ var fs=document.querySelectorAll('iframe'); for (var i=0;i<fs.length;i++){ var f=fs[i], u=f.src||''; if(!VRE.test(u) || !onScreen(f)) continue; if(/[?&]autoplay=1/.test(u) && !/[?&]mute=1/.test(u)) return true; if(touched.indexOf(f)>=0) return true; } return false; }
  /* 본문에 박혀 있는 영상은 사용자가 그 창을 누르면(초점이 영상 창으로 넘어감) 재생으로 봄 */
  addEventListener('blur', function(){ setTimeout(function(){ var f=document.activeElement; if(f && f.tagName==='IFRAME' && VRE.test(f.src||'') && touched.indexOf(f)<0){ touched.push(f); if(!a.paused){ amb(false); mPaused=true; a.pause(); } } }, 0); });
  var mPaused=false;
  /* 음소거로 시작한 영상의 소리를 켜면(소리 켜기 버튼) 브랜드송 멈춤 */
  document.addEventListener('volumechange', function(e){ var t=e.target; if (t===a || !t.tagName) return; if (!t.muted && !t.paused && t.volume>0) { amb(false); if(!a.paused){ yielded=true; a.pause(); } } }, true);
  setInterval(function(){ var m=modalOpen(); var want = m ? 'none' : ''; if (b.style.display !== want) b.style.display = want;
    touched=touched.filter(function(f){ return f.isConnected; });
    var md = (m && (mediaOpen() || others())) || framePlaying();
    if (md) { amb(false); if (!a.paused) { mPaused=true; a.pause(); } }
    else if (mPaused) { mPaused=false; if (!off && !others()) play(); }
    else if (!m && yielded && !off && !document.hidden && !others()) { yielded=false; play(); }
  }, 400);
  function start(){ document.body.appendChild(b); place(); ui(); addEventListener('resize', place); setTimeout(place, 1200); if(!off && a.paused) play(); }
  /* 버튼은 화면이 준비되면 붙이고, 소리는 기다리지 않고 바로 시작 */
  if(!off) play();
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
