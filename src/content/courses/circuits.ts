/* Electrical Devices and Circuits — Dr Deka Moussa Djama, 2025/2026
   Source : slides Chapitre 3, 4, 5 et 6. Contenu en français, termes anglais du cours entre parenthèses. */
import { fr } from '../markup';
import { defineCourse } from '../types';

export const circuits = defineCourse({
  id: "circuits",
  name: "Circuits électriques",
  short: "Circuits",
  mood: "sun",
  icon: "physics",
  description: "Electrical Devices and Circuits · Dr Deka Moussa Djama · chapitres 3 à 6",
  chapters: [

  /* ---------------- CHAPITRE 3 ---------------- */
  {
    id: "ch3",
    title: "Ch. 3 · Théorèmes des circuits",
    cards: [
      { t: "Superposition : l'idée", b: "Dans un circuit <b>linéaire</b> avec plusieurs sources indépendantes, la tension (ou le courant) d'un élément = la <b>somme algébrique</b> des contributions de chaque source agissant <b>seule</b>.", ex: "Comme une pièce éclairée par deux lampes : la lumière totale = lumière de la lampe 1 + lumière de la lampe 2." },
      { t: "Superposition en 3 étapes", b: "1. Garde une seule source, éteins les autres et calcule la contribution.<br>2. Recommence pour chaque source.<br>3. Additionne toutes les contributions <b>avec leur signe</b>." },
      { t: "Éteindre une source", b: "Source de <b>tension</b> éteinte → 0 V → <b>court-circuit</b> (un fil).<br>Source de <b>courant</b> éteinte → 0 A → <b>circuit ouvert</b>.<br>Les sources <b>dépendantes</b> restent toujours en place : elles sont commandées par le circuit." },
      { t: "Exemple du cours (superposition)", b: "15 V, R1 = 100 Ω, R3 = 10 Ω (au milieu), R2 = 20 Ω, 13 V.<br>V2 court-circuitée : I<sub>R3</sub> = 0,094 A.<br>V1 court-circuitée : I<sub>R3</sub> = 0,406 A.<br>Total : I<sub>R3</sub> = 0,5 A → V<sub>R3</sub> = 5 V, V<sub>R1</sub> = 10 V, V<sub>R2</sub> = 8 V." },
      { t: "Transformation de source (source transformation)", b: "Une source de tension V<sub>s</sub> <b>en série</b> avec R équivaut à une source de courant I<sub>s</sub> <b>en parallèle</b> avec la même R.", f: `I<sub>s</sub> = ${fr("V<sub>s</sub>","R")} &nbsp;&nbsp; V<sub>s</sub> = I<sub>s</sub> · R`, ex: "12 V en série avec 4 Ω ⇔ 3 A en parallèle avec 4 Ω." },
      { t: "Théorème de Thévenin", b: "Tout circuit linéaire vu entre deux bornes a-b se remplace par <b>une source V<sub>Th</sub> en série avec R<sub>Th</sub></b>.<br>V<sub>Th</sub> = tension à vide (bornes ouvertes, V<sub>oc</sub>).<br>R<sub>Th</sub> = résistance vue des bornes, sources indépendantes éteintes.", ex: "Utile quand la charge (load) change souvent : on calcule le reste une seule fois." },
      { t: "Trouver R<sub>Th</sub> : deux cas", b: "<b>Cas 1</b> – pas de source dépendante : éteins les sources indépendantes et calcule la résistance vue entre a et b.<br><b>Cas 2</b> – avec source dépendante : garde-la, applique une source test v<sub>o</sub> (ex. 1 V) entre a et b, mesure i<sub>o</sub>.", f: `R<sub>Th</sub> = ${fr("v<sub>o</sub>","i<sub>o</sub>")}` },
      { t: "Exemple Thévenin du cours", b: "Sans R<sub>L</sub> : V<sub>AB</sub> = 24 V. Source en court-circuit : R<sub>AB</sub> = 2 Ω.<br>On rebranche R<sub>L</sub> = 2 Ω : V<sub>L</sub> = 24 × 2/(2+2) = <b>12 V</b>.<br>Avec 4 Ω en série sur la borne A : V<sub>Th</sub> reste 24 V mais R<sub>Th</sub> = 2 + 4 = 6 Ω." },
      { t: "Théorème de Norton", b: "Le même circuit se remplace par <b>une source de courant I<sub>N</sub> en parallèle avec R<sub>N</sub></b>.<br>I<sub>N</sub> = courant de court-circuit entre a et b (I<sub>sc</sub>).<br>R<sub>N</sub> = R<sub>Th</sub>.", f: `I<sub>N</sub> = ${fr("V<sub>Th</sub>","R<sub>Th</sub>")}` },
      { t: "Le trio V<sub>oc</sub>, I<sub>sc</sub>, R<sub>in</sub>", b: "Pour Thévenin ou Norton, il suffit d'en trouver <b>deux</b> sur trois, la loi d'Ohm donne le troisième.", f: `V<sub>Th</sub> = V<sub>oc</sub> &nbsp; I<sub>N</sub> = I<sub>sc</sub> &nbsp; R<sub>Th</sub> = ${fr("V<sub>oc</sub>","I<sub>sc</sub>")}` },
      { t: "Exemple Norton du cours", b: "I<sub>N</sub> = 36/3 = 12 A, R<sub>N</sub> = 2 Ω. On branche R<sub>L</sub> = 2 Ω : diviseur de courant.", f: `I<sub>L</sub> = I<sub>N</sub> · ${fr("R<sub>N</sub>","R<sub>N</sub> + R<sub>L</sub>")} = 12 · ${fr("2","4")} = 6 A` },
      { t: "Tension ou courant ?", b: "Sources de <b>courant</b> : pratiques pour les branches en <b>parallèle</b> (les courants s'additionnent).<br>Sources de <b>tension</b> : pratiques pour les branches en <b>série</b> (les tensions s'additionnent)." },
      { t: "Théorème de Millman", b: "Tension commune à plusieurs branches en parallèle, chacune avec sa source et sa résistance.", f: `V<sub>XY</sub> = ${fr("V<sub>1</sub>/R<sub>1</sub> + V<sub>2</sub>/R<sub>2</sub> + V<sub>3</sub>/R<sub>3</sub>","1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>")}`, ex: "Une branche sans source compte avec V = 0 au numérateur, mais son 1/R reste au dénominateur." },
      { t: "Triangle → étoile (Δ → Y)", b: "Chaque bras de l'étoile = <b>produit des deux côtés adjacents</b> du triangle ÷ <b>somme des trois côtés</b>.", f: `R<sub>1</sub> = ${fr("R<sub>B</sub>R<sub>C</sub>","R<sub>A</sub>+R<sub>B</sub>+R<sub>C</sub>")}`, ex: "Triangle de trois 9 Ω → étoile de trois 3 Ω." },
      { t: "Étoile → triangle (Y → Δ)", b: "Chaque côté du triangle = <b>somme des trois produits croisés</b> de l'étoile ÷ <b>le bras opposé</b>.", f: `R<sub>A</sub> = ${fr("R<sub>1</sub>R<sub>2</sub> + R<sub>2</sub>R<sub>3</sub> + R<sub>1</sub>R<sub>3</sub>","R<sub>1</sub>")}`, ex: "Étoile de trois 2 Ω → triangle de trois 6 Ω." },
      { t: "Astuce mémoire Y ↔ Δ", b: "Dessine le Y à l'intérieur du Δ. Δ → Y : on <b>multiplie les voisins</b>. Y → Δ : on <b>divise par l'opposé</b>. Le numérateur (Y → Δ) ou le dénominateur (Δ → Y) est le même dans les trois formules." }
    ],
    questions: [
      { q: "En superposition, une source de tension qu'on éteint est remplacée par :", o: ["Un circuit ouvert", "Un court-circuit", "Une résistance de 1 Ω", "Rien, on la garde"], a: 1, e: "Éteindre une source de tension = la mettre à 0 V, c'est-à-dire un fil (court-circuit)." },
      { q: "Et une source de courant éteinte ?", o: ["Un court-circuit", "Un circuit ouvert", "Une source de tension 0 V", "On la garde"], a: 1, e: "0 A = aucun courant ne passe = circuit ouvert." },
      { q: "Pendant la superposition, que fait-on des sources dépendantes ?", o: ["On les éteint comme les autres", "On les garde", "On les remplace par un fil", "On les transforme en sources de courant"], a: 1, e: "Elles sont commandées par une tension ou un courant du circuit : on les laisse en place." },
      { q: "Une source de 12 V en série avec 4 Ω équivaut à :", o: ["48 A en parallèle avec 4 Ω", "3 A en parallèle avec 4 Ω", "3 A en série avec 4 Ω", "0,33 A en parallèle avec 4 Ω"], a: 1, e: "I<sub>s</sub> = V<sub>s</sub>/R = 12/4 = 3 A, et la résistance passe en parallèle." },
      { q: "On mesure V<sub>oc</sub> = 10 V et I<sub>sc</sub> = 2 A entre a et b. R<sub>Th</sub> vaut :", o: ["20 Ω", "0,2 Ω", "5 Ω", "12 Ω"], a: 2, e: "R<sub>Th</sub> = V<sub>oc</sub>/I<sub>sc</sub> = 10/2 = 5 Ω." },
      { q: "V<sub>Th</sub> = 12 V, R<sub>Th</sub> = 4 Ω, charge R<sub>L</sub> = 8 Ω. Le courant dans la charge vaut :", o: ["3 A", "1,5 A", "1 A", "0,5 A"], a: 2, e: "I = V<sub>Th</sub>/(R<sub>Th</sub> + R<sub>L</sub>) = 12/12 = 1 A (et V<sub>L</sub> = 8 V)." },
      { q: "Équivalent de Thévenin : 24 V et 2 Ω. L'équivalent de Norton est :", o: ["12 A ∥ 2 Ω", "48 A ∥ 2 Ω", "12 A ∥ 0,5 Ω", "24 A ∥ 2 Ω"], a: 0, e: "I<sub>N</sub> = V<sub>Th</sub>/R<sub>Th</sub> = 24/2 = 12 A et R<sub>N</sub> = R<sub>Th</sub> = 2 Ω." },
      { q: "Un triangle (Δ) a trois côtés de 9 Ω. L'étoile (Y) équivalente a des bras de :", o: ["27 Ω", "9 Ω", "3 Ω", "4,5 Ω"], a: 2, e: "R<sub>Y</sub> = (9 × 9)/(9 + 9 + 9) = 81/27 = 3 Ω." },
      { q: "Une étoile a trois bras de 2 Ω. Le triangle équivalent a des côtés de :", o: ["6 Ω", "0,67 Ω", "4 Ω", "2 Ω"], a: 0, e: "R<sub>Δ</sub> = (2·2 + 2·2 + 2·2)/2 = 12/2 = 6 Ω." },
      { q: "Trois branches en parallèle : 12 V avec 4 Ω, 6 V avec 2 Ω, et 4 Ω seul (sans source). Par Millman, V<sub>XY</sub> =", o: ["9 V", "6 V", "4,5 V", "18 V"], a: 1, e: "Numérateur : 12/4 + 6/2 + 0 = 6. Dénominateur : 1/4 + 1/2 + 1/4 = 1. V = 6/1 = 6 V." },
      { q: "Pourquoi une résistance de 4 Ω ajoutée en série sur la borne A ne change-t-elle pas V<sub>Th</sub> ?", o: ["Parce qu'aucun courant ne la traverse à vide", "Parce qu'elle est trop petite", "Parce qu'elle est en parallèle", "Elle change V<sub>Th</sub>"], a: 0, e: "Bornes ouvertes : courant nul dans la 4 Ω, donc 0 V à ses bornes. Seul R<sub>Th</sub> augmente (2 + 4 = 6 Ω)." },
      { type: "pb", q: "Superposition. Même montage que le cours : V1 = 20 V avec R1 = 10 Ω à gauche, R3 = 10 Ω au milieu (vers la masse), R2 = 5 Ω avec V2 = 10 V à droite. Trouve le courant dans R3 et la tension à ses bornes.", steps: [
          "<b>V1 seule</b> (V2 court-circuitée) : R3 ∥ R2 = (10·5)/(10+5) = 3,33 Ω. R<sub>eq</sub> = 10 + 3,33 = 13,33 Ω. I<sub>T</sub> = 20/13,33 = 1,5 A.",
          "Diviseur de courant : I<sub>R3</sub> = 1,5 × 5/(10+5) = <b>0,5 A</b>.",
          "<b>V2 seule</b> (V1 court-circuitée) : R1 ∥ R3 = 5 Ω. R<sub>eq</sub> = 5 + 5 = 10 Ω. I<sub>T</sub> = 10/10 = 1 A.",
          "Diviseur de courant : I<sub>R3</sub> = 1 × 10/(10+10) = <b>0,5 A</b>, dans le même sens (vers la masse).",
          "Somme : I<sub>R3</sub> = 0,5 + 0,5 = 1 A, donc V<sub>R3</sub> = 1 × 10 = 10 V."
        ], ans: "I<sub>R3</sub> = 1 A ; V<sub>R3</sub> = 10 V", check: "Vérification par la méthode des nœuds : (V−20)/10 + V/10 + (V−10)/5 = 0 → V = 10 V. ✔" },
      { type: "pb", q: "Thévenin puis Norton. Source 30 V, R1 = 6 Ω en série, R2 = 3 Ω en parallèle sur la sortie, puis R3 = 4 Ω en série vers la borne A. Charge R<sub>L</sub> = 4 Ω entre A et B. Trouve V<sub>Th</sub>, R<sub>Th</sub>, I<sub>L</sub> puis I<sub>N</sub>.", steps: [
          "<b>V<sub>Th</sub></b> : on enlève R<sub>L</sub>. Pas de courant dans R3, donc V<sub>AB</sub> = tension sur R2 = 30 × 3/(6+3) = <b>10 V</b>.",
          "<b>R<sub>Th</sub></b> : on court-circuite la source. R1 ∥ R2 = 18/9 = 2 Ω, puis + R3 : 2 + 4 = <b>6 Ω</b>.",
          "<b>I<sub>L</sub></b> = V<sub>Th</sub>/(R<sub>Th</sub> + R<sub>L</sub>) = 10/(6+4) = 1 A, donc V<sub>L</sub> = 4 V.",
          "<b>Norton</b> : I<sub>N</sub> = V<sub>Th</sub>/R<sub>Th</sub> = 10/6 ≈ 1,67 A, R<sub>N</sub> = 6 Ω."
        ], ans: "V<sub>Th</sub> = 10 V ; R<sub>Th</sub> = 6 Ω ; I<sub>L</sub> = 1 A ; I<sub>N</sub> ≈ 1,67 A", check: "Avec Norton : I<sub>L</sub> = 1,67 × 6/(6+4) = 1 A. Même résultat. ✔" },
      { type: "pb", q: "Pont non équilibré par Δ → Y. Source 20 V entre le haut T et le bas B. Triangle du haut : T–L = 6 Ω, T–R = 3 Ω, L–R = 9 Ω (la branche du milieu). En bas : L–B = 5 Ω, R–B = 6,5 Ω. Trouve R<sub>T</sub> et le courant fourni par la source.", steps: [
          "Somme des côtés du triangle : 6 + 3 + 9 = 18 Ω.",
          "Bras en T = 6 × 3/18 = <b>1 Ω</b>. Bras en L = 6 × 9/18 = <b>3 Ω</b>. Bras en R = 3 × 9/18 = <b>1,5 Ω</b>. (Produit des deux côtés qui touchent le nœud.)",
          "Le circuit devient série-parallèle : branche gauche 3 + 5 = 8 Ω, branche droite 1,5 + 6,5 = 8 Ω.",
          "8 ∥ 8 = 4 Ω, puis + 1 Ω en série : R<sub>T</sub> = 5 Ω.",
          "I<sub>T</sub> = 20/5 = 4 A."
        ], ans: "R<sub>T</sub> = 5 Ω ; I<sub>T</sub> = 4 A", check: "Par la méthode des nœuds sur le pont d'origine : V<sub>L</sub> = 10 V, V<sub>R</sub> = 13 V, I<sub>T</sub> = (20−10)/6 + (20−13)/3 = 4 A. ✔" },
      { type: "pb", q: "Deux sources en parallèle. Branche 1 : 12 V avec 4 Ω. Branche 2 : 6 V avec 2 Ω. Une charge de 2,67 Ω (8/3 Ω) est branchée sur les mêmes nœuds. Trouve le courant dans la charge par conversion de sources.", steps: [
          "Conversion : I<sub>1</sub> = 12/4 = 3 A ∥ 4 Ω ; I<sub>2</sub> = 6/2 = 3 A ∥ 2 Ω.",
          "Les sources de courant en parallèle s'additionnent : I<sub>T</sub> = 6 A. Les résistances : 4 ∥ 2 = 8/6 = 1,33 Ω.",
          "Retour en Thévenin : V<sub>Th</sub> = 6 × 1,33 = 8 V, R<sub>Th</sub> = 1,33 Ω.",
          "I<sub>L</sub> = 8/(1,33 + 2,67) = 8/4 = 2 A."
        ], ans: "I<sub>L</sub> = 2 A (V<sub>L</sub> ≈ 5,33 V)", check: "Millman à vide : (12/4 + 6/2)/(1/4 + 1/2) = 6/0,75 = 8 V = V<sub>Th</sub>. ✔" }
    ]
  },

  /* ---------------- CHAPITRE 4 ---------------- */
  {
    id: "ch4",
    title: "Ch. 4 · Condensateurs et bobines",
    cards: [
      { t: "Le condensateur (capacitor)", b: "Deux plaques conductrices séparées par un isolant, le <b>diélectrique</b>. Quand un courant arrive, +q s'accumule sur une plaque et −q sur l'autre.", f: `C = ${fr("εA","d")} &nbsp;&nbsp; q = C·v`, ex: "A : surface des plaques, d : distance entre elles, ε : permittivité (ε<sub>0</sub> = 8,85 pF/m dans le vide). Unité : le farad (F)." },
      { t: "Courant dans un condensateur", b: "Le courant est la variation de la charge. Comme q = Cv :", f: "i = C · dv/dt", ex: "Si la tension ne change pas (DC établi), dv/dt = 0, donc i = 0 : le condensateur se comporte comme un circuit ouvert." },
      { t: "DC bloqué, AC passe", b: "Le courant continu ne traverse pas l'isolant. Un courant alternatif, lui, « passe » : la charge des plaques change sans arrêt.", ex: "La fenêtre fermée : l'air (le courant) ne passe pas, mais une pression qui alterne fait vibrer la vitre et bouge l'air des deux côtés." },
      { t: "Condensateurs en parallèle", b: "Les capacités <b>s'additionnent</b> (comme des résistances en série).", f: "C = C<sub>1</sub> + C<sub>2</sub>", ex: "4 µF ∥ 6 µF = 10 µF." },
      { t: "Condensateurs en série", b: "Formule « produit sur somme », comme des résistances en parallèle.", f: `${fr("1","C")} = ${fr("1","C<sub>1</sub>")} + ${fr("1","C<sub>2</sub>")}`, ex: "4 µF en série avec 6 µF = 24/10 = 2,4 µF." },
      { t: "La constante de temps τ = RC", b: "Plus R est grand, plus le courant de charge est faible. Plus C est grand, plus il faut de charge. Le temps de charge dépend donc du produit RC.", f: "τ = R · C", ex: "10 kΩ et 100 µF → τ = 10<sup>4</sup> × 10<sup>−4</sup> = 1 s." },
      { t: "63 %, 95 %… à retenir", b: "<b>Montée</b> exponentielle : 63 % de la valeur finale à 1τ, 95 % à 3τ.<br><b>Descente</b> exponentielle : il reste 37 % à 1τ, 5 % à 3τ.", ex: "Car e<sup>−1</sup> ≈ 0,37 et e<sup>−3</sup> ≈ 0,05." },
      { t: "Charge d'un condensateur (RC)", b: "Condensateur vide, interrupteur fermé à t = 0 sur une source V. KVL : RC·dv/dt + v = V.", f: "v(t) = V(1 − e<sup>−t/τ</sup>) &nbsp;&nbsp; i(t) = (V/R)·e<sup>−t/τ</sup>", ex: "À t = 0 : v = 0, tout V est sur R, i = V/R maximal." },
      { t: "Décharge d'un condensateur", b: "Condensateur chargé à V, on le branche sur R. KVL : RC·dv/dt + v = 0.", f: "v(t) = V · e<sup>−t/τ</sup>" },
      { t: "Blocage du DC (AC coupling)", b: "Un condensateur en série enlève la partie continue d'un signal. Entrée : 3 V DC + sinusoïde → sortie : la sinusoïde seule, centrée sur 0 V.", ex: "Le hublot d'un avion : la pression constante dehors ne change pas la cabine, mais les vibrations passent." },
      { t: "Filtre passe-haut", b: "C en série puis R : les hautes fréquences passent, les basses sont atténuées. Avec C = 0,1 µF et R = 10 kΩ : 5 Hz est réduit de 30 dB (÷ 32), 100 Hz de 5,48 dB seulement (÷ 1,9)." },
      { t: "Le décibel (dB)", b: "Gain en tension A = V<sub>out</sub>/V<sub>in</sub>. Moins que 1 = atténuation.", f: "A<sub>dB</sub> = 20 log(V<sub>out</sub>/V<sub>in</sub>) &nbsp;&nbsp; G<sub>dB</sub> = 10 log(P<sub>out</sub>/P<sub>in</sub>)", ex: "Attention : le slide écrit P<sub>in</sub>/P<sub>out</sub> pour la puissance ; la bonne formule est P<sub>out</sub>/P<sub>in</sub>. Pour la tension on met 20 car P ∝ V²." },
      { t: "Types de condensateurs", b: "<b>Polystyrène</b> : 10 pF à 1 nF, très hautes fréquences.<br><b>Céramique</b> : 1 nF à 1 µF, large gamme de fréquences.<br><b>Électrolytique</b> : 1 µF à 10 mF, grandes valeurs, basses fréquences, <b>polarisé</b> (+ vers le potentiel le plus haut)." },
      { t: "La bobine (inductor)", b: "Un fil enroulé, souvent autour d'un noyau en fer ou ferrite. Loi de Faraday :", f: `v = L · di/dt &nbsp;&nbsp; L = ${fr("μN²A","l")}`, ex: "N : nombre de spires, A : section, l : longueur, μ : perméabilité (μ<sub>0</sub> = 4π·10<sup>−7</sup> H/m). Unité : le henry (H)." },
      { t: "Bobines en série et en parallèle", b: "Elles se combinent <b>comme des résistances</b>.", f: `Série : L = L<sub>1</sub> + L<sub>2</sub> &nbsp; Parallèle : ${fr("1","L")} = ${fr("1","L<sub>1</sub>")} + ${fr("1","L<sub>2</sub>")}`, ex: "2 H et 3 H : série 5 H, parallèle 6/5 = 1,2 H." },
      { t: "Circuit RL : τ = L/R", b: "À la fermeture, le courant est nul (il ne peut pas sauter) et toute la tension V est sur la bobine. Puis le courant monte, la tension de la bobine descend.", f: "i(t) = (V/R)(1 − e<sup>−t/τ</sup>) &nbsp;&nbsp; τ = L/R" },
      { t: "La règle d'or du chapitre", b: "La <b>tension</b> d'un condensateur ne change jamais instantanément.<br>Le <b>courant</b> d'une bobine ne change jamais instantanément.", ex: "C'est cette règle qui donne les conditions initiales v(0) et i(0) dans tous les exercices." }
    ],
    questions: [
      { q: "4 µF et 6 µF en série donnent :", o: ["10 µF", "2,4 µF", "24 µF", "5 µF"], a: 1, e: "Produit sur somme : (4 × 6)/(4 + 6) = 2,4 µF. En parallèle ce serait 10 µF." },
      { q: "R = 10 kΩ, C = 100 µF. La constante de temps vaut :", o: ["1 ms", "0,1 s", "1 s", "10 s"], a: 2, e: "τ = RC = 10 000 × 0,0001 = 1 s." },
      { q: "Après 3τ, un condensateur qui se charge a atteint environ :", o: ["63 %", "86 %", "95 %", "100 %"], a: 2, e: "1 − e<sup>−3</sup> ≈ 0,95." },
      { q: "Source 10 V, τ = 1 s, condensateur vide au départ. v(2 s) vaut :", o: ["6,3 V", "8,65 V", "9,5 V", "1,35 V"], a: 1, e: "v = 10(1 − e<sup>−2</sup>) = 10 × 0,865 = 8,65 V." },
      { q: "En régime continu établi, un condensateur se comporte comme :", o: ["Un court-circuit", "Un circuit ouvert", "Une résistance R", "Une source de courant"], a: 1, e: "dv/dt = 0 donc i = C·dv/dt = 0 : aucun courant, comme un circuit ouvert." },
      { q: "V<sub>out</sub>/V<sub>in</sub> = 0,1. Le gain en dB vaut :", o: ["−10 dB", "−20 dB", "+20 dB", "−1 dB"], a: 1, e: "20 log(0,1) = 20 × (−1) = −20 dB." },
      { q: "Une puissance multipliée par 100 correspond à :", o: ["+20 dB", "+40 dB", "+100 dB", "+10 dB"], a: 0, e: "10 log(100) = 10 × 2 = 20 dB (pour la puissance on prend 10 log)." },
      { q: "Quel condensateur est polarisé ?", o: ["Céramique", "Polystyrène", "Électrolytique", "Aucun"], a: 2, e: "L'électrolytique a une borne + et une borne − ; mal branché, il peut être détruit." },
      { q: "L = 0,5 H et R = 10 Ω. La constante de temps du circuit RL est :", o: ["5 s", "50 ms", "20 s", "0,5 s"], a: 1, e: "τ = L/R = 0,5/10 = 0,05 s = 50 ms." },
      { q: "Juste après la fermeture de l'interrupteur dans un circuit RL (bobine sans énergie), la tension sur la bobine vaut :", o: ["0", "V/2", "V (toute la source)", "Elle est infinie"], a: 2, e: "Le courant ne peut pas sauter : i(0) = 0, donc 0 V sur R et toute la tension V sur la bobine." },
      { q: "Plaques de 0,01 m² séparées de 0,1 mm, dans le vide. C vaut environ :", o: ["8,85 pF", "885 pF", "88,5 nF", "8,85 µF"], a: 1, e: "C = εA/d = 8,85·10<sup>−12</sup> × 0,01 / 10<sup>−4</sup> = 8,85·10<sup>−10</sup> F = 885 pF." },
      { type: "pb", q: "Charge puis décharge. Un condensateur de 500 µF, vide, se charge à travers 2 kΩ sur une source de 12 V pendant 2 s. On le débranche puis on le décharge dans une résistance de 4 kΩ. Trouve sa tension à la fin de la charge, le courant au début de la décharge, et sa tension 2 s après le début de la décharge.", steps: [
          "Charge : τ = 2000 × 500·10<sup>−6</sup> = 1 s.",
          "v(2 s) = 12(1 − e<sup>−2</sup>) = 12 × 0,8647 = <b>10,38 V</b>.",
          "Décharge : la tension ne saute pas, elle part de 10,38 V. Courant initial i = 10,38/4000 = <b>2,6 mA</b>.",
          "Nouvelle constante : τ' = 4000 × 500·10<sup>−6</sup> = 2 s.",
          "v(2 s) = 10,38 × e<sup>−2/2</sup> = 10,38 × 0,368 = <b>3,82 V</b>."
        ], ans: "10,38 V ; 2,6 mA ; 3,82 V" },
      { type: "pb", q: "Temps pour atteindre une tension. Source 12 V, τ = 0,5 s, condensateur vide. Au bout de combien de temps v = 9 V ?", steps: [
          "On écrit 9 = 12(1 − e<sup>−t/0,5</sup>).",
          "Donc e<sup>−t/0,5</sup> = 1 − 9/12 = 0,25.",
          "On prend le logarithme : −t/0,5 = ln(0,25) = −1,386.",
          "t = 0,5 × 1,386 = 0,693 s."
        ], ans: "t ≈ 0,69 s (soit τ·ln 4)" },
      { type: "pb", q: "Circuit RL. V = 24 V, R = 8 Ω, L = 0,4 H, bobine sans énergie à t = 0. Trouve τ, le courant final, i(0,1 s) et v<sub>L</sub>(0,1 s).", steps: [
          "τ = L/R = 0,4/8 = 0,05 s.",
          "Courant final : la bobine devient un fil, I = V/R = 24/8 = 3 A.",
          "i(0,1) = 3(1 − e<sup>−0,1/0,05</sup>) = 3(1 − e<sup>−2</sup>) = 3 × 0,8647 = <b>2,59 A</b>.",
          "v<sub>L</sub> = V − R·i = 24 − 8 × 2,59 = <b>3,25 V</b> (ou directement 24·e<sup>−2</sup>)."
        ], ans: "τ = 50 ms ; I = 3 A ; i = 2,59 A ; v<sub>L</sub> = 3,25 V" },
      { type: "pb", q: "Association. C1 = 6 µF en série avec un ensemble (C2 = 2 µF ∥ C3 = 4 µF). On applique 12 V. Trouve la capacité équivalente, la charge totale, la tension et la charge de chaque condensateur.", steps: [
          "C2 ∥ C3 = 2 + 4 = 6 µF.",
          "En série avec C1 = 6 µF : C<sub>eq</sub> = 36/12 = <b>3 µF</b>.",
          "Q = C<sub>eq</sub>·V = 3 µF × 12 V = <b>36 µC</b> (même charge sur C1 et sur le bloc parallèle).",
          "V<sub>1</sub> = 36/6 = 6 V ; le bloc parallèle a aussi 6 V.",
          "Q<sub>2</sub> = 2 × 6 = 12 µC ; Q<sub>3</sub> = 4 × 6 = 24 µC (12 + 24 = 36 ✔)."
        ], ans: "C<sub>eq</sub> = 3 µF ; Q = 36 µC ; 6 V partout ; Q<sub>2</sub> = 12 µC, Q<sub>3</sub> = 24 µC" }
    ]
  },

  /* ---------------- CHAPITRE 5 ---------------- */
  {
    id: "ch5",
    title: "Ch. 5 · Circuits du 1er et du 2e ordre",
    cards: [
      { t: "La fonction échelon u(t)", b: "u(t) = 0 pour t &lt; 0 et 1 pour t &gt; 0. Elle représente un changement brusque : une source qu'on allume.", ex: "u(t − 3) vaut 0 avant t = 3 s et 1 après : la source s'allume à 3 s." },
      { t: "Réponse indicielle (step response)", b: "C'est la réaction du circuit quand on applique un échelon de tension ou de courant." },
      { t: "La formule magique (1er ordre)", b: "Pour tout circuit RC ou RL du 1er ordre :", f: "x(t) = x(∞) + [x(0) − x(∞)] · e<sup>−t/τ</sup>", ex: "x = tension du condensateur ou courant de la bobine." },
      { t: "Méthode en 3 étapes", b: "1. <b>x(0)</b> : valeur juste avant la commutation (v<sub>C</sub> ou i<sub>L</sub> ne sautent pas).<br>2. <b>x(∞)</b> : régime continu final (C = ouvert, L = fil).<br>3. <b>τ</b> : RC ou L/R, avec R vue par C ou L." },
      { t: "Réponse complète", b: "Réponse complète = réponse <b>naturelle</b> (énergie stockée) + réponse <b>forcée</b> (source).", f: "v(t) = V<sub>0</sub>e<sup>−t/τ</sup> + V<sub>s</sub>(1 − e<sup>−t/τ</sup>)" },
      { t: "Exemple 3 du cours", b: "v(t) = 30 − 15e<sup>−0,5t</sup> V. Donc v(0) = 15 V, v(∞) = 30 V, τ = 2 s.", ex: "v(1) = 30 − 15 × 0,607 = 20,9 V ; v(4) = 30 − 15 × 0,135 = 27,97 V." },
      { t: "Circuit du 2e ordre", b: "Décrit par une équation différentielle du 2e ordre. Il contient des résistances et <b>deux éléments qui stockent l'énergie</b> (L et C, ou deux L, ou deux C)." },
      { t: "RLC série sans source", b: "KVL donne :", f: "d²i/dt² + (R/L)·di/dt + i/(LC) = 0", ex: "α = R/(2L) (amortissement) et ω<sub>0</sub> = 1/√(LC) (pulsation propre)." },
      { t: "RLC parallèle sans source", b: "KCL donne :", f: "d²v/dt² + (1/RC)·dv/dt + v/(LC) = 0", ex: "Ici α = 1/(2RC), et ω<sub>0</sub> = 1/√(LC) comme en série." },
      { t: "Les racines s<sub>1</sub> et s<sub>2</sub>", b: "Équation caractéristique : s² + 2αs + ω<sub>0</sub>² = 0.", f: "s<sub>1,2</sub> = −α ± √(α² − ω<sub>0</sub>²)" },
      { t: "Cas 1 : suramorti (overdamped)", b: "α &gt; ω<sub>0</sub> : deux racines réelles négatives. Le signal revient à zéro lentement, sans osciller.", f: "x(t) = A<sub>1</sub>e<sup>s<sub>1</sub>t</sup> + A<sub>2</sub>e<sup>s<sub>2</sub>t</sup>" },
      { t: "Cas 2 : critique (critically damped)", b: "α = ω<sub>0</sub> : racine double s = −α. Le retour le plus rapide sans oscillation.", f: "x(t) = (A<sub>2</sub> + A<sub>1</sub>t)·e<sup>−αt</sup>" },
      { t: "Cas 3 : sous-amorti (underdamped)", b: "α &lt; ω<sub>0</sub> : racines complexes. Le signal oscille en s'éteignant.", f: "x(t) = e<sup>−αt</sup>(B<sub>1</sub>cos ω<sub>d</sub>t + B<sub>2</sub>sin ω<sub>d</sub>t), &nbsp; ω<sub>d</sub> = √(ω<sub>0</sub>² − α²)", ex: "Une balançoire qu'on lâche : elle oscille de moins en moins." },
      { t: "Les deux conditions initiales", b: "Pour trouver les deux constantes il faut <b>deux</b> conditions : la valeur initiale et la dérivée initiale.", f: "di(0)/dt = −(R·I<sub>0</sub> + V<sub>0</sub>)/L &nbsp;&nbsp; dv(0)/dt = i<sub>C</sub>(0)/C", ex: "La 1re vient de KVL à t = 0 dans le RLC série." },
      { t: "Réponse indicielle d'un RLC", b: "Solution = régime <b>transitoire</b> (même forme que sans source) + régime <b>permanent</b> (valeur finale).", f: "v(t) = v<sub>ss</sub> + v<sub>t</sub>(t), &nbsp; v<sub>ss</sub> = v(∞)", ex: "En série, v<sub>ss</sub> = V<sub>s</sub> ; en parallèle, i<sub>ss</sub> = I<sub>s</sub>." }
    ],
    questions: [
      { q: "u(t − 3) vaut 1 :", o: ["Pour t &lt; 3", "Pour t &gt; 3", "Pour t &gt; −3", "Toujours"], a: 1, e: "L'échelon décalé « s'allume » quand t − 3 &gt; 0, donc t &gt; 3." },
      { q: "v(0) = 5 V, v(∞) = 15 V, τ = 2 s. v(2 s) vaut :", o: ["11,32 V", "9,48 V", "15 V", "8,68 V"], a: 0, e: "v = 15 + (5 − 15)e<sup>−1</sup> = 15 − 10 × 0,368 = 11,32 V." },
      { q: "i(t) = 4 − 2e<sup>−10t</sup> A. Quelles sont i(0), i(∞) et τ ?", o: ["4 A, 2 A, 10 s", "2 A, 4 A, 0,1 s", "2 A, 4 A, 10 s", "6 A, 4 A, 0,1 s"], a: 1, e: "i(0) = 4 − 2 = 2 A ; i(∞) = 4 A ; e<sup>−10t</sup> = e<sup>−t/τ</sup> donc τ = 1/10 = 0,1 s." },
      { q: "RLC série : R = 10 Ω, L = 5 H, C = 2 mF (exemple 5). La réponse est :", o: ["Suramortie", "Critique", "Sous-amortie", "Impossible à dire"], a: 2, e: "α = R/2L = 1 ; ω<sub>0</sub> = 1/√(5 × 0,002) = 10. α &lt; ω<sub>0</sub> → sous-amortie." },
      { q: "RLC série, L = 1 H, C = 0,25 F. Quelle R donne le cas critique ?", o: ["2 Ω", "4 Ω", "1 Ω", "8 Ω"], a: 1, e: "ω<sub>0</sub> = 1/√0,25 = 2. Critique si α = R/2L = 2, donc R = 4 Ω." },
      { q: "Même circuit (L = 1 H, C = 0,25 F) avec R = 5 Ω. Les racines sont :", o: ["−1 et −4", "−2,5 ± j1,5", "−2 (double)", "−1,5 et −2,5"], a: 0, e: "α = 2,5 ; √(2,5² − 2²) = 1,5 ; s = −2,5 ± 1,5 = −1 et −4. Suramorti." },
      { q: "Dans un RLC parallèle, α vaut :", o: ["R/(2L)", "1/(2RC)", "1/√(LC)", "RC/2"], a: 1, e: "En parallèle α = 1/(2RC). R/(2L) est pour le série." },
      { q: "v(t) = 66,67(e<sup>−10t</sup> − e<sup>−2,5t</sup>) V. Le circuit est :", o: ["Sous-amorti", "Critique", "Suramorti", "Du 1er ordre"], a: 2, e: "Deux exponentielles réelles différentes (s = −10 et −2,5) : cas suramorti." },
      { q: "Pour trouver x(∞) dans un circuit en continu, on remplace :", o: ["C par un fil et L par un ouvert", "C par un ouvert et L par un fil", "Les deux par des fils", "Les deux par des ouverts"], a: 1, e: "En régime continu : i<sub>C</sub> = 0 (ouvert) et v<sub>L</sub> = 0 (fil)." },
      { type: "pb", q: "RLC série sans source, suramorti. R = 6 Ω, L = 1 H, C = 0,2 F. À t = 0 : i(0) = 0 et le condensateur est chargé à V<sub>0</sub> = 10 V. Trouve i(t).", steps: [
          "α = R/2L = 3 ; ω<sub>0</sub> = 1/√(0,2) = 2,236. α &gt; ω<sub>0</sub> : suramorti.",
          "s<sub>1,2</sub> = −3 ± √(9 − 5) = −3 ± 2, donc s<sub>1</sub> = −1 et s<sub>2</sub> = −5.",
          "i(t) = A<sub>1</sub>e<sup>−t</sup> + A<sub>2</sub>e<sup>−5t</sup>. Avec i(0) = 0 : A<sub>1</sub> + A<sub>2</sub> = 0.",
          "di(0)/dt = −(R·0 + 10)/1 = −10, donc −A<sub>1</sub> − 5A<sub>2</sub> = −10.",
          "Comme A<sub>1</sub> = −A<sub>2</sub> : A<sub>2</sub> − 5A<sub>2</sub> = −10 → A<sub>2</sub> = 2,5 et A<sub>1</sub> = −2,5."
        ], ans: "i(t) = −2,5e<sup>−t</sup> + 2,5e<sup>−5t</sup> A" },
      { type: "pb", q: "RLC série sans source, sous-amorti. R = 2 Ω, L = 1 H, C = 0,2 F, i(0) = 0, V<sub>0</sub> = 10 V. Trouve i(t).", steps: [
          "α = 2/2 = 1 ; ω<sub>0</sub> = √5 ≈ 2,236. α &lt; ω<sub>0</sub> : sous-amorti.",
          "ω<sub>d</sub> = √(5 − 1) = 2 rad/s.",
          "i(t) = e<sup>−t</sup>(B<sub>1</sub>cos 2t + B<sub>2</sub>sin 2t). i(0) = 0 → B<sub>1</sub> = 0.",
          "di(0)/dt = −(0 + 10)/1 = −10. Or di/dt(0) = −αB<sub>1</sub> + ω<sub>d</sub>B<sub>2</sub> = 2B<sub>2</sub>.",
          "Donc 2B<sub>2</sub> = −10 → B<sub>2</sub> = −5."
        ], ans: "i(t) = −5e<sup>−t</sup> sin 2t A" },
      { type: "pb", q: "RC du 1er ordre. Le condensateur (250 µF) est à 4 V. À t = 0 on le branche sur une source de 12 V à travers 2 kΩ. Trouve v(t) et l'instant où v = 10 V.", steps: [
          "v(0) = 4 V (ne saute pas) ; v(∞) = 12 V ; τ = 2000 × 250·10<sup>−6</sup> = 0,5 s.",
          "v(t) = 12 + (4 − 12)e<sup>−t/0,5</sup> = 12 − 8e<sup>−2t</sup> V.",
          "v = 10 → 8e<sup>−2t</sup> = 2 → e<sup>−2t</sup> = 0,25.",
          "−2t = ln 0,25 = −1,386 → t = 0,693 s."
        ], ans: "v(t) = 12 − 8e<sup>−2t</sup> V ; t ≈ 0,69 s" },
      { type: "pb", q: "Réponse indicielle RLC série, cas critique. V<sub>s</sub> = 10 V appliqué à t = 0, R = 4 Ω, L = 1 H, C = 0,25 F, circuit au repos (v(0) = 0, i(0) = 0). Trouve v<sub>C</sub>(t).", steps: [
          "α = 4/2 = 2 ; ω<sub>0</sub> = 1/√0,25 = 2. α = ω<sub>0</sub> : critique.",
          "v(t) = v<sub>ss</sub> + (A<sub>1</sub> + A<sub>2</sub>t)e<sup>−2t</sup>, avec v<sub>ss</sub> = V<sub>s</sub> = 10 V.",
          "v(0) = 0 → 10 + A<sub>1</sub> = 0 → A<sub>1</sub> = −10.",
          "dv(0)/dt = i(0)/C = 0. Or dv/dt(0) = −2A<sub>1</sub> + A<sub>2</sub> = 20 + A<sub>2</sub> = 0 → A<sub>2</sub> = −20."
        ], ans: "v(t) = 10 − (10 + 20t)e<sup>−2t</sup> V", check: "On vérifie que v'' + 4v' + 4v = 40 = V<sub>s</sub>/(LC). ✔" },
      { type: "pb", q: "Examen, exercice 1. RLC parallèle alimenté par une source de courant de 24 mA (échelon à t = 0) : R = 625 Ω, L = 25 mH, C = 25 nF, avec v<sub>C</sub>(0) = 0 et i<sub>L</sub>(0) = 0. Trouve i<sub>L</sub>(t).", steps: [
          "α = 1/(2RC) = 1/(2 × 625 × 25×10⁻⁹) = <b>32 000 s⁻¹</b>.",
          "ω<sub>0</sub> = 1/√(LC) = 1/√(625×10⁻¹²) = <b>40 000 rad/s</b>. α &lt; ω<sub>0</sub> : sous-amorti.",
          "ω<sub>d</sub> = √(ω<sub>0</sub>² − α²) = √(1,6×10⁹ − 1,024×10⁹) = <b>24 000 rad/s</b>.",
          "Régime final : en continu la bobine est un court-circuit, tout le courant passe par elle : i<sub>L</sub>(∞) = 24 mA.",
          "Forme : i<sub>L</sub>(t) = 24 + e<sup>−32 000t</sup>(A<sub>1</sub> cos 24 000t + A<sub>2</sub> sin 24 000t) mA.",
          "i<sub>L</sub>(0) = 0 → A<sub>1</sub> = −24 mA. di<sub>L</sub>/dt(0) = v<sub>C</sub>(0)/L = 0 → −αA<sub>1</sub> + ω<sub>d</sub>A<sub>2</sub> = 0 → A<sub>2</sub> = αA<sub>1</sub>/ω<sub>d</sub> = <b>−32 mA</b>."
        ], ans: "i<sub>L</sub>(t) = 24 − e<sup>−32 000t</sup>(24 cos 24 000t + 32 sin 24 000t) mA", check: "À t = 0 : 24 − 24 = 0 ✔ ; quand t → ∞ : 24 mA ✔." }
    ]
  },

  /* ---------------- CHAPITRE 6 ---------------- */
  {
    id: "ch6",
    title: "Ch. 6 · Sinusoïdes et phaseurs",
    cards: [
      { t: "La sinusoïde", b: "Signal en forme de sinus ou cosinus.", f: "v(t) = V<sub>m</sub> sin(ωt + φ)", ex: "V<sub>m</sub> : amplitude ; ω : pulsation (rad/s) ; φ : phase." },
      { t: "Période, fréquence, pulsation", b: "Une fonction périodique se répète : v(t) = v(t + nT).", f: `T = ${fr("2π","ω")} &nbsp; f = ${fr("1","T")} &nbsp; ω = 2πf`, ex: "5 sin(4πt − 60°) : V<sub>m</sub> = 5, φ = −60°, ω = 4π rad/s, T = 0,5 s, f = 2 Hz." },
      { t: "En phase ou déphasé", b: "On ne compare que deux sinusoïdes de <b>même fréquence</b>. Différence de phase nulle = en phase ; sinon elles sont déphasées, l'une est en avance (leads), l'autre en retard (lags)." },
      { t: "Conversions utiles", b: "On ramène tout en cosinus avant de comparer.", f: "sin(ωt) = cos(ωt − 90°) &nbsp; −sin A = cos(A + 90°) &nbsp; −cos A = cos(A ± 180°)" },
      { t: "Le phaseur", b: "Un <b>nombre complexe</b> qui garde l'amplitude et la phase d'une sinusoïde. On oublie ωt, qui est la même partout.", f: "v(t) = V<sub>m</sub> cos(ωt + φ) &nbsp;⇔&nbsp; V = V<sub>m</sub>∠φ", ex: "i = 6 cos(50t − 40°) → I = 6∠−40° A." },
      { t: "Trois écritures d'un complexe", b: "Rectangulaire : z = x + jy.<br>Polaire : z = r∠φ.<br>Exponentielle : z = r·e<sup>jφ</sup>.", f: "r = √(x² + y²) &nbsp;&nbsp; φ = tan<sup>−1</sup>(y/x)", ex: "3 + j4 = 5∠53,13°." },
      { t: "Calcul avec les complexes", b: "<b>Addition / soustraction</b> : en rectangulaire.<br><b>Multiplication</b> : on multiplie les modules, on additionne les angles.<br><b>Division</b> : on divise les modules, on soustrait les angles.", ex: "(10∠30°)(2∠20°) = 20∠50° ; (10∠30°)/(2∠20°) = 5∠10°." },
      { t: "Euler", b: "Le lien entre l'exponentielle et le cercle trigonométrique.", f: "e<sup>±jφ</sup> = cos φ ± j sin φ" },
      { t: "Dériver et intégrer en phaseur", b: "Le gros avantage : les équations différentielles deviennent des équations algébriques.", f: "dv/dt → jωV &nbsp;&nbsp; ∫v dt → V/(jω)" },
      { t: "R, L, C en phaseurs", b: "Résistance : V = RI (en phase).<br>Bobine : V = jωL·I (tension en avance de 90°).<br>Condensateur : V = I/(jωC) (tension en retard de 90°)." },
      { t: "Impédance Z", b: "Rapport du phaseur tension sur le phaseur courant, en ohms.", f: "Z = V/I = R + jX", ex: "X &gt; 0 : comportement inductif. X &lt; 0 : capacitif. Z<sub>L</sub> = jωL ; Z<sub>C</sub> = 1/(jωC) = −j/(ωC)." },
      { t: "Admittance Y", b: "L'inverse de l'impédance, en siemens (S).", f: "Y = 1/Z = I/V", ex: "Y<sub>R</sub> = 1/R ; Y<sub>L</sub> = 1/(jωL) ; Y<sub>C</sub> = jωC." },
      { t: "Cas extrêmes de fréquence", b: "ω = 0 (DC) : Z<sub>L</sub> = 0 (fil), Z<sub>C</sub> → ∞ (ouvert).<br>ω → ∞ : Z<sub>L</sub> → ∞ (ouvert), Z<sub>C</sub> = 0 (fil)." },
      { t: "Analyse en régime sinusoïdal", b: "1. Passer le circuit en phaseurs (Z<sub>R</sub>, Z<sub>L</sub>, Z<sub>C</sub>).<br>2. Résoudre avec les outils habituels : nœuds, mailles, superposition, Thévenin, diviseurs…<br>3. Revenir dans le domaine temporel." },
      { t: "Superposition à plusieurs fréquences", b: "Si les sources n'ont pas la même ω, on résout <b>un circuit phaseur par fréquence</b> (les impédances changent !), puis on additionne les réponses <b>dans le domaine temporel</b>, jamais les phaseurs." }
    ],
    questions: [
      { q: "5 sin(4πt − 60°) a une période de :", o: ["4π s", "0,5 s", "2 s", "0,25 s"], a: 1, e: "ω = 4π, donc T = 2π/ω = 2π/4π = 0,5 s (et f = 2 Hz)." },
      { q: "Le phaseur de v = −4 sin(30t + 50°) V est :", o: ["4∠50° V", "−4∠50° V", "4∠140° V", "4∠−40° V"], a: 2, e: "−sin A = cos(A + 90°) : v = 4 cos(30t + 140°), donc V = 4∠140°." },
      { q: "3 + j4 s'écrit en polaire :", o: ["7∠45°", "5∠53,13°", "5∠36,87°", "25∠53,13°"], a: 1, e: "r = √(9 + 16) = 5 ; φ = tan<sup>−1</sup>(4/3) = 53,13°." },
      { q: "(10∠30°) ÷ (2∠20°) =", o: ["5∠10°", "20∠50°", "5∠50°", "8∠10°"], a: 0, e: "Division : 10/2 = 5 et 30° − 20° = 10°." },
      { q: "L = 0,2 H à ω = 100 rad/s. Z<sub>L</sub> vaut :", o: ["20 Ω", "j20 Ω", "−j20 Ω", "j0,05 Ω"], a: 1, e: "Z<sub>L</sub> = jωL = j × 100 × 0,2 = j20 Ω." },
      { q: "C = 1 mF à ω = 100 rad/s. Z<sub>C</sub> vaut :", o: ["j10 Ω", "−j10 Ω", "−j0,1 Ω", "10 Ω"], a: 1, e: "Z<sub>C</sub> = −j/(ωC) = −j/(100 × 0,001) = −j10 Ω." },
      { q: "En DC (ω = 0), une bobine se comporte comme :", o: ["Un circuit ouvert", "Un court-circuit", "Une résistance infinie", "Un condensateur"], a: 1, e: "Z<sub>L</sub> = jωL = 0 quand ω = 0 : c'est un fil." },
      { q: "Une impédance Z = 8 − j6 Ω est plutôt :", o: ["Inductive", "Capacitive", "Purement résistive", "Nulle"], a: 1, e: "X = −6 &lt; 0 : partie réactive négative, donc capacitive." },
      { q: "i<sub>1</sub> = −4 sin(377t + 25°) et i<sub>2</sub> = 5 cos(377t − 40°). Lequel est en avance, et de combien ?", o: ["i<sub>2</sub> de 65°", "i<sub>1</sub> de 155°", "i<sub>1</sub> de 25°", "i<sub>2</sub> de 155°"], a: 1, e: "i<sub>2</sub> = 5 sin(377t + 50°) et i<sub>1</sub> = 4 sin(377t + 205°). Écart : 205° − 50° = 155°, i<sub>1</sub> est en avance (exemple 2 du cours)." },
      { q: "Deux sources de pulsations 5 rad/s et 10 rad/s alimentent un circuit. Que fait-on ?", o: ["On additionne les phaseurs", "Un circuit phaseur par fréquence, puis somme en temporel", "On prend la moyenne des pulsations", "C'est impossible"], a: 1, e: "Les impédances dépendent de ω : on résout séparément et on additionne v<sub>1</sub>(t) + v<sub>2</sub>(t)." },
      { type: "pb", q: "RL série. v<sub>s</sub> = 10 cos(10t) V, R = 4 Ω, L = 0,3 H. Trouve i(t), v<sub>R</sub>(t) et v<sub>L</sub>(t).", steps: [
          "Phaseurs : V<sub>s</sub> = 10∠0° ; Z<sub>L</sub> = jωL = j × 10 × 0,3 = j3 Ω.",
          "Z = 4 + j3 = 5∠36,87°.",
          "I = V<sub>s</sub>/Z = 10∠0° / 5∠36,87° = 2∠−36,87° A.",
          "V<sub>R</sub> = 4 × I = 8∠−36,87° V ; V<sub>L</sub> = j3 × I = 3∠90° × 2∠−36,87° = 6∠53,13° V.",
          "Retour en temporel."
        ], ans: "i = 2cos(10t − 36,87°) A ; v<sub>R</sub> = 8cos(10t − 36,87°) V ; v<sub>L</sub> = 6cos(10t + 53,13°) V", check: "Les phaseurs V<sub>R</sub> et V<sub>L</sub> sont à 90° : √(8² + 6²) = 10 V = V<sub>s</sub>. ✔" },
      { type: "pb", q: "RC série. v<sub>s</sub> = 20 cos(10t) V, R = 10 Ω, C = 10 mF. Trouve i(t) et la tension du condensateur v<sub>C</sub>(t).", steps: [
          "Z<sub>C</sub> = −j/(ωC) = −j/(10 × 0,01) = −j10 Ω.",
          "Z = 10 − j10 = 14,14∠−45° Ω.",
          "I = 20∠0° / 14,14∠−45° = 1,414∠45° A (le courant est en avance : circuit capacitif).",
          "V<sub>C</sub> = Z<sub>C</sub>·I = 10∠−90° × 1,414∠45° = 14,14∠−45° V."
        ], ans: "i = 1,414cos(10t + 45°) A ; v<sub>C</sub> = 14,14cos(10t − 45°) V" },
      { type: "pb", q: "Impédance d'entrée à ω = 10 rad/s : une résistance de 10 Ω en série avec un bloc parallèle (bobine 0,5 H ∥ condensateur 10 mF). Trouve Z<sub>in</sub>.", steps: [
          "Z<sub>L</sub> = j × 10 × 0,5 = j5 Ω ; Z<sub>C</sub> = −j/(10 × 0,01) = −j10 Ω.",
          "Parallèle : (j5)(−j10)/(j5 − j10) = 50/(−j5).",
          "50/(−j5) = −10/j = j10 Ω (car 1/j = −j).",
          "Z<sub>in</sub> = 10 + j10 Ω = 14,14∠45° Ω."
        ], ans: "Z<sub>in</sub> = 10 + j10 Ω (inductive)" },
      { type: "pb", q: "Équation intégro-différentielle (exemple 4 du cours) : 4i + 8∫i dt − 3 di/dt = 50 cos(2t + 75°). Trouve i(t) avec les phaseurs.", steps: [
          "ω = 2. On remplace : di/dt → jωI = j2I et ∫i dt → I/(jω) = I/(j2), donc 8∫i dt → 8I/(j2) = −j4I.",
          "L'équation devient : 4I − j4I − 3(j2)I = 50∠75°, soit I(4 − j10) = 50∠75°.",
          "4 − j10 = 10,77∠−68,2°.",
          "I = 50∠75° / 10,77∠−68,2° = 4,642∠143,2° A."
        ], ans: "i(t) = 4,642 cos(2t + 143,2°) A" }
    ]
  }
  ]
});
