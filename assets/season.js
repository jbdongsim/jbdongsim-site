/* 중부산동심 계절 배경 (2026-11-28 대표님 요청, 12-01 OT자료 페이지 포함)
   - ~2026-12-31: 크리스마스(빨강 배경·눈·트리 조명·반짝이는 별) - 첫 화면, 각 메뉴 페이지 머리, 맨 아래 연락처(푸터)
   - 2027-01-01 ~ 2027-02-28: 홋카이도 설원(하얀 겨울 하늘·눈·설산·눈 덮인 마을)
   - 2027-03-01부터: 원래 파란 배경
   - 2026-12-06 대표님 요청으로 매년 자동 반복(연도 고정 없음):
     12/1~12/25 크리스마스 · 12/26~12/31 송구영신(불꽃놀이) · 1/1~1/5 근하신년(해돋이) · 1/6~2/말 홋카이도 설원 실사 · 3/1부터 원래 파란 배경
   - 2026-12-07: 설원은 1/6~1/31, 2월~11월은 월별 스킨(?season=m02~m11), 맨 아래 연락처 칸도 스킨 사진
   - 미리보기: 주소 뒤에 ?season=xmas / ?season=yearend / ?season=newyear / ?season=winter / ?season=m02~m11 / ?season=off */
(function () {
  /* 2026-12-06 대표님 요청: 2027-01-01 0시 ~ 01-05 근하신년 새해 스킨 (부산 해돋이 실사 AI 사진 · 금색 근하신년 · 꽃가루)
     미리보기: ?season=newyear */
  (function () {
    var d0 = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10), q0 = null;
    try { q0 = new URLSearchParams(location.search).get('season'); } catch (e) {}
    var md0 = d0.slice(5), Y0 = +d0.slice(0, 4);
    /* 2026-12-10 대표님 지시(수정): 송구영신 12/26 0시~12/31 23:59 (기존 12/28), 이전: 2026-12-07 지시 12/28~12/31, 근하신년 1/1~1/5, 설 연휴(2027-02-05~02-09)에도 근하신년 */
    var SEOL = { 2027: ['02-05', '02-09'] }[Y0], seol = !!(SEOL && md0 >= SEOL[0] && md0 <= SEOL[1]);
    var mode = q0 === 'newyear' || q0 === 'yearend' ? q0 : (q0 ? null : ((md0 >= '01-01' && md0 <= '01-05') || seol ? 'newyear' : (md0 >= '12-26' ? 'yearend' : null)));
    if (!mode) return;
    window.__jbNewYear = true;
    if (seol && !q0) window.__jbSeollal = true;
    var NY = mode === 'newyear', yN = NY ? Y0 : Y0 + 1;
    if (q0 === 'newyear' && md0 >= '12-01') yN = Y0 + 1;
    var GAN = '갑을병정무기경신임계', JI = '자축인묘진사오미신유술해', gj = GAN.charAt(((yN - 4) % 10 + 10) % 10) + JI.charAt(((yN - 4) % 12 + 12) % 12) + '년';
    var BG = NY ? '/images/season/ny-sunrise.jpg?v=1' : '/images/season/yearend-fireworks.jpg?v=1', BASE = NY ? 'linear-gradient(#1b1c4b,#15163a)' : 'linear-gradient(#0c1033,#0a0d2a)';
    /* 2026-12-07 대표님 지시: 1월 근하신년은 '2027 정미년' 없이, 설 연휴(2월) 근하신년에는 그대로 */
    var BADGE = NY ? (seol ? '<b>謹賀新年</b>' + yN + ' ' + gj + ' · 새해 복 많이 받으세요' : '<b>謹賀新年</b>새해 복 많이 받으세요') : '<b>送舊迎新</b>' + (yN - 1) + '년 감사했습니다 · ' + yN + '년에도 함께해요';
    var SEAL = NY ? '근하신년<small>' + yN + '</small>' : '송구영신<small>' + (yN - 1) + ' → ' + yN + '</small>';
    var H = '.home-hero,.phero,.ot-hero:not(.ot-photo)';
    var css = H.split(',').map(function (s) { return s + '{position:relative;overflow:hidden;background:url(' + BG + ') right top/auto 720px no-repeat,' + BASE + '!important}'; }).join('') +
      H.split(',').map(function (s) { return s + '::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,20,60,.88) 0%,rgba(14,20,60,.62) 38%,rgba(14,20,60,0) 70%);z-index:1;pointer-events:none}'; }).join('') +
      '.home-hero>*,.phero>*,.ot-hero>*{position:relative;z-index:2}' +
      '.home-hero .hero-art,.phero .phero-art{visibility:hidden}' +
      '.home-hero h1,.phero h1,.phero h2,.home-hero .lead,.home-hero p,.phero p,.phero .lead,.home-hero .sub,.phero .sub{color:#fff!important}' +
      '.home-hero h1 em,.phero h1 em{color:#F7C948!important}' +
      '.home-hero .eyebrow,.phero .eyebrow{color:#F7C948!important}.home-hero .eyebrow::before,.phero .eyebrow::before{background:#F7C948!important}' +
      '.home-hero .btn-ghost,.phero .btn-ghost{color:#fff!important;border-color:rgba(255,255,255,.5)!important;background:rgba(255,255,255,.1)!important}' +
      /* 2026-12-10 대표님 지시: 스킨이 바뀌면 하단(연락처 칸)도 카테고리·휴대폰까지 모두 메인 하단과 같게 */ 'html:root body:not(#_x) footer>.tn-layer{display:none!important}' + 'html:root body:not(#_x) footer{background:linear-gradient(rgba(14,18,52,.80),rgba(10,13,40,.90)),url(' + BG + ') ' + (NY ? '80%' : '75%') + ' center/cover no-repeat,#12163c!important}' /* 2026-12-07 대표님 요청: 맨 아래 연락처 칸도 스킨 사진으로 */ +
      '.ny-badge{display:inline-flex;align-items:center;gap:12px;margin:0 0 18px;padding:8px 18px 8px 10px;border:1px solid rgba(247,201,72,.55);border-radius:999px;background:rgba(10,14,45,.45);color:#FBE7A6;font-size:15px;font-weight:700;letter-spacing:.02em;position:relative;z-index:2}' +
      '.ny-badge b{font-family:"Nanum Myeongjo","Batang","Noto Serif KR",serif;font-size:22px;color:#F7C948;letter-spacing:.18em;font-weight:800}' +
      '.ny-seal{position:absolute;right:3.5%;top:7%;z-index:2;writing-mode:vertical-rl;font-family:"Nanum Myeongjo","Batang","Noto Serif KR",serif;font-size:52px;font-weight:800;letter-spacing:.12em;color:#FFE7A8;text-shadow:0 2px 18px rgba(255,170,60,.65),0 0 2px rgba(0,0,0,.4);pointer-events:none}' +
      '.ny-seal small{display:block;font-size:20px;letter-spacing:.3em;margin-top:14px;color:#fff}' +
      '.ny-spark{position:absolute;top:-20px;z-index:2;border-radius:2px;pointer-events:none;animation:nyFall linear infinite}' +
      '@keyframes nyFall{to{transform:translateY(1300px) rotate(540deg)}}' +
      '@media(max-width:900px){.ny-seal{display:none}}' +
      '@media(max-width:1180px){' + H.split(',').map(function (s) { return s; }).join(',') + '{background-size:auto 560px!important;background-position:' + (NY ? '88%' : '72%') + ' top!important}}' /* 2026-12-06 대표님 요청: 휴대폰·태블릿 근하신년은 떠오르는 해가 화면 안에 보이도록 */ +
      '@media(max-width:680px){.ny-badge{font-size:12.5px;gap:8px;padding:6px 12px 6px 8px}.ny-badge b{font-size:17px}}' +
      '@media(prefers-reduced-motion:reduce){.ny-spark{display:none}}';
    var st = document.createElement('style'); st.id = 'season-style'; st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    var go = function () {
      var small = window.innerWidth < 700;
      document.querySelectorAll(H).forEach(function (h, idx) {
        var ey = h.querySelector('.eyebrow');
        if (ey && !h.querySelector('.ny-badge')) { var b = document.createElement('div'); b.className = 'ny-badge'; b.innerHTML = BADGE; ey.parentNode.insertBefore(b, ey); }
        if (idx === 0) { var s = document.createElement('div'); s.className = 'ny-seal'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = SEAL; h.appendChild(s); }
        var cols = ['#F7C948', '#FFE08A', '#E8A33A', '#FFFFFF', '#F28C8C'], n = small ? 16 : 36;
        for (var i = 0; i < n; i++) { var p = document.createElement('i'); p.className = 'ny-spark'; p.setAttribute('aria-hidden', 'true'); var z = 4 + Math.random() * 6; p.style.cssText = 'left:' + (Math.random() * 100) + '%;background:' + cols[i % cols.length] + ';opacity:' + (.55 + Math.random() * .45).toFixed(2) + ';width:' + z.toFixed(1) + 'px;height:' + (z * .6).toFixed(1) + 'px;animation-duration:' + (7 + Math.random() * 8).toFixed(1) + 's;animation-delay:-' + (Math.random() * 12).toFixed(1) + 's'; h.appendChild(p); }
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  })();

  /* 2026-12-07 대표님 요청: 2월~11월 월별 스킨 (실사 AI 사진, 매년 자동) · 오른쪽 날씨 사진은 숨김 · 맨 아래 연락처 칸도 같은 사진
     미리보기: ?season=m02 ~ ?season=m11 */
  (function () {
    var d1 = new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 10), q1 = null;
    try { q1 = new URLSearchParams(location.search).get('season'); } catch (e) {}
    var C = { m02: ['#C8283C', '#B4283C'], m03: ['#E0569B', '#C9437F'], m04: ['#E0569B', '#C9437F'], m05: ['#E25C3A', '#CD5032'], m06: ['#6254BE', '#5448AC'], m07: ['#0080BE', '#0074B0'], m08: ['#00948A', '#008078'], m09: ['#C83C8C', '#B2327A'], m10: ['#D2541E', '#BC481C'], m11: ['#BA8000', '#A67000'] };
    var key = q1 ? (C[q1] ? q1 : null) : ((d1 >= '02-01' && d1 <= '11-30') ? 'm' + d1.slice(0, 2) : null);
    if (!key || !C[key]) return;
    if (!q1 && window.__jbSeollal) return; /* 설 연휴에는 근하신년 */
    window.__jbNewYear = true;
    var IMG = '/images/season/skin-' + key + '.jpg?v=1', EM = C[key][0], EY = C[key][1];
    var css =
      '.home-hero,.phero{position:relative;overflow:hidden;background:url(' + IMG + ') right top/auto 760px no-repeat,linear-gradient(#ecf2fa,#ffffff)!important}' +
      '.home-hero::before,.phero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.86) 0%,rgba(255,255,255,.58) 36%,rgba(255,255,255,0) 64%);z-index:1;pointer-events:none}' +
      '.home-hero>*,.phero>*{position:relative;z-index:2}' +
      '.home-hero .hero-art,.phero .phero-art{visibility:hidden}' +
      '.home-hero h1,.phero h1,.phero h2{color:#12294A!important}.home-hero h1 em,.phero h1 em{color:' + EM + '!important}' +
      '.home-hero .eyebrow,.phero .eyebrow,.phero .kicker{color:' + EY + '!important}.home-hero .eyebrow::before,.phero .eyebrow::before{background:' + EY + '!important}' +
      '.home-hero .sub,.home-hero p,.phero p,.phero .sub,.phero .lead{color:#3E4F69!important}' +
      '.home-hero .btn-ghost,.phero .btn-ghost{color:#12294A!important;border-color:rgba(18,41,74,.4)!important;background:rgba(255,255,255,.75)!important}' +
      '.home-hero .who,.home-hero .who *{color:#12294A}.home-hero .who a{background:rgba(255,255,255,.75)!important;border-color:rgba(18,41,74,.18)!important}' +
      'html:root body:not(#_x) footer>.tn-layer{display:none!important}' + 'html:root body:not(#_x) footer{background:linear-gradient(rgba(16,28,58,.82),rgba(12,22,48,.92)),url(' + IMG + ') 70% center/cover no-repeat,#14304F!important}' +
      '@media(max-width:1180px){.home-hero,.phero{background-size:auto 560px!important;background-position:70% top!important}}';
    var st = document.createElement('style'); st.id = 'season-style'; st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  })();
  if (window.__jbNewYear) return;
  var day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  var md = day.slice(5);
  var theme = (md >= '12-01' && md <= '12-09') ? 'xmas' : ((md >= '01-06' && md <= '01-31') ? 'winter' : null);
  try { var q = new URLSearchParams(location.search).get('season'); if (q) theme = (q === 'off' ? null : q); } catch (e) {}
  if (theme !== 'xmas' && theme !== 'winter') return;

  var X = theme === 'xmas';
  var css =
    '.sn-host{position:relative;overflow:hidden}' +
    '.sn-host>.wrap,.sn-host>.container,.sn-host>.inner,.sn-host>.fwrap{position:relative;z-index:2}' +
    '.sn-host>.sn-layer{position:absolute!important;inset:0;z-index:1!important;pointer-events:none;overflow:hidden}' +
    '.sn-host>.sn-ground{position:absolute!important;left:0;right:0;bottom:0;z-index:1!important;pointer-events:none}' +
    '.sn-snow i{position:absolute;top:-14px;display:block;will-change:transform;animation:snFall linear infinite}' +
    '.sn-snow i b{display:block;width:100%;height:100%;border-radius:50%;background:#fff;animation:snSway ease-in-out infinite alternate;' +
    (X ? 'box-shadow:0 0 6px rgba(255,255,255,.8)}' : 'box-shadow:0 0 0 1px rgba(150,175,205,.35),0 1px 4px rgba(90,120,160,.45)}') +
    '.sn-dark .sn-snow i b{box-shadow:0 0 6px rgba(255,255,255,.8)}' +
    '@keyframes snFall{from{transform:translate3d(0,-20px,0)}to{transform:translate3d(0,var(--sn-h,1300px),0)}}' +
    '@keyframes snSway{from{transform:translateX(-14px)}to{transform:translateX(14px)}}' +
    '.sn-star{position:absolute;width:14px;height:14px;animation:snTw ease-in-out infinite}' +
    '.sn-star svg{width:100%;height:100%;display:block;filter:drop-shadow(0 0 4px rgba(255,230,150,.9))}' +
    '@keyframes snTw{0%,100%{opacity:.25;transform:scale(.55) rotate(0deg)}50%{opacity:1;transform:scale(1.1) rotate(20deg)}}' +
    '.sn-band{position:relative;height:150px;margin:4px 0 -40px;pointer-events:none;z-index:1!important}' +
    '.sn-band-in{position:absolute;top:0;bottom:0;left:50%;width:100vw;transform:translateX(-50%)}' +
    '.sn-band .sn-hill{position:absolute;left:-5%;right:-5%;bottom:0;height:70px;background:linear-gradient(#fff,#F3F6FB);border-radius:50% 50% 0 0/100% 100% 0 0;opacity:.96}' +
    '.sn-band svg.tr,.sn-ground svg.tr{position:absolute;bottom:28px;overflow:visible}' +
    '.xl{animation:snBlink 1.4s ease-in-out infinite;filter:drop-shadow(0 0 3px currentColor)}' +
    '@keyframes snBlink{0%,100%{opacity:.35}50%{opacity:1}}' +
    '.xtop{animation:snTop 2.2s ease-in-out infinite;transform-origin:50px 6px;filter:drop-shadow(0 0 6px #FFD866)}' +
    '@keyframes snTop{0%,100%{transform:scale(.9)}50%{transform:scale(1.15)}}' +
    '.sn-ground{height:60px}.sn-ground .sn-hill{position:absolute;left:-5%;right:-5%;bottom:-8px;height:26px;background:linear-gradient(#fff,#F3F6FB);border-radius:50% 50% 0 0/100% 100% 0 0;opacity:.95}' +
    '.sn-ground svg.tr{bottom:6px}' +
    
    '.wt-band svg.vil{position:absolute;left:-4%;bottom:0;width:108%;height:100%}' +
    '.wt .win{animation:snWin 3s ease-in-out infinite}@keyframes snWin{0%,100%{opacity:.85}50%{opacity:1}}' +
    '.wt .smoke{animation:snSmoke 4s ease-out infinite;opacity:0}@keyframes snSmoke{0%{opacity:0;transform:translate(0,0) scale(.6)}30%{opacity:.55}100%{opacity:0;transform:translate(10px,-34px) scale(1.4)}}' +
    '.sn-sun{position:absolute;right:8%;top:2%;width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,#FFFFFF,#FFF8E6 70%);box-shadow:0 0 60px 26px rgba(255,255,255,.8)}' +
    '@media(max-width:680px){.sn-band{height:120px}}';

  if (X) {
    css +=
      '.home-hero,.phero,.ot-hero:not(.ot-photo){background:radial-gradient(700px 420px at 85% 10%,rgba(255,214,120,.26),rgba(0,0,0,0) 60%),radial-gradient(600px 400px at 5% 95%,rgba(255,255,255,.10),rgba(0,0,0,0) 60%),linear-gradient(160deg,#6E0B18 0%,#A8142A 48%,#7C0E1E 100%)!important}' +
      'footer{background:radial-gradient(600px 300px at 90% 0%,rgba(255,214,120,.18),rgba(0,0,0,0) 60%),linear-gradient(170deg,#5E0914 0%,#8E1023 55%,#650B18 100%)!important}' +
      '.home-hero .btn-ghost,.phero .btn-ghost{background:rgba(255,255,255,.1)!important}';
  } else {
    css +=
      /* 2026-12-06 대표님 요청: 1~2월 홋카이도 설원 실사 사진(설산·눈 덮인 가옥·눈꽃 결정, AI) */
      '.home-hero,.phero{background:url(/images/season/winter-snowfield.jpg?v=1) right top/auto 760px no-repeat,linear-gradient(#dbe8f5,#ffffff)!important}' +
      '.home-hero::before,.phero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.78) 0%,rgba(255,255,255,.5) 35%,rgba(255,255,255,0) 62%);z-index:1;pointer-events:none}' +
      '.home-hero .hero-art,.phero .phero-art{visibility:hidden}.home-hero .sn-sun,.phero .sn-sun,.wt-band,.sn-ground.wt{display:none!important}' +
      '@media(max-width:1180px){.home-hero,.phero{background-size:auto 560px!important;background-position:70% top!important}}' +
      '.home-hero h1,.phero h1,.phero h2{color:#12294A!important}.home-hero h1 em,.phero h1 em{color:#1F6FB8!important}' +
      '.home-hero .eyebrow,.phero .eyebrow,.phero .kicker{color:#2D6CA6!important}.home-hero .eyebrow::before,.phero .eyebrow::before{background:#2D6CA6!important}' +
      '.home-hero .sub,.phero p,.phero .sub,.phero .lead{color:#4A5D78!important}' +
      '.home-hero .btn-ghost,.phero .btn-ghost{color:#12294A!important;border-color:rgba(18,41,74,.4)!important;background:rgba(255,255,255,.7)!important}' +
      '.home-hero .who,.home-hero .who *{color:#12294A}.home-hero .who a{background:rgba(255,255,255,.75)!important;border-color:rgba(18,41,74,.18)!important}' +
      'html:root body:not(#_x) footer>.tn-layer{display:none!important}' + 'html:root body:not(#_x) footer{background:linear-gradient(rgba(16,36,64,.80),rgba(12,28,52,.90)),url(/images/season/winter-snowfield.jpg?v=1) 70% center/cover no-repeat,#14304F!important}';
  }

  // 배경 색은 첫 화면이 그려지기 전에 바로 적용 (깜박임 방지)
  var st = document.createElement('style');
  st.id = 'season-style';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function run() {
    var small = window.innerWidth < 700;
    var COLORS = ['#FFD54A', '#FF5A5F', '#5AD1FF', '#9CFF7A', '#FF9AE0', '#FFFFFF'];

    var tree = function (x, s, c, k) {
      var lights = [[40, 34], [58, 48], [33, 74], [52, 82], [68, 70], [27, 100], [45, 110], [64, 106], [80, 98], [22, 126], [40, 132], [58, 128], [76, 124]];
      var g = '';
      lights.forEach(function (p, i) {
        var col = COLORS[(i + k) % COLORS.length];
        g += '<circle class="xl" cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="' + col + '" style="color:' + col + ';animation-delay:-' + ((i * 0.37 + k * 0.5) % 1.4).toFixed(2) + 's"/>';
      });
      return '<svg class="tr" viewBox="0 0 100 160" style="left:' + x + ';width:' + s + 'px;height:' + (s * 1.6) + 'px">' +
        '<rect x="44" y="136" width="12" height="20" fill="#5B3A1E"/>' +
        '<polygon points="50,8 86,62 66,62 92,104 70,104 98,140 2,140 30,104 8,104 34,62 14,62" fill="' + c + '"/>' +
        '<polygon points="50,8 62,26 38,26" fill="#fff" opacity=".9"/>' +
        '<polygon points="34,62 46,70 54,62 66,70 72,62" fill="#fff" opacity=".85"/>' +
        '<polygon points="30,104 44,112 56,104 70,112 76,104" fill="#fff" opacity=".85"/>' +
        '<path d="M30 56 Q50 66 70 54 M22 96 Q50 108 78 94 M14 134 Q50 146 88 132" fill="none" stroke="#F5C542" stroke-width="1.6" opacity=".7"/>' +
        g + '<polygon class="xtop" points="50,-4 53,4 61,4 55,9 57,17 50,12 43,17 45,9 39,4 47,4" fill="#FFD54A"/></svg>';
    };
    var house = function (x, w, roof, wall, d) {
      var hh = w * 0.62, y = 150 - hh, rx = x - 6, rw = w + 12;
      return '<g>' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="' + wall + '"/>' +
        '<polygon points="' + rx + ',' + y + ' ' + (x + w / 2) + ',' + (y - w * 0.45) + ' ' + (rx + rw) + ',' + y + '" fill="' + roof + '"/>' +
        '<path d="M' + rx + ' ' + y + ' L' + (x + w / 2) + ' ' + (y - w * 0.45) + ' L' + (rx + rw) + ' ' + y + ' L' + (rx + rw - 6) + ' ' + (y + 4) + ' L' + (x + w / 2) + ' ' + (y - w * 0.45 + 7) + ' L' + (rx + 6) + ' ' + (y + 4) + 'Z" fill="#fff"/>' +
        '<rect x="' + (x + w * 0.62) + '" y="' + (y - w * 0.36) + '" width="' + (w * 0.11) + '" height="' + (w * 0.2) + '" fill="' + wall + '"/>' +
        '<circle class="smoke" cx="' + (x + w * 0.675) + '" cy="' + (y - w * 0.4) + '" r="5" fill="#fff" style="animation-delay:-' + d + 's"/>' +
        '<rect class="win" x="' + (x + w * 0.15) + '" y="' + (y + hh * 0.22) + '" width="' + (w * 0.22) + '" height="' + (w * 0.2) + '" rx="2" fill="#FFD66B" style="filter:drop-shadow(0 0 6px #FFC94A)"/>' +
        '<rect x="' + (x + w * 0.55) + '" y="' + (y + hh * 0.42) + '" width="' + (w * 0.24) + '" height="' + (hh * 0.58) + '" rx="2" fill="#7A4A2A"/></g>';
    };
    var pine = function (x, s) {
      return '<g transform="translate(' + x + ',' + (150 - s * 1.5) + ') scale(' + (s / 40) + ')"><polygon points="20,0 36,26 28,26 40,46 26,46 26,60 14,60 14,46 0,46 12,26 4,26" fill="#3F7A68"/><polygon points="20,0 27,12 13,12" fill="#fff"/><polygon points="12,26 20,30 28,26" fill="#fff" opacity=".9"/></g>';
    };
    var village = function (mob) {
      return mob ? ('<svg class="vil" viewBox="0 0 420 190" preserveAspectRatio="xMidYMax slice">' +
        '<path d="M0 92 L60 58 L110 80 L170 40 L240 84 L300 52 L360 78 L420 60 L420 190 L0 190Z" fill="#C9D9EA"/><path d="M60 58 L76 67 L90 64 L110 80 L95 74 L80 78Z M170 40 L190 54 L205 50 L240 84 L215 70 L195 74Z M300 52 L318 62 L332 60 L360 78 L338 70 L320 72Z" fill="#fff"/>' +
        '<path d="M0 118 Q110 96 210 112 T420 104 L420 190 L0 190Z" fill="#F4F8FC"/>' +
        pine(8, 30) + house(46, 62, '#B5473A', '#F3E6D3', 0) + pine(120, 24) + house(160, 50, '#2E5E8C', '#EFE3CF', 1.3) +
        house(250, 56, '#3D7A5C', '#F3E6D3', 2.1) + pine(318, 26) + house(350, 52, '#B5473A', '#EFE3CF', .7) +
        '<path d="M0 150 Q100 130 210 146 T420 140 L420 190 L0 190Z" fill="#fff"/></svg>') :
        ('<svg class="vil" viewBox="0 0 1000 190" preserveAspectRatio="xMidYMax slice">' +
        '<path d="M0 90 L90 50 L160 76 L260 30 L360 80 L450 46 L540 82 L640 36 L740 78 L830 48 L920 74 L1000 56 L1000 190 L0 190Z" fill="#C9D9EA"/><path d="M90 50 L112 62 L128 58 L160 76 L136 70 L116 72Z M260 30 L286 46 L304 42 L360 80 L318 64 L294 68Z M450 46 L470 58 L486 55 L540 82 L500 68 L478 70Z M640 36 L664 50 L682 46 L740 78 L700 64 L676 68Z M830 48 L850 60 L866 57 L920 74 L880 66 L860 68Z" fill="#fff"/>' +
        '<path d="M0 120 Q250 96 500 112 T1000 106 L1000 190 L0 190Z" fill="#F4F8FC"/>' +
        pine(20, 34) + house(70, 70, '#B5473A', '#F3E6D3', 0) + pine(160, 26) + house(200, 56, '#2E5E8C', '#EFE3CF', 1.3) + pine(270, 30) +
        house(690, 60, '#3D7A5C', '#F3E6D3', 2.1) + pine(765, 28) + house(805, 78, '#B5473A', '#EFE3CF', .7) + pine(905, 36) + pine(950, 26) +
        '<path d="M0 150 Q200 128 420 146 T1000 140 L1000 190 L0 190Z" fill="#fff"/></svg>');
    };
    var star = '<svg viewBox="0 0 20 20"><path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="#FFE9A8"/></svg>';

    function decorate(host, opt) {
      if (!host || host.querySelector(':scope > .sn-layer')) return;
      host.classList.add('sn-host');
      if (opt.dark) host.classList.add('sn-dark');
      var L = document.createElement('div');
      L.className = 'sn-layer';
      L.setAttribute('aria-hidden', 'true');
      var s = (!X && opt.sun) ? '<div class="sn-sun"></div>' : '';
      s += '<div class="sn-snow">';
      for (var i = 0; i < opt.flakes; i++) {
        var z = 2 + Math.random() * 5, d = 8 + Math.random() * 9;
        s += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;width:' + z.toFixed(1) + 'px;height:' + z.toFixed(1) + 'px;opacity:' + (0.5 + Math.random() * 0.5).toFixed(2) +
          ';animation-duration:' + d.toFixed(1) + 's;animation-delay:-' + (Math.random() * d).toFixed(1) + 's"><b style="animation-duration:' + (2 + Math.random() * 2.5).toFixed(1) + 's"></b></i>';
      }
      s += '</div>';
      if (X || opt.dark) {
        for (var j = 0; j < opt.stars; j++) {
          var sz = 8 + Math.random() * 10;
          s += '<span class="sn-star" style="left:' + (Math.random() * 98).toFixed(1) + '%;top:' + (2 + Math.random() * opt.starTop).toFixed(1) + '%;width:' + sz.toFixed(0) + 'px;height:' + sz.toFixed(0) +
            'px;animation-duration:' + (1.8 + Math.random() * 2.4).toFixed(1) + 's;animation-delay:-' + (Math.random() * 3).toFixed(1) + 's">' + star + '</span>';
        }
      }
      L.innerHTML = s;
      host.insertBefore(L, host.firstChild);
      var setH = function () { L.style.setProperty('--sn-h', (host.offsetHeight + 40) + 'px'); };
      setH();
      window.addEventListener('resize', setH);
      window.addEventListener('load', setH);
    }

    var home = document.querySelector('.home-hero');
    if (home) {
      decorate(home, { flakes: small ? 55 : 90, stars: small ? 14 : 26, starTop: 30, sun: true });
      var ns = home.querySelector('.notice-stack');
      if (ns && ns.parentNode && !home.querySelector('.sn-band')) {
        var B = document.createElement('div');
        B.className = 'sn-band' + (X ? '' : ' wt-band wt');
        B.setAttribute('aria-hidden', 'true');
        if (!X) B.style.height = small ? '190px' : '240px';
        B.innerHTML = '<div class="sn-band-in">' + (X ? ('<div class="sn-hill"></div>' + tree('3%', 62, '#0F5A3A', 0) + tree('10%', 44, '#137149', 2) + tree('22%', 36, '#137149', 4) +
          tree('70%', 38, '#137149', 1) + tree('80%', 50, '#137149', 3) + tree('89%', 66, '#0F5A3A', 5)) : village(small)) + '</div>';
        ns.parentNode.insertBefore(B, ns);
      }
    }
    var ph = document.querySelector('.phero');
    if (ph && !window.__jbTone) { /* 2026-12-07: 카테고리는 월별 톤 스킨이 맡음 */
      decorate(ph, { flakes: small ? 40 : 70, stars: small ? 10 : 20, starTop: 40, sun: true });
      if (!ph.querySelector(':scope > .sn-ground')) {
        var G = document.createElement('div');
        G.className = 'sn-ground' + (X ? '' : ' wt');
        G.setAttribute('aria-hidden', 'true');
        G.innerHTML = '<div class="sn-hill"></div>' + (X ? (tree('1%', 28, '#0F5A3A', 0) + tree('6%', 22, '#137149', 2) + tree('89%', 22, '#137149', 3) + tree('94%', 28, '#0F5A3A', 5)) : '');
        ph.appendChild(G);
      }
    }
    // 2026-12-01 파트너 OT자료 페이지(.ot-hero)도 같은 계절 장식 (겨울 설원 기간에는 남색 바탕 유지, 눈만)
    var oh = document.querySelector('.ot-hero');
    if (oh) {
      decorate(oh, { flakes: small ? 40 : 70, stars: small ? 10 : 20, starTop: 40, dark: true });
      if (X && !oh.classList.contains('ot-photo') && !oh.querySelector(':scope > .sn-ground')) {
        var G2 = document.createElement('div');
        G2.className = 'sn-ground';
        G2.setAttribute('aria-hidden', 'true');
        G2.innerHTML = '<div class="sn-hill"></div>' + tree('1%', 28, '#0F5A3A', 0) + tree('6%', 22, '#137149', 2) + tree('89%', 22, '#137149', 3) + tree('94%', 28, '#0F5A3A', 5);
        oh.appendChild(G2);
      }
    }
    var ft = document.querySelector('footer');
    if (ft && !(window.__jbTone && document.querySelector('.phero'))) decorate(ft, { flakes: small ? 35 : 60, stars: small ? 10 : 18, starTop: 60, dark: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* 2026-12-07 대표님 요청: 스킨 사진이 너무 오른쪽으로 치우치지 않게 주인공(해·불꽃·집·꽃 등)을 글 오른쪽 가운데쯤에 두고,
   사진이 첫 화면 칸 맨 아래(카드 밑)까지 끊기지 않고 이어지게 (크리스마스 빨간 배경처럼). PC·태블릿·휴대폰 공통, 화면 크기에 맞춰 자동 계산 */
(function () {
  var SUBJ = { 'xmas-street': [0.73, 0.5], 'xmas-kinder': [0.78, 0.55], 'ny-sunrise': [0.833, 0.76], 'yearend-fireworks': [0.75, 0.45], 'winter-snowfield': [0.8, 0.6], 'skin-m02': [0.75, 0.5], 'skin-m03': [0.74, 0.6], 'skin-m04': [0.66, 0.5], 'skin-m05': [0.8, 0.55], 'skin-m06': [0.78, 0.6], 'skin-m07': [0.82, 0.6], 'skin-m08': [0.76, 0.6], 'skin-m09': [0.76, 0.6], 'skin-m10': [0.72, 0.5], 'skin-m11': [0.7, 0.55] };
  var RATIO = 2000 / 838;
  function fit() {
    [].slice.call(document.querySelectorAll('.home-hero,.phero,.ot-hero')).forEach(function (h) {
      var bi = getComputedStyle(h).backgroundImage || '', m = bi.match(/\/images\/season\/([\w-]+)\.jpg/);
      if (!m || !SUBJ[m[1]]) return;
      var s = SUBJ[m[1]], W = h.clientWidth, Hh = h.clientHeight; if (!W || !Hh) return;
      var Iw, Ih; if (W / Hh > RATIO) { Iw = W; Ih = W / RATIO; } else { Ih = Hh; Iw = Hh * RATIO; }
      var t = W < 700 ? 0.6 : (W < 1181 ? 0.64 : 0.64);
      var px = Iw > W ? Math.max(0, Math.min(100, (s[0] * Iw - t * W) / (Iw - W) * 100)) : 50;
      var py = Ih > Hh ? Math.max(0, Math.min(100, (s[1] * Ih - 0.55 * Hh) / (Ih - Hh) * 100)) : 50;
      var layers = bi.split(/,(?![^(]*\))/).length;
      var sz = ['cover'], ps = [px.toFixed(1) + '% ' + py.toFixed(1) + '%'];
      for (var i = 1; i < layers; i++) { sz.push('auto'); ps.push('0 0'); }
      h.style.setProperty('background-size', sz.join(','), 'important');
      h.style.setProperty('background-position', ps.join(','), 'important');
      h.style.setProperty('background-repeat', 'no-repeat', 'important');
    });
  }
  function go() { fit(); setTimeout(fit, 400); setTimeout(fit, 1500); addEventListener('resize', fit); addEventListener('load', fit); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* 2026-12-10 수정: 12월 펠트트리 톤(html body .home-hero !important)에 덮여 사진이 안 보이던 문제 → 선택자 앞에 html body 추가 */
/* 2026-12-07 대표님 요청: 12월 크리스마스 실사 스킨 시안 (미리보기 전용, 실제 적용 전)
   ?season=xmas2 (부산 크리스마스트리 거리) / ?season=xmas3 (눈 내린 유치원 앞 트리) · 주소 뒤에 붙일 때만 보임 */
(function () {
  var q = null; try { q = new URLSearchParams(location.search).get('season'); } catch (e) {}
  var mdX = new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 10);
  if (!q && mdX >= '12-10' && mdX <= '12-25') q = 'xmas2'; /* 2026-12-10 대표님 지시: 실사 크리스마스 12/10~12/25 기본 적용(12/26부터 송구영신), 매년 */
  if (q !== 'xmas2' && q !== 'xmas3') return;
  var BG = q === 'xmas2' ? '/images/season/xmas-street-hd.jpg?v=1' : '/images/season/xmas-kinder.jpg?v=1';
  /* 2026-12-10 대표님 요청: 카테고리 페이지는 대형 트리 없이 거리 조명 사진으로 */
  var BGC = q === 'xmas2' ? '/images/season/xmas-lights.jpg?v=1' : BG;
  var H = '.home-hero,.phero,.ot-hero:not(.ot-photo)';
  var css = H.split(',').map(function (s) { return 'html:root body ' + s + '{position:relative;overflow:hidden;background:url(' + (s === '.home-hero' ? BG + ') 70% center' : BGC + ') 50% 45%') + '/cover no-repeat,#0b1230!important}'; }).join('') +
    H.split(',').map(function (s) { return 'html:root body ' + s + '::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,12,40,.86) 0%,rgba(8,12,40,.55) 38%,rgba(8,12,40,0) 68%);z-index:1;pointer-events:none}'; }).join('') +
    '.home-hero>*,.phero>*,.ot-hero>*{position:relative;z-index:2}' +
    '.home-hero .hero-art,.phero .phero-art{visibility:hidden}' +
    '.home-hero h1,.phero h1,.phero h2,.home-hero .lead,.home-hero p,.phero p,.phero .lead,.home-hero .sub,.phero .sub{color:#fff!important}' +
    '.home-hero h1 em,.phero h1 em{color:#F7C948!important}' +
    '.home-hero .eyebrow,.phero .eyebrow{color:#F7C948!important}.home-hero .eyebrow::before,.phero .eyebrow::before{background:#F7C948!important}' +
    '.home-hero .btn-ghost,.phero .btn-ghost{color:#fff!important;border-color:rgba(255,255,255,.5)!important;background:rgba(255,255,255,.1)!important}' +
    'html:root body footer{background:linear-gradient(rgba(10,14,44,.80),rgba(8,10,34,.90)),url(' + BG + ') 72% center/cover no-repeat,#0b1230!important}' +
    '.xm-badge{display:inline-flex;align-items:center;gap:12px;margin:0 0 18px;padding:8px 18px 8px 10px;border:1px solid rgba(247,201,72,.55);border-radius:999px;background:rgba(10,14,45,.45);color:#FBE7A6;font-size:15px;font-weight:700;position:relative;z-index:2}' +
    '.xm-badge b{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:21px;color:#F7C948;letter-spacing:.04em}' +
    '.xm-snow{position:absolute;top:-12px;z-index:2;border-radius:50%;background:#fff;pointer-events:none;animation:xmFall linear infinite}' +
    '@keyframes xmFall{to{transform:translate3d(40px,1300px,0)}}' +
    '@media(max-width:680px){.xm-badge{font-size:12.5px;gap:8px;padding:6px 12px 6px 8px}.xm-badge b{font-size:16px}}' +
    /* 2026-12-10 대표님 요청: 휴대폰에서 글씨가 트리 조명과 겹쳐 읽기 어려움 → 휴대폰에서만 글 뒤를 더 어둡게, 글자 그림자 */
    '@media(max-width:680px){html:root body .home-hero::before,html:root body .phero::before,html:root body .ot-hero:not(.ot-photo)::before{background:linear-gradient(90deg,rgba(6,10,34,.90) 0%,rgba(6,10,34,.78) 55%,rgba(6,10,34,.45) 100%)!important}' +
    'html:root body .home-hero h1,html:root body .home-hero p,html:root body .home-hero .lead,html:root body .home-hero .eyebrow,html:root body .phero h1,html:root body .phero h2,html:root body .phero p,html:root body .phero .eyebrow{text-shadow:0 2px 8px rgba(0,0,0,.85),0 0 2px rgba(0,0,0,.9)}' +
    '.xm-badge b{white-space:nowrap}.xm-badge{background:rgba(6,10,34,.7)}}' +
    '@media(prefers-reduced-motion:reduce){.xm-snow{display:none}}' +
    /* 2026-12-10 대표님 요청: 카테고리(및 휴대폰 홈) 하단 연락처 칸도 빨간 톤 대신 메인 PC 하단과 같은 실사 스킨으로 */
    'html:root body:not(#_x) footer{background:linear-gradient(rgba(10,14,44,.80),rgba(8,10,34,.90)),url(' + BG + ') 72% center/cover no-repeat,#0b1230!important}' +
    'html:root body:not(#_x) footer>.tn-layer{display:none!important}' +
    /* 2026-12-10 대표님 요청: 카테고리 그림이 스킨 위에 떠 보이지 않게 얇은 흰 테두리 */
    'html:root body .phero .phero-art>img{border:4px solid rgba(255,255,255,.95)!important;box-sizing:border-box;box-shadow:0 0 0 1px rgba(255,255,255,.25),0 18px 40px -18px rgba(0,0,0,.6)!important}' +
    '@media(max-width:680px){html:root body .phero .phero-art>img{border-width:3px!important}}' +
    /* 2026-12-10 대표님 요청: 실사 스킨에는 초록 펠트 트리 아이콘이 어울리지 않아 모두 숨김 */
    'html:root body .tn-layer img,html:root body .tn-band img,html:root body .tn-ground img,html:root body .sn-tree,html:root body svg.tr{display:none!important}';
  var st = document.createElement('style'); st.id = 'season-style-xmas-preview'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  /* 2026-12-10 대표님 요청: 넓은 PC 화면에서 사진 위·아래가 잘려 트리 별이 안 보이고 트리가 오른쪽으로 치우치던 문제
     → 첫 화면이 사진보다 가로로 길면 높이에 맞추고(별·선물 모두 보임) 트리를 화면 66% 위치로(태블릿 화면 느낌), 오른쪽은 넓힌 사진(xmas-street-wide.jpg)으로 채움.
     뚝딱블록 안내는 사진과 겹치지 않게 바로 아래로. */
  var st2 = document.createElement('style'); st2.id = 'season-style-xmas-fit';
  st2.textContent = 'html:root body .tt-out{margin-top:18px!important}';
  (document.head || document.documentElement).appendChild(st2);
  if (q === 'xmas2') {
    var WIDE = '/images/season/xmas-street-wide.jpg?v=2', fitX = function () {
      var h = document.querySelector('.home-hero'); if (!h) return;
      var r = h.getBoundingClientRect(); if (!r.height) return;
      if (r.width / r.height <= 2.3) { h.style.removeProperty('background'); return; }
      var Wi = r.height * 2600 / 833, left = 0.66 * r.width - 0.5635 * Wi;
      if (left + Wi < r.width) left = r.width - Wi;
      h.style.setProperty('background', 'url(' + WIDE + ') ' + Math.round(left) + 'px 0/auto 100% no-repeat,#0c1018', 'important');
    };
    var goFit = function () { fitX(); setTimeout(fitX, 400); setTimeout(fitX, 1500); addEventListener('resize', fitX); addEventListener('load', fitX); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', goFit); else goFit();
  }

  var go = function () {
    document.querySelectorAll('.sn-layer,.sn-ground,.sn-band,.sn-tree').forEach(function (e) { e.remove(); });
    var small = window.innerWidth < 700;
    document.querySelectorAll(H).forEach(function (h) {
      var ey = h.querySelector('.eyebrow');
      if (ey && !h.querySelector('.xm-badge')) { var b = document.createElement('div'); b.className = 'xm-badge'; b.innerHTML = '<b>Merry Christmas</b>따뜻하고 행복한 성탄 보내세요'; ey.parentNode.insertBefore(b, ey); }
      var n = small ? 22 : 50;
      for (var i = 0; i < n; i++) { var p = document.createElement('i'); p.className = 'xm-snow'; p.setAttribute('aria-hidden', 'true'); var z = 2 + Math.random() * 4; p.style.cssText = 'left:' + (Math.random() * 100) + '%;width:' + z.toFixed(1) + 'px;height:' + z.toFixed(1) + 'px;opacity:' + (.45 + Math.random() * .5).toFixed(2) + ';animation-duration:' + (9 + Math.random() * 10).toFixed(1) + 's;animation-delay:-' + (Math.random() * 15).toFixed(1) + 's'; h.appendChild(p); }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* 2026-12-07 대표님 지시: 각 카테고리(메뉴 페이지 .phero)는 크리스마스 톤을 유지한 월별 "톤 스킨"(진한 그라데이션 바탕 + 별 + 떨어지는 효과 + 하단 언덕과 펠트 미니어처 장식).
   홈은 PC(1181px 이상)만 기존 실사 사진 스킨, 휴대폰·태블릿(1180px 이하)은 홈도 톤 스킨.
   12/1~25 크리스마스 톤(12/1~9는 홈 PC 포함), 12/26~31·1/1~5·설 연휴 새해(남색 + 복주머니), 1/6~31 겨울(눈사람), 2~11월 월별
   미리보기: 주소 뒤에 ?tone=m04 (m02~m11, jan-ny, jan-w, dec) */
(function () {
  var p = location.pathname.replace(/\/+$/, ''), HOME = (p === '' || /^\/index(\.html)?$/.test(p));
  var now = new Date(Date.now() + 9 * 3600e3).toISOString(), md = now.slice(5, 10), Y = +now.slice(0, 4);
  var q = null, qs = null;
  try { var sp = new URLSearchParams(location.search); q = sp.get('tone'); qs = sp.get('season'); } catch (e) {}
  var SEOL = { 2027: ['02-05', '02-09'] }[Y];
  var key;
  if (q) key = q;
  else if (qs) key = /^m(0[2-9]|1[01])$/.test(qs) ? qs : (qs === 'newyear' || qs === 'yearend' ? 'jan-ny' : (qs === 'winter' ? 'jan-w' : (/^(xmas|xmas2|xmas3)$/.test(qs) ? 'dec' : null)));
  else if (md >= '12-01') key = md <= '12-25' ? 'dec' : 'jan-ny'; /* 2026-12-10 수정: 12/1~25 크리스마스, 12/26~31 송구영신(새해 톤) */
  else if (md <= '01-05') key = 'jan-ny';
  else if (md <= '01-31') key = 'jan-w';
  else if (SEOL && md >= SEOL[0] && md <= SEOL[1]) key = 'jan-ny';
  else key = 'm' + md.slice(0, 2);
  var PAL = {
    'm02': [['#0E2A47', '#1C4A6E', '#12304F'], ['#F7F3EE', '#EDE6DC'], 'background:#fff;border-radius:50%'],
    'm03': [['#1E5B3A', '#2F8A55', '#205E3C'], ['#EEF7E0', '#D9EDC2'], 'background:#FFE27A;border-radius:50%;box-shadow:0 0 6px rgba(255,226,122,.9)'],
    'm04': [['#8E2A5A', '#C9578A', '#9A3264'], ['#FFEDF3', '#F9D6E2'], 'background:#FFC6DA;border-radius:70% 0 70% 0'],
    'm05': [['#8F2F1E', '#D2603E', '#9C3622'], ['#FFF3E9', '#FBE2CF'], 'background:#FFB3A8;border-radius:50% 50% 0 50%'],
    'm06': [['#2E2A75', '#5548B0', '#332E80'], ['#EEEDFC', '#DAD8F6'], 'background:rgba(220,235,255,.85);border-radius:3px;width:2px!important;height:12px!important'],
    'm07': [['#024E7A', '#0A84C2', '#035B8C'], ['#FFF6E2', '#F4E2BC'], 'background:transparent;border:1.5px solid rgba(255,255,255,.85);border-radius:50%'],
    'm08': [['#035E57', '#0A9688', '#046A62'], ['#EEF8E8', '#D5EECB'], 'background:#FFF3B0;border-radius:50%;box-shadow:0 0 8px rgba(255,240,160,.95)'],
    'm09': [['#6E1F55', '#A8397E', '#762259'], ['#FCEEF6', '#F3D7E7'], 'background:#FFD3EA;border-radius:70% 0 70% 0'],
    'm10': [['#5E2410', '#9A4318', '#6A2A12'], ['#FFF2E2', '#F5DDBF'], 'background:#FF9B4A;border-radius:0 70% 0 70%'],
    'm11': [['#5A3E06', '#8F6A0C', '#634507'], ['#FFF7DD', '#F3E5B3'], 'background:#FFD54A;border-radius:0 70% 0 70%'],
    'jan-ny': [['#14153F', '#2B2C78', '#17184A'], ['#FFF6E3', '#F3E3C0'], 'background:#F7C948;border-radius:2px;box-shadow:0 0 6px rgba(247,201,72,.9)'],
    'jan-w': [['#0F3C64', '#2F78B0', '#123F6B'], ['#FFFFFF', '#EEF3FA'], 'background:#fff;border-radius:50%'],
    'dec': [['#6E0B18', '#A8142A', '#7C0E1E'], ['#FFFFFF', '#F3F6FB'], 'background:#fff;border-radius:50%;box-shadow:0 0 6px rgba(255,255,255,.8)']
  };
  if (!key || !PAL[key]) return;
  window.__jbTone = key; if (HOME) window.__jbToneHome = true;
  /* 12/1~13은 홈 PC에도 사진 스킨이 없으므로(빨간 크리스마스) 홈 PC까지 펠트 트리 톤 */
  var ALLW = HOME && ((!q && !qs && md >= '12-01' && md <= '12-09') || qs === 'xmas');
  var c = PAL[key], bg = c[0], hill = c[1], S = HOME ? 'html body .home-hero' : 'html body .phero', ART = HOME ? '.hero-art' : '.phero-art';
  var css =
    S + '{position:relative;overflow:hidden;background:radial-gradient(700px 420px at 85% 10%,rgba(255,214,120,.24),rgba(0,0,0,0) 60%),radial-gradient(600px 400px at 5% 95%,rgba(255,255,255,.10),rgba(0,0,0,0) 60%),linear-gradient(160deg,' + bg[0] + ' 0%,' + bg[1] + ' 48%,' + bg[2] + ' 100%)!important}' +
    S + '::before{display:none!important}' +
    S + ' ' + ART + '{visibility:visible!important}' +
    S + '>*{position:relative;z-index:2}' +
    S + ' h1,' + S + ' h2{color:#fff!important}' + S + ' h1 em{color:#F5B841!important}' +
    S + ' .eyebrow,' + S + ' .kicker{color:#F5B841!important}' + S + ' .eyebrow::before{background:#F5B841!important}' +
    S + ' p,' + S + ' .sub,' + S + ' .lead{color:#D5DFEE!important}' +
    S + ' .btn-ghost{color:#fff!important;border-color:rgba(255,255,255,.55)!important;background:rgba(255,255,255,.1)!important}' +
    S + ' .xm-snow,' + S + ' .ny-spark,' + S + ' .ny-seal,' + S + '>.sn-layer,' + S + ' .sn-band,' + S + ' .sn-sun{display:none!important}' +
    'html body:has(' + (HOME ? '.home-hero' : '.phero') + ') footer{background:radial-gradient(600px 300px at 90% 0%,rgba(255,214,120,.16),rgba(0,0,0,0) 60%),linear-gradient(170deg,' + bg[0] + ' 0%,' + bg[2] + ' 100%)!important}' +
    S + '>.tn-layer{position:absolute!important;inset:0;z-index:1!important;pointer-events:none;overflow:hidden}' +
    '.tn-layer .tn-fall i{position:absolute;top:-14px;display:block;animation:tnFall linear infinite}' +
    '.tn-layer .tn-fall i b{display:block;width:100%;height:100%;animation:tnSway ease-in-out infinite alternate;' + c[2] + '}' +
    '.tn-layer .tn-star{position:absolute;animation:tnTw ease-in-out infinite}.tn-layer .tn-star svg{width:100%;height:100%;display:block;filter:drop-shadow(0 0 4px rgba(255,230,150,.9))}' +
    S + '>.tn-ground{position:absolute!important;left:0;right:0;bottom:0;height:70px;z-index:1!important;pointer-events:none}' +
    S + ' .tn-hill{position:absolute;left:-5%;right:-5%;background:linear-gradient(' + hill[0] + ',' + hill[1] + ');border-radius:50% 50% 0 0/100% 100% 0 0;opacity:.96}' +
    S + ' .tn-ground .tn-hill{bottom:-8px;height:26px}' +
    S + ' .tn-ground img{position:absolute;bottom:8px;width:auto;filter:drop-shadow(0 5px 5px rgba(0,0,0,.2))}' +
    S + ' .tn-band{grid-column:1/-1;position:relative;height:150px;margin:4px 0 -40px;pointer-events:none;z-index:1}' +
    S + ' .tn-band-in{position:absolute;top:0;bottom:0;left:50%;width:100vw;transform:translateX(-50%)}' +
    S + ' .tn-band .tn-hill{bottom:0;height:70px}' +
    S + ' .tn-band img{position:absolute;bottom:28px;width:auto;filter:drop-shadow(0 6px 6px rgba(0,0,0,.18))}' +
    (HOME ? S + '.tn-host{padding-bottom:40px!important}' : '') +
    /* 2026-12-07 대표님 지시: 맨 아래 연락처 칸(footer)도 같은 스킨(바탕 + 떨어지는 효과 + 별) */
    'html body:has(' + (HOME ? '.home-hero' : '.phero') + ') footer{position:relative;overflow:hidden}' +
    'html body:has(' + (HOME ? '.home-hero' : '.phero') + ') footer>.sn-layer{display:none!important}' +
    'footer>.tn-layer{position:absolute!important;inset:0;z-index:0!important;pointer-events:none;overflow:hidden}' +
    'footer.tn-foot>.wrap,footer.tn-foot>.container,footer.tn-foot>.inner,footer.tn-foot>.fwrap{position:relative;z-index:2}' +
    '@media(max-width:680px){' + S + ' .tn-ground img.tn-s{display:none}' + S + ' .tn-band{height:120px}' + S + ' .tn-band img{transform-origin:bottom center;scale:.78}}';
  /* 2026-12-08 대표님 지시: 홈 공지 상자(밝은 바탕) 안 설명 글이 하얗게 보여 안 읽힘 → 원래 회색 글씨로 */
  css += 'html body .home-hero .notice p,html body .home-hero .notice p span{color:var(--muted,#5B6B82)!important}';
  if (HOME && !ALLW) css = '@media(max-width:1180px){' + css + '}@media(min-width:1181px){html body .home-hero>.tn-layer,html body .home-hero .tn-band,html body footer>.tn-layer{display:none!important}}';
  css += '@keyframes tnFall{from{transform:translate3d(0,-20px,0)}to{transform:translate3d(0,var(--tn-h,900px),0)}}' +
    '@keyframes tnSway{from{transform:translateX(-12px) rotate(0deg)}to{transform:translateX(12px) rotate(40deg)}}' +
    '@keyframes tnTw{0%,100%{opacity:.25;transform:scale(.55) rotate(0deg)}50%{opacity:1;transform:scale(1.1) rotate(20deg)}}' +
    '@media(prefers-reduced-motion:reduce){.tn-fall{display:none}}';
  var st = document.createElement('style'); st.id = 'season-tone'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  var IMG = '/images/season/tone-' + key + '.png?v=1';
  var star = '<svg viewBox="0 0 20 20"><path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="#FFE9A8"/></svg>';
  var im = function (x, h, cls, flip) { return '<img class="' + cls + '" src="' + IMG + '" alt="" style="left:' + x + ';height:' + h + 'px;' + (flip ? 'transform:scaleX(-1);' : '') + '">'; };
  var go = function () {
    var host = document.querySelector(HOME ? '.home-hero' : '.phero'); if (!host || host.querySelector(':scope>.tn-layer')) return;
    if (!HOME) host.querySelectorAll(':scope>.sn-layer,:scope>.sn-ground').forEach(function (e) { e.remove(); });
    host.classList.add('tn-host');
    var small = window.innerWidth < 700, L = document.createElement('div'); L.className = 'tn-layer'; L.setAttribute('aria-hidden', 'true');
    var s = '<div class="tn-fall">', n = small ? 34 : 60;
    for (var i = 0; i < n; i++) { var z = 3 + Math.random() * 5, d = 8 + Math.random() * 9; s += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;width:' + z.toFixed(1) + 'px;height:' + z.toFixed(1) + 'px;opacity:' + (0.5 + Math.random() * 0.5).toFixed(2) + ';animation-duration:' + d.toFixed(1) + 's;animation-delay:-' + (Math.random() * d).toFixed(1) + 's"><b style="animation-duration:' + (2 + Math.random() * 2.5).toFixed(1) + 's"></b></i>'; }
    s += '</div>';
    for (var j = 0; j < (small ? 10 : 20); j++) { var sz = 8 + Math.random() * 10; s += '<span class="tn-star" style="left:' + (Math.random() * 98).toFixed(1) + '%;top:' + (2 + Math.random() * (HOME ? 30 : 40)).toFixed(1) + '%;width:' + sz.toFixed(0) + 'px;height:' + sz.toFixed(0) + 'px;animation-duration:' + (1.8 + Math.random() * 2.4).toFixed(1) + 's;animation-delay:-' + (Math.random() * 3).toFixed(1) + 's">' + star + '</span>'; }
    L.innerHTML = s; host.insertBefore(L, host.firstChild);
    var setH = function () { L.style.setProperty('--tn-h', (host.offsetHeight + 40) + 'px'); }; setH(); window.addEventListener('resize', setH); window.addEventListener('load', setH);
    if (HOME) {
      var ns = host.querySelector('.notice-stack'), wrap = host.querySelector('.wrap');
      var B = document.createElement('div'); B.className = 'tn-band'; B.setAttribute('aria-hidden', 'true');
      B.innerHTML = '<div class="tn-band-in"><div class="tn-hill"></div>' + im('3%', 104, 'tn-b', 0) + im('10%', 74, 'tn-m', 1) + im('22%', 60, 'tn-s', 0) + im('70%', 64, 'tn-s', 1) + im('80%', 84, 'tn-m', 0) + im('89%', 110, 'tn-b', 1) + '</div>';
      if (ns && ns.parentNode) ns.parentNode.insertBefore(B, ns); else if (wrap) wrap.appendChild(B);
    } else {
      var G = document.createElement('div'); G.className = 'tn-ground'; G.setAttribute('aria-hidden', 'true');
      G.innerHTML = '<div class="tn-hill"></div>' + im('1%', 48, 'tn-b', 0) + im('6%', 36, 'tn-s', 1) + im('89%', 36, 'tn-s', 0) + im('94%', 48, 'tn-b', 1);
      host.appendChild(G);
    }
  };
  var goFoot = function () {
    var ft = document.querySelector('footer'); if (!ft || ft.querySelector(':scope>.tn-layer')) return;
    ft.classList.add('tn-foot');
    var small = window.innerWidth < 700, L = document.createElement('div'); L.className = 'tn-layer'; L.setAttribute('aria-hidden', 'true');
    var s = '<div class="tn-fall">', n = small ? 26 : 48;
    for (var i = 0; i < n; i++) { var z = 3 + Math.random() * 5, d = 8 + Math.random() * 9; s += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;width:' + z.toFixed(1) + 'px;height:' + z.toFixed(1) + 'px;opacity:' + (0.45 + Math.random() * 0.45).toFixed(2) + ';animation-duration:' + d.toFixed(1) + 's;animation-delay:-' + (Math.random() * d).toFixed(1) + 's"><b style="animation-duration:' + (2 + Math.random() * 2.5).toFixed(1) + 's"></b></i>'; }
    s += '</div>';
    for (var j = 0; j < (small ? 8 : 16); j++) { var sz = 8 + Math.random() * 10; s += '<span class="tn-star" style="left:' + (Math.random() * 98).toFixed(1) + '%;top:' + (2 + Math.random() * 60).toFixed(1) + '%;width:' + sz.toFixed(0) + 'px;height:' + sz.toFixed(0) + 'px;animation-duration:' + (1.8 + Math.random() * 2.4).toFixed(1) + 's;animation-delay:-' + (Math.random() * 3).toFixed(1) + 's">' + star + '</span>'; }
    L.innerHTML = s; ft.insertBefore(L, ft.firstChild);
    var setH = function () { L.style.setProperty('--tn-h', (ft.offsetHeight + 40) + 'px'); }; setH(); window.addEventListener('resize', setH); window.addEventListener('load', setH);
  };
  var goAll = function () { go(); goFoot(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', goAll); else goAll();
})();
