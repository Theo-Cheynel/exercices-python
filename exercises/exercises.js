// Liste des exercices.
//
// Chaque exercice est un objet :
//   {
//     id:       numéro unique (entier, croissant)
//     title:    titre court
//     statement: HTML de l'énoncé (template literal — backticks)
//     hints:    tableau de chaînes HTML (optionnel)
//     solution: HTML de la solution (optionnel)
//   }
//
// Astuces d'écriture :
//   - Pour un bloc de code : <pre><code>...</code></pre>
//   - Pour du code en ligne : <code>maVariable</code>
//   - Dans un template literal, échapper les backticks avec \`

const EXERCISES = [
  {
    id: 1,
    title: "Conversion nœuds → km/h",
    statement: `
      <p>
        En aéronautique, les vitesses sont souvent exprimées en
        <strong>nœuds</strong> (knots, abrégé <code>kt</code>).
        Un nœud vaut exactement <code>1.852</code> km/h.
      </p>
      <p>
        Écris une fonction <code>noeuds_vers_kmh(v)</code> qui prend
        une vitesse en nœuds et renvoie la vitesse correspondante en km/h.
      </p>
      <p>Exemple d'utilisation attendue :</p>
      <pre><code>print(noeuds_vers_kmh(100))   # 185.2
print(noeuds_vers_kmh(250))   # 463.0</code></pre>
    `,
    hints: [
      `Une fonction se définit avec le mot-clé <code>def</code>, suivi du nom de la fonction et de ses paramètres entre parenthèses.`,
      `Pour renvoyer un résultat, on utilise <code>return</code>.`,
      `Le calcul est simplement : <code>v * 1.852</code>.`
    ],
    solution: `
      <pre><code>def noeuds_vers_kmh(v):
    return v * 1.852

print(noeuds_vers_kmh(100))
print(noeuds_vers_kmh(250))</code></pre>
      <p>
        Bonus : peux-tu écrire la fonction inverse <code>kmh_vers_noeuds(v)</code> ?
      </p>
    `
  },

  // Ajoute de nouveaux exercices ici en suivant le même format.
  // Pense à incrémenter l'id.
];
