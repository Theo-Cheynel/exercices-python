// Liste des exercices.
//
// Chaque exercice est un objet :
//   {
//     id:       numéro unique (entier, croissant)
//     title:    titre court
//     statement: HTML de l'énoncé (template literal — backticks)
//     hints:    tableau de chaînes HTML (optionnel)
//     solution: HTML de la solution (optionnel)
//     extension: { statement, hints, solution }  (optionnel)
//   }
//
// Astuces d'écriture :
//   - Pour un bloc de code : <pre><code>...</code></pre>
//   - Pour du code en ligne : <code>maVariable</code>
//   - Pour < ou > dans du code : &lt; et &gt;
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
    `,
    hints: [
      `On ne sait pas à l'avance combien d'essais il faudra : il faut donc une boucle <code>while</code> qui continue <em>tant que</em> le nombre n'est pas deviné.`,
      `Dans la boucle, il y a trois cas à distinguer selon la comparaison entre <code>proposition</code> et <code>nombre</code> : strictement inférieur, strictement supérieur, ou égal. Pense à <code>if / elif / else</code>.`,
      `Pour sortir de la boucle, une option est d'utiliser une variable booléenne, par exemple <code>trouve = False</code> au début, qu'on passe à <code>True</code> quand l'utilisateur a deviné. La boucle s'écrit alors <code>while not trouve:</code>.`
    ],
    solution: `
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
    `,
    extension: {
      statement: `
        <p>
          Ajoute un <strong>nombre de chances restantes</strong> :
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
        `La nouvelle variable <code>chances</code> doit apparaître dans la condition de la boucle, combinée avec <code>and</code> : <code>while not trouve and chances &gt; 0:</code>.`,
        `Après la boucle, il suffit de regarder si <code>trouve</code> vaut <code>True</code> pour décider entre « Gagné ! » et « Perdu ! ».`
      ],
      solution: `
        <pre><code>import random

nombre = random.randint(1, 100)
chances = 7
trouve = False

while not trouve and chances &gt; 0:
    proposition = int(input("Rentrez un nombre entre 1 et 99 : "))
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
    print("Perdu ! Le nombre était", nombre)</code></pre>
      `
    }
  },

  {
    id: 2,
    title: "Feux de position",
    statement: `
      <p>
        Pour qu'on puisse identifier de nuit le sens dans lequel un avion
        vole, il porte trois feux de position :
      </p>
      <ul>
        <li>un feu <strong>rouge</strong> à gauche (bâbord, <em>port</em>),
          visible sur un secteur de <strong>110°</strong> ;</li>
        <li>un feu <strong>vert</strong> à droite (tribord, <em>starboard</em>),
          visible sur un secteur de <strong>110°</strong> ;</li>
        <li>un feu <strong>blanc</strong> à l'arrière, qui couvre les
          <strong>140°</strong> restants (110 + 110 + 140 = 360).</li>
      </ul>
      <p>
        En notant <code>angle</code> la position d'un observateur autour de
        l'avion (mesurée en degrés depuis le nez, dans le sens horaire), on
        a donc :
      </p>
      <ul>
        <li>de 0° à 110° : on voit le <strong>vert</strong> ;</li>
        <li>de 110° à 250° : on voit le <strong>blanc</strong> ;</li>
        <li>de 250° à 360° : on voit le <strong>rouge</strong>.</li>
      </ul>
      <p>
        Règle de priorité (juste pour le contexte) : <em>si tu vois le rouge
        de l'autre avion, c'est lui qui a la priorité.</em> Voir son rouge
        veut dire que tu es sur sa gauche — donc lui est sur ta droite, et
        la règle veut qu'on cède le passage à droite.
      </p>

      <h3>Objectif</h3>
      <p>
        Écris une fonction <code>feu_visible(angle)</code> qui prend un
        angle en degrés (on supposera <code>0 ≤ angle ≤ 360</code>) et
        renvoie <code>"rouge"</code>, <code>"vert"</code> ou
        <code>"blanc"</code>.
      </p>

      <h3>Cas de test</h3>
      <pre><code>print(feu_visible(45))    # "vert"
print(feu_visible(180))   # "blanc"
print(feu_visible(300))   # "rouge"</code></pre>
    `,
    hints: [
      `Trois plages à distinguer : 0–110, 110–250, 250–360. Un seul <code>if / elif / else</code> suffit.`,
      `On compare directement <code>angle</code> à 110 puis à 250.`
    ],
    solution: `
      <pre><code>def feu_visible(angle):
    if angle &lt;= 110:
        return "vert"
    elif angle &lt; 250:
        return "blanc"
    else:
        return "rouge"


print(feu_visible(45))    # "vert"
print(feu_visible(180))   # "blanc"
print(feu_visible(300))   # "rouge"</code></pre>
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

      <h3>Objectif</h3>
      <p>
        Écris une fonction <code>piste_opposee(cap)</code> qui prend en
        entrée le cap d'une piste (entier de 0 à 35) et renvoie le cap de la
        même piste prise dans l'autre sens.
      </p>

      <p>Squelette de départ :</p>
      <pre><code>def piste_opposee(cap):
    # à compléter
    pass

# Tests
print(piste_opposee(9))    # devrait afficher 27
print(piste_opposee(20))   # devrait afficher 2</code></pre>
    `,
    hints: [
      `La formule donnée plus haut : <code>(cap + 18) % 36</code>. Une seule ligne dans le <code>return</code> suffit.`
    ],
    solution: `
      <pre><code>def piste_opposee(cap):
    return (cap + 18) % 36


print(piste_opposee(9))    # 27
print(piste_opposee(20))   # 2</code></pre>
    `,
    extension: {
      statement: `
        <p>
          Écris une fonction <code>quelle_piste(vent, cap_piste)</code> qui prend :
        </p>
        <ul>
          <li><code>vent</code> : le cap d'où vient le vent, en degrés (0 à 359) ;</li>
          <li><code>cap_piste</code> : le cap d'un des deux bouts de la piste (0 à 35).</li>
        </ul>
        <p>
          Elle renvoie <code>1</code> si on doit utiliser la piste dans le
          sens indiqué (cap face au vent), ou <code>2</code> si l'autre bout
          est plus proche du vent.
        </p>

        <h3>Outils utiles</h3>
        <p>
          <code>abs(x)</code> renvoie la <strong>valeur absolue</strong> de
          <code>x</code> (toujours positive) :
        </p>
        <pre><code>abs(-3)    # 3
abs(5)     # 5</code></pre>
        <p>
          <code>min(a, b)</code> et <code>max(a, b)</code> renvoient
          respectivement le plus petit et le plus grand des deux nombres :
        </p>
        <pre><code>min(10, 20)   # 10
max(10, 20)   # 20</code></pre>

        <p>Squelette de départ :</p>
        <pre><code>def quelle_piste(vent, cap_piste):
    cap1 = cap_piste * 10                  # piste indiquée, en degrés
    cap2 = ...                              # piste opposée, en degrés
                                            # (utilise piste_opposee)

    ecart1 = ...                            # écart angulaire entre vent et cap1
    ecart2 = ...                            # écart angulaire entre vent et cap2

    if ...:
        return 1
    else:
        return 2


# Vent 080°, piste 09 (cap 090°) → la piste 09 est presque face au vent.
print(quelle_piste(80, 9))    # devrait renvoyer 1

# Vent 280°, piste 09 → la piste 27 (cap 270°) est plus proche du vent.
print(quelle_piste(280, 9))   # devrait renvoyer 2</code></pre>
      `,
      hints: [
        `Pour <code>cap2</code> : appelle <code>piste_opposee(cap_piste)</code> et multiplie par 10 pour passer en degrés.`,
        `L'écart angulaire entre deux caps <code>a</code> et <code>b</code> peut se calculer ainsi : <code>min(abs(a - b), 360 - abs(a - b))</code>. Cela tient compte du fait qu'un écart de 350° est en réalité un écart de 10° dans l'autre sens (on peut « passer par l'autre côté » du cercle).`,
        `Une fois les deux écarts calculés, il suffit de les comparer : si le premier est plus petit, on renvoie <code>1</code>, sinon <code>2</code>.`
      ],
      solution: `
        <pre><code>def quelle_piste(vent, cap_piste):
    cap1 = cap_piste * 10
    cap2 = piste_opposee(cap_piste) * 10

    ecart1 = min(abs(cap1 - vent), 360 - abs(cap1 - vent))
    ecart2 = min(abs(cap2 - vent), 360 - abs(cap2 - vent))

    if ecart1 &lt; ecart2:
        return 1
    else:
        return 2


