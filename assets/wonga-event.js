/* 2026-12-04 2027 협약원 대상 무료 원가 만들기 프로젝트 (홈 이벤트 바)
   - 홈 첫 화면 아래 눈에 띄는 바 → 누르면 세부 안내(이미지) 창 + 샘플 BGM(중부산동심 자체 제작)
   - LIVE=false 동안은 주소에 ?wonga=1 이 있을 때만 보임 (대표님 최종 확인용) */
(function(){
  if (window.__wongaEv) return; window.__wongaEv = 1;
  var LIVE = false;
  if (!LIVE && !/[?&]wonga=1/.test(location.search)) return;
  var IMG = '/images/event/', V = '?v=1';
  /* 샘플 음악: Pixabay 무료 음원(상업적 사용 가능, 출처 표기 불필요). 확인 기간에는 ?bgm=1~4 로 골라 듣기 */
  var BG = (location.search.match(/[?&]bgm=(\d)/)||[])[1] || '1'; var MP3 = '/assets/wonga-bgm-' + BG + '.mp3?v=1';
  var css = '.wg-bar{position:relative;display:block;margin:22px auto 6px;width:min(1180px,calc(100% - 32px));border:0;padding:0;cursor:pointer;border-radius:22px;overflow:hidden;text-align:left;font-family:Pretendard,GmarketSans,system-ui,sans-serif;background:linear-gradient(100deg,#ff5a5f 0%,#ff8a3d 38%,#FEBE3E 100%);box-shadow:0 14px 34px rgba(255,90,95,.32);animation:wgBob 3s ease-in-out infinite}'+
  '.notice-stack .wg-bar{width:100%;margin:0 0 18px}'+
  '@keyframes wgBob{50%{transform:translateY(-3px)}}'+
  '.wg-bar:before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.45) 45%,transparent 60%);transform:translateX(-100%);animation:wgShine 3.2s ease-in-out infinite}'+
  '@keyframes wgShine{60%,100%{transform:translateX(100%)}}'+
  '.wg-in{position:relative;display:flex;align-items:center;gap:18px;padding:16px 22px}'+
  '.wg-ic{flex:0 0 auto;width:58px;height:58px;border-radius:50%;background:#031138;color:#FEBE3E;display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 0 0 4px rgba(255,255,255,.6)}'+
  '.wg-tx{flex:1;min-width:0}.wg-tx small{display:inline-block;background:#031138;color:#FEBE3E;font-weight:900;font-size:13px;padding:4px 10px;border-radius:999px;margin-bottom:6px;letter-spacing:-.2px}'+
  '.wg-tx b{display:block;color:#031138;font-weight:900;font-size:clamp(17px,2.4vw,26px);line-height:1.25;letter-spacing:-.6px}'+
  '.wg-go{flex:0 0 auto;background:#031138;color:#fff;font-weight:900;font-size:15px;padding:12px 18px;border-radius:999px;white-space:nowrap}'+
  '.wg-nt{position:absolute;color:rgba(3,17,56,.22);font-size:34px;font-weight:900;pointer-events:none}'+
  '.wg-tx small{white-space:nowrap}'+
  '@media(max-width:640px){.wg-bar{width:100%!important;box-sizing:border-box}.wg-in{flex-wrap:wrap;gap:10px;padding:14px 16px;text-align:center;justify-content:center}.wg-ic{display:none}.wg-tx{flex:1 1 100%}.wg-tx b{font-size:19px;word-break:keep-all}.wg-go{flex:1 1 100%;text-align:center;font-size:15px;padding:11px 12px}.wg-tx small{font-size:12px}.wg-nt{display:none}}'+
  '.wg-ov{position:fixed;inset:0;z-index:9000;background:rgba(3,17,56,.62);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px)}'+
  '.wg-box{position:relative;width:min(560px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.45);animation:wgIn .3s ease}'+
  '@keyframes wgIn{from{transform:translateY(16px) scale(.97);opacity:0}to{transform:none;opacity:1}}'+
  '.wg-scroll{overflow:auto;-webkit-overflow-scrolling:touch;flex:1;min-height:0;background:#f6f8fc}.wg-scroll img{display:block;width:100%;height:auto}'+
  '.wg-foot{display:flex;justify-content:center;align-items:center;gap:10px;background:#031138;padding:12px 14px}'+
  '.wg-call{display:inline-flex;align-items:center;gap:8px;background:#FEBE3E;color:#031138;font:900 17px/1 Pretendard,system-ui,sans-serif;text-decoration:none;padding:13px 20px;border-radius:999px}'+
  '.wg-x{position:absolute;top:10px;right:10px;z-index:3;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.95);color:#031138;font:700 24px/42px system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}'+
  '.wg-snd{position:absolute;top:10px;left:10px;z-index:3;width:42px;height:42px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:rgba(3,17,56,.8);color:#FEBE3E;font:900 20px/38px system-ui;padding:0;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}.wg-snd.on{animation:wgPulse 1.2s ease-in-out infinite}@keyframes wgPulse{50%{transform:scale(1.1)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var bar = document.createElement('button'); bar.type = 'button'; bar.className = 'wg-bar'; bar.setAttribute('aria-label','2027 협약원 대상 무료 원가 만들기 프로젝트 자세히 보기');
  bar.innerHTML = '<span class="wg-nt" style="right:170px;top:6px">♪</span><span class="wg-nt" style="right:240px;bottom:2px;font-size:26px">♫</span><span class="wg-in"><span class="wg-ic">♬</span><span class="wg-tx"><small>2027 협약 감사 이벤트</small><b>2027 협약원 대상 무료 원가 만들기 프로젝트</b></span><span class="wg-go">자세히 보기 ▶</span></span>';
  var au = new Audio(MP3); au.loop = true; au.volume = 0.55; au.preload = 'none'; var playing = false, ov = null, snd = null;
  function setSnd(){ if (!snd) return; snd.textContent = playing ? '♫' : '🔇'; snd.classList.toggle('on', playing); snd.title = playing ? '샘플 음악 끄기' : '샘플 음악 듣기'; snd.setAttribute('aria-label', snd.title); }
  function play(){ try { document.querySelectorAll('audio').forEach(function(a){ if (a !== au && !a.paused) a.pause(); }); } catch(e){} var p = au.play(); if (p && p.then) p.then(function(){ playing = true; setSnd(); }).catch(function(){ playing = false; setSnd(); }); }
  function stop(){ au.pause(); playing = false; setSnd(); }
  function close(){ stop(); if (ov) ov.remove(); ov = null; document.documentElement.style.overflow = ''; }
  function open(){
    ov = document.createElement('div'); ov.className = 'wg-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','무료 원가 만들기 프로젝트 안내');
    var pick = LIVE ? '' : '<div style="position:absolute;left:60px;top:16px;z-index:3;display:flex;gap:4px">' + [1,2,3,4].map(function(n){ return '<button type="button" class="wg-pick" data-n="'+n+'" style="border:0;border-radius:999px;padding:6px 9px;font:800 12px Pretendard,system-ui;cursor:pointer;background:'+(String(n)===BG?'#FEBE3E':'rgba(3,17,56,.8)')+';color:'+(String(n)===BG?'#031138':'#fff')+'">♪'+n+'</button>'; }).join('') + '</div>';
    ov.innerHTML = '<div class="wg-box">' + pick + '<button type="button" class="wg-snd">🔇</button><button type="button" class="wg-x" aria-label="닫기">×</button><div class="wg-scroll"><img src="'+IMG+'wonga-detail.jpg'+V+'" alt="2027 협약원 대상 무료 원가 만들기 프로젝트 안내: 대상 2027학년도 중부산동심 협약 유치원·어린이집, 원하시는 노랫말과 리듬으로 원가 무료 제작, 신청-노랫말 전달-샘플 확인-수정·완성 순서, 문의 노영근 대표 010-3752-2699"></div><div class="wg-foot"><a class="wg-call" href="tel:01037522699">📞 노영근 대표 010-3752-2699</a></div></div>';
    snd = ov.querySelector('.wg-snd');
    ov.addEventListener('click', function(e){ if (e.target === ov || e.target.closest('.wg-x')) return close(); if (e.target.closest('.wg-snd')) return playing ? stop() : play(); var pk = e.target.closest('.wg-pick'); if (pk) { BG = pk.dataset.n; stop(); au.src = '/assets/wonga-bgm-' + BG + '.mp3?v=1'; ov.querySelectorAll('.wg-pick').forEach(function(b){ var on = b.dataset.n === BG; b.style.background = on ? '#FEBE3E' : 'rgba(3,17,56,.8)'; b.style.color = on ? '#031138' : '#fff'; }); play(); } });
    document.body.appendChild(ov); document.documentElement.style.overflow = 'hidden'; setSnd(); play();
  }
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov) close(); });
  bar.addEventListener('click', open);
  function place(){ var ns = document.querySelector('.home-hero .notice-stack'); if (ns) { ns.insertBefore(bar, ns.firstChild); if (/[?&]wonga=open/.test(location.search)) open(); return; } var h = document.querySelector('.home-hero'); if (h && h.parentNode) h.parentNode.insertBefore(bar, h.nextSibling); else { var m = document.querySelector('main') || document.body; m.insertBefore(bar, m.firstChild); } if (/[?&]wonga=open/.test(location.search)) open(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
})();
