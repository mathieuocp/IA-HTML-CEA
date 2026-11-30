# L'IA et les pages HTML : des alliées pour différencier

Présentation interactive du Centre d'éducation des adultes de Kamouraska–Rivière-du-Loup.

Elle compte 16 diapositives, et Pixel, un robot narrateur, les présente à voix haute grâce à la synthèse vocale du navigateur. Trois exemples sont interactifs :

- mathématiques : un problème de rabais, avec indices progressifs;
- sciences : changement physique ou chimique, vu à l'échelle des molécules (l'eau qui chauffe, le méthane qui brûle);
- anglais : un même objectif offert en trois parcours (soutien, régulier, défi).

Quatre diapositives « Imager la matière » montrent ensuite comment rendre une notion difficile visible et mémorable :

- français : l'accord du participe passé avec avoir (« avoir regarde en arrière »);
- mathématiques : l'équation-balance, avec une démarche étape par étape;
- anglais : simple past ou present perfect (« le pont du temps »);
- sciences : l'eutrophisation d'un lac (acronyme NALDOM).

Deux diapositives pratiques complètent la présentation : « Quelle IA utiliser? » (Copilot et les autres IA, règles de confidentialité et droits d'auteur) et « Créer, tester, améliorer » (le cycle de création, une version à la fois). Un guide optionnel pour créer un compte Gmail s'ouvre à partir d'un bouton.

## Utilisation

Ouvrez `index.html` dans un navigateur. Edge est recommandé pour ses voix naturelles fr-CA. Il n'y a rien à installer.

- Touches ← et → : changer de diapositive
- Espace : mettre en pause ou reprendre
- F : plein écran

## Pour reprendre le travail

- `CLAUDE.md` : règles de rédaction et procédure (chargé automatiquement par Claude Code).
- `SUIVI.md` : état du projet, structure, décisions et points en suspens.
- `narration.md` : tout le texte de Pixel et de Puce, pour relecture.
- `node outils/verifier.js` : vérification automatique (et régénération de `narration.md`).

## Modifier le texte

Pour corriger une prononciation, ajoutez une règle dans la liste `DICTION` : la bulle garde le texte normal, la voix lit la version adaptée.

Tout le texte de la narration se trouve dans l'objet `CONTENU`, au début du script dans `index.html`. Le texte affiché dans la bulle est exactement celui qui est lu.

## Versions

Le numéro de version s'affiche en haut à droite de la présentation.

- **v1.74** : diapo 10, logos officiels de Copilot, Claude, ChatGPT et Gemini, avec l'adresse exacte de chaque site; nouvelle réplique de Puce : repérer le logo et l'adresse pour éviter les sites frauduleux.
- **v1.73** : logos officiels du CÉA (barre du haut, page titre) et du centre de services scolaire (page titre), intégrés au fichier.
- **v1.72** : diapo 1, introduction retravaillée (enchaînement, concision, vocabulaire « documents explicatifs animés »); texte à l'écran harmonisé.
- **v1.71** : diapo 1, nouvelle présentation des pages HTML (expliquer autrement, démontrer, s'exercer avec rétroaction; créer ses propres documents et activités).
- **v1.70** : écran d'avertissement : proportions inversées (« AVERTISSEMENT » en grand, phrase plus petite).
- **v1.69** : écran d'avertissement : « Mise en garde : » retiré, phrase nettement plus grande.
- **v1.68** : galerie d'activités sur la dernière diapositive (elle reste affichée après le départ de Pixel); Puce entre seule, invite à choisir une activité et attend; à l'ouverture d'une activité, Puce la présente (voix et curseur), puis l'activité devient utilisable (boutons « Passer l'explication » et « Réentendre l'explication »); à la fermeture, Puce invite à en choisir une autre.
- **v1.66** : Puce reste en scène pendant toutes ses répliques consécutives (elle ne sort qu'après la dernière); « à sa mesure » remplacé par « progresse selon ses besoins » (diapos 5 et 7).
- **v1.65** : diapo 11 scindée (11 « Créer, tester, améliorer », 12 « Partager, puis vous lancer », plus aérée); diapo 3, la narration précise que l'élève télécharge le fichier; diapo 9, la galerie s'explore après la présentation; compteur initial corrigé (1 / 12).
- **v1.64** : relecture de la narration après la restructuration (enchaînement de la diapo 3, phrases complètes, « juste ici » retiré, terme « page autonome » remplacé) et des messages de rétroaction (registre : « font bien 12 », « l'action dure jusqu'à maintenant »).
- **v1.63** : apparence, à la suite d'une revue visuelle : contenu aligné sous le titre (plus de vide), petits textes agrandis (Notion/Consigne, demande à l'IA, frise, molécules, étiquettes), carte de narration à la taille du texte et panneau centré, réglages des voix repliés (vitesse toujours visible), meilleur contraste (étapes à venir, focus sarcelle, texte moins gras sur fond jaune), boutons de la diapo 11 de même largeur, pastille de version discrète.
- **v1.62** : restructuration à la suite de deux relectures : 11 diapositives au lieu de 16 (une quinzaine de minutes); quatre exemples narrés (deux activités interactives, deux documents explicatifs animés), les trois autres dans une galerie en exploration libre; diapo « Idées par matière » retirée; diapos 15 et 16 fusionnées (« Créer, tester, partager »); diapo 4 allégée (les trois conseils passent au cycle); guide illustré « Enregistrer et partager » (Bloc-notes sans .html.txt, télécharger le fichier avant de l'ouvrir); la page n'enregistre aucun résultat; modèle de demande enrichi (niveau, nombre de questions, bilan, vérification par l'IA); entrées et sorties de Puce plus rapides.
- **v1.61** : diapo 10, balance animée pas à pas (les objets retirés s'élèvent un à un et s'effacent, bascule plus lente, retour des unités après l'erreur) et synchronisée avec la narration; diapo 9, l'astuce explique l'image avant de la résumer.
- **v1.60** : curseur de souris virtuel qui désigne l'élément présenté à chaque intervention de Puce (et lors des démonstrations automatiques); diapo 9, Puce présente l'activité sans réexpliquer la règle.
- **v1.59** : Puce parle dans la carte de Pixel (carte orangée), entre et sort de profil par la droite; Pixel se tasse pour lui laisser la place; marche de profil et pivot vers le public pour Pixel et Puce, démarche plus naturelle (pas alternés, bras qui balancent, rebond, léger tassement à l'arrêt); bouton « Plan » à gauche (le plan s'ouvre à gauche).
- **v1.58** : révision de la narration des exemples par Mathieu.
- **v1.57** : diapo 12 centrée sur l'acronyme NALDOM et l'animation; diapo 15, enregistrement simplifié (bouton de téléchargement de l'IA, sinon le HTML est du texte à coller dans le Bloc-notes).
- **v1.56** : diapos 6 à 12 allégées : Pixel interroge Puce, qui décrit ce qu'on voit pendant la démonstration (et non la matière), puis Pixel conclut sur l'intérêt du format HTML; Puce répond dans le panneau de Pixel pour ne rien cacher des activités; durée annoncée simplifiée (une vingtaine de minutes).
- **v1.55** : diapo 11, intervention de Puce simplifiée (moins d'alternance entre les voix française et anglaise).
- **v1.54** : diapos 6 à 12, mots de liaison pour introduire chaque exemple (« Voici un premier exemple… », « Passons maintenant à… », « Terminons par… »).
- **v1.53** : diapos 2, 3, 5 et 6, l'argument du temps d'attente est remplacé par la mise en action de l'élève (s'exercer, recommencer, rétroaction sur ses erreurs, bilan final).
- **v1.52** : Puce surgit, sa bulle s'ouvre, elle parle, la bulle se ferme, puis Puce se cache; l'ancien texte ne réapparaît plus à son retour.
- **v1.51** : diapo 1, retour du lien avec la différenciation; diapo 9, astuce reformulée (« Le participe s'accorde seulement avec un CD qu'avoir voit déjà »).
- **v1.50** : révision de la narration et du texte par Mathieu (« demande » plutôt que « requête », « astuce » plutôt que « truc », « CD » plutôt que « COD », diapos 1, 4, 13, 15 et 16 allégées).
- **v1.49** : diapo 1, « Elles peuvent être utilisées pour… » au lieu de « Elles servent à… ».
- **v1.48** : « page web » et « page HTML » présentées comme synonymes (diapo 3); diapo 1 emploie « pages HTML ».
- **v1.47** : diapo 1, présentation de Pixel : « performante, certes, mais… ».
- **v1.46** : diapo 2, ajout de l'intégration sociale.
- **v1.45** : révision de fond : termes définis avant leur emploi, enchaînements logiques, phrases complètes, redites retirées, registre soutenu.
- **v1.44** : définition sommaire de la différenciation pédagogique (introduction et diapo 2).
- **v1.43** : phrase d'accueil de Pixel reformulée.
- **v1.42** : paragraphe d'introduction reformulé.
- **v1.41** : pause plus longue aux deux-points dans la narration.
- **v1.40** : révision linguistique complète (titre « des alliées pour différencier », narration resserrée, registre soutenu, formulations épicènes).
- **v1.39** : nouvelle voix par défaut pour Puce (Thierry, puis Jean); texte de diction (sigles, formules, noms anglais, pourcentages) et passages en anglais lus par une voix anglaise.
- **v1.38** : diapo 3, le HTML présenté comme une valeur ajoutée qui complète le papier, sans le remplacer.
- **v1.37** : diapo 3, passage sur le papier et la page animée reformulé.
- **v1.36** : retrait des gros boutons de l'accueil (la présentation démarre seule).
- **v1.35** : plein écran corrigé (le bouton devient « Quitter le plein écran » et en sort au 2e clic; message pour F11).
- **v1.34** : diapo 4, « Ce n'était pas notre métier. Aujourd'hui, nous avons l'IA. »
- **v1.33** : diapo 4, le HTML est arrivé avec la démocratisation d'Internet et a évolué au fil du temps.
- **v1.32** : « Trois petits trucs pour créer de bonnes requêtes », reformulés.
- **v1.31** : Puce intervient dans toute la présentation (un complément par diapositive); durée annoncée : environ 25 minutes (de 20 à 30).
- **v1.30** : meilleure voix pour Puce (même qualité que Pixel, voix contrastée, sans hauteur modifiée) et menu « Voix de Puce ».
- **v1.29** : annexe Moodle optionnelle (HTML et Moodle, coller dans TinyMCE en 6 étapes, PowerPoint vers HTML, SCORM et H5P); avertissement « Mise en garde ».
- **v1.28** : preuve de concept d'une co-animatrice, Puce (coin inférieur gauche, autre voix, compléments d'explication), aux diapos 2 et 3.
- **v1.27** : durée recalculée : environ 20 minutes (de 16 à 25 selon la vitesse de la voix).
- **v1.26** : trois trucs pour bien demander (« Pose-moi des questions », faire rédiger la demande par l'IA, dicter à voix haute).
- **v1.25** : but de la présentation annoncé au début et repris à la fin (passer à l'action).
- **v1.24** : Pixel fait la présentation en entier; Mathieu répond ensuite aux questions et guide la mise en application.
- **v1.23** : participe passé : la règle et l'histoire sont expliquées avant le truc; pauses de réflexion plus longues aux moments d'observation.
- **v1.22** : chaque exemple affiche la notion à l'étude et une consigne simple; molécules plus grandes.
- **v1.21** : diapositive de sciences refaite (molécules : changement physique de l'eau, changement chimique du méthane, conservation des atomes); avertissement « pour chacun de vos élèves ».
- **v1.20** : diapositive « Créer, tester, améliorer » (cycle d'itérations : demander, enregistrer et ouvrir, vérifier et ajuster); le guide Gmail devient optionnel, dans une fenêtre ouverte par un bouton.
- **v1.19** : mise en page adaptée aux fenêtres plus petites (texte proportionnel à la hauteur, ajustement automatique, plus de barres de défilement; en fenêtre étroite, la page entière défile et Pixel reste en bas).
- **v1.18** : ouverture simplifiée : l'avertissement descend et la présentation arrive du haut, en un seul mouvement.
- **v1.17** : bouche de Pixel synchronisée avec la voix : elle s'ouvre au premier son, se ferme en douceur à chaque point (selon la vitesse réelle de la voix), courte pause entre les phrases.
- **v1.16** : Pixel plus naturel (bouche fermée aux pauses, tête penchée aux questions, mouvements limités), intro adaptée à la visioconférence, respect des droits d'auteur.
- **v1.15** : introduction en récit; la présentation distingue les documents explicatifs animés (expliquer, démontrer étape par étape) et les activités interactives (s'exercer).
- **v1.14** : Pixel précise qu'il est une voix de synthèse, sans émotion ni intonation, et que l'important est le concept.
- **v1.13** : période de questions annoncée au début (présentation courte) et rappelée à la fin.
- **v1.12** : page 3, la présentation précise qu'elle est elle-même une page HTML créée avec l'IA.
- **v1.11** : écran d'avertissement de style cinéma, entrée animée des éléments de la page d'accueil, narration lancée automatiquement, durée annoncée (environ 15 minutes, suivie d'un temps d'expérimentation).
- **v1.10** : à la fin, Pixel dit au revoir, salue et quitte la scène par la droite en marchant.
- **v1.9** : encadré « Pourquoi? / Comment? » dans chaque activité, explications de l'anglais reformulées, demande à l'IA enrichie (notion, objectif, besoin, différenciation, format, consigne, mode d'emploi, questions de l'IA).
- **v1.8** : Pixel n'est plus caché. La voix commence seule, puis Pixel entre par la droite en marchant, salue et se place au-dessus de la bulle.
- **v1.7** : entrée timide de Pixel, caché derrière la bulle de texte avant de se présenter.
- **v1.6** : page 3, contraste entre le texte fixe d'un cahier ou d'une feuille et une page animée et interactive.
- **v1.5** : diapositives « Quelle IA utiliser? » et guide pas à pas pour créer un compte Google personnel.
- **v1.4** : quatre diapositives « Imager la matière » (français, maths, anglais, sciences), démarche étape par étape et numéro de version.
- **v1.3** : introduction bonifiée (réflexion sur une notion difficile), profil de l'élève dans la demande à l'IA, « s'enregistre dans OneDrive et s'envoie par Teams ».
- **v1.2** : argument du format ouvert et non propriétaire.
- **v1.1** : la page n'est plus personnifiée.
- **v1.0** : version initiale.
