# Mastermind — Code secret

**Version :** 1.0.2 · **Variante :** `code-couleurs-1.0`

## Présentation

Jeu de déduction inspiré du Mastermind, réalisé en JavaScript. Le joueur doit découvrir une combinaison secrète de quatre couleurs parmi `rouge`, `bleu`, `vert`, `jaune`, `orange` et `violet`. Les répétitions sont autorisées.

Le jeu suit l'annexe « Règles communes » du document *Projet — Code secret en couleurs, inspiré du Mastermind*, édition 2.2 :

- Dix propositions ordonnées de quatre couleurs au maximum.
- Une proposition incomplète ou invalide est refusée sans consommer d'essai.
- Les indices indiquent d'abord les couleurs bien placées, puis celles présentes mais mal placées. Chaque occurrence est comptée une seule fois.
- La victoire reste possible au dixième essai. Après dix propositions valides sans victoire, la partie est perdue et la combinaison secrète est révélée avec ses quatre pions colorés.

## Lancer et tester

Ouvrir `index.html` dans un navigateur récent. Aucun compte, serveur applicatif ou clé API n'est nécessaire.

Pour lancer les tests automatisés, utiliser Node.js 18 ou supérieur :

```bash
npm test
```

## Fonctionnalités

- Interface responsive pour ordinateur, tablette et téléphone.
- Application installable (PWA) avec manifeste, icônes SVG et service worker. Après un premier chargement en ligne, les ressources de l'application sont mises en cache.
- Partage par QR code, partage natif ou copie du lien.
- Scènes de fin sur le thème de l'Égypte ancienne : Ra et Brendan Fraser à la victoire ; Seth, une momie et la combinaison révélée à la défaite.
- Les six couleurs des pions restent inchangées.

**Limites connues :** le QR code et les images des scènes de fin sont chargés depuis des services externes et nécessitent une connexion Internet. L'installation PWA et le fonctionnement hors ligne restent à vérifier sur des appareils réels.

Sur iPhone/iPad : Safari > Partager > Ajouter à l'écran d'accueil. Sur Android et ordinateur : utiliser la commande « Installer » du navigateur si elle est proposée.

## API JavaScript 0.2

L'application expose `window.CodeSecretAPI`. L'API pilote la même partie que l'interface visible : les appels externes mettent donc aussi à jour l'historique, les indices et l'écran de fin.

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

`getState()` fournit notamment `status` (`playing`, `won`, `lost`), `attemptsUsed`, `attemptsRemaining` et `history`. Le secret n'est pas exposé par cet état ; il est transmis au moteur après une défaite pour afficher la solution. Une proposition invalide renvoie `ok: false` sans consommer d'essai.

Pour essayer l'API, ouvrir les outils de développement du navigateur, choisir l'onglet Console sur l'application publiée, puis saisir les commandes ci-dessus. L'API est également exportée par `api.js` pour les tests Node.js.

**Conformité :** le document de projet demande une API commune 0.2, mais ne précise pas les signatures ni les formats de retour attendus. L'API fonctionnelle versionnée 0.2 est intégrée ; sa conformité exacte reste à comparer avec le contrat technique fourni par l'enseignant.

## Structure du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Page et métadonnées de l'application |
| `style.css` | Mise en page responsive et thème graphique |
| `app.js` | Interface et liaison avec l'API |
| `api.js` | API publique `CodeSecretAPI` |
| `game.js` | Moteur, validation et calcul des indices |
| `manifest.webmanifest`, `sw.js` | Installation PWA et cache |
| `icons/` | Icônes SVG 192 et 512 px |
| `tests/game.test.js` | Tests automatisés |
| `AGENTS.md` | Consignes destinées à Codex |

## Vérifications

Douze tests automatisés sont présents dans `tests/game.test.js`. Ils couvrent notamment la palette, les propositions invalides, le calcul des indices, les répétitions, la victoire au dixième essai, la défaite, le verrouillage après la fin et l'API.

Les trois scénarios ci-dessous ont été exécutés et consignés sur le moteur **1.0.0**. Ils ne constituent pas une validation complète de l'interface ni de la version actuelle.

| Scénario | Action | Résultat observé (moteur 1.0.0) |
|---|---|---|
| Proposition invalide | Soumettre deux couleurs au lieu de quatre. | Refus ; 0 essai consommé ; historique vide. **Réussi.** |
| Couleurs répétées | Secret `rouge, rouge, bleu, vert`, proposition `rouge, rouge, rouge, rouge`. | 2 bien placées, 0 mal placée ; essai accepté. **Réussi.** |
| Victoire au dixième essai | Neuf propositions incorrectes, puis le code exact ; tenter encore après la victoire. | Victoire au 10e essai ; tentative suivante refusée. **Réussi.** |

**Bilan historique :** 3 scénarios sur 3 réussis sur le moteur 1.0.0. Les douze tests de la version 1.0.2 doivent être exécutés avec `npm test` pour confirmer le résultat actuel.

**À vérifier avant le rendu final :**
- Exécuter les tests automatisés sur la version 1.0.2 et comparer l'API au contrat officiel 0.2.
- Tester le parcours complet dans un navigateur, y compris les scènes de victoire et de défaite.
- Vérifier l'installation PWA et le mode hors ligne sur un appareil réel.
- Tester l'interface sur smartphone et consigner l'appareil ainsi que le résultat.
- Essayer le jeu d'un camarade et rédiger un bref retour.

## Publication et rendu

- **Dépôt GitHub :** https://github.com/Mathilde8-git/codesecret
- **Jeu en ligne :** https://mathilde8-git.github.io/codesecret/

Pour le rendu final J2, les éléments demandés sont : le tag Git `final`, les liens du dépôt et du jeu, les résultats de conformité de l'API et des tests, le compte rendu du test sur smartphone, le retour sur le jeu d'un camarade, ce README et une capsule vidéo individuelle de 4 à 5 minutes à déposer sur Cyberlearn.

Ne jamais publier de conversations ni de secrets d'accès dans le dépôt public.
