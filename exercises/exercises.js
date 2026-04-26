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

  {
    id: 5,
    title: "Plafond nuageux et vol VFR",
    statement: `
      <p>
        Dans un <strong>METAR</strong> (le bulletin météo standard transmis
        aux pilotes), les nuages observés sont indiqués couche par couche
        avec un code à six caractères :
      </p>
      <ul>
        <li><strong>3 lettres</strong> pour la quantité :
          <code>FEW</code> (1–2 octas, peu),
          <code>SCT</code> (3–4 octas, épars),
          <code>BKN</code> (5–7 octas, fragmentés),
          <code>OVC</code> (8 octas, couvert).</li>
        <li><strong>3 chiffres</strong> pour l'altitude de la base, exprimée
          en <em>centaines de pieds</em>.</li>
      </ul>
      <p>
        Par exemple, <code>BKN025</code> signifie « couche fragmentée à
        2500 ft » (25 × 100). Le <strong>plafond</strong> officiel d'un
        terrain, c'est l'altitude de la <strong>première couche
        <code>BKN</code> ou <code>OVC</code></strong> rencontrée en montant.
      </p>
      <p>
        Pour qu'un vol à vue (<strong>VFR</strong>) soit autorisé, deux
        conditions doivent être remplies :
      </p>
      <ul>
        <li>plafond strictement supérieur à 1500 ft (ou pas de plafond du tout) ;</li>
        <li>visibilité strictement supérieure à 5 km.</li>
      </ul>

      <h3>Objectif 1</h3>
      <p>
        Écris une fonction <code>trouver_plafond(couches)</code> qui prend une
        liste de couches (chaînes de 6 caractères) et renvoie l'altitude du
        plafond en pieds, ou <code>None</code> s'il n'y en a pas.
      </p>

      <h3>Objectif 2</h3>
      <p>
        Écris une fonction <code>vol_vfr_autorise(couches, visibilite_km)</code>
        qui renvoie <code>True</code> ou <code>False</code> selon les règles
        ci-dessus.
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
# None  (aucune couche BKN ou OVC)

print(vol_vfr_autorise(["FEW018", "SCT022", "BKN045"], 8))
# True

print(vol_vfr_autorise(["BKN012"], 8))
# False  (plafond trop bas)

print(vol_vfr_autorise(["FEW018"], 3))
# False  (visibilité trop basse)</code></pre>
    `,
    hints: [
      `Pour <code>trouver_plafond</code> : parcours les couches une par une, et dès que tu en trouves une qui commence par <code>"BKN"</code> ou <code>"OVC"</code>, renvoie son altitude. Si la boucle finit sans rien trouver, renvoie <code>None</code>.`,
      `L'altitude se calcule en deux temps : <code>int(couche[-3:])</code> donne la valeur en centaines de pieds, qu'il faut multiplier par 100 pour obtenir des pieds.`,
      `Pour <code>vol_vfr_autorise</code>, appelle <code>trouver_plafond</code> et combine deux conditions avec <code>and</code>. Attention : si <code>trouver_plafond</code> renvoie <code>None</code>, ça veut dire « pas de plafond limitant » — donc la condition sur le plafond est satisfaite.`
    ],
    solution: `
      <pre><code>def trouver_plafond(couches):
    for couche in couches:
        type_couche = couche[:3]
        if type_couche == "BKN" or type_couche == "OVC":
            return int(couche[-3:]) * 100
    return None


def vol_vfr_autorise(couches, visibilite_km):
    if visibilite_km &lt;= 5:
        return False
    plafond = trouver_plafond(couches)
    if plafond is not None and plafond &lt;= 1500:
        return False
    return True</code></pre>
    `
  },

  {
    id: 6,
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
        Règle de priorité : <em>si tu vois le rouge de l'autre avion, c'est
        lui qui a la priorité.</em> En effet, voir son rouge signifie que tu
        es sur sa gauche — donc lui est sur ta droite, et la règle veut
        qu'on cède le passage à droite.
      </p>

      <h3>Objectif 1</h3>
      <p>
        Écris une fonction <code>feu_visible(angle)</code> qui prend un
        angle en degrés et renvoie <code>"rouge"</code>, <code>"vert"</code>
        ou <code>"blanc"</code>.
      </p>

      <h3>Objectif 2</h3>
      <p>
        Écris une fonction <code>qui_a_la_priorite(angle)</code> qui renvoie
        <code>"moi"</code>, <code>"l'autre"</code> ou <code>"aucun"</code>
        (cas où on voit le blanc — on rattrape l'autre par l'arrière, autre
        règle s'applique).
      </p>

      <h3>Cas de test</h3>
      <pre><code>print(feu_visible(45))     # "vert"
print(feu_visible(180))    # "blanc"
print(feu_visible(300))    # "rouge"
print(feu_visible(-45))    # "rouge"  (= 315°)
print(feu_visible(400))    # "vert"   (= 40°)</code></pre>

      <h3>Le piège</h3>
      <p>
        Les angles sont <strong>circulaires</strong> : -45° et 315° désignent
        la même direction, et 400° = 40°. Les conditions naïves comme
        <code>if angle &lt; 110</code> marchent pour les valeurs « bien
        rangées », mais cassent dès qu'on reçoit un angle négatif ou
        supérieur à 360°. Il faut donc commencer par <strong>ramener
        l'angle dans la plage [0, 360)</strong>.
      </p>
    `,
    hints: [
      `Un seul opérateur règle le problème de wraparound : le modulo. <code>angle = angle % 360</code> ramène n'importe quel angle (négatif, supérieur à 360°…) dans <code>[0, 360)</code>.`,
      `Une fois l'angle normalisé, un <code>if / elif / else</code> sur les trois plages 0–110, 110–250, 250–360 suffit.`,
      `Pour <code>qui_a_la_priorite</code>, il suffit d'appeler <code>feu_visible</code> et de traduire : rouge → l'autre, vert → moi, blanc → aucun.`
    ],
    solution: `
      <pre><code>def feu_visible(angle):
    angle = angle % 360
    if angle &lt;= 110:
        return "vert"
    elif angle &lt; 250:
        return "blanc"
    else:
        return "rouge"


def qui_a_la_priorite(angle):
    feu = feu_visible(angle)
    if feu == "rouge":
        return "l'autre"
    elif feu == "vert":
        return "moi"
    else:
        return "aucun"


print(feu_visible(45))    # "vert"
print(feu_visible(-45))   # "rouge"
print(feu_visible(400))   # "vert"</code></pre>
      <p>
        <em>Bonus :</em> que se passe-t-il exactement à <code>angle = 0</code> ?
        Dans la vraie vie, les feux rouge et vert sont tous les deux
        visibles depuis l'axe — c'est précisément le signe « avion qui te
        fonce dessus ». Ici on a tranché arbitrairement en faveur du vert
        avec <code>&lt;=</code>. Tu peux essayer de modifier la fonction pour
        renvoyer <code>"rouge+vert"</code> dans une petite zone autour de 0.
      </p>
    `
  },

  {
    id: 7,
    title: "Crible d'Ératosthène",
    statement: `
      <p>
        Le <strong>crible d'Ératosthène</strong> est un algorithme inventé
        il y a plus de 2000 ans pour trouver tous les nombres premiers
        jusqu'à une certaine limite <em>N</em>. Son principe est d'une
        simplicité étonnante :
      </p>
      <ol>
        <li>On écrit tous les entiers de 2 à <em>N</em>.</li>
        <li>Le plus petit non barré (au début, 2) est premier — on barre tous ses multiples (4, 6, 8…).</li>
        <li>Le plus petit non barré suivant (3) est premier — on barre tous ses multiples (6, 9, 12…).</li>
        <li>On continue jusqu'à <em>N</em>. Les nombres encore non barrés à la fin sont exactement les nombres premiers.</li>
      </ol>

      <h3>Objectif</h3>
      <p>
        Écris une fonction <code>crible(n)</code> qui renvoie la liste des
        nombres premiers entre 2 et <code>n</code> inclus, en utilisant
        cet algorithme.
      </p>

      <h3>Outils utiles</h3>
      <p>
        Une liste de booléens initialisée à <code>True</code> :
      </p>
      <pre><code>est_premier = [True] * (n + 1)
# liste de longueur n+1, indices 0 à n, tous à True</code></pre>
      <p>
        <code>range(debut, fin, pas)</code> permet de générer une suite avec
        un pas donné. Très pratique pour parcourir uniquement les multiples
        de <code>i</code> :
      </p>
      <pre><code>for j in range(2 * i, n + 1, i):
    # j prend les valeurs 2i, 3i, 4i, ... jusqu'à n
    ...</code></pre>

      <h3>Cas de test</h3>
      <pre><code>print(crible(30))
# [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

print(crible(100))
# [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
#  53, 59, 61, 67, 71, 73, 79, 83, 89, 97]</code></pre>
    `,
    hints: [
      `Crée une liste <code>est_premier = [True] * (n + 1)</code>. Force <code>est_premier[0]</code> et <code>est_premier[1]</code> à <code>False</code> (0 et 1 ne sont pas premiers).`,
      `Boucle externe : <code>for i in range(2, n + 1):</code>. À l'intérieur, <em>si</em> <code>est_premier[i]</code> est encore <code>True</code>, alors <code>i</code> est premier — il faut barrer tous ses multiples.`,
      `Boucle interne pour barrer les multiples : <code>for j in range(2 * i, n + 1, i):</code>, et à chaque fois <code>est_premier[j] = False</code>.`,
      `À la fin, parcours les indices et collecte ceux qui sont restés à <code>True</code>.`
    ],
    solution: `
      <pre><code>def crible(n):
    est_premier = [True] * (n + 1)
    est_premier[0] = False
    est_premier[1] = False

    for i in range(2, n + 1):
        if est_premier[i]:
            for j in range(2 * i, n + 1, i):
                est_premier[j] = False

    premiers = []
    for i in range(n + 1):
        if est_premier[i]:
            premiers.append(i)
    return premiers


print(crible(30))
print(crible(100))</code></pre>
      <p>
        <em>Pour aller plus loin :</em> on peut s'arrêter à
        <code>i * i &gt; n</code> dans la boucle externe (au-delà, tous les
        multiples ont déjà été barrés). Et la boucle interne peut commencer
        à <code>i * i</code> au lieu de <code>2 * i</code>. Ces deux
        optimisations rendent le crible beaucoup plus rapide pour les
        grandes valeurs de <code>n</code>.
      </p>
    `
  },

  // Ajoute de nouveaux exercices ici en suivant le même format.
  // Pense à incrémenter l'id.
];
