// 방문 통계(Google 애널리틱스). 공개 사이트에서만 불러온다. 관리 페이지와 claude.ai 에서는 세지 않는다.
// 하단의 "방문 집계에서 빼기"([data-stat])를 누르면 이 브라우저의 방문은 세지 않는다.
(() => {
  const ID = 'G-6Z0KLW9Z78', lc = document.documentElement.lang.slice(0, 2), board = location.pathname.includes('/board/');
  const [ON, OFF] = { en: ['Count my visits', 'Do not count my visits'], zh: ['重新統計我的訪問', '不要統計我的訪問'], ja: ['自分の訪問を集計する', '自分の訪問を集計しない'], th: ['นับการเข้าชมของฉัน', 'ไม่ต้องนับการเข้าชมของฉัน'] }[lc] || ['방문 다시 집계하기', '방문 집계에서 빼기'];
  let off = false;
  try { off = localStorage.nostat === '1' } catch {}
  const label = () => document.querySelectorAll('[data-stat]').forEach(b => {
    b.hidden = false;
    b.textContent = off ? ON : OFF;
  });
  document.addEventListener('click', ev => {
    if (!ev.target.closest('[data-stat]')) return;
    off = !off;
    try { off ? localStorage.nostat = '1' : delete localStorage.nostat } catch {}
    window['ga-disable-' + ID] = off;
    label();
    if (!off) start();
  });
  let on = false;
  const gtag = function () { dataLayer.push(arguments) };
  // 어느 탭을 보는지. 게시판의 글 주소는 보내지 않는다.
  const tab = () => { if (on && !off && !board) gtag('event', 'tab_view', { tab: location.hash.slice(1).split('-')[0] || 'set' }) };
  const start = () => {
    if (on) return;
    on = true;
    window.dataLayer = window.dataLayer || [];
    // 쿠키를 심기 전에 동의가 필요한 곳(유럽 경제 지역, 영국, 스위스, 태국)에서는 쿠키를 심지 않는다. 광고용 쿠키는 어디서나 끈다.
    const no = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    gtag('consent', 'default', { ...no, analytics_storage: 'granted' });
    gtag('consent', 'default', { ...no, analytics_storage: 'denied', region: 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH TH'.split(' ') });
    gtag('js', new Date());
    gtag('config', ID, { page_location: location.origin + location.pathname + location.search, allow_google_signals: false, allow_ad_personalization_signals: false, content_group: board ? 'board' : lc, ...(board && { page_title: '게시판' }) });
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(s);
    tab();
  };
  window['ga-disable-' + ID] = off;
  label();
  if (!off) start();
  addEventListener('hashchange', tab);
})();
