import type { CardDetail } from '../types';

/** Ch. 3 · Le style académique. */
export const style: Record<string, CardDetail> = {
  "Les règles du style académique (1/2)": {
    fr: {
      lead: "Le style académique est précis, neutre et sans familiarité.",
      definition: "Le style académique évite les mots familiers comme « kid », « lots of », « pretty » ou « cool » ; il préfère les expressions courtes aux longues, par exemple « now » plutôt que « at this moment in time », et un verbe simple plutôt qu’un phrasal verb [1]. Il utilise un langage neutre, comme « businesspeople », « chairperson » ou « they » pour un sujet général, et il évite de s’adresser au lecteur avec « you » ou « the reader ».",
      use: "On applique ces règles surtout pendant la révision : on relit le premier jet en cherchant les mots familiers, les tournures longues et les phrasal verbs, et on les remplace un par un. On vérifie aussi que les termes désignant des personnes ne supposent pas un genre. Le texte devient plus court, plus clair et plus crédible.",
      fields: "Ces règles s’appliquent aux rapports universitaires, aux articles scientifiques en anglais, aux rapports techniques internationaux et aux réponses à des appels d’offres, où un ton familier nuit à la crédibilité.",
      example: "« Lots of kids think solar panels are pretty cool, and you can see them on many roofs at this moment in time » devient « Many young people view solar panels favourably, and they are now common on roofs ». La phrase passe de 21 à 15 mots et perd tout ton familier.",
    },
    en: {
      title: "Rules of academic style (1/2)",
      lead: "Academic style is precise, neutral and never casual.",
      definition: "Academic style avoids informal words such as “kid”, “lots of”, “pretty” or “cool”; it prefers short expressions to long ones, for example “now” rather than “at this moment in time”, and a single verb rather than a phrasal verb [1]. It uses neutral language, such as “businesspeople”, “chairperson” or “they” for a general subject, and it avoids addressing the reader as “you” or “the reader”.",
      use: "These rules are mostly applied during revision: re-read the first draft looking for informal words, wordy phrases and phrasal verbs, and replace them one by one. Also check that words for people do not assume a gender. The text becomes shorter, clearer and more credible.",
      fields: "These rules apply to university reports, scientific papers in English, international technical reports and tender responses, where a casual tone hurts credibility.",
      example: "“Lots of kids think solar panels are pretty cool, and you can see them on many roofs at this moment in time” becomes “Many young people view solar panels favourably, and they are now common on roofs”. The sentence drops from 21 to 15 words and loses its casual tone.",
    },
  },
  "Les règles du style académique (2/2)": {
    fr: {
      lead: "Pas de contractions, pas de questions rhétoriques, pas d’exclamation : un ton sobre et dense.",
      definition: "Le style académique n’utilise pas de contractions (« is not » et non « isn’t »), emploie « such as » et non « like » pour donner des exemples, n’organise pas le texte par des questions, évite « I think » et « I believe », utilise des nominalisations pour être concis, bannit le point d’exclamation et préfère « few » à « not many », « little » à « not much » et « no » à « not any » [1].",
      use: "Une recherche automatique dans le traitement de texte permet de repérer rapidement les apostrophes de contraction, les points d’exclamation, les points d’interrogation et les mots « like » ou « I think ». Pour chaque occurrence, on applique la règle correspondante. Les tournures négatives se remplacent par leur forme courte, ce qui rend les phrases plus directes.",
      fields: "Ces conventions sont attendues dans les revues scientifiques, les mémoires en anglais et les rapports remis à des organismes internationaux ; les relecteurs les remarquent immédiatement.",
      example: "« I think there aren’t many studies on wind power in Djibouti! » devient « Few studies have examined wind power in Djibouti. ». La contraction, le « I think », la négation longue et le point d’exclamation disparaissent, et l’affirmation devient vérifiable.",
    },
    en: {
      title: "Rules of academic style (2/2)",
      lead: "No contractions, no rhetorical questions, no exclamation marks: a sober, dense tone.",
      definition: "Academic style uses no contractions (“is not”, not “isn’t”), uses “such as” rather than “like” to give examples, does not organise the text with questions, avoids “I think” and “I believe”, uses nominalisations for concision, bans exclamation marks and prefers “few” to “not many”, “little” to “not much” and “no” to “not any” [1].",
      use: "A word-processor search quickly finds contraction apostrophes, exclamation marks, question marks and the words “like” or “I think”. For each hit, apply the matching rule. Negative phrases are replaced with their short form, which makes sentences more direct.",
      fields: "These conventions are expected in scientific journals, theses written in English and reports to international bodies; reviewers notice them at once.",
      example: "“I think there aren’t many studies on wind power in Djibouti!” becomes “Few studies have examined wind power in Djibouti.”. The contraction, the “I think”, the long negative and the exclamation mark disappear, and the claim becomes verifiable.",
    },
  },
  "Phrasal verbs → verbes simples (1)": {
    fr: {
      lead: "Un verbe simple d’origine latine remplace un phrasal verb pour un ton plus formel.",
      definition: "Les phrasal verbs, formés d’un verbe et d’une particule, sont courants à l’oral mais trop familiers pour l’écrit académique [1]. Le cours donne leurs équivalents formels : « look into » devient « investigate », « bring up » devient « raise », « step in » devient « intervene », « get rid of » devient « eliminate », « cut down » devient « reduce », « find out » devient « establish », « go up and down » devient « fluctuate » et « put forward » devient « propose ».",
      use: "Pendant la relecture, on repère chaque verbe suivi d’une particule comme up, down, out, into ou off, puis on cherche le verbe simple de même sens. Il faut vérifier le sens exact dans le contexte, car un même phrasal verb peut avoir plusieurs équivalents. Apprendre ces paires par cœur permet de les écrire directement dès le premier jet.",
      fields: "Ces substitutions sont utiles dans les rapports techniques, les articles et les courriels professionnels en anglais, ainsi que dans les épreuves d’anglais académique comme l’IELTS ou le TOEFL.",
      example: "« The team looked into why the voltage went up and down, found out the cause and put forward a fix » devient « The team investigated why the voltage fluctuated, established the cause and proposed a fix ». Quatre phrasal verbs sont remplacés par quatre verbes simples.",
    },
    en: {
      title: "Phrasal verbs → single verbs (1)",
      lead: "A single Latin-based verb replaces a phrasal verb for a more formal tone.",
      definition: "Phrasal verbs, made of a verb and a particle, are common in speech but too informal for academic writing [1]. The course gives their formal equivalents: “look into” becomes “investigate”, “bring up” becomes “raise”, “step in” becomes “intervene”, “get rid of” becomes “eliminate”, “cut down” becomes “reduce”, “find out” becomes “establish”, “go up and down” becomes “fluctuate” and “put forward” becomes “propose”.",
      use: "While proofreading, spot every verb followed by a particle such as up, down, out, into or off, then find the single verb with the same meaning. Check the exact meaning in context, since one phrasal verb can have several equivalents. Learning these pairs by heart lets you write them directly in the first draft.",
      fields: "These substitutions help in technical reports, papers and professional emails in English, and in academic English tests such as IELTS or TOEFL.",
      example: "“The team looked into why the voltage went up and down, found out the cause and put forward a fix” becomes “The team investigated why the voltage fluctuated, established the cause and proposed a fix”. Four phrasal verbs are replaced by four single verbs.",
    },
  },
  "Phrasal verbs → verbes simples (2)": {
    fr: {
      lead: "Une deuxième série de phrasal verbs à remplacer par des verbes formels.",
      definition: "Le cours complète la liste : « put up with » devient « tolerate », « bring about » devient « cause », « think about » devient « consider », « drop off » devient « decline », « go on » devient « continue », « put off » devient « postpone », « pull down » devient « demolish » et « cut down on » devient « reduce » [1]. Ces verbes simples sont plus précis et donnent au texte un registre soutenu.",
      use: "On utilise ces équivalents de la même façon que la première série, en vérifiant la construction du nouveau verbe : « consider » se construit sans préposition, alors que « think about » en demande une. Le verbe formel permet souvent aussi une nominalisation, comme « decline » qui donne « a decline in ».",
      fields: "Ces verbes reviennent constamment dans les rapports de projet, les comptes rendus de réunion et les articles scientifiques, par exemple pour décrire l’évolution d’une mesure ou une décision de planning.",
      example: "« Sales dropped off, so the company put off the new plant and thought about pulling down the old one » devient « Sales declined, so the company postponed the new plant and considered demolishing the old one ». Le sens est identique, le ton est professionnel.",
    },
    en: {
      title: "Phrasal verbs → single verbs (2)",
      lead: "A second set of phrasal verbs to replace with formal verbs.",
      definition: "The course completes the list: “put up with” becomes “tolerate”, “bring about” becomes “cause”, “think about” becomes “consider”, “drop off” becomes “decline”, “go on” becomes “continue”, “put off” becomes “postpone”, “pull down” becomes “demolish” and “cut down on” becomes “reduce” [1]. These single verbs are more precise and give the text a formal register.",
      use: "Use these equivalents like the first set, checking the new verb’s construction: “consider” takes no preposition, whereas “think about” needs one. The formal verb often also allows a nominalisation, as “decline” gives “a decline in”.",
      fields: "These verbs constantly appear in project reports, meeting minutes and scientific papers, for example to describe how a measurement changes or a scheduling decision.",
      example: "“Sales dropped off, so the company put off the new plant and thought about pulling down the old one” becomes “Sales declined, so the company postponed the new plant and considered demolishing the old one”. The meaning is identical, the tone professional.",
    },
  },
  "La nominalisation": {
    fr: {
      lead: "Nominaliser, c’est transformer un verbe ou un adjectif en nom pour écrire plus dense.",
      definition: "La nominalisation consiste à transformer un verbe ou un adjectif en nom pour écrire de façon plus dense et plus formelle [1]. Au lieu de raconter des actions avec plusieurs verbes, on désigne ces actions par des noms, ce qui permet de regrouper plusieurs idées dans une seule phrase et de mettre l’accent sur les phénomènes plutôt que sur les personnes.",
      use: "On repère dans une phrase les verbes et les adjectifs porteurs de sens, comme « increase », « rapid » ou « concerned », puis on les remplace par les noms correspondants : « increase », « rapidity » ou « concern ». La phrase se réorganise autour d’un seul verbe principal. Il ne faut pas en abuser, car trop de noms abstraits rendent le texte lourd.",
      fields: "La nominalisation est typique des articles scientifiques, des rapports techniques et des textes juridiques, qui doivent condenser beaucoup d’information ; elle est aussi utile pour écrire des titres de sections ou des résumés courts.",
      example: "« Crime was increasing rapidly and the police were becoming concerned » devient « The rapid increase in crime was causing concern among the police ». En technique, « The voltage dropped sharply and the motor stopped » devient « The sharp voltage drop caused the motor to stop ».",
    },
    en: {
      title: "Nominalisation",
      lead: "Nominalising means turning a verb or adjective into a noun for denser writing.",
      definition: "Nominalisation turns a verb or an adjective into a noun to write more densely and formally [1]. Instead of narrating actions with several verbs, the actions are named by nouns, which packs several ideas into one sentence and puts the focus on phenomena rather than people.",
      use: "Spot the meaning-bearing verbs and adjectives in a sentence, such as “increase”, “rapid” or “concerned”, then replace them with the matching nouns: “increase”, “rapidity” or “concern”. The sentence reorganises around a single main verb. Do not overdo it, since too many abstract nouns make the text heavy.",
      fields: "Nominalisation is typical of scientific papers, technical reports and legal texts, which must condense a lot of information; it also helps when writing section titles or short abstracts.",
      example: "“Crime was increasing rapidly and the police were becoming concerned” becomes “The rapid increase in crime was causing concern among the police”. In engineering, “The voltage dropped sharply and the motor stopped” becomes “The sharp voltage drop caused the motor to stop”.",
    },
  },
  "Écrire de façon impersonnelle": {
    fr: {
      lead: "L’écrit académique met en avant les faits et les sources, pas l’auteur.",
      definition: "Écrire de façon impersonnelle, c’est utiliser peu de « I », « my » ou « we », éviter le langage émotif pour rester objectif plutôt que subjectif, et appuyer chaque idée sur des sources citées [1]. Le texte présente des faits, des données et des arguments, et c’est le document lui-même qui devient le sujet des phrases.",
      use: "On remplace le sujet personnel par le document ou la section, comme « This essay », « This report » ou « Section 2 », ou on utilise le passif. On supprime les adjectifs émotifs tels que « terrible » ou « amazing » au profit de valeurs mesurées. Chaque jugement est ensuite justifié par une source ou une donnée.",
      fields: "Le style impersonnel est la norme des rapports de laboratoire, des articles scientifiques, des rapports d’expertise et des notes techniques en entreprise, où l’avis personnel de l’auteur compte moins que les preuves.",
      example: "« In this essay I will discuss… » devient « This essay discusses… », et « We will consider… » devient « The environmental consequences are considered in section 2 ». De même, « The results were amazing » devient « The efficiency rose from 15 % to 19 % ».",
    },
    en: {
      title: "Writing impersonally",
      lead: "Academic writing puts facts and sources forward, not the author.",
      definition: "Writing impersonally means using few “I”, “my” or “we”, avoiding emotional language so as to stay objective rather than subjective, and backing every idea with cited sources [1]. The text presents facts, data and arguments, and the document itself becomes the subject of the sentences.",
      use: "Replace the personal subject with the document or section, such as “This essay”, “This report” or “Section 2”, or use the passive. Remove emotional adjectives such as “terrible” or “amazing” in favour of measured values. Each judgement is then justified by a source or data.",
      fields: "The impersonal style is the norm in lab reports, scientific papers, expert reports and company technical notes, where the author’s personal opinion counts less than the evidence.",
      example: "“In this essay I will discuss…” becomes “This essay discusses…”, and “We will consider…” becomes “The environmental consequences are considered in section 2”. Likewise, “The results were amazing” becomes “The efficiency rose from 15 % to 19 %”.",
    },
  },
  "La prudence (hedging)": {
    fr: {
      lead: "Le hedging nuance une affirmation pour ne pas dire plus que ce que les preuves montrent.",
      definition: "La prudence, ou hedging, consiste à ne pas affirmer trop fort ni généraliser [1]. Le cours donne cinq outils : un sujet impersonnel (« It is believed that… », « It can be argued that… »), le passif (« Tests have been conducted »), les modaux (may, might, could, would), certains adverbes (arguably, apparently) et des quantités (some, many, a minority of).",
      use: "On ajuste la force de chaque affirmation au niveau de preuve disponible : un résultat mesuré plusieurs fois peut être affirmé, une hypothèse ou une généralisation doit être nuancée. Il faut cependant éviter l’excès inverse, car un texte où tout est « may » et « might » ne dit plus rien de clair.",
      fields: "Le hedging est indispensable dans les articles scientifiques, les rapports médicaux, les expertises et les rapports d’ingénieurs, où une affirmation trop forte peut engager la responsabilité de l’auteur.",
      example: "« Drinking wine is bad for you » devient « Excessive wine consumption may be harmful to health ». En technique, « This inverter will fail in hot climates » devient « This inverter may be less reliable in hot climates », tant qu’aucun essai ne l’a démontré.",
    },
    en: {
      title: "Hedging",
      lead: "Hedging qualifies a claim so it says no more than the evidence shows.",
      definition: "Hedging means not asserting too strongly or overgeneralising [1]. The course gives five tools: an impersonal subject (“It is believed that…”, “It can be argued that…”), the passive (“Tests have been conducted”), modals (may, might, could, would), some adverbs (arguably, apparently) and quantities (some, many, a minority of).",
      use: "Match the strength of each claim to the available evidence: a result measured several times can be asserted, while a hypothesis or a generalisation must be qualified. Avoid the opposite excess, though, since a text where everything is “may” and “might” no longer says anything clear.",
      fields: "Hedging is essential in scientific papers, medical reports, expert opinions and engineering reports, where an overstated claim can make the author liable.",
      example: "“Drinking wine is bad for you” becomes “Excessive wine consumption may be harmful to health”. In engineering, “This inverter will fail in hot climates” becomes “This inverter may be less reliable in hot climates”, as long as no test has shown it.",
    },
  },
  "Phrases courtes et longues": {
    fr: {
      lead: "Un bon texte alterne phrases courtes et phrases longues.",
      definition: "Trop de phrases courtes rendent un texte monotone, et une phrase trop longue le rend difficile à lire [1]. Le bon texte mélange les deux : souvent une phrase courte pose le sujet, puis des phrases plus longues, reliées par des conjonctions comme and, but, which ou who, développent l’idée.",
      use: "À la relecture, on lit le texte à voix haute ou on regarde la longueur des phrases : une suite de phrases de moins de dix mots se fusionne avec une conjonction ou un pronom relatif, et une phrase de plus de trente mots se coupe en deux. On place les informations importantes dans des phrases courtes pour qu’elles ressortent.",
      fields: "Cette règle vaut pour tous les écrits : rapports, articles, présentations et courriels professionnels. Elle est aussi mesurée par des indices de lisibilité utilisés en rédaction technique.",
      example: "« Car scrappage schemes have been introduced in many countries. They offer a subsidy to buyers of new cars, who must scrap an old vehicle. » La première phrase, de 9 mots, pose le sujet ; la seconde, de 15 mots, le développe grâce à « who ». Écrire « They offer a subsidy. It is for new cars. Buyers must scrap an old car. » serait monotone.",
    },
    en: {
      title: "Short and long sentences",
      lead: "A good text mixes short and long sentences.",
      definition: "Too many short sentences make a text monotonous, and an overly long sentence makes it hard to read [1]. A good text mixes the two: often a short sentence introduces the topic, then longer sentences linked by conjunctions such as and, but, which or who develop the idea.",
      use: "When proofreading, read aloud or look at sentence lengths: a run of sentences under ten words is merged with a conjunction or relative pronoun, and a sentence over thirty words is split in two. Put important information in short sentences so that it stands out.",
      fields: "This rule applies to all writing: reports, papers, presentations and professional emails. It is also measured by readability indices used in technical writing.",
      example: "“Car scrappage schemes have been introduced in many countries. They offer a subsidy to buyers of new cars, who must scrap an old vehicle.” The first sentence, 9 words, sets the topic; the second, 15 words, develops it with “who”. Writing “They offer a subsidy. It is for new cars. Buyers must scrap an old car.” would be monotonous.",
    },
  },
};
