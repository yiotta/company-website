(() => {
  const root = document.documentElement;
  const language = document.getElementById('language');
  const menu = document.getElementById('menu');
  const navigation = document.getElementById('site-nav');
  const description = document.querySelector('meta[name="description"]');
  const originalTitle = document.title;
  const originalDescription = description.content;
  const localizedLinks = [...document.querySelectorAll('[data-localized-link], .catalog-entry')];
  const originalLinks = new Map(localizedLinks.map(link => [link, link.getAttribute('href')]));

  function showLanguage(english) {
    root.lang = english ? 'en' : 'zh-CN';
    document.title = english ? root.dataset.englishTitle : originalTitle;
    description.content = english ? description.dataset.english : originalDescription;
    language.setAttribute('aria-label', english ? '切换为中文' : 'Switch to English');
    if (navigation) navigation.setAttribute('aria-label', english ? 'Main navigation' : '主导航');
    for (const [link, href] of originalLinks) {
      const url = new URL(href, location.href);
      if (english) url.searchParams.set('lang', 'en');
      const path = href.split(/[?#]/)[0];
      link.setAttribute('href', path + url.search + url.hash);
    }
  }

  root.classList.add('js');
  showLanguage(new URLSearchParams(location.search).get('lang') === 'en');
  language.hidden = false;
  language.addEventListener('click', () => {
    const english = root.lang !== 'en';
    const url = new URL(location.href);
    if (english) url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    if (location.protocol !== 'file:') history.replaceState(null, '', url);
    showLanguage(english);
  });

  if (menu && navigation) {
    function setMenu(open) {
      navigation.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
    }

    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'false';
      setMenu(open);
      if (open) navigation.querySelector('a').focus();
    });
    navigation.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || menu.getAttribute('aria-expanded') === 'false') return;
      setMenu(false);
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') === 'false') return;
      setMenu(false);
      menu.focus();
    });
  }

  function openLinkedCatalog() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.catalog details')) target.open = true;
  }
  openLinkedCatalog();
  window.addEventListener('hashchange', openLinkedCatalog);
  document.querySelectorAll('.catalog-jump a').forEach(link => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.hash.slice(1));
      if (target) target.open = true;
    });
  });
})();
