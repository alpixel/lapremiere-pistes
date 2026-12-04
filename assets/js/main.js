// Accueil : l'accordéon des trois portes, le nom géant animé, le curseur. Tout est du confort :
// sans ce module, le théâtre est ouvert et chaque bande est un lien.
import { initPortes } from './portes.js';
import { decouper } from './cinetique.js';
import { initCurseur } from './curseur.js';

decouper();
initPortes();
initCurseur();
