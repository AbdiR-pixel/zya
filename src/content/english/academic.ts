/* Version anglaise du cours « Anglais académique », même ordre que courses/academic.ts. */
import type { CourseEnglish } from './types';

export const academicEn: CourseEnglish = {
  plagiat: {
    cards: [
      { t: "Plagiarism", b: "“Literary theft”: presenting someone else's work as your own.<br>Examples: copying a passage without quotation marks or a source; inserting an image or data without a source; <b>summarising</b> an author's idea in your own words <b>without citing them</b>; translating a text without citing it; reusing an old piece of work." },
      { t: "A few figures from the course", b: "4 students out of 5 (80%) say they “copy and paste”.<br>9 teachers out of 10 have already seen it.<br>Only 1 student out of 5 thinks their work contains none." },
      { t: "Copyright", b: "The exclusive right to copy a work or to allow someone else to do so (publish, reproduce, translate, broadcast, display…).<br>It protects the <b>expression</b> of an idea (the words, sounds, images), <b>not the idea itself</b>.<br>It lets the author earn an income from the work and control how it is used." },
      { t: "Copyright in Djibouti", b: "Law no. 114/AN/96/3e L, article 59: rights are protected for the <b>author's lifetime and 25 years after their death</b>." },
      { t: "When to cite your source", b: "Whenever you use: someone else's <b>idea</b>, opinion or theory; <b>data</b>, graphs, illustrations; someone's <b>exact words</b>; an idea <b>reworded</b> in your own words." },
      { t: "Why cite your sources", b: "Give <b>credibility</b> to what you write; show that the research was done; let the reader <b>check</b> and go further; give the author their due; <b>protect</b> yourself from plagiarism; respect other people's work." },
      { t: "Is a reference needed?", b: "<b>Yes</b>: a graph found online, a quotation from a book, a theory from an article.<br><b>No</b>: your own research data, a <b>general knowledge</b> fact, your own idea drawn from several readings (but cite the readings if you reuse them)." },
    ],
    questions: [
      { q: "Summarising an author's idea in your own words, without citing them, is:", o: ["Allowed", "Plagiarism", "A correct paraphrase", "An MLA citation"] },
      { q: "Copyright protects:", o: ["The idea itself", "The expression of the idea", "Only printed books", "Only living authors"] },
      { q: "In Djibouti, copyright lasts:", o: ["The author's lifetime + 25 years", "The author's lifetime + 70 years", "50 years after publication", "10 years"] },
      { q: "Which one does NOT need a reference?", o: ["A graph from an online article", "A quotation from a book", "A general knowledge fact", "A theory from a journal article"] },
      { q: "Translating a foreign text without citing the source is:", o: ["A paraphrase", "Plagiarism", "A synthesis", "Allowed if it is partial"] },
      { q: "A good reason to cite your sources:", o: ["Make the text longer", "Let the reader check", "Avoid writing a conclusion", "Hide your own ideas"] },
    ],
  },

  redaction: {
    cards: [
      { t: "The steps of a report", b: "Choose the topic → <b>brainstorming</b> → choose the <b>thesis</b> → <b>outline</b> → research and reading → <b>first draft</b> → <b>revision</b> → the final report." },
      { t: "Narrowing the topic", b: "A common mistake: a topic that is <b>too broad</b>. “Math”, “building materials” or “energy sources” are fields, not topics: they lead to a vague report." },
      { t: "The thesis", b: "The <b>topic</b> says what you are talking about; the <b>thesis</b> says which <b>position</b> you defend. It is written in <b>one sentence</b>, usually in the introduction, and guides all the research." },
      { t: "Brainstorming", b: "Write down <b>all</b> the ideas about the topic, without judging them, even odd ones. Then link the ideas together and look for the central problem: the answer becomes the thesis." },
      { t: "Primary and secondary sources", b: "<b>Primary</b>: raw, first-hand data (testimonies, letters, official archives, interviews, survey results, unanalysed statistics, original works).<br><b>Secondary</b>: analyse or comment on primary sources (textbooks, review articles, critiques)." },
      { t: "Evaluating a source", b: "<b>Currency</b>: is it recent and updated?<br><b>Relevance</b>: does it answer my topic?<br><b>Authority</b>: who is the author, the publisher?<br><b>Accuracy</b>: is the information sourced and checkable?<br><b>Objectivity</b>: what is the site's purpose, is there a bias?<br><b>Coverage</b>: does it treat the topic in depth?" },
      { t: "Judging quickly if a book is useful", b: "No need to read everything: look at the <b>title</b>, the <b>abstract</b>, the <b>table of contents</b>, the index, the tables, the introduction and the conclusion." },
    ],
    questions: [
      { q: "The difference between topic and thesis:", o: ["None", "The topic is the theme, the thesis is the position defended", "The thesis is longer than the topic", "The topic comes after the conclusion"] },
      { q: "“Energy sources” as a report topic is:", o: ["Perfect", "Too broad", "Too narrow", "A thesis"] },
      { q: "Unanalysed survey results are a source that is:", o: ["Primary", "Secondary", "Tertiary", "Unreliable"] },
      { q: "The “currency” criterion checks that the source is:", o: ["Free", "Recent and up to date", "Written in English", "Long"] },
      { q: "During brainstorming, you should:", o: ["Correct each idea", "Write down all the ideas without judging them", "Write the conclusion", "Choose the sources"] },
      { q: "Right after the outline, you move on to:", o: ["Revision", "Research and reading", "Choosing the topic", "The final report"] },
    ],
  },

  style: {
    cards: [
      { t: "The rules of academic style (1/2)", b: "No <b>informal</b> words (kid, lots of, pretty, cool).<br><b>Short</b> expressions rather than long ones (“now” rather than “at this moment in time”).<br>A <b>single verb</b> rather than a phrasal verb.<br><b>Neutral</b> language (businesspeople, chairperson; “they” for a general subject).<br>No “<b>you</b>” or “the reader”." },
      { t: "The rules of academic style (2/2)", b: "No <b>contractions</b> (is not, not isn't).<br>“<b>such as</b>”, not “like”, to give examples.<br>No <b>questions</b> to organise the text.<br>No “I think / I believe”.<br><b>Nominalisations</b> to be concise.<br>No <b>exclamation mark</b>.<br>“few” rather than “not many”, “little” rather than “not much”, “no” rather than “not any”." },
      { t: "Phrasal verbs → single verbs (1)", b: "look into → <b>investigate</b><br>bring up → <b>raise</b><br>step in → <b>intervene</b><br>get rid of → <b>eliminate</b><br>cut down → <b>reduce</b><br>find out → <b>establish</b><br>go up and down → <b>fluctuate</b><br>put forward → <b>propose</b>" },
      { t: "Phrasal verbs → single verbs (2)", b: "put up with → <b>tolerate</b><br>bring about → <b>cause</b><br>think about → <b>consider</b><br>drop off → <b>decline</b><br>go on → <b>continue</b><br>put off → <b>postpone</b><br>pull down → <b>demolish</b><br>cut down on → <b>reduce</b>" },
      { t: "Nominalisation", b: "Turning a verb or an adjective into a <b>noun</b> to write in a denser, more formal way." },
      { t: "Writing impersonally", b: "Little “I, my, we”. No emotional language: <b>objective</b> rather than subjective. Support each idea with cited <b>sources</b>." },
      { t: "Caution (hedging)", b: "Don't state things too strongly or generalise. Tools:<br><b>impersonal</b> subject (It is believed that…, It can be argued that…);<br><b>passive</b> (Tests have been conducted);<br><b>modals</b> (may, might, could, would);<br>adverbs (arguably, apparently);<br>quantities (some, many, a minority of)." },
      { t: "Short and long sentences", b: "Too many short sentences = <b>monotonous</b>; a sentence that is too long = <b>hard to read</b>. Good writing <b>mixes</b> them: often a short sentence to state the subject, then longer sentences linked by conjunctions (and, but, which, who…)." },
    ],
    questions: [
      { q: "In academic style, “look into” becomes:", o: ["Examine closely", "Investigate", "See", "Look at"] },
      { q: "“The meeting was put off until December.” The formal verb is:", o: ["Cancelled", "Postponed", "Delayed off", "Moved"] },
      { q: "To give examples, you write:", o: ["like", "such as", "for instance like", "you know"] },
      { q: "Which sentence is the most academic?", o: ["We got excellent results.", "Excellent results were obtained.", "We've got great results!", "The results were super."] },
      { q: "“not many students” becomes:", o: ["lots of students", "few students", "a little students", "no many students"] },
      { q: "Make it cautious: “Teleworking leads to isolation.”", o: ["Teleworking always leads to isolation.", "Teleworking may lead to isolation for some employees.", "I think teleworking leads to isolation.", "Teleworking leads to isolation!"] },
      { q: "“The decline was brought about by cheap imports.” becomes:", o: ["The decline was caused by cheap imports.", "The decline was made by cheap imports.", "The decline was considered by cheap imports.", "The decline was raised by cheap imports."] },
      { q: "Rewrite in academic style: “You can clearly see the differences between these two learning processes.” then “The subjects didn't have much difficulty with the task.”", steps: [
        "Sentence 1: remove “you” and switch to an impersonal phrasing.",
        "→ “The differences between these two learning processes are clearly visible.”",
        "Sentence 2: no contraction (didn't → did not) and “not much” → “little”.",
        "→ “The subjects had little difficulty with the task.”",
      ], ans: "“The differences between these two learning processes are clearly visible.”; “The subjects had little difficulty with the task.”" },
      { q: "As in the exam, remove the personal language: “In this essay I will discuss the main differences between the English and Scottish legal systems. I have divided my report into five sections.”", steps: [
        "Spot the personal markers: I, my, I will.",
        "Sentence 1: the text becomes the subject → “This essay discusses the main differences between the English and Scottish legal systems.”",
        "Sentence 2: passive → “The report is divided into five sections.”",
      ], ans: "“This essay discusses the main differences between the English and Scottish legal systems. The report is divided into five sections.”" },
    ],
  },

  citer: {
    cards: [
      { t: "Why references", b: "Three reasons: (a) show that you have read the authors who matter, which gives <b>weight</b> to the text; (b) let the reader <b>find</b> the source; (c) <b>avoid plagiarism</b>.<br>You present a source as a <b>summary/paraphrase</b> or as a <b>quotation</b>, always with a reference to the bibliography." },
      { t: "Reference verbs", b: "They show the position of the cited author, in the present or past tense, followed by “that”.<br><b>Supporting an idea</b>: argue, claim, consider, hypothesise, suggest, believe, state.<br><b>Reacting to an idea</b>: accept, admit, agree, deny, doubt.<br><b>Others</b>: assume, conclude, discover, explain, imply, indicate, maintain, reveal, show." },
      { t: "Verbs + for", b: "Pattern: <b>verb + someone/something + for + noun or -ing</b>.<br>blame, censure, commend, condemn, criticise. All negative <b>except commend</b> (to praise)." },
      { t: "Verbs + as", b: "Pattern: <b>verb + someone/something + as + noun or -ing</b>.<br>assess, characterise, classify, define, describe, evaluate, identify, interpret, portray, present." },
      { t: "Summarising: the 5 steps", b: "1. <b>Read</b> the text carefully, check the difficult vocabulary.<br>2. <b>Find</b> the key ideas (underline, highlight).<br>3. <b>Take notes</b> of the key ideas by paraphrasing.<br>4. <b>Write</b> the summary from the notes, reorganising if needed.<br>5. <b>Check</b> that nothing important has been changed or lost." },
      { t: "Paraphrasing", b: "Rewriting with <b>truly different</b> language but the <b>same meaning</b>. A good paraphrase has a different structure, mostly different words, keeps the meaning, and keeps common terms (industrial revolution, eighteenth century).<br>Three techniques: <b>synonyms</b> (argues → claims), <b>word class</b> (explanation → explain), <b>word order</b>." },
      { t: "In-text citation: MLA style", b: "<b>Author-page</b> method: the author's name (in the sentence or in brackets) and the <b>page</b> always in brackets, with no comma and no “p.”." },
      { t: "The MLA bibliography (Works Cited)", b: "Each citation in the text points to a full entry: Surname, First name. Title (in italics). City: Publisher, year. Medium." },
    ],
    questions: [
      { q: "Among these verbs + for, which one is positive?", o: ["blame", "condemn", "commend", "criticise"] },
      { q: "M: “There are four main types of children in care.” The best verb is:", o: ["M blamed four types…", "M classified children in care as four main types.", "M commended children…", "M denied four types…"] },
      { q: "B: “I did not say that women make better doctors than men.” B:", o: ["argued that…", "denied that women make better doctors than men", "admitted that…", "commended women…"] },
      { q: "The first step of a summary:", o: ["Write the summary", "Read carefully and check the vocabulary", "Check the summary", "Take notes"] },
      { q: "A correct MLA in-text citation:", o: ["(Wordsworth, p. 263)", "(Wordsworth 263)", "(263, Wordsworth)", "[Wordsworth, 1967]"] },
      { q: "Changing “explanation” into “explain” is a paraphrasing technique by:", o: ["Synonym", "Change of word class", "Change of order", "Quotation"] },
      { q: "A: “I may have made a mistake in my calculations.” A:", o: ["claimed a mistake", "admitted that they might have made a mistake", "condemned the calculations", "discovered that…"] },
      { q: "As in the exam, rewrite with a reference verb: L: “She was very careless about her research methods.” then N: “That company has an excellent record for workplace safety.”", steps: [
        "L's sentence: it is a criticism of a way of working → verb + for (criticise).",
        "→ “L criticised her for being careless about her research methods.”",
        "N's sentence: it is praise → the only positive verb in the list, commend + for.",
        "→ “N commended the company for its excellent workplace safety record.”",
      ], ans: "“L criticised her for being careless about her research methods.”; “N commended the company for its excellent workplace safety record.”" },
      { q: "Paraphrase using three techniques: “The growth of the car industry parallels the development of modern capitalism.”", steps: [
        "Synonyms: growth → rise; car → automobile; parallels → matches; development → progress; modern → contemporary.",
        "Keep the same meaning and the common terms (capitalism).",
        "→ “The rise of the automobile industry matches the progress of contemporary capitalism.”",
        "You can also change the order: “Contemporary capitalism has progressed in step with the automobile industry.”",
      ], ans: "“The rise of the automobile industry matches the progress of contemporary capitalism.”" },
    ],
  },
};
