(() => {
  const STORAGE_KEY = 'smazhena-kava-theme';
  const root = document.documentElement;
  const toggles = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  const mobileQuery = window.matchMedia('(max-width: 767px)');

  const syncButtons = () => {
    const isDark = root.classList.contains('dark');
    const isMobile = mobileQuery.matches;

    toggles.forEach((button) => {
      const placement = button.dataset.themeTogglePlacement;
      button.style.display = (placement === 'mobile' ? isMobile : !isMobile)
        ? 'inline-flex'
        : 'none';
      button.setAttribute('aria-pressed', String(isDark));
      button.setAttribute(
        'aria-label',
        isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'
      );
      button.querySelectorAll('[data-theme-icon]').forEach((icon) => {
        icon.hidden = (icon.dataset.themeIcon === 'sun') !== isDark;
      });
    });
  };

  const setTheme = (isDark, persist = false) => {
    root.classList.toggle('dark', isDark);
    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
      } catch (error) {
        console.error('Unable to save the theme preference.', error);
      }
    }
    syncButtons();
  };

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error('Unable to read the theme preference.', error);
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(savedTheme === 'dark' || (!savedTheme && prefersDark));

  toggles.forEach((button) => {
    button.addEventListener('click', () => {
      setTheme(!root.classList.contains('dark'), true);
    });
  });

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', syncButtons);
  } else {
    mobileQuery.addListener(syncButtons);
  }
})();
