import type { CardDetail } from '../types';

/** Intervalle de confiance. */
export const ic: Record<string, CardDetail> = {
  "L'idée": {
    fr: {
      lead: "Un intervalle qui contient la vraie moyenne avec une confiance choisie.",
      definition: "Un intervalle de confiance est une plage de valeurs, calculée à partir d’un échantillon, qui contient la vraie moyenne μ de la population avec un niveau de confiance choisi, en général 90, 95 ou 99 % [1]. La moyenne x̄ d’un échantillon varie d’un échantillon à l’autre ; l’intervalle traduit cette incertitude au lieu de donner une valeur unique.",
      use: "On choisit le niveau de confiance, on mesure un échantillon, puis on construit l’intervalle autour de x̄. Un niveau de 95 % signifie que, si l’on répétait l’expérience un grand nombre de fois, environ 95 % des intervalles obtenus contiendraient μ ; il ne dit pas que μ change, mais que la méthode se trompe 5 fois sur 100.",
      fields: "Les intervalles de confiance accompagnent les sondages, les mesures de laboratoire, les essais de durée de vie de composants, les estimations de consommation moyenne et les essais cliniques.",
      example: "Un sondage auprès de 100 foyers donne une consommation moyenne de 250 kWh par mois. Annoncer « entre 243 et 257 kWh avec 95 % de confiance » est plus honnête qu’annoncer 250 kWh, car un autre échantillon aurait donné une autre moyenne.",
    },
    en: {
      title: "The idea",
      lead: "An interval that contains the true mean with a chosen confidence.",
      definition: "A confidence interval is a range of values, computed from a sample, that contains the population’s true mean μ with a chosen confidence level, usually 90, 95 or 99 % [1]. A sample mean x̄ varies from sample to sample; the interval expresses that uncertainty instead of giving a single value.",
      use: "Choose the confidence level, measure a sample, then build the interval around x̄. A 95 % level means that if the experiment were repeated many times, about 95 % of the intervals would contain μ; μ does not change, but the method is wrong 5 times in 100.",
      fields: "Confidence intervals accompany opinion polls, laboratory measurements, component lifetime tests, estimates of average consumption and clinical trials.",
      example: "A survey of 100 households gives a mean consumption of 250 kWh per month. Stating “between 243 and 257 kWh with 95 % confidence” is more honest than stating 250 kWh, since another sample would have given another mean.",
    },
  },
  "La formule (σ connu)": {
    fr: {
      lead: "x̄ plus ou moins z fois l’écart-type de la moyenne.",
      definition: "Quand l’écart-type σ de la population est connu, l’intervalle de confiance de la moyenne est donné par la relation (1), où x̄ est la moyenne de l’échantillon, n sa taille et z la valeur critique de la loi normale [1]. On prend z = 1,645 pour 90 %, 1,96 pour 95 % et 2,576 pour 99 %. Le terme σ/√n est l’écart-type de la moyenne d’échantillon.",
      use: "On calcule σ/√n, on le multiplie par z pour obtenir la marge, puis on retranche et on ajoute cette marge à x̄. Si σ est inconnu et l’échantillon petit, on remplace σ par l’écart-type de l’échantillon et z par une valeur de la loi de Student, plus grande.",
      fields: "Cette formule sert pour estimer la valeur moyenne d’une résistance, le rendement moyen d’un panneau, le temps moyen de réparation d’une machine ou la note moyenne d’une promotion.",
      example: "Un échantillon de 64 résistances donne x̄ = 12,4 Ω, avec σ = 2 Ω. σ/√n = 2 / 8 = 0,25 et la marge vaut 1,96 × 0,25 = 0,49, donc l’IC à 95 % est [11,91 ; 12,89] Ω.",
    },
    en: {
      title: "The formula (σ known)",
      lead: "x̄ plus or minus z times the standard error.",
      definition: "When the population standard deviation σ is known, the confidence interval for the mean is given by relation (1), where x̄ is the sample mean, n the sample size and z the normal critical value [1]. Use z = 1.645 for 90 %, 1.96 for 95 % and 2.576 for 99 %. The term σ/√n is the standard deviation of the sample mean.",
      use: "Compute σ/√n, multiply by z to get the margin, then subtract it from and add it to x̄. If σ is unknown and the sample small, replace σ by the sample standard deviation and z by a larger Student t value.",
      fields: "The formula estimates a resistor batch’s mean value, a panel’s mean efficiency, a machine’s mean repair time or a class’s mean mark.",
      example: "A sample of 64 resistors gives x̄ = 12.4 Ω, with σ = 2 Ω. σ/√n = 2 / 8 = 0.25 and the margin is 1.96 × 0.25 = 0.49, so the 95 % interval is [11.91 ; 12.89] Ω.",
    },
  },
  "Attention : z n'est pas 0,975": {
    fr: {
      lead: "0,975 est une probabilité de la table ; la valeur à mettre dans la formule est 1,96.",
      definition: "Les notes calculent l’intervalle à 95 % en mettant 0,975 à la place de z [1]. Or 0,975 est la probabilité Φ(z) lue dans la table, celle qui laisse 2,5 % dans chaque queue de la courbe ; la valeur à utiliser dans la formule est le z correspondant, soit 1,96. Confondre les deux rend l’intervalle environ deux fois trop étroit.",
      use: "Pour un niveau de confiance 1 − α, on cherche dans le corps de la table la probabilité 1 − α/2, puis on lit z en marge. Pour 95 %, on cherche 0,975 et on lit 1,96 ; pour 90 %, on cherche 0,95 et on lit 1,645. La formule n’utilise jamais la probabilité elle-même.",
      fields: "L’erreur se retrouve dans tous les calculs d’intervalles et de tests : rapports de laboratoire, contrôle qualité, sondages. Un intervalle trop étroit fait croire à une précision qui n’existe pas.",
      example: "Avec x̄ = 50, σ = 10 et n = 100, σ/√n = 1. Avec z = 1,96, l’IC à 95 % est [48,04 ; 51,96]. Avec 0,975 par erreur, on obtiendrait [49,025 ; 50,975], beaucoup trop étroit.",
    },
    en: {
      title: "Careful: z is not 0.975",
      lead: "0.975 is a table probability; the value for the formula is 1.96.",
      definition: "The notes compute the 95 % interval with 0.975 in place of z [1]. But 0.975 is the probability Φ(z) read in the table, the one leaving 2.5 % in each tail; the value to use in the formula is the matching z, which is 1.96. Mixing them up makes the interval about half as wide as it should be.",
      use: "For a confidence level 1 − α, look up the probability 1 − α/2 in the body of the table, then read z in the margin. For 95 %, look up 0.975 and read 1.96; for 90 %, look up 0.95 and read 1.645. The formula never uses the probability itself.",
      fields: "The mistake shows up in every interval and test calculation: lab reports, quality control, polls. Too narrow an interval suggests precision that does not exist.",
      example: "With x̄ = 50, σ = 10 and n = 100, σ/√n = 1. With z = 1.96, the 95 % interval is [48.04 ; 51.96]. Using 0.975 by mistake would give [49.025 ; 50.975], far too narrow.",
    },
  },
  "La marge d'erreur E": {
    fr: {
      lead: "La demi-largeur de l’intervalle de confiance.",
      definition: "La marge d’erreur E est la demi-largeur de l’intervalle de confiance, E = z · σ/√n, relation (1) [1]. Elle augmente avec le niveau de confiance, car z grandit, et avec la dispersion σ, et elle diminue quand la taille n de l’échantillon augmente.",
      use: "On présente un résultat sous la forme x̄ ± E. Pour réduire E, on peut accepter une confiance plus faible ou mesurer plus d’individus ; la dispersion σ dépend de la population et ne se choisit généralement pas, sauf en améliorant l’instrument de mesure.",
      fields: "La marge d’erreur est publiée avec chaque sondage, chaque estimation de production et chaque résultat de mesure, où elle s’appelle aussi incertitude élargie.",
      example: "Avec σ = 10 et n = 100, σ/√n = 1 : la marge vaut 1,645 à 90 %, 1,96 à 95 % et 2,576 à 99 %. Passer de 95 % à 99 % de confiance élargit donc la marge d’environ 31 %.",
    },
    en: {
      title: "Margin of error E",
      lead: "Half the width of the confidence interval.",
      definition: "The margin of error E is half the width of the confidence interval, E = z · σ/√n, relation (1) [1]. It grows with the confidence level, since z grows, and with the spread σ, and shrinks as the sample size n grows.",
      use: "Report a result as x̄ ± E. To reduce E, accept lower confidence or measure more individuals; the spread σ belongs to the population and usually cannot be chosen, except by improving the measuring instrument.",
      fields: "The margin of error is published with every poll, every production estimate and every measurement result, where it is also called expanded uncertainty.",
      example: "With σ = 10 and n = 100, σ/√n = 1: the margin is 1.645 at 90 %, 1.96 at 95 % and 2.576 at 99 %. Going from 95 % to 99 % confidence widens the margin by about 31 %.",
    },
  },
  "Taille d'échantillon": {
    fr: {
      lead: "Combien de mesures faut-il pour garantir une marge donnée ?",
      definition: "Pour garantir une marge d’erreur au plus égale à E, la taille d’échantillon nécessaire se déduit de la formule de la marge, relation (1) : n = (z · σ / E)² [1]. Le résultat est presque toujours décimal, et on l’arrondit toujours à l’entier supérieur, sinon la marge obtenue dépasserait légèrement la marge demandée.",
      use: "On fixe le niveau de confiance, donc z, la marge voulue E et une valeur de σ, connue ou estimée par une petite étude préalable. On calcule n et on arrondit au-dessus. Le coût de l’étude augmente vite, car n varie avec le carré de z/E.",
      fields: "Ce calcul se fait avant tout sondage, campagne de mesures, essai de fiabilité ou contrôle par échantillonnage d’un lot de production, pour ne mesurer ni trop ni trop peu.",
      example: "Pour σ = 15, à 99 % (z = 2,576) et E = 3 : n = (2,576 × 15 / 3)² = 12,88² ≈ 165,9, donc 166 personnes. À 95 % (z = 1,96), n = 9,8² = 96,04, donc 97.",
    },
    en: {
      title: "Sample size",
      lead: "How many measurements are needed to guarantee a given margin?",
      definition: "To guarantee a margin of error of at most E, the required sample size follows from the margin formula, relation (1): n = (z · σ / E)² [1]. The result is almost always a decimal and is always rounded up, otherwise the margin achieved would slightly exceed the one required.",
      use: "Fix the confidence level, hence z, the desired margin E and a value of σ, known or estimated from a small pilot study. Compute n and round up. The cost of a study rises quickly, since n grows with the square of z/E.",
      fields: "This calculation comes before every poll, measurement campaign, reliability test or sampling inspection of a production batch, so as to measure neither too much nor too little.",
      example: "For σ = 15, at 99 % (z = 2.576) and E = 3: n = (2.576 × 15 / 3)² = 12.88² ≈ 165.9, so 166 people. At 95 % (z = 1.96), n = 9.8² = 96.04, so 97.",
    },
  },
  "Diviser l'erreur par 2": {
    fr: {
      lead: "Pour une marge deux fois plus petite, il faut quatre fois plus de données.",
      definition: "La marge d’erreur varie comme 1/√n : elle est inversement proportionnelle à la racine carrée de la taille de l’échantillon [1]. Pour diviser la marge par 2, il faut donc multiplier n par 2² = 4 ; pour la diviser par 10, il faut multiplier n par 100.",
      use: "Cette loi permet de juger vite si un gain de précision vaut son coût. Au-delà d’un certain point, augmenter l’échantillon rapporte peu, et il vaut mieux réduire σ, par exemple avec un meilleur instrument, ou accepter la précision obtenue.",
      fields: "La règle guide le budget des sondages et des essais, le nombre de mesures répétées en laboratoire et le moyennage des signaux en électronique, où moyenner 4 mesures divise le bruit par 2.",
      example: "Avec 100 mesures, la marge est de 2 Ω. Pour descendre à 1 Ω, il faut 400 mesures, et pour 0,5 Ω, il en faut 1 600. Chaque division par 2 de la marge coûte quatre fois plus de mesures.",
    },
    en: {
      title: "Halving the error",
      lead: "For half the margin, you need four times as much data.",
      definition: "The margin of error varies as 1/√n: it is inversely proportional to the square root of the sample size [1]. To halve the margin, multiply n by 2² = 4; to divide it by 10, multiply n by 100.",
      use: "This law quickly shows whether extra precision is worth its cost. Beyond a point, enlarging the sample gains little, and it is better to reduce σ, for instance with a better instrument, or accept the precision reached.",
      fields: "The rule guides budgets for polls and tests, the number of repeated readings in a lab and signal averaging in electronics, where averaging 4 readings halves the noise.",
      example: "With 100 readings, the margin is 2 Ω. To reach 1 Ω you need 400 readings, and for 0.5 Ω, 1,600. Each halving of the margin costs four times as many readings.",
    },
  },
};
