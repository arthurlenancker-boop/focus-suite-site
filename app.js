/* Focus Suite — site vitrine.
   Un seul JS vanilla, aucun appel réseau :
   - ancres en smooth scroll (désactivé si prefers-reduced-motion)
   - bouton « Copier l'URL du manifeste » (presse-papiers local)
*/
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ancres internes : smooth scroll uniquement si le navigateur ne le fait pas déjà.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  });

  // Bouton « Copier l'URL du manifeste ».
  var copyBtn = document.getElementById('copy-endpoint');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var url = new URL('latest.json', window.location.href).href;
      var done = function () {
        copyBtn.textContent = 'Copié ✓';
        setTimeout(function () { copyBtn.textContent = "Copier l'URL du manifeste"; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { window.prompt('URL du manifeste :', url); });
      } else {
        window.prompt('URL du manifeste :', url);
      }
    });
  }
})();
