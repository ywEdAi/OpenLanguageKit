/* Data pack for blocks/repair-and-backchannel.html (prim:repair-and-backchannel): repair-and-backchannel-fr.
 * Format: see the header of data/repair-and-backchannel.js. Two additions used here:
 *   types.vague     the answer is too vague to act on; resolved by the "check back" move, whose phrasings here
 *                   ask for precision (C'est-à-dire ? …) or rephrase to confirm (Si je comprends bien, … ?)
 *   dialogue.phrases {<move>: [...]}   a conversation's own phrase bank (tu forms with a classmate); the pack-level
 *                   bank uses vous. Moves a conversation does not list fall back to the pack-level bank.
 * Metropolitan French. All lines are original; people, places and businesses are fictional.
 * No child conversation: the page hides the child switch for this pack.
 */
KT_DATA["repair-and-backchannel-fr"] = {
  "id": "repair-and-backchannel-fr", "lang": "fr", "speech": "fr-FR",
  "title": "会话修复与接应（法语）", "titleEn": "Repair and backchannel (French)",
  "subtitle": "对话里没听懂、对方说得太含糊、要想一想、要插话的时候，当场用一句得体的话处理；也练反过来听：对方的 mm-hm、je vois 不等于答应。", "subtitleEn": "When you lose track, get an answer that is too vague, need a moment or have to break in, deal with it on the spot with a polite line; and listen the other way round: their mm-hm or je vois is not a yes.",
  "voiceNote": "对方的话由浏览器合成语音读出（fr-FR），一个人、安静的环境；“说得太快”是把语速调快。这里听得懂，不等于在真实的嘈杂环境里也听得懂。浏览器没有法语语音时只能看文字。", "voiceNoteEn": "The other person's lines are read by browser speech synthesis (fr-FR): one voice, no noise; “too fast” means a faster speech rate. Following it here does not mean you will in a noisy real place. If the browser has no French voice, only the text is available.",
  "ackNote": "Mm-hm、Oui、Je vois 常常只表示“我在听”。把它们当成答应，就会以为别人同意了其实没同意的事。真正的答应通常会说出具体内容（D'accord, dix heures）；委婉的拒绝常常不说 non，而是给出一个理由（ça va être compliqué…、le problème, c'est que…）。", "ackNoteEn": "Mm-hm, Oui and Je vois often only mean “I'm listening”. Taking them as a yes leads you to think people agreed to things they did not. A real yes usually repeats the plan (D'accord, dix heures); a gentle no often avoids non and gives a reason instead (ça va être compliqué…, le problème, c'est que…).",
  "ordinaryReply": "Oui, bien sûr. Comme je disais…",
  "types": {
    "fast": {"name": "说得太快", "nameEn": "Too fast"},
    "word": {"name": "不认识的词", "nameEn": "An unknown word"},
    "number": {"name": "数字或关键信息，要复述确认", "nameEn": "A number or key detail to check back"},
    "vague": {"name": "说得太含糊，要问清楚", "nameEn": "Too vague: ask for the exact detail"},
    "think": {"name": "对方等你回答，你需要想一想", "nameEn": "They wait for your answer and you need a moment"},
    "offtopic": {"name": "话题跑偏了", "nameEn": "The talk has drifted"},
    "urgent": {"name": "你有要紧的事，要插话", "nameEn": "You have something important and must break in"},
    "none": {"name": "看起来有麻烦，其实不用打断", "nameEn": "Looks like trouble, but needs no repair"}
  },
  "phrases": {
    "repeat": [
      {"text": "Pardon ? Vous pouvez répéter, s'il vous plaît ?", "ok": true},
      {"text": "Excusez-moi, vous pouvez répéter, s'il vous plaît ?", "ok": true},
      {"text": "Quoi ?", "ok": false, "why": "对陌生人说 Quoi ? 很冲；说 Pardon ? 或 Comment ?。", "whyEn": "Quoi ? is abrupt with a stranger; say Pardon ? or Comment ?"},
      {"text": "Répétez.", "ok": false, "why": "光说 Répétez 像在下命令。", "whyEn": "Répétez on its own is a bare order."}
    ],
    "slow": [
      {"text": "Plus lentement, s'il vous plaît.", "ok": true},
      {"text": "Vous pouvez parler plus lentement, s'il vous plaît ?", "ok": true},
      {"text": "Vous parlez trop vite.", "ok": false, "why": "听起来像在批评对方，而不是请对方帮忙。", "whyEn": "It sounds like criticism, not a request for help."}
    ],
    "word": [
      {"text": "Pardon, qu'est-ce que ça veut dire, « {w} » ?", "ok": true},
      {"text": "Excusez-moi, « {w} », qu'est-ce que c'est ?", "ok": true},
      {"text": "Qu'est-ce que c'est veut dire « {w} » ?", "ok": false, "why": "形式不对：应该说 Qu'est-ce que ça veut dire ?", "whyEn": "Wrong form: it should be Qu'est-ce que ça veut dire ?"}
    ],
    "confirm": [
      {"text": "Donc, vous voulez dire que… ?", "ok": true}
    ],
    "backchannel": [
      {"text": "Oui.", "ok": true}, {"text": "D'accord.", "ok": true}, {"text": "Je vois.", "ok": true}
    ],
    "time": [
      {"text": "Euh… attendez, je réfléchis…", "ok": true},
      {"text": "Euh… un instant, s'il vous plaît…", "ok": true},
      {"text": "Attendez.", "ok": false, "why": "光说 Attendez 像命令；加一句 je réfléchis 或 s'il vous plaît 就好多了。", "whyEn": "Attendez on its own is an order; adding je réfléchis or s'il vous plaît softens it."}
    ],
    "interrupt": [
      {"text": "Excusez-moi de vous interrompre, mais {x}", "ok": true},
      {"text": "Pardon, juste une question : {x}", "ok": true},
      {"text": "Stop ! Écoutez : {x}", "ok": false, "why": "没有任何缓冲就打断，很不礼貌。", "whyEn": "Breaking in with no softener at all is rude."}
    ],
    "back": [
      {"text": "Bon, pour revenir à {x}…", "ok": true},
      {"text": "Excusez-moi, pour revenir à {x}…", "ok": true},
      {"text": "Ne parlez pas de ça.", "ok": false, "why": "太直接，对方会觉得被呛了一下。", "whyEn": "Too blunt; it feels like a put-down."}
    ]
  },
  "dialogues": [
    {
      "id": "dentiste-telephone", "title": "打电话约牙医", "titleEn": "Phoning to book the dentist",
      "kcs": ["kt:fr-dis-check-understanding", "kt:fr-fn-explanation", "kt:fr-dis-interrupt", "kt:fr-str-repair"],
      "role": {"me": "第一次去这家诊所的病人", "meEn": "A patient going to this practice for the first time",
               "other": "Morel 医生诊所的秘书（互称 vous）", "otherEn": "The secretary at Dr Morel's practice (you use vous with each other)", "otherShort": "秘书", "otherShortEn": "Secretary",
               "goal": "约好时间，弄清几点到、带什么、怎么去", "goalEn": "Fix the appointment and find out when to arrive, what to bring and how to get there"},
      "lines": [
        {"o": "Cabinet du docteur Morel, bonjour."},
        {"m": "Bonjour, madame. Je voudrais prendre rendez-vous, s'il vous plaît."},
        {"o": "Oui. Le docteur a de la place mardi seize, à onze heures et demie.",
         "mo": {"id": "m1", "type": "number", "ok": ["confirm"],
                "confirm": [
                  {"text": "Donc, mardi seize à onze heures et demie, c'est bien ça ?", "ok": true, "reply": "Oui, c'est ça."},
                  {"text": "Pardon, vous avez dit seize ou treize ?", "ok": true, "reply": "Seize. Un, six."},
                  {"text": "Donc, mardi treize, c'est bien ça ?", "ok": false, "reply": "Non, pas tout à fait : mardi seize. Un, six.", "why": "复述里的日期错了，对方马上纠正：这正是复述确认的用处。", "whyEn": "Your check-back had the wrong date and she corrected it at once: that is exactly what checking back is for."}
                ],
                "miss": "你记成了十三号，那天去了诊所，没有你的预约。", "missEn": "You wrote down the thirteenth, went on that day and had no appointment.",
                "why": "seize 和 treize 很容易听混：日期和时间要复述一遍，加上 c'est bien ça ?。", "whyEn": "Seize and treize are easy to mix up: say dates and times back, with c'est bien ça ?",
                "partner": "seize 说得含糊一点", "partnerEn": "Say seize a little unclearly"}},
        {"m": "C'est parfait."},
        {"o": "Pour une première visite, il faut arriver un peu en avance.",
         "mo": {"id": "m2", "type": "vague", "ok": ["confirm"],
                "confirm": [
                  {"text": "C'est-à-dire ? Combien de temps avant ?", "ok": true, "reply": "Dix minutes avant, pour remplir une fiche."},
                  {"text": "Vous pouvez être plus précise, s'il vous plaît ? À quelle heure exactement ?", "ok": true, "reply": "À onze heures vingt. Il y a une fiche à remplir."}
                ],
                "reply": {"confirm": "Dix minutes avant, pour remplir une fiche."},
                "miss": "你准点到，还要先填一张表，看诊开始得晚了。", "missEn": "You arrived exactly on time, still had a form to fill in, and your appointment started late.",
                "why": "un peu en avance 太含糊，没法照着做：用 C'est-à-dire ? 加一个具体的问题，请对方说清楚。再听一遍没有用。", "whyEn": "Un peu en avance is too vague to act on: ask for the exact detail with C'est-à-dire ? plus a precise question. Hearing it again does not help.",
                "partner": "只说“早一点”，不说早多少，等对方问", "partnerEn": "Say only “a little early”, not how early; wait to be asked"}},
        {"o": "Et n'oubliez pas votre carte Vitale.",
         "mo": {"id": "m3", "type": "word", "word": "carte Vitale", "ok": ["word"],
                "reply": {"word": "La carte Vitale, c'est la carte de l'assurance maladie, la carte verte. Si vous ne l'avez pas, vous payez directement ici."},
                "miss": "你不知道 carte Vitale 是什么，星期二什么都没带，在前台说不清楚。", "missEn": "You did not know what a carte Vitale was, brought nothing on Tuesday and could not explain yourself at the desk.",
                "why": "不认识的词，请对方再说一遍没用，要问这个词：Qu'est-ce que ça veut dire, « … » ?", "whyEn": "With an unknown word, hearing it again does not help: ask about the word with Qu'est-ce que ça veut dire, « … » ?",
                "partner": "说到 carte Vitale 时不解释，等对方问", "partnerEn": "Do not explain carte Vitale; wait to be asked"}},
        {"o": "La première fois, le docteur fait un contrôle et un détartrage. Un détartrage, c'est un nettoyage des dents.",
         "mo": {"id": "m4", "type": "none", "word": "détartrage", "over": "Oui, comme je disais : c'est un nettoyage des dents.",
                "why": "détartrage 对方马上自己解释了，不用打断。", "whyEn": "She explains détartrage herself straight away; no need to interrupt.",
                "partner": "说完生词马上自己解释", "partnerEn": "Explain the new word yourself straight away"}},
        {"m": "D'accord. Et le cabinet, c'est où ?"},
        {"o": "Alors, vous prenez le bus douze, vous descendez à l'arrêt Mairie, c'est la deuxième rue à gauche, au numéro huit.",
         "mo": {"id": "m5", "type": "fast", "rate": 1.5, "ok": ["repeat", "slow", "interrupt"], "x": "vous pouvez répéter l'adresse ?",
                "reply": {"interrupt": "Bien sûr. Bus douze, arrêt Mairie, deuxième rue à gauche, numéro huit."},
                "miss": "你没记下怎么走，星期二找了很久，迟到了。", "missEn": "You did not get the directions, spent a long time looking on Tuesday and arrived late.",
                "why": "说得太快：请对方再说一遍、说慢一点，或者礼貌地打断，只问你漏掉的那一部分（Excusez-moi de vous interrompre, mais…）。", "whyEn": "Too fast: ask her to repeat or slow down, or break in politely and ask only for the part you missed (Excusez-moi de vous interrompre, mais…).",
                "partner": "这一句说得很快，不停顿", "partnerEn": "Say this line fast, without a pause"}},
        {"n": "你还不确定星期二上午能不能请到假。", "nEn": "You are not yet sure you can get Tuesday morning off."},
        {"o": "Alors, je confirme le rendez-vous, ou vous préférez rappeler ?",
         "mo": {"id": "m6", "type": "think", "ok": ["time"], "reply": {"time": "Bien sûr, prenez votre temps."},
                "miss": "你半天没出声，对方以为电话断了，说了几声 Allô ? 就挂了。", "missEn": "You said nothing for a long time; she thought the line had dropped, said Allô ? a few times and hung up.",
                "why": "需要想一想时，说一句 Euh… attendez, je réfléchis… 占住话轮；电话里的沉默尤其容易被误会。", "whyEn": "When you need a moment, hold the turn with Euh… attendez, je réfléchis…; on the phone, silence is especially easy to misread.",
                "partner": "问完以后安静地等", "partnerEn": "Ask, then wait quietly"}},
        {"m": "Vous pouvez confirmer, s'il vous plaît."},
        {"o": "C'est noté. À mardi, bonne journée !"}
      ]
    },
    {
      "id": "pique-nique", "title": "和同学商量班级野餐", "titleEn": "Planning the class picnic with a classmate",
      "kcs": ["kt:fr-dis-interrupt", "kt:fr-fn-explanation", "kt:fr-dis-check-understanding"],
      "role": {"me": "法语班的同学（和 Léa 互称 tu）", "meEn": "A student in the French class (you and Léa use tu)",
               "other": "负责组织野餐的同学 Léa", "otherEn": "Léa, the classmate organising the picnic", "otherShort": "Léa", "otherShortEn": "Léa",
               "goal": "把野餐的事定下来：带什么、哪天、几点、在哪儿见", "goalEn": "Settle the picnic: what to bring, which day, what time and where to meet"},
      "phrases": {
        "repeat": [
          {"text": "Pardon ? Tu peux répéter, s'il te plaît ?", "ok": true},
          {"text": "Excuse-moi, tu peux répéter ?", "ok": true}
        ],
        "slow": [
          {"text": "Plus lentement, s'il te plaît.", "ok": true},
          {"text": "Tu peux parler plus lentement, s'il te plaît ?", "ok": true}
        ],
        "word": [
          {"text": "Pardon, qu'est-ce que ça veut dire, « {w} » ?", "ok": true},
          {"text": "« {w} », qu'est-ce que c'est ?", "ok": true},
          {"text": "Qu'est-ce que c'est veut dire « {w} » ?", "ok": false, "why": "形式不对：应该说 Qu'est-ce que ça veut dire ?", "whyEn": "Wrong form: it should be Qu'est-ce que ça veut dire ?"}
        ],
        "confirm": [
          {"text": "Donc, tu veux dire que… ?", "ok": true}
        ],
        "backchannel": [
          {"text": "Oui.", "ok": true}, {"text": "D'accord.", "ok": true}, {"text": "Je vois.", "ok": true}
        ],
        "time": [
          {"text": "Euh… attends, je réfléchis…", "ok": true},
          {"text": "Euh… voyons…", "ok": true}
        ],
        "interrupt": [
          {"text": "Excuse-moi de t'interrompre, mais {x}", "ok": true},
          {"text": "Je peux dire quelque chose ? En fait, {x}", "ok": true},
          {"text": "Tais-toi ! Écoute : {x}", "ok": false, "why": "叫同学闭嘴，很不礼貌。", "whyEn": "This tells your classmate to shut up; it is rude."}
        ],
        "back": [
          {"text": "Bon, pour revenir à {x}…", "ok": true},
          {"text": "Excuse-moi, pour revenir à {x}…", "ok": true},
          {"text": "Ça ne m'intéresse pas.", "ok": false, "why": "太直接，同学会觉得被呛了一下。", "whyEn": "Too blunt; your classmate will feel put down."}
        ]
      },
      "lines": [
        {"n": "下课后，你和 Léa 商量班级野餐。离下一节课只有十分钟。", "nEn": "After class, you and Léa are planning the class picnic. The next lesson starts in ten minutes."},
        {"o": "Bon, pour le pique-nique, je propose le parc des Tilleuls, près du lac."},
        {"o": "Ah, et en parlant de lac, je t'ai raconté mes vacances en Bretagne ? Il a plu tous les jours, mais on a mangé des crêpes, et ma sœur…",
         "mo": {"id": "m1", "type": "offtopic", "ok": ["back"], "x": "notre pique-nique", "reply": {"back": "Oui, pardon ! Le pique-nique."},
                "miss": "十分钟过去了，野餐的事还没商量完，只好下次再说。", "missEn": "The ten minutes went by, the picnic was still not settled and you had to start again another day.",
                "why": "话题跑偏了，时间又不多：用 Bon, pour revenir à… 把话拉回来。", "whyEn": "The talk has drifted and time is short: bring it back with Bon, pour revenir à…",
                "partner": "开始讲自己的假期，一直讲下去", "partnerEn": "Start talking about your holiday and keep going"}},
        {"o": "Chacun apporte quelque chose à manger. Toi, tu peux apporter un truc sucré.",
         "mo": {"id": "m2", "type": "vague", "ok": ["confirm"],
                "confirm": [
                  {"text": "C'est-à-dire ? Un gâteau, des fruits… ?", "ok": true, "reply": "Par exemple un gâteau, ou des fruits. Mais pas de bonbons, il y en a déjà beaucoup !"},
                  {"text": "Tu peux être plus précise ? Qu'est-ce que j'apporte exactement ?", "ok": true, "reply": "Un gâteau ou des fruits, par exemple. Pas de bonbons, il y en a déjà beaucoup."}
                ],
                "miss": "你带了一大包糖，可糖已经有很多了，没有人带蛋糕。", "missEn": "You brought a big bag of sweets; there were plenty already, and nobody had brought a cake.",
                "why": "un truc sucré 太含糊：用 C'est-à-dire ? 请对方举例或说具体。", "whyEn": "Un truc sucré is too vague: use C'est-à-dire ? to ask for an example or the exact thing.",
                "partner": "只说“带点甜的”，不说具体带什么，等对方问", "partnerEn": "Say only “something sweet”, not what exactly; wait to be asked"}},
        {"n": "你想起来：昨天你在公园门口看到告示，草地这个月在维修，不开放。", "nEn": "You remember a notice you saw at the park gate yesterday: the lawn is closed for repairs this month."},
        {"o": "Et pour les jeux, j'ai pensé à un ballon, des cartes, et peut-être aussi une guitare, parce que c'est sympa, et…",
         "mo": {"id": "m3", "type": "urgent", "ok": ["interrupt"], "x": "la pelouse du parc est fermée ce mois-ci.", "reply": {"interrupt": "Ah bon ? Merci ! Alors on va au jardin de la mairie."},
                "miss": "野餐那天，草地围着栏杆，大家只好站在路边吃。", "missEn": "On the day, the lawn was fenced off and everyone had to eat standing by the path.",
                "why": "你知道一件会让整个计划落空的事，对方又说个不停：先用 Excuse-moi de t'interrompre, mais… 或 Je peux dire quelque chose ? 缓冲一下再说。", "whyEn": "You know something that undoes the whole plan and she keeps talking: break in with a softener first, Excuse-moi de t'interrompre, mais… or Je peux dire quelque chose ?",
                "partner": "一直说，不停顿", "partnerEn": "Keep talking without a pause"}},
        {"o": "Malik apporte sa guitare. Malik, c'est le nouveau, il est arrivé lundi.",
         "mo": {"id": "m4", "type": "none", "word": "Malik", "over": "Oui, comme je disais, Malik, c'est le nouveau.",
                "why": "对方自己说了 Malik 是谁，不用问。", "whyEn": "She says who Malik is herself; no need to ask.",
                "partner": "提到一个新名字，马上解释", "partnerEn": "Mention a new name and explain it at once"}},
        {"o": "Alors, qu'est-ce que tu préfères : samedi ou dimanche ?",
         "mo": {"id": "m5", "type": "think", "ok": ["time"], "reply": {"time": "Pas de problème, réfléchis."},
                "miss": "你一直没说话，Léa 就自己定了星期天，可你星期天有事。", "missEn": "You stayed silent, so Léa chose Sunday on her own, and you are busy on Sunday.",
                "why": "被问到又一下子答不上来时，用 Euh… attends, je réfléchis… 争取一点时间。", "whyEn": "When you are asked and cannot answer at once, use Euh… attends, je réfléchis… to gain a moment.",
                "partner": "问完以后安静地等", "partnerEn": "Ask, then wait quietly"}},
        {"m": "Samedi, je préfère."},
        {"o": "Parfait. Alors rendez-vous samedi à midi et quart devant la mairie.",
         "mo": {"id": "m6", "type": "number", "ok": ["confirm"],
                "confirm": [
                  {"text": "Donc, samedi à midi et quart devant la mairie, c'est bien ça ?", "ok": true, "reply": "Oui, c'est ça."},
                  {"text": "Pardon, midi et quart ou midi moins le quart ?", "ok": true, "reply": "Midi et quart. Douze heures quinze."},
                  {"text": "Donc, samedi à midi moins le quart, c'est bien ça ?", "ok": false, "reply": "Non, pas tout à fait : midi et quart. Douze heures quinze.", "why": "et quart 和 moins le quart 差半个小时；你复述错了，对方马上纠正。", "whyEn": "Et quart and moins le quart are half an hour apart; your check-back was wrong and she corrected it."}
                ],
                "miss": "你记成了十一点三刻，在市政府门口白等了半个小时。", "missEn": "You wrote down a quarter to twelve and waited outside the town hall for half an hour.",
                "why": "分手前把时间和地点复述一遍，加上 c'est bien ça ?。", "whyEn": "Before you part, say the time and place back, with c'est bien ça ?",
                "partner": "时间说得快一点", "partnerEn": "Say the time quickly"}},
        {"m": "D'accord. À samedi !"}
      ]
    },
    {
      "id": "auberge-telephone", "title": "打电话订青年旅舍（第 3 步用）", "titleEn": "Phoning a youth hostel (for step 3)", "step3": true,
      "kcs": ["kt:fr-str-repair", "kt:fr-fn-explanation", "kt:fr-dis-check-understanding"],
      "role": {"me": "想订星期五一晚床位的旅客", "meEn": "A traveller booking a bed for Friday night",
               "other": "Auberge du Vieux Pont（虚构）的前台", "otherEn": "The receptionist at the Auberge du Vieux Pont (fictional)", "otherShort": "前台", "otherShortEn": "Receptionist",
               "goal": "订好床位，弄清价钱、地址、几点关门和要先付什么", "goalEn": "Book the bed and get the price, the address, when the door closes and what to pay in advance"},
      "lines": [
        {"o": "Auberge du Vieux Pont, bonsoir."},
        {"m": "Bonsoir. Je voudrais réserver un lit pour vendredi soir, s'il vous plaît."},
        {"o": "Pas de problème. Il faut juste verser un acompte pour garder le lit.",
         "mo": {"id": "m1", "type": "word", "word": "acompte", "ok": ["word"], "reply": {"word": "Un acompte, c'est une partie du prix que vous payez maintenant, à l'avance."},
                "miss": "你不知道 acompte 是什么，没有付，星期五到了才发现床位没有留。", "missEn": "You did not know what an acompte was and did not pay it; on Friday you found the bed had not been kept.",
                "why": "不认识的词要问。", "whyEn": "Ask about an unknown word.",
                "partner": "说 acompte，不解释", "partnerEn": "Say acompte without explaining"}},
        {"o": "L'accueil est ouvert à partir de quinze heures, et nous sommes au quarante-deux, rue du Moulin, juste à côté du pont.",
         "mo": {"id": "m2", "type": "fast", "rate": 1.5, "ok": ["repeat", "slow"], "reply": {},
                "miss": "你没记下地址，到了城里找了半天。", "missEn": "You did not get the address and spent ages looking for it.",
                "why": "太快了，请对方再说一遍或说慢一点。", "whyEn": "Too fast: ask them to repeat or slow down.",
                "partner": "很快地说这一句", "partnerEn": "Say this line fast"}},
        {"o": "Le petit-déjeuner est compris : du pain, de la confiture et du café, dans la cuisine.",
         "mo": {"id": "m3", "type": "none", "word": "compris", "why": "对方自己说了早餐有什么、在哪儿吃，不用打断。", "whyEn": "They say what breakfast is and where it is served; no need to interrupt.",
                "partner": "说完马上解释", "partnerEn": "Explain at once"}},
        {"o": "Attention, le soir, la porte ferme assez tôt.",
         "mo": {"id": "m4", "type": "vague", "ok": ["confirm"],
                "confirm": [{"text": "C'est-à-dire ? À quelle heure exactement ?", "ok": true, "reply": "À vingt-deux heures."}],
                "reply": {"confirm": "À vingt-deux heures."},
                "miss": "你不知道门几点关，星期五晚上十点半回来，进不去了。", "missEn": "You never found out when the door closes, came back at half past ten on Friday and could not get in.",
                "why": "assez tôt 太含糊：用 C'est-à-dire ? À quelle heure exactement ? 问清楚。", "whyEn": "Assez tôt is too vague: ask C'est-à-dire ? À quelle heure exactement ?",
                "partner": "只说“挺早”，不说几点，等对方问", "partnerEn": "Say only “quite early”, not the time; wait to be asked"}},
        {"o": "Donc ça fait vingt-quatre euros la nuit.",
         "mo": {"id": "m5", "type": "number", "ok": ["confirm"],
                "confirm": [{"text": "Pardon, vingt-quatre ou quatre-vingts ?", "ok": true, "reply": "Vingt-quatre. Deux, quatre."}],
                "reply": {"confirm": "Vingt-quatre. Deux, quatre."},
                "miss": "你以为是八十欧元，差点不订了。", "missEn": "You thought it was eighty euros and nearly cancelled.",
                "why": "价钱要复述确认：vingt-quatre 和 quatre-vingts 用的是同样的两个词，顺序相反。", "whyEn": "Check prices back: vingt-quatre and quatre-vingts use the same two words in the opposite order.",
                "partner": "vingt-quatre 说得快一点", "partnerEn": "Say vingt-quatre quickly"}},
        {"m": "Très bien, merci beaucoup."}
      ]
    }
  ],
  "ack": [
    {"id": "fr-a1", "ctx": "请朋友帮忙搬家", "ctxEn": "Asking a friend to help you move", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "Tu peux m'aider à déménager samedi ?"}, {"o": "Mm… samedi… écoute, ça va être compliqué, j'ai déjà quelque chose de prévu."}],
     "answer": "refuse", "why": "没有说 non；ça va être compliqué 加上一个理由，是委婉地说做不到。", "whyEn": "There is no non; ça va être compliqué plus a reason is a gentle way of saying they cannot."},
    {"id": "fr-a2", "ctx": "约朋友见面", "ctxEn": "Arranging to meet a friend", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "Alors on se retrouve à dix heures au café."}, {"o": "D'accord, dix heures. À demain !"}],
     "answer": "agree", "why": "D'accord 之后重复了时间，还说了 À demain：这是真的答应了。", "whyEn": "After D'accord they repeat the time and add À demain: a real yes."},
    {"id": "fr-a3", "ctx": "你在讲周末的计划", "ctxEn": "You are explaining a weekend plan", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "D'abord, on prend le bus jusqu'à la gare…"}, {"o": "Mm-hm."}, {"m": "…ensuite, on va au musée à pied…"}, {"o": "Je vois."}],
     "answer": "listen", "why": "这里的 Mm-hm 和 Je vois 是“我在听，你继续”，对方还没说去不去。", "whyEn": "Here Mm-hm and Je vois mean “I'm following, go on”; they have not said whether they will come."},
    {"id": "fr-a4", "ctx": "借自行车", "ctxEn": "Borrowing a bike", "who": "邻居", "whoEn": "Neighbour",
     "lines": [{"m": "Je peux emprunter ton vélo ce week-end ?"}, {"o": "Ah… euh… le problème, c'est que mon frère en a besoin."}],
     "answer": "refuse", "why": "没有说 non，但 le problème, c'est que… 引出的是不方便借的理由。", "whyEn": "There is no non, but le problème, c'est que… brings in a reason why it is not possible."},
    {"id": "fr-a5", "ctx": "商量请谁来", "ctxEn": "Deciding who to invite", "who": "同学", "whoEn": "Classmate",
     "lines": [{"m": "On invite aussi Camille ?"}, {"o": "Oui, bien sûr, bonne idée !"}],
     "answer": "agree", "why": "Oui, bien sûr, bonne idée 是明确的同意。", "whyEn": "Oui, bien sûr, bonne idée is a clear yes."},
    {"id": "fr-a6", "ctx": "你提出假期的想法", "ctxEn": "You suggest a holiday idea", "who": "朋友", "whoEn": "Friend",
     "lines": [{"m": "J'ai une idée pour les vacances : on peut aller à Lyon en train."}, {"o": "Ah bon ? Et ça coûte combien ?"}],
     "answer": "listen", "why": "Ah bon ? 表示有点意外、想听下去，后面是一个问题：对方在了解情况，还没有说去还是不去。", "whyEn": "Ah bon ? shows mild surprise and interest, and a question follows: they are finding out more and have not said yes or no."}
  ],
  "review": [
    "“说得太含糊”这一类（C'est-à-dire ?、Vous pouvez être plus précise ?）页面放在“复述确认”这个动作下面，因为页面没有“请对方说具体”这个动作",
    "dentiste-telephone：Le docteur a de la place mardi seize／il faut arriver un peu en avance／pour remplir une fiche 是否自然",
    "dentiste-telephone：carte Vitale 的解释（医保卡、绿色的卡；没有就在诊所直接付钱）只是简化的说法，实际报销规则没有核对",
    "dentiste-telephone：第一次看诊做 contrôle 和 détartrage 只是为了引出生词，并非通例",
    "dentiste-telephone：Vous pouvez être plus précise ?（对女秘书用阴性）；学习者看不到对方性别时是否应当换成不分性别的问法",
    "dentiste-telephone：电话里沉默后对方说 Allô ? 再挂断，这个后果是否写得过头",
    "生硬说法：Quoi ?／Répétez.／Vous parlez trop vite.／Attendez.／Stop !／Ne parlez pas de ça. 归为生硬（Attendez, je voudrais ajouter… 是课程里的得体说法，这里只把单独一个 Attendez. 归为生硬）",
    "pique-nique：朋友之间的 Quoi ?、Répète 是否算生硬没有把握，tu 的说法里没有放生硬选项（只留了 Tais-toi ! 和 Ça ne m'intéresse pas）",
    "pique-nique：un truc sucré（口语的 truc）、Pas de bonbons, il y en a déjà beaucoup（代词 en）对 A2 是否合适",
    "pique-nique：je t'ai raconté mes vacances en Bretagne ?／Samedi, je préfère 是否自然",
    "pique-nique：midi et quart／midi moins le quart／douze heures quinze 的说法",
    "auberge-telephone：acompte（与 arrhes 的法律区别没有讲）；L'accueil est ouvert à partir de quinze heures；la porte ferme assez tôt",
    "time：Euh… attendez, je réfléchis…／Euh… voyons… 用来争取时间是否自然",
    "接应语：Ouais、D'accord（单独一个）、Oui oui、Ah bon、Hm hm 是“在听”还是“同意”，随语境和语调变化很大；单独的 D'accord、Ouais、Oui oui 没有放进第 4 步的题目（fr-a2 的 D'accord 后面带了时间，按答应处理）",
    "fr-a1：ça va être compliqué 作为委婉拒绝；fr-a6：Ah bon ? 解释为“有点意外、想听下去”",
    "语音合成读 Mm-hm、Euh、省略号处的停顿，以及 seize／treize 是否清楚"
  ],
  "reviewEn": [
    "The “too vague” moments (C'est-à-dire ?, Vous pouvez être plus précise ?) sit under the “check by repeating back” move, because the page has no separate “ask for precision” move",
    "dentiste-telephone: whether “Le docteur a de la place mardi seize”, “il faut arriver un peu en avance” and “pour remplir une fiche” sound natural",
    "dentiste-telephone: the explanation of carte Vitale (health-insurance card, the green card; without it you pay at the practice) is simplified; the real reimbursement rules were not checked",
    "dentiste-telephone: a check-up and a détartrage at a first visit is only there to bring in the new word, not a general rule",
    "dentiste-telephone: “Vous pouvez être plus précise ?” (feminine, to a woman); whether a gender-neutral question is better when the learner cannot see the speaker",
    "dentiste-telephone: whether the outcome after silence on the phone (Allô ? and hanging up) is overdone",
    "Blunt wordings: Quoi ? / Répétez. / Vous parlez trop vite. / Attendez. / Stop ! / Ne parlez pas de ça. are classed as blunt (Attendez, je voudrais ajouter… is a polite form in the course; only a bare Attendez. is classed as blunt here)",
    "pique-nique: whether Quoi ? or Répète are blunt between friends is uncertain, so the tu bank has no blunt options apart from Tais-toi ! and Ça ne m'intéresse pas",
    "pique-nique: whether “un truc sucré” (colloquial truc) and “Pas de bonbons, il y en a déjà beaucoup” (pronoun en) suit A2",
    "pique-nique: whether “je t'ai raconté mes vacances en Bretagne ?” and “Samedi, je préfère” sound natural",
    "pique-nique: the wordings midi et quart / midi moins le quart / douze heures quinze",
    "auberge-telephone: acompte (the legal difference from arrhes is not explained); “L'accueil est ouvert à partir de quinze heures”; “la porte ferme assez tôt”",
    "time: whether “Euh… attendez, je réfléchis…” and “Euh… voyons…” are natural ways to gain time",
    "Backchannels: whether Ouais, a bare D'accord, Oui oui, Ah bon and Hm hm mean “listening” or “agreed” depends heavily on context and intonation; a bare D'accord, Ouais and Oui oui are not used as step-4 items (the D'accord in fr-a2 is followed by the time and is treated as a yes)",
    "fr-a1: ça va être compliqué as a gentle refusal; fr-a6: Ah bon ? glossed as “mild surprise and interest”",
    "Whether speech synthesis reads Mm-hm, Euh, the pauses at the ellipses and seize / treize clearly"
  ]
};
