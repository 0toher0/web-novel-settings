/* 📲 앱 설치 버튼 — 공개 웹 배포본에만 들어간다(deploy.py가 넣음).
   크롬·엣지·삼성인터넷: 설치 창 / 아이폰: 공유 → 홈 화면에 추가 안내 / 카카오톡 등 앱 안 브라우저: 외부 브라우저 안내 */
(() => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  const ua = navigator.userAgent || '';
  const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const inApp = /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|BAND\//i.test(ua);
  const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (standalone()) return;
  let evt = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); evt = e; });
  const nav = document.querySelector('header nav');
  if (!nav) return;
  const b = document.createElement('a');
  b.href = '#'; b.textContent = '📲 앱 설치'; b.className = 'install-btn';
  b.setAttribute('role', 'button');
  nav.appendChild(b);
  const st = document.createElement('style');
  st.textContent = '.install-btn{color:#b3261e!important}';
  document.head.appendChild(st);
  b.addEventListener('click', async ev => {
    ev.preventDefault();
    if (evt && !inApp) {
      const e = evt; evt = null;
      try { e.prompt(); const r = await e.userChoice; if (r && r.outcome === 'accepted') b.remove(); return; } catch (err) {}
    }
    let msg;
    if (inApp) msg = '카카오톡 같은 앱 안에서는 설치할 수 없습니다.\n오른쪽 위(또는 아래) ⋮ 메뉴 → "다른 브라우저로 열기"를 누른 뒤, 그 브라우저에서 다시 "📲 앱 설치"를 눌러 주세요.';
    else if (ios) msg = '아이폰·아이패드(사파리):\n1) 화면 아래 공유 버튼(⬆︎)\n2) "홈 화면에 추가"\n3) 오른쪽 위 "추가"';
    else msg = '브라우저 메뉴에서 설치합니다.\n· PC 크롬·엣지: 주소창 오른쪽의 설치 아이콘(⊕) 또는 ⋮ 메뉴 → "앱 설치"/"바로가기 만들기"(바탕화면에 추가)\n· 안드로이드: ⋮ 메뉴 → "홈 화면에 추가" 또는 "앱 설치"';
    alert(msg);
  });
})();
