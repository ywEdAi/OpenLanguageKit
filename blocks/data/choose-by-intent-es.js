/* Data pack for blocks/choose-by-intent.html (prim:choose-by-intent): choose-by-intent-es.
 *
 * Two or more forms are all grammatical; which one is right depends on what the speaker means.
 * Format: see the header of data/choose-by-intent.js. Explained in English (and Chinese); standard Peninsular-neutral
 * Spanish. No child content: these contrasts do not show in a picture, so the pack has no child band.
 * All situations and sentences are original. Not yet checked by a native-speaking teacher: see `review`.
 */
KT_DATA["choose-by-intent-es"] = {
 "id": "choose-by-intent-es",
 "lang": "es",
 "speech": "es-ES",
 "title": "按意思选形式（西班牙语）",
 "titleEn": "Choose by meaning (Spanish)",
 "subtitle": "ser 还是 estar、por 还是 para、hay 还是 está：两个都是对的形式，选哪个要看你想说什么。先定意思，再选形式；然后反过来，看换一个形式意思会变成什么。",
 "subtitleEn": "ser or estar, por or para, hay or está: both are correct forms, and the choice depends on what you mean. Settle the meaning first, then choose the form; then go the other way and see what the other form would say.",
 "changes": [
  "fact",
  "invalid"
 ],
 "sets": [
  {
   "id": "ser-estar",
   "label": "ser / estar",
   "kcs": [
    "kt:es-ser-vs-estar",
    "kt:es-estar-states",
    "kt:es-ser-present"
   ],
   "forms": [
    {
     "id": "ser",
     "label": "ser",
     "tone": 1,
     "term": "ser：身份、特征",
     "termEn": "ser: identity, characteristic",
     "means": "说它是什么、是什么样的（身份、特征）",
     "meansEn": "What someone or something is, or is like (identity, characteristic)"
    },
    {
     "id": "estar",
     "label": "estar",
     "tone": 3,
     "term": "estar：状态、位置",
     "termEn": "estar: state, location",
     "means": "说它此刻怎么样，或者在哪儿（状态、位置）",
     "meansEn": "How someone or something is at this moment, or where it is (state, location)"
    }
   ],
   "ask": "你是在说它一向是什么样的，还是在说它此刻怎么样、在哪儿？",
   "askEn": "Are you saying what it is like as a rule, or how (or where) it is right now?",
   "rule": "ser + 名词或形容词是归类：是谁、是什么、是什么样的。estar + 形容词说某一时刻的状态；estar + 地点说一个人或东西在哪儿。有几个形容词跟两个动词意思不同：ser listo 聪明／estar listo 准备好了；ser aburrido 无聊（让人觉得没意思）／estar aburrido 觉得无聊；ser malo 坏／estar malo 生病。",
   "ruleEn": "ser + noun or adjective classifies: who or what something is, what it is like. estar + adjective gives a state at a given moment; estar + place says where a person or thing is. A few adjectives mean different things with each verb: ser listo clever / estar listo ready; ser aburrido boring / estar aburrido bored; ser malo bad / estar malo ill.",
   "limit": "“长久还是暂时”不是标准。只做一个夏天的工作仍然用 ser（Es camarera）。活动在哪儿举行用 ser（El concierto es en el teatro），而一栋楼在哪儿用 estar。",
   "limitEn": "“Permanent or temporary” is not the test. A job held for one summer is still ser (Es camarera). Where an event takes place is ser (El concierto es en el teatro), although where a building is is estar.",
   "compare": "汉语常常不用系动词（她很累），英语只有一个 be；西班牙语要在两个动词里选，选的是“归类”还是“此刻的状态、位置”。",
   "compareEn": "English uses one verb, to be, for all of these, so the choice has to be made each time. English shows the same difference with other words: boring / bored, clever / ready.",
   "contrast": [
    {
     "tl": "Es aburrido.",
     "gloss": "他这个人很无聊。",
     "glossEn": "He is boring."
    },
    {
     "tl": "Está aburrido.",
     "gloss": "他现在觉得无聊。",
     "glossEn": "He is bored (now)."
    }
   ]
  },
  {
   "id": "por-para",
   "label": "por / para",
   "kcs": [
    "kt:es-por-para-basic",
    "kt:es-para-infinitive"
   ],
   "forms": [
    {
     "id": "por",
     "label": "por",
     "tone": 2,
     "term": "por：原因、交换、经过、手段",
     "termEn": "por: cause, exchange, route, means",
     "means": "事情背后或途中的东西：原因、拿什么换、经过哪儿",
     "meansEn": "What is behind it or on the way: the cause, what is given in exchange, the way through"
    },
    {
     "id": "para",
     "label": "para",
     "tone": 4,
     "term": "para：目的、给谁、去向、期限",
     "termEn": "para: purpose, recipient, destination, deadline",
     "means": "事情前面的东西：目的、给谁、去哪儿、期限",
     "meansEn": "What lies ahead: the goal, the person who receives it, the destination, the deadline"
    }
   ],
   "ask": "你是在往回指（原因、价钱、经过的路），还是往前指（目的、收到的人、要去的地方、期限）？",
   "askEn": "Are you pointing back at a cause, a price or a route — or ahead at a goal, a person who receives it, a destination or a deadline?",
   "rule": "para 往前看：目的（para + 动词原形）、给谁（para ti）、去向（el tren para Madrid）、期限（para el lunes）。por 看背后和途中：原因（por el tráfico）、道谢（gracias por）、交换和价钱（por diez euros）、经过（por el parque）、手段（por teléfono）、一天里的时段（por la mañana）。",
   "ruleEn": "para looks ahead: purpose (para + infinitive), recipient (para ti), destination (el tren para Madrid), deadline (para el lunes). por looks at what is behind or along the way: cause (por el tráfico), thanks (gracias por), exchange and price (por diez euros), the way through (por el parque), means (por teléfono), part of the day (por la mañana).",
   "limit": "英语的 for 和汉语的“为”都不能决定：thank you for = gracias por；给你的礼物 = para ti；花十欧元 = por diez euros。和“去”连用时两个都对、意思不同：Voy por el parque（穿过公园）／Voy para el parque（往公园去）。",
   "limitEn": "English “for” does not decide: thank you for = gracias por; a present for you = para ti; for ten euros = por diez euros. With a verb of movement both can be correct and mean different things: Voy por el parque (through it) / Voy para el parque (towards it).",
   "compare": "汉语分别说“为了”“给”“因为”“花（多少钱）”“从……走”；西班牙语把它们分到 por 和 para 两边。不要从英语的 for 直接换过来。",
   "compareEn": "English uses “for” for a purpose, a recipient, a cause and a price; Spanish splits them between por and para, so translate the meaning, not the word.",
   "contrast": [
    {
     "tl": "Voy por el parque.",
     "gloss": "我从公园里穿过去。",
     "glossEn": "I go through the park."
    },
    {
     "tl": "Voy para el parque.",
     "gloss": "我往公园去。",
     "glossEn": "I am heading for the park."
    }
   ]
  },
  {
   "id": "hay-estar",
   "label": "hay / está",
   "kcs": [
    "kt:es-hay-vs-estar",
    "kt:es-hay-existence",
    "kt:es-estar-location"
   ],
   "forms": [
    {
     "id": "hay",
     "label": "hay",
     "tone": 2,
     "term": "hay：存在、新信息",
     "termEn": "hay: existence, new information",
     "means": "有没有这样东西，或者第一次提到它",
     "meansEn": "That something exists, or a first mention of it"
    },
    {
     "id": "estar",
     "label": "está / están",
     "tone": 3,
     "term": "estar：已知事物的位置",
     "termEn": "estar: location of something known",
     "means": "一个已知的、确定的人或东西在哪儿",
     "meansEn": "Where a known, specific thing or person is"
    }
   ],
   "ask": "听的人是第一次听说这样东西（有没有），还是你们都知道说的是哪一个（在哪儿）？",
   "askEn": "Is the listener hearing about this thing for the first time (does it exist?), or do you both know which one you mean (where is it?)",
   "rule": "hay + un / una / 数字 / mucho / 光杆名词：说有这样东西，或第一次提到它。el / la / mi / 专名 + está(n)：说已知的东西在哪儿。hay 不变形：hay un museo，hay dos museos。",
   "ruleEn": "hay + un / una / a number / mucho / a bare noun says that something exists or brings it in for the first time. el / la / mi / a name + está(n) says where something known is. Hay never changes: hay un museo, hay dos museos.",
   "limit": "疑问词 dónde 不能决定：¿Dónde hay un cajero?（随便哪台取款机：有没有、在哪儿）／¿Dónde está el cajero?（我们都知道的那一台）。",
   "limitEn": "The question word dónde does not decide: ¿Dónde hay un cajero? (any cash machine: is there one, and where) / ¿Dónde está el cajero? (the one we know about).",
   "compare": "汉语也分：“有一家药店”和“药店在……”。hay 对应“有”，está 对应“在”。",
   "compareEn": "English separates them too: “there is a pharmacy” / “the pharmacy is …”. The trap is that both contain “is”.",
   "contrast": [
    {
     "tl": "Hay un banco en la plaza.",
     "gloss": "广场上有一家银行。",
     "glossEn": "There is a bank in the square."
    },
    {
     "tl": "El banco está en la plaza.",
     "gloss": "（那家）银行在广场上。",
     "glossEn": "The bank is in the square."
    }
   ]
  }
 ],
 "items": [
  {
   "id": "nerviosa",
   "set": "ser-estar",
   "sit": "Lucía 平时很沉稳。今天一小时后她有一场面试，坐都坐不住。",
   "sitEn": "Lucía is a calm person. Today she has a job interview in an hour and cannot sit still.",
   "cue": "今天一小时后她有一场面试，坐都坐不住",
   "cueEn": "Today she has a job interview in an hour and cannot sit still",
   "frame": "Lucía ___ muy nerviosa.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "answer": "estar",
   "intents": [
    {
     "form": "ser",
     "t": "她是个容易紧张的人",
     "tEn": "She is a nervous kind of person"
    },
    {
     "form": "estar",
     "t": "她现在很紧张",
     "tEn": "She is nervous right now"
    }
   ],
   "others": {
    "ser": {
     "ok": true,
     "t": "Lucía 天生是个容易紧张的人。可情境说的正相反：她平时很沉稳。",
     "tEn": "Lucía is a nervous person by nature. The situation says the opposite: she is normally calm."
    }
   },
   "why": "estar + 形容词：说的是她此刻的状态，不是她是什么样的人。",
   "whyEn": "estar + adjective: how she is at this moment, not what she is like."
  },
  {
   "id": "tio",
   "set": "ser-estar",
   "sit": "你叔叔每次家庭聚餐都讲同样的三个故事，没人愿意坐他旁边。",
   "sitEn": "Your uncle tells the same three stories at every family dinner. Nobody wants to sit next to him.",
   "cue": "每次家庭聚餐都讲同样的三个故事",
   "cueEn": "tells the same three stories at every family dinner",
   "frame": "Mi tío ___ muy aburrido.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "answer": "ser",
   "intents": [
    {
     "form": "ser",
     "t": "我叔叔是个无聊的人",
     "tEn": "My uncle is a boring person"
    },
    {
     "form": "estar",
     "t": "我叔叔现在觉得无聊",
     "tEn": "My uncle is bored right now"
    }
   ],
   "others": {
    "estar": {
     "ok": true,
     "t": "你叔叔此刻觉得无聊。可情境说的是他一向怎么样：他让别人觉得没意思。",
     "tEn": "Your uncle is bored at the moment. The situation is about what he is always like: he bores the others."
    }
   },
   "why": "ser + aburrido：这个人的特点（无聊、没意思）。",
   "whyEn": "ser + aburrido: a characteristic of the person (boring)."
  },
  {
   "id": "pablo",
   "set": "ser-estar",
   "sit": "Pablo 在开一个两小时的会，讨论停车位。他不停地看手机、打哈欠。",
   "sitEn": "Pablo is in a two-hour meeting about parking spaces. He keeps looking at his phone and yawning.",
   "cue": "他不停地看手机、打哈欠",
   "cueEn": "He keeps looking at his phone and yawning",
   "frame": "Pablo ___ aburrido.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "answer": "estar",
   "intents": [
    {
     "form": "ser",
     "t": "Pablo 是个无聊的人",
     "tEn": "Pablo is a boring person"
    },
    {
     "form": "estar",
     "t": "Pablo 现在觉得无聊",
     "tEn": "Pablo is bored right now"
    }
   ],
   "others": {
    "ser": {
     "ok": true,
     "t": "Pablo 这个人很无聊，让别人觉得没意思。可这里是会议让他觉得无聊。",
     "tEn": "Pablo is boring: he bores other people. Here it is the meeting that bores him."
    }
   },
   "why": "跟 estar 连用，aburrido 是一种感受：觉得无聊。跟 ser 连用是特点：无聊的人。",
   "whyEn": "With estar, aburrido is a feeling: bored. With ser it is a characteristic: boring."
  },
  {
   "id": "carla",
   "set": "ser-estar",
   "sit": "Carla 八岁，已经会做哥哥的数学作业了。",
   "sitEn": "Carla is eight and already solves her older brother's maths homework.",
   "cue": "已经会做哥哥的数学作业了",
   "cueEn": "already solves her older brother's maths homework",
   "frame": "Carla ___ lista.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "answer": "ser",
   "intents": [
    {
     "form": "ser",
     "t": "Carla 很聪明",
     "tEn": "Carla is clever"
    },
    {
     "form": "estar",
     "t": "Carla 准备好了",
     "tEn": "Carla is ready"
    }
   ],
   "others": {
    "estar": {
     "ok": true,
     "t": "Carla 准备好了（可以出发、可以开始）。可这里说的不是准备好没有。",
     "tEn": "Carla is ready (to leave, to start). Nothing here is about being ready."
    }
   },
   "why": "ser listo = 聪明；estar listo = 准备好了。",
   "whyEn": "ser listo = clever; estar listo = ready."
  },
  {
   "id": "javier",
   "set": "ser-estar",
   "sit": "出租车到门口了。Javier 穿好了外套，手里提着箱子。",
   "sitEn": "The taxi is at the door. Javier has his coat on and his suitcase in his hand.",
   "cue": "穿好了外套，手里提着箱子",
   "cueEn": "has his coat on and his suitcase in his hand",
   "frame": "Javier ___ listo.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "answer": "estar",
   "intents": [
    {
     "form": "ser",
     "t": "Javier 很聪明",
     "tEn": "Javier is clever"
    },
    {
     "form": "estar",
     "t": "Javier 准备好了",
     "tEn": "Javier is ready"
    }
   ],
   "others": {
    "ser": {
     "ok": true,
     "t": "Javier 很聪明。可情境里没有哪一处在说他聪明不聪明。",
     "tEn": "Javier is clever. Nothing in the situation is about how clever he is."
    }
   },
   "why": "estar listo = 准备好了；ser listo = 聪明。",
   "whyEn": "estar listo = ready; ser listo = clever."
  },
  {
   "id": "concierto",
   "set": "ser-estar",
   "sit": "朋友问今晚的音乐会在哪儿举行。是在 Teatro Principal。",
   "sitEn": "A friend asks where tonight's concert takes place. It takes place in the Teatro Principal.",
   "cue": "今晚的音乐会在哪儿举行",
   "cueEn": "where tonight's concert takes place",
   "frame": "El concierto ___ en el Teatro Principal.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "answer": "ser",
   "intents": [
    {
     "form": "ser",
     "t": "一个活动在哪儿举行",
     "tEn": "Where an event takes place"
    },
    {
     "form": "estar",
     "t": "一个人、一样东西或一栋楼在哪儿",
     "tEn": "Where a person, a thing or a building is"
    }
   ],
   "others": {
    "estar": {
     "ok": false,
     "t": "说一个活动（音乐会、聚会、课）在哪儿举行，西班牙语用 ser。estar 说的是人、东西、建筑在哪儿。",
     "tEn": "For where an event (a concert, a party, a class) takes place, Spanish uses ser. Estar gives the location of people, things and buildings."
    }
   },
   "why": "音乐会是一个活动：用 ser 说它在哪儿举行。",
   "whyEn": "A concert is an event: ser says where it takes place.",
   "trap": "“在哪儿”看起来像是要用 estar。其实不是：要看你是在给一样东西定位，还是在说一个活动在哪儿举行。",
   "trapEn": "The question “where” looks like a cue for estar. It is not: what matters is whether you locate a thing or say where an event happens."
  },
  {
   "id": "camarera",
   "set": "ser-estar",
   "sit": "你表妹 Elena 是学生。只有这个夏天，她在当服务员。有人问她这个夏天做什么。",
   "sitEn": "Your cousin Elena is a student. This summer only, she works as a waitress. Someone asks what she does this summer.",
   "cue": "她在当服务员",
   "cueEn": "she works as a waitress",
   "frame": "Este verano Elena ___ camarera.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "answer": "ser",
   "intents": [
    {
     "form": "ser",
     "t": "她是什么：她的工作",
     "tEn": "What she is: her job"
    },
    {
     "form": "estar",
     "t": "她暂时处在的一种状态",
     "tEn": "A state she is in for the moment"
    }
   ],
   "others": {
    "estar": {
     "ok": false,
     "t": "不能说 *Está camarera。职业用 ser + 名词，哪怕只做一个夏天。（estar 要加 de：Está de camarera。）",
     "tEn": "*Está camarera is not possible. A job is given with ser + noun, even when it lasts one summer. (Estar needs de: Está de camarera.)"
    }
   },
   "why": "ser + 职业，不加冠词：Es camarera。",
   "whyEn": "ser + profession, with no article: Es camarera.",
   "trap": "“只有这个夏天”看起来像是要用 estar。暂时不暂时不是标准：职业说的是一个人是什么。",
   "trapEn": "“This summer only” looks like a cue for estar. Temporary is not the test: a job says what someone is."
  },
  {
   "id": "gracias",
   "set": "por-para",
   "sit": "朋友花了整个星期六帮你搬家。你为他做的这件事向他道谢。",
   "sitEn": "A friend spent all Saturday helping you move house. You thank them for what they did.",
   "cue": "为他做的这件事",
   "cueEn": "for what they did",
   "frame": "Gracias ___ tu ayuda.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "answer": "por",
   "intents": [
    {
     "form": "por",
     "t": "我道谢的原因：他做了什么",
     "tEn": "The reason for my thanks: what they did"
    },
    {
     "form": "para",
     "t": "这份感谢是给谁用的、为了什么目的",
     "tEn": "Who the thanks are meant for, or what they are meant to achieve"
    }
   ],
   "others": {
    "para": {
     "ok": false,
     "t": "不说 *Gracias para。帮忙是道谢的原因：gracias por。",
     "tEn": "*Gracias para is not said. The help is the reason for the thanks: gracias por."
    }
   },
   "why": "你感谢的那件事是原因：por。",
   "whyEn": "The thing you are grateful for is a cause: por.",
   "trap": "英语的 thank you for 看起来像是要用 para。其实这里的 for 说的是原因。",
   "trapEn": "English “thank you for” looks like a cue for para. It is not: here “for” gives a reason."
  },
  {
   "id": "regalo",
   "set": "por-para",
   "sit": "今天是你姐姐的生日。你把一本书递给她：收下这本书的人是她。",
   "sitEn": "It is your sister's birthday. You hand her a book: she is the one who receives it.",
   "cue": "收下这本书的人是她",
   "cueEn": "she is the one who receives it",
   "frame": "Este libro es ___ ti.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "answer": "para",
   "intents": [
    {
     "form": "por",
     "t": "你是原因",
     "tEn": "You are the reason or the cause"
    },
    {
     "form": "para",
     "t": "你是收下它的人",
     "tEn": "You are the one who receives it"
    }
   ],
   "others": {
    "por": {
     "ok": false,
     "t": "por ti 会把她说成原因（因为你），而不是收到书的人。给谁用 para。",
     "tEn": "Por ti would make her the cause (because of you), not the person who gets the book. A recipient takes para."
    }
   },
   "why": "给谁：para + 人（para ti，para mi madre）。",
   "whyEn": "Recipient: para + person (para ti, para mi madre)."
  },
  {
   "id": "parque",
   "set": "por-para",
   "sit": "你走路上班。路线穿过公园：从一个门进，从另一个门出，公司在公园那一头。",
   "sitEn": "You walk to work. Your route crosses the park: in at one gate, out at the other. Work is on the far side.",
   "cue": "路线穿过公园",
   "cueEn": "Your route crosses the park",
   "frame": "Voy ___ el parque.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "answer": "por",
   "intents": [
    {
     "form": "por",
     "t": "我经过的地方",
     "tEn": "The place I pass through"
    },
    {
     "form": "para",
     "t": "我要去的地方",
     "tEn": "The place I am heading for"
    }
   ],
   "others": {
    "para": {
     "ok": true,
     "t": "Voy para el parque：公园是你要去的地方。可这里公园只是路过，你是去上班。",
     "tEn": "Voy para el parque: the park is where you are heading. Here the park is only on the way; you are going to work."
    }
   },
   "why": "经过、穿过：por + 地点。",
   "whyEn": "The way through or along: por + place."
  },
  {
   "id": "chile",
   "set": "por-para",
   "sit": "明年你想去智利工作。这是你的目标，所以你现在学西班牙语。",
   "sitEn": "Next year you want to work in Chile. That is your goal, and it is why you are studying Spanish now.",
   "cue": "这是你的目标",
   "cueEn": "That is your goal",
   "frame": "Estudio español ___ trabajar en Chile.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "answer": "para",
   "intents": [
    {
     "form": "por",
     "t": "原因：已经存在的情况",
     "tEn": "A cause: something that is already the case"
    },
    {
     "form": "para",
     "t": "目的：我想达到的事",
     "tEn": "A goal: something I want to reach"
    }
   ],
   "others": {
    "por": {
     "ok": true,
     "t": "por + 动词原形说的是原因：因为我在智利工作。可你现在还没在那儿工作，那是目标。",
     "tEn": "Por + infinitive gives a cause: because I work in Chile. You do not work there yet; it is a goal."
    }
   },
   "why": "目的：para + 动词原形。",
   "whyEn": "Purpose: para + infinitive.",
   "kcs": [
    "kt:es-por-para-basic",
    "kt:es-para-infinitive"
   ]
  },
  {
   "id": "camiseta",
   "set": "por-para",
   "sit": "你付了十欧元，换来这件 T 恤。",
   "sitEn": "You gave ten euros and got this T-shirt in exchange.",
   "cue": "换来",
   "cueEn": "in exchange",
   "frame": "Compré esta camiseta ___ diez euros.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "answer": "por",
   "intents": [
    {
     "form": "por",
     "t": "我拿什么换的：价钱",
     "tEn": "What I gave in exchange: the price"
    },
    {
     "form": "para",
     "t": "这件 T 恤是做什么用的、给谁的",
     "tEn": "What the T-shirt is meant for, or who it is for"
    }
   ],
   "others": {
    "para": {
     "ok": false,
     "t": "价钱不能用 para diez euros。拿什么换的用 por。",
     "tEn": "Para diez euros is not possible for a price. What you give in exchange takes por."
    }
   },
   "why": "交换和价钱：por + 数额。",
   "whyEn": "Exchange and price: por + amount."
  },
  {
   "id": "informe",
   "set": "por-para",
   "sit": "老板最晚星期一要这份报告：星期一是期限。",
   "sitEn": "Your boss wants the report on Monday at the latest: Monday is the deadline.",
   "cue": "星期一是期限",
   "cueEn": "Monday is the deadline",
   "frame": "El informe es ___ el lunes.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "answer": "para",
   "intents": [
    {
     "form": "por",
     "t": "原因，或者拿什么换",
     "tEn": "A cause, or what is given in exchange"
    },
    {
     "form": "para",
     "t": "期限：最晚到那时",
     "tEn": "The deadline: by then at the latest"
    }
   ],
   "others": {
    "por": {
     "ok": false,
     "t": "期限不用 por el lunes。期限用 para。",
     "tEn": "Por el lunes is not used for a deadline. A deadline takes para."
    }
   },
   "why": "期限：para + 日子或日期。",
   "whyEn": "Deadline: para + day or date."
  },
  {
   "id": "farmacia",
   "set": "hay-estar",
   "sit": "你刚搬来这一带，不知道附近有没有药店，就问邻居。",
   "sitEn": "You are new in the neighbourhood. You do not know whether a pharmacy exists nearby, so you ask a neighbour.",
   "cue": "不知道附近有没有药店",
   "cueEn": "You do not know whether a pharmacy exists nearby",
   "frame": "¿___ una farmacia por aquí?",
   "fill": {
    "hay": "Hay",
    "estar": "Está"
   },
   "answer": "hay",
   "intents": [
    {
     "form": "hay",
     "t": "有没有",
     "tEn": "Whether one exists"
    },
    {
     "form": "estar",
     "t": "某一家在哪儿",
     "tEn": "Where a particular one is"
    }
   ],
   "others": {
    "estar": {
     "ok": false,
     "t": "不说 *¿Está una farmacia…?。带 un / una、对方还不知道的东西，用 hay。",
     "tEn": "*¿Está una farmacia…? is not possible. With un / una, for something not yet known, Spanish uses hay."
    }
   },
   "why": "存在、第一次提到：hay + una。",
   "whyEn": "Existence, first mention: hay + una."
  },
  {
   "id": "farmacia-sol",
   "set": "hay-estar",
   "sit": "邻居跟你提过 Farmacia Sol。你们都知道说的是哪一家，你问它在哪儿。",
   "sitEn": "A neighbour has told you about the Farmacia Sol. You both know which pharmacy you mean; you ask where it is.",
   "cue": "你们都知道说的是哪一家",
   "cueEn": "You both know which pharmacy you mean",
   "frame": "¿Dónde ___ la Farmacia Sol?",
   "fill": {
    "hay": "hay",
    "estar": "está"
   },
   "answer": "estar",
   "intents": [
    {
     "form": "hay",
     "t": "有没有",
     "tEn": "Whether one exists"
    },
    {
     "form": "estar",
     "t": "我们都知道的那一家在哪儿",
     "tEn": "Where the one we both know is"
    }
   ],
   "others": {
    "hay": {
     "ok": false,
     "t": "不说 *¿Dónde hay la Farmacia Sol?。有名字的、已知的地方用 estar 定位。",
     "tEn": "*¿Dónde hay la Farmacia Sol? is not possible. A named, known place is located with estar."
    }
   },
   "why": "已知的、确定的地方：la … + está。",
   "whyEn": "A known, specific place: la … + está."
  },
  {
   "id": "museos",
   "set": "hay-estar",
   "sit": "朋友没来过你住的城市。你第一次告诉她，那里有两家博物馆。",
   "sitEn": "A friend has never been to your town. You tell her, for the first time, that it has two museums.",
   "cue": "第一次告诉她",
   "cueEn": "for the first time",
   "frame": "En mi ciudad ___ dos museos.",
   "fill": {
    "hay": "hay",
    "estar": "están"
   },
   "answer": "hay",
   "intents": [
    {
     "form": "hay",
     "t": "有这些东西：新信息",
     "tEn": "That they exist: new information"
    },
    {
     "form": "estar",
     "t": "我们都知道的那几家在哪儿",
     "tEn": "Where the ones we both know are"
    }
   ],
   "others": {
    "estar": {
     "ok": false,
     "t": "带数字、第一次提到的东西，用 hay，不用 están。",
     "tEn": "With a number and something mentioned for the first time, Spanish uses hay, not están."
    }
   },
   "why": "第一次提到，带数字：hay + dos。",
   "whyEn": "First mention with a number: hay + dos."
  },
  {
   "id": "llaves",
   "set": "hay-estar",
   "sit": "朋友在找她的钥匙。你看见了：就在桌上。",
   "sitEn": "Your friend is looking for her keys. You can see them: they are on the table.",
   "cue": "她的钥匙",
   "cueEn": "her keys",
   "frame": "Tus llaves ___ en la mesa.",
   "fill": {
    "hay": "hay",
    "estar": "están"
   },
   "answer": "estar",
   "intents": [
    {
     "form": "hay",
     "t": "有一些钥匙",
     "tEn": "That some keys exist"
    },
    {
     "form": "estar",
     "t": "她的钥匙在哪儿",
     "tEn": "Where her keys are"
    }
   ],
   "others": {
    "hay": {
     "ok": false,
     "t": "不说 *Tus llaves hay…。tus llaves 是已知的、确定的：están。",
     "tEn": "*Tus llaves hay… is not possible. Tus llaves are known and specific: están."
    }
   },
   "why": "物主词 + 名词是确定的东西：están。",
   "whyEn": "Possessive + noun is specific: están."
  },
  {
   "id": "cajero",
   "set": "hay-estar",
   "sit": "你要取现金。哪台取款机都行，你不知道附近有没有，也不知道在哪儿。",
   "sitEn": "You need cash. Any cash machine will do; you do not know whether there is one nearby, or where.",
   "cue": "哪台取款机都行",
   "cueEn": "Any cash machine will do",
   "frame": "¿Dónde ___ un cajero?",
   "fill": {
    "hay": "hay",
    "estar": "está"
   },
   "answer": "hay",
   "intents": [
    {
     "form": "hay",
     "t": "有没有、在哪儿：随便哪一台",
     "tEn": "Whether one exists, and where: any one"
    },
    {
     "form": "estar",
     "t": "某一台确定的在哪儿",
     "tEn": "Where one particular machine is"
    }
   ],
   "others": {
    "estar": {
     "ok": false,
     "t": "不说 *¿Dónde está un cajero?。带 un、随便哪一台，即使前面有 dónde 也用 hay。",
     "tEn": "*¿Dónde está un cajero? is not possible. With un, for any cash machine, Spanish keeps hay even after dónde."
    }
   },
   "why": "un cajero 不是确定的某一台：hay。",
   "whyEn": "un cajero is not a specific one: hay.",
   "trap": "疑问词 dónde 看起来像是要用 estar。决定的是 un（随便哪个）还是 el（我们知道的那个）。",
   "trapEn": "The question word dónde looks like a cue for estar. What decides is un (any one) against el (the one we know)."
  }
 ],
 "swaps": [
  {
   "id": "pablo",
   "set": "ser-estar",
   "frame": "Pablo ___ aburrido.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "from": "estar",
   "to": "ser",
   "fromMeans": "Pablo 觉得无聊（在这个会上）。",
   "fromMeansEn": "Pablo is bored (in this meeting).",
   "change": "fact",
   "means": [
    {
     "t": "他刚才觉得无聊，现在不了",
     "tEn": "He was bored earlier, not now"
    },
    {
     "t": "Pablo 是个无聊的人",
     "tEn": "Pablo is a boring person",
     "ok": true
    },
    {
     "t": "他一直都觉得无聊",
     "tEn": "He feels bored all the time"
    }
   ],
   "why": "ser aburrido 是特点：无聊的人。estar aburrido 是感受：觉得无聊。",
   "whyEn": "ser aburrido is a characteristic: boring. estar aburrido is a feeling: bored."
  },
  {
   "id": "parque",
   "set": "por-para",
   "frame": "Voy ___ el parque.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "from": "por",
   "to": "para",
   "fromMeans": "我从公园穿过去（公园在我路上）。",
   "fromMeansEn": "I go through the park (it is on my way).",
   "change": "fact",
   "means": [
    {
     "t": "公园现在是我要去的地方",
     "tEn": "The park is now where I am heading",
     "ok": true
    },
    {
     "t": "我每天都穿过公园",
     "tEn": "I go through the park every day"
    },
    {
     "t": "我是因为公园才去的",
     "tEn": "I go because of the park"
    }
   ],
   "why": "para + 地点：要去的地方。por + 地点：经过的地方。",
   "whyEn": "para + place: the destination. por + place: the way through."
  },
  {
   "id": "museo",
   "set": "hay-estar",
   "frame": "___ un museo en el centro.",
   "fill": {
    "hay": "Hay",
    "estar": "Está"
   },
   "from": "hay",
   "to": "estar",
   "fromMeans": "市中心有一家博物馆（新信息）。",
   "fromMeansEn": "There is a museum in the centre (new information).",
   "change": "invalid",
   "why": "带 un、第一次提到，只能用 hay。要用 está，博物馆得是已知的：El museo está en el centro。",
   "whyEn": "With un and a first mention, only hay is possible. To use está, the museum must be known: El museo está en el centro."
  },
  {
   "id": "gracias",
   "set": "por-para",
   "frame": "Gracias ___ el regalo.",
   "fill": {
    "por": "por",
    "para": "para"
   },
   "from": "por",
   "to": "para",
   "fromMeans": "谢谢你的礼物。",
   "fromMeansEn": "Thank you for the present.",
   "change": "invalid",
   "why": "不说 *Gracias para：礼物是道谢的原因，所以用 por。",
   "whyEn": "*Gracias para is not said: the present is the reason for the thanks, so por."
  },
  {
   "id": "javier",
   "set": "ser-estar",
   "frame": "Javier ___ listo.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "from": "ser",
   "to": "estar",
   "fromMeans": "Javier 很聪明。",
   "fromMeansEn": "Javier is clever.",
   "change": "fact",
   "means": [
    {
     "t": "Javier 只有今天聪明",
     "tEn": "Javier is clever today only"
    },
    {
     "t": "Javier 看起来聪明",
     "tEn": "Javier seems clever"
    },
    {
     "t": "Javier 准备好了",
     "tEn": "Javier is ready",
     "ok": true
    }
   ],
   "why": "estar listo = 准备好了；ser listo = 聪明。",
   "whyEn": "estar listo = ready; ser listo = clever."
  },
  {
   "id": "concierto",
   "set": "ser-estar",
   "frame": "El concierto ___ en el teatro.",
   "fill": {
    "ser": "es",
    "estar": "está"
   },
   "from": "ser",
   "to": "estar",
   "fromMeans": "音乐会在剧院举行。",
   "fromMeansEn": "The concert takes place in the theatre.",
   "change": "invalid",
   "why": "活动在哪儿举行用 ser。estar 要用在东西或建筑上：El teatro está en el centro。",
   "whyEn": "Where an event takes place is ser. Estar needs a thing or a building: El teatro está en el centro."
  }
 ],
 "reads": [
  {
   "id": "malo",
   "set": "ser-estar",
   "form": "estar",
   "tl": "Mi hermano está malo.",
   "mark": "está",
   "opts": [
    {
     "t": "他是个坏人",
     "tEn": "He is a bad person"
    },
    {
     "t": "他生病了",
     "tEn": "He is ill",
     "ok": true
    },
    {
     "t": "他在学校表现不好",
     "tEn": "He behaves badly at school"
    }
   ],
   "why": "estar malo（说人）= 生病。ser malo = 坏。",
   "whyEn": "estar malo (of a person) = to be ill. ser malo = to be bad."
  },
  {
   "id": "por-ti",
   "set": "por-para",
   "form": "por",
   "tl": "Lo hago por ti.",
   "mark": "por",
   "opts": [
    {
     "t": "你是原因：我是为了你、或者替你做的",
     "tEn": "You are the reason: I do it for your sake, or in your place",
     "ok": true
    },
    {
     "t": "你会收到它：这是做给你的东西",
     "tEn": "You will receive it: it is something made for you"
    },
    {
     "t": "我在去你家的路上做这件事",
     "tEn": "I do it on the way to your place"
    }
   ],
   "why": "por + 人：原因，或者替某人做。收到的人是 para ti。",
   "whyEn": "por + person: the cause, or acting on someone’s behalf. A recipient would be para ti."
  },
  {
   "id": "hotel",
   "set": "hay-estar",
   "form": "hay",
   "tl": "¿Hay un hotel cerca?",
   "mark": "Hay",
   "opts": [
    {
     "t": "说话人订了一家酒店，正在找它",
     "tEn": "The speaker has booked a hotel and is looking for it"
    },
    {
     "t": "说话人知道这家酒店，问它开没开门",
     "tEn": "The speaker knows the hotel and asks whether it is open"
    },
    {
     "t": "说话人不知道附近有没有酒店",
     "tEn": "The speaker does not know whether any hotel exists nearby",
     "ok": true
    }
   ],
   "why": "hay + un：有没有。订好的、已知的酒店要问 ¿Dónde está el hotel?",
   "whyEn": "hay + un: existence. For a booked, known hotel: ¿Dónde está el hotel?"
  },
  {
   "id": "reunion",
   "set": "ser-estar",
   "form": "ser",
   "tl": "La reunión es en la sala 2.",
   "mark": "es",
   "opts": [
    {
     "t": "会议在 2 号会议室举行",
     "tEn": "The meeting takes place in room 2",
     "ok": true
    },
    {
     "t": "这句话错了：地点要用 está",
     "tEn": "The sentence is wrong: a place needs está"
    },
    {
     "t": "开会的人此刻坐在 2 号会议室里",
     "tEn": "The people from the meeting are sitting in room 2 at this moment"
    }
   ],
   "why": "会议是活动；活动在哪儿举行用 ser。这句话是对的。",
   "whyEn": "A meeting is an event; where it takes place is ser. The sentence is correct."
  },
  {
   "id": "informe",
   "set": "por-para",
   "form": "para",
   "tl": "El informe es para el lunes.",
   "mark": "para",
   "opts": [
    {
     "t": "报告的内容是关于星期一的",
     "tEn": "The report is about Monday"
    },
    {
     "t": "星期一是期限",
     "tEn": "Monday is the deadline",
     "ok": true
    },
    {
     "t": "写报告要花整个星期一",
     "tEn": "Writing the report takes the whole of Monday"
    }
   ],
   "why": "para + 日子：期限。",
   "whyEn": "para + day: the deadline."
  }
 ],
 "own": [
  {
   "id": "ahora",
   "set": "ser-estar",
   "must": "estar",
   "intent": "你此刻的状态",
   "intentEn": "how you are right now",
   "prompt": "你现在怎么样？写一句话，用 estar 和一个表示“现在”的词（ahora、hoy、en este momento）。",
   "promptEn": "How are you right now? Write one sentence with estar and a word that ties it to now (ahora, hoy, en este momento).",
   "checks": [
    {
     "t": "estar 的一个形式（estoy）",
     "tEn": "a form of estar (estoy)",
     "any": [
      "estoy"
     ]
    },
    {
     "t": "把它定在此刻的词（ahora、hoy……）",
     "tEn": "a word that ties it to now (ahora, hoy …)",
     "any": [
      "ahora",
      "hoy",
      "en este momento",
      "esta mañana",
      "esta tarde",
      "esta noche"
     ]
    }
   ],
   "adult": {
    "prompt": "写两三句话：先说你是什么样的人（ser），再说你此刻怎么样（estar + 表示“现在”的词）。",
    "promptEn": "Two or three sentences: first what you are like as a person (ser), then how you are right now (estar + a word for now).",
    "checks": [
     {
      "t": "estar 的一个形式（estoy）",
      "tEn": "a form of estar (estoy)",
      "any": [
       "estoy"
      ]
     },
     {
      "t": "把它定在此刻的词（ahora、hoy……）",
      "tEn": "a word that ties it to now (ahora, hoy …)",
      "any": [
       "ahora",
       "hoy",
       "en este momento",
       "esta mañana",
       "esta tarde",
       "esta noche"
      ]
     },
     {
      "t": "ser 的一个形式（soy）",
      "tEn": "a form of ser (soy)",
      "any": [
       "soy"
      ]
     }
    ]
   }
  },
  {
   "id": "meta",
   "set": "por-para",
   "must": "para",
   "intent": "你的目的",
   "intentEn": "your goal",
   "prompt": "你为什么学西班牙语？用一句话说出你的目的：para + 动词原形。",
   "promptEn": "Why are you learning Spanish? Give your goal in one sentence: para + infinitive.",
   "checks": [
    {
     "t": "para 后面紧跟动词原形",
     "tEn": "para followed directly by an infinitive",
     "next": {
      "after": [
       "para"
      ],
      "suffix": [
       "ar",
       "er",
       "ir",
       "arme",
       "erme",
       "irme",
       "arse",
       "erse",
       "irse"
      ]
     }
    }
   ],
   "adult": {
    "prompt": "写两三句话：你的目的（para + 动词原形），再加一个原因（por + 名词，或 porque）。",
    "promptEn": "Two or three sentences: your goal (para + infinitive), and one cause (por + noun, or porque).",
    "checks": [
     {
      "t": "para 后面紧跟动词原形",
      "tEn": "para followed directly by an infinitive",
      "next": {
       "after": [
        "para"
       ],
       "suffix": [
        "ar",
        "er",
        "ir",
        "arme",
        "erme",
        "irme",
        "arse",
        "erse",
        "irse"
       ]
      }
     },
     {
      "t": "por 或 porque",
      "tEn": "por or porque",
      "any": [
       "por",
       "porque"
      ]
     }
    ]
   }
  },
  {
   "id": "calle",
   "set": "hay-estar",
   "must": "hay",
   "intent": "你那条街上有什么",
   "intentEn": "that something exists in your street",
   "prompt": "对一个没见过你那条街的人说一样那里有的东西：hay + un / una / 数字。",
   "promptEn": "Tell someone who has never seen your street one thing that exists there: hay + un / una / a number.",
   "checks": [
    {
     "t": "hay",
     "tEn": "hay",
     "any": [
      "hay"
     ]
    },
    {
     "t": "hay 后面紧跟 un / una / 数字 / muchos……",
     "tEn": "hay followed directly by un / una / a number / muchos …",
     "next": {
      "after": [
       "hay"
      ],
      "in": [
       "un",
       "una",
       "dos",
       "tres",
       "cuatro",
       "cinco",
       "muchos",
       "muchas",
       "mucha",
       "mucho",
       "varios",
       "varias",
       "unos",
       "unas",
       "algunos",
       "algunas"
      ]
     }
    }
   ],
   "adult": {
    "prompt": "写两三句话：你那条街上有什么（hay + un / una / 数字），再说一个确定的地方在哪儿（el / la … está）。",
    "promptEn": "Two or three sentences: one thing that exists in your street (hay + un / una / a number), then where one specific place is (el / la … está).",
    "checks": [
     {
      "t": "hay",
      "tEn": "hay",
      "any": [
       "hay"
      ]
     },
     {
      "t": "hay 后面紧跟 un / una / 数字 / muchos……",
      "tEn": "hay followed directly by un / una / a number / muchos …",
      "next": {
       "after": [
        "hay"
       ],
       "in": [
        "un",
        "una",
        "dos",
        "tres",
        "cuatro",
        "cinco",
        "muchos",
        "muchas",
        "mucha",
        "mucho",
        "varios",
        "varias",
        "unos",
        "unas",
        "algunos",
        "algunas"
       ]
      }
     },
     {
      "t": "está 或 están",
      "tEn": "está or están",
      "any": [
       "está",
       "están"
      ]
     }
    ]
   }
  },
  {
   "id": "gracias",
   "set": "por-para",
   "must": "por",
   "intent": "你道谢的原因",
   "intentEn": "the reason for your thanks",
   "prompt": "为别人替你做的一件具体的事道谢：Gracias por …",
   "promptEn": "Thank someone for one specific thing they did for you: Gracias por …",
   "checks": [
    {
     "t": "gracias por",
     "tEn": "gracias por",
     "any": [
      "gracias por"
     ]
    }
   ],
   "avoid": [
    {
     "t": "没有 gracias para",
     "tEn": "no “gracias para”",
     "any": [
      "gracias para"
     ]
    }
   ],
   "adult": {
    "prompt": "写两三句话：为一件具体的事道谢（gracias por …），再说一件礼物是给谁的（para + 人）。",
    "promptEn": "Two or three sentences: thank someone for something specific (gracias por …), then say who a present is for (para + person).",
    "checks": [
     {
      "t": "gracias por",
      "tEn": "gracias por",
      "any": [
       "gracias por"
      ]
     },
     {
      "t": "para",
      "tEn": "para",
      "any": [
       "para"
      ]
     }
    ],
    "avoid": [
     {
      "t": "没有 gracias para",
      "tEn": "no “gracias para”",
      "any": [
       "gracias para"
      ]
     }
    ]
   }
  }
 ],
 "review": [
  "ser / estar + casado、soltero：两个都通用、意思差别很小（西班牙更常说 está casado）。本可以做“换了没差别”的题，因为有地区差异没有放进练习；所以这个包的第 2 步没有“在这里没有实际差别”这一类。",
  "La sopa está muy rica（尝了以后的反应）对 es muy rica（这道菜一般来说好吃）：两个都成立，没有放进练习。请确认是否值得作为“两个都对、意思不同”的题加入。",
  "camarera 一题的反馈提到 Está de camarera；请确认这个说法在西班牙是否自然到可以教给 A2。",
  "Mi hermano está malo = 生病：西班牙的口语说法，拉美更常说 está enfermo。请确认是否保留。",
  "Voy para el parque（往公园去）：请确认在西班牙是否自然（也可以说 Voy hacia el parque / al parque）。",
  "Este verano Elena es camarera：请确认带时间状语时仍然自然。",
  "Estudio español por trabajar en Chile 被说明为“合语法、表示原因”；请确认这个解释可以接受，否则改成“不成立”。"
 ],
 "reviewEn": [
  "ser / estar + casado, soltero: both are used with little difference (está casado is more usual in Spain). It could be a “no real difference” swap item, but because of regional variation it is not in the drills; so step 2 of this pack has no “no real difference” category.",
  "La sopa está muy rica (a reaction on tasting) against es muy rica (the dish is tasty in general): both are possible, so it is not in the drills. Please confirm whether it should be added as a “both correct, different meaning” item.",
  "The feedback of the camarera item mentions Está de camarera; please confirm it is natural enough in Spain to show at A2.",
  "Mi hermano está malo = is ill: colloquial Peninsular usage; Latin America prefers está enfermo. Please confirm it should stay.",
  "Voy para el parque (heading for the park): please confirm it is natural in Spain (Voy hacia el parque / al parque are alternatives).",
  "Este verano Elena es camarera: please confirm it stays natural with the time phrase.",
  "Estudio español por trabajar en Chile is described as grammatical with a causal reading; please confirm, or it should be marked as not possible."
 ]
};
