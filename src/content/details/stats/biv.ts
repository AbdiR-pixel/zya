import type { CardDetail } from '../types';

/** Statistique bivariée et régression. */
export const biv: Record<string, CardDetail> = {
  "La covariance": {
    fr: {
      lead: "La covariance dit si deux variables varient dans le même sens.",
      definition: "La covariance de deux variables x et y mesure leur tendance à varier ensemble ; elle se calcule comme la moyenne des produits x<sub>i</sub>y<sub>i</sub> moins le produit des moyennes, relation (1) [1]. Une covariance positive indique que les deux variables augmentent ensemble, une covariance négative que l’une augmente quand l’autre diminue.",
      use: "On calcule Σ x<sub>i</sub>y<sub>i</sub>, on divise par N, puis on retire x̄ · ȳ. Sa valeur dépend des unités des deux variables, donc sa taille seule ne dit pas si le lien est fort ; on la normalise ensuite pour obtenir le coefficient de corrélation r et on l’utilise pour calculer la pente de la droite de régression.",
      fields: "La covariance sert en finance pour composer des portefeuilles, en traitement du signal pour comparer deux signaux, en ingénierie pour relier une température à une consommation et en apprentissage automatique pour l’analyse en composantes principales.",
      example: "Pour x : 1, 2, 3, 4, 5 et y : 2, 4, 5, 4, 5, Σ xy = 66, x̄ = 3 et ȳ = 4. La covariance vaut 66 / 5 − 3 × 4 = 13,2 − 12 = 1,2 : elle est positive, donc y tend à augmenter avec x.",
    },
    en: {
      title: "Covariance",
      lead: "Covariance tells whether two variables move in the same direction.",
      definition: "The covariance of two variables x and y measures their tendency to vary together; it is the mean of the products x<sub>i</sub>y<sub>i</sub> minus the product of the means, relation (1) [1]. A positive covariance means both rise together; a negative one means one rises as the other falls.",
      use: "Compute Σ x<sub>i</sub>y<sub>i</sub>, divide by N, then subtract x̄ · ȳ. Its value depends on both variables’ units, so its size alone does not show whether the link is strong; it is then normalised to give the correlation coefficient r and used to compute the regression slope.",
      fields: "Covariance is used in finance to build portfolios, in signal processing to compare two signals, in engineering to link temperature to consumption and in machine learning for principal component analysis.",
      example: "For x: 1, 2, 3, 4, 5 and y: 2, 4, 5, 4, 5, Σ xy = 66, x̄ = 3 and ȳ = 4. The covariance is 66 / 5 − 3 × 4 = 13.2 − 12 = 1.2: positive, so y tends to rise with x.",
    },
  },
  "Attention : cov = 0": {
    fr: {
      lead: "Une covariance nulle exclut seulement un lien linéaire, pas tout lien.",
      definition: "Les notes affirment que si la covariance est nulle, il n’y a pas de lien entre les variables [1]. Plus précisément, une covariance nulle signifie l’absence de lien linéaire : les variables peuvent rester liées par une relation courbe, symétrique par exemple, que la covariance ne détecte pas.",
      use: "Avant de conclure à l’absence de lien, on trace toujours le nuage de points. Si les points forment une courbe, une parabole ou un cercle, on cherche un autre modèle, par exemple en transformant les variables, au lieu de s’arrêter à cov = 0.",
      fields: "Cette précaution compte en analyse de données expérimentales, en physique où de nombreuses lois sont quadratiques, comme la puissance P = R · I², et en apprentissage automatique, où l’on distingue corrélation linéaire et dépendance.",
      example: "Pour x : −2, −1, 0, 1, 2 et y = x² : 4, 1, 0, 1, 4, on a Σ xy = −8 − 1 + 0 + 1 + 8 = 0 et x̄ = 0, donc cov = 0. Pourtant y est entièrement déterminé par x : le lien existe, mais il n’est pas linéaire.",
    },
    en: {
      title: "Careful: cov = 0",
      lead: "Zero covariance rules out only a linear link, not every link.",
      definition: "The notes state that if covariance is zero, there is no link between the variables [1]. More precisely, zero covariance means there is no linear link: the variables can still be related by a curve, a symmetric one for example, that covariance does not detect.",
      use: "Before concluding there is no link, always plot the scatter diagram. If the points form a curve, a parabola or a circle, look for another model, for instance by transforming the variables, rather than stopping at cov = 0.",
      fields: "This care matters in experimental data analysis, in physics where many laws are quadratic, such as power P = R · I², and in machine learning, where linear correlation and dependence are distinguished.",
      example: "For x: −2, −1, 0, 1, 2 and y = x²: 4, 1, 0, 1, 4, Σ xy = −8 − 1 + 0 + 1 + 8 = 0 and x̄ = 0, so cov = 0. Yet y is fully determined by x: the link exists, but it is not linear.",
    },
  },
  "Le coefficient de corrélation r": {
    fr: {
      lead: "r mesure la force et le sens d’un lien linéaire, entre −1 et 1.",
      definition: "Le coefficient de corrélation linéaire r est la covariance divisée par le produit des écarts-types, relation (1) [1]. Il est toujours compris entre −1 et 1 : une valeur proche de 1 ou de −1 indique une forte liaison linéaire, positive ou négative, et une valeur proche de 0 une liaison linéaire faible ou absente.",
      use: "On calcule la covariance et les deux écarts-types, puis le rapport. On interprète |r| et son signe, et on regarde aussi le nuage de points. Une forte corrélation ne prouve pas une causalité : deux variables peuvent évoluer ensemble parce qu’une troisième les influence toutes les deux.",
      fields: "r sert à valider l’étalonnage d’un capteur, à relier la production solaire à l’ensoleillement, à étudier la relation entre publicité et ventes, et à choisir les variables d’un modèle prédictif.",
      example: "Pour la petite série x : 1 à 5, y : 2, 4, 5, 4, 5, cov = 1,2, σ<sub>x</sub> ≈ 1,414 et σ<sub>y</sub> ≈ 1,095. r = 1,2 / (1,414 × 1,095) ≈ 0,775 : liaison linéaire positive assez forte.",
    },
    en: {
      title: "Correlation coefficient r",
      lead: "r measures the strength and direction of a linear link, between −1 and 1.",
      definition: "The linear correlation coefficient r is the covariance divided by the product of the standard deviations, relation (1) [1]. It always lies between −1 and 1: a value near 1 or −1 means a strong linear link, positive or negative, and a value near 0 a weak or absent linear link.",
      use: "Compute the covariance and both standard deviations, then the ratio. Read |r| and its sign, and look at the scatter plot too. A strong correlation does not prove causation: two variables can move together because a third one drives both.",
      fields: "r is used to validate a sensor’s calibration, link solar output to sunshine, study the relation between advertising and sales, and select variables for a predictive model.",
      example: "For the small data set x: 1 to 5, y: 2, 4, 5, 4, 5, cov = 1.2, σ<sub>x</sub> ≈ 1.414 and σ<sub>y</sub> ≈ 1.095. r = 1.2 / (1.414 × 1.095) ≈ 0.775: a fairly strong positive linear link.",
    },
  },
  "Le coefficient de détermination r²": {
    fr: {
      lead: "r² donne la part des variations de y expliquée par la droite.",
      definition: "Le coefficient de détermination r² est le carré du coefficient de corrélation [1]. Il représente la proportion de la variance de y expliquée par la droite de régression : r² = 0,744 signifie que la droite rend compte de 74,4 % des variations de y, le reste étant dû à d’autres facteurs ou au hasard.",
      use: "On élève r au carré et on l’exprime en pourcentage. r² permet de juger la qualité d’un ajustement et de comparer plusieurs modèles sur les mêmes données. Un r² proche de 1 n’empêche pas un modèle d’être mauvais hors de l’intervalle observé.",
      fields: "r² est affiché par les tableurs à côté de toute courbe de tendance ; il sert à juger un étalonnage, une loi expérimentale, une prévision de consommation ou un modèle économique.",
      example: "Dans l’examen, la corrélation entre ventes et frais de publicité vaut r = 0,862, donc r² ≈ 0,744 : les frais de publicité expliquent environ 74 % des variations des ventes, et 26 % restent dus à d’autres causes.",
    },
    en: {
      title: "Coefficient of determination r²",
      lead: "r² gives the share of y’s variation explained by the line.",
      definition: "The coefficient of determination r² is the square of the correlation coefficient [1]. It is the proportion of y’s variance explained by the regression line: r² = 0.744 means the line accounts for 74.4 % of y’s variation, the rest being due to other factors or chance.",
      use: "Square r and express it as a percentage. r² is used to judge a fit and compare several models on the same data. An r² near 1 does not stop a model from being poor outside the observed range.",
      fields: "Spreadsheets show r² next to every trend line; it is used to judge a calibration, an experimental law, a consumption forecast or an economic model.",
      example: "In the exam, the correlation between sales and advertising costs is r = 0.862, so r² ≈ 0.744: advertising costs explain about 74 % of sales variation, and 26 % comes from other causes.",
    },
  },
  "Droite des moindres carrés": {
    fr: {
      lead: "La droite qui colle le mieux au nuage de points, au sens des carrés des écarts.",
      definition: "La droite des moindres carrés y = ax + b est celle qui minimise la somme des carrés des écarts verticaux entre les points et la droite [1]. Sa pente et son ordonnée à l’origine sont données par la relation (1) : la pente vaut la covariance divisée par la variance de x, et la droite passe toujours par le point moyen (x̄ ; ȳ).",
      use: "On calcule x̄, ȳ, la covariance et la variance de x, puis a et b. On vérifie le résultat en substituant x̄ : on doit retrouver ȳ. La droite sert ensuite à prévoir y pour une valeur de x, à condition de rester dans l’intervalle des données observées.",
      fields: "La régression linéaire sert à étalonner des capteurs, à estimer une résistance à partir de mesures de tension et de courant, à prévoir une consommation électrique ou des ventes, et à détecter une tendance dans une série temporelle.",
      example: "Pour la petite série x : 1 à 5, y : 2, 4, 5, 4, 5, cov = 1,2 et V(x) = 2, donc a = 0,6 et b = 4 − 0,6 × 3 = 2,2. La droite est y = 0,6x + 2,2, et pour x = 3,5 elle prévoit y = 4,3.",
    },
    en: {
      title: "Least-squares line",
      lead: "The line that best fits the scatter plot, in terms of squared deviations.",
      definition: "The least-squares line y = ax + b minimises the sum of squared vertical deviations between the points and the line [1]. Its slope and intercept are given by relation (1): the slope is the covariance over the variance of x, and the line always passes through the mean point (x̄ ; ȳ).",
      use: "Compute x̄, ȳ, the covariance and the variance of x, then a and b. Check the result by substituting x̄: you should get ȳ. The line is then used to predict y for a value of x, provided you stay within the observed data range.",
      fields: "Linear regression is used to calibrate sensors, estimate a resistance from voltage and current readings, forecast power consumption or sales, and detect a trend in a time series.",
      example: "For the small data set x: 1 to 5, y: 2, 4, 5, 4, 5, cov = 1.2 and V(x) = 2, so a = 0.6 and b = 4 − 0.6 × 3 = 2.2. The line is y = 0.6x + 2.2, and for x = 3.5 it predicts y = 4.3.",
    },
  },
  "Qui dépend de qui ?": {
    fr: {
      lead: "On divise toujours par la variance de la variable explicative.",
      definition: "Dans une régression, la variable expliquée est celle qu’on cherche à prévoir et se place à gauche de l’équation ; la variable explicative est celle qu’on connaît et se place à droite [1]. La pente se calcule en divisant la covariance par la variance de la variable explicative : inverser les rôles donne une autre droite.",
      use: "Avant tout calcul, on lit la question pour repérer quelle variable on veut prévoir. Pour « ventes = a · frais + b », les frais sont explicatifs, donc a = cov / V(frais). Les droites de y en x et de x en y ne coïncident que si la corrélation est parfaite.",
      fields: "Ce choix se fait dans tout modèle de prévision : la consommation expliquée par la température, la production solaire par l’ensoleillement, les ventes par la publicité, ou la tension de sortie d’un capteur par la grandeur mesurée.",
      example: "Dans l’examen, cov = 407,9 et V(frais) = 56,14, donc a = 407,9 / 56,14 ≈ 7,27. Diviser par V(ventes) ≈ 3 985 donnerait 0,102, la pente de la droite des frais en fonction des ventes, qui répond à une autre question.",
    },
    en: {
      title: "Which depends on which?",
      lead: "Always divide by the variance of the explanatory variable.",
      definition: "In a regression, the response variable is the one you want to predict and goes on the left of the equation; the explanatory variable is the one you know and goes on the right [1]. The slope is the covariance divided by the variance of the explanatory variable: swapping the roles gives a different line.",
      use: "Before calculating, read the question to see which variable is to be predicted. For “sales = a · costs + b”, costs are explanatory, so a = cov / V(costs). The lines of y on x and of x on y coincide only if the correlation is perfect.",
      fields: "This choice is made in every forecasting model: consumption explained by temperature, solar output by sunshine, sales by advertising, or a sensor’s output voltage by the measured quantity.",
      example: "In the exam, cov = 407.9 and V(costs) = 56.14, so a = 407.9 / 56.14 ≈ 7.27. Dividing by V(sales) ≈ 3,985 would give 0.102, the slope of costs against sales, which answers a different question.",
    },
  },
  "Prévision et extrapolation": {
    fr: {
      lead: "Une droite de régression ne vaut que dans l’intervalle des données observées.",
      definition: "Prévoir consiste à remplacer x par une valeur dans l’équation de la droite pour obtenir y [1]. Quand cette valeur de x se trouve dans l’intervalle des données observées, on parle d’interpolation ; quand elle en sort, on parle d’extrapolation, et rien ne garantit que la relation reste linéaire au-delà.",
      use: "Avant de prévoir, on vérifie que x est compris entre la plus petite et la plus grande valeur observée. Si ce n’est pas le cas, on signale que la prévision est peu fiable, et on l’accompagne si possible d’une marge d’erreur. Il faut aussi vérifier les unités, car les données sont souvent exprimées en milliers ou en dizaines de milliers.",
      fields: "La question se pose pour toute prévision de demande électrique, de ventes ou de dégradation d’un composant, et en étalonnage, où un capteur n’est fiable que sur la plage où il a été étalonné.",
      example: "Dans l’examen, les frais observés vont de 8 à 30 (×10 000 DH). Pour des frais de 25, la droite donne 7,266 × 25 + 302,8 ≈ 484,4, une interpolation fiable. Pour 55 000 DH, soit 5,5 unités, on sort des données et la prévision n’est pas fiable.",
    },
    en: {
      title: "Prediction and extrapolation",
      lead: "A regression line holds only within the range of the observed data.",
      definition: "Predicting means substituting a value of x into the line’s equation to get y [1]. When that x lies within the observed data range, it is interpolation; when it lies outside, it is extrapolation, and nothing guarantees the relation stays linear beyond it.",
      use: "Before predicting, check that x lies between the smallest and largest observed values. If not, state that the prediction is unreliable and, if possible, give a margin of error. Also check units, since data are often expressed in thousands or tens of thousands.",
      fields: "The issue arises in every forecast of electricity demand, sales or component wear, and in calibration, where a sensor is reliable only over the range it was calibrated on.",
      example: "In the exam, observed costs range from 8 to 30 (×10,000 DH). For costs of 25, the line gives 7.266 × 25 + 302.8 ≈ 484.4, a reliable interpolation. For 55,000 DH, or 5.5 units, we leave the data and the prediction is unreliable.",
    },
  },
  "Ajustement exponentiel": {
    fr: {
      lead: "Un logarithme transforme une croissance exponentielle en droite.",
      definition: "Pour un modèle y = B · A<sup>x</sup>, on prend le logarithme népérien : ln y = x · ln A + ln B, qui est une droite entre x et Y = ln y [1]. On fait donc une régression linéaire de ln y en fonction de x, puis on retrouve A et B par l’exponentielle de la pente et de l’ordonnée à l’origine, relation (1).",
      use: "On calcule ln y pour chaque point, on ajuste la droite Y = αx + β, puis A = e<sup>α</sup> et B = e<sup>β</sup>. A − 1 donne le taux de croissance par unité de x. Le sujet écrit « Y = A^X + B », mais la forme habituelle et correcte est Y = B · A<sup>X</sup>.",
      fields: "L’ajustement exponentiel sert pour la croissance d’une population, la décharge d’un condensateur, la décroissance radioactive, l’amortissement d’un signal et l’évolution de la demande d’énergie.",
      example: "Dans l’examen, la régression de ln(ventes) en fonction des frais donne une pente de 0,01731 et une ordonnée de 5,749. A = e<sup>0,01731</sup> ≈ 1,0175 et B = e<sup>5,749</sup> ≈ 313,9 : chaque unité de frais augmente les ventes d’environ 1,75 %.",
    },
    en: {
      title: "Exponential fit",
      lead: "A logarithm turns exponential growth into a straight line.",
      definition: "For a model y = B · A<sup>x</sup>, take the natural logarithm: ln y = x · ln A + ln B, a straight line between x and Y = ln y [1]. So fit a linear regression of ln y on x, then recover A and B as the exponentials of the slope and intercept, relation (1).",
      use: "Compute ln y for each point, fit the line Y = αx + β, then A = e<sup>α</sup> and B = e<sup>β</sup>. A − 1 gives the growth rate per unit of x. The exam writes “Y = A^X + B”, but the usual and correct form is Y = B · A<sup>X</sup>.",
      fields: "Exponential fitting is used for population growth, capacitor discharge, radioactive decay, signal damping and the evolution of energy demand.",
      example: "In the exam, regressing ln(sales) on costs gives a slope of 0.01731 and an intercept of 5.749. A = e<sup>0.01731</sup> ≈ 1.0175 and B = e<sup>5.749</sup> ≈ 313.9: each unit of costs raises sales by about 1.75 %.",
    },
  },
  "Tableau de contingence": {
    fr: {
      lead: "Un tableau croisé pour deux variables regroupées en classes.",
      definition: "Un tableau de contingence croise deux variables en classes : chaque case contient l’effectif n<sub>ij</sub> des individus qui ont à la fois la modalité i de x et la modalité j de y [1]. Les totaux de lignes et de colonnes, appelés effectifs marginaux, permettent de calculer les moyennes et variances de chaque variable, et la double somme des n<sub>ij</sub>x<sub>i</sub>y<sub>j</sub> donne la covariance, relation (1).",
      use: "On ajoute une colonne et une ligne de totaux, on calcule x̄ et ȳ avec les effectifs marginaux, puis la covariance avec la double somme sur toutes les cases. Le tableau permet aussi de repérer visuellement une tendance : si les grands effectifs se placent sur une diagonale, les variables sont liées.",
      fields: "Les tableaux de contingence servent dans les enquêtes, les études de fiabilité qui croisent âge et pannes d’un équipement, l’analyse de la consommation selon la saison et la taille du foyer, et en médecine pour croiser un traitement et un résultat.",
      example: "Sur 10 jours, x = température (20 ou 30 °C) et y = consommation (5 ou 10 kWh) : (20 ; 5) : 4, (20 ; 10) : 1, (30 ; 5) : 1, (30 ; 10) : 4. x̄ = 25, ȳ = 7,5, ΣΣ n<sub>ij</sub>x<sub>i</sub>y<sub>j</sub> = 400 + 200 + 150 + 1 200 = 1 950, donc cov = 195 − 187,5 = 7,5 &gt; 0.",
    },
    en: {
      title: "Contingency table",
      lead: "A cross table for two variables grouped into classes.",
      definition: "A contingency table crosses two grouped variables: each cell holds the count n<sub>ij</sub> of individuals with category i of x and category j of y [1]. Row and column totals, the marginal frequencies, give each variable’s mean and variance, and the double sum of n<sub>ij</sub>x<sub>i</sub>y<sub>j</sub> gives the covariance, relation (1).",
      use: "Add a total row and column, compute x̄ and ȳ from the marginal frequencies, then the covariance from the double sum over all cells. The table also shows a trend at a glance: if large counts sit on a diagonal, the variables are linked.",
      fields: "Contingency tables are used in surveys, reliability studies crossing equipment age with failures, analysis of consumption by season and household size, and in medicine to cross a treatment with an outcome.",
      example: "Over 10 days, x = temperature (20 or 30 °C) and y = consumption (5 or 10 kWh): (20 ; 5): 4, (20 ; 10): 1, (30 ; 5): 1, (30 ; 10): 4. x̄ = 25, ȳ = 7.5, ΣΣ n<sub>ij</sub>x<sub>i</sub>y<sub>j</sub> = 400 + 200 + 150 + 1,200 = 1,950, so cov = 195 − 187.5 = 7.5 &gt; 0.",
    },
  },
};
