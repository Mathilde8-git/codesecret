# Mastermind — Code secret en couleurs

**Version 1.0.2** · Variante pédagogique `code-couleurs-1.0`.

## Lancer le jeu
Ouvrir `index.html` dans un navigateur récent. Aucun compte, serveur applicatif ou clé API n'est nécessaire. Tests automatisés : Node.js 18+ puis `npm test`.

## Règles et source
Le jeu applique l'annexe « Règles communes » du document *Projet — Code secret en couleurs, inspiré du Mastermind*, édition 2.2. Le secret est une suite fixe et aléatoire de quatre couleurs parmi `rouge`, `bleu`, `vert`, `jaune`, `orange`, `violet`, répétitions possibles. Dix propositions ordonnées de quatre couleurs sont autorisées. Une proposition invalide ne consomme pas d'essai. Les indices comptent d'abord les positions exactes, puis les couleurs présentes ailleurs parmi les occurrences restantes. Une occurrence ne compte qu'une fois. La victoire est possible au dixième essai ; après dix essais valides sans victoire, la partie est perdue. En cas de défaite, le jeu révèle immédiatement les quatre couleurs du code secret sous forme de pions colorés nommés.

## Application installable (PWA)
Le jeu possède un manifeste, des icônes SVG et un service worker. Après un premier chargement en ligne, les fichiers de l'application sont mis en cache. Le service worker a été corrigé en version 1.0.1 pour retrouver aussi les fichiers dont l'URL contient un paramètre de version (CSS/JavaScript), ce qui évite de recevoir la page HTML à la place d'un script ou d'une feuille de style hors connexion. L'installation et le comportement hors ligne doivent encore être vérifiés sur un navigateur et un smartphone réels. Les images des scènes de fin et le QR code proviennent de services externes : ils nécessitent une connexion Internet.

Sur iPhone/iPad : Safari > Partager > Ajouter à l'écran d'accueil. Sur Android/ordinateur : utiliser le bouton ou menu « Installer » du navigateur, s'il est proposé.

L'icône de l'application se trouve dans `icons/` (formats SVG 192 et 512 px). Elle reprend le thème égyptien doré et le nom **Mastermind**, tout en conservant les couleurs des pions.

## Partager le jeu
Un panneau « Partager Mastermind » dans l’application affiche un QR code de l’adresse publique et propose le partage natif ou la copie du lien. Le QR code est généré via un service externe ; une connexion Internet est requise pour le faire apparaître.

## Fichiers
- `index.html` : structure de la page et métadonnées PWA.
- `manifest.webmanifest` : paramètres d'installation.
- `sw.js` : cache hors ligne.
- `icons/` : icônes de l'application.
- `style.css` : présentation responsive et direction artistique.
- `app.js` : interface et branchement de l’API publique.
- `api.js` : API JavaScript exposée sur `window.CodeSecretAPI`.
- `game.js` : moteur, validation et calcul des indices.
- `tests/game.test.js` : tests automatisés.
- `AGENTS.md` : consignes pour Codex.

## API de test
L'application expose `window.CodeSecretAPI` :
```js
const api = window.CodeSecretAPI;
api.version; // "0.2"
api.colors;  // ["rouge", "bleu", "vert", "jaune", "orange", "violet"]
api.startGame(); // démarre une nouvelle partie aléatoire
api.submitGuess(["rouge", "bleu", "vert", "jaune"]); // soumet une proposition
api.getState(); // lit l'état et l'historique, sans révéler le secret

// Mode de test déterministe :
api.startTestGame(["rouge", "bleu", "vert", "jaune"]);
api.newGame(); // alias de startGame
```
L'API est chargée avec l'application et pilote la même instance de jeu que les boutons visibles : un appel externe actualise aussi l'historique, les indices, le message et l'écran de fin. `getState()` renvoie `status` (`playing`, `won`, `lost`), `attemptsUsed`, `attemptsRemaining` et `history`. Le secret n'est jamais présent dans cet état ; il n'est renvoyé par le moteur qu'après la défaite pour afficher la solution. Une proposition invalide renvoie `ok: false` sans consommer d'essai.

L'accès se fait depuis la console du navigateur sur l'application publiée : ouvrir les outils de développement, onglet Console, puis appeler `window.CodeSecretAPI`. L'API est aussi exportée par `api.js` pour les tests Node.js.

**Conformité officielle :** le document de projet exige le contrat commun 0.2, mais ne donne pas les signatures ni le format exact des retours attendus. L'application expose maintenant une API fonctionnelle versionnée `0.2`, avec démarrage, soumission et lecture d'état. Il reste à comparer ces noms et formats au contrat technique 0.2 remis par l'enseignant avant de déclarer la conformité officielle.