print(quelle_piste(80, 9))    # 1
print(quelle_piste(280, 9))   # 2</code></pre>
      `
    }
  },

  {
    id: 4,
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
        On peut accéder à un caractère précis d'une chaîne grâce à son
        <strong>indice</strong>, à partir de <code>0</code> :
      </p>
      <pre><code>code = "7600"
code[0]   # "7"  (le 1ᵉʳ caractère)
code[1]   # "6"  (le 2ᵉ)
code[3]   # "0"  (le 4ᵉ et dernier)</code></pre>
      <p>
        Et on peut aussi parcourir <em>tous</em> les caractères d'une chaîne
        avec une boucle :
      </p>
      <pre><code>for caractere in code:
    print(caractere)
# Affiche 7, puis 6, puis 0, puis 0</code></pre>
      <p>
        <code>int("7")</code> convertit la chaîne <code>"7"</code> en l'entier
        <code>7</code>, ce qui permet ensuite de la comparer à un nombre.
      </p>
    `,
    hints: [
      `Commence par vérifier la longueur : <code>if len(code) != 4:</code>.`,
      `Pour vérifier que chaque caractère est un chiffre entre 0 et 7, utilise <code>for c in code:</code> et compare <code>int(c)</code> à 7.`,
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
        print("Code", code, "valide, rien à signaler.")</code></pre>
      <p>
        <em>Note :</em> on suppose ici que l'utilisateur tape bien des chiffres.
        Sinon <code>int(c)</code> ferait planter le programme — on apprendra
        plus tard à gérer ce genre d'erreur proprement.
      </p>
    `
  },

  {
    id: 5,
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
        La fonction <code>ord(c)</code> permet de convertir un caractère en
        son <strong>code numérique</strong> (chaque lettre correspond à un
        nombre) :
      </p>
      <pre><code>ord("A")   # 65
ord("B")   # 66
ord("C")   # 67
# ...
ord("Z")   # 90</code></pre>
      <p>
        Donc <code>ord(lettre) - 65</code> donne 0 pour <code>"A"</code>,
        1 pour <code>"B"</code>, etc. — exactement l'index de la lettre dans
        la liste <code>alphabet</code>.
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

  {
    id: 6,
    title: "Crible d'Ératosthène",
    statement: `
      <p>
        Un <strong>nombre premier</strong> est un entier supérieur à 1 qui
        n'a que deux diviseurs : 1 et lui-même. Les premiers de la liste
        sont 2, 3, 5, 7, 11, 13, 17, 19, 23… Les autres entiers sont dits
        <em>composés</em> (par exemple 6 = 2 × 3, ou 9 = 3 × 3).
      </p>
      <p>
        Le <strong>crible d'Ératosthène</strong> est un algorithme inventé
        il y a plus de 2000 ans pour trouver tous les nombres premiers
        jusqu'à une certaine limite <em>N</em>. Son principe est d'une
        simplicité étonnante :
      </p>
      <ol>
        <li>On écrit tous les entiers de 2 à <em>N</em>.</li>
        <li>Le plus petit (au début, 2) est premier — on barre tous ses multiples (4, 6, 8…).</li>
        <li>On cherche dans les nombres suivants jusqu'à trouver un nombre non barré (ici, 3). C'est le prochain nombre premier — on barre tous ses multiples (6, 9, 12…).</li>
        <li>Et ainsi de suite jusqu'à arriver à <em>N</em>.</li>
      </ol>

      <h3>Objectif</h3>
      <p>
        Écris une fonction <code>crible(n)</code> qui <strong>affiche</strong>
        tous les nombres premiers entre 2 et <code>n</code> inclus, en
        utilisant cet algorithme.
      </p>

      <h3>Outils utiles</h3>
      <p>
        Pour créer la liste de tous les entiers de 2 à <code>n</code> :
      </p>
      <pre><code>nombres = list(range(2, n + 1))
# [2, 3, 4, 5, ..., n]</code></pre>
      <p>
        L'opérateur <code>in</code> teste si une valeur est dans une liste :
      </p>
      <pre><code>5 in [2, 3, 5, 7]   # True
4 in [2, 3, 5, 7]   # False</code></pre>
      <p>
        <code>liste.index(valeur)</code> renvoie l'indice (la position) de
        la valeur dans la liste :
      </p>
      <pre><code>[2, 3, 5, 7].index(5)   # 2</code></pre>
      <p>
        <code>liste.pop(i)</code> retire l'élément situé à l'indice
        <code>i</code> de la liste, et renvoie cet élément :
      </p>
      <pre><code>nombres = [2, 3, 5, 7]
nombres.pop(0)    # renvoie 2 ; nombres devient [3, 5, 7]
nombres.pop(1)    # renvoie 5 ; nombres devient [3, 7]</code></pre>
      <p>
        <code>range(debut, fin, pas)</code> permet de générer une suite
        avec un pas donné, très pratique pour parcourir les multiples d'un
        nombre <code>p</code> :
      </p>
      <pre><code>for k in range(2 * p, n + 1, p):
    # k prend les valeurs 2p, 3p, 4p, ... jusqu'à n
    ...</code></pre>

      <h3>Cas de test</h3>
      <pre><code>crible(30)
# Affiche, ligne par ligne :
# 2
# 3
# 5
# 7
# 11
# 13
# 17
# 19
# 23
# 29</code></pre>
    `,
    hints: [
      `Crée la liste de départ avec <code>nombres = list(range(2, n + 1))</code>. C'est cette liste qu'on va « cribler » en lui retirant les composés au fur et à mesure.`,
      `Une boucle <code>while len(nombres) &gt; 0:</code>. À chaque tour, le premier élément est forcément premier (puisque tous les multiples des précédents ont déjà été retirés). Affiche-le et retire-le avec <code>nombres.pop(0)</code>.`,
      `Pour barrer les multiples du nombre premier <code>p</code> : une boucle <code>for k in range(2 * p, n + 1, p):</code>. Si <code>k</code> est encore dans la liste (<code>if k in nombres:</code>), on le retire avec <code>nombres.pop(nombres.index(k))</code>.`
    ],
    solution: `
      <pre><code>def crible(n):
    nombres = list(range(2, n + 1))

    while len(nombres) &gt; 0:
        p = nombres.pop(0)         # plus petit restant : forcément premier
        print(p)
        for k in range(2 * p, n + 1, p):
            if k in nombres:
                nombres.pop(nombres.index(k))


crible(30)</code></pre>
    `
  },

  {
    id: 7,
    title: "Plafond nuageux et vol VFR",
    statement: `
      <p>
        Un <strong>METAR</strong> est le bulletin météo standard transmis
        aux pilotes pour décrire les conditions au-dessus d'un aérodrome :
        vent, visibilité, nuages, température, pression…
      </p>
      <p>
        L'atmosphère se présente rarement comme une seule masse uniforme :
        en montant, on peut traverser un peu de brouillard à 1800 ft, puis
        des cumulus épars vers 2200 ft, puis une grande couche fragmentée à
        4500 ft. Le METAR décrit chacune de ces couches successivement,
        de la plus basse à la plus haute, avec un code à six caractères par
        couche :
      </p>
      <ul>
        <li><strong>3 lettres</strong> pour la quantité :
          <code>FEW</code> (1–2 secteurs/8, peu),
          <code>SCT</code> (3–4 secteurs/8, épars),
          <code>BKN</code> (5–7 secteurs/8, fragmentés),
          <code>OVC</code> (8 secteurs/8, couvert).</li>
        <li><strong>3 chiffres</strong> pour l'altitude de la base, exprimée
          en <em>centaines de pieds</em>.</li>
      </ul>
      <p>
        Par exemple, <code>BKN025</code> signifie « couche fragmentée à
        2500 ft » (25 × 100). Le <strong>plafond</strong> officiel d'un
        terrain, c'est l'altitude de la <strong>première couche
        <code>BKN</code> ou <code>OVC</code></strong> rencontrée en montant.
      </p>

      <figure>
        <img src="assets/metar-decoding.webp" alt="Exemple de décodage d'un METAR">
        <figcaption>
          Sur cette figure, les couches sont <code>SCT030 BKN070 BKN150 OVC250</code>.
          La première couche <code>BKN</code> ou <code>OVC</code> est
          <code>BKN070</code>, donc le plafond est de 7000 pieds.
        </figcaption>
      </figure>

      <h3>Objectif</h3>
      <p>
        Écris une fonction <code>trouver_plafond(couches)</code> qui prend
        une liste de couches (chaînes de 6 caractères) et renvoie l'altitude
        du plafond en pieds, ou <code>None</code> s'il n'y en a pas.
      </p>

      <h3>Outils utiles</h3>
      <p>
        Pour parcourir une liste : <code>for couche in couches:</code>.
      </p>
      <p>
        Les <strong>slices</strong> permettent d'extraire un morceau de
        chaîne :
      </p>
      <pre><code>"BKN025"[:3]    # "BKN"   (les 3 premiers caractères)
"BKN025"[-3:]   # "025"   (les 3 derniers)</code></pre>
      <p>
        Et <code>int("025")</code> donne <code>25</code>, qu'on peut
        ensuite multiplier par 100 pour obtenir une altitude en pieds.
      </p>

      <h3>Cas de test</h3>
      <pre><code>print(trouver_plafond(["FEW018", "SCT022", "BKN045", "OVC080"]))
# 4500

print(trouver_plafond(["FEW018", "SCT022"]))
# None  (aucune couche BKN ou OVC)</code></pre>
    `,
    hints: [
      `Parcours les couches une par une avec <code>for couche in couches:</code>.`,
      `Pour chaque couche, regarde son type avec <code>couche[:3]</code>. Dès que tu en trouves une qui vaut <code>"BKN"</code> ou <code>"OVC"</code>, renvoie son altitude.`,
      `L'altitude se calcule en deux temps : <code>int(couche[-3:])</code> donne la valeur en centaines de pieds, qu'il faut multiplier par 100 pour obtenir des pieds.`,
      `Si la boucle finit sans rien trouver, renvoie <code>None</code>.`
    ],
    solution: `
      <pre><code>def trouver_plafond(couches):
    for couche in couches:
        type_couche = couche[:3]
        if type_couche == "BKN" or type_couche == "OVC":
            return int(couche[-3:]) * 100
    return None


print(trouver_plafond(["FEW018", "SCT022", "BKN045", "OVC080"]))   # 4500
print(trouver_plafond(["FEW018", "SCT022"]))                       # None</code></pre>
    `,
    extension: {
      statement: `
        <p>
          Pour qu'un vol à vue (<strong>VFR</strong>) soit autorisé, deux
          conditions doivent être remplies :
        </p>
        <ul>
          <li>plafond strictement supérieur à 1500 ft (ou pas de plafond du tout) ;</li>
          <li>visibilité strictement supérieure à 5 km.</li>
        </ul>
        <p>
          Écris une fonction
          <code>vol_vfr_autorise(couches, visibilite_km)</code>
          qui renvoie <code>True</code> ou <code>False</code> selon les
          règles ci-dessus.
        </p>

        <h3>Cas de test</h3>
        <pre><code>print(vol_vfr_autorise(["FEW018", "SCT022", "BKN045"], 8))
# True

print(vol_vfr_autorise(["BKN012"], 8))
# False  (plafond trop bas)

print(vol_vfr_autorise(["FEW018"], 3))
# False  (visibilité trop basse)</code></pre>
      `,
      hints: [
        `Réutilise <code>trouver_plafond</code> pour obtenir le plafond.`,
        `Combine deux conditions avec <code>and</code>. Attention : si <code>trouver_plafond</code> renvoie <code>None</code>, ça veut dire « pas de plafond limitant » — donc la condition sur le plafond est satisfaite.`
      ],
      solution: `
        <pre><code>def vol_vfr_autorise(couches, visibilite_km):
    if visibilite_km &lt;= 5:
        return False
    plafond = trouver_plafond(couches)
    if plafond is not None and plafond &lt;= 1500:
        return False
    return True


print(vol_vfr_autorise(["FEW018", "SCT022", "BKN045"], 8))  # True
print(vol_vfr_autorise(["BKN012"], 8))                      # False
print(vol_vfr_autorise(["FEW018"], 3))                      # False</code></pre>
      `
    }
  },

  // Ajoute de nouveaux exercices ici en suivant le même format.
  // Pense à incrémenter l'id.
];
