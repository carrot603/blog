document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('lang-switch-btn');
  const banner = document.getElementById('lang-banner');
  const bannerText = document.getElementById('lang-banner-text');
  const switchBtn = document.getElementById('lang-banner-switch');
  const dismissBtn = document.getElementById('lang-banner-dismiss');
  const numEl = document.getElementById('lang-countdown-num');
  const ringFg = document.getElementById('lang-ring-progress');

  if (!banner || !bannerText || !switchBtn) return;

  const STORAGE_KEY = 'preferred_lang';
  const currentLang = (btn && btn.dataset.current) || document.documentElement.lang || 'zh-tw';
  const targetUrl = (btn && btn.dataset.target) || (currentLang.toLowerCase().startsWith('en') ? '/' : '/en/');
  const isEnPage = currentLang.toLowerCase().startsWith('en');
  let countdownTimer = null;

  function goTargetLang() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    const nextLang = isEnPage ? 'zh' : 'en';
    localStorage.setItem(STORAGE_KEY, nextLang);
    window.location.href = targetUrl;
  }

  if (btn) {
    btn.addEventListener('click', goTargetLang);
  }

  if (localStorage.getItem(STORAGE_KEY)) return;

  const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
    .map(function (l) { return l.toLowerCase(); });

  const prefersEn = langs.some(function (l) { return l.startsWith('en'); });
  const prefersZh = langs.some(function (l) { return l.startsWith('zh'); });

  let shouldShow = false;

  if (prefersEn && !prefersZh && !isEnPage) {
    bannerText.textContent = 'Prefer reading in English?';
    switchBtn.textContent = 'View English site >';
    shouldShow = true;
  } else if (prefersZh && isEnPage) {
    bannerText.textContent = '要切換為繁體中文版嗎？';
    switchBtn.textContent = '切換為繁體中文 >';
    shouldShow = true;
  }

  function closeBanner(savePref) {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    if (savePref) {
      const stayLang = isEnPage ? 'en' : 'zh';
      localStorage.setItem(STORAGE_KEY, stayLang);
    }
    banner.classList.remove('is-active');
    banner.classList.add('is-hiding');
    setTimeout(function () {
      banner.hidden = true;
      banner.classList.remove('is-hiding');
      if (ringFg) {
        ringFg.style.animation = 'none';
      }
    }, 350);
  }

const DURATION = 7000; // 要和 CSS 的 7s 一致
let deadline = 0;

function renderCountdown() {
  const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  if (numEl) numEl.textContent = String(left);
  if (left <= 0) closeBanner(false);
}

function startCountdown() {
  banner.classList.remove('is-hiding', 'is-active');
  banner.hidden = false;
  void banner.offsetWidth;            // 強制 reflow，重新啟動 CSS 動畫
  banner.classList.add('is-active');

  deadline = Date.now() + DURATION;
  renderCountdown();
  countdownTimer = setInterval(renderCountdown, 200); // 高頻檢查，不累加誤差
}

function closeBanner(savePref) {
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
  if (savePref) {
    localStorage.setItem(STORAGE_KEY, isEnPage ? 'en' : 'zh');
  }
  banner.classList.add('is-hiding');   // 淡出期間保留 is-active，圓環不會跳回滿圈
  setTimeout(function () {
    banner.hidden = true;
    banner.classList.remove('is-hiding', 'is-active');
  }, 350);
}

if (shouldShow) {
  if (document.visibilityState === 'visible') {
    startCountdown();
  } else {
    // 背景分頁：等使用者真的看到頁面再開始倒數
    document.addEventListener('visibilitychange', function onVis() {
      if (document.visibilityState === 'visible') {
        document.removeEventListener('visibilitychange', onVis);
        startCountdown();
      }
    });
  }
}
  switchBtn.addEventListener('click', goTargetLang);

  if (dismissBtn) {
    dismissBtn.addEventListener('click', function () {
      closeBanner(true);
    });
  }
});
