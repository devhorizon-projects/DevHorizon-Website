function toggleMobileNav(btn) {
  var menu = document.getElementById('dh-mobile-menu');
  if (!menu) return;
  var open = menu.hasAttribute('hidden');
  if (open) {
    menu.removeAttribute('hidden');
    btn.setAttribute('aria-expanded', 'true');
  } else {
    menu.setAttribute('hidden', '');
    btn.setAttribute('aria-expanded', 'false');
  }
}
