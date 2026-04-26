# Exercices Python

Petit site statique pour héberger des exercices Python, avec navigation
précédent / suivant et indices repliables.

## Structure

```
.
├── index.html              # page unique (SPA, routing par #hash)
├── style.css               # styles minimalistes
├── app.js                  # rendu, navigation, gestion des indices
├── exercises/
│   └── exercises.js        # liste des exercices
├── .nojekyll               # désactive Jekyll côté GitHub Pages
└── README.md
```

## Ajouter un exercice

Éditer `exercises/exercises.js` et ajouter un objet à la fin du tableau
`EXERCISES`. Voir le commentaire en haut du fichier pour le format.

L'URL d'un exercice est `…/#<id>` (par exemple `…/#3`).

## Tester en local

GitHub Pages sert le site en HTTP. Pour reproduire ça localement :

```bash
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

(Ouvrir directement `index.html` via `file://` peut marcher mais certaines
fonctions JS échouent selon le navigateur.)

## Déployer sur GitHub Pages

1. Créer un dépôt sur GitHub et y pousser ce projet.
2. Dans **Settings → Pages**, choisir la branche `main` et le dossier `/`
   (root) comme source.
3. L'URL publique apparaît au bout d'une minute :
   `https://<utilisateur>.github.io/<repo>/`.
