import type { CardDetail } from '../types';

/** Ch. 5 · Force, couple et déformation. */
export const ch5: Record<string, CardDetail> = {
  "La force (force)": {
    fr: {
      lead: "Une force est une poussée ou une traction qui peut changer le mouvement, la direction ou la forme d’un objet.",
      definition: "Une force est une poussée ou une traction appliquée à un objet, qui peut modifier son mouvement, sa direction ou sa forme [1]. Son unité SI est le newton (N) et son symbole F ; un newton est la force qui donne une accélération de 1 m/s² à une masse de 1 kg. Mesurer une force, c’est déterminer sa grandeur et, si nécessaire, sa direction, car la force est une grandeur vectorielle.",
      use: "On ne mesure presque jamais une force directement : on mesure l’effet qu’elle produit, comme l’allongement d’un ressort, la déformation d’une barre ou la flèche d’une poutre, puis on remonte à la force grâce à une loi connue. Tous les capteurs de force du chapitre suivent ce principe, et leur choix dépend de la plage de force, de la précision voulue et de l’encombrement disponible.",
      fields: "La mesure des forces est utilisée dans les balances et les pèse-camions, dans les bancs d’essai de matériaux, en robotique pour contrôler la pression d’une pince, dans l’aéronautique pour mesurer la poussée d’un moteur et en génie civil pour surveiller les câbles des ponts.",
      example: "Une caisse de 50 kg posée au sol exerce sur lui son poids, soit F = m · g = 50 × 9,81 ≈ 490,5 N. Pour la faire accélérer à 0,5 m/s² sur un sol sans frottement, il faut une poussée supplémentaire de 50 × 0,5 = 25 N.",
    },
    en: {
      title: "Force",
      lead: "A force is a push or pull that can change an object’s motion, direction or shape.",
      definition: "A force is a push or pull applied to an object, which can change its motion, its direction or its shape [1]. Its SI unit is the newton (N) and its symbol F; one newton is the force that gives a 1 kg mass an acceleration of 1 m/s². Measuring a force means finding its magnitude and, if needed, its direction, since force is a vector quantity.",
      use: "A force is almost never measured directly: one measures the effect it produces, such as the stretch of a spring, the deformation of a bar or the deflection of a beam, then works back to the force through a known law. All the force sensors in this chapter follow that principle, and the choice between them depends on the force range, the required accuracy and the available space.",
      fields: "Force measurement is used in scales and weighbridges, material test benches, robotics to control a gripper’s pressure, aerospace to measure engine thrust and civil engineering to monitor bridge cables.",
      example: "A 50 kg crate on the ground exerts its weight on it, F = m · g = 50 × 9.81 ≈ 490.5 N. To accelerate it at 0.5 m/s² on a frictionless floor, an extra push of 50 × 0.5 = 25 N is needed.",
    },
  },
  "Capteur à ressort : loi de Hooke": {
    fr: {
      lead: "Dans un ressort, l’allongement est proportionnel à la force tant qu’on reste dans la limite élastique.",
      definition: "Un capteur à ressort mesure une force par l’allongement ou la compression d’un ressort [1]. Tant qu’on reste dans la limite élastique, la déformation est proportionnelle à la force selon la loi de Hooke, relation (1), où k est la raideur du ressort en N/m et x l’allongement ou la compression en mètres. Au-delà de cette limite, le ressort se déforme définitivement et la relation n’est plus valable.",
      use: "On étalonne d’abord le ressort en accrochant des masses connues pour trouver k, puis on lit l’allongement x et on calcule F = k · x. Il faut choisir un ressort dont la limite élastique dépasse la plus grande force à mesurer, et une raideur adaptée : un ressort souple donne de grands allongements faciles à lire, mais ne supporte que de petites forces.",
      fields: "La loi de Hooke est à la base des dynamomètres et des pesons, des balances à ressort, des suspensions de véhicules, des amortisseurs et de nombreux capteurs de force industriels où le ressort est remplacé par un corps d’épreuve métallique.",
      example: "Un ressort de raideur k = 200 N/m s’allonge de x = 5 cm = 0,05 m : la force vaut F = 200 × 0,05 = 10 N. Si l’on y suspend une masse de 0,5 kg, de poids 4,9 N, l’allongement vaut 4,9 / 200 ≈ 0,0245 m, soit environ 2,5 cm.",
    },
    en: {
      title: "Spring sensor: Hooke’s law",
      lead: "In a spring, extension is proportional to force as long as the elastic limit is not exceeded.",
      definition: "A spring sensor measures a force from the extension or compression of a spring [1]. Within the elastic limit, the deformation is proportional to the force according to Hooke’s law, relation (1), where k is the spring stiffness in N/m and x the extension or compression in metres. Beyond that limit, the spring is permanently deformed and the relation no longer holds.",
      use: "First calibrate the spring by hanging known masses to find k, then read the extension x and compute F = k · x. Choose a spring whose elastic limit exceeds the largest force to measure, and a suitable stiffness: a soft spring gives large, easy-to-read extensions but only withstands small forces.",
      fields: "Hooke’s law underlies spring balances, hanging scales, vehicle suspensions, shock absorbers and many industrial force sensors where the spring is replaced by a metal sensing element.",
      example: "A spring of stiffness k = 200 N/m stretches by x = 5 cm = 0.05 m: the force is F = 200 × 0.05 = 10 N. Hanging a 0.5 kg mass, weighing 4.9 N, gives an extension of 4.9 / 200 ≈ 0.0245 m, about 2.5 cm.",
    },
  },
  "Barre élastique (elastic bar)": {
    fr: {
      lead: "Une barre étirée ou comprimée change de longueur en proportion de la force.",
      definition: "Dans un capteur à barre élastique, la force étire ou comprime une barre, et la force est proportionnelle à la variation de longueur ΔL selon la relation (1) [1]. Dans cette relation, A est la section initiale en m², E le module de Young du matériau en N/m² et L la longueur initiale en mètres. Le terme A · E / L joue le rôle de la raideur k d’un ressort.",
      use: "On calcule d’abord la raideur équivalente A · E / L à partir des dimensions et du matériau, puis on mesure ΔL, souvent avec une jauge de contrainte, et on multiplie. Comme les variations de longueur sont très petites, de l’ordre du dixième de millimètre, la barre convient aux grandes forces, et la mesure demande un capteur de déplacement précis.",
      fields: "Les barres élastiques sont le cœur des capteurs de force en traction et compression, appelés cellules de charge, utilisés dans les pèse-camions, les machines d’essai de traction, les presses industrielles et le suivi des efforts dans les structures.",
      example: "Une barre d’acier de section A = 1 cm² = 10⁻⁴ m², de longueur L = 2 m et de module E = 200 GPa s’allonge de ΔL = 0,5 mm. La raideur vaut 10⁻⁴ × 200 × 10⁹ / 2 = 10⁷ N/m, et la force F = 10⁷ × 0,5 × 10⁻³ = 5 000 N, soit environ le poids d’une masse de 510 kg.",
    },
    en: {
      title: "Elastic bar",
      lead: "A stretched or compressed bar changes length in proportion to the force.",
      definition: "In an elastic-bar sensor, the force stretches or compresses a bar, and the force is proportional to the change in length ΔL according to relation (1) [1]. In this relation, A is the initial cross-section in m², E the material’s Young’s modulus in N/m² and L the initial length in metres. The term A · E / L plays the role of a spring’s stiffness k.",
      use: "First compute the equivalent stiffness A · E / L from the dimensions and material, then measure ΔL, often with a strain gauge, and multiply. Since length changes are very small, around a tenth of a millimetre, the bar suits large forces, and the measurement requires a precise displacement sensor.",
      fields: "Elastic bars are the heart of tension and compression force sensors, called load cells, used in weighbridges, tensile test machines, industrial presses and structural load monitoring.",
      example: "A steel bar of cross-section A = 1 cm² = 10⁻⁴ m², length L = 2 m and modulus E = 200 GPa stretches by ΔL = 0.5 mm. The stiffness is 10⁻⁴ × 200 × 10⁹ / 2 = 10⁷ N/m, and the force F = 10⁷ × 0.5 × 10⁻³ = 5,000 N, roughly the weight of a 510 kg mass.",
    },
  },
  "Poutre en porte-à-faux (cantilever beam)": {
    fr: {
      lead: "Une poutre fixée à un bout fléchit sous une force appliquée à l’autre bout.",
      definition: "Une poutre en porte-à-faux est fixée à une extrémité et libre à l’autre ; une force appliquée au bout libre la fait fléchir, et la force est proportionnelle à la flèche verticale δ selon la relation (1) [1]. E est le module de Young en N/m², I le moment d’inertie de la section en m⁴ et L la longueur de la poutre en mètres. La forte dépendance en L³ rend la poutre très sensible à sa longueur.",
      use: "On calcule la raideur 3 · E · I / L³, on mesure la flèche δ au bout libre, ou la déformation près de l’encastrement avec une jauge, puis on en déduit la force. Pour une section rectangulaire de largeur b et d’épaisseur h, le moment d’inertie vaut I = b · h³ / 12. Raccourcir la poutre ou l’épaissir la rend plus raide et adaptée à des forces plus grandes.",
      fields: "Les poutres en porte-à-faux équipent les balances de cuisine et les pèse-personnes, les capteurs de force à flexion, les leviers des microscopes à force atomique et les accéléromètres MEMS des téléphones.",
      example: "Une poutre d’acier (E = 200 GPa) de longueur L = 0,5 m et de moment d’inertie I = 10⁻⁸ m⁴ fléchit de δ = 2 mm. Sa raideur vaut 3 × 200 × 10⁹ × 10⁻⁸ / 0,5³ = 48 000 N/m, et la force F = 48 000 × 0,002 = 96 N.",
    },
    en: {
      title: "Cantilever beam",
      lead: "A beam fixed at one end bends under a force applied at the other end.",
      definition: "A cantilever beam is fixed at one end and free at the other; a force at the free end makes it bend, and the force is proportional to the vertical deflection δ according to relation (1) [1]. E is Young’s modulus in N/m², I the second moment of area of the cross-section in m⁴ and L the beam length in metres. The strong L³ dependence makes the beam very sensitive to its length.",
      use: "Compute the stiffness 3 · E · I / L³, measure the deflection δ at the free end, or the strain near the fixed end with a gauge, then deduce the force. For a rectangular section of width b and thickness h, I = b · h³ / 12. Shortening or thickening the beam makes it stiffer and suited to larger forces.",
      fields: "Cantilever beams are found in kitchen and bathroom scales, bending force sensors, atomic force microscope tips and the MEMS accelerometers in phones.",
      example: "A steel beam (E = 200 GPa) of length L = 0.5 m and second moment of area I = 10⁻⁸ m⁴ deflects by δ = 2 mm. Its stiffness is 3 × 200 × 10⁹ × 10⁻⁸ / 0.5³ = 48,000 N/m, and the force F = 48,000 × 0.002 = 96 N.",
    },
  },
  "Le couple (torque)": {
    fr: {
      lead: "Le couple mesure l’effet de rotation d’une force autour d’un axe.",
      definition: "Le couple est l’effet de rotation d’une force : il fait tourner un objet autour d’un axe [1]. Son unité SI est le newton-mètre (N·m) et son symbole T. Pour une force F perpendiculaire au bras de levier de longueur r, le couple vaut T = F · r : la même force produit plus d’effet de rotation quand elle s’applique loin de l’axe.",
      use: "Pour calculer un couple, on repère l’axe de rotation, la force et la distance perpendiculaire entre la ligne d’action de la force et l’axe, puis on les multiplie. Dans une machine tournante, le couple est relié à la puissance par P = T · ω, où ω est la vitesse angulaire en rad/s : connaître deux de ces grandeurs donne la troisième.",
      fields: "Le couple est une grandeur clé des moteurs électriques et thermiques, des boîtes de vitesses, des éoliennes, des visseuses et du serrage des assemblages boulonnés en mécanique et en construction.",
      example: "On pousse une porte avec une force de 50 N à 0,3 m des gonds : le couple vaut 50 × 0,3 = 15 N·m. En poussant près des gonds, à 0,1 m, il faudrait 150 N pour obtenir le même couple, ce qui explique pourquoi les poignées sont placées loin des gonds.",
    },
    en: {
      title: "Torque",
      lead: "Torque measures the turning effect of a force about an axis.",
      definition: "Torque is the turning effect of a force: it makes an object rotate about an axis [1]. Its SI unit is the newton-metre (N·m) and its symbol T. For a force F perpendicular to a lever arm of length r, the torque is T = F · r: the same force has more turning effect when applied far from the axis.",
      use: "To compute a torque, identify the rotation axis, the force and the perpendicular distance between the force’s line of action and the axis, then multiply them. In a rotating machine, torque is linked to power by P = T · ω, where ω is the angular speed in rad/s: knowing two of these quantities gives the third.",
      fields: "Torque is a key quantity for electric and combustion engines, gearboxes, wind turbines, screwdrivers and the tightening of bolted joints in mechanics and construction.",
      example: "Pushing a door with 50 N at 0.3 m from the hinges gives a torque of 50 × 0.3 = 15 N·m. Pushing near the hinges, at 0.1 m, would need 150 N for the same torque, which is why handles are placed far from the hinges.",
    },
  },
  "Clé dynamométrique (torque wrench)": {
    fr: {
      lead: "La clé dynamométrique serre un boulon au couple exact demandé, ni plus ni moins.",
      definition: "Une clé dynamométrique sert à serrer un boulon ou un écrou à un couple précis, sans trop ni trop peu serrer [1]. On règle le couple voulu sur la clé ; quand ce couple est atteint, un mécanisme interne fait un « clic » et l’on arrête de serrer. Un serrage trop faible laisse l’assemblage se desserrer, et un serrage trop fort peut étirer ou casser le boulon.",
      use: "On lit le couple de serrage dans la documentation du constructeur, on le règle sur la clé, puis on serre d’un mouvement régulier en tenant la poignée à l’endroit prévu, jusqu’au clic. Pour une série de boulons, comme ceux d’une roue, on serre en étoile en plusieurs passes. La clé doit être réétalonnée régulièrement pour rester précise.",
      fields: "Les clés dynamométriques sont utilisées dans les garages automobiles, l’aéronautique, le montage des éoliennes, la plomberie industrielle et partout où un assemblage boulonné doit être sûr et reproductible.",
      example: "Un boulon de roue de voiture demande 100 N·m. Avec une clé dont la poignée est à 0,4 m de l’axe du boulon, il faut exercer une force de 100 / 0,4 = 250 N, soit environ le poids d’une masse de 25 kg, avant que la clé ne fasse clic.",
    },
    en: {
      title: "Torque wrench",
      lead: "A torque wrench tightens a bolt to the exact torque required, no more and no less.",
      definition: "A torque wrench is used to tighten a bolt or nut to a precise torque, neither too much nor too little [1]. The desired torque is set on the wrench; when it is reached, an internal mechanism “clicks” and you stop tightening. Too little torque lets the joint work loose, and too much can stretch or break the bolt.",
      use: "Read the tightening torque in the manufacturer’s documentation, set it on the wrench, then tighten with a steady motion holding the handle where intended, until the click. For a set of bolts, such as a wheel’s, tighten in a star pattern in several passes. The wrench must be recalibrated regularly to stay accurate.",
      fields: "Torque wrenches are used in car workshops, aerospace, wind turbine assembly, industrial plumbing and anywhere a bolted joint must be safe and repeatable.",
      example: "A car wheel bolt needs 100 N·m. With a wrench whose handle is 0.4 m from the bolt axis, a force of 100 / 0.4 = 250 N is needed, roughly the weight of a 25 kg mass, before the wrench clicks.",
    },
  },
  "Couple par angle de torsion": {
    fr: {
      lead: "Un arbre qui transmet un couple se tord légèrement, et cet angle donne le couple.",
      definition: "Pour mesurer le couple transmis par un arbre en rotation, on mesure l’angle de torsion θ entre deux points de l’arbre, puis on calcule le couple avec la relation (1) [1]. G est le module de cisaillement du matériau en Pa, J le moment d’inertie polaire de la section en m⁴, θ l’angle de torsion en radians et L la distance entre les deux points de mesure en mètres.",
      use: "On mesure l’angle avec deux capteurs, souvent optiques ou magnétiques, qui comparent la position angulaire de l’arbre aux deux points. Pour un arbre plein de diamètre d, le moment polaire vaut J = π · d⁴ / 32. Comme les angles sont petits, il faut les exprimer en radians et utiliser un écart L suffisant pour obtenir un angle mesurable.",
      fields: "Ces couplemètres sans contact équipent les bancs d’essai de moteurs, les arbres des navires, les éoliennes et les transmissions industrielles, où connaître le couple et la vitesse permet de calculer la puissance transmise.",
      example: "Un arbre d’acier (G = 80 GPa) de diamètre 40 mm a un moment polaire J = π × 0,04⁴ / 32 ≈ 2,51 × 10⁻⁷ m⁴. Sur L = 1 m, on mesure θ = 0,01 rad (environ 0,57°). Le couple vaut T = 80 × 10⁹ × 2,51 × 10⁻⁷ / 1 × 0,01 ≈ 201 N·m.",
    },
    en: {
      title: "Torque from the angle of twist",
      lead: "A shaft transmitting torque twists slightly, and that angle gives the torque.",
      definition: "To measure the torque carried by a rotating shaft, the angle of twist θ between two points on the shaft is measured, then the torque is computed with relation (1) [1]. G is the material’s shear modulus in Pa, J the polar second moment of area of the section in m⁴, θ the angle of twist in radians and L the distance between the two measuring points in metres.",
      use: "The angle is measured with two sensors, often optical or magnetic, that compare the shaft’s angular position at the two points. For a solid shaft of diameter d, J = π · d⁴ / 32. Since the angles are small, they must be expressed in radians, and a sufficient spacing L is needed to get a measurable angle.",
      fields: "These contactless torque meters are fitted to engine test benches, ship shafts, wind turbines and industrial drives, where knowing torque and speed gives the transmitted power.",
      example: "A steel shaft (G = 80 GPa) of 40 mm diameter has J = π × 0.04⁴ / 32 ≈ 2.51 × 10⁻⁷ m⁴. Over L = 1 m, θ = 0.01 rad (about 0.57°) is measured. The torque is T = 80 × 10⁹ × 2.51 × 10⁻⁷ / 1 × 0.01 ≈ 201 N·m.",
    },
  },
  "Cisaillement et module G": {
    fr: {
      lead: "Le cisaillement est une force parallèle à une surface, et G dit combien le matériau y résiste.",
      definition: "Le cisaillement (shear) est une force parallèle, ou tangentielle, à une surface ; la contrainte de cisaillement τ est cette force divisée par la section, selon la relation (1) [1]. Le module de cisaillement G, aussi appelé module de rigidité (modulus of rigidity), indique quelle contrainte de cisaillement il faut pour produire une déformation angulaire donnée, selon τ = G · γ. Plus G est grand, plus le matériau résiste à la torsion.",
      use: "On calcule τ en divisant la force tangentielle par la section qui la supporte, puis on compare cette contrainte à la résistance au cisaillement du matériau pour vérifier qu’il ne cède pas. La déformation angulaire se déduit ensuite de γ = τ / G. Le même G intervient dans le calcul du couple à partir de l’angle de torsion d’un arbre.",
      fields: "Le cisaillement est calculé pour dimensionner les boulons, les rivets, les clavettes et les soudures, ainsi que les arbres de transmission et les poutres ; les géotechniciens l’étudient aussi dans les sols et les roches.",
      example: "Un boulon de 10 mm de diamètre, de section π × 0,005² ≈ 7,85 × 10⁻⁵ m², supporte une force de cisaillement de 5 000 N. La contrainte vaut τ = 5 000 / 7,85 × 10⁻⁵ ≈ 63,7 MPa. Pour de l’acier (G = 80 GPa), la déformation angulaire vaut γ = 63,7 × 10⁶ / 80 × 10⁹ ≈ 8 × 10⁻⁴ rad.",
    },
    en: {
      title: "Shear and the modulus G",
      lead: "Shear is a force parallel to a surface, and G tells how well a material resists it.",
      definition: "Shear is a force parallel, or tangential, to a surface; the shear stress τ is that force divided by the cross-section, as in relation (1) [1]. The shear modulus G, also called the modulus of rigidity, indicates what shear stress is needed to produce a given angular strain, via τ = G · γ. The larger G is, the more the material resists twisting.",
      use: "Compute τ by dividing the tangential force by the section carrying it, then compare this stress with the material’s shear strength to check it does not fail. The angular strain then follows from γ = τ / G. The same G appears when computing torque from a shaft’s angle of twist.",
      fields: "Shear is computed to size bolts, rivets, keys and welds, as well as drive shafts and beams; geotechnical engineers also study it in soils and rocks.",
      example: "A 10 mm bolt, of section π × 0.005² ≈ 7.85 × 10⁻⁵ m², carries a shear force of 5,000 N. The stress is τ = 5,000 / 7.85 × 10⁻⁵ ≈ 63.7 MPa. For steel (G = 80 GPa), the angular strain is γ = 63.7 × 10⁶ / 80 × 10⁹ ≈ 8 × 10⁻⁴ rad.",
    },
  },
  "La déformation (strain)": {
    fr: {
      lead: "La déformation est la variation de longueur rapportée à la longueur initiale.",
      definition: "La déformation ε est le rapport entre la variation de longueur ΔL et la longueur initiale L₀, selon la relation (1) ; c’est une grandeur sans unité [1]. Elle est positive quand le matériau s’allonge, on parle alors de déformation de traction (tensile strain), et négative quand il se raccourcit, c’est la déformation de compression (compressive strain).",
      use: "Comme les déformations des métaux sont très petites, on les exprime souvent en microdéformations (µε), où 1 µε = 10⁻⁶. On mesure ε, en général avec une jauge de contrainte, puis on en déduit la contrainte par la loi de Hooke σ = E · ε, et enfin la force par F = σ · A.",
      fields: "La déformation est mesurée pour surveiller les ponts, les barrages et les ailes d’avions, pour tester les matériaux en laboratoire et pour construire les capteurs de force et de pression à jauges.",
      example: "Une barre de longueur L₀ = 2 m s’allonge jusqu’à L = 2,001 m : ε = (2,001 − 2) / 2 = 0,0005 = 500 µε, positive car c’est une traction. Pour de l’acier (E = 200 GPa), la contrainte vaut σ = 200 × 10⁹ × 0,0005 = 100 MPa.",
    },
    en: {
      title: "Strain",
      lead: "Strain is the change in length relative to the original length.",
      definition: "Strain ε is the ratio of the change in length ΔL to the original length L₀, as in relation (1); it is dimensionless [1]. It is positive when the material lengthens, called tensile strain, and negative when it shortens, called compressive strain.",
      use: "Since strains in metals are very small, they are often expressed in microstrain (µε), where 1 µε = 10⁻⁶. Measure ε, usually with a strain gauge, then deduce the stress with Hooke’s law σ = E · ε, and finally the force with F = σ · A.",
      fields: "Strain is measured to monitor bridges, dams and aircraft wings, to test materials in the laboratory and to build gauge-based force and pressure sensors.",
      example: "A bar of length L₀ = 2 m stretches to L = 2.001 m: ε = (2.001 − 2) / 2 = 0.0005 = 500 µε, positive because it is in tension. For steel (E = 200 GPa), the stress is σ = 200 × 10⁹ × 0.0005 = 100 MPa.",
    },
  },
  "Jauge de contrainte (strain gauge)": {
    fr: {
      lead: "Une jauge de contrainte est une résistance collée dont la valeur change quand la pièce se déforme.",
      definition: "Une jauge de contrainte est une résistance, en général une fine grille métallique, collée sur une pièce : quand la pièce se déforme, la grille s’allonge ou se raccourcit et sa résistance change [1]. Le facteur de jauge GF mesure sa sensibilité, selon la relation (1), où ΔR est la variation de résistance, R la résistance initiale et ε la déformation. Pour les jauges métalliques, GF vaut environ 2.",
      use: "Les variations de résistance étant très faibles, on place la jauge dans un pont de Wheatstone, qui transforme ΔR en une petite tension, ensuite amplifiée. On calcule ε = (ΔR / R) / GF, puis la contrainte et la force. On ajoute souvent une jauge de compensation pour annuler l’effet de la température sur la résistance.",
      fields: "Les jauges sont dans presque toutes les cellules de charge, les capteurs de pression industriels et les balances électroniques ; elles servent aussi à surveiller les ponts, les avions et les éoliennes pendant les essais.",
      example: "Une jauge de R = 120 Ω et GF = 2 est collée sur une pièce qui subit ε = 500 µε. Sa variation relative vaut ΔR / R = 2 × 500 × 10⁻⁶ = 0,001, donc ΔR = 0,12 Ω : la résistance passe de 120 Ω à 120,12 Ω, une variation trop faible pour un ohmmètre ordinaire, d’où le pont de Wheatstone.",
    },
    en: {
      title: "Strain gauge",
      lead: "A strain gauge is a bonded resistor whose value changes when the part deforms.",
      definition: "A strain gauge is a resistor, usually a thin metal grid, bonded to a part: when the part deforms, the grid lengthens or shortens and its resistance changes [1]. The gauge factor GF measures its sensitivity, as in relation (1), where ΔR is the change in resistance, R the initial resistance and ε the strain. For metal gauges, GF is about 2.",
      use: "Since the resistance changes are tiny, the gauge is placed in a Wheatstone bridge, which turns ΔR into a small voltage that is then amplified. Compute ε = (ΔR / R) / GF, then the stress and force. A compensating gauge is often added to cancel the effect of temperature on resistance.",
      fields: "Gauges are in almost every load cell, industrial pressure sensor and electronic scale; they are also used to monitor bridges, aircraft and wind turbines during testing.",
      example: "A gauge with R = 120 Ω and GF = 2 is bonded to a part under ε = 500 µε. Its relative change is ΔR / R = 2 × 500 × 10⁻⁶ = 0.001, so ΔR = 0.12 Ω: the resistance goes from 120 Ω to 120.12 Ω, too small a change for an ordinary ohmmeter, hence the Wheatstone bridge.",
    },
  },
};
