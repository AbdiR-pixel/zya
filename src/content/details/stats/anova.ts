import type { CardDetail } from '../types';

/** ANOVA à un facteur. */
export const anova: Record<string, CardDetail> = {
  "À quoi sert l'ANOVA ?": {
    fr: {
      lead: "Comparer les moyennes de plus de deux groupes en un seul test.",
      definition: "L’analyse de la variance à un facteur, ou ANOVA, est un test statistique qui compare les moyennes de plus de deux groupes indépendants en une seule fois [1]. Le facteur est la variable qui définit les groupes, par exemple une méthode d’enseignement, un fournisseur ou un réglage de machine, et la question posée est : ce facteur a-t-il un effet sur la moyenne ?",
      use: "On rassemble les mesures de chaque groupe, on vérifie les conditions d’application, puis on calcule la statistique F et on la compare à la table de Fisher. Si le test est significatif, on poursuit avec un test post-hoc pour savoir quels groupes diffèrent.",
      fields: "L’ANOVA sert à comparer des fournisseurs de composants, des réglages d’un procédé, des matériaux d’isolation, des méthodes pédagogiques, des engrais en agronomie ou des traitements en médecine.",
      example: "Un ingénieur compare la durée de vie, en centaines d’heures, de batteries de trois marques : A : 10, 12, 14 ; B : 15, 16, 17 ; C : 11, 13, 12. Les moyennes valent 12, 16 et 12 : l’ANOVA dira si l’écart de la marque B est réel ou dû au hasard.",
    },
    en: {
      title: "What is ANOVA for?",
      lead: "Comparing the means of more than two groups in a single test.",
      definition: "One-way analysis of variance, or ANOVA, is a statistical test that compares the means of more than two independent groups at once [1]. The factor is the variable defining the groups, such as a teaching method, a supplier or a machine setting, and the question is whether this factor affects the mean.",
      use: "Gather each group’s measurements, check the conditions, then compute the F statistic and compare it with the Fisher table. If the test is significant, follow up with a post-hoc test to find which groups differ.",
      fields: "ANOVA compares component suppliers, process settings, insulation materials, teaching methods, fertilisers in agronomy or treatments in medicine.",
      example: "An engineer compares battery lifetimes, in hundreds of hours, for three brands: A: 10, 12, 14; B: 15, 16, 17; C: 11, 13, 12. The means are 12, 16 and 12: ANOVA will tell whether brand B’s difference is real or due to chance.",
    },
  },
  "Pourquoi pas plusieurs tests t ?": {
    fr: {
      lead: "Multiplier les tests multiplie le risque de fausse alerte.",
      definition: "Chaque test t comparant deux moyennes au seuil de 5 % a 5 % de risque de conclure à tort à une différence [1]. Avec k comparaisons indépendantes, la probabilité de commettre au moins une erreur devient α<sub>global</sub> = 1 − 0,95<sup>k</sup>, relation (1), qui grandit vite avec le nombre de groupes. L’ANOVA teste tous les groupes en une fois en gardant un risque global de 5 %.",
      use: "On compte le nombre de comparaisons deux à deux, égal à g(g − 1)/2 pour g groupes, et on calcule le risque global. Dès trois groupes, on préfère l’ANOVA, puis un test post-hoc qui tient compte des comparaisons multiples.",
      fields: "Ce problème des comparaisons multiples se pose en contrôle qualité, en recherche médicale, en tests A/B de sites web et en génomique, où des milliers de comparaisons produisent forcément des faux positifs.",
      example: "Avec 3 groupes, il y a 3 comparaisons et α<sub>global</sub> = 1 − 0,95³ ≈ 14,3 %. Avec 5 groupes, il y en a 10 et α<sub>global</sub> = 1 − 0,95<sup>10</sup> ≈ 40,1 % : presque une chance sur deux de trouver une fausse différence.",
    },
    en: {
      title: "Why not several t-tests?",
      lead: "More tests mean more risk of a false alarm.",
      definition: "Each t-test comparing two means at the 5 % level has a 5 % risk of wrongly finding a difference [1]. With k independent comparisons, the probability of at least one error becomes α<sub>global</sub> = 1 − 0.95<sup>k</sup>, relation (1), which grows quickly with the number of groups. ANOVA tests all groups at once while keeping an overall risk of 5 %.",
      use: "Count the pairwise comparisons, g(g − 1)/2 for g groups, and compute the overall risk. From three groups on, prefer ANOVA, then a post-hoc test that accounts for multiple comparisons.",
      fields: "The multiple-comparisons problem arises in quality control, medical research, website A/B testing and genomics, where thousands of comparisons inevitably produce false positives.",
      example: "With 3 groups, there are 3 comparisons and α<sub>global</sub> = 1 − 0.95³ ≈ 14.3 %. With 5 groups, there are 10 and α<sub>global</sub> = 1 − 0.95<sup>10</sup> ≈ 40.1 %: almost a one-in-two chance of finding a false difference.",
    },
  },
  "Les hypothèses": {
    fr: {
      lead: "H₀ : toutes les moyennes sont égales ; H₁ : au moins une diffère.",
      definition: "L’ANOVA teste l’hypothèse nulle H<sub>0</sub> selon laquelle toutes les moyennes des groupes sont égales, μ<sub>1</sub> = μ<sub>2</sub> = … = μ<sub>k</sub>, contre l’hypothèse alternative H<sub>1</sub> selon laquelle au moins une moyenne est différente [1]. H<sub>1</sub> ne dit pas laquelle ni combien diffèrent. Le test suppose des groupes indépendants, des données à peu près normales et des variances proches.",
      use: "On énonce H<sub>0</sub> et H<sub>1</sub> en mots et en symboles avant tout calcul. On vérifie ensuite les conditions : indépendance par la façon dont les données ont été recueillies, normalité par un histogramme et égalité des variances en comparant les écarts-types des groupes, le plus grand ne devant pas dépasser environ deux fois le plus petit.",
      fields: "La formulation d’hypothèses est la base de tout test statistique : contrôle d’un lot, validation d’un nouveau procédé, comparaison de capteurs, études cliniques et expériences en laboratoire.",
      example: "Pour les batteries des marques A, B et C, H<sub>0</sub> : μ<sub>A</sub> = μ<sub>B</sub> = μ<sub>C</sub>, la marque n’a pas d’effet sur la durée de vie, et H<sub>1</sub> : au moins une marque a une durée de vie moyenne différente. Les écarts-types des groupes, 2, 1 et 1, restent dans un rapport de 2.",
    },
    en: {
      title: "The hypotheses",
      lead: "H₀: all means are equal; H₁: at least one differs.",
      definition: "ANOVA tests the null hypothesis H<sub>0</sub> that all group means are equal, μ<sub>1</sub> = μ<sub>2</sub> = … = μ<sub>k</sub>, against the alternative H<sub>1</sub> that at least one mean differs [1]. H<sub>1</sub> does not say which or how many differ. The test assumes independent groups, roughly normal data and similar variances.",
      use: "State H<sub>0</sub> and H<sub>1</sub> in words and symbols before calculating. Then check the conditions: independence from how the data were collected, normality from a histogram and equal variances by comparing group standard deviations, the largest not exceeding about twice the smallest.",
      fields: "Stating hypotheses is the basis of every statistical test: batch inspection, validating a new process, comparing sensors, clinical studies and laboratory experiments.",
      example: "For batteries of brands A, B and C, H<sub>0</sub>: μ<sub>A</sub> = μ<sub>B</sub> = μ<sub>C</sub>, brand has no effect on lifetime, and H<sub>1</sub>: at least one brand has a different mean lifetime. The group standard deviations, 2, 1 and 1, stay within a ratio of 2.",
    },
  },
  "Décomposer la variabilité": {
    fr: {
      lead: "La variabilité totale est la somme d’une part entre groupes et d’une part dans les groupes.",
      definition: "L’ANOVA repose sur la décomposition SCT = SCF + SCR [1]. La somme des carrés totale SCT mesure la variabilité de toutes les observations autour de la moyenne générale. La somme des carrés factorielle SCF, ou inter-groupes, mesure les écarts des moyennes de groupe à la moyenne générale, et la somme des carrés résiduelle SCR, ou intra-groupes, mesure les écarts à l’intérieur de chaque groupe.",
      use: "Si le facteur a un effet, les moyennes des groupes s’écartent beaucoup les unes des autres et SCF est grande par rapport à SCR. On calcule en général SCF et SCR, puis on vérifie que leur somme donne bien SCT, ce qui sert de contrôle des calculs.",
      fields: "Cette décomposition de la variance se retrouve en régression, où r² est le rapport de la variance expliquée à la variance totale, en plans d’expériences industriels et en contrôle statistique des procédés.",
      example: "Pour les batteries, la moyenne générale vaut G = 120 / 9 ≈ 13,33. On trouve SCF = 32, la part due à la marque, et SCR = 12, la part due aux différences entre batteries d’une même marque, donc SCT = 44.",
    },
    en: {
      title: "Splitting the variability",
      lead: "Total variability is the sum of a between-group part and a within-group part.",
      definition: "ANOVA rests on the split SCT = SCF + SCR [1]. The total sum of squares SCT measures the variability of all observations around the grand mean. The factor sum of squares SCF, or between-groups, measures how far group means lie from the grand mean, and the residual sum of squares SCR, or within-groups, measures the spread inside each group.",
      use: "If the factor has an effect, the group means lie far apart and SCF is large compared with SCR. Usually compute SCF and SCR, then check that their sum gives SCT, which serves as a check on the arithmetic.",
      fields: "This decomposition of variance appears in regression, where r² is explained over total variance, in industrial design of experiments and in statistical process control.",
      example: "For the batteries, the grand mean is G = 120 / 9 ≈ 13.33. SCF = 32, the part due to brand, and SCR = 12, the part due to differences between batteries of the same brand, so SCT = 44.",
    },
  },
  "Les formules des sommes de carrés": {
    fr: {
      lead: "SCF compare les moyennes de groupe à G ; SCR compare chaque valeur à la moyenne de son groupe.",
      definition: "Avec G la moyenne générale, x̄<sub>j</sub> la moyenne du groupe j et n<sub>j</sub> sa taille, les sommes de carrés sont données par la relation (1) [1]. SCF additionne, pour chaque groupe, l’écart au carré de sa moyenne à G multiplié par sa taille ; SCR additionne les écarts au carré de chaque observation x<sub>ij</sub> à la moyenne de son propre groupe.",
      use: "On présente les calculs dans un tableau : une colonne par groupe, avec sa moyenne, puis les écarts au carré. Pondérer SCF par n<sub>j</sub> est indispensable quand les groupes ont des tailles différentes. On peut obtenir SCT directement et retrouver SCR par différence.",
      fields: "Ces formules sont celles qu’appliquent les tableurs et les logiciels de statistiques ; les savoir calculer à la main permet de vérifier un résultat et de comprendre ce que mesure chaque terme.",
      example: "Batteries : SCF = 3(12 − 13,33)² + 3(16 − 13,33)² + 3(12 − 13,33)² ≈ 5,33 + 21,33 + 5,33 = 32. SCR : groupe A 4 + 0 + 4 = 8, groupe B 1 + 0 + 1 = 2, groupe C 1 + 1 + 0 = 2, donc SCR = 12.",
    },
    en: {
      title: "Sum of squares formulas",
      lead: "SCF compares group means with G; SCR compares each value with its group mean.",
      definition: "With G the grand mean, x̄<sub>j</sub> the mean of group j and n<sub>j</sub> its size, the sums of squares are given by relation (1) [1]. SCF adds, for each group, the squared distance from its mean to G times its size; SCR adds the squared distance from each observation x<sub>ij</sub> to its own group mean.",
      use: "Lay the work out in a table: one column per group, with its mean, then the squared deviations. Weighting SCF by n<sub>j</sub> is essential when groups differ in size. SCT can be computed directly and SCR found by subtraction.",
      fields: "These are the formulas spreadsheets and statistics software apply; computing them by hand lets you check a result and understand what each term measures.",
      example: "Batteries: SCF = 3(12 − 13.33)² + 3(16 − 13.33)² + 3(12 − 13.33)² ≈ 5.33 + 21.33 + 5.33 = 32. SCR: group A 4 + 0 + 4 = 8, group B 1 + 0 + 1 = 2, group C 1 + 1 + 0 = 2, so SCR = 12.",
    },
  },
  "Carrés moyens et F": {
    fr: {
      lead: "F compare la variabilité entre groupes à la variabilité dans les groupes.",
      definition: "Les carrés moyens s’obtiennent en divisant chaque somme de carrés par son nombre de degrés de liberté : CMF = SCF/(k − 1) et CMR = SCR/(N − k), où k est le nombre de groupes et N le nombre total d’observations, relation (1) [1]. La statistique de Fisher F = CMF/CMR compare la variabilité due au facteur à la variabilité due au hasard.",
      use: "Si H<sub>0</sub> est vraie, CMF et CMR estiment la même variance et F est proche de 1. Plus F est grand, plus l’effet du facteur est net. On garde les degrés de liberté k − 1 et N − k pour lire la valeur critique dans la table de Fisher.",
      fields: "La statistique F se retrouve en régression, pour tester la significativité globale d’un modèle, en plans d’expériences et dans la comparaison de deux variances, par exemple de deux machines.",
      example: "Batteries : k = 3 et N = 9, donc CMF = 32 / 2 = 16 et CMR = 12 / 6 = 2. F = 16 / 2 = 8 : la variabilité entre marques est huit fois plus grande que la variabilité entre batteries d’une même marque.",
    },
    en: {
      title: "Mean squares and F",
      lead: "F compares between-group variability with within-group variability.",
      definition: "Mean squares are each sum of squares divided by its degrees of freedom: CMF = SCF/(k − 1) and CMR = SCR/(N − k), where k is the number of groups and N the total number of observations, relation (1) [1]. Fisher’s statistic F = CMF/CMR compares the variability due to the factor with the variability due to chance.",
      use: "If H<sub>0</sub> is true, CMF and CMR estimate the same variance and F is near 1. The larger F, the clearer the factor’s effect. Keep the degrees of freedom k − 1 and N − k to read the critical value in the Fisher table.",
      fields: "The F statistic appears in regression, to test a model’s overall significance, in design of experiments and in comparing two variances, such as two machines’.",
      example: "Batteries: k = 3 and N = 9, so CMF = 32 / 2 = 16 and CMR = 12 / 6 = 2. F = 16 / 2 = 8: variability between brands is eight times that between batteries of the same brand.",
    },
  },
  "La décision": {
    fr: {
      lead: "On compare F à la valeur critique de la table de Fisher.",
      definition: "La décision se prend en comparant F à la valeur critique F<sub>crit</sub> de la loi de Fisher à (k − 1 ; N − k) degrés de liberté, au seuil de 5 % [1]. Si F &gt; F<sub>crit</sub>, on rejette H<sub>0</sub> : au moins une moyenne diffère. Si F ≤ F<sub>crit</sub>, on ne peut pas conclure à une différence significative.",
      use: "On lit F<sub>crit</sub> dans la table, colonne k − 1 et ligne N − k, par exemple F(2 ; 9) = 4,26 ou F(2 ; 12) = 3,89. Ne pas rejeter H<sub>0</sub> ne prouve pas que les moyennes sont égales : cela signifie que les données ne suffisent pas à montrer une différence.",
      fields: "La règle de décision est la même pour tous les tests : accepter ou refuser un lot, valider un nouveau réglage de machine, choisir un fournisseur ou publier un résultat expérimental.",
      example: "Batteries : F = 8 avec (2 ; 6) degrés de liberté. La table donne F(2 ; 6) = 5,14 au seuil de 5 %. Comme 8 &gt; 5,14, on rejette H<sub>0</sub> : la marque a un effet significatif sur la durée de vie.",
    },
    en: {
      title: "The decision",
      lead: "Compare F with the critical value from the Fisher table.",
      definition: "The decision compares F with the critical value F<sub>crit</sub> of the Fisher distribution with (k − 1 ; N − k) degrees of freedom, at the 5 % level [1]. If F &gt; F<sub>crit</sub>, reject H<sub>0</sub>: at least one mean differs. If F ≤ F<sub>crit</sub>, no significant difference can be claimed.",
      use: "Read F<sub>crit</sub> in the table, column k − 1 and row N − k, for example F(2 ; 9) = 4.26 or F(2 ; 12) = 3.89. Not rejecting H<sub>0</sub> does not prove the means are equal: it means the data are not enough to show a difference.",
      fields: "The decision rule is the same for every test: accepting or rejecting a batch, validating a new machine setting, choosing a supplier or publishing an experimental result.",
      example: "Batteries: F = 8 with (2 ; 6) degrees of freedom. The table gives F(2 ; 6) = 5.14 at 5 %. Since 8 &gt; 5.14, reject H<sub>0</sub>: brand has a significant effect on lifetime.",
    },
  },
  "Le tableau d'ANOVA": {
    fr: {
      lead: "Un tableau standard qui résume tout le test.",
      definition: "Le tableau d’ANOVA présente les résultats en colonnes Source, SC, ddl, CM et F, et en lignes Facteur, Résiduelle et Totale [1]. Les degrés de liberté valent k − 1 pour le facteur, N − k pour la résiduelle et N − 1 au total ; comme les sommes de carrés, ils s’additionnent.",
      use: "On remplit le tableau ligne par ligne : SC, puis ddl, puis CM = SC / ddl, puis F sur la ligne du facteur. Deux contrôles rapides évitent les erreurs : SCF + SCR = SCT et (k − 1) + (N − k) = N − 1. Les logiciels affichent ce même tableau, souvent avec une colonne de p-valeur en plus.",
      fields: "Ce tableau se lit dans tous les logiciels de statistiques et tableurs, et figure dans les rapports d’essais industriels, de recherche et de contrôle qualité.",
      example: "Batteries : Facteur : SC 32, ddl 2, CM 16, F 8. Résiduelle : SC 12, ddl 6, CM 2. Totale : SC 44, ddl 8. Les contrôles donnent 32 + 12 = 44 et 2 + 6 = 8.",
    },
    en: {
      title: "The ANOVA table",
      lead: "A standard table that summarises the whole test.",
      definition: "The ANOVA table shows the results in columns Source, SS, df, MS and F, and in rows Factor, Residual and Total [1]. Degrees of freedom are k − 1 for the factor, N − k for the residual and N − 1 in total; like the sums of squares, they add up.",
      use: "Fill the table row by row: SS, then df, then MS = SS / df, then F on the factor row. Two quick checks avoid mistakes: SCF + SCR = SCT and (k − 1) + (N − k) = N − 1. Software shows the same table, often with an extra p-value column.",
      fields: "This table appears in every statistics package and spreadsheet, and in industrial test, research and quality-control reports.",
      example: "Batteries: Factor: SS 32, df 2, MS 16, F 8. Residual: SS 12, df 6, MS 2. Total: SS 44, df 8. The checks give 32 + 12 = 44 and 2 + 6 = 8.",
    },
  },
  "La taille d'effet η²": {
    fr: {
      lead: "η² dit quelle part de la variabilité le facteur explique.",
      definition: "La taille d’effet η², « êta carré », est le rapport de la somme des carrés factorielle à la somme des carrés totale, relation (1) [1]. Elle indique la proportion de la variabilité totale expliquée par le facteur. On considère souvent qu’un η² autour de 1 % est un petit effet, autour de 6 % un effet moyen et au-delà de 14 % un grand effet.",
      use: "On calcule η² après le test F, car un effet peut être significatif sans être important : avec de très grands échantillons, même une petite différence devient significative. η² aide à juger si la différence mérite d’agir, par exemple de changer de fournisseur.",
      fields: "La taille d’effet est demandée dans les publications scientifiques, les études d’amélioration de procédés et les évaluations pédagogiques, où elle complète la décision du test.",
      example: "Dans l’exemple du cours, η² = 62 / 74 ≈ 83,8 %, un effet très fort. Pour les batteries, η² = 32 / 44 ≈ 72,7 % : la marque explique près des trois quarts des différences de durée de vie.",
    },
    en: {
      title: "Effect size η²",
      lead: "η² tells what share of the variability the factor explains.",
      definition: "The effect size η², “eta squared”, is the factor sum of squares over the total sum of squares, relation (1) [1]. It gives the proportion of total variability explained by the factor. An η² around 1 % is often called a small effect, around 6 % a medium one and above 14 % a large one.",
      use: "Compute η² after the F test, since an effect can be significant without being important: with very large samples, even a tiny difference becomes significant. η² helps judge whether the difference is worth acting on, such as changing supplier.",
      fields: "Effect size is required in scientific publications, process-improvement studies and educational evaluations, where it complements the test’s decision.",
      example: "In the course example, η² = 62 / 74 ≈ 83.8 %, a very strong effect. For the batteries, η² = 32 / 44 ≈ 72.7 %: brand explains nearly three quarters of the differences in lifetime.",
    },
  },
  "Exemple du cours (méthodes A, B, C)": {
    fr: {
      lead: "Trois méthodes d’enseignement, quatre élèves chacune : l’ANOVA complète.",
      definition: "L’exemple du cours compare trois méthodes d’enseignement A, B et C, chacune testée sur quatre élèves, soit k = 3 et N = 12 [1]. Les calculs donnent SCF = 62, SCR = 12 et SCT = 74, puis CMF = 62/2 = 31, CMR = 12/9 ≈ 1,333 et F = 31 / 1,333 = 23,25.",
      use: "Cet exemple montre l’enchaînement complet : hypothèses, sommes de carrés, carrés moyens, F, comparaison avec la table et conclusion. À l’examen, on rédige ces étapes dans cet ordre, en terminant par une phrase de conclusion dans le contexte de la question.",
      fields: "Le même déroulé s’applique à la comparaison de méthodes de formation, de réglages de production, de matériaux ou de capteurs.",
      example: "Avec (2 ; 9) degrés de liberté, la table donne F<sub>crit</sub> = 4,26. Comme F = 23,25 &gt; 4,26, on rejette H<sub>0</sub> : les trois méthodes ne donnent pas les mêmes résultats moyens, et η² = 62 / 74 ≈ 83,8 % montre un effet très fort.",
    },
    en: {
      title: "Course example (methods A, B, C)",
      lead: "Three teaching methods, four students each: the full ANOVA.",
      definition: "The course example compares three teaching methods A, B and C, each tested on four students, so k = 3 and N = 12 [1]. The calculations give SCF = 62, SCR = 12 and SCT = 74, then CMF = 62/2 = 31, CMR = 12/9 ≈ 1.333 and F = 31 / 1.333 = 23.25.",
      use: "The example shows the full sequence: hypotheses, sums of squares, mean squares, F, comparison with the table and conclusion. In the exam, write these steps in this order, ending with a concluding sentence in the context of the question.",
      fields: "The same sequence applies to comparing training methods, production settings, materials or sensors.",
      example: "With (2 ; 9) degrees of freedom, the table gives F<sub>crit</sub> = 4.26. Since F = 23.25 &gt; 4.26, reject H<sub>0</sub>: the three methods do not give the same mean results, and η² = 62 / 74 ≈ 83.8 % shows a very strong effect.",
    },
  },
  "Test post-hoc LSD": {
    fr: {
      lead: "Après une ANOVA significative, on cherche quels groupes diffèrent.",
      definition: "Le test de la plus petite différence significative, LSD, compare les groupes deux à deux après une ANOVA significative [1]. Deux moyennes sont jugées différentes si leur écart en valeur absolue dépasse la valeur LSD de la relation (1), où t est la valeur de Student à N − k degrés de liberté et CMR le carré moyen résiduel.",
      use: "On ne fait le LSD que si l’ANOVA a rejeté H<sub>0</sub>. On calcule une seule valeur LSD quand les groupes ont la même taille, puis on compare chaque écart de moyennes à cette valeur. D’autres tests post-hoc, comme Tukey ou Bonferroni, sont plus prudents quand il y a beaucoup de groupes.",
      fields: "Les tests post-hoc servent à désigner le meilleur fournisseur, le réglage optimal d’une machine, la variété la plus productive ou la méthode d’enseignement la plus efficace.",
      example: "Batteries : t(0,975 ; 6) = 2,447 et LSD = 2,447 × √(2 × (1/3 + 1/3)) ≈ 2,83. Les écarts B − A = 4 et B − C = 4 dépassent 2,83, mais A − C = 0 non : seule la marque B se distingue, avec une durée de vie plus longue.",
    },
    en: {
      title: "LSD post-hoc test",
      lead: "After a significant ANOVA, find which groups differ.",
      definition: "The least significant difference test, LSD, compares groups in pairs after a significant ANOVA [1]. Two means are judged different if their absolute difference exceeds the LSD value of relation (1), where t is the Student value with N − k degrees of freedom and CMR the residual mean square.",
      use: "Run LSD only if the ANOVA rejected H<sub>0</sub>. With equal group sizes there is a single LSD value; compare each difference of means with it. Other post-hoc tests, such as Tukey or Bonferroni, are more cautious when there are many groups.",
      fields: "Post-hoc tests identify the best supplier, the optimal machine setting, the most productive variety or the most effective teaching method.",
      example: "Batteries: t(0.975 ; 6) = 2.447 and LSD = 2.447 × √(2 × (1/3 + 1/3)) ≈ 2.83. The differences B − A = 4 and B − C = 4 exceed 2.83, but A − C = 0 does not: only brand B stands out, with a longer lifetime.",
    },
  },
};
