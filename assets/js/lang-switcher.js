document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('lang-switch-btn');
  const banner = document.getElementById('lang-banner');
  const bannerText = document.getElementById('lang-banner-text');
  const switchBtn = document.getElementById('lang-banner-switch');
  const dismissBtn = document.getElementById('lang-banner-dismiss');
  const numEl = document.getElementById('lang-countdown-num');
  if (!btn || !banner) return;

  const STORAGE_KEY = 'preferred_lang';
  const currentLang = btn.dataset.current;
  const targetUrl = btn.dataset.target;
  const isEnPage = currentLang === 'en';
  let countdownTimer = null;

  btn.addEventListener('click', function () {
    const nextLang = isEnPage ? 'zh' : 'en';
    localStorage.setItem(STORAGE_KEY, nextLang);
    window.location.href = targetUrl;
  });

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
    if (countdownTimer) clearInterval(countdownTimer);
    if (savePref) {
      const stayLang = isEnPage ? 'en' : 'zh';
      localStorage.setItem(STORAGE_KEY, stayLang);
    }
    banner.classList.add('is-hiding');
    setTimeout(function () {
      banner.hidden = true;
      banner.classList.remove('is-active', 'is-hiding');
    }, 350);
  }

  if (shouldShow) {
    let secondsLeft = 7;
    if (numEl) numEl.textContent = secondsLeft;
    banner.hidden = false;

    void banner.offsetWidth;
    banner.classList.add('is-active');

    countdownTimer = setInterval(function () {
      secondsLeft -= 1;
      if (numEl && secondsLeft >= 0) {
        numEl.textContent = secondsLeft;
      }
      if (secondsLeft <= 0) {
        closeBanner(false);
      }
    }, 1000);
  }

  switchBtn.addEventListener('click', function () {
    if (countdownTimer) clearInterval(countdownTimer);
    const nextLang = isEnPage ? 'zh' : 'en';
    localStorage.setItem(STORAGE_KEY, nextLang);
    window.location.href = targetUrl;
  });

  dismissBtn.addEventListener('click', function () {
    closeBanner(true);
  });
});
