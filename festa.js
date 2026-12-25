// 새해맞이 꾸밈. 이 파일 하나에 다 들어 있다. END 가 지나면 저절로 꺼지고, 바로 끄려면 END 를 지난 날짜로 바꾼다.
// 다시 켜거나 다른 행사로 바꿀 때도 이 파일만 고친다. 다크와 라이트 단추는 그대로 쓸 수 있다.
(() => {
  const END = '2027-01-08T00:00:00+09:00', NEW = '2027-01-01T00:00:00+09:00';
  if (Date.now() >= Date.parse(END)) return;
  const root = document.documentElement;
  root.dataset.festa = 'newyear';
  const url = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}")`;

  // 인사말. 해가 바뀌기 전과 후에 모두 맞는 말이고, 일본어만 전과 후의 인사가 달라 날짜로 바꾼다.
  const HI = {
    ko: '2027 새해 복 많이 받으세요', en: 'Happy New Year 2027', zh: '2027 新年快樂', th: 'สวัสดีปีใหม่ 2027', vi: 'Chúc mừng năm mới 2027',
    ja: Date.now() < Date.parse(NEW) ? 'よいお年をお迎えください' : '明けましておめでとうございます',
  }[root.lang.slice(0, 2)] || 'Happy New Year 2027';

  // 머리말 아래 청사초롱 줄. 두 벌을 겹쳐 천천히 번갈아 밝아진다.
  const lamp = (x, y) => `<path d="M${x} ${y - 3}v3" stroke="#6b5a3a"/><path d="M${x - 3} ${y}h6l1.4 5h-8.8z" fill="#d8433a"/><path d="M${x - 4.4} ${y + 5}h8.8L${x + 3} ${y + 10}h-6z" fill="#3b6fc4"/><path d="M${x - 3} ${y}h6M${x - 3} ${y + 10}h6" stroke="#e9c46a"/><path d="M${x} ${y + 10}v3" stroke="#e9c46a"/>`;
  const lamps = on => [[24, 5], [72, 5], [120, 5], [168, 5]].map(([x, y], i) => (i % 2 == on ? `<circle cx="${x}" cy="${y + 5}" r="10" fill="#ffcf6b" opacity=".3"/>` : '') + lamp(x, y)).join('');
  const WIRE = '<path d="M0 1Q24 5 48 1T96 1T144 1T192 1" fill="none" stroke="#6b5a3a" stroke-width="1.2"/>';
  const lights = on => url(192, 22, WIRE + lamps(on));

  // 제목 옆의 작은 폭죽
  const ray = (n, r, q, c) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, x = Math.cos(a), y = Math.sin(a); return `<path d="M${16 + x * r} ${16 + y * r}L${16 + x * q} ${16 + y * q}" stroke="${c[i % c.length]}" stroke-width="2.6" stroke-linecap="round"/>`; }).join('');
  const BURST = url(32, 32, ray(10, 6, 13, ['#f2c14e', '#e8604c']) + '<circle cx="16" cy="16" r="2.4" fill="#fff2c9"/>');

  // 바닥의 해돋이. 해는 가운데 하나, 산은 옆으로 이어진다.
  const sun = (c, glow) => url(420, 150, `<defs><radialGradient id="g"><stop offset="0" stop-color="${glow}" stop-opacity=".6"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs><ellipse cx="210" cy="110" rx="210" ry="76" fill="url(#g)"/><circle cx="210" cy="106" r="30" fill="${c}"/>`);
  const hills = (a, b, c) => url(720, 72, `<path d="M0 34L60 16 118 36 190 10 262 38 330 26 392 40 470 14 540 36 610 18 668 36 720 34V72H0z" fill="${a}"/><path d="M0 50L84 32 160 52 246 34 330 54 420 38 520 54 604 34 720 50V72H0z" fill="${b}"/><path d="M0 62Q90 50 180 60T360 60T540 60T720 62V72H0z" fill="${c}"/>`);
  const scene = (s, h) => `${h} 50% 100%/720px 72px repeat-x,${s} 50% 100%/420px 150px no-repeat`;

  const css = document.createElement('style');
  css.textContent = `
:root[data-festa]{--bg:#0c1020;--p:#141a2c;--p2:#1d2439;--l:#2f3853;--deep:#10162a;--top:#090c19;--tag:#0c1122;--fld:#0d1224;--b2:#525d7e}
:root[data-festa][data-skin=light]{--bg:#f7efe4;--p:#fff;--p2:#fbf5ec;--l:#e3d6c3;--deep:#fdf9f3;--top:#fff;--tag:#faf4ea;--fld:#fff;--b2:#b09d84}
[data-festa] :is(.bt.m,.on .st,.tog [aria-pressed=true]){background:#b8372b;border-color:#b8372b;color:#fff}
[data-festa] .bt.m:hover{background:#c94536;border-color:#c94536}
[data-festa] :where(.top){position:relative}
[data-festa] .top::before,[data-festa] .top::after{content:"";position:absolute;left:0;right:0;top:100%;height:22px;background:${lights(0)} 0 0/192px 22px repeat-x;pointer-events:none}
[data-festa] .top::after{background-image:${lights(1)};animation:festa 5s ease-in-out infinite}
[data-festa] .top h1:not([id])::before{top:-2px}
[data-festa] .vs{padding-top:24px}
@keyframes festa{50%{opacity:0}}
[data-festa] .top h1{position:relative}
[data-festa] .top h1::before{content:"";position:absolute;left:-13px;top:-9px;width:18px;height:18px;background:${BURST} 0 0/contain no-repeat;pointer-events:none}
[data-festa] footer::before{content:"${HI}";display:block;height:150px;margin-bottom:16px;padding-top:12px;box-sizing:border-box;text-align:center;font-size:19px;font-weight:700;color:#f2cf7a;background:${scene(sun('#f0603c', '#ff9a4d'), hills('#2a3352', '#1f2742', '#171d33'))}}
[data-festa][data-skin=light] footer::before{color:#9a3a22;background:${scene(sun('#ee5a38', '#ffb26b'), hills('#d9c3a8', '#c4a98a', '#ad9072'))}}
[data-festa] footer{border-top:0;padding-top:0}
#festa{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
@media(prefers-reduced-motion:reduce){[data-festa] .top::after{animation:none}}`;
  document.head.append(css);

  // 불꽃놀이는 글 상자 뒤에서만 터져 글을 가리지 않는다. 움직임 줄이기를 켠 기기에서는 터지지 않는다.
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  addEventListener('DOMContentLoaded', () => {
    const cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.id = 'festa';
    cv.setAttribute('aria-hidden', 'true');
    document.body.prepend(cv);
    const DARK = ['#f2c14e', '#ff7a59', '#7fb2ff', '#fff0c2'], LIGHT = ['#d9992b', '#d8553a', '#5f8fd0', '#c98a4a'];
    let W, H, last = 0, next = 0, fire = [];
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * d; cv.height = H * d;
      c.setTransform(d, 0, 0, d, 0, 0);
    };
    // 넓은 화면에서는 글 상자가 없는 양옆에서 더 자주 터진다.
    const burst = () => {
      const side = (W - 1280) / 2, x = side > 60 && Math.random() < .75 ? (Math.random() < .5 ? Math.random() * side : W - Math.random() * side) : Math.random() * W;
      const n = 26, v = 55 + Math.random() * 45, k = Math.floor(Math.random() * 4);
      fire.push({ x, y: H * (.12 + Math.random() * .6), t: 0, k, p: Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, s = v * (i % 2 ? 1 : .62); return [Math.cos(a) * s, Math.sin(a) * s]; }) });
    };
    const draw = now => {
      requestAnimationFrame(draw);
      if (now - last < 32) return;
      const dt = Math.min(.1, (now - last) / 1000);
      last = now;
      if (now > next) { burst(); next = now + 1500 + Math.random() * 1500; }
      c.clearRect(0, 0, W, H);
      c.lineWidth = 1.8;
      c.lineCap = 'round';
      const light = root.dataset.skin == 'light', col = light ? LIGHT : DARK;
      fire = fire.filter(f => (f.t += dt) < 2.2);
      for (const f of fire) {
        // 처음에 빠르게 퍼지고 점점 느려지며 아래로 처진다.
        const at = t => [1 - Math.exp(-2.6 * t), 14 * t * t], [a, g] = at(f.t), [b, h] = at(Math.max(0, f.t - .13));
        c.globalAlpha = Math.max(0, 1 - f.t / 2.2) * (light ? .6 : .7) * (W < 700 ? .5 : 1);  // 휴대폰은 여백이 없어 흐리게
        f.p.forEach(([x, y], i) => {
          c.strokeStyle = col[(f.k + i % 2) % 4];
          c.beginPath();
          c.moveTo(f.x + x * b, f.y + y * b + h);
          c.lineTo(f.x + x * a, f.y + y * a + g);
          c.stroke();
        });
      }
      c.globalAlpha = 1;
    };
    size();
    addEventListener('resize', size);
    requestAnimationFrame(draw);
  });
})();
