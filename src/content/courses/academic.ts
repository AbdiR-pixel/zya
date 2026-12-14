/* Academic reporting — Megag Ismael Aden, ING 3, Université de Djibouti
   Source : support « Academic reporting » (plagiat, droit d'auteur, démarche de rédaction, style académique,
   verbes de citation, résumé, paraphrase, citations MLA) et sujet de l'examen final.
   Le cours est en anglais : les exemples restent en anglais, les explications sont en français. */
import { defineCourse } from '../types';

export const academic = defineCourse({
  id: "academic",
  name: "Academic reporting",
  short: "Reporting",
  mood: "berry",
  icon: "languages",
  description: "Academic reporting · Megag Ismael Aden · rédaction universitaire en anglais",
  chapters: [

  /* ---------------- 1. PLAGIAT ET RÉFÉRENCES ---------------- */
  {
    id: "plagiat",
    title: "1 · Plagiat, droit d'auteur et références",
    cards: [
      { t: "Le plagiat (plagiarism)", b: "Un « vol littéraire » : présenter le travail d'un autre comme le sien.<br>Exemples : copier un passage sans guillemets ni source ; insérer une image ou des données sans source ; <b>résumer</b> l'idée d'un auteur avec ses propres mots <b>sans le citer</b> ; traduire un texte sans citer ; réutiliser un ancien travail.", ex: "Sanction à l'université : de l'exclusion temporaire à l'exclusion définitive." },
      { t: "Quelques chiffres du cours", b: "4 étudiants sur 5 (80 %) disent faire du « copier-coller ».<br>9 enseignants sur 10 en ont déjà vu.<br>Seulement 1 étudiant sur 5 pense que son travail n'en contient pas." },
      { t: "Le droit d'auteur (copyright)", b: "Le droit exclusif de copier une œuvre ou de permettre à un autre de le faire (publier, reproduire, traduire, diffuser, exposer…).<br>Il protège l'<b>expression</b> d'une idée (les mots, les sons, les images), <b>pas l'idée elle-même</b>.<br>Il permet à l'auteur de tirer un revenu de son œuvre et d'en contrôler l'usage." },
      { t: "Le droit d'auteur à Djibouti", b: "Loi n°114/AN/96/3e L, article 59 : les droits sont protégés pendant la <b>vie de l'auteur et 25 ans après sa mort</b>.", ex: "Sans permission, on ne peut pas photocopier, extraire de longs passages, vendre, publier ou jouer l'œuvre, quel que soit le support." },
      { t: "Quand citer sa source", b: "Dès qu'on utilise : l'<b>idée</b>, l'opinion ou la théorie d'un autre ; des <b>données</b>, graphiques, illustrations ; les <b>mots exacts</b> de quelqu'un ; une idée <b>reformulée</b> avec ses propres mots." },
      { t: "Pourquoi citer ses sources", b: "Donner du <b>crédit</b> à ce qu'on écrit ; montrer que la recherche a été faite ; permettre au lecteur de <b>vérifier</b> et d'aller plus loin ; rendre à l'auteur ce qui lui revient ; se <b>protéger</b> du plagiat ; respecter le travail des autres." },
      { t: "Faut-il une référence ?", b: "<b>Oui</b> : un graphique trouvé sur internet, une citation d'un livre, une théorie d'un article.<br><b>Non</b> : tes propres données de recherche, un fait de <b>culture générale</b>, ta propre idée tirée de plusieurs lectures (mais cite les lectures si tu les reprends)." }
    ],
    questions: [
      { q: "Résumer l'idée d'un auteur avec ses propres mots, sans le citer, c'est :", o: ["Autorisé", "Du plagiat", "Une paraphrase correcte", "Une citation MLA"], a: 1, e: "Même reformulée, une idée empruntée doit être citée." },
      { q: "Le droit d'auteur protège :", o: ["L'idée elle-même", "L'expression de l'idée", "Seulement les livres imprimés", "Seulement les auteurs vivants"], a: 1, e: "Il protège la façon dont l'idée est exprimée (mots, sons, images), quel que soit le support." },
      { q: "À Djibouti, le droit d'auteur dure :", o: ["La vie de l'auteur + 25 ans", "La vie de l'auteur + 70 ans", "50 ans après publication", "10 ans"], a: 0, e: "Loi n°114/AN/96/3e L, art. 59 : vie de l'auteur et 25 ans après sa mort." },
      { q: "Lequel n'a PAS besoin de référence ?", o: ["Un graphique d'un article en ligne", "Une citation d'un livre", "Un fait de culture générale", "Une théorie d'un article de revue"], a: 2, e: "Un fait connu de tous (common knowledge) ne se cite pas." },
      { q: "Traduire un texte étranger sans citer la source, c'est :", o: ["Une paraphrase", "Du plagiat", "Une synthèse", "Autorisé si c'est partiel"], a: 1, e: "Le cours cite la traduction partielle ou complète sans source parmi les exemples de plagiat." },
      { q: "Une bonne raison de citer ses sources :", o: ["Rendre le texte plus long", "Permettre au lecteur de vérifier", "Éviter d'écrire une conclusion", "Cacher ses propres idées"], a: 1, e: "Citer donne du crédit, permet de vérifier et protège du plagiat." }
    ]
  },

  /* ---------------- 2. DU SUJET AU RAPPORT ---------------- */
  {
    id: "redaction",
    title: "2 · Du sujet au rapport",
    cards: [
      { t: "Les étapes d'un rapport", b: "Choisir le sujet → <b>brainstorming</b> → choisir la <b>thèse</b> → <b>plan</b> (outline) → recherche et lecture → <b>premier jet</b> (first draft) → <b>révision</b> → le rapport final.", ex: "En vrai, on fait des allers-retours, mais on garde ce modèle simple en tête." },
      { t: "Resserrer le sujet", b: "Erreur fréquente : un sujet <b>trop large</b>. « Math », « building materials » ou « energy sources » sont des domaines, pas des sujets : ils donnent un rapport vague.", ex: "« Energy sources » → « Can solar water heaters cut household electricity bills in Djibouti? »" },
      { t: "La thèse (thesis)", b: "Le <b>sujet</b> dit de quoi on parle ; la <b>thèse</b> dit quelle <b>position</b> on défend. Elle s'écrit en <b>une phrase</b>, en général dans l'introduction, et guide toute la recherche.", ex: "Trop large : « Several tactics are used to entice consumers to buy the advertised product. »<br>Plus précise : « Commercials sell their products by suggesting that those who buy them will instantly enter an ideal world. »" },
      { t: "Le brainstorming", b: "Écrire <b>toutes</b> les idées sur le sujet, sans les juger, même bizarres. Ensuite, relier les idées entre elles et chercher le problème central : la réponse devient la thèse.", ex: "Si on ne sait pas assez pour avoir une thèse : resserrer le sujet, faire un plan, puis chercher." },
      { t: "Sources primaires et secondaires", b: "<b>Primaires</b> : données brutes, de première main (témoignages, lettres, archives officielles, entretiens, résultats d'enquête, statistiques non analysées, œuvres originales).<br><b>Secondaires</b> : analysent ou commentent les primaires (manuels, articles de synthèse, critiques)." },
      { t: "Évaluer une source", b: "<b>Actualité</b> (currency) : est-elle récente et mise à jour ?<br><b>Pertinence</b> (relevance) : répond-elle à mon sujet ?<br><b>Autorité</b> : qui est l'auteur, l'éditeur ?<br><b>Exactitude</b> : les infos sont-elles sourcées, vérifiables ?<br><b>Objectivité</b> : quel est le but du site, y a-t-il un parti pris ?<br><b>Couverture</b> : traite-t-elle le sujet en profondeur ?", ex: "On rejette toute information dont on ne connaît pas l'origine." },
      { t: "Juger vite si un livre est utile", b: "Pas besoin de tout lire : regarder le <b>titre</b>, le <b>résumé</b>, la <b>table des matières</b>, l'index, les tableaux, l'introduction et la conclusion." }
    ],
    questions: [
      { q: "La différence entre sujet et thèse :", o: ["Aucune", "Le sujet est le thème, la thèse est la position défendue", "La thèse est plus longue que le sujet", "Le sujet vient après la conclusion"], a: 1, e: "Topic = de quoi on parle ; thesis = ce qu'on veut prouver." },
      { q: "« Energy sources » comme sujet de rapport est :", o: ["Parfait", "Trop large", "Trop précis", "Une thèse"], a: 1, e: "C'est un domaine général : il faut le resserrer." },
      { q: "Des résultats d'enquête non analysés sont une source :", o: ["Primaire", "Secondaire", "Tertiaire", "Non fiable"], a: 0, e: "Données brutes, de première main : source primaire." },
      { q: "Le critère « currency » vérifie que la source est :", o: ["Gratuite", "Récente et à jour", "Écrite en anglais", "Longue"], a: 1, e: "Currency = actualité de l'information." },
      { q: "Pendant le brainstorming, il faut :", o: ["Corriger chaque idée", "Écrire toutes les idées sans les juger", "Écrire la conclusion", "Choisir les sources"], a: 1, e: "On ne trie pas encore : on note tout, puis on relie les idées." },
      { q: "Juste après le plan (outline), on passe à :", o: ["La révision", "La recherche et la lecture", "Le choix du sujet", "Le rapport final"], a: 1, e: "Sujet → brainstorming → thèse → plan → recherche → premier jet → révision." }
    ]
  },

  /* ---------------- 3. LE STYLE ACADÉMIQUE ---------------- */
  {
    id: "style",
    title: "3 · Le style académique",
    cards: [
      { t: "Les règles du style académique (1/2)", b: "Pas de mots <b>familiers</b> (kid, lots of, pretty, cool).<br>Expressions <b>courtes</b> plutôt que longues (« now » plutôt que « at this moment in time »).<br>Un <b>verbe simple</b> plutôt qu'un phrasal verb.<br>Langage <b>neutre</b> (businesspeople, chairperson ; « they » pour un sujet général).<br>Pas de « <b>you</b> » ni « the reader »." },
      { t: "Les règles du style académique (2/2)", b: "Pas de <b>contractions</b> (is not, pas isn't).<br>« <b>such as</b> » et pas « like » pour donner des exemples.<br>Pas de <b>questions</b> pour organiser le texte.<br>Pas de « I think / I believe ».<br>Des <b>nominalisations</b> pour être concis.<br>Pas de <b>point d'exclamation</b>.<br>« few » plutôt que « not many », « little » plutôt que « not much », « no » plutôt que « not any »." },
      { t: "Phrasal verbs → verbes simples (1)", b: "look into → <b>investigate</b><br>bring up → <b>raise</b><br>step in → <b>intervene</b><br>get rid of → <b>eliminate</b><br>cut down → <b>reduce</b><br>find out → <b>establish</b><br>go up and down → <b>fluctuate</b><br>put forward → <b>propose</b>" },
      { t: "Phrasal verbs → verbes simples (2)", b: "put up with → <b>tolerate</b><br>bring about → <b>cause</b><br>think about → <b>consider</b><br>drop off → <b>decline</b><br>go on → <b>continue</b><br>put off → <b>postpone</b><br>pull down → <b>demolish</b><br>cut down on → <b>reduce</b>" },
      { t: "La nominalisation", b: "Transformer un verbe ou un adjectif en <b>nom</b> pour écrire de façon plus dense et plus formelle.", ex: "« Crime was increasing rapidly and the police were becoming concerned. »<br>→ « The rapid increase in crime was causing concern among the police. »" },
      { t: "Écrire de façon impersonnelle", b: "Peu de « I, my, we ». Pas de langage émotif : <b>objectif</b> plutôt que subjectif. Appuyer chaque idée sur des <b>sources</b> citées.", ex: "« In this essay I will discuss… » → « This essay discusses… »<br>« We will consider… » → « The environmental consequences are considered in section 2. »" },
      { t: "La prudence (hedging)", b: "Ne pas affirmer trop fort ni généraliser. Outils :<br>sujet <b>impersonnel</b> (It is believed that…, It can be argued that…) ;<br><b>passif</b> (Tests have been conducted) ;<br><b>modaux</b> (may, might, could, would) ;<br>adverbes (arguably, apparently) ;<br>quantités (some, many, a minority of).", ex: "« Drinking wine is bad for you. » → « Excessive wine consumption may be harmful to health. »" },
      { t: "Phrases courtes et longues", b: "Trop de phrases courtes = <b>monotone</b> ; une phrase trop longue = <b>difficile à lire</b>. Le bon texte <b>mélange</b> : souvent une phrase courte pour poser le sujet, puis des phrases plus longues reliées par des conjonctions (and, but, which, who…).", ex: "« Car scrappage schemes have been introduced in many countries. They offer a subsidy to buyers of new cars, who must scrap an old vehicle. »" }
    ],
    questions: [
      { q: "En style académique, « look into » devient :", o: ["Examine closely", "Investigate", "See", "Look at"], a: 1, e: "Look into → investigate." },
      { q: "« The meeting was put off until December. » Le verbe formel est :", o: ["Cancelled", "Postponed", "Delayed off", "Moved"], a: 1, e: "Put off → postpone." },
      { q: "Pour donner des exemples, on écrit :", o: ["like", "such as", "for instance like", "you know"], a: 1, e: "« such as », jamais « like » dans ce sens." },
      { q: "Quelle phrase est la plus académique ?", o: ["We got excellent results.", "Excellent results were obtained.", "We've got great results!", "The results were super."], a: 1, e: "Passif, pas de « we », pas de familier, pas de contraction, pas de « ! »." },
      { q: "« not many students » devient :", o: ["lots of students", "few students", "a little students", "no many students"], a: 1, e: "few plutôt que not many ; little plutôt que not much." },
      { q: "Rendre prudent : « Teleworking leads to isolation. »", o: ["Teleworking always leads to isolation.", "Teleworking may lead to isolation for some employees.", "I think teleworking leads to isolation.", "Teleworking leads to isolation!"], a: 1, e: "Modal (may) + quantité (some) : on évite la généralisation." },
      { q: "« The decline was brought about by cheap imports. » devient :", o: ["The decline was caused by cheap imports.", "The decline was made by cheap imports.", "The decline was considered by cheap imports.", "The decline was raised by cheap imports."], a: 0, e: "Bring about → cause." },
      { type: "pb", q: "Réécris en style académique : « You can clearly see the differences between these two learning processes. » puis « The subjects didn't have much difficulty with the task. »", steps: [
          "Phrase 1 : on enlève « you » et on passe à une tournure impersonnelle.",
          "→ « The differences between these two learning processes are clearly visible. »",
          "Phrase 2 : pas de contraction (didn't → did not) et « not much » → « little ».",
          "→ « The subjects had little difficulty with the task. »"
        ], ans: "« The differences between these two learning processes are clearly visible. » ; « The subjects had little difficulty with the task. »" },
      { type: "pb", q: "Comme à l'examen, enlève le langage personnel : « In this essay I will discuss the main differences between the English and Scottish legal systems. I have divided my report into five sections. »", steps: [
          "On repère les marques personnelles : I, my, I will.",
          "Phrase 1 : le texte devient le sujet → « This essay discusses the main differences between the English and Scottish legal systems. »",
          "Phrase 2 : passif → « The report is divided into five sections. »"
        ], ans: "« This essay discusses the main differences between the English and Scottish legal systems. The report is divided into five sections. »" }
    ]
  },

  /* ---------------- 4. CITER, RÉSUMER, PARAPHRASER ---------------- */
  {
    id: "citer",
    title: "4 · Citer, résumer, paraphraser",
    cards: [
      { t: "Pourquoi des références", b: "Trois raisons : (a) montrer qu'on a lu les auteurs qui comptent, ce qui donne du <b>poids</b> au texte ; (b) permettre au lecteur de <b>retrouver</b> la source ; (c) <b>éviter le plagiat</b>.<br>On présente une source en <b>résumé/paraphrase</b> ou en <b>citation</b>, toujours avec une référence vers la bibliographie." },
      { t: "Verbes de citation (reference verbs)", b: "Ils montrent la position de l'auteur cité, au présent ou au passé, suivis de « that ».<br><b>Il défend une idée</b> : argue, claim, consider, hypothesise, suggest, believe, state.<br><b>Il réagit à une idée</b> : accept, admit, agree, deny, doubt.<br><b>Autres</b> : assume, conclude, discover, explain, imply, indicate, maintain, reveal, show.", ex: "« Melville (1997) suggested that eating raw eggs could be harmful. »" },
      { t: "Verbes + for", b: "Construction : <b>verbe + quelqu'un/quelque chose + for + nom ou -ing</b>.<br>blame, censure, commend, condemn, criticise. Tous négatifs <b>sauf commend</b> (féliciter).", ex: "« Lee (1998) blamed the media for creating uncertainty. »" },
      { t: "Verbes + as", b: "Construction : <b>verbe + quelqu'un/quelque chose + as + nom ou -ing</b>.<br>assess, characterise, classify, define, describe, evaluate, identify, interpret, portray, present.", ex: "« Terry interprets rising oil prices as a result of the Asian recovery. »" },
      { t: "Résumer : les 5 étapes", b: "1. <b>Lire</b> le texte attentivement, vérifier le vocabulaire difficile.<br>2. <b>Repérer</b> les idées clés (souligner, surligner).<br>3. <b>Prendre des notes</b> des idées clés en paraphrasant.<br>4. <b>Écrire</b> le résumé à partir des notes, en réorganisant si besoin.<br>5. <b>Vérifier</b> que rien d'important n'est changé ni perdu.", ex: "Dans l'exercice du cours (étapes mélangées a à e), l'ordre est : c, d, b, a, e." },
      { t: "Paraphraser", b: "Réécrire avec une langue <b>vraiment différente</b> mais le <b>même sens</b>. Une bonne paraphrase a une autre structure, surtout d'autres mots, garde le sens, et garde les termes courants (industrial revolution, eighteenth century).<br>Trois techniques : <b>synonymes</b> (argues → claims), <b>classe de mot</b> (explanation → explain), <b>ordre des mots</b>.", ex: "« There has been much debate about the reasons for the industrial revolution happening in eighteenth-century Britain » → « Why the industrial revolution occurred in Britain in the eighteenth century has been the subject of considerable discussion. »" },
      { t: "Citation dans le texte : style MLA", b: "Méthode <b>auteur-page</b> : le nom de l'auteur (dans la phrase ou entre parenthèses) et la <b>page</b> toujours entre parenthèses, sans virgule ni « p. ».", ex: "« Romantic poetry is characterized by the “spontaneous overflow of powerful feelings” (Wordsworth 263). »<br>« Wordsworth stated that Romantic poetry was marked by a “spontaneous overflow of powerful feelings” (263). »" },
      { t: "La bibliographie MLA (Works Cited)", b: "Chaque citation du texte renvoie à une entrée complète : Nom, Prénom. Titre (en italique). Ville : Éditeur, année. Support.", ex: "Wordsworth, William. Lyrical Ballads. London: Oxford UP, 1967. Print." }
    ],
    questions: [
      { q: "Parmi ces verbes + for, lequel est positif ?", o: ["blame", "condemn", "commend", "criticise"], a: 2, e: "Commend = féliciter. Tous les autres sont négatifs." },
      { q: "« M: “There are four main types of children in care.” » Le meilleur verbe est :", o: ["M blamed four types…", "M classified children in care as four main types.", "M commended children…", "M denied four types…"], a: 1, e: "Classer en catégories : classify … as (ou identify four main types)." },
      { q: "« B: “I did not say that women make better doctors than men.” » B :", o: ["argued that…", "denied that women make better doctors than men", "admitted that…", "commended women…"], a: 1, e: "Rejeter une affirmation : deny." },
      { q: "La première étape d'un résumé :", o: ["Écrire le résumé", "Lire attentivement et vérifier le vocabulaire", "Vérifier le résumé", "Prendre des notes"], a: 1, e: "Ordre : lire (c), repérer (d), noter (b), écrire (a), vérifier (e)." },
      { q: "Une citation MLA correcte dans le texte :", o: ["(Wordsworth, p. 263)", "(Wordsworth 263)", "(263, Wordsworth)", "[Wordsworth, 1967]"], a: 1, e: "Auteur-page : (Nom page), sans virgule ni « p. »." },
      { q: "Changer « explanation » en « explain » est une technique de paraphrase par :", o: ["Synonyme", "Changement de classe de mot", "Changement d'ordre", "Citation"], a: 1, e: "Nom → verbe : on change la classe du mot." },
      { q: "« A: “I may have made a mistake in my calculations.” » A :", o: ["claimed a mistake", "admitted that they might have made a mistake", "condemned the calculations", "discovered that…"], a: 1, e: "Reconnaître une erreur : admit." },
      { type: "pb", q: "Comme à l'examen, réécris avec un verbe de citation : « L: “She was very careless about her research methods.” » puis « N: “That company has an excellent record for workplace safety.” »", steps: [
          "Phrase de L : c'est un reproche sur une manière de faire → verbe + for (criticise).",
          "→ « L criticised her for being careless about her research methods. »",
          "Phrase de N : c'est un éloge → le seul verbe positif de la liste, commend + for.",
          "→ « N commended the company for its excellent workplace safety record. »"
        ], ans: "« L criticised her for being careless about her research methods. » ; « N commended the company for its excellent workplace safety record. »" },
      { type: "pb", q: "Paraphrase en trois techniques : « The growth of the car industry parallels the development of modern capitalism. »", steps: [
          "Synonymes : growth → rise ; car → automobile ; parallels → matches ; development → progress ; modern → contemporary.",
          "On garde le même sens et les termes courants (capitalism).",
          "→ « The rise of the automobile industry matches the progress of contemporary capitalism. »",
          "On peut aussi changer l'ordre : « Contemporary capitalism has progressed in step with the automobile industry. »"
        ], ans: "« The rise of the automobile industry matches the progress of contemporary capitalism. »" }
    ]
  }
  ]
});
