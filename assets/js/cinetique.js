// Typographie cinétique : découpe du nom géant d'une bande en lettres animables.
// Repris de la version du 30/11 (commit 10a1545), sans les titres étirés au défilement (blocs non repris).

// Le nom géant est un décor (aria-hidden dans le HTML) : le nom du pôle est lu dans le lien de la bande.
// Pas de copie .sr ici : dans un élément aria-hidden, elle n'était jamais lue.
export function decouper(racine = document) {
  racine.querySelectorAll('[data-lettres]').forEach((el) => {
    const texte = el.textContent.trim();
    el.replaceChildren();
    [...texte].forEach((car, i) => {
      const s = document.createElement('span');
      s.className = 'lettre';
      s.style.setProperty('--i', i);
      s.textContent = car === ' ' ? ' ' : car;
      el.append(s);
    });
  });
}
