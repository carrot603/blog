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

  if (shouldShow) {
    let secondsLeft = 7;
    if (numEl) numEl.textContent = String(secondsLeft);

    banner.classList.remove('is-hiding', 'is-active');
    if (ringFg) {
      ringFg.style.animation = 'none';
      ringFg.style.strokeDashoffset = '0';
    }
    banner.hidden = false;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (ringFg) {
          ringFg.style.animation = '';
        }
        banner.classList.add('is-active');
      });
    });

    countdownTimer = setInterval(function () {
      secondsLeft -= 1;
      if (numEl && secondsLeft >= 0) {
        numEl.textContent = String(secondsLeft);
      }
      if (secondsLeft <= 0) {
        closeBanner(false);
      }
    }, 1000);
  }

  switchBtn.addEventListener('click', goTargetLang);

  if (dismissBtn) {
    dismissBtn.addEventListener('click', function () {
      closeBanner(true);
    });
  }
});
