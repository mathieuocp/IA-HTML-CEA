# Instructions pour Claude — présentation « L'IA et les pages HTML : des alliées pour différencier »

Lire aussi `SUIVI.md` (état du projet, historique, points en suspens) avant toute modification.

## Le projet en bref

- Un seul fichier : `index.html` (HTML, CSS et JavaScript intégrés, aucune dépendance externe).
- Présentation de formation pour les enseignantes et enseignants du Centre d'éducation des adultes (CÉA) de Kamouraska–Rivière-du-Loup.
- Présentée par Mathieu, en visioconférence, à des collègues; ton léger et ludique, mais texte rigoureux.
- La présentation est elle-même une démonstration de ce qu'une page HTML créée avec l'IA permet.

## Règles de rédaction (non négociables)

1. **Ne jamais personnifier la page** : une page, une activité ou un message n'« explique », ne « réagit », ne « félicite », ne « propose » rien. On dit plutôt : « l'élève a devant lui… », « un message de félicitations s'affiche », « la page peut comporter… ». (Les mascottes Pixel et Puce, elles, peuvent parler.)
2. **Le papier n'est jamais dénigré** : le HTML est une valeur ajoutée, un complément au papier, jamais un remplacement. Les enseignants y sont sensibles.
3. **Registre soutenu et professionnel** : le public comprend des enseignants de français. Pas de tournures familières (« rendu », « truc » dans la narration adressée aux enseignants, « concrètement » vide, etc.).
4. **Avant chaque modification de texte, vérifier ces huit critères** :
   1. tout terme clé est défini avant d'être utilisé;
   2. chaque phrase découle logiquement de la précédente, sans saut ni redite;
   3. une idée par phrase, en phrase complète;
   4. accords et concordance (titre : « des **alliées** », car l'IA et les pages sont féminines);
   5. aucun mot vague ni phrase vide;
   6. exactitude des faits et des notions enseignées;
   7. registre soutenu;
   8. cohérence d'ensemble : le texte à l'écran concorde avec la narration.
5. **Formulations épicènes** quand c'est possible (public majoritairement féminin) : « l'expertise pédagogique, c'est vous » plutôt que « vous restez l'expert ».
6. **Vocabulaire** : deux formes de pages, « document explicatif animé » (expliquer, démontrer étape par étape) et « activité interactive » (s'exercer, rétroaction). « Différenciation pédagogique » : adapter nos interventions aux besoins, au rythme et aux capacités de chaque élève.
7. **Chaque activité d'exemple** affiche un encadré « 📚 Notion » et « 🛠️ Consigne » (une phrase simple).
8. **Confidentialité et droits d'auteur** : toujours rappelés (aucun renseignement permettant d'identifier un élève, aucun examen ni note, pas de contenu protégé sans autorisation; Copilot avec le compte scolaire, les autres IA avec un compte personnel seulement).

## Architecture du code (dans `index.html`)

- `CONTENU.narration` : un tableau par diapositive, une chaîne par phrase. Une phrase qui commence par `Puce : ` est dite par Puce (co-animatrice : elle entre à côté de Pixel et parle dans la même carte, orangée; autre voix).
- `BEATS` : script automatique, **une entrée par phrase**, dans le même ordre. Ajouter ou retirer une phrase exige d'ajouter ou de retirer l'entrée correspondante (une phrase de Puce : `{ pose: 'idle' }`).
- `PAUSES` : pauses de réflexion `'diapositive:phrase': millisecondes` (indices à partir de 0). Décaler les clés si on insère une phrase avant.
- `RESETS` : remise à zéro de chaque diapositive.
- `DICTION` : texte de diction (la bulle affiche le texte normal, la voix lit la version adaptée). `EN_RE` : passages en anglais lus par une voix anglaise. Les deux-points provoquent une pause de 450 ms.
- Voix : Pixel prend la meilleure voix française (Antoine dans Edge); Puce préfère Thierry, puis Jean (`Voice.pickAlt`).
- Curseur virtuel (`Cursor`, `point()`, `ghost()`, `typeInto()`) : désigne l'élément présenté. Chaque phrase de Puce doit faire bouger le curseur : dans son `act`, ou dans `PUCE_CURSEUR` pour les compléments hors exemples.
- `Fit` : ajuste la taille du texte si une diapositive dépasse (fenêtres plus petites).
- Fenêtres optionnelles (hors présentation principale) : guide Gmail et guide « Enregistrer et partager » (même fenêtre `#gModal`, données `GUIDE` et `GUIDE_SAVE`), annexe Moodle (`#mModal`), galerie d'exemples (`#xModal`, sections `.xslide`).

## Procédure à chaque modification

1. Modifier `index.html`.
2. Incrémenter le numéro de version affiché (`<span class="pill ver" …>v1.xx</span>`) et ajouter une ligne en tête de la section « Versions » du `README.md`.
3. Vérifier : `node outils/verifier.js` (doit afficher « Tout est conforme »; régénère aussi `narration.md`).
   - Si `require('playwright')` échoue, l'environnement infonuagique de Claude Code le fournit normalement; sinon, vérifier à la main dans un navigateur.
4. Publier la page en ligne : outil Artifact avec `url` = https://claude.ai/artifact/4at6xy5XrX4cmF3o3gzyKy (dans une nouvelle conversation, faire d'abord une lecture `action: "read"` de cette adresse, puis publier `index.html` avec cette même `url`).
5. Valider et pousser sur la branche `main` du dépôt `tibalotte/IA-HTML-CEA`.
6. Répondre en français, en expliquant clairement ce qui a changé.
