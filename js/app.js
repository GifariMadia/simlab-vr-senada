document.addEventListener('DOMContentLoaded', () => {

  // Global translation helper
  window.t = function(key) {
    const lang = localStorage.getItem('lang') || 'id';
    return (translations && translations[lang] && translations[lang][key]) ? translations[lang][key] : key;
  };

  // --- Language Toggle Logic ---
  const currentLang = localStorage.getItem('lang') || 'id';
  
  // Set initial language class to body (optional, for specific styling)
  document.body.classList.add(`lang-${currentLang}`);

  function applyTranslations(lang) {
    if (!translations || !translations[lang]) return;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        // If it's a placeholder attribute
        if (el.tagName.toLowerCase() === 'input' && el.hasAttribute('placeholder')) {
          el.setAttribute('placeholder', translations[lang][key]);
        } else if (el.tagName.toLowerCase() === 'img' && el.hasAttribute('alt')) {
          el.setAttribute('alt', translations[lang][key]);
        } else {
          el.innerHTML = translations[lang][key];
        }
      }
    });

    // Update active state of language buttons
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Inject Language Switcher into header if not present, and logo
  const header = document.querySelector('header');
  if (header && !document.querySelector('.lang-switcher')) {
    const switcherHtml = `
      <div class="lang-switcher">
        <button class="lang-btn" data-lang="id">ID</button>
        <button class="lang-btn" data-lang="en">EN</button>
      </div>
    `;
    header.insertAdjacentHTML('beforeend', switcherHtml);
    
    // Add logo to header if missing
    if (!document.querySelector('.senada-real-logo')) {
        const logoHtml = `<img src="assets/logo.png" alt="SENADA Logo" class="senada-real-logo">`;
        header.insertAdjacentHTML('afterbegin', logoHtml);
    }
  }

  // Handle language switch clicks
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const newLang = e.target.getAttribute('data-lang');
      localStorage.setItem('lang', newLang);
      document.body.classList.remove('lang-id', 'lang-en');
      document.body.classList.add(`lang-${newLang}`);
      applyTranslations(newLang);
    });
  });

  // Apply initially
  applyTranslations(currentLang);
});