## Choix avec Codex
Le moteur est séparé de l'interface pour tester les règles sans dépendre des clics. Le score retire d'abord les occurrences exactes, puis associe les couleurs restantes ; cela évite le double comptage des répétitions. Les couleurs sont nommées et les emplacements accessibles au clavier et au toucher. La direction artistique est libre : pyramides égyptiennes, hiéroglyphes, jungle nocturne, pierre et ornements dorés. Les six couleurs des pions ne sont pas modifiées.

## Vérifications et limites
Douze tests automatisés sont présents dans `tests/game.test.js` et couvrent la palette, les propositions invalides, les exemples de score, les répétitions, la victoire au dixième essai, la défaite et le verrouillage après la fin. Les résultats d'exécution consignés ci-dessous concernent le moteur en version **1.0.0** ; la version 1.0.2 ajoute quatre tests de l'API. Exécuter `npm test` pour obtenir le résultat réel de cette version.

Restent à vérifier : l'exécution des douze tests sur la version 1.0.2, puis la comparaison de l'API avec le contrat officiel 0.2 ; la publication GitHub Pages et l'ouverture du lien public ; le parcours complet dans un navigateur (y compris les images de victoire et de défaite) ; l'installation PWA et le mode hors ligne ; un essai sur smartphone réel avec modèle/appareil et résultat ; un retour de quelques lignes après avoir essayé le jeu d'un camarade. La documentation doit ensuite être mise à jour avec les résultats réellement observés.

## Scénarios de vérification manuelle (moteur, version 1.0.0)

Les scénarios ci-dessous ont été consignés avant leur exécution. Pour connaître le secret sans modifier le jeu, ils utilisent le moteur de test `createGame(codeFixe)` de `game.js` (mode déterministe).

| Cas | État de départ connu | Action | Attendu |
|---|---|---|---|
| 1 — Proposition invalide | Nouvelle partie, secret fixé à [rouge, bleu, vert, jaune], 0 essai utilisé | Soumettre [rouge, bleu] | Refus avec `ok: false` ; état toujours `playing`, 0 essai utilisé et historique vide. |
| 2 — Couleurs répétées | Nouvelle partie, secret fixé à [rouge, rouge, bleu, vert], 0 essai utilisé | Soumettre [rouge, rouge, rouge, rouge] | Proposition acceptée ; `wellPlaced: 2`, `misplaced: 0` ; 1 essai dans l'historique. |
| 3 — Victoire au dernier essai puis verrouillage | Nouvelle partie, secret fixé à [rouge, bleu, vert, jaune], 0 essai utilisé | Soumettre neuf fois [violet, violet, violet, violet], puis le secret exact ; tenter ensuite une autre proposition | Les neuf premiers essais restent `playing` ; le dixième donne `won` ; la proposition suivante est refusée et l'état final ne change pas. |

### Résultats d'exécution consignés (version 1.0.0)

| Cas | Obtenu | Verdict / version testée |
|---|---|---|
| 1 — Proposition invalide | `ok: false`, message « La proposition doit contenir exactement quatre couleurs. » ; état `playing`, 0 essai utilisé, 10 restants, historique vide. | **Réussi** · moteur v1.0.0 |
| 2 — Couleurs répétées | `ok: true`, essai 1, `wellPlaced: 2`, `misplaced: 0` ; historique contient une proposition, 9 essais restants. | **Réussi** · moteur v1.0.0 |
| 3 — Victoire au dernier essai puis verrouillage | Les neuf premiers essais restent `playing`. Le dixième renvoie `won`, `attempt: 10`, 4 bien placées et 0 mal placée. Une tentative après la victoire est refusée et l'état reste identique, à 10 essais utilisés. | **Réussi** · moteur v1.0.0 |

**Bilan consigné : 3 scénarios sur 3 réussis sur le moteur.** Cela ne remplace pas un test manuel de l'interface dans un navigateur, ni les vérifications de la version 1.0.1.

## Scènes de fin — Égypte ancienne
À la fin de chaque partie, le panneau de résultat devient un décor égyptien avec pyramides et frise de hiéroglyphes. En cas de victoire, Ra apparaît, félicite le joueur et Brendan Fraser célèbre la réussite. En cas de défaite, l'écran présente Seth, le message de défaite, une photographie de momie et les quatre pions de la solution. Les images distantes nécessitent Internet. Une nouvelle partie réinitialise entièrement la scène.

## Publication et rendu pédagogique
Dépôt : https://github.com/Mathilde8-git/codesecret  
Application : https://mathilde8-git.github.io/codesecret/

Pour le rendu final J2, le document demande aussi : la version Git identifiée par le tag `final`, les liens du dépôt et de l'application, l'API 0.2 fonctionnelle sur l'application publiée avec ses résultats de conformité, quelques tests des règles et de l'API avec attendu/obtenu et une correction expliquée, un essai sur smartphone, un bref retour sur le jeu d'un camarade, ce README final et une capsule vidéo individuelle de 4 à 5 minutes à déposer sur Cyberlearn. Ne déposer ni conversations ni secrets d'accès dans le dépôt GitHub public.
