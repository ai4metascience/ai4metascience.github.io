/* Header "Papers" dropdown (<details class="nav-menu">): close on outside click or Escape. */
(function () {
  var menus = document.querySelectorAll('details.nav-menu');
  if (!menus.length) return;
  function closeAll(except) {
    Array.prototype.forEach.call(menus, function (m) { if (m !== except) m.open = false; });
  }
  document.addEventListener('click', function (e) {
    closeAll(e.target.closest ? e.target.closest('details.nav-menu') : null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
})();
