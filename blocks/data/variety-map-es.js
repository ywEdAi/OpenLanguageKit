/* Data pack for blocks/variety-map.html (prim:variety-map): variety-map-es (Spanish, A2).
 * Format: see the header of data/variety-map.js. Two variety sets:
 *   tiempos   perfect or preterite for today's events (Peninsular standard / most of Latin America); step 3 is "slots"
 *   palabras  everyday words and phone formulas (Spain / Latin America); step 3 is "rewrite" checked against `markers`
 * Marker regexes begin and end with unaccented letters, so \b works on them.
 * Interface-language text has an English twin (<field>En); Spanish text is never translated.
 * All sentences were written for this pack. Not yet reviewed by a native-speaking teacher.
 */
KT_DATA["variety-map-es"] = {
  "id": "variety-map-es", "lang": "es",
  "title": "西班牙语的变体：西班牙和拉丁美洲", "titleEn": "Varieties of Spanish: Spain and Latin America",
  "subtitle": "同一件事，西班牙和拉丁美洲常用不同的时态或不同的词。两边都对：认出来，按对方是哪里人来选，同一段话里保持一致。", "subtitleEn": "For the same thing, Spain and Latin America often use a different tense or a different word. Both are correct: recognise them, choose for the person you are talking to, and stay consistent within one text.",
  "sets": [{
    "id": "tiempos", "label": "今天的事：he comido／comí", "labelEn": "Today's events: he comido / comí", "kcs": ["kt:es-perfecto-vs-indefinido"],
    "varieties": [{"id": "es", "label": "西班牙（半岛标准用法）", "labelEn": "Spain (Peninsular standard)"}, {"id": "am", "label": "拉丁美洲大部分地区", "labelEn": "Most of Latin America"}],
    "cards": [
      {"id": "paella-es", "g": "paella", "t": "Hoy he comido paella.", "v": "es", "key": "he comido", "kc": "kt:es-perfecto-vs-indefinido", "note": "hoy 还没过完：半岛标准用法用现在完成时。", "noteEn": "hoy is not over yet: the Peninsular standard uses the present perfect."},
      {"id": "paella-am", "g": "paella", "t": "Hoy comí paella.", "v": "am", "key": "comí", "kc": "kt:es-perfecto-vs-indefinido", "note": "拉丁美洲大部分地区说今天做完的事也用简单过去时。这不是错误。", "noteEn": "Most of Latin America uses the preterite for completed events, even today's. It is not a mistake."},
      {"id": "banco-es", "g": "banco", "t": "Esta mañana he ido al banco.", "v": "es", "key": "he ido", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "banco-am", "g": "banco", "t": "Esta mañana fui al banco.", "v": "am", "key": "fui", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "levantar-es", "g": "levantar", "t": "Hoy me he levantado a las siete.", "v": "es", "key": "me he levantado", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "levantar-am", "g": "levantar", "t": "Hoy me levanté a las siete.", "v": "am", "key": "me levanté", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "hacer-es", "g": "hacer", "t": "¿Qué has hecho hoy?", "v": "es", "key": "has hecho", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "hacer-am", "g": "hacer", "t": "¿Qué hiciste hoy?", "v": "am", "key": "hiciste", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "examen-es", "g": "examen", "t": "Esta semana hemos tenido dos exámenes.", "v": "es", "key": "hemos tenido", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "examen-am", "g": "examen", "t": "Esta semana tuvimos dos exámenes.", "v": "am", "key": "tuvimos", "kc": "kt:es-perfecto-vs-indefinido"},
      {"id": "ayer-common", "g": "paella", "t": "Ayer comí pescado.", "v": "common", "key": "Ayer comí", "kc": "kt:es-perfecto-vs-indefinido", "note": "ayer 是已经结束的时间：两边都用简单过去时。", "noteEn": "ayer is a finished time: both sides use the preterite."},
      {"id": "verano-common", "g": "banco", "t": "El verano pasado fuimos a la playa.", "v": "common", "key": "El verano pasado fuimos", "kc": "kt:es-perfecto-vs-indefinido", "note": "el verano pasado 已经结束：两边都用简单过去时。", "noteEn": "el verano pasado is over: the preterite on both sides."},
      {"id": "nunca-common", "g": "hacer", "t": "Nunca he estado en Chile.", "v": "common", "key": "Nunca he estado", "kc": "kt:es-perfecto-vs-indefinido", "note": "说到现在为止的经历，两边都可以用现在完成时。", "noteEn": "For experience up to now, the present perfect is used on both sides."},
      {"id": "ayer-err", "g": "paella", "t": "Ayer he comido pescado.", "v": "error", "key": "Ayer he comido", "kc": "kt:es-perfecto-vs-indefinido", "note": "错误：ayer 后面用简单过去时（Ayer comí）。这是照搬英语或别的语言造成的，不是哪一种变体的标准说法。", "noteEn": "Mistake: after ayer use the preterite (Ayer comí). It comes from copying another language; it is not the standard of either variety."},
      {"id": "anio-err", "g": "banco", "t": "En 2015 he estado en Perú.", "v": "error", "key": "En 2015 he estado", "kc": "kt:es-perfecto-vs-indefinido", "note": "错误：en 2015 是已经结束的时间，说 En 2015 estuve en Perú。", "noteEn": "Mistake: en 2015 is a finished time; say En 2015 estuve en Perú."}
    ],
    "settings": [
      {"id": "madrid-correo", "kc": "kt:es-perfecto-vs-indefinido", "scene": "你在马德里工作，给一家西班牙公司写正式邮件。", "sceneEn": "You work in Madrid and are writing a formal email to a Spanish company.", "items": [
        {"t": "Hoy he enviado los documentos por correo.", "ans": ["best"], "react": "很自然，对方不会多想。", "reactEn": "Natural; the reader will not notice anything."},
        {"t": "Hoy envié los documentos por correo.", "ans": ["ok"], "react": "完全能懂，也没有错；马德里的读者会觉得像拉丁美洲（或西班牙西北部）的说法。", "reactEn": "Perfectly clear and not wrong; a reader in Madrid hears Latin America (or north-west Spain) in it."},
        {"t": "Ayer envié los documentos por correo.", "ans": ["best"], "react": "ayer 配简单过去时，两边都这样说。", "reactEn": "ayer with the preterite: said the same way everywhere."},
        {"t": "Ayer he enviado los documentos por correo.", "ans": ["error"], "react": "读的人会当成学习者的错误，不是哪一种变体。", "reactEn": "The reader takes it as a learner's mistake, not as a variety."}]},
      {"id": "mexico-chat", "kc": "kt:es-perfecto-vs-indefinido", "scene": "你和墨西哥城的朋友在手机上随便聊天。", "sceneEn": "You are chatting casually on your phone with a friend in Mexico City.", "items": [
        {"t": "¿Qué hiciste hoy?", "ans": ["best"], "react": "朋友自己就这样问。", "reactEn": "This is how your friend would ask it."},
        {"t": "¿Qué has hecho hoy?", "ans": ["ok"], "react": "完全能懂；听起来像西班牙人说的。", "reactEn": "Perfectly clear; it sounds like Spain."},
        {"t": "Hoy comí con mis compañeros y después fui al gimnasio.", "ans": ["best"], "react": "很自然。", "reactEn": "Natural."},
        {"t": "Ayer he ido al cine con mi hermana.", "ans": ["error"], "react": "这是错误，不是西班牙的说法。", "reactEn": "A mistake, not the Spanish way of saying it."}]},
      {"id": "buenosaires-noticia", "kc": "kt:es-perfecto-vs-indefinido", "scene": "布宜诺斯艾利斯的一家报纸要发一条正式的新闻。", "sceneEn": "A newspaper in Buenos Aires is publishing a formal news item.", "items": [
        {"t": "La ministra llegó esta mañana a la ciudad.", "ans": ["best"], "react": "当地的正式写法。简单过去时一样可以很正式。", "reactEn": "Standard formal writing there. The preterite can be just as formal."},
        {"t": "La ministra ha llegado esta mañana a la ciudad.", "ans": ["ok"], "react": "能懂，但读者觉得这是西班牙的写法，不是“更正式”。", "reactEn": "Understood, but readers see Spanish usage in it, not something “more formal”."},
        {"t": "La ministra ha llegado ayer a la ciudad.", "ans": ["error"], "react": "ayer 配现在完成时：这里按错误处理。", "reactEn": "ayer with the present perfect: treated as a mistake here."}]},
      {"id": "madrid-bar", "kc": "kt:es-perfecto-vs-indefinido", "scene": "你在马德里的酒吧里和朋友随便聊天。", "sceneEn": "You are chatting casually with a friend in a bar in Madrid.", "items": [
        {"t": "Hoy he dormido muy mal.", "ans": ["best"], "react": "很自然的日常说法。现在完成时一样可以很随意。", "reactEn": "Natural everyday speech. The present perfect can be just as casual."},
        {"t": "Hoy dormí muy mal.", "ans": ["ok"], "react": "能懂，听得出不是马德里的习惯。", "reactEn": "Understood; it just does not sound like Madrid."},
        {"t": "El sábado pasado dormí en casa de mis abuelos.", "ans": ["best"], "react": "el sábado pasado 已经结束：用简单过去时，很自然。", "reactEn": "el sábado pasado is over: the preterite, and natural."}]}
    ],
    "keep": [
      {"id": "dia-madrid", "kc": "kt:es-perfecto-vs-indefinido", "kind": "slots",
       "task": "马德里的 Lucía 讲她的一天。每个空选她会用的形式（半岛标准用法）。注意：不是每个空都用同一种时态。", "taskEn": "Lucía, from Madrid, tells you about her day. Choose the form she would use in each gap (Peninsular standard). Careful: not every gap takes the same tense.",
       "parts": ["Hoy ", {"id": "m1", "opts": ["me levanté", "me he levantado"], "ans": "me he levantado", "why": "hoy 还没过完：半岛标准用法用现在完成时。", "whyEn": "hoy is not over yet: present perfect in the Peninsular standard."},
         " a las siete. Esta mañana ", {"id": "m2", "opts": ["he ido", "fui"], "ans": "he ido", "why": "esta mañana 还在今天之内：现在完成时。", "whyEn": "esta mañana is still part of today: present perfect."},
         " al trabajo en metro y ", {"id": "m3", "opts": ["comí", "he comido"], "ans": "he comido", "why": "说的还是今天的事：现在完成时。", "whyEn": "Still about today: present perfect."},
         " con una compañera. Ayer ", {"id": "m4", "opts": ["he cenado", "cené"], "ans": "cené", "one2many": true, "why": "ayer 已经结束：在西班牙也用简单过去时。把所有动词都换成现在完成时就错了。", "whyEn": "ayer is finished: the preterite in Spain too. Turning every verb into the present perfect would be wrong."},
         " con mis padres y el sábado pasado ", {"id": "m5", "opts": ["fuimos", "hemos ido"], "ans": "fuimos", "one2many": true, "why": "el sábado pasado 已经结束：简单过去时。", "whyEn": "el sábado pasado is finished: preterite."},
         " al cine."]},
      {"id": "dia-mexico", "kc": "kt:es-perfecto-vs-indefinido", "kind": "slots",
       "task": "墨西哥城的 Diego 讲同样的一天。每个空选他会用的形式。", "taskEn": "Diego, from Mexico City, tells you about the same kind of day. Choose the form he would use in each gap.",
       "parts": ["Hoy ", {"id": "x1", "opts": ["me he levantado", "me levanté"], "ans": "me levanté", "why": "在墨西哥，今天已经做完的事通常用简单过去时。", "whyEn": "In Mexico, completed events are normally in the preterite, even today's."},
         " a las seis. Esta mañana ", {"id": "x2", "opts": ["tomé", "he tomado"], "ans": "tomé", "why": "今天上午做完的事：简单过去时。", "whyEn": "Completed this morning: preterite."},
         " el metro y ", {"id": "x3", "opts": ["he llegado", "llegué"], "ans": "llegué", "why": "今天做完的事：简单过去时。", "whyEn": "Completed today: preterite."},
         " tarde a la oficina. Ayer ", {"id": "x4", "opts": ["cené", "he cenado"], "ans": "cené", "one2many": true, "why": "ayer 配简单过去时：这一处两边一样。", "whyEn": "ayer with the preterite: here both sides agree."},
         " con mis primos."]}
    ]
  }, {
    "id": "palabras", "label": "用词：móvil／celular", "labelEn": "Words: móvil / celular", "kcs": ["kt:es-lex-media-tech", "kt:es-fn-attention-getters", "kt:es-soc-variety-awareness", "kt:es-lex-food-drink", "kt:es-lex-transport-travel"],
    "varieties": [{"id": "es", "label": "西班牙", "labelEn": "Spain"}, {"id": "am", "label": "拉丁美洲", "labelEn": "Latin America"}],
    "cards": [
      {"id": "movil-es", "g": "movil", "t": "Te llamo luego al móvil.", "v": "es", "key": "móvil", "kc": "kt:es-lex-media-tech"},
      {"id": "movil-am", "g": "movil", "t": "Te llamo luego al celular.", "v": "am", "key": "celular", "kc": "kt:es-lex-media-tech"},
      {"id": "ordenador-es", "g": "ordenador", "t": "Mi ordenador es muy lento.", "v": "es", "key": "ordenador", "kc": "kt:es-lex-media-tech"},
      {"id": "ordenador-am", "g": "ordenador", "t": "Mi computadora es muy lenta.", "v": "am", "key": "computadora", "kc": "kt:es-lex-media-tech"},
      {"id": "mando-es", "g": "mando", "t": "¿Dónde está el mando de la tele?", "v": "es", "key": "mando", "kc": "kt:es-lex-media-tech"},
      {"id": "mando-am", "g": "mando", "t": "¿Dónde está el control remoto de la tele?", "v": "am", "key": "control remoto", "kc": "kt:es-lex-media-tech"},
      {"id": "wifi-common", "g": "movil", "t": "¿Cuál es la contraseña del wifi?", "v": "common", "key": "", "kc": "kt:es-lex-media-tech", "note": "没有任何变体标记，各地通用。", "noteEn": "No variety marker at all; used everywhere."},
      {"id": "noticias-common", "g": "mando", "t": "Por la noche veo las noticias.", "v": "common", "key": "", "kc": "kt:es-lex-media-tech", "note": "各地通用。", "noteEn": "Used everywhere."},
      {"id": "muerto-err", "g": "movil", "t": "Mi teléfono está muerto.", "v": "error", "key": "está muerto", "kc": "kt:es-lex-media-tech", "note": "照搬英语 my phone is dead。西班牙语说 Mi teléfono no tiene batería。", "noteEn": "Copied from English “my phone is dead”. Spanish says Mi teléfono no tiene batería."},
      {"id": "diga-es", "g": "telefono", "t": "Suena el teléfono. —¿Diga?", "v": "es", "key": "¿Diga?", "kc": "kt:es-fn-attention-getters", "note": "西班牙接电话的说法，也说 ¿Dígame?", "noteEn": "How the phone is answered in Spain; also ¿Dígame?"},
      {"id": "alo-am", "g": "telefono", "t": "Suena el teléfono. —¿Aló?", "v": "am", "key": "¿Aló?", "kc": "kt:es-fn-attention-getters", "note": "拉丁美洲很多国家这样接电话。", "noteEn": "How the phone is answered in much of Latin America."},
      {"id": "bueno-am", "g": "telefono", "t": "Suena el teléfono. —¿Bueno?", "v": "am", "key": "¿Bueno?", "kc": "kt:es-fn-attention-getters", "note": "墨西哥接电话的说法。", "noteEn": "How the phone is answered in Mexico."},
      {"id": "si-common", "g": "telefono", "t": "Suena el teléfono. —¿Sí?", "v": "common", "key": "¿Sí?", "kc": "kt:es-fn-attention-getters", "note": "各地都可以这样接电话。", "noteEn": "A way to answer the phone everywhere."},
      {"id": "vosotros-es", "g": "vosotros", "t": "Chicos, ¿vosotros sois de aquí?", "v": "es", "key": "vosotros sois", "kc": "kt:es-soc-variety-awareness", "note": "对几个朋友说话：西班牙大部分地区用 vosotros。", "noteEn": "Talking to several friends: most of Spain uses vosotros."},
      {"id": "ustedes-am", "g": "vosotros", "t": "Chicos, ¿ustedes son de aquí?", "v": "am", "key": "ustedes son", "kc": "kt:es-soc-variety-awareness", "note": "拉丁美洲对朋友也用 ustedes；在西班牙大部分地区，ustedes 只用于客气的场合。", "noteEn": "Latin America uses ustedes with friends too; in most of Spain ustedes is kept for formal address."},
      {"id": "vosotros-err", "g": "vosotros", "t": "Chicos, ¿vosotros son de aquí?", "v": "error", "key": "vosotros son", "kc": "kt:es-soc-variety-awareness", "note": "错误：vosotros 配 sois，ustedes 配 son，不能各取一半。", "noteEn": "Mistake: vosotros goes with sois and ustedes with son; you cannot take half of each."},
      {"id": "zumo-es", "g": "zumo", "t": "Un zumo de naranja, por favor.", "v": "es", "key": "zumo", "kc": "kt:es-lex-food-drink"},
      {"id": "zumo-am", "g": "zumo", "t": "Un jugo de naranja, por favor.", "v": "am", "key": "jugo", "kc": "kt:es-lex-food-drink"},
      {"id": "patata-es", "g": "patata", "t": "Quiero pollo con patatas.", "v": "es", "key": "patatas", "kc": "kt:es-lex-food-drink"},
      {"id": "patata-am", "g": "patata", "t": "Quiero pollo con papas.", "v": "am", "key": "papas", "kc": "kt:es-lex-food-drink", "note": "西班牙的加那利群岛和安达卢西亚一部分地区也说 papas。", "noteEn": "papas is also said in the Canary Islands and parts of Andalusia."},
      {"id": "billete-es", "g": "billete", "t": "Necesito un billete de ida y vuelta.", "v": "es", "key": "billete", "kc": "kt:es-lex-transport-travel"},
      {"id": "billete-am", "g": "billete", "t": "Necesito un boleto de ida y vuelta.", "v": "am", "key": "boleto", "kc": "kt:es-lex-transport-travel"},
      {"id": "metro-common", "g": "billete", "t": "Voy a la estación en metro.", "v": "common", "key": "", "kc": "kt:es-lex-transport-travel", "note": "各地通用。", "noteEn": "Used everywhere."}
    ],
    "settings": [
      {"id": "mx-mensaje", "kc": "kt:es-lex-media-tech", "scene": "你给墨西哥城的朋友发一条随意的消息。", "sceneEn": "You are sending a casual message to a friend in Mexico City.", "items": [
        {"t": "¿Me pasas tu número de celular?", "ans": ["best"], "react": "朋友自己就这样说。", "reactEn": "This is what your friend would say."},
        {"t": "¿Me pasas tu número de móvil?", "ans": ["ok"], "react": "完全能懂，听得出是西班牙的说法。", "reactEn": "Perfectly clear; it sounds like Spain."},
        {"t": "Dejé el celular al lado del ordenador.", "ans": ["odd"], "react": "一句话里一个拉美的词、一个西班牙的词，显得不统一。", "reactEn": "One Latin American word and one Peninsular word in the same sentence: an inconsistent mix."},
        {"t": "Mi teléfono está muerto.", "ans": ["error"], "react": "对方会愣一下：这是照搬英语的说法，不是变体。", "reactEn": "Your friend hesitates: this is copied from English, not a variety."}]},
      {"id": "madrid-tienda", "kc": "kt:es-lex-media-tech", "scene": "马德里的一家电脑店给顾客写一份正式的通知。", "sceneEn": "A computer shop in Madrid is writing a formal notice for its customers.", "items": [
        {"t": "Reparamos ordenadores y móviles en 24 horas.", "ans": ["best"], "react": "当地的标准说法。", "reactEn": "The standard wording there."},
        {"t": "Reparamos computadoras y celulares en 24 horas.", "ans": ["ok"], "react": "能懂，但顾客会觉得这是拉丁美洲的说法；它并不是“不正式”。", "reactEn": "Understood, but customers hear Latin American wording; it is not “less formal”."},
        {"t": "Reparamos ordenadores y celulares en 24 horas.", "ans": ["odd"], "react": "两种说法混在一份通知里，看起来不仔细。", "reactEn": "Two varieties mixed in one notice look careless."}]},
      {"id": "bogota-banco", "kc": "kt:es-lex-media-tech", "scene": "波哥大的一家银行给客户发正式通知。", "sceneEn": "A bank in Bogotá is sending its customers a formal notice.", "items": [
        {"t": "Descargue la aplicación en su celular.", "ans": ["best"], "react": "当地的正式写法。拉丁美洲的用词一样可以很正式。", "reactEn": "Standard formal writing there. Latin American words can be just as formal."},
        {"t": "Descargue la aplicación en su móvil.", "ans": ["ok"], "react": "能懂，但读者觉得这是西班牙的说法，不是“更正式”。", "reactEn": "Understood, but readers hear Spain in it, not something “more formal”."},
        {"t": "Escriba su contraseña y pulse «Entrar».", "ans": ["best"], "react": "没有变体标记，各地通用。", "reactEn": "No variety marker; fine everywhere."}]},
      {"id": "madrid-telefono", "kc": "kt:es-fn-attention-getters", "scene": "你住在马德里，家里的电话响了，你接起来。", "sceneEn": "You live in Madrid; the phone rings at home and you pick it up.", "items": [
        {"t": "¿Diga?", "ans": ["best"], "react": "西班牙最平常的接电话方式。", "reactEn": "The most ordinary way to answer in Spain."},
        {"t": "¿Sí?", "ans": ["best", "ok"], "react": "也很自然，各地都这样说。", "reactEn": "Also natural; said everywhere."},
        {"t": "¿Aló?", "ans": ["ok"], "react": "对方能懂，会猜你是从拉丁美洲来的。", "reactEn": "The caller understands and guesses you are from Latin America."},
        {"t": "¿Bueno?", "ans": ["ok", "odd"], "react": "在墨西哥很平常；在西班牙对方可能愣一下，不知道你在回答什么。", "reactEn": "Ordinary in Mexico; in Spain the caller may hesitate, unsure what you are replying to."}]},
      {"id": "amigos-espana", "kc": "kt:es-soc-variety-awareness", "scene": "你在马德里，和两个同龄的西班牙朋友说话。", "sceneEn": "You are in Madrid, talking to two Spanish friends of your own age.", "items": [
        {"t": "¿Vosotros venís a la fiesta?", "ans": ["best"], "react": "很自然。", "reactEn": "Natural."},
        {"t": "¿Ustedes vienen a la fiesta?", "ans": ["ok", "odd"], "react": "能懂。在西班牙大部分地区 ustedes 是客气的说法，朋友会觉得你突然很见外，或者猜你是在拉丁美洲学的西班牙语。", "reactEn": "Understood. In most of Spain ustedes is the formal form, so friends find it oddly distant, or guess you learned your Spanish in Latin America."},
        {"t": "¿Vosotros vienen a la fiesta?", "ans": ["error"], "react": "这是错误：代词和动词形式对不上。", "reactEn": "A mistake: the pronoun and the verb form do not match."}]}
    ],
    "keep": [
      {"id": "para-mexico", "kc": "kt:es-lex-media-tech", "kind": "rewrite", "target": "am", "need": 4,
       "task": "这条消息要发给墨西哥的朋友。把用词都换成拉丁美洲的说法：每个地方换成对应的词，不要删掉。", "taskEn": "This message is going to a friend in Mexico. Change the words to their Latin American counterparts: replace each one, do not delete it.",
       "text": "Mañana te llamo al móvil. Mi ordenador no funciona y no puedo mandar correos. Por la tarde compro los billetes de tren y llevo zumo de naranja para el viaje."},
      {"id": "para-espana", "kc": "kt:es-lex-media-tech", "kind": "rewrite", "target": "es", "need": 4,
       "task": "这条消息要发给西班牙的朋友。把用词都换成西班牙的说法：每个地方换成对应的词，不要删掉。", "taskEn": "This message is going to a friend in Spain. Change the words to their Peninsular counterparts: replace each one, do not delete it.",
       "text": "¿Tienes el celular cargado? Mi computadora está en casa de Ana. Mañana compro los boletos de autobús y un jugo de manzana para ti."}
    ],
    "markers": {
      "es": ["\\bm[oó]vil(es)?\\b", "\\bordenador(es)?\\b", "\\bbilletes?\\b", "\\bzumos?\\b", "\\bpatatas?\\b", "\\bmandos?\\b"],
      "am": ["\\bcelular(es)?\\b", "\\bcomputadoras?\\b", "\\bboletos?\\b", "\\bjugos?\\b", "\\bcontrol(es)? remotos?\\b"]
    }
  }],
  "review": [
    "tiempos：Hoy he comido 归为“西班牙（半岛标准）”；加那利群岛、加利西亚、阿斯图里亚斯的说法接近拉丁美洲（Hoy comí），卡片上没有体现",
    "tiempos：Ayer he comido、ha llegado ayer 按课程知识点判为错误；玻利维亚、秘鲁和阿根廷西北部的口语里有这种用法，没有放进说明",
    "tiempos：Esta semana hemos tenido／tuvimos dos exámenes 这一对：拉丁美洲在“这个星期还没过完”时也有人用现在完成时",
    "tiempos：Nunca he estado en Chile 判为各地通用；拉丁美洲也说 Nunca estuve en Chile，没有放进练习",
    "tiempos：墨西哥的现在完成时多表示延续到现在的情况（He vivido aquí diez años），这一点没有做成题",
    "palabras：coche／carro／auto 没有放进练习：墨西哥也常说 coche，三个词的分布不是“西班牙对拉丁美洲”",
    "palabras：el portátil（西班牙）／la laptop（拉丁美洲，阴阳性各地不同）没有放进练习",
    "palabras：el mando（a distancia）／el control remoto 这一对请确认；拉丁美洲口语也只说 el control",
    "palabras：billete 在拉丁美洲指纸币，改写检查里一律按西班牙的“车票”计数；papas 没有列入改写检查的标记（和 papá、el papa 容易混）",
    "palabras：el computador（智利、哥伦比亚）没有收；computadora 以外的说法页面不认",
    "palabras：¿Aló? 的分布（哥伦比亚、秘鲁、智利、委内瑞拉等）；阿根廷、乌拉圭多说 ¿Hola?，没有放进练习",
    "palabras：¿Ustedes vienen a la fiesta? 在马德里对朋友说判为“也可以”或“不得体”；安达卢西亚西部和加那利群岛对朋友也用 ustedes",
    "palabras：autobús／camión／colectivo／guagua、tortilla（西班牙／墨西哥）、comida／almuerzo 没有放进练习",
    "seseo、yeísmo、voseo 需要真人录音或更多篇幅，这个包没有做"
  ],
  "reviewEn": [
    "tiempos: Hoy he comido is filed under “Spain (Peninsular standard)”; the Canary Islands, Galicia and Asturias are closer to Latin America (Hoy comí), which the cards do not show",
    "tiempos: Ayer he comido and ha llegado ayer are scored as mistakes, following the course KC; spoken Bolivian, Peruvian and north-west Argentine Spanish has this use, which the notes do not mention",
    "tiempos: the pair Esta semana hemos tenido / tuvimos dos exámenes: some Latin American speakers also use the perfect while the week is still running",
    "tiempos: Nunca he estado en Chile is scored as common; Latin America also says Nunca estuve en Chile, which is not in the drills",
    "tiempos: the Mexican perfect for situations continuing up to now (He vivido aquí diez años) is not drilled",
    "palabras: coche / carro / auto is left out: coche is common in Mexico too, so the three words do not split as Spain versus Latin America",
    "palabras: el portátil (Spain) / la laptop (Latin America, gender varies) is left out",
    "palabras: please confirm the pair el mando (a distancia) / el control remoto; spoken Latin American Spanish also says just el control",
    "palabras: billete means a banknote in Latin America; the rewrite check always counts it as the Peninsular word for a ticket. papas is not a rewrite marker (too close to papá and el papa)",
    "palabras: el computador (Chile, Colombia) is not listed; the page recognises computadora only",
    "palabras: where ¿Aló? is used (Colombia, Peru, Chile, Venezuela and others); Argentina and Uruguay mostly say ¿Hola?, which is not in the drills",
    "palabras: ¿Ustedes vienen a la fiesta? to friends in Madrid is scored as “also fine” or “out of place”; western Andalusia and the Canary Islands use ustedes with friends too",
    "palabras: autobús / camión / colectivo / guagua, tortilla (Spain / Mexico) and comida / almuerzo are not in the drills",
    "seseo, yeísmo and voseo need human recordings or more room; this pack does not cover them"
  ]
};
