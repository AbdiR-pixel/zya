import type { CardDetail } from '../types';

/** Ch. 2 · Rédiger un rapport. */
export const redaction: Record<string, CardDetail> = {
  "Les étapes d'un rapport": {
    fr: {
      lead: "Un rapport se construit par étapes, du choix du sujet à la version finale.",
      definition: "Le cours décrit la rédaction d’un rapport comme une suite d’étapes : choisir le sujet, faire un brainstorming, choisir la thèse, établir le plan (outline), faire la recherche et les lectures, écrire un premier jet (first draft), le réviser, puis produire le rapport final [1]. En pratique, on fait des allers-retours entre ces étapes, mais le modèle aide à savoir où l’on en est.",
      use: "On utilise ces étapes comme un calendrier : on répartit le temps disponible entre elles en gardant une bonne part pour la révision, souvent négligée. Si une étape bloque, par exemple si la recherche ne trouve rien, on revient à la précédente pour resserrer le sujet ou ajuster la thèse. Séparer l’écriture du premier jet de sa correction permet d’écrire plus vite sans se juger à chaque phrase.",
      fields: "Cette démarche sert aux rapports de TP et de stage, aux mémoires, aux articles scientifiques et aux rapports techniques en entreprise, comme une étude de faisabilité ou un rapport d’audit énergétique.",
      example: "Pour un rapport à rendre dans 10 jours, une étudiante prévoit 1 jour pour le sujet et le brainstorming, 1 jour pour la thèse et le plan, 3 jours de recherche, 2 jours pour le premier jet, 2 jours de révision et 1 jour de mise en forme. La révision occupe ainsi 20 % du temps au lieu d’être bâclée la dernière nuit.",
    },
    en: {
      title: "The steps of a report",
      lead: "A report is built in steps, from choosing the topic to the final version.",
      definition: "The course describes report writing as a sequence of steps: choose the topic, brainstorm, choose the thesis, draw up the outline, do the research and reading, write a first draft, revise it, then produce the final report [1]. In practice one goes back and forth between these steps, but the model shows where one stands.",
      use: "These steps work as a schedule: share the available time between them while keeping a good part for revision, which is often neglected. If a step stalls, for example when research finds nothing, go back to the previous one to narrow the topic or adjust the thesis. Separating drafting from correcting lets you write faster without judging each sentence.",
      fields: "This approach serves lab and internship reports, theses, scientific papers and company technical reports, such as a feasibility study or an energy audit report.",
      example: "For a report due in 10 days, a student plans 1 day for the topic and brainstorming, 1 day for the thesis and outline, 3 days of research, 2 days for the first draft, 2 days of revision and 1 day of formatting. Revision thus takes 20 % of the time instead of being rushed the last night.",
    },
  },
  "Resserrer le sujet": {
    fr: {
      lead: "Un bon sujet est assez étroit pour être traité en profondeur.",
      definition: "Une erreur fréquente consiste à choisir un sujet trop large : « Math », « building materials » ou « energy sources » sont des domaines, pas des sujets, et ils donnent un rapport vague [1]. Resserrer le sujet, c’est le limiter dans l’espace, dans le temps, dans la population étudiée ou dans la question posée, jusqu’à obtenir une question à laquelle on peut répondre dans le nombre de pages demandé.",
      use: "On part du domaine et on ajoute des limites successives : quelle technologie, quel lieu, quelle période, quel critère de jugement. Une bonne astuce consiste à formuler le sujet comme une question précise. Si la recherche renvoie des milliers de sources, le sujet est encore trop large ; si elle n’en renvoie aucune, il est peut-être trop étroit.",
      fields: "Resserrer le sujet est la première étape de tout projet de recherche, de mémoire ou d’étude technique ; dans l’industrie, c’est l’équivalent de définir le périmètre (scope) d’un projet avant de le lancer.",
      example: "« Energy sources » devient « Renewable energy in Djibouti », puis « Solar water heaters in Djibouti », puis « Can solar water heaters cut household electricity bills in Djibouti? ». Cette dernière question peut être traitée en 10 pages avec des données de prix et de consommation, ce qui était impossible avec le sujet de départ.",
    },
    en: {
      title: "Narrowing the topic",
      lead: "A good topic is narrow enough to be treated in depth.",
      definition: "A common mistake is choosing a topic that is too broad: “Math”, “building materials” or “energy sources” are fields, not topics, and they produce a vague report [1]. Narrowing the topic means limiting it in space, time, the population studied or the question asked, until it becomes a question that can be answered in the required number of pages.",
      use: "Start from the field and add successive limits: which technology, which place, which period, which criterion. A good trick is to phrase the topic as a precise question. If a search returns thousands of sources, the topic is still too broad; if it returns none, it may be too narrow.",
      fields: "Narrowing the topic is the first step of every research project, thesis or technical study; in industry, it is the equivalent of defining a project’s scope before starting it.",
      example: "“Energy sources” becomes “Renewable energy in Djibouti”, then “Solar water heaters in Djibouti”, then “Can solar water heaters cut household electricity bills in Djibouti?”. The last question can be handled in 10 pages with price and consumption data, which was impossible with the starting topic.",
    },
  },
  "La thèse (thesis)": {
    fr: {
      lead: "La thèse est la position que le rapport défend, en une phrase.",
      definition: "Le sujet dit de quoi on parle, la thèse dit quelle position on défend [1]. Elle s’écrit en une phrase, en général dans l’introduction, et guide toute la recherche : chaque paragraphe du rapport doit l’appuyer, la nuancer ou répondre à une objection. Une bonne thèse est précise, discutable et vérifiable.",
      use: "Pour écrire une thèse, on transforme la question du sujet en une réponse argumentée. On vérifie ensuite qu’elle n’est ni un simple fait, que personne ne conteste, ni une affirmation trop vague. Au fil de la recherche, on peut l’ajuster ; on relit enfin le rapport en vérifiant que chaque partie se rattache à elle.",
      fields: "La thèse est au cœur des dissertations, des mémoires et des articles scientifiques ; dans l’industrie, elle correspond à la recommandation principale d’un rapport, celle qu’un décideur lit en premier.",
      example: "« Several tactics are used to entice consumers to buy the advertised product » est trop large. « Commercials sell their products by suggesting that those who buy them will instantly enter an ideal world » est plus précise : elle annonce une position claire, que l’on peut défendre avec des exemples de publicités.",
    },
    en: {
      title: "The thesis",
      lead: "The thesis is the position the report defends, in one sentence.",
      definition: "The topic says what you are talking about; the thesis says what position you defend [1]. It is written in one sentence, usually in the introduction, and guides all the research: each paragraph of the report should support it, qualify it or answer an objection. A good thesis is precise, arguable and verifiable.",
      use: "To write a thesis, turn the topic question into an argued answer. Then check it is neither a plain fact nobody disputes nor an overly vague claim. It can be adjusted as research proceeds; finally, re-read the report checking that every part connects to it.",
      fields: "The thesis is central to essays, theses and scientific papers; in industry, it corresponds to a report’s main recommendation, the one a decision maker reads first.",
      example: "“Several tactics are used to entice consumers to buy the advertised product” is too broad. “Commercials sell their products by suggesting that those who buy them will instantly enter an ideal world” is more precise: it states a clear position that can be defended with examples of adverts.",
    },
  },
  "Le brainstorming": {
    fr: {
      lead: "Le brainstorming fait sortir toutes les idées avant de les trier.",
      definition: "Le brainstorming consiste à écrire toutes les idées sur le sujet, sans les juger, même celles qui paraissent bizarres [1]. Dans un second temps, on relie les idées entre elles et on cherche le problème central ; la réponse à ce problème devient la thèse. Si l’on ne sait pas encore assez pour avoir une thèse, on resserre le sujet, on fait un plan provisoire, puis on cherche.",
      use: "On fixe un temps court, par exemple dix minutes, et on note tout sous forme de liste ou de carte mentale. On regroupe ensuite les idées par thème, on élimine les doublons et on repère celles qui reviennent souvent ou qui posent une vraie question. Séparer la production des idées de leur tri évite de bloquer dès le départ.",
      fields: "Le brainstorming est utilisé dans les projets d’ingénierie pour chercher des solutions, en marketing pour trouver des concepts, en recherche pour définir des questions et dans les équipes pour résoudre un problème de production.",
      example: "Sur le sujet « coupures d’électricité à Djibouti », une étudiante note en dix minutes 25 idées : chaleur, climatisation, réseau ancien, interconnexion avec l’Éthiopie, prix, solaire, batteries… En les regroupant, elle voit que la moitié parlent de pics de consommation l’été : sa thèse portera sur la gestion de ces pics.",
    },
    en: {
      title: "Brainstorming",
      lead: "Brainstorming gets every idea out before sorting them.",
      definition: "Brainstorming means writing down every idea about the topic without judging it, even odd ones [1]. Next, the ideas are linked together and the central problem is sought; the answer to that problem becomes the thesis. If you do not yet know enough to have a thesis, narrow the topic, draw a provisional outline, then research.",
      use: "Set a short time, say ten minutes, and write everything as a list or a mind map. Then group ideas by theme, remove duplicates and spot those that recur or raise a real question. Separating generating ideas from sorting them avoids getting stuck at the start.",
      fields: "Brainstorming is used in engineering projects to look for solutions, in marketing to find concepts, in research to define questions and in teams to solve production problems.",
      example: "On the topic “power cuts in Djibouti”, a student writes 25 ideas in ten minutes: heat, air conditioning, old grid, interconnection with Ethiopia, price, solar, batteries… Grouping them, she sees that half concern summer demand peaks: her thesis will focus on managing those peaks.",
    },
  },
  "Sources primaires et secondaires": {
    fr: {
      lead: "Une source primaire est de première main ; une source secondaire l’analyse.",
      definition: "Les sources primaires sont des données brutes, de première main : témoignages, lettres, archives officielles, entretiens, résultats d’enquête, statistiques non analysées ou œuvres originales [1]. Les sources secondaires analysent ou commentent les sources primaires : manuels, articles de synthèse, critiques. La même source peut changer de catégorie selon la question posée.",
      use: "Un bon rapport combine les deux : les sources secondaires donnent le contexte et les interprétations existantes, et les sources primaires apportent les preuves directes. On remonte autant que possible à la source primaire d’un chiffre important, car chaque reprise par une source secondaire peut introduire une erreur ou un arrondi.",
      fields: "En ingénierie, les mesures d’un banc d’essai, une norme ou une fiche technique sont des sources primaires, tandis qu’un manuel ou un article de revue est secondaire. Les historiens, journalistes et juristes utilisent la même distinction.",
      example: "Les relevés horaires de vent enregistrés par une station météo de Djibouti sont une source primaire. Un article qui en tire une vitesse moyenne de 7 m/s et conclut qu’un site est favorable à l’éolien est une source secondaire. Pour un rapport sérieux, on cite l’article et, si possible, on vérifie la moyenne sur les relevés.",
    },
    en: {
      title: "Primary and secondary sources",
      lead: "A primary source is first-hand; a secondary source analyses it.",
      definition: "Primary sources are raw, first-hand data: testimonies, letters, official records, interviews, survey results, unanalysed statistics or original works [1]. Secondary sources analyse or comment on primary sources: textbooks, review articles, critiques. The same source can change category depending on the question asked.",
      use: "A good report combines both: secondary sources provide context and existing interpretations, and primary sources provide direct evidence. Trace an important figure back to its primary source whenever possible, since each reuse by a secondary source can introduce an error or a rounding.",
      fields: "In engineering, test-bench measurements, a standard or a datasheet are primary sources, while a textbook or a review article is secondary. Historians, journalists and lawyers use the same distinction.",
      example: "Hourly wind records from a Djibouti weather station are a primary source. A paper that derives a mean speed of 7 m/s from them and concludes a site suits wind power is a secondary source. For a serious report, cite the paper and, if possible, check the mean against the records.",
    },
  },
  "Évaluer une source": {
    fr: {
      lead: "Avant d’utiliser une source, on vérifie son actualité, sa pertinence, son autorité, son exactitude, son objectivité et sa couverture.",
      definition: "Le cours propose six critères pour évaluer une source : l’actualité (currency), c’est-à-dire si elle est récente et mise à jour ; la pertinence (relevance), si elle répond au sujet ; l’autorité, qui est l’auteur et l’éditeur ; l’exactitude, si les informations sont sourcées et vérifiables ; l’objectivité, quel est le but du site et s’il y a un parti pris ; et la couverture, si elle traite le sujet en profondeur [1]. On rejette toute information dont on ne connaît pas l’origine.",
      use: "On passe chaque source candidate par ces six questions, en notant rapidement un oui ou un non. Une source qui échoue sur l’autorité ou l’exactitude est écartée, même si elle semble pertinente. L’actualité dépend du domaine : un article de cinq ans peut être dépassé sur les batteries mais encore valable sur la loi d’Ohm.",
      fields: "Ces critères servent en recherche documentaire, en journalisme, en veille technologique et en entreprise, où un mauvais chiffre tiré d’un site commercial peut fausser une étude de rentabilité.",
      example: "Une page web anonyme affirme qu’un panneau solaire « produit 500 W toute la journée », sans source et sur le site d’un vendeur. Elle échoue sur l’autorité, l’exactitude et l’objectivité : on la rejette et on préfère la fiche technique du fabricant, qui donne 330 W en conditions standard.",
    },
    en: {
      title: "Evaluating a source",
      lead: "Before using a source, check its currency, relevance, authority, accuracy, objectivity and coverage.",
      definition: "The course offers six criteria to evaluate a source: currency, whether it is recent and updated; relevance, whether it answers the topic; authority, who the author and publisher are; accuracy, whether the information is sourced and verifiable; objectivity, what the site’s purpose is and whether it is biased; and coverage, whether it treats the topic in depth [1]. Any information of unknown origin is rejected.",
      use: "Run each candidate source through these six questions, quickly noting yes or no. A source failing on authority or accuracy is dropped, even if it looks relevant. Currency depends on the field: a five-year-old paper may be outdated on batteries but still valid on Ohm’s law.",
      fields: "These criteria are used in library research, journalism, technology watch and business, where a wrong figure from a commercial site can distort a profitability study.",
      example: "An anonymous web page claims a solar panel “produces 500 W all day long”, with no source and on a seller’s site. It fails on authority, accuracy and objectivity: reject it and prefer the manufacturer’s datasheet, which gives 330 W under standard conditions.",
    },
  },
  "Juger vite si un livre est utile": {
    fr: {
      lead: "On juge un livre en quelques minutes sans le lire en entier.",
      definition: "Pour savoir si un livre est utile, il n’est pas nécessaire de tout lire : on regarde le titre, le résumé, la table des matières, l’index, les tableaux, l’introduction et la conclusion [1]. Ces parties condensent le contenu et suffisent à décider si l’ouvrage répond au sujet et quels chapitres lire en détail.",
      use: "On commence par le titre et le résumé pour vérifier le thème, puis la table des matières pour repérer les chapitres liés au sujet. L’index permet de chercher les mots-clés précis ; l’introduction et la conclusion donnent la thèse de l’auteur. On ne lit ensuite que les passages utiles, en notant la page pour la future citation.",
      fields: "Cette lecture sélective est utilisée par les chercheurs, les étudiants en mémoire et les ingénieurs qui consultent des normes ou des manuels de plusieurs centaines de pages pour y trouver une seule information.",
      example: "Un manuel de 600 pages sur les énergies renouvelables arrive en bibliothèque. En cinq minutes, l’étudiant lit le résumé, trouve dans la table des matières un chapitre de 30 pages sur l’éolien et, dans l’index, le mot « Betz » aux pages 412 et 418. Il ne lit que ce chapitre, soit 5 % du livre.",
    },
    en: {
      title: "Quickly judging whether a book is useful",
      lead: "You can judge a book in a few minutes without reading all of it.",
      definition: "To know whether a book is useful, there is no need to read it all: look at the title, the abstract, the table of contents, the index, the tables, the introduction and the conclusion [1]. These parts condense the content and are enough to decide whether the book fits the topic and which chapters to read in detail.",
      use: "Start with the title and abstract to check the theme, then the table of contents to spot chapters linked to the topic. The index lets you look up precise keywords; the introduction and conclusion give the author’s thesis. Then read only the useful passages, noting the page for later citation.",
      fields: "Selective reading is used by researchers, thesis students and engineers who consult standards or manuals of several hundred pages to find a single piece of information.",
      example: "A 600-page textbook on renewable energy arrives at the library. In five minutes, a student reads the abstract, finds a 30-page chapter on wind power in the table of contents and, in the index, the word “Betz” on pages 412 and 418. He reads only that chapter, 5 % of the book.",
    },
  },
};
