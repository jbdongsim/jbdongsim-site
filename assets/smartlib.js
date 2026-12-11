/* 2026-12-11 대표님 요청: 우리원 스마트도서관 홈 상시 안내 + 상세 창 (뚝딱블록과 같은 방식)
   사용: <script src="/assets/smartlib.js?v=1" data-back="smartlib-notice"></script>, 여는 버튼은 href="#smartlib" */
(function(){
  var me=document.currentScript, back=(me&&me.getAttribute('data-back'))||'';
  var IMG='/images/notes/', YT='yfWQgajB1F0';
  var css=''+
  '.jsl-panel{width:min(100%,900px)!important;text-align:left!important;padding:0!important;overflow:auto;background:#FBFAF4!important}'+
  '.jsl-panel .seminar-close{z-index:3}'+
  '.jsl-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:26px;align-items:center;padding:22px 26px;background:linear-gradient(135deg,#EEF5EC,#F4EEF8);border-bottom:1px solid #E1E8DC}'+
  '.jsl-hero{display:block;border-radius:18px;overflow:hidden;box-shadow:0 14px 30px -16px rgba(18,41,74,.45)}'+
  '.jsl-hero img{display:block;width:100%;height:auto;border-radius:0!important}'+
  '.jsl-eng{margin:0 0 6px;font-size:12.5px;font-weight:800;letter-spacing:.12em;color:#2F6B45}'+
  '.jsl-panel h2{margin:0 0 12px!important;font-size:clamp(26px,4vw,36px)!important;font-weight:900;color:var(--navy,#12294A);letter-spacing:-.03em}'+
  '.jsl-lead{margin:0;color:var(--ink,#14233B);font-size:16px;line-height:1.65}'+
  '.jsl-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}'+
  '.jsl-tags span{padding:7px 13px;border-radius:999px;background:#fff;border:1.5px solid #6FA27E;color:#2F5C3D;font-size:13.5px;font-weight:800}'+
  '.jsl-body{padding:8px 26px 24px}'+
  '.jsl-h{margin:22px 0 12px;font-size:18px;font-weight:900;color:var(--navy,#12294A);display:flex;align-items:center;gap:8px}'+
  '.jsl-h:before{content:"";width:6px;height:18px;border-radius:3px;background:#3E7B52}'+
  '.jsl-v{position:relative;display:block;width:100%;padding:0;border:0;border-radius:16px;overflow:hidden;background:#0C1D38;cursor:pointer;aspect-ratio:16/9}'+
  '.jsl-v img,.jsl-v iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;border-radius:0!important}'+
  '.jsl-v .pl{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(245,184,65,.95);box-shadow:0 6px 18px rgba(0,0,0,.35)}'+
  '.jsl-v .pl:after{content:"";position:absolute;left:25px;top:19px;border-left:19px solid var(--navy,#12294A);border-top:13px solid transparent;border-bottom:13px solid transparent}'+
  '.jsl-v .cap{position:absolute;left:0;right:0;bottom:0;padding:22px 14px 11px;background:linear-gradient(transparent,rgba(12,29,56,.88));color:#fff;font-weight:800;font-size:15px;text-align:left}'+
  '.jsl-v .cap small{display:block;font-weight:600;font-size:12px;opacity:.85;margin-top:2px}'+
  '.jsl-v.on .pl,.jsl-v.on .cap,.jsl-v.on img{display:none}'+
  '.jsl-feat{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}'+
  '.jsl-f{background:#fff;border:1px solid var(--line,#E3E8F0);border-radius:16px;overflow:hidden}'+
  '.jsl-f .ph{background:#F1EFE6;height:190px;overflow:hidden}'+
  '.jsl-f .ph img{display:block;width:100%;height:auto;border-radius:0!important}'+
  '.jsl-f div.t{padding:12px 14px 14px}'+
  '.jsl-f b{display:block;font-size:16px;font-weight:900;color:#2F5C3D;margin-bottom:4px}'+
  '.jsl-f p{margin:0;font-size:14px;line-height:1.55;color:var(--ink,#14233B)}'+
  '.jsl-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}'+
  '.jsl-steps li{background:#fff;border:1px solid var(--line,#E3E8F0);border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45}'+
  '.jsl-steps li b{display:block;color:#3E7B52;font-size:12.5px;font-weight:900;letter-spacing:.04em}'+
  '.jsl-note{margin:14px 0 0;padding:11px 14px;border-radius:12px;background:#EEF5EC;color:#2F5C3D;font-size:13.5px;line-height:1.55}'+
  '.jsl-panel .seminar-panel-actions{padding:4px 26px 24px;margin-top:6px!important}'+
  '.jsl-go{background:#3E7B52!important;color:#fff!important;border-color:#3E7B52!important}'+
  '@media(max-width:720px){.jsl-top{grid-template-columns:1fr;padding:16px;gap:16px}.jsl-body{padding:4px 16px 18px}.jsl-feat{grid-template-columns:1fr}.jsl-f .ph{height:170px}.jsl-steps{grid-template-columns:1fr 1fr}.jsl-lead{font-size:15px}.jsl-panel .seminar-panel-actions{padding:4px 16px 18px}}'+
  /* 홈 상시 안내 줄: 스마트도서관 사진 스킨 */
  '.sl-notice .box{position:relative;overflow:hidden;min-height:196px;display:flex;align-items:center;background:linear-gradient(90deg,#FBFAF4,#EEF5EC) padding-box,linear-gradient(90deg,#3E7B52,#9CC48E,#B79AD6) border-box!important}'+
  '.sl-notice .box::before{content:"";position:absolute;top:0;right:0;bottom:0;width:60%;background:url(/images/notes/sl-banner.jpg) 72% 55%/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.6) 18%,#000 34%);mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.6) 18%,#000 34%);pointer-events:none}'+
  '.sl-notice .row{position:relative;z-index:1;width:100%;grid-template-columns:auto 1fr auto!important}'+
  '.sl-notice .row>div{max-width:420px}.sl-notice h3{font-size:24px!important}'+
  '.sl-notice .row>div h3,.sl-notice .row>div p{text-shadow:0 0 6px #FBFAF4,0 0 12px #FBFAF4}'+
  '.sl-notice .row>.btn{box-shadow:0 8px 20px -8px rgba(0,0,0,.45)}'+
  '@media(max-width:760px){.sl-notice .box{display:block;min-height:0;padding-top:0!important}.sl-notice .box::before{left:0;width:100%;bottom:auto;height:150px;background-position:center 50%;-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent 100%);mask-image:linear-gradient(180deg,#000 55%,transparent 100%)}.sl-notice .row{grid-template-columns:1fr!important;gap:10px!important;padding-top:132px!important}.sl-notice .row>.tag,.sl-notice .row>.btn{justify-self:start}.sl-notice h3{font-size:20px!important}}';
  var st=document.createElement('style');st.id='smartlib-css';st.textContent=css;document.head.appendChild(st);
  var bh=back?('#'+back):'#';
  var html=''+
  '<div class="seminar-panel jsl-panel"><a class="seminar-close" href="'+bh+'" aria-label="스마트도서관 안내 닫기">×</a>'+
  '<div class="jsl-top"><a class="jsl-hero" href="/smart-library"><img src="'+IMG+'note-lib1.jpg" alt="우리 원 책장, 독서 성장 리포트, 집에서 이어 읽기 화면(예시)" width="1536" height="1024" loading="lazy" decoding="async"></a>'+
  '<div><p class="jsl-eng">SMART LIBRARY · 영근 책나무</p><h2>우리원 스마트도서관</h2>'+
  '<p class="jsl-lead">원에 있는 그림책을 등록하고, 아이들이 빌려 가고, 집에서 읽은 이야기가 모여 <b>아이별 독서 성장 리포트</b>가 됩니다. 특별한 장비 없이 휴대폰·태블릿으로 시작합니다.</p>'+
  '<div class="jsl-tags"><span>얼굴·목소리 저장 안 함</span><span>앱 설치 없음</span><span>바코드 대여·반납</span><span>독서 성장 리포트</span></div></div></div>'+
  '<div class="jsl-body">'+
  '<p class="jsl-h">홍보영상 보기</p>'+
  '<div class="jsl-v" role="button" tabindex="0" aria-label="영근 책나무 홍보영상 재생"><img src="https://i.ytimg.com/vi/'+YT+'/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="pl" aria-hidden="true"></span><span class="cap">영근 책나무 홍보영상<small>약 1분 50초 · 누르면 바로 재생</small></span></div>'+
  '<p class="jsl-h">세 가지로 정리됩니다</p><div class="jsl-feat">'+
  '<div class="jsl-f"><div class="ph"><img src="'+IMG+'sl-shelf.jpg" alt="우리 원 책장 화면(예시)" loading="lazy" decoding="async"></div><div class="t"><b>01 우리 원 책장</b><p>바코드를 찍으면 제목·표지가 자동으로. 6개 분야 책장과 대여 상태를 한눈에.</p></div></div>'+
  '<div class="jsl-f"><div class="ph"><img src="'+IMG+'sl-report.jpg" alt="독서 성장 리포트 화면(예시)" loading="lazy" decoding="async"></div><div class="t"><b>02 독서 성장 리포트</b><p>읽은 책이 나뭇잎이 되어 아이의 책나무가 자랍니다. 누리과정 연계 관찰글까지.</p></div></div>'+
  '<div class="jsl-f"><div class="ph"><img src="'+IMG+'sl-home.jpg" alt="부모님 휴대폰 화면(예시)" loading="lazy" decoding="async"></div><div class="t"><b>03 집에서 이어 읽기</b><p>아이별 링크로 부모님 휴대폰에서 바로. 아이의 말과 그림을 기록합니다.</p></div></div>'+
  '</div>'+
  '<p class="jsl-h">이렇게 시작합니다</p><ol class="jsl-steps"><li><b>STEP 1</b>도입 상담</li><li><b>STEP 2</b>우리 원 책 등록</li><li><b>STEP 3</b>대여 시작</li><li><b>STEP 4</b>아이별 리포트</li></ol>'+
  '<p class="jsl-note"><b>2027년 3월 정식 운영 · 기본 월 30,000원(서버 운영비), 원 상황에 따라 무료 지원 가능.</b> 지금 체험 원을 모집하고 있습니다.<br>화면은 예시이며 아이 이름과 기록은 실제가 아닙니다. 관찰글은 실제 서비스에서 AI가 기록을 바탕으로 초안을 쓰고, 선생님이 확인·수정합니다.</p>'+
  '</div>'+
  '<div class="seminar-panel-actions"><a class="btn jsl-go" href="/smart-library">자세히 보기</a><a class="btn btn-yellow" href="/contact?area=%EC%9A%B0%EB%A6%AC%EC%9B%90%20%EC%8A%A4%EB%A7%88%ED%8A%B8%EB%8F%84%EC%84%9C%EA%B4%80#quick-contact">도입 문의하기</a><a class="btn btn-line" href="'+bh+'">닫기</a></div>'+
  '</div>';
  function mount(){
    if(document.getElementById('smartlib'))return;
    var ov=document.createElement('div');ov.id='smartlib';ov.className='seminar-overlay gift-overlay';
    ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','우리원 스마트도서관 자세히 보기');
    ov.innerHTML=html;document.body.appendChild(ov);
    ov.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('.jsl-v');
      if(b&&!b.classList.contains('on')){b.classList.add('on');var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+YT+'?autoplay=1&rel=0&playsinline=1';f.title='영근 책나무 홍보영상';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.setAttribute('allowfullscreen','');b.appendChild(f);return;}
      if(e.target===ov){location.hash=bh;}
    });
    ov.addEventListener('keydown',function(e){var t=e.target;if(t.classList&&t.classList.contains('jsl-v')&&!t.classList.contains('on')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.click();}});
    window.addEventListener('hashchange',function(){if(location.hash!=='#smartlib'){var b=ov.querySelector('.jsl-v.on');if(b){var f=b.querySelector('iframe');if(f)f.remove();b.classList.remove('on');}}});
    if(location.hash==='#smartlib'){history.replaceState(null,'',location.pathname+location.search);location.hash='#smartlib';}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
