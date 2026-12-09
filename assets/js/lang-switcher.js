document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('lang-switch-btn');
  const banner = document.getElementById('lang-banner');
  const bannerText = document.getElementById('lang-banner-text');
  const switchBtn = document.getElementById('lang-banner-switch');
  const dismissBtn = document.getElementById('lang-banner-dismiss');
  if (!btn || !banner) return;

  const STORAGE_KEY = 'preferred_lang';
  const currentLang = btn.dataset.current;
  const targetUrl = btn.dataset.target;
  const isEnPage = currentLang === 'en';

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

  if (prefersEn && !prefersZh && !isEnPage) {
    bannerText.textContent = 'Read this site in English?';
    switchBtn.textContent = 'Switch to English';
    banner.hidden = false;
  }

  if (prefersZh && isEnPage) {
    bannerText.textContent = '要切換為繁體中文版嗎？';
    switchBtn.textContent = '切換為中文';
    banner.hidden = false;
  }

  switchBtn.addEventListener('click', function () {
    const nextLang = isEnPage ? 'zh' : 'en';
    localStorage.setItem(STORAGE_KEY, nextLang);
    window.location.href = targetUrl;
  });

  dismissBtn.addEventListener('click', function () {
    const stayLang = isEnPage ? 'en' : 'zh';
    localStorage.setItem(STORAGE_KEY, stayLang);
    banner.hidden = true;
  });
});
