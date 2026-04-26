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
    title: "Devine un nombre",
    statement: `
      <p>
        Dans ce programme, l'ordinateur choisit un nombre entre 1 et 99 et
        l'utilisateur doit essayer de le deviner. À chaque essai, le programme
        indique si le nombre cherché est plus petit, plus grand, ou si
        l'utilisateur a trouvé.
      </p>

      <h3>Outils utiles</h3>
      <p>Pour que l'ordinateur tire un nombre au hasard :</p>
      <pre><code>import random
nombre = random.randint(1, 100)</code></pre>

      <p>Pour demander une proposition à l'utilisateur :</p>
      <pre><code>proposition = int(input("Rentrez un nombre entre 1 et 99 : "))</code></pre>

      <h3>Extension 1 — nombre de chances</h3>
      <p>
        Une fois la version de base qui fonctionne, ajoute un
        <strong>nombre de chances restantes</strong> :
      </p>
      <ul>
        <li>Au début, le joueur a par exemple 7 chances.</li>
        <li>À chaque essai raté, on décrémente : <code>chances -= 1</code>.</li>
        <li>
          La boucle continue tant que le nombre n'est pas deviné
          <em>et</em> qu'il reste des chances.
        </li>
        <li>À la fin, afficher « Gagné ! » ou « Perdu ! » selon le résultat.</li>
      </ul>
    `,
    hints: [
      `On ne sait pas à l'avance combien d'essais il faudra : il faut donc une boucle <code>while</code> qui continue <em>tant que</em> le nombre n'est pas deviné.`,
      `Dans la boucle, il y a trois cas à distinguer selon la comparaison entre <code>proposition</code> et <code>nombre</code> : strictement inférieur, strictement supérieur, ou égal. Pense à <code>if / elif / else</code>.`,
      `Pour sortir de la boucle, une option est d'utiliser une variable booléenne, par exemple <code>trouve = False</code> au début, qu'on passe à <code>True</code> quand l'utilisateur a deviné. La boucle s'écrit alors <code>while not trouve:</code>.`,
      `<strong>Extension :</strong> la nouvelle variable <code>chances</code> doit apparaître dans la condition de la boucle, combinée avec <code>and</code> : <code>while not trouve and chances &gt; 0:</code>.`,
      `<strong>Extension :</strong> après la boucle, il suffit de regarder si <code>trouve</code> vaut <code>True</code> pour décider entre « Gagné ! » et « Perdu ! ».`
    ],
    solution: `
      <p><strong>Version de base</strong></p>
      <pre><code>import random

nombre = random.randint(1, 100)
trouve = False

while not trouve:
    proposition = int(input("Rentrez un nombre entre 1 et 99 : "))
    if proposition &lt; nombre:
        print("C'est plus !")
    elif proposition &gt; nombre:
        print("C'est moins !")
    else:
        print("Bravo, tu as trouvé !")
        trouve = True</code></pre>

      <p><strong>Avec l'extension (nombre de chances)</strong></p>
      <pre><code>import random

nombre = random.randint(1, 100)
chances = 7
trouve = False

while not trouve and chances &gt; 0:
    proposition = int(input(f"Rentrez un nombre entre 1 et 99 ({chances} chances restantes) : "))
    if proposition &lt; nombre:
        print("C'est plus !")
        chances -= 1
    elif proposition &gt; nombre:
        print("C'est moins !")
        chances -= 1
    else:
        trouve = True

if trouve:
    print("Bravo, tu as gagné !")
else:
    print(f"Perdu ! Le nombre était {nombre}.")</code></pre>
    `
  },

  // Ajoute de nouveaux exercices ici en suivant le même format.
  // Pense à incrémenter l'id.
];
