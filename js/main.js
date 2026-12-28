/* ============================================================
   Hamburger menu (mobiel)
   ============================================================ */
(function initNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const primaryNav = document.getElementById('primary-nav');

    if (!navToggle || !primaryNav) return;

    navToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('nav-open', isOpen);
    });

    primaryNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            primaryNav.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('nav-open');
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
            primaryNav.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('nav-open');
            navToggle.focus();
        }
    });
})();

/* ============================================================
   ASCII-kat: idle animatie
   ============================================================ */
(function initCat() {
    const catEyes = document.getElementById('cat-eyes');
    const catStatus = document.getElementById('cat-status');

    if (!catEyes || !catStatus) return;

    let idleTimer;

    function resetIdleTimer() {
        clearTimeout(idleTimer);
        catEyes.textContent = "      ( o.o )         ";
        catStatus.textContent = "   Compiling...       ";
        idleTimer = setTimeout(() => {
            catEyes.textContent = "      ( -.- )         ";
            catStatus.textContent = "   zzZ...             ";
        }, 20000);
    }

    document.addEventListener('mousemove', resetIdleTimer);
    document.addEventListener('keydown', resetIdleTimer);
    resetIdleTimer();
})();