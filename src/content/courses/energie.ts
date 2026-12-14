/* Introduction to energy system — Hamda Abdi Atteyeh, ING 3, Université de Djibouti
   Source : slides Chapitre 04 (énergies renouvelables), Chapitre 05 parties 1 et 2 (énergie solaire,
   cellules et systèmes PV) et Chapitre 06 (énergie éolienne), plus le sujet de l'examen final (exercices 1 et 2).
   Contenu en français, termes anglais du cours entre parenthèses.
   Les équations des slides sont des images : on donne leur forme standard. Corrections signalées dans les cartes « Attention ». */
import { fr } from '../markup';
import { defineCourse } from '../types';

export const energie = defineCourse({
  id: "energie",
  name: "Systèmes énergétiques",
  short: "Énergie",
  mood: "coral",
  icon: "physics",
  description: "Introduction to energy system · Hamda Abdi Atteyeh · chapitres 4 à 6",
  chapters: [

  /* ---------------- CHAPITRE 4 ---------------- */
  {
    id: "ch4",
    title: "Ch. 4 · Énergies renouvelables",
    cards: [
      { t: "Énergie renouvelable : la définition", b: "Toute énergie venant du soleil, de sources géophysiques ou biologiques, <b>renouvelée par des processus naturels</b> à un rythme égal ou supérieur à son utilisation (Verbruggen et al., 2011).<br>Six familles : <b>biomasse</b>, <b>hydraulique</b>, <b>solaire</b>, <b>éolien</b>, <b>géothermie</b>, <b>énergies marines</b> (marée, vagues, courants, thermique)." },
      { t: "Les vecteurs d'énergie (energy carriers)", b: "Un vecteur <b>ne produit pas</b> d'énergie : il en <b>contient</b>.<br><b>Primaire</b> : pas encore converti (vent, soleil, charbon, pétrole brut, biomasse).<br><b>Secondaire</b> : primaire transformé en forme transportable (électricité, essence, diesel).<br><b>Final</b> : ce que le consommateur achète et reçoit.<br><b>Énergie utile</b> : après la dernière conversion, ce qui sert vraiment (chauffage, lumière).", ex: "Charbon (primaire) → centrale → électricité (secondaire) → prise (finale) → lumière de la lampe (utile)." },
      { t: "Cinq avantages des renouvelables", b: "1. <b>Sécurité</b> d'approvisionnement, prix des combustibles plus bas à long terme.<br>2. <b>Indépendance</b> : moins de combustibles importés.<br>3. <b>Environnement et santé</b> : moins de pollution et de gaz à effet de serre.<br>4. <b>Économie</b> : nouveaux emplois locaux, surtout en zone rurale.<br>5. <b>Préserver l'avenir</b> : garder les fossiles pour d'autres usages et les générations futures." },
      { t: "Trois limites des renouvelables", b: "1. <b>Beaucoup d'espace</b> : faible densité d'énergie par surface (J/m²), concurrence avec l'agriculture et la nature.<br>2. <b>Coût initial élevé</b> : le combustible est gratuit, mais l'installation coûte cher.<br>3. <b>Pas disponible jour et nuit</b> : dépend de la météo." },
      { t: "Durabilité (sustainability)", b: "« Répondre aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs » (Brundtland, 1987).<br>Trois piliers : <b>énergie</b>, <b>environnement</b>, <b>économie</b>.<br>Pourquoi les renouvelables : ressources fossiles limitées, sécurité d'approvisionnement, consommation mondiale en hausse.", ex: "L'EIA prévoit environ +50 % de consommation mondiale d'énergie d'ici 2050, tirée par les renouvelables." },
      { t: "Centrale hydroélectrique", b: "L'eau stockée en hauteur (<b>réservoir</b>) descend par des conduites forcées (<b>penstocks</b>).<br>Énergie <b>potentielle</b> → <b>cinétique</b> (eau qui coule) → <b>mécanique</b> (turbine) → <b>électrique</b> (alternateur).", ex: "La Chine a plus de 390,9 GW installés : 29 % de l'hydraulique mondiale. L'hydraulique progresse peu depuis 2010 : la plupart des bons sites sont déjà pris." },
      { t: "Trois turbines hydrauliques", b: "<b>Pelton</b> : jets d'eau très rapides (50 à 100 m/s) sur des augets. Hautes chutes : 300 à 1 500 m. Jusqu'à 90 %.<br><b>Francis</b> : la plus courante. Chutes moyennes : 40 à 600 m, 75 à 1 000 tr/min, 90 %.<br><b>Kaplan</b> : Francis à <b>pales réglables</b>. Basses chutes : 10 à 70 m, 69,2 à 429 tr/min, plus de 90 %.", ex: "Moyen mnémotechnique : Pelton = Plus haut, Kaplan = Kourte chute, Francis au milieu." },
      { t: "Trois façons d'utiliser le soleil", b: "<b>CSP</b> (concentrating solar power) : des <b>miroirs</b> concentrent la lumière sur un récepteur ; le fluide chauffé fait tourner une turbine. Le <b>sel fondu</b> transporte et <b>stocke</b> la chaleur (290 à 565 °C) : on produit même sans soleil.<br><b>Capteur solaire</b> (solar collector) : absorbe le rayonnement et le change en <b>chaleur</b> (eau chaude).<br><b>Photovoltaïque</b> (PV) : change directement la lumière en <b>électricité</b>, avec du silicium." },
      { t: "Éolien et biomasse", b: "<b>Éolien</b> : l'éolienne change l'énergie cinétique de l'air en électricité.<br><b>Biomasse</b> : matière organique (plantes, déchets animaux). La plante absorbe du CO₂ en poussant et le rend en brûlant : <b>cycle du carbone fermé</b> (closed-loop).", ex: "On coupe un arbre de 10 ans, on le brûle, on en replante un autre qui réabsorbe le carbone." },
      { t: "Géothermie", b: "La <b>chaleur de la croûte terrestre</b>, venant de la formation de la planète et de la désintégration radioactive. À la limite noyau–manteau : plus de 4 000 °C.<br>Un projet commercial passe par <b>7 phases</b> avant l'exploitation et dure environ <b>7 ans</b>." },
      { t: "Énergies marines", b: "<b>Marée</b> (tidal) : montée et descente des eaux dues à l'attraction de la Lune et du Soleil ; utile là où l'eau passe dans un étranglement.<br><b>Vagues</b> (wave) : des convertisseurs (WECs) captent l'énergie cinétique et potentielle des vagues.<br><b>Thermique</b> (OTEC) : écart de température entre surface et profondeur." },
      { t: "OTEC pas à pas", b: "1. L'eau chaude de surface (25 à 30 °C) passe dans l'<b>évaporateur</b>.<br>2. Elle fait bouillir l'<b>ammoniac</b> (bout à −33 °C).<br>3. La vapeur fait tourner la turbine et l'alternateur.<br>4. L'eau froide des profondeurs (5 à 10 °C) refroidit le <b>condenseur</b> : l'ammoniac redevient liquide." }
    ],
    questions: [
      { q: "L'électricité produite dans une centrale à charbon est un vecteur :", o: ["Primaire", "Secondaire", "Utile", "Renouvelable"], a: 1, e: "Elle vient de la conversion d'un vecteur primaire (le charbon) en forme transportable : vecteur secondaire." },
      { q: "La lumière d'une lampe dans un salon, c'est :", o: ["De l'énergie primaire", "Un vecteur final", "De l'énergie utile", "Un vecteur secondaire"], a: 2, e: "L'énergie utile est celle qui répond au besoin, après la dernière conversion." },
      { q: "Une chute d'eau de 800 m demande plutôt une turbine :", o: ["Kaplan", "Francis", "Pelton", "Éolienne"], a: 2, e: "Pelton : hautes chutes de 300 à 1 500 m. Francis s'arrête à 600 m, Kaplan à 70 m." },
      { q: "Une rivière avec une chute de 20 m : quelle turbine ?", o: ["Pelton", "Kaplan", "Francis", "Aucune"], a: 1, e: "Kaplan : basses chutes de 10 à 70 m, grâce à ses pales réglables." },
      { q: "Dans une centrale CSP, le sel fondu sert à :", o: ["Refroidir les miroirs", "Transporter et stocker la chaleur", "Produire de l'électricité directement", "Nettoyer les panneaux"], a: 1, e: "Il stocke beaucoup de chaleur (290 à 565 °C) : la centrale produit même après le coucher du soleil." },
      { q: "Pourquoi la biomasse a un cycle du carbone fermé ?", o: ["Elle ne rejette aucun CO₂", "Les plantes réabsorbent le CO₂ rejeté en brûlant", "Elle stocke le CO₂ sous terre", "Elle utilise de l'ammoniac"], a: 1, e: "Le CO₂ rejeté par la combustion est repris par les nouvelles plantes en peu de temps." },
      { q: "Dans un système OTEC, le fluide de travail est souvent :", o: ["L'eau de mer", "L'ammoniac", "Le sel fondu", "L'hydrogène"], a: 1, e: "L'ammoniac bout à −33 °C : l'eau de surface (25 à 30 °C) suffit à le vaporiser." },
      { q: "Laquelle n'est PAS une limite des renouvelables d'après le cours ?", o: ["Besoin de beaucoup d'espace", "Coût initial élevé", "Dépend de la météo", "Combustible très cher"], a: 3, e: "Au contraire : le combustible (soleil, vent, eau) est souvent gratuit. C'est l'installation qui coûte." },
      { q: "La définition de la durabilité vient de :", o: ["Verbruggen, 2011", "Brundtland, 1987", "Betz, 1919", "L'EIA, 2050"], a: 1, e: "Rapport Brundtland, 1987 : répondre aux besoins du présent sans compromettre ceux des générations futures." },
      { q: "Ordre des conversions dans une centrale hydroélectrique :", o: ["Cinétique → potentielle → électrique → mécanique", "Potentielle → cinétique → mécanique → électrique", "Mécanique → potentielle → cinétique → électrique", "Électrique → mécanique → cinétique → potentielle"], a: 1, e: "L'eau en hauteur (potentielle) coule (cinétique), fait tourner la turbine (mécanique) puis l'alternateur (électrique)." },
      { type: "pb", q: "Choisir la turbine. Trois sites : A, chute de 25 m ; B, chute de 250 m ; C, chute de 1 000 m. Pour chacun, donne la turbine du cours et une raison.", steps: [
          "On compare chaque chute aux plages du cours : Kaplan 10 à 70 m, Francis 40 à 600 m, Pelton 300 à 1 500 m.",
          "Site A (25 m) : seule <b>Kaplan</b> couvre cette basse chute ; ses pales réglables gardent un bon rendement (plus de 90 %).",
          "Site B (250 m) : seule <b>Francis</b> couvre 250 m (Pelton commence à 300 m).",
          "Site C (1 000 m) : seule <b>Pelton</b> va jusqu'à 1 500 m ; l'eau arrive en jets très rapides sur les augets."
        ], ans: "A : Kaplan ; B : Francis ; C : Pelton", check: "Chaque chute tombe dans une seule plage du cours. ✔" }
    ]
  },

  /* ---------------- CHAPITRE 5, PARTIE 1 ---------------- */
  {
    id: "ch5",
    title: "Ch. 5 · Le soleil et la cellule solaire",
    cards: [
      { t: "D'où vient l'énergie du soleil ?", b: "De la <b>fusion nucléaire</b> : le soleil change environ 620 millions de tonnes d'hydrogène en hélium <b>chaque seconde</b>.<br>Au cœur : 15,7 millions de K et une pression énorme ; la gravité en surface vaut 274 m/s²." },
      { t: "La lumière comme onde", b: "Le soleil émet un <b>spectre</b> d'ondes électromagnétiques, des rayons X (environ 2 nm) aux ondes radio (environ 10 m). Plus la longueur d'onde λ est courte, plus la fréquence f est grande.", f: "c = λ · f", ex: "c = 3×10⁸ m/s. La lumière met environ 8 minutes pour faire les 150 millions de km jusqu'à la Terre." },
      { t: "La lumière comme particule : le photon", b: "Einstein (1905) : la lumière est faite de <b>photons</b>, des paquets d'énergie. C'est la <b>dualité onde-particule</b>.<br>Un photon <b>bleu</b> (λ courte) porte plus d'énergie qu'un photon <b>rouge</b>.", f: `E = h · f = ${fr("h · c","λ")}`, ex: "h = 6,626×10⁻³⁴ J·s (constante de Planck)." },
      { t: "Éclairement (irradiance)", b: "La <b>puissance</b> solaire reçue par unité de surface, en <b>W/m²</b>.<br>À la surface du soleil : environ 63 MW/m².<br>Hors atmosphère (constante solaire) : environ <b>1 370 W/m²</b>.<br>Au sol, ciel clair, à midi : environ <b>1 000 W/m²</b>." },
      { t: "Irradiation (irradiation)", b: "L'<b>énergie</b> reçue par unité de surface pendant une durée : l'éclairement cumulé dans le temps. Unité : <b>kWh/m²</b> (souvent par jour).", f: "H = G × t", ex: "5,5 kWh/m²/jour = l'équivalent de 1 000 W/m² pendant 5,5 heures (5,5 « heures de plein soleil »)." },
      { t: "Isolant, conducteur, semi-conducteur", b: "Tout dépend de la <b>bande interdite</b> (band gap) entre la bande de valence et la bande de conduction.<br><b>Conducteur</b> : pas de bande interdite.<br><b>Isolant</b> : bande interdite très large.<br><b>Semi-conducteur</b> : bande interdite faible (silicium : environ 1,1 eV) ; un apport d'énergie suffit à libérer des électrons." },
      { t: "Silicium intrinsèque et dopage", b: "<b>Intrinsèque</b> : silicium pur, peu conducteur.<br><b>Extrinsèque</b> : silicium <b>dopé</b>, on y ajoute un peu d'atomes étrangers pour changer sa conduction." },
      { t: "Type N et type P", b: "<b>Type N</b> : dopé au <b>phosphore</b> (groupe V, 5 électrons de valence). L'électron en trop est libre : atome <b>donneur</b>.<br><b>Type P</b> : dopé au <b>bore</b> (ou gallium, indium, aluminium : 3 électrons de valence). Il manque un électron : un <b>trou</b> ; atome <b>accepteur</b>." },
      { t: "La jonction PN", b: "On colle un silicium N et un silicium P. Près de la frontière, électrons et trous se recombinent : il se forme une <b>zone de déplétion</b> (depletion region) avec un <b>champ électrique</b> et une <b>barrière de potentiel</b>." },
      { t: "L'effet photovoltaïque", b: "1. Un photon assez énergétique arrive dans la cellule.<br>2. Il libère un électron : une paire <b>électron-trou</b>.<br>3. Le champ de la jonction pousse l'électron vers N et le trou vers P.<br>4. Un circuit extérieur relie les deux faces : un <b>courant continu</b> circule." },
      { t: "Cellule, module, champ", b: "<b>Cellule</b> (cell) → plusieurs cellules forment un <b>module</b> (panneau) → plusieurs modules forment un <b>champ</b> (array).", ex: "Dans un panneau : cadre, verre trempé, cellules, rubans (bus), boîte de jonction, plaque signalétique ; protection prévue pour environ 30 ans d'intempéries." }
    ],
    questions: [
      { q: "Quel photon porte le plus d'énergie ?", o: ["Rouge", "Infrarouge", "Bleu", "Onde radio"], a: 2, e: "E = hc/λ : plus λ est courte, plus E est grande. Le bleu a une λ plus courte que le rouge." },
      { q: "L'éclairement solaire se mesure en :", o: ["kWh/m²", "W/m²", "J", "eV"], a: 1, e: "L'éclairement est une puissance par surface : W/m². Le kWh/m² est l'irradiation (une énergie par surface)." },
      { q: "La constante solaire (hors atmosphère) vaut environ :", o: ["1 000 W/m²", "1 370 W/m²", "63 MW/m²", "274 W/m²"], a: 1, e: "Environ 1 370 W/m² hors atmosphère ; environ 1 000 W/m² au sol par ciel clair." },
      { q: "Le phosphore dans le silicium donne un semi-conducteur :", o: ["Type P, accepteur", "Type N, donneur", "Intrinsèque", "Isolant"], a: 1, e: "Le phosphore (groupe V) apporte un électron en trop : type N, atome donneur." },
      { q: "Dans un silicium de type P, les porteurs majoritaires sont :", o: ["Les électrons", "Les trous", "Les photons", "Les protons"], a: 1, e: "Le bore n'a que 3 électrons de valence : il manque un électron, ce qui crée des trous." },
      { q: "Dans la jonction PN éclairée, le champ électrique pousse les électrons vers :", o: ["La zone P", "La zone N", "Le cadre", "Le verre"], a: 1, e: "Les électrons vont vers N et les trous vers P : c'est ce qui crée le courant." },
      { q: "Une irradiation de 6 kWh/m²/jour équivaut à :", o: ["6 heures à 1 000 W/m²", "6 heures à 100 W/m²", "60 heures à 1 000 W/m²", "1 heure à 6 W/m²"], a: 0, e: "6 kWh/m² = 1 kW/m² × 6 h : 6 heures de plein soleil." },
      { q: "Le soleil tire son énergie :", o: ["De la fission de l'uranium", "De la fusion de l'hydrogène en hélium", "De la combustion du carbone", "De la radioactivité du sol"], a: 1, e: "Fusion nucléaire : environ 620 millions de tonnes d'hydrogène par seconde." },
      { q: "Ce qui différencie un semi-conducteur d'un isolant :", o: ["Il n'a pas d'électrons", "Sa bande interdite est faible", "Il n'a pas de bande de valence", "Sa bande interdite est très large"], a: 1, e: "Bande interdite faible (silicium environ 1,1 eV) : un peu d'énergie suffit pour faire conduire." },
      { q: "Ordre du plus petit au plus grand :", o: ["Module, cellule, champ", "Cellule, champ, module", "Cellule, module, champ", "Champ, module, cellule"], a: 2, e: "Les cellules forment un module, les modules forment un champ (array)." },
      { type: "pb", q: "Énergie d'un photon. Calcule l'énergie d'un photon vert de λ = 500 nm, en joules puis en électronvolts (1 eV = 1,602×10⁻¹⁹ J). Ce photon peut-il libérer un électron dans le silicium (bande interdite environ 1,1 eV) ?", steps: [
          "On écrit E = h·c/λ, avec h = 6,626×10⁻³⁴ J·s, c = 3×10⁸ m/s et λ = 500×10⁻⁹ m.",
          "h·c = 6,626×10⁻³⁴ × 3×10⁸ = 1,988×10⁻²⁵ J·m.",
          "E = 1,988×10⁻²⁵ / 5×10⁻⁷ = <b>3,98×10⁻¹⁹ J</b>.",
          "En eV : 3,98×10⁻¹⁹ / 1,602×10⁻¹⁹ ≈ <b>2,48 eV</b>.",
          "2,48 eV &gt; 1,1 eV : oui, ce photon peut créer une paire électron-trou."
        ], ans: "E ≈ 3,98×10⁻¹⁹ J ≈ 2,48 eV : il libère un électron", check: "Raccourci utile : E (eV) ≈ 1240 / λ (nm) = 1240/500 = 2,48 eV. ✔" },
      { type: "pb", q: "Éclairement et irradiation. Un panneau de 1,8 m² reçoit en moyenne 5,5 kWh/m² par jour. Quelle énergie solaire tombe sur lui chaque jour ? À combien d'heures à 1 000 W/m² cela correspond-il ?", steps: [
          "L'irradiation est une énergie par m² : on multiplie par la surface.",
          "E = 5,5 kWh/m² × 1,8 m² = <b>9,9 kWh</b> par jour.",
          "Durée équivalente : 5,5 kWh/m² ÷ 1 kW/m² = <b>5,5 h</b> de plein soleil."
        ], ans: "9,9 kWh par jour, soit 5,5 h à 1 000 W/m²", check: "1 000 W/m² × 1,8 m² × 5,5 h = 9 900 Wh. ✔" }
    ]
  },

  /* ---------------- CHAPITRE 5, PARTIE 2 ---------------- */
  {
    id: "ch5b",
    title: "Ch. 5 · Panneaux et systèmes PV",
    cards: [
      { t: "Les conditions STC", b: "<b>Standard Test Conditions</b> : les conditions de laboratoire où l'on mesure tous les panneaux, pour pouvoir les comparer.<br>Éclairement <b>1 000 W/m²</b>, température de cellule <b>25 °C</b> (et spectre AM 1,5).", ex: "« 330 Wp » (watt-crête) = la puissance du panneau aux STC." },
      { t: "La courbe I-V", b: "On fait varier une <b>résistance de charge</b> aux bornes du panneau et on relève le courant I et la tension V.<br><b>V<sub>oc</sub></b> (open circuit) : tension à vide, I = 0.<br><b>I<sub>sc</sub></b> (short circuit) : courant de court-circuit, V = 0.<br>Aux deux extrémités, la puissance est <b>nulle</b>." },
      { t: "Le point de puissance maximale", b: "Sur la courbe, il existe un seul point où P = V × I est la plus grande : le <b>MPP</b>.", f: "P<sub>max</sub> = V<sub>mp</sub> · I<sub>mp</sub>", ex: "Les onduleurs et régulateurs « MPPT » cherchent ce point en permanence." },
      { t: "Le facteur de forme (fill factor)", b: "Dit à quel point la courbe I-V est « carrée ». Plus FF est proche de 1, meilleure est la cellule.", f: `FF = ${fr("P<sub>max</sub>","V<sub>oc</sub> · I<sub>sc</sub>")}`, ex: "Panneau de l'examen : 330 / (46,2 × 9,27) ≈ 0,77, soit 77 %." },
      { t: "Le rendement", b: "La part de la puissance solaire reçue qui sort en électricité.", f: `η = ${fr("P<sub>out</sub>","P<sub>in</sub>")} = ${fr("P<sub>max</sub>","G · A")}`, ex: "330 W / (1 000 W/m² × 1,8 m²) = 18,3 %." },
      { t: "Effet de la température", b: "Au-dessus de 25 °C :<br>la <b>tension</b> baisse nettement (coefficient négatif) ;<br>le <b>courant</b> monte un tout petit peu (coefficient positif, plus petit) ;<br>donc la <b>puissance baisse</b>.", f: "X(T) = X<sub>STC</sub> · [1 + γ · (T − 25)]", ex: "γ en %/°C : par exemple −0,45 %/°C pour la puissance." },
      { t: "Pourquoi V baisse et I monte avec la chaleur", b: "Quand le silicium chauffe, sa <b>bande interdite rétrécit</b> et le courant de fuite de la jonction augmente : <b>V<sub>oc</sub> baisse</b>.<br>La bande interdite plus étroite laisse absorber quelques photons de plus (grandes λ) : <b>I<sub>sc</sub> monte un peu</b>." },
      { t: "Température de cellule : le modèle NOCT", b: "La cellule est plus chaude que l'air. NOCT = température de cellule sous 800 W/m², air à 20 °C (donnée par le fabricant).", f: `T<sub>c</sub> = T<sub>a</sub> + ${fr("NOCT − 20","800")} · G`, ex: "Air à 35 °C, NOCT = 45 °C, G = 950 W/m² : T<sub>c</sub> = 35 + 25/800 × 950 ≈ 64,7 °C." },
      { t: "Effet de l'éclairement", b: "Plus d'éclairement → le <b>courant</b> augmente presque proportionnellement, la <b>tension</b> augmente un peu, donc la <b>puissance</b> augmente." },
      { t: "Monocristallin ou polycristallin", b: "<b>Mono</b> : un seul cristal, sans défauts internes ; meilleur rendement, plus cher, aspect uniforme noir.<br><b>Poly</b> : silicium coulé dans des moules carrés et refroidi ; plusieurs cristaux, moins efficace, moins cher, aspect bleu « paillettes »." },
      { t: "Attention : rendement du monocristallin", b: "Les slides annoncent 25 à 30 % pour le mono. Plus précisément : les <b>panneaux du commerce</b> sont plutôt vers 18 à 23 % ; les meilleures <b>cellules de laboratoire</b> dépassent à peine 26 %. Pour l'examen, retiens surtout : mono &gt; poly." },
      { t: "Fabriquer une cellule mono", b: "1. Fondre le silicium dans un <b>creuset en quartz</b>.<br>2. Tremper un <b>germe</b> (seed) et le tirer lentement en tournant : on obtient un <b>lingot</b>.<br>3. Découper le lingot en <b>plaquettes</b> (wafers) de 200 à 300 µm.<br>4. <b>Doper</b> par diffusion, environ 100 plaquettes par nacelle (boat)." },
      { t: "Système autonome (off-grid)", b: "Pas de réseau. Panneaux → <b>régulateur de charge</b> → <b>batteries</b> → <b>onduleur</b> (DC → AC) → appareils. Souvent un groupe électrogène en secours.", ex: "Station isolée, village sans réseau (mini-réseau)." },
      { t: "Système raccordé (on-grid) et hybride", b: "<b>Raccordé au réseau</b> (grid-tied) : panneaux → onduleur → maison et réseau. Le surplus part au réseau, compté par un compteur (net metering ou deux compteurs). Pas de batterie.<br><b>Hybride</b> : raccordé au réseau <b>et</b> avec batteries, pour garder du courant pendant une coupure." }
    ],
    questions: [
      { q: "Les conditions STC sont :", o: ["800 W/m² et 20 °C", "1 000 W/m² et 25 °C", "1 370 W/m² et 25 °C", "1 000 W/m² et 45 °C"], a: 1, e: "STC : 1 000 W/m², cellule à 25 °C. 800 W/m² et 20 °C d'air, c'est pour la NOCT." },
      { q: "Au point V<sub>oc</sub> de la courbe I-V :", o: ["I est maximal", "I = 0 et P = 0", "P est maximale", "V = 0"], a: 1, e: "Circuit ouvert : aucun courant, donc aucune puissance." },
      { q: "V<sub>oc</sub> = 40 V, I<sub>sc</sub> = 10 A, P<sub>max</sub> = 300 W. Le facteur de forme vaut :", o: ["0,75", "0,80", "1,33", "0,30"], a: 0, e: "FF = 300 / (40 × 10) = 0,75." },
      { q: "Quand la cellule chauffe au-dessus de 25 °C :", o: ["V monte, P monte", "V baisse, I monte un peu, P baisse", "V et I baissent fortement", "Rien ne change"], a: 1, e: "Coefficient de tension négatif, de courant légèrement positif : la puissance baisse." },
      { q: "Un panneau de 2 m² donne 400 W aux STC. Son rendement est :", o: ["20 %", "40 %", "18 %", "25 %"], a: 0, e: "η = 400 / (1 000 × 2) = 0,20." },
      { q: "Dans un système autonome, l'onduleur sert à :", o: ["Stocker l'énergie", "Changer le continu en alternatif", "Régler la charge des batteries", "Compter l'énergie vendue"], a: 1, e: "Le régulateur gère la batterie ; l'onduleur change le DC en AC pour les appareils." },
      { q: "Un système raccordé au réseau sans batterie s'appelle :", o: ["Off-grid", "Hybride", "Grid-tied (on-grid)", "Mini-réseau"], a: 2, e: "On-grid ou grid-tied : le réseau joue le rôle de stockage." },
      { q: "Le silicium polycristallin est fabriqué :", o: ["En tirant un germe dans le silicium fondu", "En coulant le silicium dans des moules carrés", "En dopant au phosphore seulement", "Par fusion nucléaire"], a: 1, e: "On coule et on refroidit dans des moules : plusieurs cristaux se forment." },
      { q: "Si l'éclairement augmente, ce qui augmente le plus est :", o: ["La tension", "Le courant", "La température ambiante", "La surface"], a: 1, e: "Le courant suit presque proportionnellement l'éclairement ; la tension n'augmente qu'un peu." },
      { q: "Pour une station isolée loin de tout réseau, on propose :", o: ["Un système raccordé", "Un système autonome avec batteries", "Un compteur double", "Un système sans onduleur ni batterie"], a: 1, e: "Pas de réseau : il faut un système off-grid avec stockage (et éventuellement un groupe de secours)." },
      { type: "pb", q: "Examen, exercice 1. Station de recherche isolée : pompe 500 W pendant 4 h, éclairage du labo 200 W pendant 6 h, télécommunications 150 W pendant 24 h, réfrigérateur 400 W pendant 8 h. Irradiation : 5,5 kWh/m²/jour. Modules de 330 Wp, 1,8 m². Onduleur 96 %, autres pertes 10 %. Toit disponible : 50 m². Calcule le besoin journalier, le nombre de modules et vérifie le toit.", steps: [
          "Besoin : 500×4 + 200×6 + 150×24 + 400×8 = 2 000 + 1 200 + 3 600 + 3 200 = <b>10 000 Wh = 10 kWh/jour</b>.",
          "Avec les pertes, les panneaux doivent fournir : 10 / (0,96 × 0,90) = <b>11,57 kWh/jour</b>.",
          "Un module produit : 0,33 kW × 5,5 h = 1,815 kWh/jour.",
          "Nombre de modules : 11,57 / 1,815 = 6,38 → on arrondit au-dessus : <b>7 modules</b> (2,31 kWc).",
          "Surface : 7 × 1,8 = <b>12,6 m²</b> &lt; 50 m² : le toit suffit largement."
        ], ans: "10 kWh/jour ; 7 modules ; 12,6 m² sur 50 m²", check: "7 × 1,815 × 0,864 = 10,98 kWh ≥ 10 kWh. ✔" },
      { type: "pb", q: "Suite de l'exercice 1. Le module a V<sub>oc</sub> = 46,2 V et I<sub>sc</sub> = 9,27 A. Calcule son facteur de forme et son rendement. Puis, pour les 7 modules : l'énergie solaire reçue par jour, l'énergie idéale aux STC et une estimation annuelle avec les pertes.", steps: [
          "FF = 330 / (46,2 × 9,27) = 330 / 428,3 ≈ <b>0,77</b>.",
          "η = 330 / (1 000 × 1,8) ≈ <b>18,3 %</b> (cohérent avec les 18 % annoncés).",
          "Énergie reçue : 7 × 1,8 m² × 5,5 kWh/m² = <b>69,3 kWh/jour</b>.",
          "Énergie idéale aux STC : 7 × 0,33 kW × 5,5 h = <b>12,7 kWh/jour</b>.",
          "Par an avec les pertes : 12,7 × 0,96 × 0,90 × 365 ≈ <b>4 000 kWh</b> (environ 4 640 kWh sans pertes)."
        ], ans: "FF ≈ 0,77 ; η ≈ 18,3 % ; 69,3 kWh reçus ; 12,7 kWh idéaux ; ≈ 4 000 kWh/an", check: "12,7 / 69,3 ≈ 18,3 % : on retrouve le rendement du module. ✔" },
      { type: "pb", q: "Examen, partie 2. Un module de 330 W (STC) fonctionne avec un air à 35 °C et G = 950 W/m². NOCT = 45 °C, coefficient de puissance γ = −0,45 %/°C. Calcule la température de cellule, la puissance réelle, la perte en %, et le nouveau nombre de modules pour l'exercice 1.", steps: [
          "T<sub>c</sub> = T<sub>a</sub> + (NOCT − 20)/800 × G = 35 + 25/800 × 950 = 35 + 29,69 = <b>64,7 °C</b>.",
          "Écart avec les STC : 64,7 − 25 = 39,7 °C.",
          "P = 330 × [1 − 0,0045 × 39,7] = 330 × 0,821 ≈ <b>271 W</b>.",
          "Perte : (330 − 271)/330 ≈ <b>17,9 %</b>.",
          "Un module donne alors 0,271 × 5,5 = 1,49 kWh/jour ; 11,57 / 1,49 = 7,76 → <b>8 modules</b> au lieu de 7."
        ], ans: "T<sub>c</sub> ≈ 64,7 °C ; P ≈ 271 W ; perte ≈ 17,9 % ; 8 modules", check: "−0,45 %/°C × 39,7 °C ≈ −17,9 %. ✔ Avec γ<sub>V</sub> = −0,30 %/°C, V<sub>oc</sub> tombe à environ 40,7 V ; avec γ<sub>I</sub> = +0,05 %/°C, I<sub>sc</sub> monte à environ 9,45 A." }
    ]
  },

  /* ---------------- CHAPITRE 6 ---------------- */
  {
    id: "ch6",
    title: "Ch. 6 · Énergie éolienne",
    cards: [
      { t: "L'éolienne", b: "Elle change l'énergie <b>cinétique du vent</b> en énergie <b>mécanique</b> (rotation), puis <b>électrique</b> (alternateur)." },
      { t: "Axe horizontal ou vertical", b: "<b>HAWT</b> (horizontal axis) : pales qui tournent autour d'un axe parallèle au sol. <b>Meilleur rendement</b> : c'est le choix pour la production commerciale.<br><b>VAWT</b> (vertical axis) : axe perpendiculaire au sol." },
      { t: "Le rotor", b: "<b>Rotor</b> = les <b>pales</b> + le <b>moyeu</b> (hub). Le moyeu relie les pales à l'arbre principal. Les pales captent l'énergie du vent et la changent en rotation, transmise à l'arbre lent." },
      { t: "Pourquoi les pales tournent : la portance", b: "Le profil de la pale est <b>asymétrique</b> : le dessus est plus long que le dessous. L'air va plus vite au-dessus, la <b>pression y est plus basse</b>. Cette différence de pression crée la <b>portance</b> (lift), qui fait tourner le rotor." },
      { t: "Angle d'attaque et calage (pitch)", b: "L'<b>angle d'attaque</b> = l'angle entre la pale et la direction du vent ; il règle la portance. À 90°, il ne reste presque que de la traînée.<br>Le <b>système de calage</b> (pitch) tourne les pales pour changer cet angle." },
      { t: "La nacelle", b: "Le « boîtier » en haut du mât, derrière le rotor. Elle contient :<br><b>arbre lent</b> (30 à 60 tr/min) ;<br><b>multiplicateur</b> (gearbox) ;<br><b>arbre rapide</b> (1 000 à 1 800 tr/min) ;<br><b>alternateur</b> ;<br><b>frein à disque</b> (maintenance, urgence, vent trop fort)." },
      { t: "Le multiplicateur (gearbox)", b: "Des engrenages qui <b>augmentent la vitesse</b> de rotation : le rotor tourne lentement (30 à 60 tr/min) alors que l'alternateur a besoin de 1 000 à 1 800 tr/min.", ex: "Rapport ≈ 1 500 / 50 = 30 : l'arbre rapide fait 30 tours quand le rotor en fait 1." },
      { t: "Mesure du vent et orientation", b: "<b>Anémomètre</b> : mesure la <b>vitesse</b> du vent.<br><b>Girouette</b> (wind vane) : mesure la <b>direction</b>.<br>Le <b>système d'orientation</b> (yaw : moteur et entraînement) tourne la nacelle face au vent avec les données de la girouette." },
      { t: "Le contrôleur", b: "Il décide : il pilote le calage, le frein et l'orientation pour produire le plus possible en sécurité.<br><b>Démarrage</b> vers 3,5 à 7 m/s, <b>arrêt</b> vers 25 m/s (55 mph) pour éviter les dégâts." },
      { t: "La courbe de puissance", b: "Trois vitesses : <b>démarrage</b> (cut-in), <b>nominale</b> (rated) et <b>coupure</b> (cut-out).<br><b>Région 1</b> : vent trop faible, pas de production.<br><b>Région 2</b> : la puissance monte avec le vent (angle optimal, face au vent).<br><b>Région 3</b> : puissance nominale ; on réduit l'angle et on dévie l'éolienne pour ne pas dépasser.<br>Au-delà du cut-out : arrêt au frein.", ex: "Exemple du cours : puissance nominale 1 550 kW." },
      { t: "Puissance du vent", b: "L'énergie cinétique de l'air (½ m v²) qui traverse la surface balayée A chaque seconde donne :", f: `P<sub>vent</sub> = ${fr("1","2")} · ρ · A · v³`, ex: "ρ ≈ 1,225 kg/m³ ; A = π·D²/4. La puissance varie comme le <b>cube</b> de la vitesse : vent ×2 → puissance ×8." },
      { t: "Puissance extraite et limite de Betz", b: "Le <b>coefficient de puissance</b> C<sub>p</sub> = part de la puissance du vent que le rotor capte.", f: `P = ${fr("1","2")} · ρ · A · v³ · C<sub>p</sub> &nbsp;&nbsp; C<sub>p,max</sub> = ${fr("16","27")} ≈ 0,593`, ex: "Limite de Lanchester-Betz : aucune éolienne ne capte plus de 59,3 % du vent." },
      { t: "Le vent en hauteur", b: "Utilisé à l'examen : le vent est plus fort en hauteur. Loi en puissance, avec α le coefficient de frottement (rugosité du sol) :", f: `v<sub>2</sub> = v<sub>1</sub> · (${fr("h<sub>2</sub>","h<sub>1</sub>")})<sup>α</sup>`, ex: "4 m/s à 10 m, α = 0,5 : à 90 m, v = 4 × 9<sup>0,5</sup> = 12 m/s." }
    ],
    questions: [
      { q: "Si la vitesse du vent double, la puissance du vent est :", o: ["Doublée", "Multipliée par 4", "Multipliée par 8", "Inchangée"], a: 2, e: "P ∝ v³ : 2³ = 8." },
      { q: "La limite de Betz vaut :", o: ["16/27 ≈ 0,593", "1/2", "0,9", "27/16"], a: 0, e: "C<sub>p,max</sub> = 16/27 ≈ 59,3 %." },
      { q: "Le multiplicateur sert à :", o: ["Freiner le rotor", "Augmenter la vitesse de rotation pour l'alternateur", "Orienter la nacelle", "Mesurer le vent"], a: 1, e: "Il passe de 30 à 60 tr/min (rotor) à 1 000 à 1 800 tr/min (alternateur)." },
      { q: "La girouette mesure :", o: ["La vitesse du vent", "La direction du vent", "La puissance", "La pression"], a: 1, e: "La vitesse, c'est l'anémomètre ; la direction, c'est la girouette." },
      { q: "Ce qui fait tourner les pales d'une HAWT :", o: ["La traînée", "La portance due à une différence de pression", "Le poids des pales", "Le multiplicateur"], a: 1, e: "Le profil asymétrique crée une pression plus basse au-dessus : la portance." },
      { q: "Au-dessus de la vitesse de coupure (environ 25 m/s), l'éolienne :", o: ["Produit au maximum", "S'arrête avec le frein", "Tourne plus vite", "Passe en région 2"], a: 1, e: "Cut-out : le contrôleur arrête l'éolienne pour éviter les dégâts." },
      { q: "Rotor de 40 m de diamètre. Sa surface balayée vaut environ :", o: ["126 m²", "1 257 m²", "5 027 m²", "2 513 m²"], a: 1, e: "A = π × 20² ≈ 1 256,6 m² (attention : on prend le rayon, 20 m)." },
      { q: "Le système de calage (pitch) change :", o: ["La hauteur du mât", "L'angle des pales face au vent", "La vitesse de l'alternateur directement", "La direction de la nacelle"], a: 1, e: "Il tourne chaque pale pour régler l'angle d'attaque. L'orientation de la nacelle, c'est le yaw." },
      { q: "On choisit l'axe horizontal pour la production commerciale parce que :", o: ["Il est moins cher", "Son rendement est meilleur", "Il tourne sans vent", "Il n'a pas besoin de mât"], a: 1, e: "Les HAWT ont un rendement plus élevé que les VAWT." },
      { q: "Vitesse de l'arbre lent d'après le cours :", o: ["1 000 à 1 800 tr/min", "30 à 60 tr/min", "3,5 à 7 tr/min", "300 tr/min"], a: 1, e: "Arbre lent 30 à 60 tr/min ; arbre rapide 1 000 à 1 800 tr/min." },
      { type: "pb", q: "Examen, exercice 2. Éolienne HAWT : D = 40 m, moyeu à 90 m, ρ = 1,225 kg/m³, vent moyen 4 m/s mesuré à 10 m, coefficient de frottement α = 0,5, C<sub>p</sub> = 0,4, rendement mécanique et électrique 90 %. Calcule la surface balayée, le vent au moyeu, la puissance du vent, la puissance mécanique et la puissance électrique.", steps: [
          "A = π·(D/2)² = π × 20² ≈ <b>1 256,6 m²</b>.",
          "Vent au moyeu : v = 4 × (90/10)<sup>0,5</sup> = 4 × 3 = <b>12 m/s</b>.",
          "P<sub>vent</sub> = ½ × 1,225 × 1 256,6 × 12³ = ½ × 1,225 × 1 256,6 × 1 728 ≈ <b>1,33 MW</b>.",
          "P<sub>méca</sub> = C<sub>p</sub> × P<sub>vent</sub> = 0,4 × 1,33 MW ≈ <b>532 kW</b>.",
          "P<sub>élec</sub> = 0,9 × 532 ≈ <b>479 kW</b>."
        ], ans: "A ≈ 1 257 m² ; v = 12 m/s ; P<sub>vent</sub> ≈ 1,33 MW ; P<sub>méca</sub> ≈ 532 kW ; P<sub>élec</sub> ≈ 479 kW", check: "Sans la correction de hauteur (4 m/s), on trouverait seulement 17,7 kW : 3³ = 27 fois moins. ✔" },
      { type: "pb", q: "Suite de l'exercice 2. Le vent tombe à 2 m/s (mesuré à 10 m). Calcule la nouvelle puissance électrique et commente.", steps: [
          "Vent au moyeu : 2 × 3 = 6 m/s.",
          "La vitesse est divisée par 2, donc la puissance par 2³ = 8.",
          "P<sub>élec</sub> = 479 / 8 ≈ <b>59,9 kW</b>.",
          "Commentaire : la puissance dépend du <b>cube</b> du vent ; une petite baisse de vent fait chuter fortement la production. Le choix du site et la hauteur du mât comptent énormément."
        ], ans: "P<sub>élec</sub> ≈ 59,9 kW (8 fois moins)", check: "½ × 1,225 × 1 256,6 × 6³ × 0,4 × 0,9 ≈ 59 851 W. ✔" },
      { type: "pb", q: "Rentabilité de l'exercice 2. Investissement : 180 000 €. Maintenance : 350 €/an. Le fournisseur rachète l'électricité 0,092 €/kWh les 10 premières années (0,058 €/kWh les 5 suivantes) pour une durée de fonctionnement de référence de 3 600 h/an. Avec P<sub>élec</sub> ≈ 479 kW, calcule le temps de retour (PBT).", steps: [
          "Énergie annuelle : 478,8 kW × 3 600 h ≈ <b>1 723 700 kWh/an</b>.",
          "Recette annuelle (tarif des 10 premières années) : 1 723 700 × 0,092 ≈ 158 580 €/an.",
          "Gain net : 158 580 − 350 ≈ <b>158 230 €/an</b>.",
          "PBT = investissement / gain net = 180 000 / 158 230 ≈ <b>1,14 an</b>.",
          "Le retour arrive bien avant 10 ans : le second tarif (0,058 €/kWh) n'entre pas en jeu."
        ], ans: "PBT ≈ 1,14 an (environ 14 mois)", check: "Si on oubliait la correction de hauteur (17,7 kW), le gain net ne serait que d'environ 5 520 €/an : l'éolienne ne serait pas remboursée en 15 ans. Bien lire l'énoncé." }
    ]
  }
  ]
});
