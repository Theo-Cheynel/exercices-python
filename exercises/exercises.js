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

  {
    id: 2,
    title: "Codes de transpondeur",
    statement: `
      <p>
        Un <strong>transpondeur</strong> est un petit appareil embarqué dans
        l'avion qui répond aux interrogations des radars au sol. Il permet
        aux contrôleurs aériens d'identifier chaque appareil et, surtout, de
        connaître sa situation. Le pilote affiche un code à 4 chiffres
        (un « squawk ») qui est transmis automatiquement.
      </p>
      <p>
        Chaque chiffre du code vaut entre <code>0</code> et <code>7</code>.
        Certains codes sont <strong>réservés</strong> et signalent une
        situation particulière :
      </p>
      <ul>
        <li><code>7700</code> — urgence (avion en détresse)</li>
        <li><code>7600</code> — panne radio (l'avion ne peut plus communiquer)</li>
        <li><code>7500</code> — détournement</li>
      </ul>

      <h3>Objectif</h3>
      <p>Écris un programme qui :</p>
      <ol>
        <li>demande un code à l'utilisateur ;</li>
        <li>vérifie qu'il est bien valide (4 chiffres, chacun entre 0 et 7) ;</li>
        <li>si le code correspond à un code réservé, affiche le message associé.</li>
      </ol>

      <h3>Outils utiles</h3>
      <p>
        <code>input()</code> renvoie toujours une <strong>chaîne de caractères</strong>
        (du texte), même si l'utilisateur tape des chiffres :
      </p>
      <pre><code>code = input("Entrez le code transpondeur : ")</code></pre>
      <p>
        <code>len(code)</code> donne la longueur de la chaîne (le nombre de
        caractères).
      </p>
      <p>
        <code>int("7")</code> convertit la chaîne <code>"7"</code> en l'entier
        <code>7</code>, ce qui permet ensuite de la comparer à un nombre.
      </p>
    `,
    hints: [
      `Commence par vérifier la longueur : <code>if len(code) != 4:</code>.`,
      `Pour parcourir chaque caractère du code : <code>for c in code:</code>. À l'intérieur, <code>int(c)</code> te donne la valeur numérique du chiffre, et tu peux vérifier qu'elle est entre 0 et 7.`,
      `Pour comparer le code aux codes réservés, on peut comparer directement les chaînes : <code>if code == "7700":</code>.`
    ],
    solution: `
      <pre><code>code = input("Entrez le code transpondeur : ")

if len(code) != 4:
    print("Code invalide : il faut exactement 4 chiffres.")
else:
    valide = True
    for c in code:
        if int(c) &gt; 7:
            valide = False

    if not valide:
        print("Code invalide : chaque chiffre doit être entre 0 et 7.")
    elif code == "7700":
        print("URGENCE — l'avion est en détresse.")
    elif code == "7600":
        print("PANNE RADIO — l'avion ne peut plus communiquer.")
    elif code == "7500":
        print("DÉTOURNEMENT en cours.")
    else:
        print(f"Code {code} valide, rien à signaler.")</code></pre>
      <p>
        <em>Note :</em> on suppose ici que l'utilisateur tape bien des chiffres.
        Sinon <code>int(c)</code> ferait planter le programme — on apprendra
        plus tard à gérer ce genre d'erreur proprement.
      </p>
    `
  },

  {
    id: 3,
    title: "Quelle piste utiliser ?",
    statement: `
      <p>
        Chaque <strong>piste</strong> d'aéroport est numérotée d'après son
        <strong>cap magnétique</strong>, divisé par 10 et arrondi. Une piste
        orientée plein est (90°) porte le numéro <code>09</code>, une piste
        orientée plein sud (180°) porte le numéro <code>18</code>, et ainsi
        de suite jusqu'à <code>36</code> (plein nord, 360°).
      </p>
      <p>
        Une même bande de béton possède donc deux numéros, un par bout : par
        exemple <code>09</code> dans un sens et <code>27</code> dans l'autre.
        Les avions choisissent le sens dans lequel ils <strong>décollent et
        atterrissent face au vent</strong> : un vent de face réduit la
        vitesse sol nécessaire pour décoller (et pour s'arrêter à
        l'atterrissage), donc raccourcit la distance de piste utilisée.
      </p>
      <p>
        <em>Pour simplifier les calculs, on numérotera les pistes de
        <code>00</code> à <code>35</code> (et non <code>01</code> à <code>36</code>
        comme dans la vraie vie).</em>
      </p>

      <h3>Rappel — les fonctions</h3>
      <pre><code>def ma_fonction(argument1, argument2):
    # ... calculs ...
    return resultat</code></pre>

      <h3>Le modulo (<code>%</code>)</h3>
      <p>
        <code>a % b</code> renvoie le reste de la division entière de
        <code>a</code> par <code>b</code>. C'est très utile pour « rester
        dans une plage ». Par exemple, ajouter 18 à un cap puis prendre le
        reste modulo 36 fait automatiquement « repasser à 0 » si on dépasse
        36 :
      </p>
      <pre><code>(30 + 18) % 36   # 12  (et non 48)</code></pre>

      <h3>Objectif 1 — piste opposée</h3>
      <p>
        Écris une fonction <code>piste_opposee(cap)</code> qui prend en
        entrée le cap d'une piste (entier de 0 à 35) et renvoie le cap de la
        même piste prise dans l'autre sens.
      </p>

      <h3>Objectif 2 — choix du sens</h3>
      <p>
        Écris une fonction <code>quelle_piste(vent, cap_piste)</code> qui prend :
      </p>
      <ul>
        <li><code>vent</code> : le cap d'où vient le vent, en degrés (0 à 359) ;</li>
        <li><code>cap_piste</code> : le cap d'un des deux bouts de la piste (0 à 35).</li>
      </ul>
      <p>
        Elle renvoie <code>1</code> si on doit utiliser la piste dans le sens
        indiqué (cap face au vent), ou <code>2</code> si l'autre bout est
        plus proche du vent.
      </p>

      <p>Squelette de départ :</p>
      <pre><code>def piste_opposee(cap):
    # à compléter
    pass

def quelle_piste(vent, cap_piste):
    # à compléter
    pass

# Vent 080°, piste 09 (cap 090°) → la piste 09 est presque face au vent.
print(quelle_piste(80, 9))    # devrait renvoyer 1

# Vent 280°, piste 09 → la piste 27 (cap 270°) est plus proche du vent.
print(quelle_piste(280, 9))   # devrait renvoyer 2</code></pre>
    `,
    hints: [
      `<strong>Objectif 1.</strong> La formule donnée dans l'énoncé : <code>(cap + 18) % 36</code>. Une seule ligne suffit dans le <code>return</code>.`,
      `<strong>Objectif 2.</strong> Commence par appeler <code>piste_opposee</code> pour avoir les deux caps possibles. N'oublie pas de multiplier par 10 pour passer en degrés (cap <code>09</code> = 90°).`,
      `<strong>Objectif 2.</strong> L'écart angulaire entre deux caps <code>a</code> et <code>b</code> peut se calculer ainsi : <code>min(abs(a - b), 360 - abs(a - b))</code>. Cela tient compte du fait qu'un écart de 350° est en réalité un écart de 10° dans l'autre sens (on peut « passer par l'autre côté » du cercle).`,
      `Une fois les deux écarts calculés, il suffit de les comparer : si le premier est plus petit, on renvoie <code>1</code>, sinon <code>2</code>.`
    ],
    solution: `
      <pre><code>def piste_opposee(cap):
    return (cap + 18) % 36


def quelle_piste(vent, cap_piste):
    cap1 = cap_piste * 10                 # piste indiquée, en degrés
    cap2 = piste_opposee(cap_piste) * 10  # piste opposée, en degrés

    ecart1 = min(abs(cap1 - vent), 360 - abs(cap1 - vent))
    ecart2 = min(abs(cap2 - vent), 360 - abs(cap2 - vent))

    if ecart1 &lt; ecart2:
        return 1
    else:
        return 2


print(quelle_piste(80, 9))    # 1
print(quelle_piste(280, 9))   # 2</code></pre>
    `
  },

  {
    id: 4,
    title: "Alphabet phonétique",
    statement: `
      <p>
        En aéronautique (et plus généralement en radio), pour éviter toute
        confusion entre des lettres qui se ressemblent à l'oreille (« B »,
        « D », « P »…), on utilise l'<strong>alphabet phonétique
        international</strong> : chaque lettre est remplacée par un mot.
        « B » devient « Bravo », « M » devient « Mike », etc.
      </p>

      <h3>Objectif</h3>
      <p>
        Écris une fonction <code>epeler(mot)</code> qui prend un mot et
        affiche, ligne par ligne, chaque lettre épellée avec l'alphabet
        phonétique. Par exemple, <code>epeler("PYTHON")</code> doit afficher :
      </p>
      <pre><code>Papa
Yankee
Tango
Hotel
Oscar
November</code></pre>

      <h3>Outils utiles</h3>
      <p>L'alphabet phonétique sous forme de liste Python :</p>
      <pre><code>alphabet = [
    "Alfa", "Bravo", "Charlie", "Delta", "Echo",
    "Foxtrot", "Golf", "Hotel", "India", "Juliett",
    "Kilo", "Lima", "Mike", "November", "Oscar",
    "Papa", "Quebec", "Romeo", "Sierra", "Tango",
    "Uniform", "Victor", "Whiskey", "X-ray", "Yankee", "Zulu",
]</code></pre>
      <p>On peut parcourir une chaîne de caractères avec une boucle :</p>
      <pre><code>for lettre in mot:
    print(lettre)</code></pre>
      <p>
        <code>ord(c)</code> renvoie le <strong>code numérique</strong> du
        caractère <code>c</code>. Pour les majuscules :
        <code>ord("A")</code> vaut 65, <code>ord("B")</code> vaut 66,
        …, <code>ord("Z")</code> vaut 90. Donc
        <code>ord(lettre) - 65</code> donne 0 pour <code>"A"</code>,
        1 pour <code>"B"</code>, etc. — exactement l'index de la lettre
        dans la liste <code>alphabet</code>.
      </p>
    `,
    hints: [
      `À l'intérieur de la fonction, parcours le mot lettre par lettre avec <code>for lettre in mot:</code>.`,
      `Pour chaque lettre, on récupère le mot phonétique correspondant avec <code>alphabet[ord(lettre) - 65]</code>, puis on l'affiche avec <code>print</code>.`,
      `Si l'utilisateur peut taper des minuscules, pense à convertir le mot en majuscules au début : <code>mot = mot.upper()</code>. Sinon les codes <code>ord</code> seront ceux des minuscules (97 pour <code>"a"</code>, etc.) et l'index sera faux.`
    ],
    solution: `
      <pre><code>alphabet = [
    "Alfa", "Bravo", "Charlie", "Delta", "Echo",
    "Foxtrot", "Golf", "Hotel", "India", "Juliett",
    "Kilo", "Lima", "Mike", "November", "Oscar",
    "Papa", "Quebec", "Romeo", "Sierra", "Tango",
    "Uniform", "Victor", "Whiskey", "X-ray", "Yankee", "Zulu",
]

def epeler(mot):
    mot = mot.upper()
    for lettre in mot:
        print(alphabet[ord(lettre) - 65])

epeler("PYTHON")</code></pre>
    `
  },

  // Ajoute de nouveaux exercices ici en suivant le même format.
  // Pense à incrémenter l'id.
];
