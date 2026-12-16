# Mastermind — Code secret en couleurs

**Version 1.0.2** · Variante pédagogique `code-couleurs-1.0`.

## 1. Présentation et règles
Le jeu reprend l'annexe « Règles communes » du document *Projet — Code secret en couleurs, inspiré du Mastermind*, édition 2.2. Il faut trouver un code secret de quatre couleurs parmi `rouge`, `bleu`, `vert`, `jaune`, `orange` et `violet` (répétitions possibles), en dix propositions maximum. Chaque proposition est ordonnée. Une proposition incomplète ou invalide est refusée sans consommer d'essai. Les indices indiquent d'abord le nombre de couleurs bien placées, puis celles présentes mais mal placées ; chaque occurrence ne compte qu'une fois. Après dix échecs, la solution est révélée sous forme de quatre pions colorés nommés.

## 2. Lancer et tester
Ouvrir `index.html` dans un navigateur récent. Aucun compte, serveur applicatif ou clé API n'est nécessaire. Pour lancer les tests automatisés, utiliser Node.js 18+ puis :

```bash
npm test
```

## 3. Fonctionnalités
- Interface responsive pour téléphone, tablette et ordinateur.
- Application installable (PWA), avec manifeste, icônes SVG et cache hors ligne.
- Partage par QR code, partage natif ou copie du lien.
- Univers graphique égyptien : pyramides, hiéroglyphes et ornements dorés ; les six couleurs des pions restent inchangées.
- Scènes de fin : Ra et Brendan Fraser en cas de victoire ; Seth, une momie et la solution colorée en cas de défaite.

L'installation PWA et le fonctionnement hors ligne restent à vérifier sur des appareils réels. Les images des scènes de fin et le QR code sont chargés depuis des services externes et nécessitent Internet.

## 4. API JavaScript 0.2
L'application expose `window.CodeSecretAPI`, qui pilote le même moteur que l'interface :

```js
const api = window.CodeSecretAPI;

api.version; // "0.2"
api.colors;  // palette autorisée
api.startGame(); // nouvelle partie aléatoire
api.submitGuess(["rouge", "bleu", "vert", "jaune"]);
api.getState(); // état et historique, sans le secret

// Pour les tests déterministes :
api.startTestGame(["rouge", "bleu", "vert", "jaune"]);
api.newGame(); // alias de startGame
```

L'état contient notamment `status` (`playing`, `won`, `lost`), `attemptsUsed`, `attemptsRemaining` et `history`. Une proposition invalide ne consomme pas d'essai. Le secret n'est pas exposé par `getState()` ; il est utilisé pour révéler la solution après une défaite.

**Point à confirmer :** le document de projet demande le contrat commun 0.2, mais ne précise pas les signatures ni les formats de retour officiels. Les fonctions ci-dessus constituent l'API intégrée ; leur conformité exacte doit être comparée au contrat technique fourni par l'enseignant.

## 5. Structure du projet
| Fichier | Rôle |
|---|---|
| `index.html` | Page et métadonnées PWA |
| `app.js` | Interface et branchement de l'API |
| `api.js` | API publique |
| `game.js` | Moteur et règles |
| `style.css` | Mise en page et thème |
| `sw.js`, `manifest.webmanifest` | Cache et installation PWA |
| `icons/` | Icônes de l'application |
| `tests/game.test.js` | Tests automatisés |
| `AGENTS.md` | Consignes pour Codex |

## 6. Vérifications et limites
Douze tests automatisés sont présents dans `tests/game.test.js`. **Ils doivent être exécutés sur la version 1.0.2** avec `npm test` pour confirmer le résultat actuel.

Trois scénarios manuels ont été consignés et réussis sur le moteur **v1.0.0** :
1. Proposition incomplète : refusée, aucun essai consommé.
2. Code contenant des couleurs répétées : comptage des indices conforme.
3. Victoire au dixième essai : victoire reconnue et propositions suivantes bloquées.

Ces résultats historiques ne remplacent pas une nouvelle vérification sur la version actuelle. Restent à confirmer : les tests automatisés v1.0.2, la conformité de l'API au contrat officiel, l'ouverture du site publié, les scènes de fin dans un navigateur, l'installation et le mode hors ligne de la PWA, ainsi qu'un essai sur smartphone réel.

## 7. Publication et rendu pédagogique
- Dépôt : https://github.com/Mathilde8-git/codesecret
- Jeu : https://mathilde8-git.github.io/codesecret/

Le rendu final J2 demande également le tag Git `final`, les liens du dépôt et du jeu, les résultats de conformité de l'API 0.2, des tests documentés (attendu, obtenu et correction), un essai sur smartphone, un bref retour sur le jeu d'un camarade, ce README et une vidéo individuelle de 4 à 5 minutes à déposer sur Cyberlearn. Ne pas publier de secrets d'accès ni de conversations dans le dépôt.
