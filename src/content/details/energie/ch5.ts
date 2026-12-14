import type { CardDetail } from '../types';

/** Ch. 5 · Le soleil et la cellule solaire. */
export const ch5: Record<string, CardDetail> = {
  "D'où vient l'énergie du soleil ?": {
    fr: {
      lead: "Le soleil est un réacteur à fusion qui change sa propre masse en lumière.",
      definition: "L’énergie du soleil provient de la fusion nucléaire : dans son cœur, à environ 15,7 millions de kelvins et sous une pression énorme, des noyaux d’hydrogène fusionnent pour former de l’hélium [1]. Le soleil transforme ainsi environ 620 millions de tonnes d’hydrogène chaque seconde. Les noyaux d’hélium obtenus pèsent un peu moins que l’hydrogène de départ, et cette masse perdue devient de l’énergie selon la relation d’Einstein E = m · c².",
      use: "Cette relation permet de relier la masse que le soleil perd à la puissance qu’il rayonne. Il suffit de multiplier la masse disparue chaque seconde par le carré de la vitesse de la lumière pour obtenir une puissance en watts. Ce raisonnement explique aussi pourquoi une très petite quantité de matière libère une quantité d’énergie gigantesque, bien plus qu’une réaction chimique comme la combustion.",
      fields: "La fusion est étudiée en astrophysique pour comprendre la vie des étoiles et en ingénierie nucléaire, où des projets comme ITER cherchent à reproduire cette réaction sur Terre. Pour l’ingénieur en énergie solaire, elle explique pourquoi la ressource sera disponible pendant encore des milliards d’années.",
      example: "Sur les 620 millions de tonnes d’hydrogène, environ 0,7 % de la masse disparaît, soit à peu près 4,3 × 10⁹ kg par seconde. La puissance correspondante vaut P = 4,3 × 10⁹ × (3 × 10⁸)² ≈ 3,9 × 10²⁶ W, ce qui est bien l’ordre de grandeur de la puissance rayonnée par le soleil.",
    },
    en: {
      title: "Where does the sun’s energy come from?",
      lead: "The sun is a fusion reactor that turns its own mass into light.",
      definition: "The sun’s energy comes from nuclear fusion: in its core, at about 15.7 million kelvin and under enormous pressure, hydrogen nuclei fuse into helium [1]. The sun converts about 620 million tonnes of hydrogen every second. The resulting helium nuclei weigh slightly less than the original hydrogen, and this lost mass becomes energy through Einstein’s relation E = m · c².",
      use: "This relation links the mass the sun loses to the power it radiates. Multiplying the mass that disappears each second by the square of the speed of light gives a power in watts. The same reasoning explains why a tiny amount of matter releases a huge amount of energy, far more than a chemical reaction such as burning.",
      fields: "Fusion is studied in astrophysics to understand the life of stars and in nuclear engineering, where projects such as ITER try to reproduce the reaction on Earth. For the solar engineer, it explains why the resource will remain available for billions of years.",
      example: "Of the 620 million tonnes of hydrogen, about 0.7 % of the mass disappears, roughly 4.3 × 10⁹ kg per second. The corresponding power is P = 4.3 × 10⁹ × (3 × 10⁸)² ≈ 3.9 × 10²⁶ W, which is indeed the order of magnitude of the power radiated by the sun.",
    },
  },
  "La lumière comme onde": {
    fr: {
      lead: "La lumière est une onde électromagnétique dont la couleur dépend de la longueur d’onde.",
      definition: "Le soleil émet un spectre d’ondes électromagnétiques qui va des rayons X, vers 2 nm, jusqu’aux ondes radio, vers 10 m [1]. Toutes ces ondes se propagent dans le vide à la même vitesse c, et leur longueur d’onde λ et leur fréquence f sont liées par la relation (1) : quand la longueur d’onde diminue, la fréquence augmente dans la même proportion.",
      use: "On utilise la relation (1) pour passer d’une grandeur à l’autre : connaissant la longueur d’onde d’une lumière, on obtient sa fréquence en divisant c par λ, et inversement. On s’en sert aussi pour calculer des temps de trajet, puisqu’une distance divisée par c donne le temps que met la lumière à la parcourir.",
      fields: "Cette relation sert en télécommunications pour dimensionner les antennes, en optique pour concevoir les fibres et les lasers, et en énergie solaire pour savoir quelles longueurs d’onde un matériau peut absorber. Les radars et les fours à micro-ondes reposent sur le même principe.",
      example: "Une station de radio émet à f = 100 MHz. Sa longueur d’onde vaut λ = c / f = 3 × 10⁸ / 10⁸ = 3 m. À l’inverse, la lumière verte de λ = 500 nm a une fréquence f = 3 × 10⁸ / (500 × 10⁻⁹) = 6 × 10¹⁴ Hz, et elle met 1,5 × 10¹¹ / 3 × 10⁸ = 500 s, soit environ 8,3 minutes, pour venir du soleil.",
    },
    en: {
      title: "Light as a wave",
      lead: "Light is an electromagnetic wave whose colour depends on its wavelength.",
      definition: "The sun emits a spectrum of electromagnetic waves ranging from X-rays, around 2 nm, to radio waves, around 10 m [1]. All these waves travel in a vacuum at the same speed c, and their wavelength λ and frequency f are linked by relation (1): when the wavelength decreases, the frequency increases in the same proportion.",
      use: "Relation (1) is used to go from one quantity to the other: knowing the wavelength of a light, its frequency is c divided by λ, and conversely. It is also used to compute travel times, since a distance divided by c gives the time light needs to cover it.",
      fields: "The relation is used in telecommunications to size antennas, in optics to design fibres and lasers, and in solar energy to know which wavelengths a material can absorb. Radar and microwave ovens rest on the same principle.",
      example: "A radio station broadcasts at f = 100 MHz. Its wavelength is λ = c / f = 3 × 10⁸ / 10⁸ = 3 m. Conversely, green light with λ = 500 nm has a frequency f = 3 × 10⁸ / (500 × 10⁻⁹) = 6 × 10¹⁴ Hz, and it takes 1.5 × 10¹¹ / 3 × 10⁸ = 500 s, about 8.3 minutes, to travel from the sun.",
    },
  },
  "La lumière comme particule : le photon": {
    fr: {
      lead: "La lumière arrive aussi par petits paquets d’énergie, les photons.",
      definition: "Depuis Einstein en 1905, on sait que la lumière est aussi faite de photons, des paquets d’énergie indivisibles : c’est la dualité onde-particule [1]. L’énergie d’un photon est donnée par la relation (1), où h = 6,626 × 10⁻³⁴ J·s est la constante de Planck. Plus la longueur d’onde est courte, plus le photon est énergétique, si bien qu’un photon bleu porte plus d’énergie qu’un photon rouge.",
      use: "On applique la relation (1) pour savoir si un photon peut libérer un électron dans un matériau donné. On calcule son énergie en joules, on la convertit en électronvolts en divisant par 1,602 × 10⁻¹⁹, puis on la compare à la bande interdite du matériau. Si l’énergie du photon est plus grande, il peut créer une paire électron-trou.",
      fields: "Cette notion est au cœur des cellules photovoltaïques, des capteurs d’appareils photo, des LED et des lasers. Elle explique aussi pourquoi les rayons ultraviolets abîment la peau alors que la lumière rouge ne le fait pas : chaque photon UV porte plus d’énergie.",
      example: "Pour un photon vert de λ = 500 nm, E = 6,626 × 10⁻³⁴ × 3 × 10⁸ / (500 × 10⁻⁹) ≈ 3,98 × 10⁻¹⁹ J, soit 3,98 × 10⁻¹⁹ / 1,602 × 10⁻¹⁹ ≈ 2,48 eV. Cette valeur dépasse la bande interdite du silicium (environ 1,1 eV), donc ce photon peut libérer un électron dans une cellule solaire.",
    },
    en: {
      title: "Light as a particle: the photon",
      lead: "Light also arrives in small packets of energy called photons.",
      definition: "Since Einstein in 1905, light is known to be made of photons, indivisible packets of energy: this is wave–particle duality [1]. The energy of a photon is given by relation (1), where h = 6.626 × 10⁻³⁴ J·s is Planck’s constant. The shorter the wavelength, the more energetic the photon, so a blue photon carries more energy than a red one.",
      use: "Relation (1) is applied to find out whether a photon can free an electron in a given material. Its energy is computed in joules, converted to electronvolts by dividing by 1.602 × 10⁻¹⁹, then compared with the material’s band gap. If the photon’s energy is larger, it can create an electron–hole pair.",
      fields: "The idea is central to photovoltaic cells, camera sensors, LEDs and lasers. It also explains why ultraviolet light damages skin while red light does not: each UV photon carries more energy.",
      example: "For a green photon with λ = 500 nm, E = 6.626 × 10⁻³⁴ × 3 × 10⁸ / (500 × 10⁻⁹) ≈ 3.98 × 10⁻¹⁹ J, or 3.98 × 10⁻¹⁹ / 1.602 × 10⁻¹⁹ ≈ 2.48 eV. This exceeds the band gap of silicon (about 1.1 eV), so the photon can free an electron in a solar cell.",
    },
  },
  "Éclairement (irradiance)": {
    fr: {
      lead: "L’éclairement dit combien de watts de soleil tombent sur chaque mètre carré, à un instant donné.",
      definition: "L’éclairement solaire, ou irradiance, est la puissance du rayonnement reçue par unité de surface, exprimée en W/m² [1]. Il vaut environ 63 MW/m² à la surface du soleil, environ 1 370 W/m² juste au-dessus de l’atmosphère terrestre, valeur appelée constante solaire, et environ 1 000 W/m² au sol, par ciel clair, à midi. Il s’agit d’une puissance instantanée, qui varie au fil de la journée et avec les nuages.",
      use: "Pour connaître la puissance lumineuse reçue par un panneau, on multiplie l’éclairement par la surface du panneau. C’est cette puissance d’entrée qui sert ensuite à calculer le rendement d’une cellule. On mesure l’éclairement sur le terrain avec un pyranomètre, et la valeur de 1 000 W/m² sert de référence dans les conditions d’essai standard.",
      fields: "Les installateurs mesurent l’éclairement pour vérifier qu’une installation produit ce qu’elle doit, et les centrales solaires le suivent en continu pour détecter les pannes. Les météorologues et les climatologues l’enregistrent aussi pour étudier le bilan énergétique de la Terre.",
      example: "Un panneau de 1,6 m² reçoit, sous 1 000 W/m², une puissance lumineuse de 1 000 × 1,6 = 1 600 W. Si un nuage fait chuter l’éclairement à 300 W/m², la puissance reçue tombe à 300 × 1,6 = 480 W, et la production électrique baisse presque dans la même proportion.",
    },
    en: {
      title: "Irradiance",
      lead: "Irradiance tells how many watts of sunlight fall on each square metre at a given moment.",
      definition: "Solar irradiance is the radiant power received per unit area, expressed in W/m² [1]. It is about 63 MW/m² at the surface of the sun, about 1,370 W/m² just above the Earth’s atmosphere, a value called the solar constant, and about 1,000 W/m² at ground level on a clear day at noon. It is an instantaneous power that varies through the day and with clouds.",
      use: "To know the light power received by a panel, the irradiance is multiplied by the panel area. This input power is then used to compute a cell’s efficiency. Irradiance is measured in the field with a pyranometer, and the value of 1,000 W/m² is the reference in standard test conditions.",
      fields: "Installers measure irradiance to check that a system produces what it should, and solar plants monitor it continuously to detect faults. Meteorologists and climate scientists also record it to study the Earth’s energy balance.",
      example: "A 1.6 m² panel under 1,000 W/m² receives a light power of 1,000 × 1.6 = 1,600 W. If a cloud drops the irradiance to 300 W/m², the received power falls to 300 × 1.6 = 480 W, and electrical output drops almost in the same proportion.",
    },
  },
  "Irradiation (irradiation)": {
    fr: {
      lead: "L’irradiation additionne l’éclairement dans le temps : c’est l’énergie solaire reçue sur une journée.",
      definition: "L’irradiation est l’énergie solaire reçue par unité de surface pendant une durée donnée, c’est-à-dire l’éclairement cumulé dans le temps [1]. Elle s’exprime en kWh/m², le plus souvent par jour, et se calcule par la relation (1) lorsque l’éclairement G reste constant pendant la durée t. Une irradiation de 5,5 kWh/m² par jour équivaut à 5,5 heures de plein soleil à 1 000 W/m².",
      use: "L’irradiation sert à prévoir la production d’une installation sur une journée, un mois ou une année. On multiplie l’irradiation par la surface des panneaux et par leur rendement pour obtenir l’énergie électrique produite. Le nombre d’heures de plein soleil, qui est simplement l’irradiation exprimée en heures à 1 000 W/m², rend ce calcul très rapide.",
      fields: "Les bureaux d’études utilisent des cartes d’irradiation, comme celles de la base PVGIS ou de la NASA, pour choisir les sites et dimensionner les installations. Les banques s’en servent aussi pour estimer les revenus d’un projet solaire avant de le financer.",
      example: "À Djibouti, l’irradiation moyenne avoisine 6 kWh/m² par jour. Un panneau de 1,6 m² et de rendement 18 % produit alors environ 6 × 1,6 × 0,18 ≈ 1,73 kWh par jour, soit à peu près 1,73 × 365 ≈ 630 kWh par an.",
    },
    en: {
      title: "Irradiation",
      lead: "Irradiation adds up irradiance over time: it is the solar energy received over a day.",
      definition: "Irradiation is the solar energy received per unit area over a given period, that is, irradiance accumulated over time [1]. It is expressed in kWh/m², usually per day, and is computed with relation (1) when the irradiance G stays constant over the time t. An irradiation of 5.5 kWh/m² per day equals 5.5 peak sun hours at 1,000 W/m².",
      use: "Irradiation is used to predict a system’s output over a day, a month or a year. Multiplying the irradiation by the panel area and their efficiency gives the electrical energy produced. The number of peak sun hours, which is simply irradiation expressed in hours at 1,000 W/m², makes this calculation very quick.",
      fields: "Engineering firms use irradiation maps, such as those of PVGIS or NASA, to choose sites and size systems. Banks also use them to estimate a solar project’s revenue before financing it.",
      example: "In Djibouti, average irradiation is close to 6 kWh/m² per day. A 1.6 m² panel with 18 % efficiency then produces about 6 × 1.6 × 0.18 ≈ 1.73 kWh per day, or roughly 1.73 × 365 ≈ 630 kWh per year.",
    },
  },
  "Isolant, conducteur, semi-conducteur": {
    fr: {
      lead: "Tout dépend de l’énergie qu’il faut donner à un électron pour qu’il puisse circuler.",
      definition: "Le comportement électrique d’un matériau dépend de sa bande interdite, l’écart d’énergie entre la bande de valence, où les électrons sont liés, et la bande de conduction, où ils circulent librement [1]. Un conducteur n’a pas de bande interdite, un isolant en a une très large, et un semi-conducteur en a une faible, environ 1,1 eV pour le silicium, de sorte qu’un apport modéré d’énergie suffit à libérer des électrons.",
      use: "Pour savoir si une lumière peut faire conduire un matériau, on compare l’énergie de ses photons à la bande interdite. On peut aussi calculer la longueur d’onde limite au-delà de laquelle un photon n’est plus absorbé, avec λ = h · c / E<sub>g</sub>. Ce calcul guide le choix du matériau d’une cellule selon la lumière disponible.",
      fields: "Les semi-conducteurs sont la base de toute l’électronique : transistors, puces, diodes, LED et cellules solaires. Les conducteurs comme le cuivre servent au transport du courant, et les isolants comme le verre ou les plastiques protègent les câbles et les panneaux.",
      example: "Pour le silicium, la longueur d’onde limite vaut λ = 6,626 × 10⁻³⁴ × 3 × 10⁸ / (1,1 × 1,602 × 10⁻¹⁹) ≈ 1,13 × 10⁻⁶ m, soit environ 1 130 nm. Toute la lumière visible et le proche infrarouge peuvent donc libérer des électrons, alors que l’infrarouge lointain traverse la cellule sans effet utile.",
    },
    en: {
      title: "Insulator, conductor, semiconductor",
      lead: "It all depends on how much energy an electron needs before it can move.",
      definition: "A material’s electrical behaviour depends on its band gap, the energy difference between the valence band, where electrons are bound, and the conduction band, where they move freely [1]. A conductor has no band gap, an insulator has a very wide one, and a semiconductor has a small one, about 1.1 eV for silicon, so a moderate input of energy is enough to free electrons.",
      use: "To know whether a light can make a material conduct, the energy of its photons is compared with the band gap. The cut-off wavelength beyond which a photon is no longer absorbed can also be computed, with λ = h · c / E<sub>g</sub>. This calculation guides the choice of cell material for the available light.",
      fields: "Semiconductors are the basis of all electronics: transistors, chips, diodes, LEDs and solar cells. Conductors such as copper carry current, and insulators such as glass or plastics protect cables and panels.",
      example: "For silicon, the cut-off wavelength is λ = 6.626 × 10⁻³⁴ × 3 × 10⁸ / (1.1 × 1.602 × 10⁻¹⁹) ≈ 1.13 × 10⁻⁶ m, about 1,130 nm. All visible light and near infrared can therefore free electrons, while far infrared passes through the cell without useful effect.",
    },
  },
  "Silicium intrinsèque et dopage": {
    fr: {
      lead: "Le silicium pur conduit mal ; on le dope avec quelques atomes étrangers pour le rendre utile.",
      definition: "Le silicium intrinsèque est du silicium pur, dans lequel très peu d’électrons sont libres à température ambiante, si bien qu’il conduit mal [1]. Le silicium extrinsèque est un silicium dopé, c’est-à-dire auquel on a ajouté une très faible quantité d’atomes étrangers pour modifier sa conduction. Le dopage permet de contrôler précisément le nombre et le type de porteurs de charge.",
      use: "On choisit l’atome dopant selon le type de porteurs voulu, puis on règle sa concentration selon la conduction recherchée. Même une proportion d’un atome dopant pour plusieurs millions d’atomes de silicium suffit à multiplier la conductivité par un facteur énorme. C’est en associant deux zones dopées différemment qu’on fabrique une diode ou une cellule solaire.",
      fields: "Le dopage est une étape clé de la fabrication des puces électroniques, des transistors de puissance et des cellules photovoltaïques. Les usines de semi-conducteurs le réalisent par diffusion à haute température ou par implantation ionique.",
      example: "Le silicium pur contient environ 10¹⁰ électrons libres par cm³ à 300 K, pour environ 5 × 10²² atomes par cm³. Si l’on ajoute 10¹⁶ atomes de phosphore par cm³, soit un atome pour 5 millions, le nombre d’électrons libres monte à environ 10¹⁶ par cm³, un million de fois plus qu’avant.",
    },
    en: {
      title: "Intrinsic silicon and doping",
      lead: "Pure silicon conducts poorly; it is doped with a few foreign atoms to make it useful.",
      definition: "Intrinsic silicon is pure silicon, in which very few electrons are free at room temperature, so it conducts poorly [1]. Extrinsic silicon is doped silicon, to which a very small amount of foreign atoms has been added to change its conduction. Doping allows the number and type of charge carriers to be controlled precisely.",
      use: "The dopant atom is chosen according to the type of carrier wanted, then its concentration is set according to the conduction needed. Even one dopant atom for several million silicon atoms is enough to raise the conductivity enormously. Joining two zones doped differently is how a diode or a solar cell is made.",
      fields: "Doping is a key step in making microchips, power transistors and photovoltaic cells. Semiconductor plants carry it out by high-temperature diffusion or ion implantation.",
      example: "Pure silicon holds about 10¹⁰ free electrons per cm³ at 300 K, for about 5 × 10²² atoms per cm³. Adding 10¹⁶ phosphorus atoms per cm³, one atom in 5 million, raises the free electrons to about 10¹⁶ per cm³, a million times more than before.",
    },
  },
  "Type N et type P": {
    fr: {
      lead: "Le type N a des électrons en trop, le type P a des trous, c’est-à-dire des électrons qui manquent.",
      definition: "Un silicium de type N est dopé avec du phosphore, un élément du groupe V qui possède cinq électrons de valence : quatre forment des liaisons avec le silicium et le cinquième devient libre, si bien que l’atome est appelé donneur [1]. Un silicium de type P est dopé avec du bore, ou du gallium, de l’indium ou de l’aluminium, qui n’ont que trois électrons de valence : il manque un électron, ce qui crée un trou, et l’atome est appelé accepteur.",
      use: "Pour déterminer le type d’un silicium dopé, on compte les électrons de valence de l’atome ajouté et on les compare aux quatre du silicium. Un électron en trop donne un type N, dont les porteurs majoritaires sont les électrons, et un électron manquant donne un type P, dont les porteurs majoritaires sont les trous. Le trou se comporte comme une charge positive qui se déplace dans le cristal.",
      fields: "Les deux types sont nécessaires à toute diode, tout transistor et toute cellule solaire. Dans un panneau courant, la face avant de la cellule est souvent de type N et le reste de la plaquette de type P.",
      example: "On dope un silicium avec du gallium, qui a trois électrons de valence. Comme il lui manque un électron pour former les quatre liaisons, chaque atome de gallium crée un trou : le silicium devient de type P, avec les trous comme porteurs majoritaires. Avec de l’arsenic, qui en a cinq, on obtiendrait au contraire un type N.",
    },
    en: {
      title: "N-type and P-type",
      lead: "N-type has extra electrons; P-type has holes, which are missing electrons.",
      definition: "N-type silicon is doped with phosphorus, a group V element with five valence electrons: four form bonds with silicon and the fifth becomes free, so the atom is called a donor [1]. P-type silicon is doped with boron, or gallium, indium or aluminium, which have only three valence electrons: one electron is missing, creating a hole, and the atom is called an acceptor.",
      use: "To find the type of a doped silicon, count the valence electrons of the added atom and compare them with silicon’s four. One extra electron gives N-type, whose majority carriers are electrons, and one missing electron gives P-type, whose majority carriers are holes. The hole behaves like a positive charge moving through the crystal.",
      fields: "Both types are needed in every diode, transistor and solar cell. In a common panel, the front of the cell is often N-type and the rest of the wafer P-type.",
      example: "Silicon is doped with gallium, which has three valence electrons. Since it lacks one electron to form four bonds, each gallium atom creates a hole: the silicon becomes P-type, with holes as majority carriers. With arsenic, which has five, it would instead become N-type.",
    },
  },
  "La jonction PN": {
    fr: {
      lead: "En collant un silicium N et un silicium P, on crée un champ électrique qui trie les charges.",
      definition: "Une jonction PN est l’assemblage d’un silicium de type N et d’un silicium de type P [1]. Près de la frontière, les électrons libres du côté N et les trous du côté P se recombinent, ce qui laisse une zone vidée de porteurs, la zone de déplétion. Les ions fixes qui y restent créent un champ électrique et une barrière de potentiel, d’environ 0,6 à 0,7 V pour le silicium.",
      use: "Le champ de la jonction agit comme une pente qui pousse toujours les électrons vers N et les trous vers P. Dans une diode, ce sens unique permet de laisser passer le courant dans un seul sens. Dans une cellule solaire, ce même champ sépare les paires électron-trou créées par la lumière avant qu’elles ne se recombinent, ce qui produit un courant.",
      fields: "La jonction PN est la brique de base des diodes de redressement, des LED, des transistors bipolaires et des cellules photovoltaïques. Les chargeurs de téléphone, par exemple, utilisent des diodes pour transformer le courant alternatif en continu.",
      example: "La barrière d’une cellule au silicium limite sa tension à vide à environ 0,6 V. Pour obtenir une tension utile, on branche les cellules en série : avec 60 cellules dans un module, on atteint environ 60 × 0,6 = 36 V à vide.",
    },
    en: {
      title: "The PN junction",
      lead: "Joining N-type and P-type silicon creates an electric field that sorts charges.",
      definition: "A PN junction is the joining of N-type silicon and P-type silicon [1]. Near the boundary, free electrons from the N side and holes from the P side recombine, leaving a zone emptied of carriers, the depletion region. The fixed ions left there create an electric field and a potential barrier of about 0.6 to 0.7 V for silicon.",
      use: "The junction’s field acts like a slope that always pushes electrons toward N and holes toward P. In a diode, this one-way behaviour lets current flow in only one direction. In a solar cell, the same field separates the electron–hole pairs created by light before they recombine, which produces a current.",
      fields: "The PN junction is the building block of rectifier diodes, LEDs, bipolar transistors and photovoltaic cells. Phone chargers, for instance, use diodes to turn alternating current into direct current.",
      example: "The barrier of a silicon cell limits its open-circuit voltage to about 0.6 V. To reach a useful voltage, cells are connected in series: with 60 cells in a module, about 60 × 0.6 = 36 V is reached at open circuit.",
    },
  },
  "L'effet photovoltaïque": {
    fr: {
      lead: "Un photon libère un électron, la jonction l’emmène, et le circuit extérieur en fait un courant.",
      definition: "L’effet photovoltaïque est la conversion directe de la lumière en électricité dans un semi-conducteur [1]. Il se déroule en quatre temps : un photon assez énergétique entre dans la cellule, il libère un électron et crée une paire électron-trou, le champ de la jonction pousse l’électron vers la zone N et le trou vers la zone P, puis un circuit extérieur reliant les deux faces laisse circuler un courant continu.",
      use: "Pour estimer le courant d’une cellule, on considère que chaque photon absorbé fournit au mieux un électron au circuit. Le courant est donc proportionnel au nombre de photons reçus, c’est-à-dire à l’éclairement et à la surface de la cellule. C’est pourquoi le courant de court-circuit d’un panneau augmente presque linéairement avec l’éclairement.",
      fields: "L’effet photovoltaïque alimente les panneaux solaires des maisons et des centrales, les calculatrices solaires, les satellites et les capteurs de lumière. Il est aussi utilisé dans les cellules photoélectriques des portes automatiques.",
      example: "Une cellule de 243 cm² produit environ 38 mA par cm² sous 1 000 W/m². Son courant vaut donc environ 243 × 0,038 ≈ 9,2 A. Sous un ciel voilé à 500 W/m², deux fois moins de photons arrivent et le courant tombe à environ 4,6 A.",
    },
    en: {
      title: "The photovoltaic effect",
      lead: "A photon frees an electron, the junction carries it away, and the outer circuit turns it into current.",
      definition: "The photovoltaic effect is the direct conversion of light into electricity in a semiconductor [1]. It happens in four steps: a sufficiently energetic photon enters the cell, it frees an electron and creates an electron–hole pair, the junction’s field pushes the electron toward the N zone and the hole toward the P zone, then an external circuit linking the two faces lets a direct current flow.",
      use: "To estimate a cell’s current, each absorbed photon is taken to supply at most one electron to the circuit. The current is therefore proportional to the number of photons received, that is, to the irradiance and the cell area. This is why a panel’s short-circuit current rises almost linearly with irradiance.",
      fields: "The photovoltaic effect powers solar panels on homes and plants, solar calculators, satellites and light sensors. It is also used in the photocells of automatic doors.",
      example: "A 243 cm² cell produces about 38 mA per cm² under 1,000 W/m². Its current is therefore about 243 × 0.038 ≈ 9.2 A. Under a hazy sky at 500 W/m², half as many photons arrive and the current drops to about 4.6 A.",
    },
  },
  "Cellule, module, champ": {
    fr: {
      lead: "Les cellules forment un module, et les modules forment un champ.",
      definition: "La cellule (cell) est l’unité de base qui convertit la lumière en électricité ; plusieurs cellules reliées entre elles forment un module, appelé couramment panneau, et plusieurs modules forment un champ (array) [1]. Un module comprend un cadre, un verre trempé, les cellules, des rubans conducteurs (bus), une boîte de jonction et une plaque signalétique, et il est conçu pour résister environ 30 ans aux intempéries.",
      use: "Pour obtenir la tension et la puissance voulues, on associe les éléments en série et en parallèle. Les cellules en série additionnent leurs tensions, et les modules en parallèle additionnent leurs courants. On dimensionne un champ en divisant la puissance souhaitée par la puissance d’un module, puis on répartit les modules en chaînes adaptées à la tension de l’onduleur.",
      fields: "Ce découpage sert aux installateurs, qui raisonnent en modules, et aux concepteurs de centrales, qui raisonnent en champs de plusieurs mégawatts. Les fabricants, eux, optimisent la cellule et le module.",
      example: "Un module de 60 cellules en série, chacune à environ 0,55 V au point de puissance maximale, fournit environ 60 × 0,55 = 33 V et 330 W. Pour un toit de 3,3 kW, il faut 3 300 / 330 = 10 modules, par exemple deux chaînes de cinq modules, chacune à environ 5 × 33 = 165 V.",
    },
    en: {
      title: "Cell, module, array",
      lead: "Cells make a module, and modules make an array.",
      definition: "The cell is the basic unit that converts light into electricity; several connected cells form a module, commonly called a panel, and several modules form an array [1]. A module includes a frame, tempered glass, the cells, conducting ribbons (bus bars), a junction box and a nameplate, and it is designed to withstand about 30 years of weather.",
      use: "To reach the desired voltage and power, the elements are connected in series and in parallel. Cells in series add their voltages, and modules in parallel add their currents. An array is sized by dividing the desired power by one module’s power, then grouping the modules into strings that suit the inverter’s voltage.",
      fields: "This breakdown is used by installers, who think in modules, and by plant designers, who think in arrays of several megawatts. Manufacturers, for their part, optimise the cell and the module.",
      example: "A module of 60 series cells, each at about 0.55 V at maximum power, gives about 60 × 0.55 = 33 V and 330 W. For a 3.3 kW roof, 3,300 / 330 = 10 modules are needed, for instance two strings of five modules, each at about 5 × 33 = 165 V.",
    },
  },
};
