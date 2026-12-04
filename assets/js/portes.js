// L'accordéon de l'accueil : survol, focus ou toucher ouvre une bande ; le clic sur une bande ouverte navigue.
// Sans JS, la bande du théâtre est ouverte dans le HTML et chaque bande reste un lien ordinaire.
// Repris de la version du 30/11 (commit 10a1545), classes renommées de .porte en .bande.
// Clavier (04/12) : le contenu des bandes repliées reste atteignable (.portes--js, voir le CSS) et tout focus
// entrant dans une bande l'ouvre, à Tab comme à Maj+Tab. Tant que le focus clavier est dans une bande, elle
// reste ouverte : ni le survol d'une autre bande ni la sortie de la souris ne la referment.

export function initPortes() {
  const portes = document.querySelector('.portes');
  if (!portes) return;

  const defaut = portes.dataset.ouvert; // bande ouverte dans le HTML : le théâtre
  const bandes = [...portes.querySelectorAll('.bande')];
  portes.classList.add('portes--js');

  const ouvrir = (pole) => {
    if (portes.dataset.ouvert === pole) return false;
    portes.dataset.ouvert = pole;
    // L'accent pilote la forme colorée du monogramme de l'en-tête
    document.body.dataset.accent = pole;
    bandes.forEach((b) => b.classList.toggle('est-ouverte', b.dataset.pole === pole));
    return true;
  };
  // Focus clavier (:focus-visible) dans l'accordéon : un focus posé par un clic de souris ne fige pas le survol
  const focusClavier = () => Boolean(portes.querySelector(':focus-visible'));

  bandes.forEach((bande) => {
    const pole = bande.dataset.pole;
    const lien = bande.querySelector('.bande__lien');

    // Souris uniquement : au tactile, pointerenter précède le clic et empêcherait le « premier toucher = ouvrir »
    bande.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !focusClavier()) ouvrir(pole);
    });
    // Le lien de la bande ou l'une de ses actions, dans les deux sens de tabulation.
    // Le navigateur a cadré l'élément à sa place de bande repliée ; ouverte, le nom géant le remonte. Au clavier,
    // on remet donc tout l'accordéon en vue (Maj+Tab depuis la suite de la page).
    bande.addEventListener('focusin', (e) => {
      // À l'image suivante : après le cadrage du navigateur, qui annulerait le nôtre
      if (ouvrir(pole)) requestAnimationFrame(() => { if (bande.querySelector(':focus-visible')) portes.scrollIntoView({ block: 'nearest' }); });
    });

    // Tactile : un premier toucher ouvre le tiroir, le second suit le lien
    // L'état est relevé au pointerdown : le focus (qui ouvre la bande) arrive avant le clic
    let toucheFermee = false;
    lien.addEventListener('pointerdown', (e) => {
      toucheFermee = e.pointerType !== 'mouse' && !bande.classList.contains('est-ouverte');
    });
    lien.addEventListener('click', (e) => {
      if (toucheFermee) {
        e.preventDefault();
        ouvrir(pole);
      }
      toucheFermee = false;
    });
  });

  // En quittant l'accordéon à la souris, le théâtre se rouvre, sauf si le focus clavier est dans une bande
  portes.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !focusClavier()) ouvrir(defaut);
  });
}
