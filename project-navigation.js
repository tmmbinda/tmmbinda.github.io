document.getElementById('year').textContent = new Date().getFullYear();
    const phoneMenu = document.querySelector('.menu-toggle');
    const phoneNav = document.getElementById('primary-nav');
    const phoneWidth = window.matchMedia('(max-width: 35rem)');

    function setMenuExpanded(expanded) {
      phoneMenu.setAttribute('aria-expanded', String(expanded));
    }

    function updatePhoneMenu() {
      phoneMenu.hidden = !phoneWidth.matches;
      setMenuExpanded(!phoneWidth.matches);
    }

    phoneMenu.addEventListener('click', () => setMenuExpanded(phoneMenu.getAttribute('aria-expanded') !== 'true'));
    phoneNav.addEventListener('click', event => {
      if (!phoneWidth.matches || !event.target.closest('a')) return;
      setMenuExpanded(false);
      phoneMenu.focus({ preventScroll: true });
    });
    phoneMenu.closest('header').addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !phoneWidth.matches || phoneMenu.getAttribute('aria-expanded') !== 'true') return;
      setMenuExpanded(false);
      phoneMenu.focus();
    });
    phoneWidth.addEventListener('change', updatePhoneMenu);
    updatePhoneMenu();
