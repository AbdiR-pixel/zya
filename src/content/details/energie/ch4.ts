import type { CardDetail } from '../types';

/** Ch. 4 · Énergies renouvelables. */
export const ch4: Record<string, CardDetail> = {
  "Énergie renouvelable : la définition": {
    fr: {
      lead: "Une énergie est renouvelable quand la nature la reconstitue au moins aussi vite qu’on la consomme.",
      definition: "Une énergie renouvelable est toute énergie issue du soleil, de sources géophysiques ou biologiques, qui est renouvelée par des processus naturels à un rythme égal ou supérieur à celui de son utilisation [1]. Le critère n’est donc pas la propreté mais la vitesse de renouvellement : le pétrole est aussi d’origine biologique, mais il a mis des millions d’années à se former. Le cours distingue six familles, à savoir la biomasse, l’hydraulique, le solaire, l’éolien, la géothermie et les énergies marines.",
      use: "Pour savoir si une source est renouvelable, on compare deux rythmes : celui auquel on la prélève et celui auquel la nature la reforme. Le vent et le rayonnement solaire reviennent chaque jour, quelle que soit la quantité utilisée, tandis qu’une forêt n’est renouvelable que si l’on replante au moins autant d’arbres qu’on en coupe. Cette question du rythme permet de classer correctement les cas limites, comme le bois ou la géothermie.",
      fields: "Cette définition sert dans les politiques énergétiques nationales, qui fixent une part minimale d’électricité renouvelable, et dans les rapports internationaux comme ceux du GIEC, d’où vient la définition citée. Elle sert aussi aux fournisseurs d’électricité, qui doivent prouver l’origine de l’énergie vendue comme « verte ».",
      example: "Une scierie coupe 500 arbres par an dans une forêt où il en repousse 600 par an : le bois y est renouvelable, car le prélèvement (500) reste inférieur au renouvellement (600). Si elle passe à 800 arbres par an, le stock de la forêt baisse de 200 arbres chaque année et la même ressource cesse d’être renouvelable.",
    },
    en: {
      title: "Renewable energy: the definition",
      lead: "An energy is renewable when nature restores it at least as fast as we use it.",
      definition: "Renewable energy is any form of energy from solar, geophysical or biological sources that is replenished by natural processes at a rate that equals or exceeds its rate of use [1]. The test is therefore not cleanliness but the rate of renewal: oil is also of biological origin, but it took millions of years to form. The course lists six families, namely biomass, hydropower, solar, wind, geothermal and ocean energy.",
      use: "To decide whether a source is renewable, compare two rates: the rate at which it is taken and the rate at which nature rebuilds it. Wind and sunlight come back every day whatever amount is used, whereas a forest is renewable only if at least as many trees are planted as are cut. This question of rate is what lets you classify borderline cases such as wood or geothermal heat.",
      fields: "The definition is used in national energy policies that set a minimum share of renewable electricity, and in international reports such as those of the IPCC, where the quoted definition comes from. It is also used by electricity suppliers, who must prove the origin of energy they sell as “green”.",
      example: "A sawmill cuts 500 trees a year in a forest where 600 grow back each year: the wood is renewable there, because the harvest (500) stays below the renewal (600). If the mill moves to 800 trees a year, the forest loses 200 trees every year and the same resource stops being renewable.",
    },
  },
  "Les vecteurs d'énergie (energy carriers)": {
    fr: {
      lead: "Un vecteur transporte l’énergie d’un endroit à un autre, il ne la crée pas.",
      definition: "Un vecteur d’énergie est une substance ou une forme physique qui contient de l’énergie et permet de la transporter ou de la stocker, sans en produire [1]. On suit l’énergie à travers quatre étapes : l’énergie primaire, encore non convertie (vent, soleil, charbon, pétrole brut), l’énergie secondaire, transformée en forme transportable (électricité, essence), l’énergie finale, celle que le consommateur reçoit, et l’énergie utile, ce qui sert réellement après la dernière conversion (chaleur, lumière).",
      use: "On utilise cette chaîne pour repérer où se trouvent les pertes. À chaque conversion, une partie de l’énergie part en chaleur, si bien qu’on multiplie les rendements de chaque étape pour connaître ce qui arrive vraiment à l’utilisateur. C’est aussi ce qui permet de comparer honnêtement deux solutions, par exemple une voiture électrique et une voiture à essence, depuis la ressource primaire jusqu’au mouvement des roues.",
      fields: "Les gestionnaires de réseau électrique, les bilans énergétiques nationaux et les études sur l’hydrogène reposent sur cette distinction. L’hydrogène, en particulier, est un vecteur et non une source : il faut d’abord de l’électricité ou du gaz pour le fabriquer.",
      example: "On brûle du charbon contenant 100 kWh d’énergie primaire dans une centrale de rendement 35 %, ce qui donne 100 × 0,35 = 35 kWh d’électricité. Les lignes perdent 6 %, donc la maison reçoit 35 × 0,94 ≈ 32,9 kWh d’énergie finale. Si une lampe change 40 % de cette énergie en lumière, l’énergie utile n’est plus que 32,9 × 0,40 ≈ 13,2 kWh sur les 100 du départ.",
    },
    en: {
      title: "Energy carriers",
      lead: "A carrier moves energy from one place to another; it does not create it.",
      definition: "An energy carrier is a substance or physical form that contains energy and allows it to be transported or stored, without producing it [1]. Energy is followed through four stages: primary energy, not yet converted (wind, sun, coal, crude oil), secondary energy, turned into a transportable form (electricity, petrol), final energy, which the consumer receives, and useful energy, what actually serves after the last conversion (heat, light).",
      use: "This chain is used to find where the losses are. At every conversion part of the energy turns into heat, so the efficiencies of each step are multiplied to know what really reaches the user. It is also what allows a fair comparison of two options, for instance an electric car and a petrol car, from the primary resource to the turning wheels.",
      fields: "Grid operators, national energy balances and hydrogen studies all rely on this distinction. Hydrogen in particular is a carrier, not a source: electricity or gas is needed first to make it.",
      example: "Coal holding 100 kWh of primary energy is burned in a plant with 35 % efficiency, which gives 100 × 0.35 = 35 kWh of electricity. The lines lose 6 %, so the house receives 35 × 0.94 ≈ 32.9 kWh of final energy. If a lamp turns 40 % of that into light, the useful energy is only 32.9 × 0.40 ≈ 13.2 kWh out of the original 100.",
    },
  },
  "Cinq avantages des renouvelables": {
    fr: {
      lead: "Les renouvelables rendent un pays plus sûr, plus indépendant et plus propre.",
      definition: "Le cours retient cinq avantages des énergies renouvelables [1] : la sécurité d’approvisionnement avec des prix plus stables à long terme, l’indépendance vis-à-vis des combustibles importés, la réduction de la pollution et des gaz à effet de serre, la création d’emplois locaux, souvent en zone rurale, et la préservation des ressources fossiles pour d’autres usages et pour les générations futures.",
      use: "Ces cinq points servent de grille pour défendre ou critiquer un projet. Face à une centrale solaire ou éolienne, on se demande quel combustible elle remplace, combien d’argent reste dans le pays, quelles émissions sont évitées et combien de postes sont créés pendant la construction puis l’exploitation. Une bonne réponse d’examen cite l’avantage et l’illustre par un chiffre ou un cas concret.",
      fields: "Les gouvernements s’en servent pour justifier des subventions et des appels d’offres, les banques de développement pour financer des projets, et les entreprises pour réduire leur facture et leur empreinte carbone. Djibouti, qui importe une grande partie de son électricité et de ses carburants, est un bon cas d’étude pour l’argument d’indépendance.",
      example: "Un groupe électrogène diesel consomme environ 0,3 L de gazole par kWh. Pour produire 1 000 kWh par jour pendant un an, il faut donc 0,3 × 1 000 × 365 = 109 500 L de gazole importé. Une centrale solaire qui fournit ces mêmes 1 000 kWh par jour supprime cet achat, ce qui illustre à la fois l’indépendance, la stabilité des prix et la baisse des émissions.",
    },
    en: {
      title: "Five advantages of renewables",
      lead: "Renewables make a country safer, more independent and cleaner.",
      definition: "The course keeps five advantages of renewable energy [1]: security of supply with more stable long-term prices, independence from imported fuels, lower pollution and greenhouse gas emissions, the creation of local jobs, often in rural areas, and the preservation of fossil resources for other uses and future generations.",
      use: "These five points work as a checklist to defend or criticise a project. Facing a solar or wind plant, you ask which fuel it replaces, how much money stays in the country, which emissions are avoided and how many jobs are created during construction and operation. A good exam answer names the advantage and backs it with a figure or a concrete case.",
      fields: "Governments use them to justify subsidies and tenders, development banks to finance projects, and companies to cut their energy bill and carbon footprint. Djibouti, which imports much of its electricity and fuel, is a good case study for the independence argument.",
      example: "A diesel generator burns about 0.3 L of fuel per kWh. Producing 1,000 kWh a day for a year therefore takes 0.3 × 1,000 × 365 = 109,500 L of imported diesel. A solar plant delivering the same 1,000 kWh a day removes that purchase, which illustrates independence, price stability and lower emissions at once.",
    },
  },
  "Trois limites des renouvelables": {
    fr: {
      lead: "Le combustible est gratuit, mais l’espace, l’investissement et la météo posent problème.",
      definition: "Le cours identifie trois limites principales des énergies renouvelables [1]. La première est le besoin d’espace, car leur densité d’énergie par unité de surface est faible et elles entrent en concurrence avec l’agriculture et les milieux naturels. La deuxième est le coût initial élevé, puisque l’installation coûte cher même si le combustible est gratuit. La troisième est l’intermittence : le soleil et le vent ne sont pas disponibles jour et nuit.",
      use: "Lorsqu’on conçoit un projet, chaque limite appelle une réponse technique ou financière. On réduit le problème d’espace en installant des panneaux sur les toits ou les parkings, on étale le coût initial par un prêt ou un contrat de vente d’électricité sur vingt ans, et on compense l’intermittence par des batteries, du stockage thermique ou un réseau qui mélange plusieurs sources.",
      fields: "Ces limites guident le choix des sites par les bureaux d’études, le dimensionnement du stockage par les gestionnaires de réseau et les modèles financiers des investisseurs. Elles expliquent aussi pourquoi beaucoup de réseaux gardent encore des centrales pilotables en secours.",
      example: "Une centrale solaire de 1 MWc occupe environ 2 hectares. Avec 5,5 heures de plein soleil par jour et un rendement global de 80 %, elle produit 1 × 5,5 × 0,8 = 4,4 MWh par jour, mais rien la nuit. Pour alimenter une charge de 100 kW pendant les 12 heures de nuit, il faudrait stocker 100 × 12 = 1 200 kWh dans des batteries, ce qui montre le coût caché de l’intermittence.",
    },
    en: {
      title: "Three limits of renewables",
      lead: "The fuel is free, but space, investment and weather are real constraints.",
      definition: "The course identifies three main limits of renewable energy [1]. The first is the need for space, because their energy density per unit area is low and they compete with farming and natural land. The second is the high initial cost, since installation is expensive even though the fuel is free. The third is intermittency: sun and wind are not available day and night.",
      use: "When designing a project, each limit calls for a technical or financial answer. The space problem is reduced by putting panels on roofs or car parks, the initial cost is spread through a loan or a twenty-year power purchase agreement, and intermittency is offset by batteries, thermal storage or a grid that mixes several sources.",
      fields: "These limits guide site selection by engineering firms, storage sizing by grid operators and the financial models of investors. They also explain why many grids still keep dispatchable plants as backup.",
      example: "A 1 MWp solar plant covers about 2 hectares. With 5.5 peak sun hours per day and an overall efficiency of 80 %, it produces 1 × 5.5 × 0.8 = 4.4 MWh per day, but nothing at night. To supply a 100 kW load through 12 hours of darkness, 100 × 12 = 1,200 kWh would have to be stored in batteries, which shows the hidden cost of intermittency.",
    },
  },
  "Durabilité (sustainability)": {
    fr: {
      lead: "Être durable, c’est répondre à nos besoins sans voler ceux des générations futures.",
      definition: "Le développement durable est défini par le rapport Brundtland comme le fait de « répondre aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs » [1]. Dans le domaine de l’énergie, il repose sur trois piliers liés entre eux, l’énergie, l’environnement et l’économie : une solution n’est durable que si elle fournit assez d’énergie, à un coût supportable, sans détruire l’environnement.",
      use: "Pour juger la durabilité d’un choix énergétique, on l’évalue sur les trois piliers à la fois plutôt que sur un seul. Une centrale au charbon bon marché échoue sur l’environnement, tandis qu’une technologie propre mais hors de prix échoue sur l’économie. Cette lecture explique pourquoi les renouvelables sont mises en avant : les ressources fossiles sont limitées, la sécurité d’approvisionnement compte et la consommation mondiale continue de croître.",
      fields: "La notion structure les objectifs de développement durable des Nations unies, les plans climat des États et les rapports de responsabilité sociale des entreprises. Les ingénieurs la retrouvent dans les analyses de cycle de vie, qui mesurent l’impact d’un produit de sa fabrication à son recyclage.",
      example: "L’EIA prévoit une hausse d’environ 50 % de la consommation mondiale d’énergie d’ici 2050. Si l’on part d’environ 600 exajoules par an, on arrive à 600 × 1,5 = 900 exajoules. Couvrir ces 300 exajoules supplémentaires avec des fossiles accélérerait l’épuisement des réserves et les émissions, d’où l’intérêt d’une croissance portée par les renouvelables.",
    },
    en: {
      title: "Sustainability",
      lead: "Being sustainable means meeting our needs without taking away those of future generations.",
      definition: "Sustainable development is defined by the Brundtland report as “meeting the needs of the present without compromising the ability of future generations to meet their own needs” [1]. In energy it rests on three linked pillars, energy, environment and economy: a solution is sustainable only if it supplies enough energy, at an affordable cost, without destroying the environment.",
      use: "To judge whether an energy choice is sustainable, it is assessed on all three pillars at once rather than on one. A cheap coal plant fails on the environment, while a clean but unaffordable technology fails on the economy. This reading explains why renewables are favoured: fossil resources are limited, security of supply matters and world consumption keeps growing.",
      fields: "The idea shapes the United Nations Sustainable Development Goals, national climate plans and corporate social responsibility reports. Engineers meet it in life cycle assessments, which measure a product’s impact from manufacture to recycling.",
      example: "The EIA projects about a 50 % rise in world energy consumption by 2050. Starting from roughly 600 exajoules a year, that gives 600 × 1.5 = 900 exajoules. Covering the extra 300 exajoules with fossil fuels would speed up the depletion of reserves and emissions, hence the interest in growth led by renewables.",
    },
  },
  "Centrale hydroélectrique": {
    fr: {
      lead: "L’eau qui tombe d’un barrage fait tourner une turbine reliée à un alternateur.",
      definition: "Une centrale hydroélectrique convertit l’énergie de l’eau stockée en hauteur dans un réservoir en électricité [1]. L’eau descend par des conduites forcées (penstocks) : son énergie potentielle devient de l’énergie cinétique, qui fait tourner une turbine et produit de l’énergie mécanique, puis un alternateur la transforme en énergie électrique. La puissance dépend du débit Q et de la hauteur de chute H selon P = ρ · g · Q · H · η, où η est le rendement global.",
      use: "Pour estimer ce qu’une rivière ou un barrage peut produire, on mesure la hauteur de chute disponible et le débit moyen, puis on applique la formule de puissance avec un rendement réaliste, souvent proche de 85 à 90 %. Ce calcul aide aussi à choisir la turbine adaptée, puisque chaque type de turbine fonctionne au mieux pour une plage de hauteurs de chute.",
      fields: "L’hydraulique fournit une part majeure de l’électricité mondiale, avec la Chine en tête (plus de 390 GW installés, soit 29 % du total). Elle sert aussi de stockage grâce aux stations de transfert d’énergie par pompage, qui remontent l’eau quand l’électricité est abondante. L’Éthiopie voisine exporte une partie de son électricité hydraulique vers Djibouti.",
      example: "Un barrage offre une chute H = 100 m et un débit Q = 10 m³/s, avec un rendement global de 90 %. La puissance vaut P = 1 000 × 9,81 × 10 × 100 × 0,9 ≈ 8,83 × 10⁶ W, soit environ 8,8 MW. En fonctionnant 24 heures, la centrale produit 8,8 × 24 ≈ 212 MWh par jour.",
    },
    en: {
      title: "Hydroelectric power plant",
      lead: "Water falling from a dam spins a turbine connected to a generator.",
      definition: "A hydroelectric plant converts the energy of water stored at height in a reservoir into electricity [1]. The water flows down penstocks: its potential energy becomes kinetic energy, which spins a turbine and produces mechanical energy, then a generator turns it into electrical energy. The power depends on the flow rate Q and the head H through P = ρ · g · Q · H · η, where η is the overall efficiency.",
      use: "To estimate what a river or dam can produce, you measure the available head and the average flow, then apply the power formula with a realistic efficiency, often around 85 to 90 %. The same calculation helps choose the right turbine, since each turbine type works best over a given range of heads.",
      fields: "Hydropower supplies a major share of world electricity, with China in the lead (over 390 GW installed, or 29 % of the total). It also provides storage through pumped-storage plants, which pump water back up when electricity is abundant. Neighbouring Ethiopia exports part of its hydroelectric power to Djibouti.",
      example: "A dam offers a head H = 100 m and a flow Q = 10 m³/s, with an overall efficiency of 90 %. The power is P = 1,000 × 9.81 × 10 × 100 × 0.9 ≈ 8.83 × 10⁶ W, or about 8.8 MW. Running 24 hours, the plant produces 8.8 × 24 ≈ 212 MWh per day.",
    },
  },
  "Trois turbines hydrauliques": {
    fr: {
      lead: "La hauteur de chute décide de la turbine : Pelton en haut, Francis au milieu, Kaplan en bas.",
      definition: "Le cours présente trois turbines hydrauliques [1]. La turbine Pelton reçoit des jets d’eau très rapides, de 50 à 100 m/s, sur des augets, et convient aux hautes chutes de 300 à 1 500 m. La turbine Francis, la plus répandue, couvre les chutes moyennes de 40 à 600 m. La turbine Kaplan, une hélice à pales réglables, est faite pour les basses chutes de 10 à 70 m avec de grands débits. Toutes atteignent des rendements d’environ 90 %.",
      use: "Pour choisir une turbine, on part de la hauteur de chute du site, puis on vérifie le débit. Une grande chute avec peu d’eau appelle une Pelton, une rivière large et peu pentue appelle une Kaplan, et la majorité des barrages intermédiaires utilisent une Francis. Les pales réglables de la Kaplan lui permettent en plus de garder un bon rendement quand le débit varie au fil des saisons.",
      fields: "Les Pelton équipent les centrales de montagne, comme dans les Alpes, les Francis la plupart des grands barrages, dont celui des Trois-Gorges, et les Kaplan les centrales au fil de l’eau sur les fleuves. Les ingénieurs en hydraulique font ce choix dès l’étude de faisabilité.",
      example: "Avec une chute de 500 m, l’eau sort de l’injecteur à une vitesse v = √(2 · g · H) = √(2 × 9,81 × 500) ≈ 99 m/s, ce qui correspond bien aux 50 à 100 m/s d’une Pelton. Pour une chute de 150 m on choisirait une Francis, et pour une rivière de 20 m de dénivelé une Kaplan.",
    },
    en: {
      title: "Three hydraulic turbines",
      lead: "The head decides the turbine: Pelton high, Francis in the middle, Kaplan low.",
      definition: "The course presents three hydraulic turbines [1]. The Pelton turbine receives very fast water jets, 50 to 100 m/s, on buckets and suits high heads of 300 to 1,500 m. The Francis turbine, the most common, covers medium heads of 40 to 600 m. The Kaplan turbine, a propeller with adjustable blades, is made for low heads of 10 to 70 m with large flows. All reach efficiencies of about 90 %.",
      use: "To choose a turbine, you start from the site’s head, then check the flow. A high head with little water calls for a Pelton, a wide, gently sloping river calls for a Kaplan, and most intermediate dams use a Francis. The Kaplan’s adjustable blades also keep its efficiency high when the flow changes with the seasons.",
      fields: "Pelton turbines equip mountain plants, as in the Alps, Francis turbines most large dams, including Three Gorges, and Kaplan turbines run-of-river plants on large rivers. Hydraulic engineers make this choice at the feasibility stage.",
      example: "With a 500 m head, water leaves the nozzle at v = √(2 · g · H) = √(2 × 9.81 × 500) ≈ 99 m/s, which matches the 50 to 100 m/s of a Pelton. For a 150 m head one would choose a Francis, and for a river with a 20 m drop a Kaplan.",
    },
  },
  "Trois façons d'utiliser le soleil": {
    fr: {
      lead: "Le soleil peut faire tourner une turbine, chauffer de l’eau ou produire directement du courant.",
      definition: "Le cours distingue trois technologies solaires [1]. Le solaire à concentration (CSP) utilise des miroirs qui concentrent la lumière sur un récepteur, dont le fluide chauffé fait tourner une turbine ; le sel fondu y transporte et stocke la chaleur entre 290 et 565 °C, ce qui permet de produire même sans soleil. Le capteur solaire thermique absorbe le rayonnement et le change en chaleur, par exemple pour l’eau chaude. Le photovoltaïque change directement la lumière en électricité grâce au silicium.",
      use: "Le choix dépend du besoin final. Pour de l’eau chaude, un capteur thermique est le plus simple et le plus efficace, car il ne passe pas par l’électricité. Pour de l’électricité à petite ou moyenne échelle, le photovoltaïque domine par sa simplicité. Pour une grande centrale qui doit produire le soir, le CSP avec stockage au sel fondu devient intéressant.",
      fields: "Les chauffe-eau solaires équipent de nombreux toits en zone chaude, le photovoltaïque couvre aussi bien les maisons que les grandes fermes solaires, et le CSP est utilisé dans des pays très ensoleillés comme le Maroc, avec la centrale Noor Ouarzazate, ou l’Espagne.",
      example: "Un chauffe-eau solaire doit chauffer 150 L d’eau de 25 °C à 60 °C. L’énergie nécessaire vaut Q = m · c · ΔT = 150 × 4 186 × 35 ≈ 22 MJ, soit environ 6,1 kWh. Un capteur thermique qui récupère 60 % du soleil reçu y parvient avec moins de surface qu’un panneau photovoltaïque de rendement 18 % relié à une résistance.",
    },
    en: {
      title: "Three ways to use the sun",
      lead: "The sun can turn a turbine, heat water or produce current directly.",
      definition: "The course distinguishes three solar technologies [1]. Concentrating solar power (CSP) uses mirrors that focus light on a receiver, whose heated fluid drives a turbine; molten salt carries and stores the heat between 290 and 565 °C, so power can be produced even without sun. The solar thermal collector absorbs radiation and turns it into heat, for instance for hot water. Photovoltaics turn light directly into electricity using silicon.",
      use: "The choice depends on the final need. For hot water, a thermal collector is the simplest and most efficient, because it does not go through electricity. For small and medium electricity needs, photovoltaics dominate thanks to their simplicity. For a large plant that must also produce in the evening, CSP with molten salt storage becomes attractive.",
      fields: "Solar water heaters equip many roofs in hot regions, photovoltaics cover both homes and large solar farms, and CSP is used in very sunny countries such as Morocco, with the Noor Ouarzazate plant, or Spain.",
      example: "A solar water heater must warm 150 L of water from 25 °C to 60 °C. The energy needed is Q = m · c · ΔT = 150 × 4,186 × 35 ≈ 22 MJ, or about 6.1 kWh. A thermal collector that captures 60 % of the incoming sunlight does this with less area than an 18 % efficient PV panel feeding a heating element.",
    },
  },
  "Éolien et biomasse": {
    fr: {
      lead: "L’éolien capte le mouvement de l’air, la biomasse l’énergie stockée par les plantes.",
      definition: "L’énergie éolienne est obtenue par une éolienne qui convertit l’énergie cinétique de l’air en électricité [1]. La biomasse désigne la matière organique, comme les plantes ou les déchets animaux, utilisée comme combustible. Elle est considérée comme renouvelable parce que la plante absorbe du CO₂ en poussant et le restitue en brûlant : le carbone suit un cycle fermé, à condition de replanter.",
      use: "Pour l’éolien, on évalue d’abord la vitesse moyenne du vent sur le site, car la puissance dépend fortement de cette vitesse. Pour la biomasse, on calcule l’énergie contenue dans le combustible à partir de son pouvoir calorifique, puis on applique le rendement de la chaudière ou de la centrale. Dans les deux cas, l’étude porte autant sur la ressource disponible que sur la machine.",
      fields: "Les parcs éoliens terrestres et en mer alimentent de nombreux réseaux, en particulier en Europe et en Chine. La biomasse sert dans les chaufferies urbaines, les centrales à bois, les usines de biogaz qui valorisent les déchets agricoles et les sucreries qui brûlent la bagasse de la canne.",
      example: "Une tonne de bois sec libère environ 18 GJ en brûlant, soit 18 000 / 3 600 = 5 MWh de chaleur. Dans une centrale de rendement 25 %, elle donne 5 × 0,25 = 1,25 MWh d’électricité. Si l’on replante un arbre de même masse, il réabsorbera en grandissant le CO₂ libéré, ce qui ferme le cycle du carbone.",
    },
    en: {
      title: "Wind and biomass",
      lead: "Wind power captures moving air; biomass captures energy stored by plants.",
      definition: "Wind energy is obtained with a turbine that converts the kinetic energy of air into electricity [1]. Biomass refers to organic matter, such as plants or animal waste, used as fuel. It counts as renewable because the plant absorbs CO₂ while growing and releases it when burned: carbon follows a closed loop, provided that trees are replanted.",
      use: "For wind, the average wind speed on the site is assessed first, because the power depends strongly on that speed. For biomass, the energy in the fuel is computed from its heating value, then the efficiency of the boiler or plant is applied. In both cases the study covers the available resource as much as the machine.",
      fields: "Onshore and offshore wind farms feed many grids, especially in Europe and China. Biomass is used in district heating plants, wood-fired power stations, biogas plants that recover farm waste and sugar mills that burn cane bagasse.",
      example: "One tonne of dry wood releases about 18 GJ when burned, or 18,000 / 3,600 = 5 MWh of heat. In a plant with 25 % efficiency it gives 5 × 0.25 = 1.25 MWh of electricity. If a tree of the same mass is replanted, it will reabsorb the released CO₂ as it grows, which closes the carbon cycle.",
    },
  },
  "Géothermie": {
    fr: {
      lead: "La géothermie récupère la chaleur stockée dans les profondeurs de la Terre.",
      definition: "La géothermie exploite la chaleur de la croûte terrestre, qui provient de la formation de la planète et de la désintégration radioactive des roches [1]. La température augmente avec la profondeur et dépasse 4 000 °C à la limite entre le noyau et le manteau. Un projet commercial passe par sept phases, de l’exploration à l’exploitation, et dure en moyenne sept ans avant de produire.",
      use: "On estime la température disponible à une profondeur donnée grâce au gradient géothermique, qui vaut en moyenne 25 à 30 °C par kilomètre et beaucoup plus dans les zones volcaniques. Une eau très chaude, au-delà de 150 °C, peut produire de l’électricité par une turbine, tandis qu’une eau plus tiède sert au chauffage ou aux pompes à chaleur.",
      fields: "L’Islande, le Kenya et l’Indonésie produisent beaucoup d’électricité géothermique, car ils sont situés sur des zones volcaniques. Djibouti, sur le rift est-africain, a mené des explorations dans la région du lac Assal pour développer cette ressource.",
      example: "Dans une région au gradient moyen de 30 °C/km, avec une température de surface de 30 °C, un forage de 3 km atteint environ 30 + 3 × 30 = 120 °C. Dans une zone de rift où le gradient atteint 80 °C/km, la même profondeur donnerait 30 + 3 × 80 = 270 °C, ce qui suffit largement pour une centrale électrique.",
    },
    en: {
      title: "Geothermal energy",
      lead: "Geothermal energy recovers the heat stored deep inside the Earth.",
      definition: "Geothermal energy uses the heat of the Earth’s crust, which comes from the planet’s formation and from the radioactive decay of rocks [1]. Temperature rises with depth and exceeds 4,000 °C at the core–mantle boundary. A commercial project goes through seven phases, from exploration to operation, and takes about seven years before producing.",
      use: "The temperature available at a given depth is estimated from the geothermal gradient, which averages 25 to 30 °C per kilometre and is much higher in volcanic areas. Very hot water, above 150 °C, can produce electricity through a turbine, while warmer water is used for heating or heat pumps.",
      fields: "Iceland, Kenya and Indonesia produce a lot of geothermal electricity because they sit on volcanic zones. Djibouti, on the East African Rift, has carried out exploration around Lake Assal to develop this resource.",
      example: "In a region with an average gradient of 30 °C/km and a surface temperature of 30 °C, a 3 km well reaches about 30 + 3 × 30 = 120 °C. In a rift zone where the gradient reaches 80 °C/km, the same depth would give 30 + 3 × 80 = 270 °C, which is more than enough for a power plant.",
    },
  },
  "Énergies marines": {
    fr: {
      lead: "La mer fournit de l’énergie par ses marées, ses vagues et ses différences de température.",
      definition: "Les énergies marines regroupent plusieurs ressources [1]. L’énergie marémotrice exploite la montée et la descente des eaux dues à l’attraction de la Lune et du Soleil, surtout là où l’eau passe dans un étranglement. L’énergie des vagues est captée par des convertisseurs (WECs) qui récupèrent leur énergie cinétique et potentielle. L’énergie thermique des mers (OTEC) utilise l’écart de température entre l’eau de surface et l’eau profonde.",
      use: "Pour évaluer un site de marée ou de courant, on applique la même formule que pour le vent, P = ½ · ρ · A · v³, mais avec la masse volumique de l’eau de mer, environ 1 025 kg/m³. Comme l’eau est environ 800 fois plus dense que l’air, un courant lent donne déjà beaucoup de puissance. Pour l’OTEC, on vérifie surtout que l’écart de température atteint une vingtaine de degrés.",
      fields: "L’usine marémotrice de la Rance en France, avec 240 MW, fonctionne depuis 1966, et celle de Sihwa en Corée du Sud est encore plus puissante. Les hydroliennes sont testées en Écosse, et l’OTEC intéresse les îles tropicales où l’eau de surface reste chaude toute l’année.",
      example: "Une hydrolienne de 200 m² de surface balayée est placée dans un courant de 2,5 m/s. La puissance du courant vaut P = 0,5 × 1 025 × 200 × 2,5³ ≈ 1,6 MW. Une éolienne de même surface dans un vent de 2,5 m/s ne recevrait que 0,5 × 1,225 × 200 × 15,6 ≈ 1,9 kW, soit environ 800 fois moins.",
    },
    en: {
      title: "Ocean energy",
      lead: "The sea provides energy through its tides, waves and temperature differences.",
      definition: "Ocean energy covers several resources [1]. Tidal energy uses the rise and fall of the water caused by the pull of the Moon and Sun, especially where water passes through a narrow channel. Wave energy is captured by wave energy converters (WECs) that recover the kinetic and potential energy of waves. Ocean thermal energy conversion (OTEC) uses the temperature difference between surface and deep water.",
      use: "To assess a tidal or current site, the same formula as for wind is used, P = ½ · ρ · A · v³, but with the density of seawater, about 1,025 kg/m³. Since water is about 800 times denser than air, even a slow current gives a lot of power. For OTEC, the main check is that the temperature difference reaches about twenty degrees.",
      fields: "The Rance tidal plant in France, at 240 MW, has run since 1966, and Sihwa in South Korea is even larger. Tidal stream turbines are being tested in Scotland, and OTEC interests tropical islands where surface water stays warm all year.",
      example: "A tidal turbine with a 200 m² swept area sits in a 2.5 m/s current. The current’s power is P = 0.5 × 1,025 × 200 × 2.5³ ≈ 1.6 MW. A wind turbine of the same area in a 2.5 m/s wind would receive only 0.5 × 1.225 × 200 × 15.6 ≈ 1.9 kW, about 800 times less.",
    },
  },
  "OTEC pas à pas": {
    fr: {
      lead: "L’OTEC fait bouillir de l’ammoniac avec l’eau chaude de surface et le recondense avec l’eau froide du fond.",
      definition: "Le cycle OTEC fonctionne en quatre étapes [1]. L’eau chaude de surface, entre 25 et 30 °C, traverse l’évaporateur, où elle fait bouillir de l’ammoniac, un fluide qui bout à −33 °C à pression ambiante. La vapeur d’ammoniac fait tourner une turbine reliée à un alternateur. Enfin, l’eau froide pompée en profondeur, entre 5 et 10 °C, refroidit le condenseur et rend l’ammoniac liquide, prêt à recommencer le cycle.",
      use: "Pour juger un site OTEC, on calcule le rendement maximal possible avec la formule de Carnot, η = 1 − T<sub>froide</sub> / T<sub>chaude</sub>, en kelvins. Comme l’écart de température est faible, ce rendement reste bas, ce qui oblige à pomper d’énormes volumes d’eau. On cherche donc des sites où l’eau profonde froide se trouve près de la côte.",
      fields: "Des prototypes fonctionnent à Hawaï et au Japon, et des études concernent les îles tropicales comme la Martinique ou les Maldives. En plus de l’électricité, l’eau froide remontée peut servir à la climatisation et à l’aquaculture.",
      example: "Avec une eau de surface à 28 °C (301,15 K) et une eau profonde à 6 °C (279,15 K), le rendement de Carnot vaut 1 − 279,15 / 301,15 ≈ 0,073, soit 7,3 %. En pratique, une centrale OTEC n’atteint qu’environ 3 %, donc pour produire 1 MW électrique il faut extraire environ 1 / 0,03 ≈ 33 MW de chaleur de l’eau chaude.",
    },
    en: {
      title: "OTEC step by step",
      lead: "OTEC boils ammonia with warm surface water and condenses it again with cold deep water.",
      definition: "The OTEC cycle works in four steps [1]. Warm surface water, between 25 and 30 °C, flows through the evaporator, where it boils ammonia, a fluid that boils at −33 °C at ambient pressure. The ammonia vapour spins a turbine connected to a generator. Finally, cold water pumped from depth, between 5 and 10 °C, cools the condenser and turns the ammonia back into liquid, ready to start the cycle again.",
      use: "To judge an OTEC site, the maximum possible efficiency is computed with the Carnot formula, η = 1 − T<sub>cold</sub> / T<sub>hot</sub>, in kelvin. Because the temperature difference is small, this efficiency stays low, which forces the plant to pump huge volumes of water. Sites are therefore sought where cold deep water lies close to the shore.",
      fields: "Prototypes run in Hawaii and Japan, and studies cover tropical islands such as Martinique or the Maldives. Besides electricity, the cold water brought up can be used for air conditioning and aquaculture.",
      example: "With surface water at 28 °C (301.15 K) and deep water at 6 °C (279.15 K), the Carnot efficiency is 1 − 279.15 / 301.15 ≈ 0.073, or 7.3 %. In practice an OTEC plant reaches only about 3 %, so producing 1 MW of electricity requires extracting about 1 / 0.03 ≈ 33 MW of heat from the warm water.",
    },
  },
};
