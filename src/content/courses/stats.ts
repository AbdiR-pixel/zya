/* Statistics and data analysis — Lecturer Abdek Mohamed, Level 3
   Sources : ses notes manuscrites (photos), le cours ANOVA à un facteur (PDF), les tables (normale, Fisher)
   et le sujet d'examen. Corrections de ses notes signalées dans les cartes « Attention ». */
import { fr } from '../markup';
import { defineCourse } from '../types';

export const stats = defineCourse({
  id: "stats",
  name: "Statistique et analyse de données",
  short: "Statistique",
  mood: "sky",
  icon: "math",
  description: "Statistics and data analysis · Abdek Mohamed · niveau 3",
  chapters: [

  /* ---------------- DESCRIPTIVE ---------------- */
  {
    id: "desc",
    title: "Statistique descriptive",
    cards: [
      { t: "La moyenne", b: "Le centre de gravité de la série.", f: `x̄ = ${fr("1","N")} Σ x<sub>i</sub> &nbsp;&nbsp; (groupée : x̄ = ${fr("1","N")} Σ n<sub>i</sub>x<sub>i</sub>)`, ex: "Pour des classes, x<sub>i</sub> est le centre de la classe." },
      { t: "La médiane", b: "La valeur qui coupe la série <b>triée</b> en deux moitiés égales. N impair : la valeur du milieu. N pair : la moyenne des deux valeurs du milieu.", ex: "300, 340, …, 420, 440, …, 530 (12 valeurs) : Me = (420 + 440)/2 = 430." },
      { t: "Médiane d'une série groupée", b: "On repère la classe médiane (celle où l'effectif cumulé passe N/2), puis on interpole.", f: `Me = a + ${fr("N/2 − N<sub>cum</sub>","n<sub>Me</sub>")} × h`, ex: "a : borne inférieure de la classe, N<sub>cum</sub> : effectif cumulé avant elle, n<sub>Me</sub> : son effectif, h : son amplitude." },
      { t: "Le mode", b: "La valeur la plus fréquente. Une série peut avoir <b>deux modes</b> (bimodale) ou plus.", f: `Groupée : Mo = a + ${fr("Δ<sub>1</sub>","Δ<sub>1</sub> + Δ<sub>2</sub>")} × h`, ex: "Δ<sub>1</sub> = n<sub>mode</sub> − n<sub>avant</sub> ; Δ<sub>2</sub> = n<sub>mode</sub> − n<sub>après</sub>." },
      { t: "Les quartiles", b: "Q1 : 25 % des valeurs sont en dessous. Q2 = médiane. Q3 : 75 % en dessous.", f: "Rang de Q1 = N/4 &nbsp;&nbsp; rang de Q3 = 3N/4", ex: "Avec N = 12 : Q1 est la 3e valeur triée, Q3 la 9e." },
      { t: "Étendue et écart interquartile", b: "Étendue = max − min (sensible aux valeurs extrêmes).<br>Écart interquartile = Q3 − Q1 : la largeur des 50 % du milieu, robuste aux valeurs extrêmes." },
      { t: "La variance", b: "La moyenne des carrés des écarts à la moyenne.", f: `V = ${fr("1","N")} Σ (x<sub>i</sub> − x̄)² = ${fr("1","N")} Σ x<sub>i</sub>² − x̄²`, ex: "Formule de Kœnig (la 2e) : plus rapide à la calculatrice." },
      { t: "Attention : variance groupée", b: "Dans tes notes : V = (1/N) Σ n<sub>i</sub>x<sub>i</sub>. Il manque le carré et la moyenne.", f: `V = ${fr("1","N")} Σ n<sub>i</sub>x<sub>i</sub>² − x̄²`, ex: "Sans le carré on retrouve la moyenne, pas la variance." },
      { t: "L'écart-type", b: "La racine de la variance. Il a la même unité que les données.", f: "σ = √V" },
      { t: "Coefficient de variation", b: "L'écart-type relatif. Il sert à comparer la dispersion de séries d'unités ou de tailles différentes.", f: `CV = ${fr("σ","x̄")} × 100 %`, ex: "Dans tes notes c'est écrit « coefficient de variance » : le bon nom est coefficient de <b>variation</b>. Repère courant : CV &lt; 15 % → série plutôt homogène." },
      { t: "Exemple rapide", b: "Série 6, 8, 10, 12, 14 : x̄ = 10.<br>Écarts² : 16, 4, 0, 4, 16 → V = 40/5 = 8.<br>σ = √8 ≈ 2,83 ; CV = 2,83/10 = 28,3 %." }
    ],
    questions: [
      { q: "Série 4, 7, 7, 9, 10, 11. La moyenne vaut :", o: ["7", "8", "8,5", "9"], a: 1, e: "Somme = 48, N = 6, donc x̄ = 8." },
      { q: "Même série 4, 7, 7, 9, 10, 11. La médiane vaut :", o: ["7", "8", "9", "7,5"], a: 1, e: "N = 6 pair : moyenne des 3e et 4e valeurs = (7 + 9)/2 = 8." },
      { q: "Même série : le mode est :", o: ["4", "7", "8", "Il n'y en a pas"], a: 1, e: "7 apparaît deux fois, les autres une seule." },
      { q: "Série 6, 8, 10, 12, 14. La variance vaut :", o: ["10", "8", "2,83", "40"], a: 1, e: "Écarts² : 16 + 4 + 0 + 4 + 16 = 40 ; V = 40/5 = 8 (σ ≈ 2,83)." },
      { q: "Quel indicateur n'est pas sensible aux valeurs extrêmes ?", o: ["La moyenne", "L'étendue", "L'écart interquartile", "La variance"], a: 2, e: "Q3 − Q1 ne regarde que les 50 % du milieu." },
      { q: "x̄ = 427,5 et σ = 63,13. Le CV vaut environ :", o: ["6,8 %", "14,8 %", "63 %", "0,15 %"], a: 1, e: "CV = 63,13/427,5 = 0,148 = 14,8 %." },
      { q: "Pour comparer la dispersion de salaires (en DH) et de tailles (en cm), on utilise :", o: ["La variance", "L'écart-type", "Le coefficient de variation", "L'étendue"], a: 2, e: "Le CV n'a pas d'unité : c'est le seul qui permet de comparer." },
      { q: "N = 12 valeurs triées. Q3 est :", o: ["La 6e valeur", "La 9e valeur", "La 10e valeur", "La 3e valeur"], a: 1, e: "Rang 3N/4 = 9." },
      { q: "La formule correcte de la variance pour des données groupées est :", o: ["(1/N) Σ n<sub>i</sub>x<sub>i</sub>", "(1/N) Σ n<sub>i</sub>x<sub>i</sub>² − x̄²", "Σ n<sub>i</sub>(x<sub>i</sub> − x̄)", "(1/N) Σ x<sub>i</sub>² − x̄"], a: 1, e: "Kœnig : moyenne des carrés moins carré de la moyenne. (1/N)Σn<sub>i</sub>x<sub>i</sub> c'est la moyenne." },
      { type: "pb", q: "Examen, partie 1. Les ventes mensuelles (en 10 000 DH) sur 12 mois : 400, 300, 420, 460, 440, 380, 340, 420, 480, 530, 500, 460. Calcule la moyenne, la médiane, le mode, Q1, Q3, l'étendue, la variance, l'écart-type et le CV.", steps: [
          "Tri : 300, 340, 380, 400, 420, 420, 440, 460, 460, 480, 500, 530.",
          "Moyenne : somme = 5130 → x̄ = 5130/12 = <b>427,5</b>.",
          "Médiane : (6e + 7e)/2 = (420 + 440)/2 = <b>430</b>. Mode : 420 et 460 (deux fois chacun) → série <b>bimodale</b>.",
          "Q1 = 3e valeur = <b>380</b> ; Q3 = 9e valeur = <b>460</b>. Étendue = 530 − 300 = <b>230</b>.",
          "Variance : Σx² = 2 240 900 → V = 2 240 900/12 − 427,5² = 186 741,7 − 182 756,3 = <b>3985,4</b>.",
          "σ = √3985,4 = <b>63,13</b> ; CV = 63,13/427,5 = <b>14,8 %</b> → ventes plutôt homogènes."
        ], ans: "x̄ = 427,5 ; Me = 430 ; Mo = 420 et 460 ; Q1 = 380 ; Q3 = 460 ; étendue 230 ; V ≈ 3985 ; σ ≈ 63,1 ; CV ≈ 14,8 %" },
      { type: "pb", q: "Même examen : frais de publicité (en 10 000 DH) : 11, 8, 12, 14, 13, 11, 10, 20, 25, 30, 29, 23. Calcule ȳ, la médiane, σ<sub>y</sub> et le CV. Quelle série est la plus dispersée ?", steps: [
          "Tri : 8, 10, 11, 11, 12, 13, 14, 20, 23, 25, 29, 30. Somme = 206 → ȳ = <b>17,17</b>.",
          "Médiane = (13 + 14)/2 = <b>13,5</b> (bien en dessous de la moyenne : quelques gros mois tirent la moyenne vers le haut).",
          "Σy² = 4210 → V = 4210/12 − 17,17² = 350,83 − 294,69 = <b>56,14</b> ; σ<sub>y</sub> = <b>7,49</b>.",
          "CV<sub>y</sub> = 7,49/17,17 = <b>43,6 %</b>, contre 14,8 % pour les ventes."
        ], ans: "ȳ ≈ 17,17 ; Me = 13,5 ; σ ≈ 7,49 ; CV ≈ 43,6 % : les frais sont beaucoup plus dispersés que les ventes" },
      { type: "pb", q: "Série groupée. Classes [0;10[ : 5, [10;20[ : 12, [20;30[ : 18, [30;40[ : 10, [40;50[ : 5 (N = 50). Calcule la moyenne, la variance, la médiane, Q1, Q3 et le mode.", steps: [
          "Centres 5, 15, 25, 35, 45. Σn<sub>i</sub>x<sub>i</sub> = 25 + 180 + 450 + 350 + 225 = 1230 → x̄ = <b>24,6</b>.",
          "Σn<sub>i</sub>x<sub>i</sub>² = 125 + 2700 + 11 250 + 12 250 + 10 125 = 36 450 → V = 729 − 24,6² = <b>123,84</b> ; σ ≈ 11,13.",
          "Effectifs cumulés : 5, 17, 35, 45, 50. N/2 = 25 → classe [20;30[ : Me = 20 + (25 − 17)/18 × 10 = <b>24,44</b>.",
          "N/4 = 12,5 → [10;20[ : Q1 = 10 + (12,5 − 5)/12 × 10 = <b>16,25</b>. 3N/4 = 37,5 → [30;40[ : Q3 = 30 + (37,5 − 35)/10 × 10 = <b>32,5</b>.",
          "Classe modale [20;30[ : Δ<sub>1</sub> = 18 − 12 = 6, Δ<sub>2</sub> = 18 − 10 = 8 → Mo = 20 + 6/14 × 10 = <b>24,29</b>."
        ], ans: "x̄ = 24,6 ; V = 123,84 ; Me ≈ 24,44 ; Q1 = 16,25 ; Q3 = 32,5 ; Mo ≈ 24,29" },
      { type: "pb", q: "Examen, exercice 2 B. Un cycliste fait l'aller à v<sub>1</sub> = 30 km/h et le retour à v<sub>2</sub> = 20 km/h sur la même distance d. Montre que sa vitesse moyenne est la moyenne harmonique de v<sub>1</sub> et v<sub>2</sub>, puis calcule-la.", steps: [
          "Durées : aller t<sub>1</sub> = d/v<sub>1</sub>, retour t<sub>2</sub> = d/v<sub>2</sub>.",
          "Vitesse moyenne = distance totale / temps total = 2d / (d/v<sub>1</sub> + d/v<sub>2</sub>).",
          "On simplifie par d : v<sub>m</sub> = 2 / (1/v<sub>1</sub> + 1/v<sub>2</sub>) : c'est la <b>moyenne harmonique</b>.",
          "v<sub>m</sub> = 2 / (1/30 + 1/20) = 2 / (5/60) = <b>24 km/h</b>.",
          "La moyenne arithmétique (25 km/h) est fausse : le cycliste passe plus de temps au retour, à la vitesse lente."
        ], ans: "v<sub>m</sub> = 24 km/h (et non 25 km/h)", check: "Avec d = 60 km : 2 h à l'aller, 3 h au retour, 120 km en 5 h = 24 km/h. ✔" }
    ]
  },

  /* ---------------- BIVARIATE ---------------- */
  {
    id: "biv",
    title: "Statistique bivariée et régression",
    cards: [
      { t: "La covariance", b: "Mesure si deux variables varient ensemble.", f: `cov(x,y) = ${fr("1","N")} Σ x<sub>i</sub>y<sub>i</sub> − x̄·ȳ`, ex: "cov &gt; 0 : elles montent ensemble. cov &lt; 0 : l'une monte quand l'autre descend." },
      { t: "Attention : cov = 0", b: "Dans tes notes : « si cov = 0, pas de lien ». Plus précisément : pas de lien <b>linéaire</b>. Il peut exister un lien courbe.", ex: "y = x² sur −2, −1, 0, 1, 2 : cov = 0, pourtant y dépend totalement de x." },
      { t: "Le coefficient de corrélation r", b: "La covariance normalisée, toujours entre −1 et 1.", f: `r = ${fr("cov(x,y)","σ<sub>x</sub>·σ<sub>y</sub>")}`, ex: "|r| proche de 1 : forte liaison linéaire. r proche de 0 : faible ou pas de liaison linéaire." },
      { t: "Le coefficient de détermination r²", b: "La part de la variance de y expliquée par la droite.", ex: "r = 0,862 → r² = 0,744 : la droite explique 74,4 % des variations." },
      { t: "Droite des moindres carrés", b: "La droite y = ax + b qui minimise la somme des carrés des écarts verticaux.", f: `a = ${fr("cov(x,y)","V(x)")} &nbsp;&nbsp; b = ȳ − a·x̄`, ex: "La droite passe toujours par le point moyen (x̄ ; ȳ)." },
      { t: "Qui dépend de qui ?", b: "La variable <b>expliquée</b> va à gauche, on divise par la variance de la variable <b>explicative</b>.", ex: "Examen : « ventes = a·frais + b » → a = cov/V(frais), pas V(ventes)." },
      { t: "Prévision et extrapolation", b: "On remplace x dans la droite pour prévoir y. Mais une prévision <b>hors de l'intervalle des données</b> (extrapolation) n'est pas fiable.", ex: "Frais observés : de 8 à 30 (×10 000 DH). Prévoir pour 55 000 DH, soit 5,5 dans ces unités, sort complètement des données." },
      { t: "Ajustement exponentiel", b: "Pour y = B·A<sup>x</sup> on passe au logarithme : ln y = x·ln A + ln B. C'est une droite entre x et Y = ln y.", f: "A = e<sup>pente</sup> &nbsp;&nbsp; B = e<sup>ordonnée</sup>", ex: "Le sujet écrit « Y = A^X + B » ; la forme habituelle est Y = B·A<sup>X</sup>." },
      { t: "Tableau de contingence", b: "Pour deux variables en classes : n<sub>ij</sub> = effectif de la case. On calcule les moyennes et variances avec les effectifs marginaux.", f: `x̄ = ${fr("1","N")} Σ n<sub>i·</sub>x<sub>i</sub> &nbsp; cov = ${fr("1","N")} ΣΣ n<sub>ij</sub>x<sub>i</sub>y<sub>j</sub> − x̄ȳ` }
    ],
    questions: [
      { q: "r = −0,95 signifie :", o: ["Pas de liaison", "Forte liaison linéaire négative", "Faible liaison positive", "Erreur, r ne peut pas être négatif"], a: 1, e: "|r| proche de 1 : forte liaison ; le signe − : quand x augmente, y diminue." },
      { q: "cov(x,y) = 0. On peut conclure :", o: ["x et y sont indépendantes", "Il n'y a pas de lien linéaire", "r = 1", "y est constant"], a: 1, e: "Seul le lien linéaire est exclu ; un lien courbe reste possible." },
      { q: "r = 0,862. r² vaut environ :", o: ["0,93", "0,744", "0,862", "0,43"], a: 1, e: "0,862² ≈ 0,744 : la droite explique environ 74 % des variations." },
      { q: "Pour la droite y = ax + b, a vaut :", o: ["cov(x,y)/V(y)", "cov(x,y)/V(x)", "r·V(x)", "ȳ − x̄"], a: 1, e: "On divise la covariance par la variance de la variable explicative x." },
      { q: "La droite des moindres carrés passe toujours par :", o: ["L'origine", "Le point (x̄ ; ȳ)", "Le premier point", "Le point (0 ; ȳ)"], a: 1, e: "Car b = ȳ − a·x̄, donc ȳ = a·x̄ + b." },
      { q: "cov = 407,92, V(frais) = 56,14. La pente de ventes = a·frais + b est :", o: ["0,138", "7,27", "56,1", "407,9"], a: 1, e: "a = 407,92/56,14 ≈ 7,27." },
      { q: "On veut ajuster y = B·A<sup>x</sup>. On fait une régression linéaire de :", o: ["y en fonction de ln x", "ln y en fonction de x", "x en fonction de y", "y² en fonction de x"], a: 1, e: "ln y = x·ln A + ln B : droite entre x et ln y." },
      { q: "Pourquoi une prévision très loin des données observées est risquée ?", o: ["Parce que r devient négatif", "Rien ne garantit que la relation reste linéaire là-bas", "Parce que la moyenne change", "Elle ne l'est pas"], a: 1, e: "C'est l'extrapolation : la droite n'est validée que sur l'intervalle observé." },
      { type: "pb", q: "Examen, partie 2. x = ventes, y = frais (données de la carte précédente : x̄ = 427,5, σ<sub>x</sub> = 63,13, ȳ = 17,17, σ<sub>y</sub> = 7,49, Σx<sub>i</sub>y<sub>i</sub> = 92 960). Calcule cov, r, la droite ventes = a·frais + b, et prévois les ventes pour des frais de 25 (×10 000 DH).", steps: [
          "cov = 92 960/12 − 427,5 × 17,167 = 7746,7 − 7338,8 = <b>407,9</b>.",
          "r = 407,9/(63,13 × 7,49) = <b>0,862</b> → forte liaison linéaire positive (r² ≈ 74 %).",
          "a = cov/V(frais) = 407,9/56,14 = <b>7,266</b>.",
          "b = x̄ − a·ȳ = 427,5 − 7,266 × 17,17 = <b>302,8</b>.",
          "Prévision : ventes = 7,266 × 25 + 302,8 = <b>484,4</b> (×10 000 DH), soit environ 4,84 millions de DH."
        ], ans: "cov ≈ 407,9 ; r ≈ 0,862 ; ventes = 7,266·frais + 302,8 ; prévision ≈ 484,4", check: "Le sujet demande une prévision pour 55 000 DH, soit 5,5 en unités de 10 000 DH : c'est hors des données (8 à 30), donc extrapolation peu fiable. Demande à ton prof ce qu'il voulait dire." },
      { type: "pb", q: "Examen, partie 3. Ajuste maintenant ventes = B·A<sup>frais</sup>. On donne : la régression de ln(ventes) en fonction de frais a pour pente 0,01731 et pour ordonnée à l'origine 5,749. Trouve A, B, puis la prévision pour frais = 25. Quel modèle choisir ?", steps: [
          "ln(ventes) = 0,01731·frais + 5,749 correspond à ln(ventes) = frais·ln A + ln B.",
          "A = e<sup>0,01731</sup> = <b>1,0175</b> : chaque unité de frais augmente les ventes d'environ 1,75 %.",
          "B = e<sup>5,749</sup> = <b>313,9</b>.",
          "Prévision : 313,9 × e<sup>0,01731 × 25</sup> = 313,9 × e<sup>0,4328</sup> = 313,9 × 1,541 = <b>483,8</b>.",
          "Les deux modèles donnent presque la même prévision (484,4 contre 483,8) : sur cet intervalle, la droite suffit et elle est plus simple."
        ], ans: "ventes ≈ 313,9 × 1,0175<sup>frais</sup> ; prévision ≈ 483,8" },
      { type: "pb", q: "Petite série. x : 1, 2, 3, 4, 5 et y : 2, 4, 5, 4, 5. Calcule cov, r et la droite y = ax + b.", steps: [
          "x̄ = 3 ; ȳ = 20/5 = 4.",
          "Σxy = 2 + 8 + 15 + 16 + 25 = 66 → cov = 66/5 − 3 × 4 = 13,2 − 12 = <b>1,2</b>.",
          "V(x) = 55/5 − 9 = 2 ; V(y) = 86/5 − 16 = 1,2. σ<sub>x</sub> = 1,414 ; σ<sub>y</sub> = 1,095.",
          "r = 1,2/(1,414 × 1,095) = <b>0,775</b>.",
          "a = 1,2/2 = <b>0,6</b> ; b = 4 − 0,6 × 3 = <b>2,2</b>."
        ], ans: "cov = 1,2 ; r ≈ 0,775 ; y = 0,6x + 2,2" }
    ]
  },

  /* ---------------- NORMALE ---------------- */
  {
    id: "norm",
    title: "Probabilités et loi normale",
    cards: [
      { t: "La loi normale N(μ, σ²)", b: "La courbe en cloche, symétrique autour de la moyenne μ. σ règle sa largeur.", ex: "Notes d'examen, tailles, erreurs de mesure… suivent souvent une loi normale." },
      { t: "Centrer et réduire", b: "On ramène toute loi normale à la loi normale <b>centrée réduite</b> N(0, 1), celle de la table.", f: `Z = ${fr("X − μ","σ")}` },
      { t: "Lire la table", b: "La table donne Φ(z) = P(Z ≤ z) pour z ≥ 0.", ex: "Φ(1) = 0,8413 ; Φ(1,5) = 0,9332 ; Φ(2) = 0,9772 ; Φ(1,96) = 0,975." },
      { t: "Les trois formules à connaître", b: "P(Z &gt; z) = 1 − Φ(z)<br>P(Z ≤ −z) = 1 − Φ(z) (symétrie)<br>P(a ≤ Z ≤ b) = Φ(b) − Φ(a)" },
      { t: "Règle 68 – 95 – 99,7", b: "Environ 68 % des valeurs sont à moins de 1σ de μ, 95 % à moins de 2σ (exactement 1,96σ), 99,7 % à moins de 3σ." },
      { t: "Lecture inverse", b: "On connaît la probabilité, on cherche z dans le corps de la table.", ex: "P(Z ≤ z) = 0,95 → z = 1,645 ; 0,975 → 1,96 ; 0,90 → 1,28 ; 0,80 → 0,84." },
      { t: "Exemple type", b: "X ~ N(70 ; 10²). P(X &lt; 85) : z = (85 − 70)/10 = 1,5 → Φ(1,5) = <b>0,9332</b>.<br>P(X &gt; 60) : z = −1 → P = Φ(1) = <b>0,8413</b>." }
    ],
    questions: [
      { q: "X ~ N(70 ; 10²). Le score z de X = 85 est :", o: ["15", "1,5", "0,15", "8,5"], a: 1, e: "z = (85 − 70)/10 = 1,5." },
      { q: "P(Z ≤ 1,5) = 0,9332. Alors P(Z &gt; 1,5) =", o: ["0,9332", "0,0668", "0,4332", "0,5"], a: 1, e: "1 − 0,9332 = 0,0668." },
      { q: "P(Z ≤ −1) vaut :", o: ["0,8413", "0,1587", "−0,8413", "0,5"], a: 1, e: "Symétrie : 1 − Φ(1) = 1 − 0,8413 = 0,1587." },
      { q: "Quel z donne P(Z ≤ z) = 0,975 ?", o: ["1,645", "1,96", "2,576", "0,975"], a: 1, e: "z = 1,96, la valeur utilisée pour un intervalle de confiance à 95 %." },
      { q: "Environ quel pourcentage d'une loi normale est entre μ − σ et μ + σ ?", o: ["50 %", "68 %", "95 %", "99,7 %"], a: 1, e: "Φ(1) − Φ(−1) = 0,8413 − 0,1587 ≈ 0,68." },
      { q: "X ~ N(70 ; 10²). P(X &gt; 60) vaut :", o: ["0,1587", "0,8413", "0,6915", "0,5"], a: 1, e: "z = −1 ; P(Z &gt; −1) = Φ(1) = 0,8413." },
      { type: "pb", q: "X ~ N(70 ; 10²). Calcule P(55 &lt; X &lt; 80).", steps: [
          "On centre-réduit les deux bornes : z<sub>1</sub> = (55 − 70)/10 = −1,5 ; z<sub>2</sub> = (80 − 70)/10 = 1.",
          "P = Φ(1) − Φ(−1,5).",
          "Φ(−1,5) = 1 − Φ(1,5) = 1 − 0,9332 = 0,0668.",
          "P = 0,8413 − 0,0668 = 0,7745."
        ], ans: "P(55 &lt; X &lt; 80) ≈ 0,7745 (77,5 %)" },
      { type: "pb", q: "Une machine remplit des flacons. Le poids suit une loi normale. 20 % des flacons pèsent moins de 50 g et 10 % pèsent plus de 80 g. Trouve μ et σ.", steps: [
          "P(X &lt; 50) = 0,20 → (50 − μ)/σ = −0,84 (car Φ(0,84) ≈ 0,80, et on est à gauche).",
          "P(X &gt; 80) = 0,10 → P(X ≤ 80) = 0,90 → (80 − μ)/σ = 1,28.",
          "Système : 50 = μ − 0,84σ et 80 = μ + 1,28σ.",
          "On soustrait : 30 = 2,12σ → σ = <b>14,15</b>.",
          "μ = 80 − 1,28 × 14,15 = <b>61,89</b>."
        ], ans: "μ ≈ 61,9 g ; σ ≈ 14,15 g" },
      { type: "pb", q: "Les notes d'un examen suivent N(12 ; 3²). Quel pourcentage d'étudiants a au moins 15 ? Quelle note minimale faut-il pour être dans les 10 % meilleurs ?", steps: [
          "P(X ≥ 15) : z = (15 − 12)/3 = 1 → 1 − Φ(1) = 1 − 0,8413 = <b>0,1587</b>, soit environ 15,9 %.",
          "Top 10 % : on cherche x tel que P(X ≤ x) = 0,90 → z = 1,28.",
          "x = μ + zσ = 12 + 1,28 × 3 = <b>15,84</b>."
        ], ans: "≈ 15,9 % ont au moins 15 ; il faut environ 15,8 pour le top 10 %" },
      { type: "pb", q: "Examen, exercice 2 A. La longueur X d'une bobine de fil suit N(50 ; 0,2) (σ = 0,2 m). Calcule P(X &lt; 50,19), P(X &gt; 50,16), P(50,16 &lt; X &lt; 50,19), puis le réel a tel que P(50 − a ≤ X ≤ 50 + a) = 0,9.", steps: [
          "On centre et réduit : Z = (X − 50)/0,2.",
          "P(X &lt; 50,19) = P(Z &lt; 0,95) = <b>0,8289</b> : environ 83 % des bobines mesurent moins de 50,19 m.",
          "P(X &gt; 50,16) = 1 − P(Z &lt; 0,8) = 1 − 0,7881 = <b>0,2119</b>.",
          "P(50,16 &lt; X &lt; 50,19) = 0,8289 − 0,7881 = <b>0,0408</b> : environ 4 % des bobines.",
          "P(−a/0,2 ≤ Z ≤ a/0,2) = 2Φ(a/0,2) − 1 = 0,9 → Φ(a/0,2) = 0,95 → a/0,2 = 1,645 → <b>a ≈ 0,329 m</b>.",
          "Interprétation : 90 % des bobines mesurent entre 49,671 m et 50,329 m."
        ], ans: "0,8289 ; 0,2119 ; 0,0408 ; a ≈ 0,329 m", check: "0,8289 + 0,2119 − 1 = 0,0408 : on retrouve la probabilité de l'intervalle. ✔" }
    ]
  },

  /* ---------------- IC ---------------- */
  {
    id: "ic",
    title: "Intervalle de confiance",
    cards: [
      { t: "L'idée", b: "On ne connaît pas la vraie moyenne μ de la population. À partir d'un échantillon, on donne un intervalle qui la contient avec une confiance choisie (90, 95, 99 %)." },
      { t: "La formule (σ connu)", b: "Moyenne de l'échantillon x̄, taille n.", f: `IC = [ x̄ − z·${fr("σ","√n")} ; x̄ + z·${fr("σ","√n")} ]`, ex: "z = 1,645 (90 %), 1,96 (95 %), 2,576 (99 %)." },
      { t: "Attention : z n'est pas 0,975", b: "Dans tes notes, l'IC à 95 % est calculé avec 0,975 à la place de z. 0,975 est la <b>probabilité</b> lue dans la table ; la valeur à mettre dans la formule est z = <b>1,96</b>.", ex: "x̄ = 50, σ = 10, n = 100 : le bon IC est [48,04 ; 51,96], pas [49,025 ; 50,975]." },
      { t: "La marge d'erreur E", b: "La demi-largeur de l'intervalle.", f: `E = z·${fr("σ","√n")}`, ex: "Plus de confiance → z plus grand → intervalle plus large. Plus de données (n grand) → intervalle plus étroit." },
      { t: "Taille d'échantillon", b: "Pour garantir une marge E au maximum :", f: `n = ( ${fr("z·σ","E")} )²`, ex: "On arrondit <b>toujours au-dessus</b> : 96,04 → 97." },
      { t: "Diviser l'erreur par 2", b: "E dépend de 1/√n : pour une marge deux fois plus petite, il faut un échantillon <b>quatre fois</b> plus grand." }
    ],
    questions: [
      { q: "Pour un IC à 95 %, la valeur de z est :", o: ["0,95", "0,975", "1,645", "1,96"], a: 3, e: "0,975 est la probabilité dans la table ; z = 1,96." },
      { q: "x̄ = 50, σ = 10, n = 100. L'IC à 95 % est :", o: ["[49,025 ; 50,975]", "[48,04 ; 51,96]", "[30,4 ; 69,6]", "[48,36 ; 51,65]"], a: 1, e: "E = 1,96 × 10/√100 = 1,96. IC = [48,04 ; 51,96]. ([48,36 ; 51,65] est l'IC à 90 %.)" },
      { q: "Même données, IC à 99 % :", o: ["[47,42 ; 52,58]", "[48,04 ; 51,96]", "[49 ; 51]", "[47 ; 53]"], a: 0, e: "E = 2,576 × 1 = 2,576 → [47,42 ; 52,58]." },
      { q: "Si on passe de 95 % à 99 % de confiance, l'intervalle :", o: ["Rétrécit", "S'élargit", "Ne change pas", "Se décale"], a: 1, e: "z passe de 1,96 à 2,576 : la marge augmente." },
      { q: "Pour diviser la marge d'erreur par 2, il faut multiplier n par :", o: ["2", "4", "√2", "8"], a: 1, e: "E ∝ 1/√n : (√4 = 2)." },
      { q: "Le calcul donne n = 96,04. On prend :", o: ["96", "97", "100", "96,04"], a: 1, e: "On arrondit au-dessus pour respecter la marge demandée." },
      { type: "pb", q: "Un échantillon de 64 résistances donne une moyenne de 12,4 Ω. On sait que σ = 2 Ω. Donne l'IC à 95 %, puis la taille d'échantillon pour une marge de 0,25 Ω.", steps: [
          "σ/√n = 2/√64 = 2/8 = 0,25.",
          "E = 1,96 × 0,25 = 0,49.",
          "IC = [12,4 − 0,49 ; 12,4 + 0,49] = <b>[11,91 ; 12,89]</b> Ω.",
          "Pour E = 0,25 : n = (1,96 × 2/0,25)² = (15,68)² = 245,9 → <b>246</b>."
        ], ans: "IC 95 % = [11,91 ; 12,89] Ω ; n = 246" },
      { type: "pb", q: "On veut estimer la moyenne d'une population avec σ = 15, à 99 % de confiance et avec une marge de 3. Quelle taille d'échantillon ? Et si on se contente de 95 % ?", steps: [
          "99 % : z = 2,576. n = (2,576 × 15/3)² = (12,88)² = 165,9 → <b>166</b>.",
          "95 % : z = 1,96. n = (1,96 × 15/3)² = (9,8)² = 96,04 → <b>97</b>.",
          "Passer de 95 % à 99 % coûte presque 70 personnes de plus."
        ], ans: "166 à 99 % ; 97 à 95 %" }
    ]
  },

  /* ---------------- ANOVA ---------------- */
  {
    id: "anova",
    title: "ANOVA à un facteur",
    cards: [
      { t: "À quoi sert l'ANOVA ?", b: "Comparer les moyennes de <b>plus de deux groupes</b> en un seul test.", ex: "Trois méthodes d'enseignement A, B, C : donnent-elles les mêmes résultats moyens ?" },
      { t: "Pourquoi pas plusieurs tests t ?", b: "Chaque test a 5 % de risque d'erreur. Avec plusieurs tests le risque global grimpe.", f: "α<sub>global</sub> = 1 − 0,95<sup>k</sup>", ex: "3 groupes = 3 comparaisons → 14,3 % de risque. 4 groupes = 6 comparaisons → 26,5 %." },
      { t: "Les hypothèses", b: "H<sub>0</sub> : toutes les moyennes sont égales (μ<sub>1</sub> = μ<sub>2</sub> = … = μ<sub>k</sub>).<br>H<sub>1</sub> : au moins une moyenne est différente.", ex: "Conditions : groupes indépendants, données à peu près normales, variances proches." },
      { t: "Décomposer la variabilité", b: "SCT = SCF + SCR", ex: "SCT : variabilité totale. SCF (factorielle, inter-groupes) : écarts des moyennes de groupe à la moyenne générale. SCR (résiduelle, intra-groupes) : écarts à l'intérieur de chaque groupe." },
      { t: "Les formules des sommes de carrés", b: "G = moyenne générale, x̄<sub>j</sub> = moyenne du groupe j, n<sub>j</sub> = sa taille.", f: "SCF = Σ n<sub>j</sub>(x̄<sub>j</sub> − G)² &nbsp; SCR = ΣΣ (x<sub>ij</sub> − x̄<sub>j</sub>)²" },
      { t: "Carrés moyens et F", b: "k groupes, N observations au total.", f: `CMF = ${fr("SCF","k − 1")} &nbsp; CMR = ${fr("SCR","N − k")} &nbsp; F = ${fr("CMF","CMR")}` },
      { t: "La décision", b: "On compare F à la valeur critique de la table de Fisher F(k − 1 ; N − k) à 5 %.<br>F &gt; F<sub>crit</sub> → on rejette H<sub>0</sub> : au moins une moyenne diffère.<br>F ≤ F<sub>crit</sub> → pas de différence significative.", ex: "F(2 ; 9) = 4,26 ; F(2 ; 12) = 3,89 ; F(3 ; 16) = 3,24." },
      { t: "Le tableau d'ANOVA", b: "Colonnes : Source · SC · ddl · CM · F.<br>Lignes : Facteur (k − 1) · Résiduelle (N − k) · Totale (N − 1)." },
      { t: "La taille d'effet η²", b: "La part de la variabilité expliquée par le facteur.", f: `η² = ${fr("SCF","SCT")}`, ex: "Exemple du cours : η² = 62/74 = 83,8 %, effet très fort." },
      { t: "Exemple du cours (méthodes A, B, C)", b: "3 groupes de 4, N = 12. SCF = 62, SCR = 12, SCT = 74.<br>CMF = 31, CMR = 12/9 = 1,333, F = 23,25 &gt; 4,26 → H<sub>0</sub> rejetée." },
      { t: "Test post-hoc LSD", b: "Si l'ANOVA est significative, on cherche <b>quels</b> groupes diffèrent. Deux moyennes diffèrent si leur écart dépasse :", f: `LSD = t<sub>(0,975 ; N−k)</sub> · √( CMR · (${fr("1","n<sub>i</sub>")} + ${fr("1","n<sub>j</sub>")}) )`, ex: "Exemple du cours : t = 2,262, LSD = 1,847 ; les écarts 3,5, 2 et 5,5 dépassent tous 1,847 → les trois méthodes diffèrent." }
    ],
    questions: [
      { q: "H<sub>0</sub> en ANOVA à un facteur :", o: ["Toutes les moyennes sont différentes", "Toutes les moyennes sont égales", "Les variances sont différentes", "Une moyenne est plus grande"], a: 1, e: "H<sub>0</sub> : μ<sub>1</sub> = μ<sub>2</sub> = … = μ<sub>k</sub>." },
      { q: "4 groupes, 20 observations au total. Les ddl du facteur et de la résiduelle sont :", o: ["4 et 20", "3 et 16", "3 et 19", "4 et 16"], a: 1, e: "k − 1 = 3 ; N − k = 16." },
      { q: "SCF = 62 et SCT = 74. SCR vaut :", o: ["136", "12", "1,19", "74"], a: 1, e: "SCR = SCT − SCF = 12." },
      { q: "F = 23,25 et F<sub>crit</sub> = 4,26. Conclusion :", o: ["On garde H<sub>0</sub>", "On rejette H<sub>0</sub>", "On ne peut rien dire", "Il faut un test t"], a: 1, e: "F &gt; F<sub>crit</sub> : au moins une moyenne diffère." },
      { q: "SCF = 53,33 et SCT = 83,33. η² vaut :", o: ["0,36", "0,64", "1,78", "0,53"], a: 1, e: "η² = 53,33/83,33 = 0,64 : 64 % de la variabilité vient du facteur." },
      { q: "Pourquoi ne pas faire plusieurs tests t entre 3 groupes ?", o: ["C'est plus long", "Le risque global d'erreur monte à environ 14 %", "Les tests t sont faux", "Ce n'est pas possible"], a: 1, e: "1 − 0,95³ ≈ 0,143." },
      { q: "Quand faire un test LSD ?", o: ["Avant l'ANOVA", "Seulement si l'ANOVA est significative", "Toujours à la place de l'ANOVA", "Quand F est petit"], a: 1, e: "Le LSD sert à trouver quels groupes diffèrent, une fois qu'on sait qu'il y a une différence." },
      { type: "pb", q: "Trois machines produisent des pièces. Résistance mesurée : A = 12, 14, 11, 13, 15 ; B = 16, 18, 17, 15, 19 ; C = 13, 12, 14, 11, 15. Fais le tableau d'ANOVA au seuil de 5 % (F(2 ; 12) = 3,885), calcule η² et le LSD (t(0,975 ; 12) = 2,179).", steps: [
          "Moyennes : x̄<sub>A</sub> = 13, x̄<sub>B</sub> = 17, x̄<sub>C</sub> = 13 ; G = 215/15 = 14,33.",
          "SCF = 5[(13 − 14,33)² + (17 − 14,33)² + (13 − 14,33)²] = 5(1,78 + 7,11 + 1,78) = <b>53,33</b>.",
          "SCR : écarts² dans A = 1 + 1 + 4 + 0 + 4 = 10 ; dans B = 1 + 1 + 0 + 4 + 4 = 10 ; dans C = 0 + 1 + 1 + 4 + 4 = 10 → SCR = <b>30</b>. SCT = 53,33 + 30 = 83,33.",
          "CMF = 53,33/2 = 26,67 ; CMR = 30/12 = 2,5 ; F = 26,67/2,5 = <b>10,67</b> &gt; 3,885 → H<sub>0</sub> rejetée.",
          "η² = 53,33/83,33 = <b>0,64</b>.",
          "LSD = 2,179 × √(2,5 × (1/5 + 1/5)) = 2,179 × 1 = <b>2,18</b>. |A − B| = 4 et |B − C| = 4 dépassent 2,18 ; |A − C| = 0 non."
        ], ans: "F ≈ 10,67 &gt; 3,885 ; η² = 0,64 ; seule la machine B diffère (A et C sont équivalentes)" },
      { type: "pb", q: "Quatre groupes de 5 étudiants, notes : G1 = 20, 22, 19, 23, 21 ; G2 = 21, 23, 20, 22, 24 ; G3 = 19, 21, 22, 20, 23 ; G4 = 22, 20, 21, 23, 19. Les groupes ont-ils la même moyenne ? (F(3 ; 16) = 3,239)", steps: [
          "Moyennes : 21, 22, 21, 21 ; G = 85/4 = 21,25.",
          "SCF = 5[(−0,25)² + 0,75² + (−0,25)² + (−0,25)²] = 5 × 0,75 = <b>3,75</b>.",
          "Dans chaque groupe, les écarts à sa moyenne sont −2 à +2 : Σ écarts² = 10 par groupe → SCR = <b>40</b>.",
          "CMF = 3,75/3 = 1,25 ; CMR = 40/16 = 2,5 ; F = <b>0,5</b>.",
          "0,5 &lt; 3,239 → on ne rejette pas H<sub>0</sub>. Pas besoin de LSD."
        ], ans: "F = 0,5 &lt; 3,239 : pas de différence significative entre les groupes" },
      { type: "pb", q: "Complète ce tableau d'ANOVA : 3 groupes, N = 12, SCF = 62, SCT = 74. Puis conclus (F(2 ; 9) = 4,256) et calcule le LSD si les groupes ont 4 observations (t(0,975 ; 9) = 2,262).", steps: [
          "SCR = 74 − 62 = <b>12</b>. ddl : facteur 2, résiduelle 9, total 11.",
          "CMF = 62/2 = <b>31</b> ; CMR = 12/9 = <b>1,333</b>.",
          "F = 31/1,333 = <b>23,25</b> &gt; 4,256 → H<sub>0</sub> rejetée. η² = 62/74 = 83,8 %.",
          "LSD = 2,262 × √(1,333 × (1/4 + 1/4)) = 2,262 × 0,816 = <b>1,85</b>.",
          "Toute paire de moyennes qui s'écarte de plus de 1,85 est significativement différente."
        ], ans: "SCR = 12 ; CMF = 31 ; CMR = 1,333 ; F = 23,25 ; LSD ≈ 1,85" },
      { type: "pb", q: "Examen, exercice 3 (vaccin). Taux d'anticorps : sans adjuvant 1, 3, 3, 0, 1 ; avec alumine 2, 4, 5, 4, 3, 6 ; avec phosphates 1, 4, 2, 3, 3. La présence d'un adjuvant change-t-elle l'efficacité au seuil de 5 % (F(2 ; 13) = 3,806) ? Si oui, quels groupes diffèrent (LSD, t(0,975 ; 13) = 2,160) ? Et la nature de l'adjuvant compte-t-elle ?", steps: [
          "Conditions : groupes indépendants, données à peu près normales, variances proches (homogénéité).",
          "Moyennes : sans = 8/5 = 1,6 ; alumine = 24/6 = 4 ; phosphates = 13/5 = 2,6. N = 16, G = 45/16 = 2,8125.",
          "SCF = 5(1,6 − 2,8125)² + 6(4 − 2,8125)² + 5(2,6 − 2,8125)² = 7,35 + 8,46 + 0,23 = <b>16,04</b>.",
          "SCR = 6,8 (sans) + 10 (alumine) + 5,2 (phosphates) = <b>22,4</b>. Vérification : SCT = 165 − 45²/16 = 38,44 = 16,04 + 22,4.",
          "CMF = 16,04/2 = 8,02 ; CMR = 22,4/13 = 1,723 ; F = 8,02/1,723 ≈ <b>4,65</b> &gt; 3,806 → H<sub>0</sub> rejetée : l'adjuvant a un effet.",
          "LSD : sans/alumine (5 et 6 sujets) = 2,160 × √(1,723 × (1/5 + 1/6)) ≈ 1,72 ; |1,6 − 4| = 2,4 &gt; 1,72 → différence. Sans/phosphates : LSD ≈ 1,79 et |1,6 − 2,6| = 1 → non. Alumine/phosphates : LSD ≈ 1,72 et |4 − 2,6| = 1,4 → non.",
          "Nature de l'adjuvant : alumine contre phosphates n'est pas significatif ; seule l'alumine améliore nettement le vaccin par rapport à l'absence d'adjuvant."
        ], ans: "F ≈ 4,65 &gt; 3,806 : l'adjuvant compte ; seule la différence sans adjuvant / alumine est significative", check: "Test entre alumine et phosphates seuls : F(1 ; 9) ≈ 3,17 &lt; 5,117, même conclusion. ✔" }
    ]
  }
  ]
});
