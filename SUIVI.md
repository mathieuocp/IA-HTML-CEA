# Document de suivi — « L'IA et les pages HTML : des alliées pour différencier »

État au 30 novembre 2026 · version **v1.70** · page en ligne : https://claude.ai/artifact/4at6xy5XrX4cmF3o3gzyKy

## Objectif de la présentation

Amener les enseignantes et enseignants du CÉA à créer, avec l'IA, leurs propres pages HTML pour faire de la différenciation pédagogique :

- **documents explicatifs animés** : présenter une notion autrement, démontrer une démarche étape par étape;
- **activités interactives** : faire pratiquer l'élève, avec rétroaction immédiate et indications au besoin.

Déroulement prévu : présentation narrée d'une quinzaine de minutes (vitesse de narration réglable), puis questions et mise en application avec Mathieu.

## Structure (12 diapositives)

| # | Diapositive | Contenu principal |
|---|---|---|
| — | Mise en garde | Écran noir façon cinéma, bouton « Continuer » en bas à droite; l'avertissement descend, la présentation arrive du haut, la narration démarre seule |
| 1 | Bienvenue | Titre, définition de la différenciation pédagogique, entrée de Pixel en marchant, objectif, durée (une quinzaine de minutes), réflexion sur une notion difficile |
| 2 | Une classe, plusieurs parcours | Réalité du CÉA (mathématiques, français, anglais, sciences, cours optionnels, intégration sociale); première apparition de Puce |
| 3 | Une page HTML, c'est quoi? | Fichier ouvert; page web = page HTML; le papier reste excellent, le HTML est une valeur ajoutée; mini-activité 3 × 4; format ouvert; partage (l'élève télécharge le fichier) |
| 4 | Vous décrivez, l'IA construit | Histoire du HTML; demande type à l'IA et page produite; rôles (vous, l'IA); l'IA peut se tromper |
| 5 | Ce que vos élèves y gagnent | Explications animées, rétroaction, indications au bon moment, manipulations, parcours; annonce des quatre exemples |
| 6 | Activité 1 · Mathématiques | Problème de rabais, rétroaction ciblée, indices progressifs |
| 7 | Activité 2 · Anglais | Simple past en trois parcours (soutien, régulier, défi) |
| 8 | Document 1 · Français | Participe passé employé avec avoir : règle, astuce « avoir regarde en arrière » |
| 9 | Document 2 · Sciences | Changement physique (eau) ou chimique (combustion du méthane), molécules visibles; bouton vers la galerie |
| 10 | Quelle IA utiliser? | Copilot (compte scolaire), autres IA (compte personnel), règles « Permis / Jamais », droits d'auteur; bouton vers le guide Gmail optionnel |
| 11 | Créer, tester, améliorer | Cycle en triangle (demander, enregistrer et ouvrir, vérifier et ajuster) avec les trois conseils de demande; modèle à copier, guide « Enregistrer et partager » |
| 12 | Partager, puis vous lancer | Partage (télécharger avant d'ouvrir; aucun résultat enregistré), annexe Moodle; retour sur la notion difficile; conclusion, Pixel sort de scène; galerie d'activités : Puce entre seule, invite à choisir une activité et attend |

Exemples dans les diapos 6 à 9 : Pixel annonce l'exemple, Puce décrit ce qu'on voit pendant la démonstration (le curseur virtuel désigne chaque élément), puis Pixel conclut sur l'intérêt du format.

Fenêtres optionnelles (hors présentation principale) :

- **Galerie d'activités** (bouton à la diapo 9, cartes à la diapo 12) : l'équation-balance (mathématiques), le pont du temps (anglais) et NALDOM (sciences). À l'ouverture, Puce présente l'activité (voix et curseur, données `GALERIE_PUCE`), puis l'activité devient utilisable.
- **Guide Gmail** : créer un compte Google personnel en 8 étapes illustrées.
- **Guide « Enregistrer et partager »** (diapo 11) : télécharger le fichier ou l'enregistrer avec le Bloc-notes (éviter .html.txt), vérifier, partager par OneDrive ou Teams (l'élève télécharge le fichier avant de l'ouvrir).
- **Annexe Moodle** : HTML et Moodle; coller le code dans TinyMCE (6 étapes); convertir un PowerPoint en HTML; SCORM et H5P.

## Personnages

- **Pixel** (robot bleu, panneau de droite) : narrateur principal. Entre de profil en marchant, puis pivote vers le public; ressort de profil à la fin. Voix par défaut dans Edge : Antoine.
- **Puce** (robot orange) : co-animatrice. Apporte des compléments d'information et présente les exemples (diapos 6 à 9) en décrivant ce qu'on voit pendant la démonstration. Elle entre de profil par la droite, se place à côté de Pixel (qui se tasse vers la gauche), pivote vers le public et parle dans la même carte de narration, qui devient orangée; à la fin, elle se tourne et ressort par la droite pendant que Pixel reprend la parole. Voix par défaut : Thierry, puis Jean.

## Décisions prises (à respecter)

Voir `CLAUDE.md`, section « Règles de rédaction ». En résumé : aucune personnification de la page; le papier n'est jamais dénigré; registre soutenu; termes définis avant usage; titre au féminin pluriel (« des alliées »); formulations épicènes; notion et consigne dans chaque activité; rappels de confidentialité et de droits d'auteur.

## Points en suspens / idées

- Relecture humaine de la narration par une enseignante ou un enseignant de français (`narration.md`).
- Réviser avec les mêmes critères le texte des fenêtres optionnelles (guide Gmail, annexe Moodle). Les messages de rétroaction des activités ont été révisés (v1.64).
- Liaison manquante signalée à l'oral : mots à identifier, puis ajouter une règle dans `DICTION`.
- Tester l'annexe Moodle dans un cours d'essai (certains Moodle retirent les scripts collés dans l'éditeur).
- Ajuster au besoin la durée des pauses de réflexion (`PAUSES`) ou de la pause aux deux-points (450 ms).
- Définition plus complète de la différenciation (contenus, processus, productions, structures), si désiré.

## Vérifier, publier

```
node outils/verifier.js
```

Puis publier la page (même adresse) et pousser sur `main`. Détails dans `CLAUDE.md`.
