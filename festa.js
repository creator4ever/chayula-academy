// 크리스마스 꾸밈. 이 파일 하나에 다 들어 있다. END 가 지나면 저절로 꺼지고, 바로 끄려면 END 를 지난 날짜로 바꾼다.
// 다시 켜거나 다른 행사로 바꿀 때도 이 파일만 고친다. 다크와 라이트 단추는 그대로 쓸 수 있다.
(() => {
  const END = '2027-01-01T00:00:00+09:00';
  if (Date.now() >= Date.parse(END)) return;
  const root = document.documentElement;
  root.dataset.festa = 'xmas';
  const url = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}")`;

  // 머리말 아래 전구 줄. 두 벌을 겹쳐 천천히 번갈아 밝아진다.
  const COL = ['#e5484d', '#f2c14e', '#3fae6a', '#f4efe2'];
  const bulbs = on => COL.map((c, i) => {
    const x = 16 + i * 32, y = i % 2 ? 7 : 5;
    return (i % 2 == on ? `<circle cx="${x}" cy="${y + 5}" r="7" fill="${c}" opacity=".28"/>` : '') + `<rect x="${x - 1.5}" y="${y - 1}" width="3" height="3" fill="#3b4a41"/><ellipse cx="${x}" cy="${y + 5}" rx="2.8" ry="4" fill="${c}"/>`;
  }).join('');
  const WIRE = '<path d="M0 1Q16 9 32 5T64 5T96 5T128 1" fill="none" stroke="#3b4a41" stroke-width="1.3"/>';
  const lights = on => url(128, 20, WIRE + bulbs(on));

  const HAT = url(40, 32, '<path d="M6 24C8 11 17 3 28 5c5 1 8 5 7 10-3-3-6-3-8-1 2 3 3 6 3 10z" fill="#d1343b"/><path d="M27 14c-1 3 1 6 3 10h-6c1-4 1-7 3-10z" fill="#a8242b"/><rect x="3" y="22" width="30" height="7" rx="3.5" fill="#f6f3ea"/><circle cx="35" cy="17" r="4" fill="#f6f3ea"/>');

  // 바닥의 눈밭과 나무
  const tree = (x, y, s, c, snow) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="0" width="4" height="7" fill="#5b4330"/><path d="M0-40L11-22H6L15-9H8L18 2H-18L-8-9H-15L-6-22H-11z" fill="${c}"/><path d="M0-40L6-30Q2-32 0-29Q-3-32-6-30z" fill="${snow}"/></g>`;
  const scene = (back, front, t1, t2, snow) => url(720, 84, `<path d="M0 60Q120 34 260 54T520 50T720 60V84H0z" fill="${back}"/>${tree(70, 52, .7, t2, snow)}${tree(212, 50, .55, t2, snow)}${tree(430, 52, .75, t2, snow)}${tree(640, 52, .6, t2, snow)}${tree(120, 66, 1, t1, snow)}${tree(330, 68, .85, t1, snow)}${tree(560, 66, 1.05, t1, snow)}<path d="M0 72Q90 58 200 70T420 70T600 68T720 72V84H0z" fill="${front}"/>`);

  const css = document.createElement('style');
  css.textContent = `
:root[data-festa]{--bg:#0b1410;--p:#131d18;--p2:#1b2821;--l:#2c3d34;--deep:#101915;--top:#08100c;--tag:#0b130f;--fld:#0c1511;--b2:#4c5f55}
:root[data-festa][data-skin=light]{--bg:#e6efe9;--p:#fff;--p2:#eff5f1;--l:#cbd8d0;--deep:#f5f9f6;--top:#fff;--tag:#f1f6f3;--fld:#fff;--b2:#93a59b}
[data-festa] :is(.bt.m,.on .st,.tog [aria-pressed=true]){background:#b3282e;border-color:#b3282e;color:#fff}
[data-festa] .bt.m:hover{background:#c5343a;border-color:#c5343a}
[data-festa] :where(.top){position:relative}
[data-festa] .top::before,[data-festa] .top::after{content:"";position:absolute;left:0;right:0;top:100%;height:20px;background:${lights(0)} 0 0/128px 20px repeat-x;pointer-events:none}
[data-festa] .top::after{background-image:${lights(1)};animation:festa 5s ease-in-out infinite}
[data-festa] .top h1:not([id])::before{top:-2px}
[data-festa] .vs{padding-top:22px}
@keyframes festa{50%{opacity:0}}
[data-festa] .top h1{position:relative}
[data-festa] .top h1::before{content:"";position:absolute;left:-11px;top:-9px;width:20px;height:16px;background:${HAT} 0 0/contain no-repeat;transform:rotate(-22deg);pointer-events:none}
[data-festa] footer::before{content:"";display:block;height:84px;margin-bottom:16px;background:${scene('#22332b', '#33473d', '#1f5a3c', '#17412c', '#dfe9e4')} 50% 100%/720px 84px repeat-x}
[data-festa][data-skin=light] footer::before{background-image:${scene('#d3e1d9', '#ffffff', '#2f7a52', '#6ea487', '#ffffff')}}
[data-festa] footer{border-top:0;padding-top:0}
#snow{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
@media(prefers-reduced-motion:reduce){[data-festa] .top::after{animation:none}}`;
  document.head.append(css);

  // 눈은 글 상자 뒤에서만 내려 글을 가리지 않는다. 움직임 줄이기를 켠 기기에서는 내리지 않는다.
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  addEventListener('DOMContentLoaded', () => {
    const cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.id = 'snow';
    cv.setAttribute('aria-hidden', 'true');
    document.body.prepend(cv);
    let W, H, flakes = [], last = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * d; cv.height = H * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(70, Math.round(W * H / 14000));
      flakes = Array.from({ length: n }, (_, i) => flakes[i] || { x: Math.random(), y: Math.random(), r: 1 + Math.random() * 1.8, v: 14 + Math.random() * 20, p: Math.random() * 7 });
    };
    const draw = now => {
      requestAnimationFrame(draw);
      if (now - last < 32) return;
      const dt = Math.min(.1, (now - last) / 1000);
      last = now;
      c.clearRect(0, 0, W, H);
      c.fillStyle = root.dataset.skin == 'light' ? '#a9c0b4' : '#dfeae5';
      for (const f of flakes) {
        f.y += f.v * dt / H;
        if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
        c.globalAlpha = .25 + f.r / 6;
        c.beginPath();
        c.arc(f.x * W + Math.sin(now / 2400 + f.p) * 12, f.y * H, f.r, 0, 7);
        c.fill();
      }
    };
    size();
    addEventListener('resize', size);
    requestAnimationFrame(draw);
  });
})();
