/* 중부산동심 움직이는 로고 v10 (2026-12-11 대표님 지시: 하얀 바탕 + 나무 로고, B안 '두 손이 받쳐 주는 나무' — 흙을 감싼 주황·노랑 두 손)
   하얀 입체 판 위로 나무 줄기·잎 세 겹이 서로 다른 높이에 떠 있어 돌 때 분리돼 보임. 잎은 살랑살랑 흔들림.
   움직임: 좌우로 크게 두 번 흔들림 → 한 바퀴 돌며 뒷면 "동심"에서 0.8초 멈춤 → 앞면으로 돌아옴 (13초 주기)
   크리스마스(산타 모자 + 눈): 12/1~12/25만 자동 적용, 12/26부터 자동으로 빠짐. 미리보기 ?logo=xmas / ?logo=off */
(function () {
  if (window.__jbLogo) return; window.__jbLogo = 1;
  var V = '4';
  var css = [
    '.jl-tile{transform-style:preserve-3d}',
    '.jlogo{--s:50px;position:relative;display:block;flex:none;width:var(--s);height:var(--s);perspective:calc(var(--s)*4.4)}',
    '@media(max-width:600px){.jlogo{--s:42px}}',
    '.jlogo span,.jlogo i,.jlogo b,.jlogo em,.jlogo img{position:absolute;left:0;top:0;width:100%;height:100%;display:block}',
    'header.top .brand .jlogo span,header.top .brand .jlogo i,header.top .brand .jlogo b,header.top .brand .jlogo em,header.top .brand .jlogo img,header.top .brand .jlogo u{margin:0!important;padding:0!important;max-width:none!important;min-height:0!important;object-fit:fill!important;white-space:normal}',
    'header.top .brand .jlogo img{width:100%!important;height:100%!important;border-radius:0!important;box-shadow:none!important}',
    '.jl-tile{transform:rotateX(9deg) rotateY(-28deg);animation:jlTurn 13s ease-in-out infinite;will-change:transform}',
    /* 판 두께 */
    '.jl-tile>i{border-radius:26%;background:#C9D0DC}',
    '.jl-tile>i:nth-child(1){transform:translateZ(calc(var(--s)*-.02));background:#E4E8EF}',
    '.jl-tile>i:nth-child(2){transform:translateZ(calc(var(--s)*-.04));background:#DCE1EA}',
    '.jl-tile>i:nth-child(3){transform:translateZ(calc(var(--s)*-.06));background:#D3D9E4}',
    '.jl-tile>i:nth-child(4){transform:translateZ(calc(var(--s)*-.08));background:#CAD1DD}',
    '.jl-tile>i:nth-child(5){transform:translateZ(calc(var(--s)*-.10));background:#C1C9D6}',
    '.jl-tile>i:nth-child(6){transform:translateZ(calc(var(--s)*-.12));background:linear-gradient(135deg,#D5DBE5,#B4BDCB)}',
    /* 앞판: 바탕만 (그림은 따로 떠 있음) */
    '.jl-face{border-radius:26%;overflow:hidden;background:linear-gradient(160deg,#FFFFFF 0%,#FFFFFF 55%,#F3F5F9 100%);backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 0 1px rgba(20,33,61,.10),inset 0 calc(var(--s)*-.03) calc(var(--s)*.06) rgba(20,33,61,.06)}',
    '.jl-face::before{content:"";position:absolute;left:36%;right:36%;top:85%;height:5%;border-radius:50%;background:rgba(20,33,61,.16);filter:blur(1px)}',
    '.jl-face::after{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:24%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(190,205,235,.35),rgba(255,255,255,0));transform:skewX(-18deg);animation:jlShine 13s linear infinite}',
    /* 뒷면 */
    '.jl-back{font-style:normal;border-radius:26%;transform:translateZ(calc(var(--s)*-.122)) rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;background:linear-gradient(160deg,#FFFFFF,#F2F4F8);box-shadow:inset 0 0 0 1px rgba(20,33,61,.10);display:flex!important;align-items:center;justify-content:center;color:#14213D;font-family:"GmarketSans","Pretendard",sans-serif;font-weight:800;font-size:calc(var(--s)*.34);letter-spacing:-.04em;line-height:1;text-shadow:none}',
    /* 떠 있는 그림 층 */
    '.jl-tile img{pointer-events:none;backface-visibility:hidden;-webkit-backface-visibility:hidden;filter:drop-shadow(0 calc(var(--s)*.02) calc(var(--s)*.015) rgba(20,33,61,.22))}',
    '.jl-shadow{left:10%!important;top:auto!important;width:80%!important;bottom:calc(var(--s)*-.17);height:calc(var(--s)*.14)!important;border-radius:50%;background:radial-gradient(closest-side,rgba(18,41,74,.4),rgba(18,41,74,0));animation:jlShadow 13s ease-in-out infinite}',
    /* 회전: 희망교육과 같은 큰 흔들림 + 한 바퀴, 뒷면에서 0.8초 멈춤 */
    '@keyframes jlTurn{0%{transform:translateY(0) rotateX(9deg) rotateY(-28deg)}18.4%{transform:translateY(calc(var(--s)*-.05)) rotateX(-6deg) rotateY(28deg)}36.7%{transform:translateY(0) rotateX(9deg) rotateY(-28deg)}53%{transform:translateY(calc(var(--s)*-.05)) rotateX(-6deg) rotateY(28deg)}64.2%,70.4%{transform:translateY(calc(var(--s)*-.08)) rotateX(0deg) rotateY(180deg)}83.7%{transform:translateY(calc(var(--s)*-.08)) rotateX(0deg) rotateY(388deg)}100%{transform:translateY(0) rotateX(9deg) rotateY(332deg)}}',
    '@keyframes jlShadow{0%,36.7%,100%{transform:scale(1);opacity:1}18.4%,53%{transform:scale(.88);opacity:.75}64.2%,83.7%{transform:scale(.8);opacity:.6}}',
    '@keyframes jlShine{0%,82%{left:-60%}96%,100%{left:130%}}',
    '.jl-trunk{transform:translateZ(calc(var(--s)*.06))}',
    '.jl-la{transform-origin:50% 62%;transform:translateZ(calc(var(--s)*.11));animation:jlLa 4.2s ease-in-out infinite alternate}',
    '.jl-lb{transform-origin:50% 62%;transform:translateZ(calc(var(--s)*.16));animation:jlLb 3.6s ease-in-out infinite alternate}',
    '.jl-lc{transform-origin:50% 62%;transform:translateZ(calc(var(--s)*.21));animation:jlLc 3.1s ease-in-out infinite alternate}',
    '@keyframes jlLa{from{transform:translateZ(calc(var(--s)*.11)) rotate(-2.5deg)}to{transform:translateZ(calc(var(--s)*.11)) rotate(2.5deg)}}',
    '@keyframes jlLb{from{transform:translateZ(calc(var(--s)*.16)) rotate(3deg) scale(.985)}to{transform:translateZ(calc(var(--s)*.16)) rotate(-3deg) scale(1.015)}}',
    '@keyframes jlLc{from{transform:translateZ(calc(var(--s)*.21)) rotate(-3.5deg)}to{transform:translateZ(calc(var(--s)*.21)) rotate(3.5deg)}}',
    '@media(prefers-reduced-motion:reduce){.jlogo *,.jlogo *::after{animation:none!important}}'
  ].join('\n');

  /* 2026-12-11 대표님 지시: 크리스마스 로고(시안 A · 산타 모자 + 눈). 12/1~12/25만 적용, 12/26 송구영신 스킨 시작과 함께 자동으로 원래 로고.
     미리보기: ?logo=xmas / ?logo=off */
  var XM = false;
  try {
    var md = new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 10);
    var lq = new URLSearchParams(location.search).get('logo');
    XM = lq === 'xmas' || (lq !== 'off' && md >= '12-01' && md <= '12-25');
  } catch (e) {}
  var xcss = [
    '.jlogo span.jx{position:absolute;pointer-events:none;background-repeat:no-repeat;background-size:100% 100%;backface-visibility:hidden;-webkit-backface-visibility:hidden}',
    '.jlogo span.jx.jx-hat{left:44%!important;top:-30%!important;width:66%!important;height:52%!important;transform:translateZ(calc(var(--s)*.24)) rotate(16deg);transform-origin:30% 90%;filter:drop-shadow(0 calc(var(--s)*.02) calc(var(--s)*.02) rgba(0,0,0,.35));background-image:url("data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20100%2080%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27r%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23f0404f%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23a50f1d%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%27M14%2064%20C20%2036%2040%2012%2066%2010%20C78%209%2088%2016%2090%2030%20C84%2027%2076%2029%2072%2036%20C66%2046%2064%2056%2064%2064%20Z%27%20fill%3D%27url(%23r)%27%2F%3E%3Cpath%20d%3D%27M30%2040%20C40%2026%2054%2018%2066%2016%27%20stroke%3D%27%23ff8a95%27%20stroke-width%3D%273%27%20fill%3D%27none%27%20opacity%3D%27.6%27%20stroke-linecap%3D%27round%27%2F%3E%3Crect%20x%3D%276%27%20y%3D%2756%27%20width%3D%2766%27%20height%3D%2718%27%20rx%3D%279%27%20fill%3D%27%23fff%27%2F%3E%3Cpath%20d%3D%27M10%2070%20h58%27%20stroke%3D%27%23d9dee8%27%20stroke-width%3D%273%27%20stroke-linecap%3D%27round%27%2F%3E%3Ccircle%20cx%3D%2790%27%20cy%3D%2731%27%20r%3D%279%27%20fill%3D%27%23fff%27%2F%3E%3Ccircle%20cx%3D%2788%27%20cy%3D%2729%27%20r%3D%273%27%20fill%3D%27%23eef1f6%27%2F%3E%3C%2Fsvg%3E")}',
    '.jlogo span.jx.jx-snow{left:0!important;top:0!important;width:100%!important;height:100%!important;border-radius:26%;overflow:hidden}',
    '.jlogo span.jx.jx-snow::before{content:"";position:absolute;left:0;top:-100%;width:100%;height:200%;background-image:radial-gradient(circle,rgba(140,170,215,.75) 0 1.1px,transparent 1.6px),radial-gradient(circle,rgba(160,185,225,.55) 0 .9px,transparent 1.4px);background-size:calc(var(--s)*.5) calc(var(--s)*.46),calc(var(--s)*.62) calc(var(--s)*.58);background-position:calc(var(--s)*.08) calc(var(--s)*.05),calc(var(--s)*.33) calc(var(--s)*.27);animation:jxFall 10s linear infinite}',
    '.jlogo span.jx.jx-snow::after{content:none}',
    '@keyframes jxFall{to{transform:translateY(50%)}}',
    '@media(prefers-reduced-motion:reduce){.jlogo span.jx::before,.jlogo span.jx::after{animation:none!important}}'
  ].join('\n');
  function run() {
    var imgs = document.querySelectorAll('header.top .brand > img, header.top .brand > .brand-mark > img');
    if (!imgs.length) return;
    var st = document.createElement('style'); st.id = 'jlogo-css'; st.textContent = css + (XM ? '\n' + xcss : ''); document.head.appendChild(st);
    var st2 = document.createElement('style'); st2.id = 'jlogo-since'; st2.textContent = "header.top .brand .brand-mark{display:flex;flex-direction:column;align-items:center;flex:none;font-style:normal;gap:4px;margin-top:8px}header.top .brand .brand-mark .jlogo{--s:48px}header.top .brand .brand-mark>img{width:48px;height:48px}header.top .brand .brand-mark small{display:block;font-size:8.6px;line-height:1;font-weight:700;letter-spacing:-0.03em;color:var(--muted,#5B6B82);white-space:nowrap;position:relative;z-index:2;margin:0;padding:0}@media (max-width:600px){header.top .brand .brand-mark{gap:3px;margin-top:9px}header.top .brand .brand-mark .jlogo{--s:38px}header.top .brand .brand-mark>img{width:38px;height:38px}header.top .brand .brand-mark small{font-size:6.8px;letter-spacing:-0.03em}}"; document.head.appendChild(st2);
    var LY = {"trunk":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20100%20100'%3E%3Cg%20transform%3D'translate(-19.3%20-15.8)%20scale(.113)'%3E%3Crect%20x%3D'589'%20y%3D'484'%20width%3D'28'%20height%3D'372'%20rx%3D'14'%20fill%3D'%238A6A40'%2F%3E%3Cpath%20d%3D'M589%20800%20Q590%20846%20562%20860%20L644%20860%20Q616%20846%20617%20800%20Z'%20fill%3D'%238A6A40'%2F%3E%3Cpath%20d%3D'M470%20866%20Q603%20826%20736%20866%20Z'%20fill%3D'%23D9B98F'%2F%3E%3Cpath%20d%3D'M598%20952%20C500%20950%20430%20910%20418%20832%20C416%20820%20428%20814%20436%20822%20C452%20880%20520%20914%20598%20918%20Z'%20fill%3D'%23F2A07B'%2F%3E%3Cpath%20d%3D'M608%20952%20C706%20950%20776%20910%20788%20832%20C790%20820%20778%20814%20770%20822%20C754%20880%20686%20914%20608%20918%20Z'%20fill%3D'%23EBC874'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E","a":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20100%20100'%3E%3Cg%20transform%3D'translate(-19.3%20-15.8)%20scale(.113)'%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23A99BD9'%20fill-opacity%3D'.86'%20transform%3D'translate(465%20290)%20rotate(40)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%2392B9DE'%20fill-opacity%3D'.86'%20transform%3D'translate(580%20270)%20rotate(-35)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23EBC874'%20fill-opacity%3D'.86'%20transform%3D'translate(665%20310)%20rotate(65)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%238DC0A0'%20fill-opacity%3D'.86'%20transform%3D'translate(745%20305)%20rotate(-57)'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E","b":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20100%20100'%3E%3Cg%20transform%3D'translate(-19.3%20-15.8)%20scale(.113)'%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23E39AAE'%20fill-opacity%3D'.86'%20transform%3D'translate(545%20342)%20rotate(62)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%238DC0A0'%20fill-opacity%3D'.86'%20transform%3D'translate(456%20352)%20rotate(-14)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23EBC874'%20fill-opacity%3D'.86'%20transform%3D'translate(505%20410)%20rotate(-57)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23A99BD9'%20fill-opacity%3D'.86'%20transform%3D'translate(612%20365)%20rotate(25)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23CBA98A'%20fill-opacity%3D'.86'%20transform%3D'translate(686%20382)%20rotate(-3)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23E39AAE'%20fill-opacity%3D'.86'%20transform%3D'translate(768%20397)%20rotate(40)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%2392B9DE'%20fill-opacity%3D'.86'%20transform%3D'translate(821%20452)%20rotate(80)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23CBA98A'%20fill-opacity%3D'.86'%20transform%3D'translate(405%20437)%20rotate(62)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23E39AAE'%20fill-opacity%3D'.86'%20transform%3D'translate(563%20455)%20rotate(-28)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%238DC0A0'%20fill-opacity%3D'.86'%20transform%3D'translate(640%20428)%20rotate(55)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23A99BD9'%20fill-opacity%3D'.86'%20transform%3D'translate(735%20462)%20rotate(-30)'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E","c":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20100%20100'%3E%3Cg%20transform%3D'translate(-19.3%20-15.8)%20scale(.113)'%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%2392B9DE'%20fill-opacity%3D'.86'%20transform%3D'translate(477%20475)%20rotate(24)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%2392B9DE'%20fill-opacity%3D'.86'%20transform%3D'translate(652%20470)%20rotate(62)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23A99BD9'%20fill-opacity%3D'.86'%20transform%3D'translate(500%20555)%20rotate(66)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%238DC0A0'%20fill-opacity%3D'.86'%20transform%3D'translate(573%20522)%20rotate(36)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23CBA98A'%20fill-opacity%3D'.86'%20transform%3D'translate(651%20560)%20rotate(-60)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23EBC874'%20fill-opacity%3D'.86'%20transform%3D'translate(751%20530)%20rotate(18)'%2F%3E%3Cpath%20d%3D'M%20-59%200%20Q%200%20-61.2%2059%200%20Q%200%2061.2%20-59%200%20Z'%20fill%3D'%23E39AAE'%20fill-opacity%3D'.86'%20transform%3D'translate(595%20604)%20rotate(-20)'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E"};
    var L = function (k, c) { return '<img class="jl-' + c + '" src="' + LY[k] + '" alt="" draggable="false">'; };
    imgs.forEach(function (img) {
      var s = document.createElement('span'); s.className = 'jlogo'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '중부산동심 로고');
      s.innerHTML = '<span class="jl-tile"><i></i><i></i><i></i><i></i><i></i><i></i><em class="jl-back">동심</em>'
        + '<b class="jl-face"></b>'
        + L('trunk','trunk') + L('a','la') + L('b','lb') + L('c','lc')
        + '</span><i class="jl-shadow"></i>';
      if (XM) {
        var t = s.querySelector('.jl-tile'), f = s.querySelector('.jl-face');
        var sn = document.createElement('span'); sn.className = 'jx jx-snow'; f.appendChild(sn);
        var h = document.createElement('span'); h.className = 'jx jx-hat'; t.appendChild(h);
      }
      img.replaceWith(s);
      /* 2026-12-12 대표님 요청: 모든 페이지 로고 밑 Since 2017 (로고 너비 안) */
      var p = s.parentNode;
      if (p && !(p.classList && p.classList.contains('brand-mark'))) { var w = document.createElement('i'); w.className = 'brand-mark'; p.insertBefore(w, s); w.appendChild(s); var sm = document.createElement('small'); sm.textContent = 'Since 2017'; w.appendChild(sm); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
