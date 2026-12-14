import type { CardDetail } from '../types';

/** Ch. 1 · Plagiat, droit d'auteur et références. */
export const plagiat: Record<string, CardDetail> = {
  "Le plagiat (plagiarism)": {
    fr: {
      lead: "Plagier, c’est présenter comme sien le travail, les mots ou les idées de quelqu’un d’autre.",
      definition: "Le plagiat est un « vol littéraire » qui consiste à présenter le travail d’un autre comme le sien [1]. Il ne se limite pas au copier-coller : insérer une image ou des données sans source, résumer l’idée d’un auteur avec ses propres mots sans le citer, traduire un texte sans indiquer d’où il vient ou réutiliser un ancien travail sont aussi du plagiat. Ce qui compte n’est donc pas la forme du texte mais l’origine de l’idée.",
      use: "Avant de rendre un rapport, on relit chaque paragraphe en se demandant d’où vient chaque idée, chaque chiffre et chaque figure. Tout ce qui ne vient pas de soi reçoit une référence, et tout passage repris mot pour mot est mis entre guillemets. Les logiciels de détection comparent le texte à des millions de documents, mais ils ne repèrent pas tout : la vraie protection reste l’habitude de noter la source au moment même où l’on lit.",
      fields: "Les universités et les écoles d’ingénieurs sanctionnent le plagiat, de l’exclusion temporaire à l’exclusion définitive. Dans la recherche, un article plagié est retiré et peut coûter sa carrière à son auteur ; dans l’industrie, copier un rapport technique ou un code sans autorisation peut mener à un procès.",
      example: "Une étudiante lit dans un article que les panneaux solaires perdent environ 0,4 % de rendement par degré au-dessus de 25 °C, puis écrit cette phrase avec ses propres mots dans son rapport sans citer l’article. Même reformulée, l’idée et le chiffre viennent d’un autre auteur : c’est du plagiat, et une simple référence [n] à la fin de la phrase aurait suffi à l’éviter.",
    },
    en: {
      title: "Plagiarism",
      lead: "Plagiarism means presenting someone else’s work, words or ideas as your own.",
      definition: "Plagiarism is a form of “literary theft” that consists in presenting someone else’s work as one’s own [1]. It goes beyond copy and paste: inserting an image or data without a source, summarising an author’s idea in one’s own words without citing it, translating a text without saying where it comes from, or reusing an earlier piece of work are all plagiarism. What matters is not the wording but where the idea comes from.",
      use: "Before handing in a report, re-read each paragraph and ask where each idea, figure and number comes from. Anything that is not your own gets a reference, and any passage taken word for word goes in quotation marks. Detection software compares the text with millions of documents, but it does not catch everything: the real protection is the habit of noting the source at the very moment you read it.",
      fields: "Universities and engineering schools punish plagiarism, from temporary to permanent exclusion. In research, a plagiarised paper is retracted and can end its author’s career; in industry, copying a technical report or code without permission can lead to a lawsuit.",
      example: "A student reads in a paper that solar panels lose about 0.4 % of efficiency per degree above 25 °C, then writes that sentence in her own words in her report without citing the paper. Even reworded, the idea and the number belong to another author: it is plagiarism, and a simple reference [n] at the end of the sentence would have avoided it.",
    },
  },
  "Quelques chiffres du cours": {
    fr: {
      lead: "Le plagiat est très répandu, souvent sans que les étudiants s’en rendent compte.",
      definition: "Le cours rapporte trois chiffres d’enquête : quatre étudiants sur cinq, soit 80 %, disent faire du « copier-coller », neuf enseignants sur dix ont déjà rencontré du plagiat, et seulement un étudiant sur cinq pense que son propre travail n’en contient pas [1]. Ces chiffres montrent que le plagiat n’est pas un cas rare mais une pratique courante, souvent involontaire.",
      use: "Ces chiffres servent d’abord à se situer : si quatre étudiants sur cinq copient, il est probable que ses propres habitudes de travail en contiennent aussi. On les utilise ensuite pour justifier des règles simples, comme noter la source de chaque note de lecture ou séparer clairement ses idées de celles des autres dans un brouillon. Ils rappellent enfin que les enseignants connaissent bien le problème et le recherchent.",
      fields: "Ce type de statistiques vient d’enquêtes menées par les universités et les services de lutte contre le plagiat ; elles servent à concevoir les chartes anti-plagiat, les formations à la recherche documentaire et les outils de détection utilisés dans l’enseignement supérieur.",
      example: "Dans une promotion de 40 étudiants, ces proportions signifient qu’environ 0,8 × 40 = 32 étudiants font du copier-coller, alors que seulement 40 / 5 = 8 pensent que leur travail n’en contient pas. Au moins 24 étudiants risquent donc de rendre un rapport avec du plagiat sans en avoir conscience.",
    },
    en: {
      title: "A few figures from the course",
      lead: "Plagiarism is very common, often without students realising it.",
      definition: "The course reports three survey figures: four students in five, or 80 %, say they copy and paste, nine teachers in ten have already met plagiarism, and only one student in five thinks their own work contains none [1]. These figures show that plagiarism is not rare but a common, often unintentional, practice.",
      use: "These figures first help you place yourself: if four students in five copy, your own work habits probably include some too. They then justify simple rules, such as noting the source of every reading note or clearly separating your ideas from others’ in a draft. Finally, they are a reminder that teachers know the problem well and look for it.",
      fields: "Statistics like these come from surveys run by universities and anti-plagiarism services; they are used to design anti-plagiarism charters, library research training and the detection tools used in higher education.",
      example: "In a class of 40 students, these proportions mean about 0.8 × 40 = 32 students copy and paste, while only 40 / 5 = 8 think their work contains none. At least 24 students may therefore hand in a report with plagiarism without being aware of it.",
    },
  },
  "Le droit d'auteur (copyright)": {
    fr: {
      lead: "Le droit d’auteur protège la façon dont une idée est exprimée, pas l’idée elle-même.",
      definition: "Le droit d’auteur est le droit exclusif de copier une œuvre ou de permettre à quelqu’un d’autre de le faire : la publier, la reproduire, la traduire, la diffuser ou l’exposer [1]. Il protège l’expression d’une idée, c’est-à-dire les mots, les sons et les images, mais pas l’idée elle-même. Il permet à l’auteur de tirer un revenu de son œuvre et d’en contrôler l’usage.",
      use: "Quand on veut reprendre un contenu, on se demande d’abord si l’on reprend une idée ou son expression. Une idée peut être utilisée librement, à condition de la citer pour éviter le plagiat ; une expression, comme un schéma, une photo ou un long passage, demande en plus l’accord du titulaire des droits, sauf exceptions comme la courte citation à but d’enseignement. Citer une source ne remplace donc pas une autorisation.",
      fields: "Le droit d’auteur s’applique aux livres, aux articles scientifiques, aux logiciels, à la musique, aux photos et aux plans d’architecte. Les ingénieurs y sont confrontés quand ils réutilisent des schémas, du code ou des documentations techniques, et les entreprises protègent ainsi leurs manuels et leurs logiciels.",
      example: "Le principe de fonctionnement d’une éolienne est une idée : chacun peut l’expliquer avec ses mots. En revanche, le schéma détaillé d’une nacelle publié dans un manuel est une expression protégée : le copier dans un rapport public sans autorisation viole le droit d’auteur, même si la source est citée sous la figure.",
    },
    en: {
      title: "Copyright",
      lead: "Copyright protects how an idea is expressed, not the idea itself.",
      definition: "Copyright is the exclusive right to copy a work or to allow someone else to do so: publish, reproduce, translate, broadcast or display it [1]. It protects the expression of an idea, meaning the words, sounds and images, but not the idea itself. It lets the author earn an income from the work and control how it is used.",
      use: "When you want to reuse content, first ask whether you are reusing an idea or its expression. An idea can be used freely, provided it is cited to avoid plagiarism; an expression, such as a diagram, a photo or a long passage, also needs the rights holder’s permission, apart from exceptions like short quotations for teaching. Citing a source therefore does not replace permission.",
      fields: "Copyright applies to books, scientific papers, software, music, photos and architectural plans. Engineers face it when they reuse diagrams, code or technical documentation, and companies use it to protect their manuals and software.",
      example: "The working principle of a wind turbine is an idea: anyone can explain it in their own words. However, the detailed nacelle diagram published in a textbook is protected expression: copying it into a public report without permission infringes copyright, even if the source is cited below the figure.",
    },
  },
  "Le droit d'auteur à Djibouti": {
    fr: {
      lead: "À Djibouti, une œuvre reste protégée pendant toute la vie de l’auteur et 25 ans après sa mort.",
      definition: "À Djibouti, le droit d’auteur est fixé par la loi n°114/AN/96/3e L, dont l’article 59 protège les droits pendant la vie de l’auteur et pendant 25 ans après sa mort [1]. Pendant cette période, sans permission, on ne peut ni photocopier l’œuvre, ni en extraire de longs passages, ni la vendre, la publier ou la jouer, quel que soit le support.",
      use: "Pour savoir si une œuvre est encore protégée, on cherche l’année de décès de l’auteur et on lui ajoute 25 ans ; tant que cette date n’est pas passée, l’œuvre est protégée, et après, elle tombe dans le domaine public. Il faut aussi tenir compte du pays : la durée varie d’un pays à l’autre, et elle est souvent de 70 ans après la mort en Europe.",
      fields: "Ces règles concernent les bibliothèques, les imprimeries et les centres de photocopie, les éditeurs, les artistes djiboutiens et les enseignants qui distribuent des documents. Elles s’appliquent aussi aux supports numériques, comme les PDF partagés en ligne.",
      example: "Un auteur djiboutien est mort en 2005. Son livre reste protégé jusqu’en 2005 + 25 = 2030 : jusque-là, photocopier un chapitre entier pour toute une classe demande l’accord de ses héritiers. À partir de 2031, l’œuvre peut être reproduite librement à Djibouti, en citant toujours l’auteur.",
    },
    en: {
      title: "Copyright in Djibouti",
      lead: "In Djibouti, a work stays protected for the author’s whole life and 25 years after their death.",
      definition: "In Djibouti, copyright is set by Law no. 114/AN/96/3e L, whose Article 59 protects rights during the author’s life and for 25 years after their death [1]. During that period, without permission, the work may not be photocopied, have long passages extracted, be sold, published or performed, whatever the medium.",
      use: "To know whether a work is still protected, find the author’s year of death and add 25 years; until that date has passed, the work is protected, and afterwards it enters the public domain. The country also matters: the term varies from one country to another and is often 70 years after death in Europe.",
      fields: "These rules concern libraries, printers and photocopy shops, publishers, Djiboutian artists and teachers who hand out documents. They also apply to digital media, such as PDFs shared online.",
      example: "A Djiboutian author died in 2005. Their book remains protected until 2005 + 25 = 2030: until then, photocopying a whole chapter for a class requires the heirs’ consent. From 2031, the work can be reproduced freely in Djibouti, while still citing the author.",
    },
  },
  "Quand citer sa source": {
    fr: {
      lead: "On cite dès qu’on utilise quelque chose qui ne vient pas de soi, même reformulé.",
      definition: "Une source doit être citée dès qu’on utilise l’idée, l’opinion ou la théorie d’un autre, des données, des graphiques ou des illustrations, les mots exacts de quelqu’un, ou une idée reformulée avec ses propres mots [1]. La reformulation ne dispense donc pas de citer : elle change la forme, mais l’idée reste celle de l’auteur.",
      use: "En rédigeant, on passe chaque phrase au crible de quatre questions : est-ce l’idée d’un autre, est-ce une donnée ou une figure trouvée ailleurs, est-ce une citation mot pour mot, est-ce une reformulation ? Une seule réponse positive suffit pour ajouter une référence. Les mots exacts vont en plus entre guillemets, avec la page si le style l’exige.",
      fields: "Cette règle s’applique aux rapports de stage, aux mémoires de fin d’études, aux articles scientifiques et aux rapports techniques en entreprise, où chaque valeur issue d’une norme ou d’une fiche technique doit être sourcée.",
      example: "Dans un rapport sur un moteur, une phrase donne le rendement de 92 % trouvé dans la fiche technique du fabricant : elle doit citer cette fiche. La phrase suivante, qui calcule les pertes de 8 % à partir de ce chiffre, est le travail de l’étudiant et n’a pas besoin de nouvelle référence.",
    },
    en: {
      title: "When to cite a source",
      lead: "You cite whenever you use something that is not your own, even when reworded.",
      definition: "A source must be cited whenever you use someone else’s idea, opinion or theory, data, charts or illustrations, someone’s exact words, or an idea rephrased in your own words [1]. Rephrasing therefore does not exempt you from citing: it changes the form, but the idea remains the author’s.",
      use: "While writing, run each sentence through four questions: is it someone else’s idea, is it data or a figure found elsewhere, is it a word-for-word quotation, is it a rephrasing? A single yes is enough to add a reference. Exact words also go in quotation marks, with the page if the style requires it.",
      fields: "This rule applies to internship reports, final-year theses, scientific papers and company technical reports, where every value taken from a standard or a datasheet must be sourced.",
      example: "In a report on a motor, one sentence gives the 92 % efficiency found in the manufacturer’s datasheet: it must cite that datasheet. The next sentence, which computes the 8 % losses from that figure, is the student’s own work and needs no new reference.",
    },
  },
  "Pourquoi citer ses sources": {
    fr: {
      lead: "Citer donne de la crédibilité au texte et protège son auteur.",
      definition: "Citer ses sources sert à donner du crédit à ce qu’on écrit, à montrer que la recherche a été faite, à permettre au lecteur de vérifier et d’aller plus loin, à rendre à l’auteur ce qui lui revient, à se protéger du plagiat et à respecter le travail des autres [1]. Une référence n’est donc pas une formalité : c’est une preuve et un service rendu au lecteur.",
      use: "On cite de façon que le lecteur puisse retrouver exactement la source : l’auteur, le titre, l’année et, si besoin, la page. Plus une affirmation est forte ou surprenante, plus elle a besoin d’une source solide. Un texte bien référencé se lit aussi plus vite, car le lecteur sait à quoi se fier et où chercher les détails.",
      fields: "La citation des sources est la base de la publication scientifique, de l’évaluation par les pairs, du journalisme sérieux et des rapports d’expertise, où un ingénieur doit pouvoir justifier chaque valeur utilisée devant un client ou un tribunal.",
      example: "Deux rapports affirment que le vent moyen à un site vaut 7 m/s. Le premier ne donne aucune source ; le second cite deux années de mesures d’une station météo nommée. Le lecteur peut vérifier et faire confiance au second, alors que le premier pourrait reposer sur une simple estimation.",
    },
    en: {
      title: "Why cite your sources",
      lead: "Citing gives a text credibility and protects its author.",
      definition: "Citing sources gives credit to what you write, shows the research was done, lets the reader check and go further, gives authors their due, protects you from plagiarism and respects others’ work [1]. A reference is therefore not a formality: it is evidence and a service to the reader.",
      use: "Cite so the reader can find the exact source: author, title, year and, if needed, the page. The stronger or more surprising a claim, the more it needs a solid source. A well-referenced text is also quicker to read, because the reader knows what to trust and where to find details.",
      fields: "Citing sources is the basis of scientific publishing, peer review, serious journalism and expert reports, where an engineer must be able to justify every value used to a client or a court.",
      example: "Two reports state that the mean wind speed at a site is 7 m/s. The first gives no source; the second cites two years of measurements from a named weather station. The reader can check and trust the second, while the first may rest on a mere guess.",
    },
  },
  "Faut-il une référence ?": {
    fr: {
      lead: "On cite ce qui vient d’ailleurs, pas ses propres données ni la culture générale.",
      definition: "Une référence est nécessaire pour un graphique trouvé sur internet, une citation d’un livre ou une théorie tirée d’un article [1]. Elle ne l’est pas pour ses propres données de recherche, pour un fait de culture générale ou pour une idée personnelle construite à partir de plusieurs lectures, même s’il faut citer ces lectures dès qu’on reprend l’une d’elles.",
      use: "Pour décider, on se demande si le lecteur moyen connaît déjà ce fait sans chercher et s’il le trouverait dans de nombreuses sources sans auteur précis. Si oui, c’est de la culture générale ; si non, on cite. En cas de doute, on cite, car une référence en trop ne coûte rien alors qu’une référence manquante peut être prise pour du plagiat.",
      fields: "Cette distinction sert dans tous les écrits académiques et techniques, et elle varie selon le public : ce qui est culture générale pour des ingénieurs électriciens, comme la loi d’Ohm, peut demander une référence dans un texte destiné au grand public.",
      example: "« L’eau bout à 100 °C au niveau de la mer » est de la culture générale et ne demande pas de référence. « Le rendement record d’une cellule solaire en laboratoire dépasse 47 % » est un chiffre précis venant d’un laboratoire donné : il faut citer la source.",
    },
    en: {
      title: "Is a reference needed?",
      lead: "Cite what comes from elsewhere, not your own data or general knowledge.",
      definition: "A reference is needed for a chart found online, a quotation from a book or a theory taken from a paper [1]. It is not needed for your own research data, a piece of general knowledge or a personal idea built from several readings, although those readings must be cited as soon as you reuse one of them.",
      use: "To decide, ask whether the average reader already knows the fact without looking it up and would find it in many sources with no specific author. If so, it is general knowledge; if not, cite it. When in doubt, cite, because an extra reference costs nothing while a missing one can be taken for plagiarism.",
      fields: "This distinction applies to all academic and technical writing, and it depends on the audience: what is general knowledge for electrical engineers, such as Ohm’s law, may need a reference in a text for the general public.",
      example: "“Water boils at 100 °C at sea level” is general knowledge and needs no reference. “The record efficiency of a laboratory solar cell exceeds 47 %” is a precise figure from a given laboratory: the source must be cited.",
    },
  },
};
