// Agenda : le filtre lui-même est en CSS (boutons radio + :has()). Ce module n'ajoute que deux conforts :
//   - agenda.html?pole=theatre (ou bien-etre, hebergement) arrive déjà filtré ;
//   - le nombre de rendez-vous affichés est annoncé aux lecteurs d'écran.
const agenda = document.querySelector('.agenda');
if (agenda) {
  const radios = [...agenda.querySelectorAll('input[name="pole"]')];
  const compte = agenda.querySelector('.agenda__compte');

  const annoncer = () => {
    const n = [...agenda.querySelectorAll('.rdv:not(.rdv--vide)')].filter((li) => li.getClientRects().length).length;
    compte.textContent = n + (n > 1 ? ' rendez-vous affichés' : ' rendez-vous affiché');
  };

  const voulu = new URLSearchParams(location.search).get('pole');
  const cible = radios.find((r) => r.value === voulu);
  if (cible) cible.checked = true;

  radios.forEach((r) => r.addEventListener('change', annoncer));
  annoncer();
}
