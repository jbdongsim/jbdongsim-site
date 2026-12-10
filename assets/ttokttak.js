/* 2026-12-10 대표님 요청: 플레이닷 뚝딱블록 상세 창 (홈 상시 안내 + 원운영상품 카드 공용)
   사용: <script src="/assets/ttokttak.js?v=1" data-back="돌아갈 앵커 id"></script>, 여는 버튼은 href="#ttokttak" */
(function(){
  var me=document.currentScript, back=(me&&me.getAttribute('data-back'))||'';
  var IMG='/images/ttokttak/';
  var V=[
    {src:'https://playdot-knop-video.netlify.app/261104_knop1.mp4',poster:IMG+'thumb1.jpg',t:'영상 1 · 아이들 활동 모습',s:'19초',pos:'50% 50%'},
    {src:'https://playdot-knop-video2.netlify.app/261126_knop2.mp4',poster:IMG+'thumb2.jpg',t:'영상 2 · 제품 소개',s:'48초',pos:'50% 50%'}
  ];
  var css=''+
  '.jtt-panel{width:min(100%,900px)!important;text-align:left!important;padding:0!important;overflow:auto;background:#FFFDF7!important}'+
  '.jtt-panel .seminar-close{z-index:3}'+
  '.jtt-top{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1fr);gap:26px;align-items:center;padding:22px 26px;background:var(--ivory,#FEF4E8);border-bottom:1px solid #F1E2C6}'+
  '.jtt-hero{display:block;border-radius:18px;overflow:hidden;box-shadow:0 14px 30px -16px rgba(18,41,74,.45)}'+
  '.jtt-hero img{display:block;width:100%;height:auto;border-radius:0!important}'+
  '.jtt-eng{margin:0 0 6px;font-size:12.5px;font-weight:800;letter-spacing:.12em;color:var(--teal,#1F8A70)}'+
  '.jtt-panel h2{margin:0 0 12px!important;font-size:clamp(26px,4vw,38px)!important;font-weight:900;color:var(--navy,#12294A);letter-spacing:-.03em}'+
  '.jtt-lead{margin:0;color:var(--ink,#14233B);font-size:16px;line-height:1.65}'+
  '.jtt-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}'+
  '.jtt-tags span{padding:7px 13px;border-radius:999px;background:#fff;border:1.5px solid var(--mustard,#F5B841);color:#8A5A00;font-size:13.5px;font-weight:800}'+
  '.jtt-body{padding:8px 26px 24px}'+
  '.jtt-h{margin:22px 0 12px;font-size:18px;font-weight:900;color:var(--navy,#12294A);display:flex;align-items:center;gap:8px}'+
  '.jtt-h:before{content:"";width:6px;height:18px;border-radius:3px;background:var(--coral,#F26B4E)}'+
  '.jtt-videos{display:grid;grid-template-columns:1fr 1fr;gap:14px}'+
  '.jtt-v{position:relative;display:block;width:100%;padding:0;border:0;border-radius:16px;overflow:hidden;background:#0C1D38;cursor:pointer;aspect-ratio:16/10;text-align:left}'+
  '.jtt-v img,.jtt-v video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:0!important}'+
  '.jtt-v video{object-fit:contain;background:#000}'+
  '.jtt-v .pl{position:absolute;left:50%;top:45%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(245,184,65,.95);box-shadow:0 6px 18px rgba(0,0,0,.35)}'+
  '.jtt-v .pl:after{content:"";position:absolute;left:23px;top:17px;border-left:17px solid var(--navy,#12294A);border-top:12px solid transparent;border-bottom:12px solid transparent}'+
  '.jtt-v .cap{position:absolute;left:0;right:0;bottom:0;padding:22px 14px 11px;background:linear-gradient(transparent,rgba(12,29,56,.88));color:#fff;font-weight:800;font-size:15px}'+
  '.jtt-v .cap small{display:block;font-weight:600;font-size:12px;opacity:.85;margin-top:2px}'+
  '.jtt-v.on .pl,.jtt-v.on .cap,.jtt-v.on img{display:none}'+
  '.jtt-points{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px 18px}'+
  '.jtt-points li{position:relative;padding:9px 12px 9px 38px;background:#fff;border:1px solid var(--line,#E3E8F0);border-radius:12px;font-size:15px;line-height:1.5;color:var(--ink,#14233B)}'+
  '.jtt-points li:before{content:"✓";position:absolute;left:11px;top:9px;width:19px;height:19px;border-radius:50%;background:var(--teal,#1F8A70);color:#fff;font-size:12px;font-weight:900;line-height:19px;text-align:center}'+
  '.jtt-points b{color:var(--navy,#12294A)}'+
  '.jtt-sets{display:grid;grid-template-columns:1fr 1fr;gap:14px}'+
  '.jtt-set{border-radius:18px;padding:18px 18px 14px;background:var(--sb);border:2px solid var(--sc);position:relative}'+
  '.jtt-set h3{margin:0;font-size:21px;font-weight:900;color:var(--navy,#12294A)}'+
  '.jtt-set h3 small{margin-left:8px;font-size:13px;font-weight:800;color:var(--sc)}'+
  '.jtt-set .p{margin:6px 0 10px;font-size:15px;color:var(--muted,#5B6B82)}'+
  '.jtt-set .p b{font-size:24px;font-weight:900;color:var(--sc);margin-right:6px}'+
  '.jtt-set ul{margin:0;padding-left:18px;font-size:14px;line-height:1.6;color:var(--ink,#14233B)}'+
  '.jtt-note{margin:12px 0 0;padding:11px 14px;border-radius:12px;background:#FFF3D6;color:#6B4A00;font-size:14px;line-height:1.55}'+
  '.jtt-pics{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px;align-items:start}'+'.jtt-safe{margin:12px 0 0;font-size:13px;color:var(--muted,#5B6B82);text-align:center}'+'.jtt-photo{background:#1B6FAE!important;color:#fff!important;border-color:#1B6FAE!important}'+
  '.jtt-pics a{position:relative;display:block;border-radius:14px;overflow:hidden;border:1px solid var(--line,#E3E8F0);background:transparent}'+
  '.jtt-pics img{display:block;width:100%;height:auto;border-radius:0!important}'+
  '.jtt-pics span{position:absolute;right:10px;bottom:10px;padding:6px 11px;border-radius:999px;background:rgba(18,41,74,.85);color:#fff;font-size:12.5px;font-weight:800}'+
  '.jtt-panel .seminar-panel-actions{padding:4px 26px 24px;margin-top:6px!important}'+
  '@media(max-width:720px){.jtt-top{grid-template-columns:1fr;padding:16px;gap:16px}.jtt-hero{max-width:340px;margin:0 auto}.jtt-body{padding:4px 16px 18px}.jtt-videos,.jtt-points,.jtt-sets,.jtt-pics{grid-template-columns:1fr}.jtt-lead{font-size:15px}.jtt-panel .seminar-panel-actions{padding:4px 16px 18px}}'+
  /* 유아활동사진 사진첩 (2026-12-10) */
  '.jtt-gal{width:min(100%,980px)!important;text-align:left!important;background:#FFFDF7!important}'+
  '.jtt-gal h2{margin:4px 44px 4px 4px!important;color:var(--navy,#12294A)}'+
  '.jtt-gal .sub{margin:0 4px 14px;color:var(--muted,#5B6B82);font-size:14px}'+
  '.jtt-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}'+
  '.jtt-grid button{position:relative;padding:0;border:0;border-radius:12px;overflow:hidden;cursor:zoom-in;background:#eee;aspect-ratio:3/4}'+
  '.jtt-grid img{width:100%;height:100%;object-fit:cover;border-radius:0!important;transition:transform .25s}'+
  '.jtt-grid button:hover img{transform:scale(1.05)}'+
  '.jtt-lb{position:fixed;inset:0;z-index:1100;background:rgba(5,12,26,.94);display:none;align-items:center;justify-content:center}'+
  '.jtt-lb.on{display:flex}'+
  '.jtt-lb img{max-width:92vw;max-height:84vh;border-radius:10px!important;width:auto!important;box-shadow:0 20px 60px rgba(0,0,0,.5)}'+
  '.jtt-lb .nv{position:absolute;top:50%;width:52px;height:52px;margin-top:-26px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#12294A;font-size:28px;font-weight:900;cursor:pointer;line-height:52px}'+
  '.jtt-lb .pv{left:14px}.jtt-lb .nx{right:14px}'+
  '.jtt-lb .cl{position:absolute;top:14px;right:14px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:#12294A;font-size:26px;font-weight:900;cursor:pointer}'+
  '.jtt-lb .ct{position:absolute;bottom:16px;left:0;right:0;text-align:center;color:#fff;font-weight:800;font-size:14px}'+
  '@media(max-width:720px){.jtt-grid{grid-template-columns:repeat(3,1fr);gap:6px}.jtt-lb .nv{width:42px;height:42px;line-height:42px;font-size:22px}}'+
  /* 홈 상시 안내 줄: 뚝딱블록 사진 스킨 (2026-12-10) */
  '.tt-notice .box{position:relative;overflow:hidden;min-height:196px;display:flex;align-items:center;background:linear-gradient(90deg,#FFFDF7,#FFF6E0) padding-box,linear-gradient(90deg,#E35A53,#F3A85A,#4C8DD0) border-box!important}'+
  '.tt-notice .box::before{content:"";position:absolute;top:0;right:0;bottom:0;width:60%;background:url(/images/ttokttak/banner.jpg) center 60%/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.6) 18%,#000 34%);mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.6) 18%,#000 34%);pointer-events:none}'+
  '.tt-notice .row{position:relative;z-index:1;width:100%;grid-template-columns:auto 1fr auto!important}'+
  '.tt-notice .row>div{max-width:400px}.tt-notice h3{font-size:24px!important}'+
  '.tt-notice .row>div h3,.tt-notice .row>div p{text-shadow:0 0 6px #FFFDF7,0 0 12px #FFFDF7}'+
  '.tt-notice .row>.btn{box-shadow:0 8px 20px -8px rgba(0,0,0,.45)}'+
  '@media(max-width:760px){.tt-notice .box{display:block;min-height:0;padding-top:0!important}.tt-notice .box::before{left:0;width:100%;bottom:auto;height:150px;background-position:center 58%;-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent 100%);mask-image:linear-gradient(180deg,#000 55%,transparent 100%)}.tt-notice .row{grid-template-columns:1fr!important;gap:10px!important;padding-top:132px!important}.tt-notice .row>.tag,.tt-notice .row>.btn{justify-self:start}.tt-notice h3{font-size:20px!important}}';
  var st=document.createElement('style');st.id='ttokttak-css';st.textContent=css;document.head.appendChild(st);

  var bh=back?('#'+back):'#';
  var html=''+
  '<div class="seminar-panel jtt-panel"><a class="seminar-close" href="'+bh+'" aria-label="뚝딱블록 안내 닫기">×</a>'+
  '<div class="jtt-top"><a class="jtt-hero" href="'+IMG+'main.jpg" target="_blank" rel="noopener" aria-label="뚝딱블록 이미지 크게 보기"><img src="'+IMG+'main.jpg" alt="뚝딱블록 펠트 조각으로 만든 비행기, 기린, 코끼리, 바이크" width="854" height="1280" loading="lazy" decoding="async"></a>'+
  '<div><p class="jtt-eng">PLAYDOT · STEAM CREATIVE BLOCK</p><h2>뚝딱블록</h2>'+
  '<p class="jtt-lead">부드러운 펠트 조각을 아이들이 직접 연결하고 조립하며 다양한 작품을 완성해 보는 STEAM 창의 조립 교구입니다. 어린이집·유치원 수업과 자유놀이에 알맞습니다.</p>'+
  '<div class="jtt-tags"><span>해외 수상 이력</span><span>STEAM 교육 연계</span><span>친환경 소재</span><span>KC 안전 확인</span></div></div></div>'+
  '<div class="jtt-body">'+
  '<p class="jtt-h">제품 영상 보기</p><div class="jtt-videos">'+
  V.map(function(v,i){return '<div class="jtt-v" role="button" tabindex="0" aria-label="'+v.t+' 재생" data-i="'+i+'"><img src="'+v.poster+'" alt="" loading="lazy" decoding="async" style="object-position:'+v.pos+'"><span class="pl" aria-hidden="true"></span><span class="cap">'+v.t+'<small>'+v.s+' · 누르면 바로 재생</small></span></div>';}).join('')+
  '</div>'+
  '<p class="jtt-h">기관 수업에 좋은 이유</p><ul class="jtt-points">'+
  '<li><b>부드러운 펠트 소재</b>의 창의 조립 교구입니다.</li>'+
  '<li>복잡한 준비 없이 <b>바로 수업</b>에 쓸 수 있습니다.</li>'+
  '<li>활동 사진 공유가 좋은 <b>창의 수업 콘텐츠</b>입니다.</li>'+
  '<li>기관에 비치해 두고 <b>반복해서 쓰는 교구</b>입니다.</li>'+
  '<li><b>수업·자유놀이·특강·원내 창의놀이</b>까지 활용할 수 있습니다.</li>'+
  '<li><b>해외 5개국 토이 어워드</b> 수상 이력, KC 안전 확인과 친환경 소재를 갖췄습니다.</li></ul>'+
  '<p class="jtt-h">수업 규모에 맞춰 고르는 구성</p><div class="jtt-sets">'+
  '<div class="jtt-set" style="--sc:#E0603F;--sb:#FFF1EC"><h3>플러스<small>180pcs · 4세트</small></h3><p class="p"><b>400,000원</b>정가</p><ul><li>펠트블록 약 180조각 · 활동카드(2D) 7장 · 상상카드 30장 · QR카드 1장 · 스토리지 박스</li><li>4세트: 바이크, 비행기, 기린, 낙타&amp;코끼리</li><li>소규모·입문용 · 박스 45×30×27cm</li></ul></div>'+
  '<div class="jtt-set" style="--sc:#3B82C4;--sb:#EAF3FC"><h3>메가<small>360pcs · 9세트</small></h3><p class="p"><b>750,000원</b>정가</p><ul><li>펠트블록 약 360조각 · 활동카드(2D) 7장 · 상상카드 30장 · QR카드 1장 · 스토리지 박스</li><li>9세트: 바이크, 비행기, 기린, 낙타&amp;코끼리, 새, 트랙터, 헬리콥터, 거북이, 잠자리</li><li>단체수업·기관 비치용 · 박스 49×31×25cm</li></ul></div></div>'+
  '<p class="jtt-note">두 구성 모두 활동카드·상상카드·QR카드가 들어 있고, QR카드로 조립 영상과 설명서를 볼 수 있습니다. 기관 수량과 조건은 문의해 주세요.</p>'+
  '<div class="jtt-pics"><a href="'+IMG+'why.jpg" target="_blank" rel="noopener"><img src="'+IMG+'why.jpg" alt="뚝딱블록이 기관 수업에 좋은 이유와 수상 이력" loading="lazy" decoding="async"><span>수상 이력 크게 보기</span></a><a href="'+IMG+'set.jpg" target="_blank" rel="noopener"><img src="'+IMG+'set.jpg" alt="뚝딱블록 구성 안내, 플러스 정가 400,000원, 메가 정가 750,000원" loading="lazy" decoding="async"><span>구성 안내 크게 보기</span></a></div><p class="jtt-safe">KC 자율안전확인 신고필증 CB067R1517-3001 · 3세 이하 사용 금지, 입에 넣지 마세요.</p>'+
  '</div>'+
  '<div class="seminar-panel-actions"><a class="btn jtt-photo" href="#ttokttak-photos">유아활동사진 보기</a><a class="btn btn-yellow" href="/contact?area=%EC%9B%90%20%EC%9A%B4%EC%98%81%20%EC%A7%80%EC%9B%90#quick-contact">뚝딱블록 문의하기</a><a class="btn btn-line" href="'+bh+'">닫기</a></div>'+
  '</div>';
  function mount(){
    if(document.getElementById('ttokttak'))return;
    var ov=document.createElement('div');ov.id='ttokttak';ov.className='seminar-overlay gift-overlay';
    ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','플레이닷 뚝딱블록 자세히 보기');
    ov.innerHTML=html;document.body.appendChild(ov);
    ov.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('.jtt-v');
      if(b&&!b.classList.contains('on')){var v=V[+b.getAttribute('data-i')];b.classList.add('on');
        var vd=document.createElement('video');vd.src=v.src;vd.poster=v.poster;vd.controls=true;vd.autoplay=true;vd.playsInline=true;vd.setAttribute('playsinline','');b.appendChild(vd);try{vd.play()}catch(_){};return;}
      if(e.target===ov){location.hash=bh;}
    });
    ov.addEventListener('keydown',function(e){var b=e.target.classList&&e.target.classList.contains('jtt-v')&&!e.target.classList.contains('on');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click();}});
    function stopV(){if(location.hash!=='#ttokttak')ov.querySelectorAll('video').forEach(function(x){try{x.pause()}catch(_){}});}
    window.addEventListener('hashchange',stopV);
    var N=28,P=function(i,t){return IMG+'album/ws'+(i<9?'0':'')+(i+1)+(t?'-t':'')+'.jpg'};
    var g=document.createElement('div');g.id='ttokttak-photos';g.className='seminar-overlay gift-overlay';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-label','뚝딱블록 유아활동사진');
    var gh='<div class="seminar-panel jtt-gal"><a class="seminar-close" href="#ttokttak" aria-label="사진첩 닫기">×</a><h2>뚝딱블록 유아활동사진</h2><p class="sub">플레이닷 뚝딱블록(KNOP KNOP) STEAM 워크숍 활동 모습 · '+N+'장 · 사진을 누르면 크게 보입니다.</p><div class="jtt-grid">';
    for(var k=0;k<N;k++)gh+='<button type="button" data-k="'+k+'" aria-label="활동사진 '+(k+1)+' 크게 보기"><img src="'+P(k,1)+'" alt="뚝딱블록 유아 활동사진 '+(k+1)+'" loading="lazy" decoding="async"></button>';
    gh+='</div><div class="seminar-panel-actions"><a class="btn btn-line" href="#ttokttak">뚝딱블록 안내로 돌아가기</a></div></div>';
    g.innerHTML=gh;document.body.appendChild(g);
    var lb=document.createElement('div');lb.className='jtt-lb';lb.innerHTML='<button type="button" class="cl" aria-label="닫기">×</button><button type="button" class="nv pv" aria-label="이전 사진">‹</button><img alt=""><button type="button" class="nv nx" aria-label="다음 사진">›</button><p class="ct"></p>';document.body.appendChild(lb);
    var cur=0,li=lb.querySelector('img'),lc=lb.querySelector('.ct');
    function show(k){cur=(k+N)%N;li.src=P(cur,0);li.alt='뚝딱블록 유아 활동사진 '+(cur+1);lc.textContent=(cur+1)+' / '+N;lb.classList.add('on');}
    g.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.jtt-grid button');if(b){show(+b.getAttribute('data-k'));return;}if(e.target===g)location.hash='#ttokttak';});
    lb.addEventListener('click',function(e){var t=e.target;if(t.classList.contains('pv'))show(cur-1);else if(t.classList.contains('nx'))show(cur+1);else if(t.classList.contains('cl')||t===lb)lb.classList.remove('on');});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape'){lb.classList.remove('on');e.stopPropagation();}else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);},true);
    var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1));});
    window.addEventListener('hashchange',function(){if(location.hash!=='#ttokttak-photos')lb.classList.remove('on')});
    if(location.hash==='#ttokttak'||location.hash==='#ttokttak-photos'){var h=location.hash;history.replaceState(null,'',location.pathname+location.search);location.hash=h;}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
