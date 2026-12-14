import type { CardDetail } from '../types';

/** Statistique descriptive. */
export const desc: Record<string, CardDetail> = {
  "La moyenne": {
    fr: {
      lead: "La moyenne est le centre de gravité d’une série de valeurs.",
      definition: "La moyenne arithmétique x̄ est la somme des valeurs divisée par leur nombre N, relation (1) [1]. Pour une série groupée, chaque valeur x<sub>i</sub>, ou le centre de chaque classe, est pondérée par son effectif n<sub>i</sub>. C’est le point d’équilibre de la série : la somme des écarts à la moyenne est toujours nulle.",
      use: "On additionne toutes les valeurs et on divise par N ; pour des classes, on multiplie chaque centre par son effectif avant d’additionner. La moyenne utilise toutes les données, mais elle est sensible aux valeurs extrêmes : un seul mois exceptionnel peut la tirer vers le haut, d’où l’intérêt de la comparer à la médiane.",
      fields: "La moyenne sert partout : notes d’examen, consommation électrique moyenne d’un foyer, chiffre d’affaires mensuel, temps moyen de réponse d’un serveur, rendement moyen d’une installation solaire ou valeur moyenne d’un signal en électronique.",
      example: "Une installation solaire produit 18, 22, 25, 20 et 15 kWh sur cinq jours. La moyenne vaut (18 + 22 + 25 + 20 + 15) / 5 = 100 / 5 = 20 kWh par jour, soit environ 600 kWh sur un mois de 30 jours.",
    },
    en: {
      title: "The mean",
      lead: "The mean is the centre of gravity of a set of values.",
      definition: "The arithmetic mean x̄ is the sum of the values divided by their number N, relation (1) [1]. For grouped data, each value x<sub>i</sub>, or each class midpoint, is weighted by its frequency n<sub>i</sub>. It is the balance point of the data: the sum of deviations from the mean is always zero.",
      use: "Add all the values and divide by N; for classes, multiply each midpoint by its frequency before adding. The mean uses all the data but is sensitive to extreme values: a single exceptional month can pull it up, which is why it is worth comparing with the median.",
      fields: "The mean is used everywhere: exam marks, a household’s average power use, monthly revenue, a server’s mean response time, the average yield of a solar installation or the mean value of an electronic signal.",
      example: "A solar installation produces 18, 22, 25, 20 and 15 kWh over five days. The mean is (18 + 22 + 25 + 20 + 15) / 5 = 100 / 5 = 20 kWh per day, about 600 kWh over a 30-day month.",
    },
  },
  "La médiane": {
    fr: {
      lead: "La médiane coupe la série triée en deux moitiés égales.",
      definition: "La médiane Me est la valeur qui partage une série triée en deux parties de même effectif : la moitié des valeurs lui sont inférieures et l’autre moitié supérieures [1]. Si N est impair, c’est la valeur du milieu ; si N est pair, c’est la moyenne des deux valeurs du milieu.",
      use: "On trie d’abord les données par ordre croissant, puis on repère la position du milieu. La médiane n’est presque pas influencée par les valeurs extrêmes, ce qui en fait un meilleur indicateur du centre quand la série est asymétrique, par exemple pour des salaires ou des frais où quelques valeurs très grandes faussent la moyenne.",
      fields: "La médiane est utilisée pour les salaires et les prix de l’immobilier, les temps de trajet, les durées de vie de composants et, en traitement du signal, le filtre médian qui supprime les pics de bruit sur une image ou une mesure.",
      example: "Les durées de vie de sept ampoules sont 800, 950, 1 000, 1 050, 1 100, 1 150 et 4 000 heures. La médiane vaut 1 050 h, la 4e valeur, alors que la moyenne vaut 10 050 / 7 ≈ 1 436 h, tirée vers le haut par l’ampoule de 4 000 h.",
    },
    en: {
      title: "The median",
      lead: "The median splits the sorted data into two equal halves.",
      definition: "The median Me is the value that splits sorted data into two parts of equal size: half the values lie below it and half above [1]. If N is odd, it is the middle value; if N is even, it is the mean of the two middle values.",
      use: "First sort the data in increasing order, then find the middle position. The median is hardly affected by extreme values, which makes it a better measure of centre when data are skewed, such as salaries or expenses where a few very large values distort the mean.",
      fields: "The median is used for salaries and house prices, travel times, component lifetimes and, in signal processing, the median filter that removes noise spikes from an image or a measurement.",
      example: "Seven bulbs last 800, 950, 1,000, 1,050, 1,100, 1,150 and 4,000 hours. The median is 1,050 h, the 4th value, while the mean is 10,050 / 7 ≈ 1,436 h, pulled up by the 4,000 h bulb.",
    },
  },
  "Médiane d'une série groupée": {
    fr: {
      lead: "Pour des classes, on trouve la médiane par interpolation dans la classe médiane.",
      definition: "Quand les données sont regroupées en classes, la médiane se calcule par interpolation linéaire dans la classe médiane, celle où l’effectif cumulé dépasse N/2, relation (1) [1]. Dans cette formule, a est la borne inférieure de la classe médiane, N<sub>cum</sub> l’effectif cumulé avant elle, n<sub>Me</sub> son effectif et h son amplitude.",
      use: "On construit la colonne des effectifs cumulés, on repère la première classe dont le cumul atteint N/2, puis on applique la formule. On suppose que les valeurs sont réparties uniformément dans la classe, ce qui donne une estimation et non la valeur exacte.",
      fields: "Cette méthode s’applique aux données publiées par tranches : pyramides des âges, tranches de revenus, classes de consommation d’électricité ou de diamètre de pièces usinées en contrôle qualité.",
      example: "Classes [0;10[ : 5, [10;20[ : 12, [20;30[ : 18, [30;40[ : 10, [40;50[ : 5, avec N = 50. Les cumuls sont 5, 17, 35 : N/2 = 25 tombe dans [20;30[. Me = 20 + (25 − 17) / 18 × 10 ≈ 24,44.",
    },
    en: {
      title: "Median of grouped data",
      lead: "For classes, the median is found by interpolation inside the median class.",
      definition: "When data are grouped into classes, the median is found by linear interpolation inside the median class, the one where the cumulative frequency passes N/2, relation (1) [1]. Here a is the lower bound of the median class, N<sub>cum</sub> the cumulative frequency before it, n<sub>Me</sub> its frequency and h its width.",
      use: "Build the cumulative frequency column, find the first class whose cumulative total reaches N/2, then apply the formula. It assumes values are spread evenly within the class, so it gives an estimate rather than the exact value.",
      fields: "The method applies to data published in bands: age pyramids, income brackets, electricity consumption classes or machined-part diameter classes in quality control.",
      example: "Classes [0;10[ : 5, [10;20[ : 12, [20;30[ : 18, [30;40[ : 10, [40;50[ : 5, with N = 50. Cumulative totals are 5, 17, 35: N/2 = 25 falls in [20;30[. Me = 20 + (25 − 17) / 18 × 10 ≈ 24.44.",
    },
  },
  "Le mode": {
    fr: {
      lead: "Le mode est la valeur la plus fréquente.",
      definition: "Le mode Mo est la valeur qui apparaît le plus souvent dans une série [1]. Une série peut avoir un mode, deux modes (bimodale) ou davantage. Pour une série groupée, on repère la classe modale, de plus grand effectif, puis on interpole avec la relation (1), où Δ<sub>1</sub> et Δ<sub>2</sub> sont les écarts d’effectif avec la classe précédente et la classe suivante.",
      use: "Pour des valeurs isolées, on compte simplement les occurrences. Le mode est le seul indicateur de position utilisable pour des données qualitatives, comme une couleur ou une marque. Une série bimodale signale souvent un mélange de deux populations, qu’il vaut mieux analyser séparément.",
      fields: "Le mode sert en commerce pour la taille ou le modèle le plus vendu, en contrôle qualité pour le défaut le plus fréquent et en réseaux électriques pour la tranche horaire de consommation la plus courante.",
      example: "Pour la série groupée de la carte précédente, la classe modale est [20;30[ avec 18 valeurs. Δ<sub>1</sub> = 18 − 12 = 6 et Δ<sub>2</sub> = 18 − 10 = 8, donc Mo = 20 + 6 / (6 + 8) × 10 ≈ 24,29.",
    },
    en: {
      title: "The mode",
      lead: "The mode is the most frequent value.",
      definition: "The mode Mo is the value that occurs most often in a data set [1]. A data set can have one mode, two (bimodal) or more. For grouped data, find the modal class, with the highest frequency, then interpolate with relation (1), where Δ<sub>1</sub> and Δ<sub>2</sub> are the frequency differences with the previous and next classes.",
      use: "For single values, just count occurrences. The mode is the only measure of position that works for qualitative data, such as a colour or a brand. A bimodal distribution often signals a mix of two populations, best analysed separately.",
      fields: "The mode is used in retail for the best-selling size or model, in quality control for the most frequent defect and in power networks for the most common consumption time band.",
      example: "For the grouped data of the previous card, the modal class is [20;30[ with 18 values. Δ<sub>1</sub> = 18 − 12 = 6 and Δ<sub>2</sub> = 18 − 10 = 8, so Mo = 20 + 6 / (6 + 8) × 10 ≈ 24.29.",
    },
  },
  "Les quartiles": {
    fr: {
      lead: "Les quartiles coupent la série triée en quatre parts égales.",
      definition: "Les quartiles partagent une série triée en quatre groupes de même effectif [1]. Le premier quartile Q1 laisse 25 % des valeurs en dessous de lui, le deuxième Q2 est la médiane et le troisième Q3 laisse 75 % des valeurs en dessous. Leur rang dans la série triée est donné par la relation (1).",
      use: "On trie la série, on calcule le rang N/4 pour Q1 et 3N/4 pour Q3, puis on lit la valeur à ce rang ; pour des classes, on interpole comme pour la médiane. Les quartiles servent à tracer la boîte à moustaches et à repérer les valeurs aberrantes, souvent définies comme situées à plus de 1,5 fois l’écart interquartile au-delà de Q1 ou Q3.",
      fields: "Les quartiles sont utilisés pour situer un étudiant dans sa promotion, comparer des salaires, définir des seuils de consommation d’énergie et résumer les temps de réponse d’un système informatique.",
      example: "Pour les ventes de l’examen triées (300, 340, 380, 400, 420, 420, 440, 460, 460, 480, 500, 530), N = 12. Le rang de Q1 est 3, donc Q1 = 380 ; le rang de Q3 est 9, donc Q3 = 460.",
    },
    en: {
      title: "Quartiles",
      lead: "Quartiles split the sorted data into four equal parts.",
      definition: "Quartiles divide sorted data into four groups of equal size [1]. The first quartile Q1 has 25 % of values below it, the second Q2 is the median and the third Q3 has 75 % of values below it. Their rank in the sorted data is given by relation (1).",
      use: "Sort the data, compute rank N/4 for Q1 and 3N/4 for Q3, then read the value at that rank; for classes, interpolate as for the median. Quartiles are used to draw the box plot and spot outliers, often defined as lying more than 1.5 times the interquartile range beyond Q1 or Q3.",
      fields: "Quartiles are used to place a student within their year group, compare salaries, set energy-consumption thresholds and summarise a computer system’s response times.",
      example: "For the exam sales sorted (300, 340, 380, 400, 420, 420, 440, 460, 460, 480, 500, 530), N = 12. Q1’s rank is 3, so Q1 = 380; Q3’s rank is 9, so Q3 = 460.",
    },
  },
  "Étendue et écart interquartile": {
    fr: {
      lead: "Deux mesures simples de dispersion, l’une sensible aux extrêmes, l’autre robuste.",
      definition: "L’étendue est la différence entre la plus grande et la plus petite valeur d’une série, max − min [1]. L’écart interquartile est la différence Q3 − Q1 : il mesure la largeur des 50 % de valeurs du milieu. L’étendue dépend uniquement des deux valeurs extrêmes, alors que l’écart interquartile les ignore.",
      use: "L’étendue donne un ordre de grandeur rapide de la dispersion, mais une seule valeur aberrante suffit à la gonfler. L’écart interquartile est plus robuste et se combine naturellement avec la médiane pour décrire une série asymétrique. Les deux s’expriment dans l’unité des données.",
      fields: "L’étendue est utilisée en contrôle qualité sur de petits échantillons, comme dans les cartes de contrôle de production, tandis que l’écart interquartile sert à décrire des salaires, des temps de trajet ou des mesures bruitées contenant des valeurs aberrantes.",
      example: "Pour les ventes de l’examen, l’étendue vaut 530 − 300 = 230, et l’écart interquartile vaut 460 − 380 = 80. Si un mois exceptionnel montait à 900, l’étendue passerait à 600, alors que l’écart interquartile ne bougerait presque pas.",
    },
    en: {
      title: "Range and interquartile range",
      lead: "Two simple measures of spread, one sensitive to extremes, the other robust.",
      definition: "The range is the difference between the largest and smallest values, max − min [1]. The interquartile range is Q3 − Q1: it measures the width of the middle 50 % of values. The range depends only on the two extremes, while the interquartile range ignores them.",
      use: "The range gives a quick idea of spread, but a single outlier is enough to inflate it. The interquartile range is more robust and pairs naturally with the median to describe skewed data. Both are in the data’s unit.",
      fields: "The range is used in quality control on small samples, as in production control charts, while the interquartile range describes salaries, travel times or noisy measurements containing outliers.",
      example: "For the exam sales, the range is 530 − 300 = 230, and the interquartile range is 460 − 380 = 80. If one exceptional month reached 900, the range would jump to 600, while the interquartile range would barely move.",
    },
  },
  "La variance": {
    fr: {
      lead: "La variance mesure la dispersion des valeurs autour de la moyenne.",
      definition: "La variance V est la moyenne des carrés des écarts à la moyenne, relation (1) [1]. Sa seconde forme, dite formule de Kœnig, écrit la variance comme la moyenne des carrés moins le carré de la moyenne. Une variance nulle signifie que toutes les valeurs sont égales ; plus elle est grande, plus les valeurs sont dispersées.",
      use: "On calcule la moyenne, puis soit chaque écart au carré, soit la somme des x<sub>i</sub>² pour la formule de Kœnig, plus rapide à la calculatrice. La variance s’exprime dans le carré de l’unité des données, ce qui la rend difficile à interpréter directement ; on utilise donc surtout sa racine, l’écart-type.",
      fields: "La variance est au cœur de l’analyse de risque en finance, du contrôle qualité, de l’ANOVA, du calcul de la puissance d’un bruit en électronique et de la régression linéaire.",
      example: "Série 2, 4, 6 : x̄ = 4. Écarts au carré : 4, 0, 4, donc V = 8 / 3 ≈ 2,67. Avec Kœnig : (4 + 16 + 36) / 3 − 16 = 18,67 − 16 ≈ 2,67, le même résultat.",
    },
    en: {
      title: "Variance",
      lead: "Variance measures how spread out values are around the mean.",
      definition: "The variance V is the mean of the squared deviations from the mean, relation (1) [1]. Its second form, König’s formula, writes the variance as the mean of the squares minus the square of the mean. Zero variance means all values are equal; the larger it is, the more spread out the values.",
      use: "Compute the mean, then either each squared deviation or the sum of the x<sub>i</sub>² for König’s formula, which is quicker on a calculator. Variance is in the squared unit of the data, which makes it hard to interpret directly, so its square root, the standard deviation, is used more.",
      fields: "Variance is central to risk analysis in finance, quality control, ANOVA, computing noise power in electronics and linear regression.",
      example: "Data 2, 4, 6: x̄ = 4. Squared deviations: 4, 0, 4, so V = 8 / 3 ≈ 2.67. With König: (4 + 16 + 36) / 3 − 16 = 18.67 − 16 ≈ 2.67, the same result.",
    },
  },
  "Attention : variance groupée": {
    fr: {
      lead: "Pour une série groupée, il faut le carré des valeurs et retirer le carré de la moyenne.",
      definition: "Les notes donnent V = (1/N) Σ n<sub>i</sub>x<sub>i</sub> pour la variance groupée, mais cette expression est en réalité la moyenne [1]. La formule correcte est la relation (1) : on pondère les carrés x<sub>i</sub>² par les effectifs, on divise par N, puis on retire le carré de la moyenne.",
      use: "Pour éviter l’erreur, on ajoute au tableau une colonne n<sub>i</sub>x<sub>i</sub> pour la moyenne et une colonne n<sub>i</sub>x<sub>i</sub>² pour la variance. Un bon contrôle consiste à vérifier que le résultat est positif et du bon ordre de grandeur : si la « variance » obtenue est égale à la moyenne, le carré a été oublié.",
      fields: "La variance groupée sert dès que les données arrivent par classes : enquêtes, relevés de consommation par tranches, statistiques de production et histogrammes de mesures.",
      example: "Pour la série groupée de la carte « Médiane d’une série groupée », Σ n<sub>i</sub>x<sub>i</sub> = 1 230 et Σ n<sub>i</sub>x<sub>i</sub>² = 36 450, avec N = 50. La formule fausse donne 24,6, la moyenne ; la bonne donne 36 450 / 50 − 24,6² = 729 − 605,16 = 123,84.",
    },
    en: {
      title: "Careful: grouped variance",
      lead: "For grouped data, square the values and subtract the square of the mean.",
      definition: "The notes give V = (1/N) Σ n<sub>i</sub>x<sub>i</sub> for grouped variance, but that expression is actually the mean [1]. The correct formula is relation (1): weight the squares x<sub>i</sub>² by the frequencies, divide by N, then subtract the square of the mean.",
      use: "To avoid the mistake, add a column n<sub>i</sub>x<sub>i</sub> for the mean and a column n<sub>i</sub>x<sub>i</sub>² for the variance. A good check is that the result is positive and of a sensible size: if the “variance” equals the mean, the square was forgotten.",
      fields: "Grouped variance is needed whenever data come in classes: surveys, consumption readings by band, production statistics and measurement histograms.",
      example: "For the grouped data on the “Median of grouped data” card, Σ n<sub>i</sub>x<sub>i</sub> = 1,230 and Σ n<sub>i</sub>x<sub>i</sub>² = 36,450, with N = 50. The wrong formula gives 24.6, the mean; the correct one gives 36,450 / 50 − 24.6² = 729 − 605.16 = 123.84.",
    },
  },
  "L'écart-type": {
    fr: {
      lead: "L’écart-type est la racine de la variance, dans l’unité des données.",
      definition: "L’écart-type σ est la racine carrée de la variance, relation (1) [1]. Contrairement à la variance, il s’exprime dans la même unité que les données, ce qui permet de l’interpréter directement comme un écart typique à la moyenne.",
      use: "On calcule la variance puis sa racine. Pour une loi normale, environ 68 % des valeurs se trouvent entre x̄ − σ et x̄ + σ, ce qui donne une lecture concrète. En mesure, l’écart-type de mesures répétées est l’incertitude type de l’instrument.",
      fields: "L’écart-type sert à exprimer l’incertitude d’une mesure, la tolérance d’une production, la volatilité d’une action, la variabilité d’une ressource solaire ou éolienne et la qualité d’un signal.",
      example: "Pour les ventes de l’examen, V ≈ 3 985,4, donc σ = √3 985,4 ≈ 63,13, soit environ 631 300 DH. Un mois typique s’écarte donc d’environ 63 unités de la moyenne de 427,5.",
    },
    en: {
      title: "Standard deviation",
      lead: "The standard deviation is the square root of the variance, in the data’s unit.",
      definition: "The standard deviation σ is the square root of the variance, relation (1) [1]. Unlike the variance, it is in the same unit as the data, so it can be read directly as a typical deviation from the mean.",
      use: "Compute the variance, then its square root. For a normal distribution, about 68 % of values lie between x̄ − σ and x̄ + σ, which gives a concrete reading. In measurement, the standard deviation of repeated readings is the instrument’s standard uncertainty.",
      fields: "The standard deviation expresses measurement uncertainty, production tolerance, a share’s volatility, the variability of solar or wind resources and signal quality.",
      example: "For the exam sales, V ≈ 3,985.4, so σ = √3,985.4 ≈ 63.13, about 631,300 DH. A typical month is therefore about 63 units away from the mean of 427.5.",
    },
  },
  "Coefficient de variation": {
    fr: {
      lead: "Le coefficient de variation compare la dispersion de séries de tailles ou d’unités différentes.",
      definition: "Le coefficient de variation CV est l’écart-type rapporté à la moyenne, exprimé en pourcentage, relation (1) [1]. Comme il n’a pas d’unité, il permet de comparer la dispersion de séries de moyennes ou d’unités différentes. Le nom correct est coefficient de variation, et non « coefficient de variance » comme dans les notes.",
      use: "On divise σ par x̄ et on multiplie par 100. Un repère courant considère une série comme homogène quand le CV est inférieur à 15 %. Le CV n’a de sens que pour des données positives avec une moyenne nettement différente de zéro.",
      fields: "Le CV sert à comparer la régularité de deux machines, la stabilité de deux sources d’énergie, la précision relative de deux instruments ou le risque relatif de deux investissements.",
      example: "Les ventes de l’examen ont σ = 63,13 et x̄ = 427,5, soit CV ≈ 14,8 %, et les frais de publicité ont σ = 7,49 et ȳ = 17,17, soit CV ≈ 43,6 %. Les frais sont donc presque trois fois plus dispersés, même si leur écart-type est plus petit.",
    },
    en: {
      title: "Coefficient of variation",
      lead: "The coefficient of variation compares the spread of data with different sizes or units.",
      definition: "The coefficient of variation CV is the standard deviation relative to the mean, expressed as a percentage, relation (1) [1]. Since it has no unit, it compares the spread of data with different means or units. The correct name is coefficient of variation, not “coefficient of variance” as in the notes.",
      use: "Divide σ by x̄ and multiply by 100. A common rule of thumb treats data as homogeneous when CV is below 15 %. CV only makes sense for positive data with a mean clearly different from zero.",
      fields: "CV is used to compare the consistency of two machines, the stability of two energy sources, the relative precision of two instruments or the relative risk of two investments.",
      example: "The exam sales have σ = 63.13 and x̄ = 427.5, so CV ≈ 14.8 %, and the advertising costs have σ = 7.49 and ȳ = 17.17, so CV ≈ 43.6 %. The costs are almost three times more spread out, even though their standard deviation is smaller.",
    },
  },
  "Exemple rapide": {
    fr: {
      lead: "Un exemple complet en cinq valeurs : moyenne, variance, écart-type et CV.",
      definition: "Cette carte enchaîne les indicateurs descriptifs sur la série 6, 8, 10, 12, 14 : la moyenne, la variance comme moyenne des carrés des écarts, l’écart-type comme racine de la variance et le coefficient de variation comme rapport de l’écart-type à la moyenne [1]. Elle montre l’ordre logique des calculs, chaque indicateur reposant sur le précédent.",
      use: "Face à une série, on suit toujours le même ordre : trier, calculer la moyenne et la médiane, puis la variance, l’écart-type et le CV. Présenter les calculs dans un tableau avec une colonne pour les écarts au carré limite les erreurs et facilite la relecture.",
      fields: "Ce déroulé sert dans tout rapport de laboratoire, toute analyse de mesures répétées et tout résumé de données avant une analyse plus poussée comme la régression ou l’ANOVA.",
      example: "Série 6, 8, 10, 12, 14 : x̄ = 50 / 5 = 10. Écarts au carré : 16, 4, 0, 4, 16, de somme 40, donc V = 40 / 5 = 8. σ = √8 ≈ 2,83 et CV = 2,83 / 10 ≈ 28,3 %.",
    },
    en: {
      title: "Quick example",
      lead: "A full example with five values: mean, variance, standard deviation and CV.",
      definition: "This card chains the descriptive measures on the data 6, 8, 10, 12, 14: the mean, the variance as the mean of squared deviations, the standard deviation as its square root and the coefficient of variation as the standard deviation over the mean [1]. It shows the logical order of calculation, each measure building on the previous one.",
      use: "Faced with a data set, always follow the same order: sort, compute the mean and median, then the variance, standard deviation and CV. Laying out the work in a table with a column for squared deviations limits mistakes and makes checking easier.",
      fields: "This sequence appears in every lab report, every analysis of repeated measurements and every data summary before deeper analysis such as regression or ANOVA.",
      example: "Data 6, 8, 10, 12, 14: x̄ = 50 / 5 = 10. Squared deviations: 16, 4, 0, 4, 16, summing to 40, so V = 40 / 5 = 8. σ = √8 ≈ 2.83 and CV = 2.83 / 10 ≈ 28.3 %.",
    },
  },
};
