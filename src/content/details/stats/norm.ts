import type { CardDetail } from '../types';

/** Probabilités et loi normale. */
export const norm: Record<string, CardDetail> = {
  "La loi normale N(μ, σ²)": {
    fr: {
      lead: "La courbe en cloche, symétrique autour de sa moyenne.",
      definition: "La loi normale N(μ, σ²), ou loi de Gauss, est une loi de probabilité continue dont la densité a la forme d’une cloche symétrique autour de la moyenne μ [1]. L’écart-type σ règle la largeur de la cloche : plus σ est grand, plus la courbe est étalée et basse. La moyenne, la médiane et le mode y sont confondus.",
      use: "On suppose qu’une grandeur suit une loi normale quand elle résulte de nombreuses petites causes indépendantes, ce que justifie le théorème central limite. On vérifie cette hypothèse avec un histogramme. Une fois μ et σ connus, on calcule n’importe quelle probabilité en passant par la loi centrée réduite et sa table.",
      fields: "La loi normale modélise les erreurs de mesure, les tolérances de fabrication, le bruit thermique en électronique, les notes d’examen, les tailles et, de manière approchée, la moyenne de presque toute série d’observations indépendantes.",
      example: "Des résistances marquées 100 Ω suivent N(100 ; 2²). Environ 68 % ont une valeur entre 98 et 102 Ω, et environ 95 % entre 96 et 104 Ω : le fabricant peut annoncer une tolérance de ± 4 %, respectée par 95 % de la production.",
    },
    en: {
      title: "The normal distribution N(μ, σ²)",
      lead: "The bell curve, symmetric about its mean.",
      definition: "The normal distribution N(μ, σ²), or Gaussian distribution, is a continuous probability law whose density is a bell shape symmetric about the mean μ [1]. The standard deviation σ sets the bell’s width: the larger σ, the wider and lower the curve. Its mean, median and mode coincide.",
      use: "A quantity is assumed normal when it results from many small independent causes, as justified by the central limit theorem. Check the assumption with a histogram. Once μ and σ are known, any probability is computed through the standard normal distribution and its table.",
      fields: "The normal distribution models measurement errors, manufacturing tolerances, thermal noise in electronics, exam marks, heights and, approximately, the mean of almost any set of independent observations.",
      example: "Resistors marked 100 Ω follow N(100 ; 2²). About 68 % lie between 98 and 102 Ω, and about 95 % between 96 and 104 Ω: the maker can quote a ± 4 % tolerance met by 95 % of production.",
    },
  },
  "Centrer et réduire": {
    fr: {
      lead: "On ramène toute loi normale à la loi N(0, 1) de la table.",
      definition: "Centrer et réduire une variable X de loi N(μ, σ²), c’est calculer Z = (X − μ) / σ, relation (1) [1]. La variable Z suit alors la loi normale centrée réduite N(0, 1), de moyenne 0 et d’écart-type 1. La valeur z indique de combien d’écarts-types une valeur s’éloigne de la moyenne.",
      use: "Pour calculer P(X ≤ x), on transforme la borne x en z, puis on lit Φ(z) dans la table. Pour l’opération inverse, on lit z dans la table et on revient à x = μ + z · σ. Un z négatif signifie que la valeur est sous la moyenne.",
      fields: "Le score z sert en contrôle qualité pour juger une pièce, en éducation pour comparer des notes d’examens différents, en finance pour mesurer un écart inhabituel et en surveillance d’équipements pour détecter une mesure anormale.",
      example: "Une note de 15 dans un examen N(12 ; 3²) donne z = (15 − 12) / 3 = 1, et une note de 70 dans un examen N(60 ; 8²) donne z = 1,25. La seconde est donc relativement meilleure, même si les barèmes diffèrent.",
    },
    en: {
      title: "Standardising",
      lead: "Every normal distribution is brought back to the table’s N(0, 1).",
      definition: "Standardising a variable X following N(μ, σ²) means computing Z = (X − μ) / σ, relation (1) [1]. Z then follows the standard normal distribution N(0, 1), with mean 0 and standard deviation 1. The z value says how many standard deviations a value lies from the mean.",
      use: "To compute P(X ≤ x), turn the bound x into z, then read Φ(z) in the table. For the reverse, read z in the table and go back with x = μ + z · σ. A negative z means the value is below the mean.",
      fields: "The z-score is used in quality control to judge a part, in education to compare marks from different exams, in finance to measure an unusual move and in equipment monitoring to detect an abnormal reading.",
      example: "A mark of 15 in an exam N(12 ; 3²) gives z = (15 − 12) / 3 = 1, and a mark of 70 in an exam N(60 ; 8²) gives z = 1.25. The second is therefore relatively better, even though the scales differ.",
    },
  },
  "Lire la table": {
    fr: {
      lead: "La table donne la probabilité d’être sous une valeur z.",
      definition: "La table de la loi normale centrée réduite donne Φ(z) = P(Z ≤ z), l’aire sous la cloche à gauche de z, pour les valeurs positives de z [1]. Les lignes donnent z au dixième près et les colonnes le centième. Quelques valeurs reviennent souvent : Φ(1) = 0,8413, Φ(1,5) = 0,9332, Φ(1,96) = 0,975 et Φ(2) = 0,9772.",
      use: "On arrondit z au centième, on cherche la ligne de ses deux premiers chiffres et la colonne du centième, puis on lit la probabilité à l’intersection. Pour un z négatif ou une probabilité « supérieure à », on utilise la symétrie de la courbe et le complément à 1, puisque l’aire totale vaut 1.",
      fields: "La lecture de table sert dans tout calcul de probabilité normale : taux de pièces hors tolérance, probabilité qu’une charge dépasse la capacité d’un transformateur, seuils d’alarme et tests statistiques.",
      example: "Pour z = 1,25, on lit la ligne 1,2 et la colonne 0,05 : Φ(1,25) = 0,8944. Ainsi, 89,44 % des valeurs d’une loi normale sont à moins de 1,25 écart-type au-dessus de la moyenne.",
    },
    en: {
      title: "Reading the table",
      lead: "The table gives the probability of lying below a value z.",
      definition: "The standard normal table gives Φ(z) = P(Z ≤ z), the area under the bell to the left of z, for positive z [1]. Rows give z to one decimal and columns the second decimal. Some values come up often: Φ(1) = 0.8413, Φ(1.5) = 0.9332, Φ(1.96) = 0.975 and Φ(2) = 0.9772.",
      use: "Round z to two decimals, find the row for its first two digits and the column for the second decimal, then read the probability where they meet. For a negative z or a “greater than” probability, use the curve’s symmetry and the complement to 1, since the total area is 1.",
      fields: "Table reading underlies every normal probability: share of parts out of tolerance, probability that a load exceeds a transformer’s capacity, alarm thresholds and statistical tests.",
      example: "For z = 1.25, read row 1.2 and column 0.05: Φ(1.25) = 0.8944. So 89.44 % of a normal distribution lies less than 1.25 standard deviations above the mean.",
    },
  },
  "Les trois formules à connaître": {
    fr: {
      lead: "Complément, symétrie et intervalle : tout calcul se ramène à Φ.",
      definition: "Trois relations permettent de calculer toutes les probabilités normales à partir de la table [1]. Le complément donne P(Z &gt; z) = 1 − Φ(z), car l’aire totale vaut 1. La symétrie donne P(Z ≤ −z) = 1 − Φ(z), car la cloche est symétrique autour de 0. L’intervalle donne P(a ≤ Z ≤ b) = Φ(b) − Φ(a).",
      use: "On dessine la cloche et on hachure la zone cherchée, puis on choisit la formule qui l’exprime avec des Φ de valeurs positives. Pour une variable continue, P(Z &lt; z) et P(Z ≤ z) sont égales. On vérifie que le résultat est entre 0 et 1 et cohérent avec le dessin.",
      fields: "Ces formules servent pour calculer un taux de rebut, la probabilité qu’une tension sorte d’une plage admissible, la fiabilité d’un composant ou un risque de dépassement de délai dans un projet.",
      example: "P(Z &gt; 1,5) = 1 − 0,9332 = 0,0668. P(Z ≤ −1) = 1 − 0,8413 = 0,1587. P(−1,5 ≤ Z ≤ 1) = 0,8413 − (1 − 0,9332) = 0,8413 − 0,0668 = 0,7745.",
    },
    en: {
      title: "The three formulas to know",
      lead: "Complement, symmetry and interval: every calculation comes down to Φ.",
      definition: "Three relations give every normal probability from the table [1]. The complement gives P(Z &gt; z) = 1 − Φ(z), since the total area is 1. Symmetry gives P(Z ≤ −z) = 1 − Φ(z), since the bell is symmetric about 0. The interval gives P(a ≤ Z ≤ b) = Φ(b) − Φ(a).",
      use: "Sketch the bell and shade the required area, then pick the formula that expresses it with Φ of positive values. For a continuous variable, P(Z &lt; z) and P(Z ≤ z) are equal. Check the result lies between 0 and 1 and matches the sketch.",
      fields: "These formulas give a scrap rate, the probability a voltage leaves its allowed range, a component’s reliability or the risk of a project overrunning.",
      example: "P(Z &gt; 1.5) = 1 − 0.9332 = 0.0668. P(Z ≤ −1) = 1 − 0.8413 = 0.1587. P(−1.5 ≤ Z ≤ 1) = 0.8413 − (1 − 0.9332) = 0.8413 − 0.0668 = 0.7745.",
    },
  },
  "Règle 68 – 95 – 99,7": {
    fr: {
      lead: "Un repère rapide pour la dispersion d’une loi normale.",
      definition: "Pour une loi normale, environ 68 % des valeurs se trouvent à moins d’un écart-type de la moyenne, 95 % à moins de deux écarts-types, plus exactement 1,96σ, et 99,7 % à moins de trois écarts-types [1]. Ces pourcentages découlent directement de la table, par exemple Φ(1) − Φ(−1) ≈ 0,68.",
      use: "La règle permet d’estimer une probabilité sans table et de repérer une valeur inhabituelle : une mesure à plus de 3σ de la moyenne n’a que 0,3 % de chances de se produire par hasard. Elle ne s’applique qu’à des données à peu près normales.",
      fields: "Cette règle fonde les cartes de contrôle en production, avec des limites à ± 3σ, la démarche « six sigma », les tolérances de composants électroniques et la détection de pannes sur des mesures de capteurs.",
      example: "Une alimentation délivre une tension N(12 ; 0,1²) V. On s’attend à 68 % des valeurs entre 11,9 et 12,1 V, 95 % entre 11,8 et 12,2 V et 99,7 % entre 11,7 et 12,3 V. Une lecture à 12,5 V est donc presque sûrement un défaut.",
    },
    en: {
      title: "68 – 95 – 99.7 rule",
      lead: "A quick guide to the spread of a normal distribution.",
      definition: "For a normal distribution, about 68 % of values lie within one standard deviation of the mean, 95 % within two, more exactly 1.96σ, and 99.7 % within three [1]. These percentages come straight from the table, for example Φ(1) − Φ(−1) ≈ 0.68.",
      use: "The rule estimates a probability without the table and flags unusual values: a reading more than 3σ from the mean has only a 0.3 % chance of happening by chance. It applies only to roughly normal data.",
      fields: "The rule underlies production control charts, with limits at ± 3σ, the “six sigma” approach, electronic component tolerances and fault detection on sensor readings.",
      example: "A power supply delivers a voltage N(12 ; 0.1²) V. Expect 68 % of readings between 11.9 and 12.1 V, 95 % between 11.8 and 12.2 V and 99.7 % between 11.7 and 12.3 V. A reading of 12.5 V is therefore almost surely a fault.",
    },
  },
  "Lecture inverse": {
    fr: {
      lead: "On connaît la probabilité, on cherche la valeur z.",
      definition: "La lecture inverse consiste à trouver z tel que Φ(z) soit égale à une probabilité donnée, en cherchant cette probabilité dans le corps de la table et en lisant la ligne et la colonne correspondantes [1]. Quelques valeurs sont à connaître : 0,80 donne z = 0,84, 0,90 donne 1,28, 0,95 donne 1,645 et 0,975 donne 1,96.",
      use: "On ramène d’abord la question à une probabilité « inférieure à » : pour les 10 % supérieurs, on cherche Φ(z) = 0,90. Si la probabilité est inférieure à 0,5, on utilise la symétrie et z est négatif. On revient ensuite à la variable d’origine avec x = μ + z · σ.",
      fields: "La lecture inverse sert à fixer un seuil d’admission, une tolérance de fabrication, un niveau de stock de sécurité ou une limite d’alarme, et à trouver les valeurs critiques des intervalles de confiance.",
      example: "Des notes suivent N(12 ; 3²). Pour être dans les 10 % meilleurs, il faut Φ(z) = 0,90, donc z = 1,28 et une note d’au moins 12 + 1,28 × 3 ≈ 15,84.",
    },
    en: {
      title: "Inverse reading",
      lead: "The probability is known; find the value z.",
      definition: "Inverse reading means finding z such that Φ(z) equals a given probability, by looking for that probability in the body of the table and reading its row and column [1]. Some values are worth knowing: 0.80 gives z = 0.84, 0.90 gives 1.28, 0.95 gives 1.645 and 0.975 gives 1.96.",
      use: "First turn the question into a “less than” probability: for the top 10 %, look for Φ(z) = 0.90. If the probability is below 0.5, use symmetry and z is negative. Then return to the original variable with x = μ + z · σ.",
      fields: "Inverse reading sets an admission threshold, a manufacturing tolerance, a safety stock level or an alarm limit, and gives the critical values for confidence intervals.",
      example: "Marks follow N(12 ; 3²). To be in the top 10 %, you need Φ(z) = 0.90, so z = 1.28 and a mark of at least 12 + 1.28 × 3 ≈ 15.84.",
    },
  },
  "Exemple type": {
    fr: {
      lead: "Deux calculs complets avec X de loi N(70 ; 10²).",
      definition: "Cet exemple applique la méthode générale : centrer et réduire la borne, puis lire la table et appliquer le complément ou la symétrie si nécessaire [1]. Pour X de loi N(70 ; 10²), μ = 70 et σ = 10 ; P(X &lt; 85) donne z = 1,5 et P(X &gt; 60) donne z = −1.",
      use: "On écrit toujours les trois étapes : la variable centrée réduite, la probabilité exprimée avec Φ, puis la valeur numérique. Cette rédaction montre le raisonnement au correcteur et permet de vérifier qu’on n’a pas inversé un signe.",
      fields: "Le même schéma sert pour la durée de vie d’une batterie, la résistance d’un béton, la charge d’une ligne électrique ou le temps de réponse d’un serveur.",
      example: "P(X &lt; 85) : z = (85 − 70) / 10 = 1,5, donc P = Φ(1,5) = 0,9332. P(X &gt; 60) : z = (60 − 70) / 10 = −1, donc P = P(Z &gt; −1) = Φ(1) = 0,8413, par symétrie.",
    },
    en: {
      title: "Worked example",
      lead: "Two full calculations with X following N(70 ; 10²).",
      definition: "This example applies the general method: standardise the bound, then read the table and use the complement or symmetry if needed [1]. For X following N(70 ; 10²), μ = 70 and σ = 10; P(X &lt; 85) gives z = 1.5 and P(X &gt; 60) gives z = −1.",
      use: "Always write the three steps: the standardised variable, the probability expressed with Φ, then the number. This layout shows the reasoning to the marker and lets you check you have not flipped a sign.",
      fields: "The same pattern applies to a battery’s lifetime, a concrete’s strength, a power line’s load or a server’s response time.",
      example: "P(X &lt; 85): z = (85 − 70) / 10 = 1.5, so P = Φ(1.5) = 0.9332. P(X &gt; 60): z = (60 − 70) / 10 = −1, so P = P(Z &gt; −1) = Φ(1) = 0.8413, by symmetry.",
    },
  },
};
