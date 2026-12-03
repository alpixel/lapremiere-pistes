// Ouverture du rideau sur le héros de la page Théâtre : une seule fois par session.
//
// Script classique, chargé dans <head> sans « defer » : il doit poser ses classes avant la première image,
// sinon le visiteur verrait le héros ouvert, puis le rideau se refermer d'un coup pour se rouvrir.
// Intégration Next.js : même code, en script en ligne dans le <head> du layout (page Théâtre).
//
// Le rideau lui-même est en CSS (style.css, « Le rideau »). Ici on ne fait que :
//   1. retenir que la session a déjà vu l'ouverture (sessionStorage) ;
//   2. tenir les deux pans fermés le temps d'une image, puis les lâcher : la transition CSS les ouvre.
// Sans ce script, en mouvement réduit ou si le stockage est refusé : état final, aucune séquence.
// Démonstration : ajouter ?ouverture à l'adresse pour la rejouer.
(function () {
  var racine = document.documentElement;
  var CLE = 'lapremiere:ouverture';
  var ATTENTE = 250; // le rideau reste fermé un quart de seconde, le temps d'être vu
  var DUREE = 1100; // doit suivre .rideau-entree (transition-duration) dans style.css

  var dejaVue = true;
  try {
    dejaVue = sessionStorage.getItem(CLE) === '1';
    sessionStorage.setItem(CLE, '1');
  } catch (e) {
    // Stockage indisponible : on ne peut pas garantir « une seule fois », donc on ne joue pas.
  }

  if (!('ouverture' in racine.dataset)) return;
  var demo = new URLSearchParams(location.search).has('ouverture');
  if (dejaVue && !demo) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  racine.classList.add('rideau-ferme', 'rideau-entree');

  var lever = function () {
    setTimeout(function () {
      racine.classList.remove('rideau-ferme');
      setTimeout(function () { racine.classList.remove('rideau-entree'); }, DUREE + 100);
    }, ATTENTE);
  };
  // On attend que la page existe et qu'une image ait été calculée avec les pans fermés.
  var pret = function () { requestAnimationFrame(lever); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pret);
  else pret();
})();
