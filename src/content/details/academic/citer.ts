import type { CardDetail } from '../types';

/** Ch. 4 · Citer, résumer et paraphraser. */
export const citer: Record<string, CardDetail> = {
  "Pourquoi des références": {
    fr: {
      lead: "Les références donnent du poids au texte, guident le lecteur et évitent le plagiat.",
      definition: "Le cours donne trois raisons d’utiliser des références : montrer qu’on a lu les auteurs qui comptent, ce qui donne du poids au texte ; permettre au lecteur de retrouver la source ; et éviter le plagiat [1]. Une source se présente soit en résumé ou paraphrase, soit en citation mot pour mot, et toujours avec une référence qui renvoie à la bibliographie.",
      use: "Pour chaque source utilisée, on choisit la forme la plus utile : une citation quand les mots exacts comptent, une paraphrase ou un résumé dans les autres cas. On place l’appel de référence juste après l’idée empruntée, puis on vérifie à la fin que chaque appel correspond à une entrée de la bibliographie, et inversement.",
      fields: "Les références structurent tous les écrits académiques et techniques ; en ingénierie, elles renvoient aussi aux normes (IEC, IEEE, ISO), aux fiches techniques et aux rapports d’essai sur lesquels repose un calcul.",
      example: "Dans un rapport sur l’éolien, la phrase « Selon Betz, une éolienne ne peut capter plus de 59,3 % de la puissance du vent [3] » paraphrase une idée, l’attribue à son auteur et renvoie le lecteur à l’entrée [3] de la bibliographie, où il trouvera la référence complète.",
    },
    en: {
      title: "Why references",
      lead: "References give a text weight, guide the reader and prevent plagiarism.",
      definition: "The course gives three reasons for using references: to show you have read the authors who matter, which gives the text weight; to let the reader find the source; and to avoid plagiarism [1]. A source is presented either as a summary or paraphrase or as a word-for-word quotation, always with a reference pointing to the bibliography.",
      use: "For each source used, choose the most useful form: a quotation when the exact words matter, a paraphrase or summary otherwise. Place the reference marker right after the borrowed idea, then check at the end that each marker matches a bibliography entry, and vice versa.",
      fields: "References structure all academic and technical writing; in engineering, they also point to standards (IEC, IEEE, ISO), datasheets and test reports on which a calculation rests.",
      example: "In a wind-power report, the sentence “According to Betz, a turbine cannot capture more than 59.3 % of the wind’s power [3]” paraphrases an idea, attributes it to its author and sends the reader to entry [3] of the bibliography, where the full reference is given.",
    },
  },
  "Verbes de citation (reference verbs)": {
    fr: {
      lead: "Le verbe de citation montre la position de l’auteur cité.",
      definition: "Les verbes de citation (reference verbs) introduisent l’idée d’un auteur et montrent sa position, au présent ou au passé, suivis de « that » [1]. Pour un auteur qui défend une idée, on utilise argue, claim, consider, hypothesise, suggest, believe ou state ; pour un auteur qui réagit à une idée, accept, admit, agree, deny ou doubt ; et d’autres verbes comme assume, conclude, discover, explain, imply, indicate, maintain, reveal ou show.",
      use: "On choisit le verbe selon la force de l’affirmation de l’auteur : « suggest » et « hypothesise » pour une idée prudente, « show » et « reveal » pour un résultat démontré, « claim » pour une affirmation qu’on ne reprend pas forcément à son compte. Varier ces verbes évite de répéter « says » et montre qu’on a compris la nuance de chaque source.",
      fields: "Ces verbes sont indispensables dans la revue de littérature d’un mémoire ou d’un article, et plus généralement dans tout texte qui compare les positions de plusieurs auteurs ou rapports.",
      example: "« Melville (1997) suggested that eating raw eggs could be harmful » présente une idée prudente. En énergie, « Smith (2020) showed that panel efficiency drops at high temperature, but Ali (2022) doubts that this loss exceeds 10 % in Djibouti » oppose un résultat établi et une réserve.",
    },
    en: {
      title: "Reference verbs",
      lead: "The reference verb shows the cited author’s position.",
      definition: "Reference verbs introduce an author’s idea and show their position, in the present or past tense, followed by “that” [1]. For an author defending an idea, use argue, claim, consider, hypothesise, suggest, believe or state; for an author reacting to an idea, accept, admit, agree, deny or doubt; and other verbs such as assume, conclude, discover, explain, imply, indicate, maintain, reveal or show.",
      use: "Choose the verb according to the strength of the author’s claim: “suggest” and “hypothesise” for a cautious idea, “show” and “reveal” for a demonstrated result, “claim” for an assertion you do not necessarily endorse. Varying these verbs avoids repeating “says” and shows you grasped each source’s nuance.",
      fields: "These verbs are essential in the literature review of a thesis or paper, and more generally in any text comparing the positions of several authors or reports.",
      example: "“Melville (1997) suggested that eating raw eggs could be harmful” presents a cautious idea. In energy, “Smith (2020) showed that panel efficiency drops at high temperature, but Ali (2022) doubts that this loss exceeds 10 % in Djibouti” contrasts an established result with a reservation.",
    },
  },
  "Verbes + for": {
    fr: {
      lead: "Certains verbes de jugement se construisent avec « for ».",
      definition: "Une série de verbes de citation se construit selon le modèle verbe + quelqu’un ou quelque chose + for + nom ou forme en -ing [1]. Il s’agit de blame, censure, commend, condemn et criticise. Tous expriment un jugement négatif, sauf « commend », qui signifie féliciter.",
      use: "On utilise ces verbes pour rapporter le jugement qu’un auteur porte sur une personne, une institution ou une méthode, en indiquant après « for » la raison du jugement. Il faut faire attention à « commend », seul verbe positif de la liste, et à la forme en -ing après « for » quand la raison est une action.",
      fields: "Ces constructions servent dans les revues de littérature, les analyses de politiques publiques, les rapports d’enquête et les articles critiques, par exemple pour rapporter qu’un rapport critique une entreprise pour sa gestion d’un incident.",
      example: "« Lee (1998) blamed the media for creating uncertainty. » En énergie : « The auditors criticised the utility for delaying maintenance, but commended it for reducing losses by 5 % ».",
    },
    en: {
      title: "Verbs + for",
      lead: "Some judging verbs are built with “for”.",
      definition: "A set of reference verbs follows the pattern verb + someone or something + for + noun or -ing form [1]. They are blame, censure, commend, condemn and criticise. All express a negative judgement except “commend”, which means to praise.",
      use: "Use these verbs to report an author’s judgement of a person, institution or method, giving the reason after “for”. Watch out for “commend”, the only positive verb in the list, and for the -ing form after “for” when the reason is an action.",
      fields: "These constructions appear in literature reviews, policy analyses, inquiry reports and critical articles, for example to report that a report criticises a company for how it handled an incident.",
      example: "“Lee (1998) blamed the media for creating uncertainty.” In energy: “The auditors criticised the utility for delaying maintenance, but commended it for reducing losses by 5 %”.",
    },
  },
  "Verbes + as": {
    fr: {
      lead: "Certains verbes de citation classent ou décrivent avec « as ».",
      definition: "Une autre série de verbes se construit selon le modèle verbe + quelqu’un ou quelque chose + as + nom ou forme en -ing [1]. Il s’agit de assess, characterise, classify, define, describe, evaluate, identify, interpret, portray et present. Ils servent à rapporter la façon dont un auteur voit, classe ou définit quelque chose.",
      use: "On utilise ces verbes quand un auteur range un objet dans une catégorie ou en donne une interprétation : après « as », on place la catégorie ou l’interprétation. Ils sont pratiques pour présenter des définitions issues de la littérature ou des points de vue différents sur un même phénomène.",
      fields: "Ces constructions apparaissent dans les chapitres de définitions et d’état de l’art des mémoires, dans les normes qui classent des équipements et dans les rapports d’analyse qui interprètent des résultats.",
      example: "« Terry interprets rising oil prices as a result of the Asian recovery. » En technique : « The IEC classifies this cable as suitable for outdoor use, and the report identifies overheating as the main cause of failure ».",
    },
    en: {
      title: "Verbs + as",
      lead: "Some reference verbs classify or describe with “as”.",
      definition: "Another set of verbs follows the pattern verb + someone or something + as + noun or -ing form [1]. They are assess, characterise, classify, define, describe, evaluate, identify, interpret, portray and present. They report how an author sees, classifies or defines something.",
      use: "Use these verbs when an author puts something in a category or gives an interpretation of it: the category or interpretation goes after “as”. They are handy for presenting definitions from the literature or different views of the same phenomenon.",
      fields: "These constructions appear in the definitions and literature-review chapters of theses, in standards that classify equipment and in analysis reports that interpret results.",
      example: "“Terry interprets rising oil prices as a result of the Asian recovery.” In engineering: “The IEC classifies this cable as suitable for outdoor use, and the report identifies overheating as the main cause of failure”.",
    },
  },
  "Résumer : les 5 étapes": {
    fr: {
      lead: "Un bon résumé se fait en cinq étapes, de la lecture à la vérification.",
      definition: "Le cours décrit le résumé en cinq étapes : lire attentivement le texte en vérifiant le vocabulaire difficile ; repérer les idées clés en les soulignant ou en les surlignant ; prendre des notes de ces idées en les paraphrasant ; écrire le résumé à partir des notes, en réorganisant si besoin ; puis vérifier que rien d’important n’a été changé ni perdu [1].",
      use: "L’étape décisive est d’écrire à partir des notes et non du texte original : cela oblige à reformuler et évite de recopier des phrases entières. On vise en général un résumé de 20 à 30 % de la longueur d’origine, et on compare à la fin chaque idée du résumé à l’original pour vérifier qu’aucun sens n’a été déformé. Le résumé reste suivi d’une référence.",
      fields: "Résumer sert à rédiger la revue de littérature d’un mémoire, l’abstract d’un article, la synthèse d’un rapport pour un décideur et les notes de cours ou de réunion.",
      example: "Dans l’exercice du cours, les étapes sont données dans le désordre (a à e) et l’ordre correct est c, d, b, a, e. Appliquée à un article de 2 000 mots sur l’éolien, la méthode produit un résumé d’environ 500 mots qui garde la thèse, les trois résultats principaux et la conclusion.",
    },
    en: {
      title: "Summarising: the 5 steps",
      lead: "A good summary takes five steps, from reading to checking.",
      definition: "The course describes summarising in five steps: read the text carefully, checking difficult vocabulary; identify the key ideas by underlining or highlighting them; take notes of those ideas by paraphrasing them; write the summary from the notes, reorganising if needed; then check that nothing important has been changed or lost [1].",
      use: "The decisive step is writing from the notes rather than the original: it forces rewording and avoids copying whole sentences. A summary usually aims at 20 to 30 % of the original length, and at the end each idea in the summary is compared with the original to make sure no meaning was distorted. The summary is still followed by a reference.",
      fields: "Summarising is used to write a thesis literature review, a paper abstract, a report’s executive summary for a decision maker, and lecture or meeting notes.",
      example: "In the course exercise, the steps are given out of order (a to e) and the correct order is c, d, b, a, e. Applied to a 2,000-word paper on wind power, the method gives a summary of about 500 words that keeps the thesis, the three main results and the conclusion.",
    },
  },
  "Paraphraser": {
    fr: {
      lead: "Paraphraser, c’est dire la même chose avec une langue vraiment différente.",
      definition: "Paraphraser consiste à réécrire un passage avec une langue vraiment différente mais le même sens [1]. Une bonne paraphrase a une autre structure et surtout d’autres mots, garde le sens et conserve les termes courants qu’on ne peut pas remplacer, comme « industrial revolution » ou « eighteenth century ». Le cours donne trois techniques : les synonymes (argues devient claims), le changement de classe de mot (explanation devient explain) et le changement d’ordre des mots.",
      use: "On lit le passage, on le cache, puis on l’écrit de mémoire avec ses propres mots en combinant les trois techniques. On compare ensuite avec l’original : si plusieurs mots consécutifs sont identiques, il faut reformuler davantage ou passer à une citation entre guillemets. Une paraphrase reste toujours suivie d’une référence.",
      fields: "La paraphrase est la forme la plus courante d’utilisation des sources dans les rapports, les mémoires et les articles, car elle permet d’intégrer l’idée d’un auteur au style et au raisonnement du texte.",
      example: "« There has been much debate about the reasons for the industrial revolution happening in eighteenth-century Britain » devient « Why the industrial revolution occurred in Britain in the eighteenth century has been the subject of considerable discussion ». L’ordre change, « debate » devient « discussion », « happening » devient « occurred », et les termes courants restent.",
    },
    en: {
      title: "Paraphrasing",
      lead: "Paraphrasing means saying the same thing in genuinely different language.",
      definition: "Paraphrasing means rewriting a passage in genuinely different language but with the same meaning [1]. A good paraphrase has a different structure and above all different words, keeps the meaning and retains common terms that cannot be replaced, such as “industrial revolution” or “eighteenth century”. The course gives three techniques: synonyms (argues becomes claims), changing the word class (explanation becomes explain) and changing the word order.",
      use: "Read the passage, hide it, then write it from memory in your own words, combining the three techniques. Then compare with the original: if several consecutive words are identical, rephrase further or switch to a quotation in quotation marks. A paraphrase is always followed by a reference.",
      fields: "Paraphrase is the most common way of using sources in reports, theses and papers, because it fits an author’s idea into the style and reasoning of the text.",
      example: "“There has been much debate about the reasons for the industrial revolution happening in eighteenth-century Britain” becomes “Why the industrial revolution occurred in Britain in the eighteenth century has been the subject of considerable discussion”. The order changes, “debate” becomes “discussion”, “happening” becomes “occurred”, and the common terms stay.",
    },
  },
  "Citation dans le texte : style MLA": {
    fr: {
      lead: "En MLA, on cite l’auteur et la page entre parenthèses.",
      definition: "Le style MLA (Modern Language Association) utilise la méthode auteur-page : le nom de l’auteur apparaît dans la phrase ou entre parenthèses, et la page figure toujours entre parenthèses, sans virgule ni « p. » [1]. Cette citation courte renvoie à l’entrée complète de la bibliographie, appelée Works Cited.",
      use: "Si le nom de l’auteur est déjà dans la phrase, on ne met que la page entre parenthèses à la fin de la citation ; sinon, on met le nom et la page ensemble, comme (Wordsworth 263). Le point final se place après la parenthèse. Il faut garder le même style dans tout le document : on ne mélange pas MLA avec IEEE ou APA.",
      fields: "Le MLA est surtout utilisé en lettres, en langues et en sciences humaines ; les ingénieurs utilisent plutôt le style IEEE, avec des numéros entre crochets, mais le principe de relier chaque citation à une entrée complète est le même.",
      example: "« Romantic poetry is characterized by the “spontaneous overflow of powerful feelings” (Wordsworth 263). » ou, avec le nom dans la phrase, « Wordsworth stated that Romantic poetry was marked by a “spontaneous overflow of powerful feelings” (263). ». En IEEE, la même idée s’écrirait avec un appel [1].",
    },
    en: {
      title: "In-text citation: MLA style",
      lead: "In MLA, you cite the author and the page in parentheses.",
      definition: "The MLA (Modern Language Association) style uses the author–page method: the author’s name appears in the sentence or in parentheses, and the page always appears in parentheses, with no comma and no “p.” [1]. This short citation points to the full entry in the bibliography, called Works Cited.",
      use: "If the author’s name is already in the sentence, put only the page in parentheses at the end of the quotation; otherwise put the name and the page together, as in (Wordsworth 263). The full stop goes after the parenthesis. Keep the same style throughout the document: do not mix MLA with IEEE or APA.",
      fields: "MLA is mostly used in literature, languages and the humanities; engineers rather use the IEEE style, with numbers in square brackets, but the principle of linking each citation to a full entry is the same.",
      example: "“Romantic poetry is characterized by the ‘spontaneous overflow of powerful feelings’ (Wordsworth 263).” or, with the name in the sentence, “Wordsworth stated that Romantic poetry was marked by a ‘spontaneous overflow of powerful feelings’ (263).”. In IEEE, the same idea would carry a marker [1].",
    },
  },
  "La bibliographie MLA (Works Cited)": {
    fr: {
      lead: "La liste Works Cited donne la référence complète de chaque source citée.",
      definition: "En style MLA, chaque citation du texte renvoie à une entrée complète de la liste Works Cited, qui suit le modèle : Nom, Prénom. Titre (en italique). Ville : Éditeur, année. Support [1]. La liste est classée par ordre alphabétique des noms d’auteurs et ne contient que les sources réellement citées.",
      use: "On construit chaque entrée en relevant les informations sur la page de titre et au dos de celle-ci, puis on respecte exactement la ponctuation du modèle. On classe ensuite les entrées par nom d’auteur et on vérifie que chaque citation du texte, comme (Wordsworth 263), a bien son entrée, et que chaque entrée est citée au moins une fois.",
      fields: "La bibliographie est obligatoire dans tous les travaux universitaires et articles scientifiques ; en ingénierie, le style IEEE numérote les entrées dans l’ordre d’apparition au lieu de les classer par auteur, mais le contenu est le même.",
      example: "Wordsworth, William. Lyrical Ballads. London: Oxford UP, 1967. Print. Ici, « Wordsworth, William » est l’auteur, « Lyrical Ballads » le titre, « London » la ville, « Oxford UP » l’éditeur, « 1967 » l’année et « Print » le support. En IEEE, on écrirait : [1] W. Wordsworth, Lyrical Ballads. London, U.K.: Oxford Univ. Press, 1967.",
    },
    en: {
      title: "The MLA bibliography (Works Cited)",
      lead: "The Works Cited list gives the full reference of every cited source.",
      definition: "In MLA style, every in-text citation points to a full entry in the Works Cited list, which follows the pattern: Last name, First name. Title (in italics). City: Publisher, year. Medium [1]. The list is sorted alphabetically by authors’ last names and contains only sources actually cited.",
      use: "Build each entry from the information on the title page and its reverse, then follow the pattern’s punctuation exactly. Sort the entries by author name and check that every in-text citation, such as (Wordsworth 263), has its entry, and that every entry is cited at least once.",
      fields: "A bibliography is required in all university work and scientific papers; in engineering, the IEEE style numbers entries in order of appearance instead of sorting them by author, but the content is the same.",
      example: "Wordsworth, William. Lyrical Ballads. London: Oxford UP, 1967. Print. Here “Wordsworth, William” is the author, “Lyrical Ballads” the title, “London” the city, “Oxford UP” the publisher, “1967” the year and “Print” the medium. In IEEE it would read: [1] W. Wordsworth, Lyrical Ballads. London, U.K.: Oxford Univ. Press, 1967.",
    },
  },
};
