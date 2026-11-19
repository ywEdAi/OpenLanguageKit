/* Data pack for blocks/variety-map.html (prim:variety-map): variety-map-fr (French, A2).
 * Format: see the header of data/variety-map.js. Three variety sets, each with two columns because the regions group
 * differently for each feature:
 *   nombres  70 / 80 / 90: France and Québec  |  Belgium and Switzerland
 *   repas    déjeuner / dîner / souper: France  |  Belgium, Switzerland and Québec
 *   quebec   everyday words: France  |  Québec
 * The course teaches metropolitan French for active use; the other forms are for recognition, so the rewrite tasks
 * always go towards the metropolitan form. Marker regexes avoid \b next to accented letters.
 * Interface-language text has an English twin (<field>En); French text is never translated.
 * All sentences were written for this pack. Not yet reviewed by a native-speaking teacher.
 */
KT_DATA["variety-map-fr"] = {
  "id": "variety-map-fr", "lang": "fr",
  "title": "法语的变体：法国、比利时、瑞士、魁北克", "titleEn": "Varieties of French: France, Belgium, Switzerland, Québec",
  "subtitle": "七十、九十和一日三餐，各地的说法不一样，没有哪一种是错的。你自己说法国的标准说法就行，但要能听懂、认出别的说法，不把它们当成错误。", "subtitleEn": "Seventy, ninety and the three meals of the day are named differently from place to place, and none of the forms is wrong. You can keep using the metropolitan forms yourself, but you need to recognise the others and not take them for mistakes.",
  "sets": [{
    "id": "nombres", "label": "数字：soixante-dix／septante", "labelEn": "Numbers: soixante-dix / septante", "kcs": ["kt:fr-soc-varieties"],
    "varieties": [{"id": "fq", "label": "法国、魁北克", "labelEn": "France, Québec"}, {"id": "bs", "label": "比利时、瑞士", "labelEn": "Belgium, Switzerland"}],
    "cards": [
      {"id": "n70-fq", "g": "n70", "t": "Ma grand-mère a soixante-dix ans.", "v": "fq", "key": "soixante-dix", "kc": "kt:fr-soc-varieties"},
      {"id": "n70-bs", "g": "n70", "t": "Ma grand-mère a septante ans.", "v": "bs", "key": "septante", "kc": "kt:fr-soc-varieties"},
      {"id": "n75-fq", "g": "n75", "t": "J'habite au numéro soixante-quinze.", "v": "fq", "key": "soixante-quinze", "kc": "kt:fr-soc-varieties"},
      {"id": "n75-bs", "g": "n75", "t": "J'habite au numéro septante-cinq.", "v": "bs", "key": "septante-cinq", "kc": "kt:fr-soc-varieties"},
      {"id": "n90-fq", "g": "n90", "t": "Il y a quatre-vingt-dix élèves dans cette école.", "v": "fq", "key": "quatre-vingt-dix", "kc": "kt:fr-soc-varieties"},
      {"id": "n90-bs", "g": "n90", "t": "Il y a nonante élèves dans cette école.", "v": "bs", "key": "nonante", "kc": "kt:fr-soc-varieties"},
      {"id": "n92-fq", "g": "n92", "t": "Le livre a quatre-vingt-douze pages.", "v": "fq", "key": "quatre-vingt-douze", "kc": "kt:fr-soc-varieties"},
      {"id": "n92-bs", "g": "n92", "t": "Le livre a nonante-deux pages.", "v": "bs", "key": "nonante-deux", "kc": "kt:fr-soc-varieties"},
      {"id": "n71-fq", "g": "n71", "t": "Mon oncle est né en mille neuf cent soixante et onze.", "v": "fq", "key": "soixante et onze", "kc": "kt:fr-soc-varieties"},
      {"id": "n71-bs", "g": "n71", "t": "Mon oncle est né en mille neuf cent septante et un.", "v": "bs", "key": "septante et un", "kc": "kt:fr-soc-varieties"},
      {"id": "n84-bs", "g": "n80", "t": "Mon voisin a huitante-quatre ans.", "v": "bs", "key": "huitante-quatre", "kc": "kt:fr-soc-varieties", "note": "只有瑞士的一部分州（如沃州）说 huitante；比利时和日内瓦说 quatre-vingts。", "noteEn": "huitante is used only in some Swiss cantons (Vaud, for example); Belgium and Geneva say quatre-vingts."},
      {"id": "n80-common", "g": "n80", "t": "Mon grand-père a quatre-vingts ans.", "v": "common", "key": "quatre-vingts", "kc": "kt:fr-soc-varieties", "note": "法国、魁北克、比利时都说 quatre-vingts，瑞士大部分人也听得懂、也有地方这样说。", "noteEn": "France, Québec and Belgium all say quatre-vingts; parts of Switzerland do too."},
      {"id": "n25-common", "g": "n75", "t": "Ma sœur a vingt-cinq ans.", "v": "common", "key": "", "kc": "kt:fr-soc-varieties", "note": "六十九以下的数字各地一样。", "noteEn": "Numbers up to sixty-nine are the same everywhere."},
      {"id": "n60-common", "g": "n70", "t": "Le billet coûte soixante euros.", "v": "common", "key": "", "kc": "kt:fr-soc-varieties", "note": "soixante 各地一样。", "noteEn": "soixante is the same everywhere."},
      {"id": "n70-err", "g": "n70", "t": "Mon père a septante-dix ans.", "v": "error", "key": "septante-dix", "kc": "kt:fr-soc-varieties", "note": "错误：把 septante 和 soixante-dix 拼在了一起。70 是 septante 或 soixante-dix。", "noteEn": "Mistake: septante and soixante-dix blended. 70 is either septante or soixante-dix."},
      {"id": "n90-err", "g": "n90", "t": "Le musée a quatre-vingts-dix salles.", "v": "error", "key": "quatre-vingts-dix", "kc": "kt:fr-soc-varieties", "note": "拼写错误：quatre-vingt-dix 里的 vingt 不加 s。", "noteEn": "Spelling mistake: no s on vingt in quatre-vingt-dix."}
    ],
    "settings": [
      {"id": "bruxelles-tel", "kc": "kt:fr-soc-varieties", "scene": "你在布鲁塞尔，把自己的门牌号告诉一位比利时朋友。", "sceneEn": "You are in Brussels, telling a Belgian friend your house number.", "items": [
        {"t": "J'habite au septante-huit, rue du Midi.", "ans": ["best"], "react": "朋友自己就这样说。", "reactEn": "This is how your friend would say it."},
        {"t": "J'habite au soixante-dix-huit, rue du Midi.", "ans": ["best", "ok"], "react": "完全能懂。比利时人都听得懂法国的数字，你不必改口。", "reactEn": "Perfectly clear. Belgians all understand the French numbers; you need not switch."},
        {"t": "J'habite au septante-dix-huit, rue du Midi.", "ans": ["error"], "react": "朋友听不出是哪个数：这是错误，不是变体。", "reactEn": "Your friend cannot tell which number you mean: a mistake, not a variety."}]},
      {"id": "geneve-banque", "kc": "kt:fr-soc-varieties", "scene": "日内瓦的一家银行给客户写一封正式的信。", "sceneEn": "A bank in Geneva is writing a formal letter to a customer.", "items": [
        {"t": "Le montant de votre facture est de nonante francs.", "ans": ["best"], "react": "瑞士的正式写法。septante、nonante 在正式文件里一样用，不是口语或土话。", "reactEn": "Standard formal Swiss writing. septante and nonante are used in official documents too; they are not slang or dialect."},
        {"t": "Le montant de votre facture est de quatre-vingt-dix francs.", "ans": ["ok"], "react": "能懂，但读的人看得出这是法国的说法，不是“更正式”。", "reactEn": "Understood, but the reader sees French usage in it, not something “more formal”."},
        {"t": "Le montant de votre facture est de nonante-dix francs.", "ans": ["error"], "react": "没有这个数：这是错误。", "reactEn": "No such number: a mistake."}]},
      {"id": "paris-caisse", "kc": "kt:fr-soc-varieties", "scene": "你在巴黎的超市收银台，和收银员核对价钱。", "sceneEn": "You are at a supermarket checkout in Paris, confirming the price with the cashier.", "items": [
        {"t": "Soixante-quinze euros, c'est ça ?", "ans": ["best"], "react": "很自然。", "reactEn": "Natural."},
        {"t": "Septante-cinq euros, c'est ça ?", "ans": ["ok"], "react": "收银员能懂，会猜你是从比利时或瑞士来的。", "reactEn": "The cashier understands and guesses you come from Belgium or Switzerland."},
        {"t": "Vingt-cinq euros, c'est ça ?", "ans": ["best"], "react": "这个数字各地一样。", "reactEn": "This number is the same everywhere."}]},
      {"id": "montreal-age", "kc": "kt:fr-soc-varieties", "scene": "你在蒙特利尔，和一位魁北克邻居随便聊天，说到家人的年纪。", "sceneEn": "You are in Montréal, chatting with a neighbour from Québec about your family's ages.", "items": [
        {"t": "Mon père a soixante-dix ans.", "ans": ["best"], "react": "魁北克的数字和法国一样。", "reactEn": "Québec counts the same way as France."},
        {"t": "Mon père a septante ans.", "ans": ["ok", "odd"], "react": "邻居多半能懂，但魁北克不这样说：septante 是比利时和瑞士的说法。", "reactEn": "Your neighbour probably understands, but Québec does not say this: septante belongs to Belgium and Switzerland."}]}
    ],
    "keep": [
      {"id": "lire-nombres", "kc": "kt:fr-soc-varieties", "kind": "slots",
       "task": "你在比利时和瑞士旅行，听到这些数字。每个空选它是几。", "taskEn": "You are travelling in Belgium and Switzerland and hear these numbers. Choose what each one is.",
       "parts": ["À Bruxelles : « septante-huit » = ", {"id": "s1", "opts": ["68", "78", "98"], "ans": "78", "why": "septante = 70，所以是 78。", "whyEn": "septante = 70, so this is 78."},
         " ; « nonante-deux » = ", {"id": "s2", "opts": ["92", "72", "82"], "ans": "92", "why": "nonante = 90，所以是 92。", "whyEn": "nonante = 90, so this is 92."},
         " ; « quatre-vingt-trois » = ", {"id": "s3", "opts": ["43", "93", "83"], "ans": "83", "one2many": true, "why": "比利时的 80 仍然说 quatre-vingts，和法国一样。", "whyEn": "For 80 Belgium still says quatre-vingts, as France does."},
         ". À Lausanne : « huitante-quatre » = ", {"id": "s4", "opts": ["74", "84", "94"], "ans": "84", "why": "huitante = 80（瑞士的一部分州）。", "whyEn": "huitante = 80 (in some Swiss cantons)."},
         " ; « septante et un » = ", {"id": "s5", "opts": ["61", "71", "91"], "ans": "71", "why": "septante et un = 71，法国说 soixante et onze。", "whyEn": "septante et un = 71; France says soixante et onze."},
         "."]},
      {"id": "vers-france", "kc": "kt:fr-soc-varieties", "kind": "rewrite", "target": "fq", "need": 3,
       "task": "一位比利时朋友写了这段话。你要把它转述给法国的朋友：把数字换成法国的说法，用字母写出来，不要写成阿拉伯数字，也不要删掉。", "taskEn": "A Belgian friend wrote this. Pass it on to a friend in France: change the numbers to the metropolitan forms, written out in words (not in figures), and do not delete them.",
       "text": "Samedi, ma grand-mère a nonante ans ! Elle habite au numéro septante-cinq de notre rue. Il y aura septante invités à la fête."}
    ],
    "markers": {
      "fq": ["\\bsoixante(-| et )(dix|onze|douze|treize|quatorze|quinze|seize)(-(sept|huit|neuf))?\\b", "\\bquatre-vingt-(dix|onze|douze|treize|quatorze|quinze|seize)(-(sept|huit|neuf))?\\b"],
      "bs": ["\\bseptante\\b", "\\bhuitante\\b", "\\bnonante\\b"],
      "error": ["\\b(septante|huitante|nonante)-(dix|onze|douze|treize|quatorze|quinze|seize)\\b", "\\bquatre-vingts-(dix|onze|douze|treize|quatorze|quinze|seize)\\b"]
    }
  }, {
    "id": "repas", "label": "三餐：déjeuner／dîner／souper", "labelEn": "Meals: déjeuner / dîner / souper", "kcs": ["kt:fr-soc-varieties"],
    "varieties": [{"id": "fr", "label": "法国", "labelEn": "France"}, {"id": "bsq", "label": "比利时、瑞士、魁北克", "labelEn": "Belgium, Switzerland, Québec"}],
    "cards": [
      {"id": "matin-fr", "g": "matin", "t": "Le matin, à sept heures, je prends mon petit déjeuner.", "v": "fr", "key": "petit déjeuner", "kc": "kt:fr-soc-varieties"},
      {"id": "matin-bsq", "g": "matin", "t": "Le matin, à sept heures, je déjeune avant de partir.", "v": "bsq", "key": "je déjeune", "kc": "kt:fr-soc-varieties", "note": "这里 déjeuner 是早饭。在法国，déjeuner 是午饭。", "noteEn": "Here déjeuner is breakfast. In France déjeuner is lunch."},
      {"id": "midi-fr", "g": "midi", "t": "À midi, on déjeune à la cantine.", "v": "fr", "key": "on déjeune", "kc": "kt:fr-soc-varieties"},
      {"id": "midi-bsq", "g": "midi", "t": "À midi, on dîne à la cantine.", "v": "bsq", "key": "on dîne", "kc": "kt:fr-soc-varieties", "note": "这里 dîner 是午饭。在法国，dîner 是晚饭。", "noteEn": "Here dîner is the midday meal. In France dîner is the evening meal."},
      {"id": "soir-fr", "g": "soir", "t": "Le soir, on dîne vers vingt heures.", "v": "fr", "key": "on dîne", "kc": "kt:fr-soc-varieties"},
      {"id": "soir-bsq", "g": "soir", "t": "Le soir, on soupe vers dix-huit heures.", "v": "bsq", "key": "on soupe", "kc": "kt:fr-soc-varieties"},
      {"id": "invit-fr", "g": "invit", "t": "Venez dîner samedi soir, vers huit heures !", "v": "fr", "key": "dîner samedi soir", "kc": "kt:fr-soc-varieties"},
      {"id": "invit-bsq", "g": "invit", "t": "Venez souper samedi soir, vers six heures !", "v": "bsq", "key": "souper", "kc": "kt:fr-soc-varieties"},
      {"id": "manger-common", "g": "soir", "t": "On mange ensemble ce soir ?", "v": "common", "key": "", "kc": "kt:fr-soc-varieties", "note": "manger 各地一样；拿不准时用它最稳妥。", "noteEn": "manger is the same everywhere; the safe choice when you are unsure."},
      {"id": "repas-common", "g": "midi", "t": "Le repas de midi était très bon.", "v": "common", "key": "", "kc": "kt:fr-soc-varieties", "note": "le repas de midi 各地都懂。", "noteEn": "le repas de midi is understood everywhere."},
      {"id": "dejeune-err", "g": "midi", "t": "À midi, je prends le déjeuné à la cantine.", "v": "error", "key": "déjeuné", "kc": "kt:fr-soc-varieties", "note": "拼写错误：名词是 le déjeuner；déjeuné 是过去分词。", "noteEn": "Spelling mistake: the noun is le déjeuner; déjeuné is the past participle."}
    ],
    "settings": [
      {"id": "liege-invitation", "kc": "kt:fr-soc-varieties", "scene": "你在比利时的列日。一位比利时同事说：« Tu viens dîner chez nous dimanche ? » 你怎么回答？", "sceneEn": "You are in Liège, Belgium. A Belgian colleague says: « Tu viens dîner chez nous dimanche ? » How do you answer?", "items": [
        {"t": "Avec plaisir ! C'est à quelle heure ?", "ans": ["best"], "react": "同事告诉你：十二点半。问清钟点最稳妥。", "reactEn": "Your colleague tells you: half past twelve. Asking the time is the safe move."},
        {"t": "Avec plaisir ! À midi, alors ?", "ans": ["best", "ok"], "react": "同事点头：对，中午。这里 dîner 多半是午饭。", "reactEn": "Your colleague nods: yes, at noon. Here dîner is most often the midday meal."},
        {"t": "D'accord, à dimanche soir !", "ans": ["odd"], "react": "同事愣了一下：他们说的可能是中午。你按法国的意思理解了 dîner。", "reactEn": "Your colleague hesitates: they may well have meant midday. You read dîner the French way."}]},
      {"id": "lyon-amis", "kc": "kt:fr-soc-varieties", "scene": "你在里昂，想请几位法国朋友星期六中午来吃饭。", "sceneEn": "You are in Lyon and want to invite some French friends for a meal at midday on Saturday.", "items": [
        {"t": "Vous venez déjeuner samedi ?", "ans": ["best"], "react": "朋友们中午到。", "reactEn": "Your friends arrive at midday."},
        {"t": "Vous venez dîner samedi ?", "ans": ["odd"], "react": "朋友们晚上才来：在法国 dîner 是晚饭。", "reactEn": "Your friends turn up in the evening: in France dîner is the evening meal."},
        {"t": "Vous venez manger samedi midi ?", "ans": ["best", "ok"], "react": "很清楚，各地都这样说。", "reactEn": "Clear, and said everywhere."}]},
      {"id": "quebec-hotel", "kc": "kt:fr-soc-varieties", "scene": "魁北克市的一家旅馆在大堂贴出正式的告示。", "sceneEn": "A hotel in Québec City puts up a formal notice in the lobby.", "items": [
        {"t": "Le déjeuner est servi de 7 h à 10 h.", "ans": ["best"], "react": "当地的正式写法：这里 déjeuner 是早饭。它不是口语，也不是“不正式”。", "reactEn": "Standard formal wording there: déjeuner is breakfast here. It is neither slang nor “less formal”."},
        {"t": "Le petit déjeuner est servi de 7 h à 10 h.", "ans": ["best", "ok"], "react": "客人都能懂；这是法国的说法，魁北克也看得到。", "reactEn": "Every guest understands; this is the metropolitan wording, also seen in Québec."},
        {"t": "Le déjeuné est servi de 7 h à 10 h.", "ans": ["error"], "react": "拼写错误，不是变体。", "reactEn": "A spelling mistake, not a variety."}]}
    ],
    "keep": [
      {"id": "heures-repas", "kc": "kt:fr-soc-varieties", "kind": "slots",
       "task": "两个朋友讲自己几点吃饭。同一个词在两个地方不是同一顿饭：每个空选最可能的钟点。", "taskEn": "Two friends say when they eat. The same word is not the same meal in both places: choose the most likely time for each gap.",
       "parts": ["Chloé, de Paris : « Je déjeune à ", {"id": "p1", "opts": ["7 h", "12 h 30", "20 h"], "ans": "12 h 30", "one2many": true, "why": "在法国 déjeuner 是午饭。", "whyEn": "In France déjeuner is lunch."},
         " et je dîne à ", {"id": "p2", "opts": ["7 h", "12 h 30", "20 h"], "ans": "20 h", "one2many": true, "why": "在法国 dîner 是晚饭。", "whyEn": "In France dîner is the evening meal."},
         ". » Mathieu, de Québec : « Je déjeune à ", {"id": "q1", "opts": ["7 h", "12 h", "18 h"], "ans": "7 h", "one2many": true, "why": "在魁北克 déjeuner 是早饭。", "whyEn": "In Québec déjeuner is breakfast."},
         ", je dîne à ", {"id": "q2", "opts": ["7 h", "12 h", "18 h"], "ans": "12 h", "one2many": true, "why": "在魁北克 dîner 是午饭。", "whyEn": "In Québec dîner is the midday meal."},
         " et je soupe à ", {"id": "q3", "opts": ["7 h", "12 h", "18 h"], "ans": "18 h", "why": "souper 是晚饭。", "whyEn": "souper is the evening meal."},
         ". »"]}
    ]
  }, {
    "id": "quebec", "label": "魁北克的日常用词", "labelEn": "Everyday words in Québec", "kcs": ["kt:fr-soc-varieties"],
    "varieties": [{"id": "fr", "label": "法国", "labelEn": "France"}, {"id": "qc", "label": "魁北克", "labelEn": "Québec"}],
    "cards": [
      {"id": "shopping-fr", "g": "shopping", "t": "Samedi, je fais du shopping avec ma sœur.", "v": "fr", "key": "fais du shopping", "kc": "kt:fr-soc-varieties"},
      {"id": "shopping-qc", "g": "shopping", "t": "Samedi, je magasine avec ma sœur.", "v": "qc", "key": "magasine", "kc": "kt:fr-soc-varieties"},
      {"id": "mail-fr", "g": "mail", "t": "Je t'envoie un mail ce soir.", "v": "fr", "key": "mail", "kc": "kt:fr-soc-varieties"},
      {"id": "mail-qc", "g": "mail", "t": "Je t'envoie un courriel ce soir.", "v": "qc", "key": "courriel", "kc": "kt:fr-soc-varieties", "note": "courriel 在法国的正式文件里也有，但平时法国人多说 mail 或 e-mail。", "noteEn": "courriel also appears in official texts in France, but everyday France mostly says mail or e-mail."},
      {"id": "weekend-fr", "g": "weekend", "t": "Qu'est-ce que tu fais ce week-end ?", "v": "fr", "key": "week-end", "kc": "kt:fr-soc-varieties"},
      {"id": "weekend-qc", "g": "weekend", "t": "Qu'est-ce que tu fais en fin de semaine ?", "v": "qc", "key": "fin de semaine", "kc": "kt:fr-soc-varieties"},
      {"id": "portable-fr", "g": "portable", "t": "Appelle-moi sur mon portable.", "v": "fr", "key": "portable", "kc": "kt:fr-soc-varieties"},
      {"id": "portable-qc", "g": "portable", "t": "Appelle-moi sur mon cellulaire.", "v": "qc", "key": "cellulaire", "kc": "kt:fr-soc-varieties"},
      {"id": "char-qc", "g": "voiture", "t": "J'ai laissé mon char devant la maison.", "v": "qc", "key": "char", "kc": "kt:fr-soc-varieties", "note": "char 是魁北克口语里的“汽车”，只用于随意的场合。", "noteEn": "char is the informal Québec word for a car; casual settings only."},
      {"id": "voiture-common", "g": "voiture", "t": "J'ai laissé ma voiture devant la maison.", "v": "common", "key": "voiture", "kc": "kt:fr-soc-varieties", "note": "voiture 各地都说，魁北克也说。", "noteEn": "voiture is said everywhere, Québec included."},
      {"id": "bienvenue-qc", "g": "merci", "t": "— Merci beaucoup ! — Bienvenue !", "v": "qc", "key": "Bienvenue", "kc": "kt:fr-soc-varieties", "note": "在魁北克，Bienvenue 可以用来回答 Merci。", "noteEn": "In Québec, Bienvenue can answer Merci."},
      {"id": "derien-common", "g": "merci", "t": "— Merci beaucoup ! — De rien !", "v": "common", "key": "De rien", "kc": "kt:fr-soc-varieties", "note": "各地通用。", "noteEn": "Used everywhere."},
      {"id": "bus-common", "g": "shopping", "t": "Je prends le bus pour aller au travail.", "v": "common", "key": "", "kc": "kt:fr-soc-varieties", "note": "没有变体标记。", "noteEn": "No variety marker."},
      {"id": "courriel-err", "g": "mail", "t": "Je t'envoie une courriel ce soir.", "v": "error", "key": "une courriel", "kc": "kt:fr-soc-varieties", "note": "错误：courriel 是阳性，说 un courriel。", "noteEn": "Mistake: courriel is masculine: un courriel."},
      {"id": "findesemaine-err", "g": "weekend", "t": "Tu viens ce fin de semaine ?", "v": "error", "key": "ce fin de semaine", "kc": "kt:fr-soc-varieties", "note": "错误：la fin 是阴性，说 cette fin de semaine。", "noteEn": "Mistake: la fin is feminine: cette fin de semaine."}
    ],
    "settings": [
      {"id": "montreal-universite", "kc": "kt:fr-soc-varieties", "scene": "你给蒙特利尔的一所大学写一封正式的邮件。", "sceneEn": "You are writing a formal email to a university in Montréal.", "items": [
        {"t": "Je vous envoie mon dossier par courriel.", "ans": ["best"], "react": "当地正式场合就用 courriel。魁北克的词一样可以很正式。", "reactEn": "courriel is the formal word there. Québec words can be just as formal."},
        {"t": "Je vous envoie mon dossier par mail.", "ans": ["ok"], "react": "能懂，读的人看得出这是法国的习惯。", "reactEn": "Understood; the reader sees French habits in it."},
        {"t": "Je vous envoie mon dossier par une courriel.", "ans": ["error"], "react": "这是错误，不是变体。", "reactEn": "A mistake, not a variety."}]},
      {"id": "paris-ami", "kc": "kt:fr-soc-varieties", "scene": "你在巴黎，和一个法国朋友随便聊天。", "sceneEn": "You are in Paris, chatting casually with a French friend.", "items": [
        {"t": "On fait du shopping ce week-end ?", "ans": ["best"], "react": "很自然。", "reactEn": "Natural."},
        {"t": "On magasine en fin de semaine ?", "ans": ["ok"], "react": "朋友能懂，会笑着说：你说话像魁北克人。", "reactEn": "Your friend understands and smiles: you sound like someone from Québec."},
        {"t": "On magasine ce week-end ?", "ans": ["odd"], "react": "一个魁北克的词、一个法国的词，混在一句话里。", "reactEn": "One Québec word and one French word mixed in the same sentence."},
        {"t": "Tu viens ce fin de semaine ?", "ans": ["error"], "react": "这是错误，魁北克人也不这样说。", "reactEn": "A mistake; nobody in Québec says this either."}]},
      {"id": "montreal-amie", "kc": "kt:fr-soc-varieties", "scene": "你在蒙特利尔，和一位魁北克朋友随便聊天。", "sceneEn": "You are in Montréal, chatting casually with a friend from Québec.", "items": [
        {"t": "Qu'est-ce que tu fais en fin de semaine ?", "ans": ["best"], "react": "朋友自己就这样说。", "reactEn": "This is how your friend would say it."},
        {"t": "Qu'est-ce que tu fais ce week-end ?", "ans": ["best", "ok"], "react": "完全能懂，你不必改口。", "reactEn": "Perfectly clear; you need not switch."},
        {"t": "J'ai laissé mon cellulaire dans le char.", "ans": ["best", "ok"], "react": "朋友之间这样说很自然。", "reactEn": "Natural between friends."}]},
      {"id": "quebec-avis", "kc": "kt:fr-soc-varieties", "scene": "魁北克的一个市政府发正式通知。", "sceneEn": "A town council in Québec is publishing a formal notice.", "items": [
        {"t": "Les bureaux sont fermés la fin de semaine.", "ans": ["best"], "react": "当地的正式写法。", "reactEn": "Standard formal wording there."},
        {"t": "Les bureaux sont fermés le week-end.", "ans": ["ok"], "react": "能懂；看得出是法国的说法，不是“更正式”。", "reactEn": "Understood; it reads as metropolitan wording, not as “more formal”."},
        {"t": "Ne laissez pas votre char devant les bureaux.", "ans": ["odd"], "react": "char 是魁北克的口语词，放在正式通知里不合适：这是语体的问题，不是变体的问题。通知里写 voiture 或 véhicule。", "reactEn": "char is an informal Québec word and out of place in a formal notice: that is a matter of register, not of variety. A notice says voiture or véhicule."}]}
    ],
    "keep": [
      {"id": "vers-france-mots", "kc": "kt:fr-soc-varieties", "kind": "rewrite", "target": "fr", "need": 4,
       "task": "一位魁北克朋友写了这条消息。把它改成你自己会对法国朋友说的话：每个地方换成法国的说法，不要删掉。", "taskEn": "A friend from Québec wrote this message. Rewrite it as you would say it to a friend in France: change each place to the metropolitan wording; do not delete it.",
       "text": "Salut ! En fin de semaine, je vais magasiner avec ma sœur. Envoie-moi un courriel ou appelle-moi sur mon cellulaire."}
    ],
    "markers": {
      "fr": ["\\bweek-ends?\\b", "\\b(faire|fais|fait|faisons|faites|font) (du shopping|les magasins|les boutiques)\\b", "\\b(e-?)?mails?\\b", "\\bportables?\\b"],
      "qc": ["\\bfins? de semaine\\b", "\\bmagasin(er|ons|ez|ent|es|é|e)(?![a-z])", "\\bcourriels?\\b", "\\bcellulaires?\\b", "\\bchars?\\b"],
      "error": ["\\bune courriel\\b", "\\bce fin de semaine\\b"]
    }
  }],
  "review": [
    "nombres：huitante 只在瑞士一部分州（沃州、瓦莱州、弗里堡州）使用，卡片归在“比利时、瑞士”一列并加了说明；octante 没有收",
    "nombres：septante et un、nonante et un 的写法（带 et）请确认；练习里只用了 septante et un",
    "nombres：日内瓦银行的例句用 nonante francs；日内瓦说 quatre-vingts 而不说 huitante，这一点只写在卡片说明里",
    "nombres：魁北克人对 septante 的反应判为“也可以”或“不得体”",
    "nombres：非洲法语区（刚果民主共和国、卢旺达、布隆迪也说 septante／nonante）没有放进练习",
    "repas：比利时、瑞士、魁北克归成一列；三地今天都有人按法国的说法用 déjeuner／dîner，城市里和年轻人中尤其如此",
    "repas：法国一些地区和年长的人也说 souper；页面把 souper 一律归在“比利时、瑞士、魁北克”",
    "repas：列日的邀请 Tu viens dîner chez nous dimanche ? 回答 à dimanche soir 判为“不得体”；实际上要看说话人，所以反馈里写的是“可能是中午”",
    "repas：魁北克旅馆告示用 Le déjeuner est servi de 7 h à 10 h；旅游业里也常见 petit déjeuner",
    "quebec：week-end 在魁北克也常说，官方推荐 fin de semaine；这里把 week-end 归为法国",
    "quebec：portable 在魁北克多指笔记本电脑；这里只用“手机”这个意思",
    "quebec：courriel 在法国是官方推荐的词，这里按日常用法把它归为魁北克",
    "quebec：Bienvenue 回答 Merci（受英语 You're welcome 影响的口语说法）是否适合教，请确认",
    "quebec：faire du shopping、faire les magasins、faire les boutiques 在改写里都接受；faire les courses（买日用品）不接受，区别没有讲",
    "没有放进练习、待确认的词：GSM（比利时的手机）、natel（瑞士的手机，较旧）、à tantôt、une fois（比利时）、chum／blonde、dépanneur、stationnement（魁北克）",
    "魁北克更常用 tu（kt:fr-soc-varieties 的 forms 里提到）没有做成题；口音和语调需要真人录音，没有做"
  ],
  "reviewEn": [
    "nombres: huitante is used only in some Swiss cantons (Vaud, Valais, Fribourg); the card sits in the “Belgium, Switzerland” column with a note. octante is not included",
    "nombres: please confirm the spelling of septante et un and nonante et un (with et); only septante et un is used in the drills",
    "nombres: the Geneva bank letter uses nonante francs; Geneva says quatre-vingts, not huitante, which only the card note mentions",
    "nombres: a Québec listener's reaction to septante is scored as “also fine” or “out of place”",
    "nombres: French in Africa (DR Congo, Rwanda and Burundi also say septante / nonante) is not in the drills",
    "repas: Belgium, Switzerland and Québec share one column; in all three some speakers now use déjeuner / dîner the metropolitan way, especially in cities and among younger people",
    "repas: some regions of France and older speakers also say souper; the page always files souper under “Belgium, Switzerland, Québec”",
    "repas: answering the Liège invitation Tu viens dîner chez nous dimanche ? with à dimanche soir is scored as “out of place”; it really depends on the speaker, so the feedback says “they may well have meant midday”",
    "repas: the Québec hotel notice says Le déjeuner est servi de 7 h à 10 h; petit déjeuner is also common in tourism",
    "quebec: week-end is also common in Québec, where fin de semaine is the officially recommended form; week-end is scored as France here",
    "quebec: portable mostly means a laptop in Québec; only the “mobile phone” sense is used here",
    "quebec: courriel is the officially recommended word in France; it is scored as Québec by everyday use",
    "quebec: please confirm whether Bienvenue in reply to Merci (a spoken form influenced by English You're welcome) is suitable to teach",
    "quebec: the rewrite accepts faire du shopping, faire les magasins and faire les boutiques for magasiner, but not faire les courses (groceries); the difference is not explained",
    "Words left out of the drills, to be confirmed: GSM (mobile phone, Belgium), natel (mobile phone, Switzerland, dated), à tantôt, une fois (Belgium), chum / blonde, dépanneur, stationnement (Québec)",
    "The wider use of tu in Québec (mentioned in the forms of kt:fr-soc-varieties) is not drilled; accents and intonation need human recordings and are not covered"
  ]
};
