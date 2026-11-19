/* Data pack for blocks/repair-and-backchannel.html (prim:repair-and-backchannel): repair-and-backchannel-es.
 * Format: see the header of data/repair-and-backchannel.js. Two additions used here:
 *   types.pause     the speaker stops and waits for a reaction (resolved by the "show you are listening" move)
 *   dialogue.phrases {<move>: [...]}   a conversation's own phrase bank (tú forms with a friend); the pack-level
 *                   bank uses usted. Moves a conversation does not list fall back to the pack-level bank.
 * Peninsular-neutral Spanish. All lines are original; people, places and businesses are fictional.
 * No child conversation: the page hides the child switch for this pack.
 */
KT_DATA["repair-and-backchannel-es"] = {
  "id": "repair-and-backchannel-es", "lang": "es", "speech": "es-ES",
  "title": "会话修复与接应（西班牙语）", "titleEn": "Repair and backchannel (Spanish)",
  "subtitle": "对话里没听懂、要想一想、要插话的时候，当场用一句得体的话处理；朋友讲故事停下来等你时，要有反应；也练反过来听：对方的 ajá、ya 不等于答应。", "subtitleEn": "When you lose track, need a moment or have to break in, deal with it on the spot with a polite line; when a friend telling a story stops and waits, react; and listen the other way round: their ajá or ya is not a yes.",
  "voiceNote": "对方的话由浏览器合成语音读出（es-ES），一个人、安静的环境；“说得太快”是把语速调快。这里听得懂，不等于在真实的嘈杂环境里也听得懂。浏览器没有西班牙语语音时只能看文字。", "voiceNoteEn": "The other person's lines are read by browser speech synthesis (es-ES): one voice, no noise; “too fast” means a faster speech rate. Following it here does not mean you will in a noisy real place. If the browser has no Spanish voice, only the text is available.",
  "ackNote": "Ajá、Sí, sí、Ya 常常只表示“我在听”。把它们当成答应，就会以为别人同意了其实没同意的事。真正的答应通常会说出具体内容（Vale, a las diez）；委婉的拒绝常用 es que… 引出理由。", "ackNoteEn": "Ajá, Sí, sí and Ya often only mean “I'm listening”. Taking them as a yes leads you to think people agreed to things they did not. A real yes usually repeats the plan (Vale, a las diez); a gentle no often brings in a reason with es que…",
  "ordinaryReply": "Sí, claro. Como decía…",
  "types": {
    "fast": {"name": "说得太快", "nameEn": "Too fast"},
    "word": {"name": "不认识的词", "nameEn": "An unknown word"},
    "number": {"name": "数字或关键信息，要复述确认", "nameEn": "A number or key detail to check back"},
    "think": {"name": "对方等你回答，你需要想一想", "nameEn": "They wait for your answer and you need a moment"},
    "offtopic": {"name": "话题跑偏了", "nameEn": "The talk has drifted"},
    "pause": {"name": "对方停下来，等你有个反应", "nameEn": "They stop and wait for you to react"},
    "none": {"name": "看起来有麻烦，其实不用打断", "nameEn": "Looks like trouble, but needs no repair"}
  },
  "phrases": {
    "repeat": [
      {"text": "Perdón, ¿puede repetir, por favor?", "ok": true},
      {"text": "¿Cómo? ¿Puede repetirlo, por favor?", "ok": true},
      {"text": "Repita.", "ok": false, "why": "光说 Repita 像在下命令，对陌生人很生硬。", "whyEn": "Repita on its own is a bare order; it sounds blunt to a stranger."}
    ],
    "slow": [
      {"text": "Más despacio, por favor.", "ok": true},
      {"text": "Perdón, ¿puede hablar más despacio, por favor?", "ok": true},
      {"text": "Usted habla muy rápido.", "ok": false, "why": "听起来像在批评对方，而不是请对方帮忙。", "whyEn": "It sounds like criticism, not a request for help."}
    ],
    "word": [
      {"text": "Perdón, ¿qué significa «{w}»?", "ok": true},
      {"text": "Perdón, ¿qué quiere decir «{w}»?", "ok": true},
      {"text": "¿Qué es significa «{w}»?", "ok": false, "why": "形式不对：应该说 ¿Qué significa…?，不加 es。", "whyEn": "Wrong form: it should be ¿Qué significa…?, without es."}
    ],
    "confirm": [
      {"text": "Entonces, ¿quiere decir que…?", "ok": true}
    ],
    "backchannel": [
      {"text": "Sí, sí.", "ok": true}, {"text": "Ajá.", "ok": true}, {"text": "Claro.", "ok": true}
    ],
    "time": [
      {"text": "Pues… a ver…", "ok": true},
      {"text": "A ver… un momento, por favor…", "ok": true},
      {"text": "Espere.", "ok": false, "why": "光说 Espere 像命令；加上 un momento, por favor 就好多了。", "whyEn": "Espere on its own is an order; un momento, por favor softens it."}
    ],
    "interrupt": [
      {"text": "Perdone que le interrumpa, pero {x}", "ok": true},
      {"text": "Perdón, una cosa: {x}", "ok": true},
      {"text": "¡Cállese! {x}", "ok": false, "why": "叫对方闭嘴，非常不礼貌。", "whyEn": "This tells the person to be quiet; it is very rude."}
    ],
    "back": [
      {"text": "Bueno, volviendo a {x}…", "ok": true},
      {"text": "Perdón, volviendo a {x}…", "ok": true},
      {"text": "Eso no me interesa.", "ok": false, "why": "太直接，对方会觉得被呛了一下。", "whyEn": "Too blunt; it feels like a put-down."}
    ]
  },
  "dialogues": [
    {
      "id": "centro-salud", "title": "在社区医疗中心预约看病", "titleEn": "Making an appointment at the health centre",
      "kcs": ["kt:es-str-repair-basic", "kt:es-act-spoken-interaction-a2"],
      "role": {"me": "刚搬来的居民，想约医生", "meEn": "A new resident who wants to see a doctor",
               "other": "医疗中心前台的工作人员（互称 usted）", "otherEn": "The receptionist at the health centre (you use usted with each other)", "otherShort": "前台", "otherShortEn": "Receptionist",
               "goal": "约好时间，弄清要带什么、去哪个诊室", "goalEn": "Fix the appointment and find out what to bring and which room to go to"},
      "lines": [
        {"o": "Buenos días. ¿En qué puedo ayudarle?"},
        {"m": "Buenos días. Quería pedir cita con la doctora Ruiz."},
        {"o": "Muy bien. Tengo un hueco el jueves a las diez menos veinte o el viernes a las cinco y media.",
         "mo": {"id": "m1", "type": "fast", "rate": 1.5, "ok": ["repeat", "slow"],
                "miss": "你没听清两个时间，随口答了一个，结果约在了你要上班的时候。", "missEn": "You did not catch the two times, picked one blindly and ended up with a slot when you are at work.",
                "why": "说得太快、没听清时间：请对方再说一遍或者说慢一点。", "whyEn": "Too fast to catch the times: ask them to repeat or to slow down.",
                "partner": "这一句说得很快", "partnerEn": "Say this line fast"}},
        {"m": "El jueves me va bien."},
        {"o": "Perfecto. ¿Me deja su tarjeta sanitaria?",
         "mo": {"id": "m2", "type": "word", "word": "tarjeta sanitaria", "ok": ["word"],
                "reply": {"word": "Es la tarjeta del sistema de salud: lleva su nombre y un número. La necesitamos para darle la cita."},
                "miss": "你不知道 tarjeta sanitaria 是什么，递了一张银行卡，对方只好再解释一遍。", "missEn": "You did not know what a tarjeta sanitaria was and handed over a bank card, so she had to start again.",
                "why": "不认识的词，请对方再说一遍没用，要问这个词。", "whyEn": "With an unknown word, hearing it again does not help: ask about the word.",
                "partner": "说到 tarjeta sanitaria 时不解释，等对方问", "partnerEn": "Do not explain tarjeta sanitaria; wait to be asked"}},
        {"o": "La consulta está en la planta baja. O sea, aquí abajo, al final del pasillo.",
         "mo": {"id": "m3", "type": "none", "word": "planta baja", "over": "Sí, como decía: aquí abajo, al final del pasillo.",
                "why": "planta baja 对方马上用 o sea 解释了，不用打断。", "whyEn": "She explains planta baja straight away with o sea; no need to interrupt.",
                "partner": "说完生词马上自己解释", "partnerEn": "Explain the new word yourself straight away"}},
        {"o": "Es la consulta trece.",
         "mo": {"id": "m4", "type": "number", "ok": ["confirm"],
                "confirm": [
                  {"text": "Perdón, ¿ha dicho trece o tres?", "ok": true, "reply": "Trece. Uno, tres."},
                  {"text": "Entonces, la consulta trece, ¿verdad?", "ok": true, "reply": "Eso es, la trece."},
                  {"text": "Entonces, la consulta tres, ¿verdad?", "ok": false, "reply": "No, la trece. Uno, tres.", "why": "复述里的数字错了，对方马上纠正：这正是复述确认的用处。", "whyEn": "Your check-back had the wrong number and she corrected it at once: that is exactly what checking back is for."}
                ],
                "miss": "星期四你在三号诊室门口等了半天，错过了叫号。", "missEn": "On Thursday you waited outside room three and missed your turn.",
                "why": "tres 和 trece 很容易听混：听到数字就复述一遍确认。", "whyEn": "Tres and trece are easy to mix up: check numbers by saying them back.",
                "partner": "trece 说得含糊一点", "partnerEn": "Say trece a little unclearly"}},
        {"m": "Gracias. ¿Tengo que traer algo más?"},
        {"n": "你还没想好星期一和星期二哪天有空。", "nEn": "You are not sure yet whether you are free on Monday or on Tuesday."},
        {"o": "No, nada más. Una cosa: para los análisis, ¿prefiere venir el lunes o el martes?",
         "mo": {"id": "m5", "type": "think", "ok": ["time"], "reply": {"time": "Sí, sí, sin prisa."},
                "miss": "你半天没出声，对方以为你没听懂，又问了一遍，后面排队的人开始着急。", "missEn": "You said nothing for a long time; she thought you had not understood and asked again, and the queue got restless.",
                "why": "需要想一想时，说一句 Pues… a ver… 占住话轮，不要沉默。", "whyEn": "When you need a moment, hold the turn with Pues… a ver… rather than going silent.",
                "partner": "问完以后安静地等", "partnerEn": "Ask, then wait quietly"}},
        {"m": "El martes, por favor."},
        {"o": "Muy bien. Pues hasta el jueves."}
      ]
    },
    {
      "id": "anecdota-amiga", "title": "朋友讲昨天的事，再约星期六", "titleEn": "A friend tells you what happened, then you fix Saturday",
      "kcs": ["kt:es-act-narrative", "kt:es-str-backchannel", "kt:es-act-spoken-interaction-a2"],
      "role": {"me": "Marta 的朋友（互称 tú）", "meEn": "Marta's friend (you use tú with each other)",
               "other": "朋友 Marta", "otherEn": "Your friend Marta", "otherShort": "Marta", "otherShortEn": "Marta",
               "goal": "听她把事情讲完并有所反应；离开前约好星期六看电影的时间", "goalEn": "Follow her story and react to it; before you leave, fix the time for the cinema on Saturday"},
      "phrases": {
        "repeat": [
          {"text": "Perdona, ¿puedes repetir?", "ok": true},
          {"text": "¿Cómo? ¿Puedes repetirlo, por favor?", "ok": true}
        ],
        "slow": [
          {"text": "Más despacio, por favor.", "ok": true},
          {"text": "Perdona, ¿puedes hablar más despacio?", "ok": true}
        ],
        "word": [
          {"text": "Perdona, ¿qué significa «{w}»?", "ok": true},
          {"text": "¿Qué quiere decir «{w}»?", "ok": true},
          {"text": "¿Qué es significa «{w}»?", "ok": false, "why": "形式不对：应该说 ¿Qué significa…?，不加 es。", "whyEn": "Wrong form: it should be ¿Qué significa…?, without es."}
        ],
        "confirm": [
          {"text": "Entonces, ¿quieres decir que…?", "ok": true}
        ],
        "backchannel": [
          {"text": "¿De verdad?", "ok": true}, {"text": "¡No me digas!", "ok": true}, {"text": "¿Sí? ¿Y entonces?", "ok": true}
        ],
        "time": [
          {"text": "Pues… a ver…", "ok": true},
          {"text": "A ver, déjame pensar…", "ok": true}
        ],
        "interrupt": [
          {"text": "Perdona que te interrumpa, pero {x}", "ok": true},
          {"text": "Perdona, una cosa: {x}", "ok": true},
          {"text": "¡Cállate! {x}", "ok": false, "why": "叫朋友闭嘴，很不礼貌。", "whyEn": "This tells your friend to shut up; it is rude."}
        ],
        "back": [
          {"text": "Bueno, volviendo a {x}…", "ok": true},
          {"text": "Perdona, volviendo a {x}…", "ok": true},
          {"text": "Eso no me interesa.", "ok": false, "why": "太直接，朋友会觉得被呛了一下。", "whyEn": "Too blunt; your friend will feel put down."}
        ]
      },
      "lines": [
        {"n": "你和 Marta 在咖啡馆。你们还没约好星期六几点去看电影。", "nEn": "You and Marta are in a café. You have not yet fixed what time to meet for the cinema on Saturday."},
        {"o": "¿Sabes qué me pasó ayer?"},
        {"m": "No. ¿Qué pasó?"},
        {"o": "Estaba en el mercado, comprando fruta, y de repente vi a mi primera jefa. ¡Veinte años después!",
         "mo": {"id": "m1", "type": "pause", "ok": ["backchannel"], "reply": {"backchannel": "¡Sí, sí! Y me reconoció enseguida."},
                "miss": "Marta 停下来看着你，你没有反应；她以为你不感兴趣，故事草草讲完了。", "missEn": "Marta stopped and looked at you, and you did not react; she took it that you were not interested and cut the story short.",
                "why": "讲故事的人停下来，是在等听的人有个反应：¿De verdad?、¡No me digas!、¿Y entonces?。一直不出声，对方可能以为你不感兴趣。", "whyEn": "A storyteller who stops is waiting for the listener to react: ¿De verdad?, ¡No me digas!, ¿Y entonces? If you stay silent, they may think you are not interested.",
                "partner": "说完停下来，看着对方，等一个反应", "partnerEn": "Stop after this line, look at your partner and wait for a reaction"}},
        {"o": "Y me dijo que ahora tiene una frutería allí mismo. Una frutería es una tienda de fruta, ya sabes.",
         "mo": {"id": "m2", "type": "none", "word": "frutería", "over": "Sí, eso: una tienda de fruta.",
                "why": "frutería 她自己马上解释了，不用问，接着听就行。", "whyEn": "She explains frutería herself straight away; no need to ask, just keep listening.",
                "partner": "说完生词马上自己解释", "partnerEn": "Explain the new word yourself straight away"}},
        {"o": "Total, que al final me regaló un kilo de nísperos.",
         "mo": {"id": "m3", "type": "word", "word": "nísperos", "ok": ["word"],
                "reply": {"word": "Los nísperos son una fruta pequeña, de color naranja y muy dulce."},
                "miss": "你不知道 nísperos 是什么。后来 Marta 问你要不要带几个回家，你不知道该怎么回答。", "missEn": "You never found out what nísperos were. Later Marta asked whether you wanted to take some home and you did not know what to say.",
                "why": "故事的结尾落在一个你不认识的词上：问这个词，再听一遍没有用。", "whyEn": "The end of the story hangs on a word you do not know: ask about the word; hearing it again does not help.",
                "partner": "说 nísperos，不解释", "partnerEn": "Say nísperos without explaining"}},
        {"n": "你得在走之前把星期六的事定下来。", "nEn": "You need to settle Saturday before you leave."},
        {"o": "Y hablando de fruta, mi abuela tenía un árbol enorme en el pueblo, y en verano íbamos todos allí, y mi primo Andrés…",
         "mo": {"id": "m4", "type": "offtopic", "ok": ["back"], "x": "lo del sábado", "reply": {"back": "¡Ay, sí, perdona! El sábado."},
                "miss": "咖啡喝完了，星期六的事还没约好。", "missEn": "The coffee was finished and Saturday was still not settled.",
                "why": "话题跑远了，而你有事要定：用 Bueno, volviendo a… 把话拉回来。", "whyEn": "The talk has drifted and you have something to settle: bring it back with Bueno, volviendo a…",
                "partner": "开始讲奶奶家的事，一直讲下去", "partnerEn": "Start talking about your grandmother's village and keep going"}},
        {"o": "A ver, la película empieza a las siete y cuarto, así que quedamos a las siete menos cuarto en la puerta del cine.",
         "mo": {"id": "m5", "type": "number", "ok": ["confirm"],
                "confirm": [
                  {"text": "Entonces, a las siete menos cuarto en la puerta del cine, ¿no?", "ok": true, "reply": "Eso es."},
                  {"text": "Perdona, ¿quedamos a las siete menos cuarto o a las siete y cuarto?", "ok": true, "reply": "Quedamos a las siete menos cuarto. La película es a las siete y cuarto."},
                  {"text": "Entonces, quedamos a las siete y cuarto, ¿no?", "ok": false, "reply": "No, no: a las siete menos cuarto. A las siete y cuarto empieza la película.", "why": "你复述成了电影开始的时间，Marta 马上纠正：这正是复述确认的用处。", "whyEn": "You said back the time the film starts, and Marta corrected it at once: that is exactly what checking back is for."}
                ],
                "miss": "你七点一刻才到，电影已经开始了。", "missEn": "You turned up at a quarter past seven and the film had already started.",
                "why": "一句话里有两个时间（y cuarto、menos cuarto），很容易记反：复述一遍确认。", "whyEn": "Two times in one sentence (y cuarto, menos cuarto) are easy to swap: check by saying them back.",
                "partner": "两个时间连着说，不停顿", "partnerEn": "Say the two times together without a pause"}},
        {"o": "¿Compro yo las entradas o las compras tú?",
         "mo": {"id": "m6", "type": "think", "ok": ["time"], "reply": {"time": "Sí, sí, piénsalo."},
                "miss": "你一直没说话，Marta 以为你不想去了。", "missEn": "You stayed silent and Marta thought you no longer wanted to go.",
                "why": "被问到又一下子答不上来时，用 Pues… a ver… 争取一点时间。", "whyEn": "When you are asked and cannot answer at once, use Pues… a ver… to gain a moment.",
                "partner": "问完以后安静地等", "partnerEn": "Ask, then wait quietly"}},
        {"m": "Las compro yo esta tarde."},
        {"o": "¡Genial! Pues nos vemos el sábado."},
        {"m": "Venga, hasta el sábado."}
      ]
    },
    {
      "id": "hostal-telefono", "title": "打电话订旅馆（第 3 步用）", "titleEn": "Phoning a guesthouse (for step 3)", "step3": true,
      "kcs": ["kt:es-str-repair-basic", "kt:es-act-spoken-interaction-a2"],
      "role": {"me": "想订星期六一晚房间的旅客", "meEn": "A traveller booking a room for Saturday night",
               "other": "Hostal Las Encinas（虚构）的前台", "otherEn": "The receptionist at Hostal Las Encinas (fictional)", "otherShort": "前台", "otherShortEn": "Receptionist",
               "goal": "订好房间，弄清价钱、地址和要先付什么", "goalEn": "Book the room and get the price, the address and what to pay in advance"},
      "lines": [
        {"o": "Hostal Las Encinas, ¿dígame?"},
        {"m": "Buenas tardes. Quería reservar una habitación para el sábado."},
        {"o": "Muy bien. Para confirmar la reserva necesitamos una señal.",
         "mo": {"id": "m1", "type": "word", "word": "señal", "ok": ["word"], "reply": {"word": "Una señal es una parte del precio que se paga antes, para guardar la habitación."},
                "miss": "你不知道 señal 是什么，没有付，星期六到了才发现房间没有留。", "missEn": "You did not know what a señal was and did not pay it; on Saturday you found the room had not been kept.",
                "why": "不认识的词要问。", "whyEn": "Ask about an unknown word.",
                "partner": "说 señal，不解释", "partnerEn": "Say señal without explaining"}},
        {"o": "Puede llegar a partir de las dos, y estamos en la calle del Río, número catorce, al lado del puente.",
         "mo": {"id": "m2", "type": "fast", "rate": 1.5, "ok": ["repeat", "slow"], "reply": {},
                "miss": "你没记下地址，到了城里找了半天。", "missEn": "You did not get the address and spent ages looking for it.",
                "why": "太快了，请对方再说一遍或说慢一点。", "whyEn": "Too fast: ask them to repeat or slow down.",
                "partner": "很快地说这一句", "partnerEn": "Say this line fast"}},
        {"o": "El desayuno está incluido: café, tostadas y zumo, en el bar de abajo.",
         "mo": {"id": "m3", "type": "none", "word": "incluido", "why": "对方自己说了早餐有什么、在哪儿吃，不用打断。", "whyEn": "They say what breakfast is and where it is served; no need to interrupt.",
                "partner": "说完马上解释", "partnerEn": "Explain at once"}},
        {"o": "Entonces son sesenta euros la noche.",
         "mo": {"id": "m4", "type": "number", "ok": ["confirm"],
                "confirm": [{"text": "Perdón, ¿sesenta o setenta?", "ok": true, "reply": "Sesenta. Seis, cero."}],
                "reply": {"confirm": "Sesenta. Seis, cero."},
                "miss": "你以为是七十欧元，带的钱和记的账都不对。", "missEn": "You thought it was seventy euros and budgeted for the wrong price.",
                "why": "价钱要复述确认：sesenta 和 setenta 很像。", "whyEn": "Check prices back: sesenta and setenta sound alike.",
                "partner": "sesenta 说得含糊一点", "partnerEn": "Say sesenta a little unclearly"}},
        {"m": "Perfecto, muchas gracias."}
      ]
    }
  ],
  "ack": [
    {"id": "es-a1", "ctx": "请朋友帮忙搬家", "ctxEn": "Asking a friend to help you move", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "¿Puedes ayudarme con la mudanza el sábado?"}, {"o": "Ajá… el sábado… es que tengo mucho trabajo este fin de semana."}],
     "answer": "refuse", "why": "Ajá 只是在听；后面的 es que… 引出的是做不到的理由。", "whyEn": "Ajá only shows they are listening; es que… brings in a reason why they cannot."},
    {"id": "es-a2", "ctx": "约朋友见面", "ctxEn": "Arranging to meet a friend", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "Entonces quedamos a las diez en la cafetería."}, {"o": "Vale, a las diez. Allí nos vemos."}],
     "answer": "agree", "why": "Vale 之后重复了时间，还说了 Allí nos vemos：这是真的答应了。", "whyEn": "After Vale they repeat the time and add Allí nos vemos: a real yes."},
    {"id": "es-a3", "ctx": "你在讲周末的计划", "ctxEn": "You are explaining a weekend plan", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "Primero vamos en autobús hasta la estación…"}, {"o": "Ajá."}, {"m": "…y luego vamos andando al museo…"}, {"o": "Sí, sí."}],
     "answer": "listen", "why": "这里的 Ajá 和 Sí, sí 是“我在听，你继续”，对方还没说去不去。", "whyEn": "Here Ajá and Sí, sí mean “I'm listening, go on”; they have not said whether they will come."},
    {"id": "es-a4", "ctx": "借自行车", "ctxEn": "Borrowing a bike", "who": "邻居", "whoEn": "Neighbour",
     "lines": [{"m": "¿Me dejas tu bici este fin de semana?"}, {"o": "Uf… pues… es que la necesita mi hermano."}],
     "answer": "refuse", "why": "没有说 no，但 es que la necesita mi hermano 是不方便借的理由。", "whyEn": "There is no “no”, but es que la necesita mi hermano is a reason why it is not possible."},
    {"id": "es-a5", "ctx": "商量请谁来", "ctxEn": "Deciding who to invite", "who": "同学", "whoEn": "Classmate",
     "lines": [{"m": "¿Invitamos también a Lucía?"}, {"o": "¡Claro que sí! Buena idea."}],
     "answer": "agree", "why": "¡Claro que sí! Buena idea 是明确的同意。", "whyEn": "¡Claro que sí! Buena idea is a clear yes."},
    {"id": "es-a6", "ctx": "你提出假期的想法", "ctxEn": "You suggest a holiday idea", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "Tengo una idea para las vacaciones: podemos ir a Lisboa en tren."}, {"o": "Ajá. ¿Y cuánto cuesta?"}],
     "answer": "listen", "why": "Ajá 之后是一个问题：对方在了解情况，还没有说去还是不去。", "whyEn": "After Ajá comes a question: they are finding out more and have not said yes or no."}
  ],
  "review": [
    "称呼：医疗中心和旅馆的对话用 usted；西班牙不少服务场合会直接用 tú，请确认教哪一种",
    "centro-salud：Quería pedir cita con la doctora Ruiz／Tengo un hueco el jueves 是否自然；tarjeta sanitaria 是西班牙的说法，其他国家叫法不同",
    "centro-salud：¿Me deja su tarjeta sanitaria? 的说法；planta baja 用 o sea 来解释是否自然",
    "centro-salud：Perdón, ¿ha dicho trece o tres?（现在完成时）对刚到 A2 的学习者是否合适",
    "生硬说法：Repita.／Usted habla muy rápido.／Espere.／¡Cállese!／Eso no me interesa. 归为生硬；¿Qué? 是否算生硬没有把握，没有放进练习",
    "anecdota-amiga：朋友之间的 ¿Qué?、Repite、Hablas muy rápido 是否算生硬没有把握，tú 的说法里没有放生硬选项（只留了 ¡Cállate! 和 Eso no me interesa）",
    "anecdota-amiga：对朋友的故事一直不出声会被理解为不感兴趣，这一条按知识点的描述写，各地、各人感受不同",
    "anecdota-amiga：Total, que al final me regaló un kilo de nísperos；Una frutería es una tienda de fruta, ya sabes 是否自然",
    "anecdota-amiga：quedamos a las siete menos cuarto（西班牙的 quedar；拉美多说 nos vemos／quedamos de vernos）",
    "hostal-telefono：señal（订金）与 anticipo、depósito；Puede llegar a partir de las dos 与 La entrada es a partir de las dos",
    "time：Pues… a ver…／A ver, déjame pensar… 用来争取时间是否自然",
    "接应语：Vale、Ya、Ya, ya、Claro、Te entiendo 是“在听”还是“同意”，随语境变化很大，没有放进第 4 步的题目（es-a2 的 Vale 后面带了时间，按答应处理）",
    "es-a1：Ajá… el sábado… es que tengo mucho trabajo 是否自然；es-a4 的 Uf… pues… 是否自然",
    "语音合成读 ¿dígame?、nísperos、Ajá 和省略号处的停顿是否正常"
  ],
  "reviewEn": [
    "Address: the health-centre and guesthouse conversations use usted; many service encounters in Spain use tú. Which should be taught?",
    "centro-salud: whether “Quería pedir cita con la doctora Ruiz” and “Tengo un hueco el jueves” sound natural; tarjeta sanitaria is the term in Spain, other countries differ",
    "centro-salud: the wording “¿Me deja su tarjeta sanitaria?”; whether glossing planta baja with o sea is natural",
    "centro-salud: whether “Perdón, ¿ha dicho trece o tres?” (present perfect) suits a learner just starting A2",
    "Blunt wordings: Repita. / Usted habla muy rápido. / Espere. / ¡Cállese! / Eso no me interesa. are classed as blunt; ¿Qué? was left out because its bluntness is uncertain",
    "anecdota-amiga: whether ¿Qué?, Repite or Hablas muy rápido are blunt between friends is uncertain, so the tú bank has no blunt options apart from ¡Cállate! and Eso no me interesa",
    "anecdota-amiga: “silence during a friend's story reads as lack of interest” follows the course description; it varies by place and person",
    "anecdota-amiga: whether “Total, que al final me regaló un kilo de nísperos” and “Una frutería es una tienda de fruta, ya sabes” sound natural",
    "anecdota-amiga: quedamos a las siete menos cuarto (quedar as used in Spain; Latin America often says nos vemos / quedamos de vernos)",
    "hostal-telefono: señal (deposit) versus anticipo, depósito; “Puede llegar a partir de las dos” versus “La entrada es a partir de las dos”",
    "time: whether “Pues… a ver…” and “A ver, déjame pensar…” are natural ways to gain time",
    "Backchannels: whether Vale, Ya, Ya, ya, Claro and Te entiendo mean “listening” or “agreed” depends heavily on context; they are not used as step-4 items (the Vale in es-a2 is followed by the time and is treated as a yes)",
    "es-a1: whether “Ajá… el sábado… es que tengo mucho trabajo” sounds natural; likewise “Uf… pues…” in es-a4",
    "Whether speech synthesis reads ¿dígame?, nísperos, Ajá and the pauses at the ellipses acceptably"
  ]
};
