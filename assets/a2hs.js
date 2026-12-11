/* 홈 화면에 추가(앱처럼 바로 열기) 안내 - 2026-12-02 */
(function(){
if (/\/finance/.test(location.pathname)) return;
var d=document,h=d.head,ua=navigator.userAgent;
function addLink(rel,href,extra){if(d.querySelector('link[rel="'+rel+'"]'))return;var l=d.createElement('link');l.rel=rel;l.href=href;if(extra)for(var k in extra)l.setAttribute(k,extra[k]);h.appendChild(l)}
function addMeta(n,c){if(d.querySelector('meta[name="'+n+'"]'))return;var m=d.createElement('meta');m.name=n;m.content=c;h.appendChild(m)}
addLink('manifest','/manifest.webmanifest');addLink('apple-touch-icon','/assets/icon-180.png');
addMeta('apple-mobile-web-app-capable','yes');addMeta('mobile-web-app-capable','yes');addMeta('apple-mobile-web-app-title','중부산동심');addMeta('apple-mobile-web-app-status-bar-style','default');
if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(function(){})})}
var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/Android/i.test(ua),mobile=ios||android,
kakao=/KAKAOTALK/i.test(ua),naver=/NAVER\(inapp/i.test(ua),inapp=kakao||naver||/Instagram|FBAN|FBAV|Line\/|DaumApps|BAND\//i.test(ua),samsung=/SamsungBrowser/i.test(ua),
sa=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true,dp=null;
addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e});
addEventListener('appinstalled',function(){try{localStorage.setItem('jbA2hsDone','1')}catch(e){}var b=d.getElementById('jbA2');if(b)b.hidden=true});
if(sa){d.documentElement.classList.add('is-app');return}
var css='.jba2{position:fixed;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:350;display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #14213D;border-radius:20px;padding:10px 8px 10px 12px;box-shadow:0 18px 40px -14px rgba(10,18,36,.55);max-width:520px;margin:0 auto;font-family:inherit;animation:jba2in .35s ease}'
+'.jba2[hidden]{display:none}@keyframes jba2in{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}'
+'.jba2 img{width:46px;height:46px;border-radius:12px;flex:none}.jba2 .t{flex:1;min-width:0}.jba2 .t b{display:block;font-size:16px;color:#14213D;letter-spacing:-.03em;white-space:nowrap}.jba2 .t span{display:block;font-size:12.5px;color:#4A5568;line-height:1.35;margin-top:2px;word-break:keep-all}'
+'.jba2 .go{flex:none;border:0;border-radius:14px;background:#F5B841;color:#14213D;font:inherit;font-weight:800;font-size:14.5px;padding:11px 13px;cursor:pointer;position:relative;white-space:nowrap}'
+'.jba2 .go::after{content:"👆";position:absolute;right:-6px;bottom:-16px;font-size:24px;animation:jba2tap 1.4s ease-in-out infinite;pointer-events:none}@keyframes jba2tap{0%,100%{transform:translate(0,0)}50%{transform:translate(-4px,-5px)}}'
+'.jba2 .x{flex:none;border:0;background:none;color:#64748B;font-size:22px;line-height:1;padding:6px;cursor:pointer}'
+'.jba2m{position:fixed;inset:0;z-index:360;background:rgba(10,18,36,.55);display:flex;align-items:flex-end;justify-content:center;padding:16px}.jba2m[hidden]{display:none}'
+'.jba2m .box{background:#fff;border-radius:22px;padding:22px 20px 18px;width:min(100%,460px);margin-bottom:env(safe-area-inset-bottom);font-family:inherit}'
+'.jba2m h3{margin:0 0 6px;font-size:20px;color:#14213D}.jba2m p{margin:0 0 12px;color:#4A5568;font-size:14.5px;line-height:1.6}.jba2m ol{margin:0 0 16px;padding-left:22px;color:#14213D;font-size:15.5px;line-height:1.8}.jba2m ol b{color:#1E8A5A}'
+'.jba2m .btns{display:flex;gap:8px}.jba2m .btns a,.jba2m .btns button{flex:1;border:0;border-radius:14px;padding:13px;font:inherit;font-weight:800;font-size:15.5px;text-align:center;text-decoration:none;cursor:pointer}.jba2m .ok{background:#14213D;color:#fff}.jba2m .cr{background:#F5B841;color:#14213D}';
var st=d.createElement('style');st.textContent=css;h.appendChild(st);
function steps(){
 if(inapp){ if(android) return ['지금은 '+(kakao?'카카오톡':naver?'네이버':'앱')+' 안의 화면이라 바로 추가할 수 없어요.',['아래 <b>크롬으로 열기</b>를 누르세요','크롬에서 다시 나오는 <b>추가하기</b>를 누르면 끝']];
   return ['지금은 '+(kakao?'카카오톡':naver?'네이버':'앱')+' 안의 화면이라 바로 추가할 수 없어요.',[kakao?'오른쪽 아래 <b>⋯ (더보기)</b>를 누르세요':'오른쪽 아래(또는 위) <b>⋯ 메뉴</b>를 누르세요','<b>Safari로 열기</b> (또는 다른 브라우저로 열기)를 고르세요','Safari 아래쪽 <b>공유 버튼(□↑)</b> → <b>홈 화면에 추가</b>']]; }
 if(ios) return ['아이폰은 Safari에서 세 번만 누르면 됩니다.',['화면 아래(아이패드는 위)의 <b>공유 버튼(□↑)</b>을 누르세요','메뉴를 올려 <b>홈 화면에 추가</b>를 고르세요','오른쪽 위 <b>추가</b>를 누르면 홈 화면에 중부산동심 아이콘이 생겨요']];
 if(samsung) return ['삼성 인터넷에서 이렇게 추가하세요.',['아래쪽 <b>≡ 메뉴</b>를 누르세요','<b>현재 페이지 추가</b> → <b>홈 화면</b>을 고르세요','<b>추가</b>를 누르면 끝']];
 return ['크롬에서 이렇게 추가하세요.',['오른쪽 위 <b>⋮ 메뉴</b>를 누르세요','<b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 고르세요','<b>설치(추가)</b>를 누르면 끝']];
}
function guide(){var g=steps(),m=d.getElementById('jbA2m');m.querySelector('p').textContent=g[0];m.querySelector('ol').innerHTML=g[1].map(function(s){return '<li>'+s+'</li>'}).join('');var cr=m.querySelector('.cr');if(inapp&&android){cr.hidden=false;cr.href='intent://'+location.host+location.pathname+'?a2hs=1#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(location.href)+';end'}else cr.hidden=true;m.hidden=false}
function build(){
 var b=d.createElement('div');b.className='jba2';b.id='jbA2';b.hidden=true;b.setAttribute('role','dialog');b.setAttribute('aria-label','홈 화면에 추가');
 b.innerHTML='<img src="/assets/icon-192.png" alt=""><div class="t"><b>앱처럼 바로 열기</b><span>홈 화면에 중부산동심을 추가하세요</span></div><button type="button" class="go">추가하기</button><button type="button" class="x" aria-label="닫기">✕</button>';
 var m=d.createElement('div');m.className='jba2m';m.id='jbA2m';m.hidden=true;m.innerHTML='<div class="box" role="dialog" aria-modal="true"><h3>홈 화면에 추가하기</h3><p></p><ol></ol><div class="btns"><a class="cr" hidden>크롬으로 열기</a><button type="button" class="ok">확인</button></div></div>';
 d.body.appendChild(b);d.body.appendChild(m);
 b.querySelector('.go').onclick=function(){if(dp){dp.prompt();dp.userChoice.then(function(r){if(r.outcome==='accepted'){b.hidden=true;try{localStorage.setItem('jbA2hsDone','1')}catch(e){}}dp=null})}else guide()};
 b.querySelector('.x').onclick=function(){b.hidden=true;try{localStorage.setItem('jbA2hsX',Date.now())}catch(e){}};
 m.onclick=function(e){if(e.target===m||e.target.classList.contains('ok'))m.hidden=true};
 window.JBA2HS={open:function(){b.hidden=false},guide:guide};
 var x=0;try{x=+localStorage.getItem('jbA2hsX')||0;if(localStorage.getItem('jbA2hsDone'))x=Date.now()}catch(e){}
 var force=/[?&]a2hs=1/.test(location.search);
 /* 2026-12-11 대표님 요청: 첫 방문 때 아래에 뜨던 '앱처럼 바로 열기(홈 화면 추가)' 안내 삭제 → 자동으로 띄우지 않음 */
 if(mobile&&force)setTimeout(function(){b.hidden=false},300);
}
if(d.body)build();else d.addEventListener('DOMContentLoaded',build);
})();
