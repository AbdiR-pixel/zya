/* Measurement and Instrumentation — Hamda Abdi Atteyeh, ENG 3e année, Université de Djibouti, hiver 2026
   Source : slides Chapitre 05 (force, couple, déformation), 06 (température) et 07 (pression et débit).
   Contenu en français, termes anglais du cours entre parenthèses. Les QCM et problèmes n'utilisent que ces slides.
   Correction des slides signalée dans la carte « Attention ». */
import { fr, sq } from '../markup';
import { defineCourse } from '../types';

export const mesure = defineCourse({
  id: "mesure",
  name: "Mesure et instrumentation",
  short: "Mesure",
  mood: "lilac",
  icon: "physics",
  description: "Measurement and Instrumentation · Hamda Abdi Atteyeh · chapitres 5 à 7",
  chapters: [

  /* ---------------- CHAPITRE 5 ---------------- */
  {
    id: "ch5",
    title: "Ch. 5 · Force, couple et déformation",
    cards: [
      { t: "La force (force)", b: "Une poussée ou une traction appliquée à un objet, qui peut changer son <b>mouvement</b>, sa <b>direction</b> ou sa <b>forme</b>.<br>Unité SI : le newton (N). Symbole : F.<br>Mesurer une force, c'est trouver sa <b>grandeur</b> et, si besoin, sa <b>direction</b>.", ex: "Un homme qui pousse une caisse, deux personnes qui tirent sur une corde." },
      { t: "Capteur à ressort : loi de Hooke", b: "On mesure la force par l'<b>allongement</b> ou la <b>compression</b> d'un ressort. Tant qu'on reste dans la <b>limite élastique</b>, la déformation est proportionnelle à la force.", f: "F = k · x", ex: "k : raideur du ressort (N/m) ; x : allongement ou compression (m)." },
      { t: "Barre élastique (elastic bar)", b: "La force étire ou comprime la barre. La force est proportionnelle à la variation de longueur ΔL.", f: `F = ${fr("A · E","L")} · ΔL`, ex: "A : section initiale (m²) ; E : module de Young (N/m²) ; L : longueur initiale (m)." },
      { t: "Poutre en porte-à-faux (cantilever beam)", b: "Fixée à un bout, libre à l'autre. La force au bout libre fait fléchir la poutre ; la force est proportionnelle à la flèche δ.", f: `F = ${fr("3 · E · I","L³")} · δ`, ex: "E : module de Young (N/m²) ; I : moment d'inertie (m⁴) ; L : longueur (m) ; δ : flèche verticale (m)." },
      { t: "Le couple (torque)", b: "L'effet de rotation d'une force : il fait tourner un objet autour d'un axe.<br>Unité SI : le newton-mètre (N·m). Symbole : T." },
      { t: "Clé dynamométrique (torque wrench)", b: "Sert à serrer un boulon ou un écrou à un <b>couple précis</b>, sans trop ni trop peu serrer. Quand le couple réglé est atteint, la clé fait <b>clic</b> : on arrête de serrer.", ex: "Un boulon de roue de voiture peut demander 100 N·m." },
      { t: "Couple par angle de torsion", b: "1. Une machine applique un couple à un arbre qui tourne.<br>2. L'arbre se <b>tord</b> un peu ; on mesure l'angle de torsion θ.<br>3. On calcule le couple à partir de θ.", f: `T = ${fr("G · J","L")} · θ`, ex: "G : module de cisaillement (Pa) ; J : inertie de la section (m⁴) ; θ : angle de torsion (rad) ; L : distance entre les deux points de mesure (m)." },
      { t: "Cisaillement et module G", b: "Le <b>cisaillement</b> (shear) est une force parallèle (tangentielle) à une surface. La contrainte de cisaillement τ est cette force par unité de section.<br>Le <b>module de cisaillement</b> G (module de rigidité, modulus of rigidity) dit combien un matériau résiste à la torsion.", f: `τ = ${fr("F<sub>shear</sub>","A")}`, ex: "G indique quelle contrainte de cisaillement il faut pour produire une déformation donnée." },
      { t: "La déformation (strain)", b: "Rapport entre la variation de longueur et la longueur initiale : <b>sans unité</b>.<br><b>Positive (+)</b> : le matériau s'allonge, déformation de traction (tensile strain).<br><b>Négative (−)</b> : il se raccourcit, déformation de compression (compressive strain).", f: `ε = ${fr("ΔL","L<sub>0</sub>")} = ${fr("L − L<sub>0</sub>","L<sub>0</sub>")}` },
      { t: "Jauge de contrainte (strain gauge)", b: "Une résistance collée sur la pièce : quand la pièce se déforme, sa résistance change. Le <b>facteur de jauge</b> GF dit à quel point la jauge est sensible.", f: `GF = ${fr("ΔR/R","ΔL/L")} = ${fr("ΔR/R","ε")}`, ex: "ΔR : variation de résistance ; R : résistance initiale." }
    ],
    questions: [
      { q: "Un ressort de raideur k = 200 N/m s'allonge de 5 cm. La force appliquée vaut :", o: ["1000 N", "10 N", "4 N", "40 N"], a: 1, e: "F = k·x = 200 × 0,05 = 10 N (penser à convertir les cm en m)." },
      { q: "L'unité SI du couple est :", o: ["Le newton (N)", "Le pascal (Pa)", "Le newton-mètre (N·m)", "Le joule par seconde"], a: 2, e: "Le couple est une force multipliée par une distance à l'axe : N·m." },
      { q: "Barre d'acier : A = 1×10⁻⁴ m², E = 200×10⁹ N/m², L = 2 m. Elle s'allonge de 1 mm. La force vaut :", o: ["10 kN", "100 kN", "1 kN", "20 kN"], a: 0, e: "F = (A·E/L)·ΔL = (1×10⁻⁴ × 200×10⁹ / 2) × 10⁻³ = 10⁷ × 10⁻³ = 10 000 N." },
      { q: "Une tige de 2 m mesure 2,001 m sous charge. Sa déformation ε vaut :", o: ["0,001", "0,0005", "0,5", "1 mm"], a: 1, e: "ε = ΔL/L<sub>0</sub> = 0,001/2 = 0,0005 (sans unité). Elle est positive : traction." },
      { q: "Une pièce qui se raccourcit sous la charge a une déformation :", o: ["Positive, de traction", "Négative, de compression", "Nulle", "Positive, de compression"], a: 1, e: "Raccourcissement → ε &lt; 0 : déformation de compression (compressive strain)." },
      { q: "Jauge : R = 120 Ω, GF = 2, ε = 0,001. La variation de résistance ΔR vaut :", o: ["0,002 Ω", "2,4 Ω", "0,24 Ω", "0,12 Ω"], a: 2, e: "ΔR/R = GF·ε = 2 × 0,001 = 0,002, donc ΔR = 0,002 × 120 = 0,24 Ω." },
      { q: "Une clé dynamométrique fait « clic » quand :", o: ["Le boulon est cassé", "Le couple réglé est atteint", "On commence à serrer", "La force dépasse 100 N"], a: 1, e: "Le clic signale que le couple préréglé est atteint : il faut arrêter pour ne pas trop serrer." },
      { q: "Dans T = G·J·θ/L, l'angle θ s'exprime en :", o: ["Degrés", "Radians", "Mètres", "Tours"], a: 1, e: "Le cours donne θ en radians (rad)." },
      { q: "Poutre en porte-à-faux : on double sa longueur L. Pour la même flèche δ, la force nécessaire est :", o: ["Divisée par 2", "Multipliée par 2", "Divisée par 8", "Divisée par 4"], a: 2, e: "F = 3EI·δ/L³ : si L double, L³ est multiplié par 8, donc F est divisée par 8." },
      { q: "Le module de cisaillement G s'appelle aussi :", o: ["Module de Young", "Module de rigidité", "Facteur de jauge", "Moment d'inertie"], a: 1, e: "Shear modulus = modulus of rigidity : il mesure la résistance à la torsion." },
      { type: "pb", q: "Couple par angle de torsion. Un arbre a G = 80 GPa et J = 1×10⁻⁷ m⁴. Entre deux points distants de L = 0,5 m, on mesure θ = 0,01 rad. Trouve le couple transmis.", steps: [
          "On écrit la formule du cours : T = G·J·θ/L.",
          "G·J = 80×10⁹ × 1×10⁻⁷ = 8000 N·m².",
          "G·J·θ = 8000 × 0,01 = 80.",
          "T = 80/0,5 = <b>160 N·m</b>."
        ], ans: "T = 160 N·m", check: "Avec θ deux fois plus grand (0,02 rad), on trouverait 320 N·m : T est bien proportionnel à θ. ✔" },
      { type: "pb", q: "Jauge sur une barre. Une jauge R = 120 Ω, GF = 2,1 est collée sur une barre d'acier (L<sub>0</sub> = 0,5 m, A = 2×10⁻⁴ m², E = 200×10⁹ N/m²). Sous charge, ΔR = 0,252 Ω. Trouve ε, l'allongement ΔL puis la force F.", steps: [
          "ΔR/R = 0,252/120 = 0,0021.",
          "ε = (ΔR/R)/GF = 0,0021/2,1 = <b>0,001</b> (traction).",
          "ΔL = ε·L<sub>0</sub> = 0,001 × 0,5 = 5×10⁻⁴ m = <b>0,5 mm</b>.",
          "F = (A·E/L)·ΔL = (2×10⁻⁴ × 200×10⁹ / 0,5) × 5×10⁻⁴ = 8×10⁷ × 5×10⁻⁴ = <b>40 000 N</b>."
        ], ans: "ε = 0,001 ; ΔL = 0,5 mm ; F = 40 kN", check: "ΔL/L<sub>0</sub> = 0,0005/0,5 = 0,001 = ε. ✔" }
    ]
  },

  /* ---------------- CHAPITRE 6 ---------------- */
  {
    id: "ch6",
    title: "Ch. 6 · Mesure de la température",
    cards: [
      { t: "Quatre échelles de température", b: "<b>Celsius</b> (°C) : Anders Celsius, 1742.<br><b>Kelvin</b> (K) : William Thomson (Lord Kelvin), 1848. Échelle <b>absolue</b>.<br><b>Fahrenheit</b> (°F) : Daniel Gabriel Fahrenheit, 1724, surtout aux États-Unis.<br><b>Rankine</b> (°R) : William Rankine, 1859. Absolue, avec des degrés de la taille des °F." },
      { t: "Points de repère", b: "<b>Eau qui gèle</b> : 0 °C = 273,15 K = 32 °F = 491,67 °R.<br><b>Eau qui bout</b> : 100 °C = 373,15 K = 212 °F = 671,67 °R.<br><b>Zéro absolu</b> : −273,15 °C = 0 K = −459,67 °F = 0 °R." },
      { t: "Formules de conversion", b: "Retiens les quatre de base, les autres s'en déduisent.", f: `K = °C + 273,15 &nbsp;&nbsp; °F = ${fr("9","5")} °C + 32 &nbsp;&nbsp; °R = °F + 459,67 &nbsp;&nbsp; °R = ${fr("9","5")} K`, ex: "°C = 5/9 (°F − 32) ; K = 5/9 °R." },
      { t: "Le point triple (triple point)", b: "La température et la pression <b>uniques</b> où une substance existe à la fois en solide, liquide et gaz, en équilibre.<br><b>Eau</b> : 0,01 °C (273,16 K) et 611,657 Pa.<br><b>Mercure</b> : −38,8344 °C et 0,2 mPa." },
      { t: "Thermomètre à gaz parfait", b: "Mesure la température par la variation de <b>pression</b> ou de <b>volume</b> d'un gaz (loi PV = nRT). Températures toujours en <b>kelvins</b>.<br><b>Volume constant</b> : P proportionnelle à T.<br><b>Pression constante</b> : V proportionnel à T.", f: `${fr("P<sub>1</sub>","T<sub>1</sub>")} = ${fr("P<sub>2</sub>","T<sub>2</sub>")} &nbsp;&nbsp; ${fr("V<sub>1</sub>","T<sub>1</sub>")} = ${fr("V<sub>2</sub>","T<sub>2</sub>")}` },
      { t: "Thermomètre à gaz à volume constant", b: "Un gaz (hydrogène ou hélium) dans une ampoule, reliée à un tube en U de mercure ouvert à l'air.<br>Le gaz chauffe → le mercure monte côté air de h : P<sub>2</sub> = P<sub>atm</sub> + ρgh.<br>Le gaz refroidit → il descend de h : P<sub>2</sub> = P<sub>atm</sub> − ρgh.", f: "ΔP = ρ · g · h", ex: "ρ : masse volumique du mercure ; g : pesanteur ; h : écart de hauteur entre les deux niveaux." },
      { t: "Thermomètre à gaz à pression constante", b: "Le gaz est dans un cylindre fermé par un <b>piston libre</b> : la pression reste constante. On mesure V<sub>1</sub> à T<sub>1</sub>, puis on met l'appareil au contact du milieu : le gaz se dilate ou se contracte et pousse le piston.", f: `T<sub>2</sub> = T<sub>1</sub> × ${fr("V<sub>2</sub>","V<sub>1</sub>")}` },
      { t: "Thermomètre bilame (bimetallic)", b: "Deux métaux différents collés (ex. Fe–Cu, Fe–Al), avec des coefficients de dilatation différents. En chauffant, l'un s'allonge plus que l'autre : la lame se <b>courbe</b> et fait tourner une aiguille.<br>Température → dilatation différente → rotation → aiguille → lecture.", f: "ΔL = L<sub>0</sub> (α<sub>1</sub> − α<sub>2</sub>) ΔT", ex: "L<sub>0</sub> : longueur initiale ; α<sub>1</sub>, α<sub>2</sub> : coefficients de dilatation ; ΔT : variation de température." },
      { t: "Sonde à résistance (RTD)", b: "Mesure la température par la résistance d'un métal, souvent le <b>platine</b>. Température qui monte → résistance qui <b>monte</b>.", f: "R<sub>T</sub> = R<sub>0</sub> [1 + α (T − T<sub>0</sub>)]", ex: "α du cours (°C⁻¹) : platine 0,00392 ; cuivre 0,00393 ; nickel 0,00586." },
      { t: "Équation de Callendar–Van Dusen", b: "Plus précise que la formule linéaire, surtout pour le platine. R<sub>0</sub> est la résistance à 0 °C, T en °C, A, B, C sont les coefficients d'étalonnage.<br><b>Au-dessus de 0 °C</b> : R(T) = R<sub>0</sub>(1 + AT + BT²).<br><b>En dessous de 0 °C</b> : R(T) = R<sub>0</sub>[1 + AT + BT² + C(T − 100)T³]." },
      { t: "Thermistance (thermistor)", b: "Capteur en <b>semi-conducteur</b> : sa résistance change <b>beaucoup</b> avec la température.<br><b>CTN (NTC)</b> : la résistance <b>baisse</b> quand la température monte.<br><b>CTP (PTC)</b> : la résistance <b>monte</b> quand la température monte.", f: `R(T) = R<sub>0</sub> · e<sup>β(1/T − 1/T<sub>0</sub>)</sup>`, ex: "β : constante du matériau (K) ; T et T<sub>0</sub> en kelvins." },
      { t: "Effet Seebeck", b: "Une différence de température entre les deux jonctions de deux métaux différents crée une <b>tension</b>. C'est le principe du thermocouple.", f: "V = S (T<sub>h</sub> − T<sub>c</sub>)", ex: "S : coefficient Seebeck (V/°C) ; T<sub>h</sub> : jonction chaude ; T<sub>c</sub> : jonction froide." },
      { t: "Le thermocouple", b: "Deux métaux <b>différents</b> soudés à un bout (jonction de mesure, « chaude »). L'autre bout est la jonction de référence (« froide »). Il transforme une différence de température en tension.<br>Deux métaux <b>identiques</b> ne donnent aucune tension.", f: "V ≈ (S<sub>A</sub> − S<sub>B</sub>) ΔT", ex: "Types du cours : E (chromel-constantan), J (fer-constantan), T (cuivre-constantan), K (chromel-alumel)…" },
      { t: "Loi des températures intermédiaires", b: "La tension d'un thermocouple entre T<sub>1</sub> et T<sub>3</sub> est la <b>somme</b> des tensions entre T<sub>1</sub> et T<sub>2</sub>, puis entre T<sub>2</sub> et T<sub>3</sub>.", f: "U<sub>3</sub> = U<sub>1</sub> + U<sub>2</sub>" },
      { t: "Thermomètre infrarouge (IR)", b: "Mesure <b>sans contact</b>.<br>1. Tout objet au-dessus du zéro absolu émet de l'infrarouge.<br>2. Plus il est chaud, plus il en émet.<br>3. Une lentille concentre ce rayonnement sur un capteur qui le change en signal électrique.<br>4. L'appareil traite le signal et affiche la température." }
    ],
    questions: [
      { q: "25 °C en kelvins :", o: ["298,15 K", "248,15 K", "77 K", "25 K"], a: 0, e: "K = °C + 273,15 = 25 + 273,15 = 298,15 K." },
      { q: "100 °F en degrés Celsius :", o: ["212 °C", "37,8 °C", "68 °C", "55,6 °C"], a: 1, e: "°C = 5/9 (°F − 32) = 5/9 × 68 = 37,8 °C." },
      { q: "300 K en degrés Rankine :", o: ["540 °R", "759,67 °R", "166,7 °R", "300 °R"], a: 0, e: "°R = 9/5 × K = 1,8 × 300 = 540 °R." },
      { q: "Le point triple de l'eau est à :", o: ["0 °C et 101 325 Pa", "0,01 °C et 611,657 Pa", "100 °C et 611,657 Pa", "−273,15 °C et 0 Pa"], a: 1, e: "Le cours donne 0,01 °C (273,16 K) et 611,657 Pa." },
      { q: "Thermomètre à pression constante : V<sub>1</sub> = 2 L à T<sub>1</sub> = 300 K. Au contact du milieu, V<sub>2</sub> = 2,5 L. T<sub>2</sub> vaut :", o: ["240 K", "375 K", "302,5 K", "600 K"], a: 1, e: "T<sub>2</sub> = T<sub>1</sub> × V<sub>2</sub>/V<sub>1</sub> = 300 × 2,5/2 = 375 K." },
      { q: "Volume constant : P<sub>1</sub> = 100 kPa à 300 K. À 360 K, la pression devient :", o: ["83,3 kPa", "160 kPa", "120 kPa", "100 kPa"], a: 2, e: "P<sub>2</sub> = P<sub>1</sub> × T<sub>2</sub>/T<sub>1</sub> = 100 × 360/300 = 120 kPa." },
      { q: "Sonde platine : R<sub>0</sub> = 100 Ω à 0 °C, α = 0,00392 °C⁻¹. À 100 °C, R vaut :", o: ["100,39 Ω", "139,2 Ω", "392 Ω", "60,8 Ω"], a: 1, e: "R = 100 × (1 + 0,00392 × 100) = 100 × 1,392 = 139,2 Ω." },
      { q: "La même sonde (R<sub>0</sub> = 100 Ω, α = 0,00392) indique 119,6 Ω. La température est :", o: ["19,6 °C", "50 °C", "76,8 °C", "5 °C"], a: 1, e: "T − T<sub>0</sub> = (119,6/100 − 1)/0,00392 = 0,196/0,00392 = 50 °C." },
      { q: "Pour une thermistance CTN (NTC), quand la température monte :", o: ["La résistance monte", "La résistance baisse", "La résistance ne change pas", "Elle produit une tension"], a: 1, e: "NTC = coefficient de température négatif : la résistance baisse." },
      { q: "Thermocouple : S = 40 µV/°C, jonction chaude à 200 °C, froide à 0 °C. La tension vaut :", o: ["8 mV", "0,8 mV", "80 mV", "5 mV"], a: 0, e: "V = S (T<sub>h</sub> − T<sub>c</sub>) = 40×10⁻⁶ × 200 = 0,008 V = 8 mV." },
      { q: "Un thermocouple donne 2 mV entre T<sub>1</sub> et T<sub>2</sub>, et 3 mV entre T<sub>2</sub> et T<sub>3</sub>. Entre T<sub>1</sub> et T<sub>3</sub> :", o: ["1 mV", "6 mV", "5 mV", "2,5 mV"], a: 2, e: "Loi des températures intermédiaires : U<sub>3</sub> = U<sub>1</sub> + U<sub>2</sub> = 5 mV." },
      { q: "Un thermocouple fait de deux fils du même métal donne :", o: ["Une tension double", "Aucune tension", "Une tension négative", "Une tension constante"], a: 1, e: "Deux métaux identiques ont le même coefficient Seebeck : S<sub>A</sub> − S<sub>B</sub> = 0." },
      { q: "Quel thermomètre mesure sans toucher l'objet ?", o: ["Le RTD", "Le thermocouple", "Le thermomètre infrarouge", "Le bilame"], a: 2, e: "Le thermomètre IR capte le rayonnement infrarouge émis par l'objet : pas de contact." },
      { q: "Bilame : L<sub>0</sub> = 0,1 m, α<sub>1</sub> = 17×10⁻⁶ °C⁻¹, α<sub>2</sub> = 12×10⁻⁶ °C⁻¹, ΔT = 100 °C. ΔL vaut :", o: ["0,05 mm", "0,5 mm", "2,9 mm", "0,005 mm"], a: 0, e: "ΔL = 0,1 × (17 − 12)×10⁻⁶ × 100 = 5×10⁻⁵ m = 0,05 mm." },
      { type: "pb", q: "Thermistance CTN : R<sub>0</sub> = 10 kΩ à 25 °C, β = 3500 K. Trouve sa résistance à 50 °C.", steps: [
          "Températures en kelvins : T<sub>0</sub> = 25 + 273,15 = 298,15 K ; T = 50 + 273,15 = 323,15 K.",
          "1/T − 1/T<sub>0</sub> = 0,0030945 − 0,0033540 = −0,00025948 K⁻¹.",
          "β × (1/T − 1/T<sub>0</sub>) = 3500 × (−0,00025948) = −0,9082.",
          "e<sup>−0,9082</sup> = 0,4033, donc R = 10 × 0,4033 = <b>4,03 kΩ</b>."
        ], ans: "R(50 °C) ≈ 4,03 kΩ", check: "La température monte et la résistance baisse : c'est bien une CTN. ✔" },
      { type: "pb", q: "Thermomètre à gaz à volume constant. À T<sub>1</sub> = 293 K, les deux niveaux de mercure sont égaux et P<sub>1</sub> = P<sub>atm</sub> = 101 325 Pa. Dans le milieu à mesurer, le mercure côté air monte de h = 5 cm (ρ = 13 600 kg/m³, g = 9,81 m/s²). Trouve T<sub>2</sub>.", steps: [
          "Le niveau monte côté air : le gaz a chauffé, donc P<sub>2</sub> = P<sub>atm</sub> + ρgh.",
          "ρgh = 13 600 × 9,81 × 0,05 = 6670,8 Pa, donc P<sub>2</sub> = 101 325 + 6670,8 = 107 995,8 Pa.",
          "Volume constant : T<sub>2</sub> = T<sub>1</sub> × P<sub>2</sub>/P<sub>1</sub> = 293 × 107 995,8/101 325 = 293 × 1,0658.",
          "T<sub>2</sub> = <b>312,3 K</b>, soit environ 39,1 °C."
        ], ans: "T<sub>2</sub> ≈ 312,3 K (≈ 39,1 °C)", check: "P<sub>2</sub> &gt; P<sub>atm</sub> et T<sub>2</sub> &gt; T<sub>1</sub> : cohérent avec le cas « la température monte ». ✔" }
    ]
  },

  /* ---------------- CHAPITRE 7 ---------------- */
  {
    id: "ch7",
    title: "Ch. 7 · Pression et débit",
    cards: [
      { t: "La pression", b: "Force exercée <b>perpendiculairement</b> sur une surface, par unité de surface.", f: `P = ${fr("F","A")}`, ex: "1 Pa = 1 N/m² ; 1 bar = 10⁵ Pa ; 1 atm = 101 325 Pa." },
      { t: "Trois pressions", b: "<b>Absolue</b> (P<sub>abs</sub>) : mesurée par rapport au <b>vide parfait</b>.<br><b>Effective ou relative</b> (gauge, P<sub>eff</sub>) : mesurée par rapport à la pression <b>atmosphérique</b>.<br><b>Atmosphérique</b> (P<sub>atm</sub>) : celle de l'air autour de nous.", f: "P<sub>abs</sub> = P<sub>atm</sub> + P<sub>eff</sub> (au-dessus de P<sub>atm</sub>) &nbsp; P<sub>abs</sub> = P<sub>atm</sub> − P<sub>eff</sub> (en dessous)" },
      { t: "Manomètre en U (manometer)", b: "Mesure la pression d'un gaz ou d'un liquide par l'<b>écart de hauteur</b> entre deux colonnes de liquide.<br>P<sub>1</sub> = P<sub>2</sub> : niveaux égaux.<br>Le côté où la pression est plus forte pousse le liquide vers le bas ; il monte de l'autre côté.", f: "ΔP = ρ · g · h", ex: "ρ : masse volumique du liquide du manomètre ; g = 9,81 m/s² ; h : écart des niveaux (m)." },
      { t: "Baromètre (barometer)", b: "Mesure la pression <b>atmosphérique</b>. L'air pousse sur le réservoir ; cette pression est équilibrée par une colonne de mercure ; sa hauteur donne P<sub>atm</sub>.<br>En haut du tube : le <b>vide de Torricelli</b>, avec très peu de vapeur de mercure.", f: "P<sub>atm</sub> = ρ · g · h", ex: "Mercure : ρ = 13 600 kg/m³. Une échelle 0–800 mmHg couvre environ 0 à 106,7 kPa." },
      { t: "Tube de Bourdon (Bourdon gauge)", b: "Un tube métallique <b>courbé</b>. Quand la pression monte, il tend à se <b>redresser</b> ; un mécanisme transmet ce mouvement à l'aiguille.<br>Il mesure la pression <b>relative</b> : à la pression atmosphérique (101,3 kPa), l'aiguille indique 0 kPa.", f: "P = K · Δx", ex: "Δx : déplacement du tube (m) ; K : constante d'étalonnage (Pa/m)." },
      { t: "Manomètre à soufflet (bellows gauge)", b: "Une chambre métallique <b>plissée</b>. Elle s'allonge quand la pression monte et se contracte quand elle baisse ; le mouvement fait tourner l'aiguille. Même formule P = K·Δx que le Bourdon.<br>Le <b>soufflet différentiel</b> mesure la différence P<sub>1</sub> − P<sub>2</sub> entre deux pressions, et non par rapport à l'air." },
      { t: "Manomètre à membrane (diaphragm)", b: "Une membrane métallique souple se <b>déforme</b> sous la pression ; ce mouvement déplace l'aiguille sur une échelle graduée. Selon sa conception, il mesure une pression ou une <b>différence</b> de pressions." },
      { t: "Altimètre (altimeter)", b: "Mesure l'altitude au-dessus du niveau de la mer à partir de la pression. Plus on monte, plus la pression <b>baisse</b> : la capsule scellée se <b>dilate</b> (elle se comprime quand la pression monte) et fait bouger l'aiguille.", f: `P = P<sub>0</sub> · e<sup>−Mgh/RT</sup>`, ex: "P<sub>0</sub> = 101,325 kPa ; M = 0,029 kg/mol (air) ; R = 8,314 J/(mol·K) ; T en kelvins ; h : altitude (m)." },
      { t: "Le débit (flow)", b: "Le mouvement d'un fluide dans un tuyau ou un canal au cours du temps.<br><b>Débit volumique</b> Q : volume qui passe par seconde (m³/s).<br><b>Débit massique</b> ṁ : masse qui passe par seconde (kg/s).", f: `Q = ${fr("V","t")} = A · v` },
      { t: "Attention : débit massique ou volumique", b: "La slide « Flow » associe Q (m³/s) au « débit massique » et ṁ (kg/s) au « débit volumique ». C'est inversé : Q en m³/s est le <b>débit volumique</b>, ṁ en kg/s est le <b>débit massique</b>." },
      { t: "Équation de Bernoulli", b: "L'énergie mécanique d'un fluide = pression + cinétique + potentielle. Par unité de volume, elle reste <b>constante</b> le long d'une ligne de courant.<br>Hypothèses : écoulement <b>permanent</b>, fluide <b>incompressible</b>, viscosité <b>négligeable</b>.", f: `P + ${fr("1","2")}ρv² + ρgh = constante` },
      { t: "Équation de continuité", b: "Conservation de la masse : la masse qui entre = la masse qui sort. Pour un fluide incompressible, cela donne A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>.<br>Tuyau plus <b>étroit</b> → vitesse plus <b>grande</b> ; plus large → vitesse plus petite.", f: "A<sub>1</sub> · v<sub>1</sub> = A<sub>2</sub> · v<sub>2</sub>" },
      { t: "Bernoulli + continuité (tuyau horizontal)", b: "Avec h<sub>1</sub> = h<sub>2</sub>, Bernoulli donne la chute de pression. Avec la continuité : section plus petite → vitesse plus grande → pression plus <b>basse</b>.", f: `P<sub>1</sub> − P<sub>2</sub> = ${fr("1","2")}ρ(v<sub>2</sub>² − v<sub>1</sub>²)`, ex: "A<sub>2</sub> &lt; A<sub>1</sub> ⇒ v<sub>2</sub> &gt; v<sub>1</sub> ⇒ P<sub>2</sub> &lt; P<sub>1</sub>." },
      { t: "Venturimètre (venturimeter)", b: "Mesure le débit par la <b>différence de pression</b> entre la section normale (1) et le col étroit (2).", f: `Q = A<sub>2</sub> · ${sq(fr("2(P<sub>1</sub> − P<sub>2</sub>)","ρ[1 − (A<sub>2</sub>/A<sub>1</sub>)²]"))}` },
      { t: "Compteur à palettes (vane flow meter)", b: "Le fluide fait tourner des palettes ; un capteur compte les tours par seconde. Un tour = une rotation complète (360°).", f: `Q = K · f &nbsp;&nbsp; f = ${fr("N","t")}`, ex: "K : facteur d'étalonnage (m³/tour) ; N : nombre de tours ; f : fréquence de rotation (tours/s)." },
      { t: "Débitmètre à cible (target flow meter)", b: "Le fluide pousse sur un <b>disque</b> placé dans le tuyau. Un capteur mesure cette force ; plus le débit est grand, plus la force est grande.", f: `F = ${fr("1","2")}C<sub>d</sub>ρA<sub>t</sub>v² &nbsp;&nbsp; v = ${sq(fr("2F","C<sub>d</sub>ρA<sub>t</sub>"))} &nbsp;&nbsp; Q = A<sub>p</sub> · v`, ex: "C<sub>d</sub> : coefficient de traînée (sans unité) ; A<sub>t</sub> : surface du disque ; A<sub>p</sub> : section du tuyau." },
      { t: "Rotamètre (rotameter)", b: "Un <b>flotteur</b> dans un tube vertical <b>conique</b>. Le fluide entre par le bas et pousse le flotteur vers le haut ; il s'arrête quand la force vers le haut <b>équilibre son poids</b>. Sa position sur l'échelle donne le débit." },
      { t: "Débitmètre à ultrasons (ultrasonic)", b: "Deux capteurs envoient et reçoivent des ultrasons à travers le fluide. Dans le sens du courant (aval), l'onde va plus vite (t<sub>1</sub>) ; à contre-courant (amont), plus lentement (t<sub>2</sub>). La différence donne la vitesse, puis le débit.", f: `v = ${fr("L","2 cos θ")} (${fr("1","t<sub>1</sub>")} − ${fr("1","t<sub>2</sub>")}) &nbsp;&nbsp; Q = A · v`, ex: "L : distance parcourue par l'onde ; θ : angle entre le trajet et l'axe du tuyau." }
    ],
    questions: [
      { q: "2 bar en pascals :", o: ["2000 Pa", "200 000 Pa", "202 650 Pa", "20 000 Pa"], a: 1, e: "1 bar = 10⁵ Pa, donc 2 bar = 2×10⁵ = 200 000 Pa." },
      { q: "Un manomètre indique une pression relative de 150 kPa, avec P<sub>atm</sub> = 101,3 kPa. La pression absolue est :", o: ["48,7 kPa", "150 kPa", "251,3 kPa", "101,3 kPa"], a: 2, e: "P<sub>abs</sub> = P<sub>atm</sub> + P<sub>eff</sub> = 101,3 + 150 = 251,3 kPa." },
      { q: "Manomètre en U à eau (ρ = 1000 kg/m³), écart h = 20 cm. ΔP vaut :", o: ["196,2 Pa", "1962 Pa", "19 620 Pa", "200 Pa"], a: 1, e: "ΔP = ρgh = 1000 × 9,81 × 0,2 = 1962 Pa." },
      { q: "Baromètre à mercure (ρ = 13 600 kg/m³) : la colonne mesure 760 mm. P<sub>atm</sub> ≈", o: ["101,4 kPa", "10,1 kPa", "1014 kPa", "76 kPa"], a: 0, e: "P = ρgh = 13 600 × 9,81 × 0,76 ≈ 101 396 Pa ≈ 101,4 kPa." },
      { q: "Un tube de Bourdon à l'air libre (101,3 kPa) indique :", o: ["101,3 kPa", "0 kPa", "1 atm", "−101,3 kPa"], a: 1, e: "Il mesure la pression relative (par rapport à l'atmosphère) : 0 kPa à l'air libre." },
      { q: "Quel appareil mesure la différence entre deux pressions P<sub>1</sub> et P<sub>2</sub> ?", o: ["Le baromètre", "Le soufflet différentiel", "Le rotamètre", "L'altimètre"], a: 1, e: "Le soufflet différentiel compare P<sub>1</sub> et P<sub>2</sub> au lieu de comparer à l'atmosphère." },
      { q: "Un avion monte. Dans l'altimètre, la capsule scellée :", o: ["Se comprime, car la pression monte", "Se dilate, car la pression baisse", "Ne bouge pas", "Se remplit d'air"], a: 1, e: "La pression baisse avec l'altitude, donc la capsule se dilate et fait tourner l'aiguille." },
      { q: "A<sub>1</sub> = 0,02 m², v<sub>1</sub> = 2 m/s. Au rétrécissement A<sub>2</sub> = 0,005 m², la vitesse v<sub>2</sub> vaut :", o: ["0,5 m/s", "4 m/s", "8 m/s", "2 m/s"], a: 2, e: "Continuité : v<sub>2</sub> = A<sub>1</sub>v<sub>1</sub>/A<sub>2</sub> = 0,02 × 2/0,005 = 8 m/s." },
      { q: "Dans un tuyau horizontal qui se rétrécit, au rétrécissement :", o: ["La vitesse et la pression montent", "La vitesse monte et la pression baisse", "La vitesse baisse et la pression monte", "Rien ne change"], a: 1, e: "A<sub>2</sub> &lt; A<sub>1</sub> ⇒ v<sub>2</sub> &gt; v<sub>1</sub> ⇒ P<sub>2</sub> &lt; P<sub>1</sub>." },
      { q: "Compteur à palettes : K = 0,002 m³/tour, 300 tours en 60 s. Le débit Q vaut :", o: ["0,6 m³/s", "0,01 m³/s", "0,1 m³/s", "5 m³/s"], a: 1, e: "f = N/t = 300/60 = 5 tours/s ; Q = K·f = 0,002 × 5 = 0,01 m³/s." },
      { q: "Le flotteur d'un rotamètre s'arrête quand :", o: ["Il touche le haut du tube", "La force du fluide vers le haut équilibre son poids", "Le débit devient nul", "La pression est atmosphérique"], a: 1, e: "C'est l'équilibre des forces qui fixe sa position, lue sur l'échelle." },
      { q: "Débitmètre à ultrasons : quelle onde arrive le plus vite ?", o: ["Celle à contre-courant (t<sub>2</sub>)", "Celle dans le sens du courant (t<sub>1</sub>)", "Les deux en même temps", "Ça dépend du tuyau"], a: 1, e: "Le fluide aide l'onde dans le sens du courant : t<sub>1</sub> &lt; t<sub>2</sub>, donc 1/t<sub>1</sub> − 1/t<sub>2</sub> &gt; 0." },
      { q: "L'unité du débit massique ṁ est :", o: ["m³/s", "kg/s", "Pa", "m/s"], a: 1, e: "Débit massique = masse par seconde : kg/s. Le débit volumique Q est en m³/s." },
      { q: "Quelle hypothèse ne fait PAS partie de l'équation de Bernoulli du cours ?", o: ["Écoulement permanent", "Fluide incompressible", "Viscosité négligeable", "Fluide très visqueux"], a: 3, e: "Bernoulli suppose une viscosité négligeable (pas de pertes par frottement)." },
      { type: "pb", q: "Venturimètre à eau (ρ = 1000 kg/m³) : A<sub>1</sub> = 0,01 m², A<sub>2</sub> = 0,005 m², P<sub>1</sub> − P<sub>2</sub> = 15 000 Pa. Trouve v<sub>2</sub>, v<sub>1</sub> et le débit Q.", steps: [
          "(A<sub>2</sub>/A<sub>1</sub>)² = (0,5)² = 0,25, donc 1 − 0,25 = 0,75.",
          "v<sub>2</sub> = √(2(P<sub>1</sub> − P<sub>2</sub>) / (ρ × 0,75)) = √(30 000/750) = √40 = <b>6,32 m/s</b>.",
          "Continuité : v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>/A<sub>1</sub> = 0,5 × 6,32 = <b>3,16 m/s</b>.",
          "Q = A<sub>2</sub> · v<sub>2</sub> = 0,005 × 6,32 = <b>0,0316 m³/s</b>."
        ], ans: "v<sub>2</sub> ≈ 6,32 m/s ; v<sub>1</sub> ≈ 3,16 m/s ; Q ≈ 0,0316 m³/s (31,6 L/s)", check: "½ρ(v<sub>2</sub>² − v<sub>1</sub>²) = 500 × (40 − 10) = 15 000 Pa = P<sub>1</sub> − P<sub>2</sub>. ✔" },
      { type: "pb", q: "Débitmètre à cible : le capteur mesure F = 4,8 N. Eau ρ = 1000 kg/m³, C<sub>d</sub> = 1,2, disque A<sub>t</sub> = 0,002 m², tuyau A<sub>p</sub> = 0,008 m². Trouve la vitesse v et le débit Q.", steps: [
          "v = √(2F / (C<sub>d</sub> ρ A<sub>t</sub>)).",
          "C<sub>d</sub> ρ A<sub>t</sub> = 1,2 × 1000 × 0,002 = 2,4.",
          "v = √(2 × 4,8/2,4) = √4 = <b>2 m/s</b>.",
          "Q = A<sub>p</sub> · v = 0,008 × 2 = <b>0,016 m³/s</b>."
        ], ans: "v = 2 m/s ; Q = 0,016 m³/s", check: "F = ½ × 1,2 × 1000 × 0,002 × 2² = 4,8 N. ✔" },
      { type: "pb", q: "Débitmètre à ultrasons : L = 0,2 m, θ = 60°, t<sub>1</sub> = 1/7405 s (aval) et t<sub>2</sub> = 1/7395 s (amont). Section du tuyau A = 0,01 m². Trouve v puis Q.", steps: [
          "1/t<sub>1</sub> − 1/t<sub>2</sub> = 7405 − 7395 = 10 s⁻¹.",
          "cos 60° = 0,5, donc L/(2 cos θ) = 0,2/(2 × 0,5) = 0,2 m.",
          "v = 0,2 × 10 = <b>2 m/s</b>.",
          "Q = A · v = 0,01 × 2 = <b>0,02 m³/s</b>."
        ], ans: "v = 2 m/s ; Q = 0,02 m³/s" },
      { type: "pb", q: "Altimètre : formule barométrique avec P<sub>0</sub> = 101,325 kPa, M = 0,029 kg/mol, g = 9,81 m/s², R = 8,314 J/(mol·K), T = 288 K. Quelle pression lit-on à h = 1000 m ?", steps: [
          "Numérateur : M·g·h = 0,029 × 9,81 × 1000 = 284,49.",
          "Dénominateur : R·T = 8,314 × 288 = 2394,43.",
          "Exposant : −284,49/2394,43 = −0,1188, et e<sup>−0,1188</sup> = 0,888.",
          "P = 101,325 × 0,888 = <b>89,97 kPa</b>."
        ], ans: "P ≈ 90,0 kPa à 1000 m", check: "P &lt; P<sub>0</sub> : la pression baisse bien quand on monte. ✔" }
    ]
  }
  ]
});
