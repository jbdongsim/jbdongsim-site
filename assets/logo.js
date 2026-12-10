/* 중부산동심 움직이는 로고 (2026-12-01 v6, 2026-12-11 v7 크리스마스 산타 모자 12/1~12/25)
   희망교육 방식: 네모 판(두께 있음) 위로 해·새싹·책장·반짝이가 서로 다른 높이에 떠 있어 돌 때 분리돼 보임.
   움직임: 좌우로 크게 두 번 흔들림 → 한 바퀴 돌며 뒷면 "동심"에서 0.8초 멈춤 → 앞면으로 돌아옴 (13초 주기, 뒷면 멈춤 0.8초 유지) */
(function () {
  if (window.__jbLogo) return; window.__jbLogo = 1;
  var V = '4';
  var css = [
    '.jlogo{--s:50px;position:relative;display:block;flex:none;width:var(--s);height:var(--s);perspective:calc(var(--s)*4.4)}',
    '@media(max-width:600px){.jlogo{--s:42px}}',
    '.jlogo span,.jlogo i,.jlogo b,.jlogo em,.jlogo img{position:absolute;left:0;top:0;width:100%;height:100%;display:block}',
    'header.top .brand .jlogo span,header.top .brand .jlogo i,header.top .brand .jlogo b,header.top .brand .jlogo em,header.top .brand .jlogo img,header.top .brand .jlogo u{margin:0!important;padding:0!important;max-width:none!important;min-height:0!important;object-fit:fill!important;white-space:normal}',
    'header.top .brand .jlogo img{width:100%!important;height:100%!important;border-radius:0!important;box-shadow:none!important}',
    '.jl-tile,.jl-orb{transform-style:preserve-3d}',
    '.jl-tile{transform:rotateX(9deg) rotateY(-28deg);animation:jlTurn 13s ease-in-out infinite;will-change:transform}',
    /* 판 두께 */
    '.jl-tile>i{border-radius:26%;background:#0B1733}',
    '.jl-tile>i:nth-child(1){transform:translateZ(calc(var(--s)*-.02));background:#22407A}',
    '.jl-tile>i:nth-child(2){transform:translateZ(calc(var(--s)*-.04));background:#1B3466}',
    '.jl-tile>i:nth-child(3){transform:translateZ(calc(var(--s)*-.06));background:#152A54}',
    '.jl-tile>i:nth-child(4){transform:translateZ(calc(var(--s)*-.08));background:#102143}',
    '.jl-tile>i:nth-child(5){transform:translateZ(calc(var(--s)*-.10));background:#0C1936}',
    '.jl-tile>i:nth-child(6){transform:translateZ(calc(var(--s)*-.12));background:linear-gradient(135deg,#1A2F5E,#081128)}',
    /* 앞판: 바탕만 (그림은 따로 떠 있음) */
    '.jl-face{border-radius:26%;overflow:hidden;background:linear-gradient(135deg,#2B4C8C 0%,#11265A 55%,#071434 100%);backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),inset 0 calc(var(--s)*.03) calc(var(--s)*.06) rgba(255,255,255,.12)}',
    '.jl-face::before{content:"";position:absolute;left:18%;right:18%;top:78%;height:9%;border-radius:50%;background:rgba(0,0,0,.38);filter:blur(1px)}',
    '.jl-face::after{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:24%;background:rgba(255,255,255,.2);transform:skewX(-18deg);animation:jlShine 13s linear infinite}',
    '.jl-glow{border-radius:50%;background:radial-gradient(circle at 49.9% 23.6%,rgba(255,214,110,.5) 0,rgba(255,214,110,.16) 13%,rgba(255,214,110,0) 22%);transform-origin:49.9% 23.6%;animation:jlGlow 2.6s ease-in-out infinite alternate}',
    /* 뒷면 */
    '.jl-back{font-style:normal;border-radius:26%;transform:translateZ(calc(var(--s)*-.122)) rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;background:radial-gradient(120% 90% at 30% 15%,#1D3566 0%,#0D1A3A 60%,#081128 100%);display:flex!important;align-items:center;justify-content:center;color:#F5B841;font-family:"GmarketSans","Pretendard",sans-serif;font-weight:800;font-size:calc(var(--s)*.34);letter-spacing:-.04em;line-height:1;text-shadow:0 0 calc(var(--s)*.12) rgba(245,184,65,.45)}',
    /* 떠 있는 그림 층 */
    '.jl-tile img{pointer-events:none;backface-visibility:hidden;-webkit-backface-visibility:hidden;filter:drop-shadow(0 calc(var(--s)*.025) calc(var(--s)*.02) rgba(0,0,0,.45))}',
    '.jl-bookL,.jl-bookR{transform-origin:49.6% 80%}',
    '.jl-bookL{transform:translateZ(calc(var(--s)*.09)) rotateY(8deg);animation:jlBookL 3s ease-in-out infinite alternate}',
    '.jl-bookR{transform:translateZ(calc(var(--s)*.09)) rotateY(-8deg);animation:jlBookR 3s ease-in-out infinite alternate}',
    '.jl-plant{transform-origin:49.6% 70%;transform:translateZ(calc(var(--s)*.16));animation:jlSway 4s ease-in-out infinite alternate}',
    '.jl-spark{transform:translateZ(calc(var(--s)*.12));animation:jlTw 1.3s ease-in-out infinite alternate}',
    '.jl-orb{transform:translateZ(calc(var(--s)*.2));animation:jlOrb 8s linear infinite}',
    '.jl-sunw{transform:translateZ(calc(var(--s)*.035));animation:jlCt 8s linear infinite;transform-style:preserve-3d}',
    '.jl-sun{transform-origin:49.9% 23.6%;animation:jlSun 10.5s linear infinite}',
    '.jl-shadow{left:10%!important;top:auto!important;width:80%!important;bottom:calc(var(--s)*-.17);height:calc(var(--s)*.14)!important;border-radius:50%;background:radial-gradient(closest-side,rgba(18,41,74,.4),rgba(18,41,74,0));animation:jlShadow 13s ease-in-out infinite}',
    /* 회전: 희망교육과 같은 큰 흔들림 + 한 바퀴, 뒷면에서 0.8초 멈춤 */
    '@keyframes jlTurn{0%{transform:translateY(0) rotateX(9deg) rotateY(-28deg)}18.4%{transform:translateY(calc(var(--s)*-.05)) rotateX(-6deg) rotateY(28deg)}36.7%{transform:translateY(0) rotateX(9deg) rotateY(-28deg)}53%{transform:translateY(calc(var(--s)*-.05)) rotateX(-6deg) rotateY(28deg)}64.2%,70.4%{transform:translateY(calc(var(--s)*-.08)) rotateX(0deg) rotateY(180deg)}83.7%{transform:translateY(calc(var(--s)*-.08)) rotateX(0deg) rotateY(388deg)}100%{transform:translateY(0) rotateX(9deg) rotateY(332deg)}}',
    '@keyframes jlShadow{0%,36.7%,100%{transform:scale(1);opacity:1}18.4%,53%{transform:scale(.88);opacity:.75}64.2%,83.7%{transform:scale(.8);opacity:.6}}',
    '@keyframes jlShine{0%,82%{left:-60%}96%,100%{left:130%}}',
    '@keyframes jlGlow{from{transform:scale(.85);opacity:.5}to{transform:scale(1.25);opacity:1}}',
    '@keyframes jlSun{to{transform:rotate(360deg)}}',
    '@keyframes jlOrb{from{transform:translateZ(calc(var(--s)*.2)) rotateY(0deg)}to{transform:translateZ(calc(var(--s)*.2)) rotateY(360deg)}}',
    '@keyframes jlCt{from{transform:translateZ(calc(var(--s)*.035)) rotateY(0deg)}to{transform:translateZ(calc(var(--s)*.035)) rotateY(-360deg)}}',
    '@keyframes jlSway{from{transform:translateZ(calc(var(--s)*.16)) rotate(-7deg)}to{transform:translateZ(calc(var(--s)*.16)) rotate(7deg)}}',
    '@keyframes jlBookL{from{transform:translateZ(calc(var(--s)*.09)) rotateY(0deg)}to{transform:translateZ(calc(var(--s)*.09)) rotateY(34deg)}}',
    '@keyframes jlBookR{from{transform:translateZ(calc(var(--s)*.09)) rotateY(0deg)}to{transform:translateZ(calc(var(--s)*.09)) rotateY(-34deg)}}',
    '@keyframes jlTw{from{opacity:.25;transform:translateZ(calc(var(--s)*.12)) scale(.96)}to{opacity:1;transform:translateZ(calc(var(--s)*.12)) scale(1)}}',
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
    '.jlogo span.jx.jx-snow::before,.jlogo span.jx.jx-snow::after{content:"";position:absolute;left:0;top:-100%;width:100%;height:200%;background-image:radial-gradient(circle,rgba(255,255,255,.95) 0 1.3px,transparent 1.8px),radial-gradient(circle,rgba(255,255,255,.75) 0 1px,transparent 1.5px);background-size:calc(var(--s)*.27) calc(var(--s)*.27),calc(var(--s)*.19) calc(var(--s)*.21);background-position:0 0,calc(var(--s)*.09) calc(var(--s)*.07);animation:jxFall 6s linear infinite}',
    '.jlogo span.jx.jx-snow::after{animation-duration:9s;opacity:.7;background-position:calc(var(--s)*.05) calc(var(--s)*.12),calc(var(--s)*.14) 0}',
    '@keyframes jxFall{to{transform:translateY(50%)}}',
    '@media(prefers-reduced-motion:reduce){.jlogo span.jx::before,.jlogo span.jx::after{animation:none!important}}'
  ].join('\n');
  function run() {
    var imgs = document.querySelectorAll('header.top .brand > img');
    if (!imgs.length) return;
    var st = document.createElement('style'); st.id = 'jlogo-css'; st.textContent = css + (XM ? '\n' + xcss : ''); document.head.appendChild(st);
    var L = function (k) { return '<img class="jl-' + k + '" src="/images/logo-' + k + '.png?v=' + V + '" alt="" draggable="false">'; };
    imgs.forEach(function (img) {
      var s = document.createElement('span'); s.className = 'jlogo'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '중부산동심 로고');
      s.innerHTML = '<span class="jl-tile"><i></i><i></i><i></i><i></i><i></i><i></i><em class="jl-back">동심</em>'
        + '<b class="jl-face"><u class="jl-glow"></u></b>'
        + L('bookL') + L('bookR') + L('spark') + L('plant')
        + '<span class="jl-orb"><span class="jl-sunw">' + L('sun') + '</span></span>'
        + '</span><i class="jl-shadow"></i>';
      if (XM) {
        var t = s.querySelector('.jl-tile'), f = s.querySelector('.jl-face');
        var sn = document.createElement('span'); sn.className = 'jx jx-snow'; f.appendChild(sn);
        var h = document.createElement('span'); h.className = 'jx jx-hat'; t.appendChild(h);
      }
      img.replaceWith(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
