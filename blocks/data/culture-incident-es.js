/* Data pack for blocks/culture-incident.html (prim:culture-incident): culture-incident-es.
 * Format: see the header of data/culture-incident.js. All incidents are invented; people and places are fictional.
 * Each incident describes these two people in this setting, not a whole culture. No child incidents in this pack.
 * Not yet checked by a native-speaking teacher: see `review`.
 */
KT_DATA["culture-incident-es"] = {
 "id": "culture-incident-es",
 "lang": "es",
 "speech": "es-ES",
 "title": "文化情境判读（西班牙语）",
 "titleEn": "Critical incidents (Spanish)",
 "subtitle": "读一段小误会，找出从哪一句开始不对劲，判断原因，再改写那一句。每件事只讲这两个人、这个场合；西班牙语国家之间差别很大。",
 "subtitleEn": "Read a small misunderstanding, find the line where it starts to go wrong, work out why, then rewrite that line. Each incident is about these two people in this setting; Spanish-speaking countries differ widely.",
 "incidents": [
  {
   "id": "te-invito",
   "title": "“Hoy te invito yo”",
   "titleEn": "“Hoy te invito yo”",
   "kcs": [
    "kt:es-fn-invitations"
   ],
   "people": {
    "a": {
     "name": "Carmen",
     "role": "语言交换活动上认识的朋友",
     "roleEn": "A friend from the language exchange"
    },
    "b": {
     "name": "Tom",
     "role": "来马德里学西班牙语的学生",
     "roleEn": "A student learning Spanish in Madrid"
    }
   },
   "rel": {
    "setting": "语言交换活动之后的酒吧，账单来了",
    "settingEn": "A bar after the language exchange; the bill has just arrived",
    "up": 0,
    "close": 1,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "语言交换活动结束后，Tom 和 Carmen 在酒吧喝了点东西。服务员把账单放在桌上。",
     "narrEn": "After the language exchange, Tom and Carmen have a drink in a bar. The waiter puts the bill on the table."
    },
    {
     "who": "a",
     "text": "Deja, deja. Hoy te invito yo."
    },
    {
     "who": "b",
     "text": "No, no. Pagamos a medias. Toma, aquí tienes mis cuatro euros."
    },
    {
     "who": "a",
     "text": "Ah… bueno, como quieras."
    },
    {
     "who": "b",
     "text": "Así es más justo, ¿no?"
    }
   ],
   "problem": [
    2
   ],
   "react": 3,
   "cat": "implicature",
   "why": "Te invito 的意思是“这次我请客”，是一种友好的表示。常见的回应是先谢谢，再说下次自己请。坚持把自己那一份的钱数给对方，听起来像是拒绝这份好意。",
   "whyEn": "Te invito means “this one is on me”; it is a friendly gesture. A common response is to say thanks and add that the next one is on you. Insisting on handing over your exact share can sound like turning the gesture down.",
   "variant": "朋友之间，尤其是学生，各付各的（pagar a medias）也很常见，没有人会介意；也有人先客气一句 No, mujer… 再接受。",
   "variantEn": "Among friends, students especially, splitting the bill (pagar a medias) is also common and nobody minds; some people protest once (No, mujer…) before accepting.",
   "inner": {
    "a": "我只是想请他喝一杯，因为今天聊得很开心。他把四欧元数给我，好像不想欠我什么。",
    "aEn": "I only wanted to buy him a drink because we had a nice chat. He counted out four euros as if he didn't want to owe me anything.",
    "b": "让别人替我付钱不公平。各付各的最清楚，谁也不欠谁。",
    "bEn": "It isn't fair to let someone else pay for me. Each paying their own is clearest; nobody owes anybody."
   },
   "rewrite": {
    "line": 2,
    "purpose": "回应 Carmen 的好意，同时不占她的便宜",
    "purposeEn": "respond to Carmen's offer without taking advantage of her",
    "options": [
     {
      "kind": "good",
      "text": "Muchas gracias, Carmen. La próxima vez invito yo.",
      "reply": "¡Hecho! El jueves pagas tú."
     },
     {
      "kind": "good",
      "text": "¿De verdad? Pues gracias. El próximo café lo pago yo.",
      "reply": "Vale, me parece muy bien."
     },
     {
      "kind": "politeOnly",
      "text": "No, gracias. Pagamos a medias, por favor.",
      "why": "加了 gracias 和 por favor，还是没接受她的好意。",
      "whyEn": "Gracias and por favor are added, but the offer is still turned down."
     },
     {
      "kind": "avoid",
      "act": "不说话，把四欧元放在桌上就走",
      "actEn": "Say nothing, leave four euros on the table and go",
      "why": "没有回应她的话，她更不知道你怎么想。",
      "whyEn": "Her offer gets no answer, so she knows even less what you think."
     },
     {
      "kind": "other",
      "text": "No, Carmen. Pagamos a medias. Aquí tienes mis cuatro euros.",
      "why": "加了名字，意思没变。",
      "whyEn": "A name is added; the meaning is the same."
     }
    ],
    "features": [
     "听出 te invito 是“我请客”，先说谢谢",
     "用“下次我请”来保持公平（La próxima vez invito yo）",
     "语气轻松，像朋友之间"
    ],
    "featuresEn": [
     "Hears te invito as “it's on me” and says thanks first",
     "Keeps things fair with “next time it's on me” (La próxima vez invito yo)",
     "A light tone, as between friends"
    ]
   }
  },
  {
   "id": "enhorabuena-antes",
   "title": "考试前说 ¡Enhorabuena!",
   "titleEn": "¡Enhorabuena! before the test",
   "kcs": [
    "kt:es-fn-celebrations-wishes"
   ],
   "people": {
    "a": {
     "name": "Lucía",
     "role": "合租的室友",
     "roleEn": "A flatmate"
    },
    "b": {
     "name": "Anna",
     "role": "合租的室友，在学西班牙语",
     "roleEn": "A flatmate who is learning Spanish"
    }
   },
   "rel": {
    "setting": "合租公寓的厨房，晚上",
    "settingEn": "The kitchen of a shared flat, in the evening",
    "up": 0,
    "close": 1,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "晚上，Anna 在厨房碰到室友 Lucía。Lucía 明天要考驾照。",
     "narrEn": "In the evening Anna meets her flatmate Lucía in the kitchen. Lucía has her driving test tomorrow."
    },
    {
     "who": "a",
     "text": "Mañana tengo el examen de conducir. Estoy muy nerviosa."
    },
    {
     "who": "b",
     "text": "¡Enhorabuena, Lucía!"
    },
    {
     "who": "a",
     "text": "¿Enhorabuena? Pero si todavía no he aprobado…"
    },
    {
     "who": "b",
     "text": "Perdona. No sé cómo se dice."
    }
   ],
   "problem": [
    2
   ],
   "react": 3,
   "cat": "wording",
   "why": "¡Enhorabuena! 是在事情做成之后祝贺用的（通过了考试、找到了工作）。事情还没发生时要祝好运：¡Suerte! ／ ¡Mucha suerte! ／ ¡Que tengas suerte!",
   "whyEn": "¡Enhorabuena! congratulates someone on something already achieved (a passed exam, a new job). Before the event you wish luck: ¡Suerte! / ¡Mucha suerte! / ¡Que tengas suerte!",
   "variant": "多数人能猜到 Anna 是好意，笑一笑就过去了；也有人会直接教她一句 Se dice «¡suerte!»。",
   "variantEn": "Most people would guess that Anna means well and laugh it off; some would simply teach her: Se dice «¡suerte!».",
   "inner": {
    "a": "她祝贺我？我还没考呢。大概是用错了词，不过我本来就紧张，听了更紧张。",
    "aEn": "She's congratulating me? I haven't taken it yet. Probably the wrong word, but I was nervous already and this didn't help.",
    "b": "我想给她打气。Enhorabuena 不就是别人有好事的时候说的吗？",
    "bEn": "I wanted to encourage her. Isn't enhorabuena what you say when something good happens to someone?"
   },
   "rewrite": {
    "line": 2,
    "purpose": "在考试前给 Lucía 打气",
    "purposeEn": "encourage Lucía before her test",
    "options": [
     {
      "kind": "good",
      "text": "¡Mucha suerte, Lucía! Seguro que apruebas.",
      "reply": "Gracias. Mañana te cuento."
     },
     {
      "kind": "good",
      "text": "¡Que tengas suerte mañana!",
      "reply": "¡Gracias! La necesito."
     },
     {
      "kind": "other",
      "text": "¡Felicidades, Lucía!",
      "why": "换了一个词，可 ¡Felicidades! 也是祝贺已经发生的好事（或生日）。",
      "whyEn": "A different word, but ¡Felicidades! also congratulates on something that has happened (or a birthday)."
     },
     {
      "kind": "other",
      "text": "¡Enhorabuena por el examen, Lucía!",
      "why": "说得更具体了，enhorabuena 还在：考试还没考。",
      "whyEn": "More specific, but enhorabuena is still there and the test has not happened yet."
     },
     {
      "kind": "avoid",
      "act": "只点点头，不说话",
      "actEn": "Just nod and say nothing",
      "why": "没说错话，可是也没给她打气。",
      "whyEn": "Nothing wrong is said, but she gets no encouragement either."
     }
    ],
    "features": [
     "事情还没发生：祝好运（suerte），不祝贺（enhorabuena）",
     "还是在给对方打气",
     "可以加一句有信心的话，比如 Seguro que apruebas"
    ],
    "featuresEn": [
     "The event has not happened yet: wish luck (suerte), do not congratulate (enhorabuena)",
     "Still encourages her",
     "Optionally adds confidence, e.g. Seguro que apruebas"
    ]
   }
  },
  {
   "id": "vecina-usted",
   "title": "电梯里的 “Oye, ¿y tú…?”",
   "titleEn": "“Oye, ¿y tú…?” in the lift",
   "kcs": [
    "kt:es-soc-tu-usted"
   ],
   "people": {
    "a": {
     "name": "doña Pilar",
     "role": "住在楼上的邻居，八十岁左右",
     "roleEn": "An upstairs neighbour, about eighty"
    },
    "b": {
     "name": "Ken",
     "role": "刚搬进来的学生",
     "roleEn": "A student who has just moved in"
    }
   },
   "rel": {
    "setting": "公寓楼的电梯里，第一次见面",
    "settingEn": "The lift of a block of flats; they have never met",
    "up": 1,
    "close": 0,
    "formal": 1
   },
   "lines": [
    {
     "who": "n",
     "narr": "Ken 刚搬进这栋楼。早上在电梯里，他第一次碰到一位年纪很大的邻居。",
     "narrEn": "Ken has just moved into the building. In the lift one morning he meets an elderly neighbour for the first time."
    },
    {
     "who": "a",
     "text": "Buenos días, joven. ¿Es usted el nuevo vecino del segundo?"
    },
    {
     "who": "b",
     "text": "Sí. Oye, ¿y tú en qué piso vives?"
    },
    {
     "who": "a",
     "text": "¿«Oye»? … Vivo en el tercero, joven. Desde hace cuarenta años."
    },
    {
     "who": "b",
     "text": "¡Qué bien! Pues hasta luego."
    }
   ],
   "problem": [
    2
   ],
   "react": 3,
   "cat": "register",
   "why": "doña Pilar 对 Ken 用的是 usted。对第一次见面的年长者回一句 Oye, ¿y tú…?，不少人会觉得太随便。稳妥的做法是跟着对方用 usted，等对方说可以用 tú 再换。",
   "whyEn": "Doña Pilar addresses Ken as usted. Answering an older person you have just met with Oye, ¿y tú…? strikes many people as too familiar. The safe move is to mirror usted and switch only when you are offered tú.",
   "variant": "西班牙用 tú 的范围很宽，不少年长的人会马上说 Háblame de tú；拉丁美洲很多地方 usted 用得更多。看对方怎么称呼你，是最可靠的线索。",
   "variantEn": "Tú is widely used in Spain and many older people will say Háblame de tú straight away; in much of Latin America usted is more frequent. How the other person addresses you is the most reliable clue.",
   "inner": {
    "a": "我对他说“您”，他回我一句 oye、tú，像在跟同学说话。年轻人现在都这样，不过第一次见面，我还是愣了一下。",
    "aEn": "I said usted and he came back with oye and tú, as if I were a classmate. Young people talk like that now, but at a first meeting it still threw me.",
    "b": "课上一直用 tú，大家都说西班牙人不太用 usted。我只是想表示友好。",
    "bEn": "We always use tú in class, and everyone says Spaniards hardly use usted. I was only trying to be friendly."
   },
   "rewrite": {
    "line": 2,
    "purpose": "回答邻居的问题，并友好地问她住哪一层",
    "purposeEn": "answer the neighbour and ask in a friendly way where she lives",
    "options": [
     {
      "kind": "good",
      "text": "Sí, soy Ken. Y usted, ¿en qué piso vive?",
      "reply": "En el tercero. Encantada, Ken."
     },
     {
      "kind": "good",
      "text": "Sí, señora. Me llamo Ken. ¿Usted también vive aquí?",
      "reply": "Sí, en el tercero. Bienvenido."
     },
     {
      "kind": "politeOnly",
      "text": "Sí. Oye, por favor, ¿y tú en qué piso vives?",
      "why": "加了 por favor，oye 和 tú 还在。",
      "whyEn": "Por favor is added; oye and tú are still there."
     },
     {
      "kind": "avoid",
      "act": "只说 Sí，然后低头看手机",
      "actEn": "Say only Sí, then look down at your phone",
      "why": "称呼的问题躲开了，也没有和邻居认识一下。",
      "whyEn": "The address problem is dodged, and so is getting to know the neighbour."
     },
     {
      "kind": "other",
      "text": "Sí. Oye, ¿y tú vives en este edificio?",
      "why": "问的内容变了，称呼没变。",
      "whyEn": "The question changes; the form of address does not."
     }
    ],
    "features": [
     "跟着对方用 usted（动词用第三人称：vive）",
     "不用 oye 开头",
     "还是友好地把问题问了"
    ],
    "featuresEn": [
     "Mirrors her usted (third-person verb: vive)",
     "Does not open with oye",
     "Still asks the friendly question"
    ]
   }
  },
  {
   "id": "sobremesa",
   "title": "吃完就走",
   "titleEn": "Leaving as soon as the plate is empty",
   "kcs": [
    "kt:es-soc-meals-timing",
    "kt:es-soc-intercultural"
   ],
   "people": {
    "a": {
     "name": "Elena",
     "role": "朋友 Pablo 的妈妈，今天的主人",
     "roleEn": "Her friend Pablo's mother, today's host"
    },
    "b": {
     "name": "Lisa",
     "role": "Pablo 的同学，第一次来做客",
     "roleEn": "Pablo's classmate, a first-time guest"
    }
   },
   "rel": {
    "setting": "星期天，朋友父母家的午饭，刚吃完甜点",
    "settingEn": "Sunday lunch at a friend's parents' home; dessert has just been finished",
    "up": 1,
    "close": 1,
    "formal": 1
   },
   "lines": [
    {
     "who": "n",
     "narr": "星期天，Lisa 在朋友 Pablo 的父母家吃午饭。下午三点半，甜点刚吃完，大家还坐在桌边。",
     "narrEn": "On Sunday Lisa has lunch at her friend Pablo's parents' home. It is half past three, dessert is just finished and everyone is still at the table."
    },
    {
     "who": "a",
     "text": "¿Te ha gustado la paella, Lisa?"
    },
    {
     "who": "b",
     "text": "Sí, mucho. Estaba muy rica. Bueno, ya he terminado. Me voy. ¡Adiós!"
    },
    {
     "who": "a",
     "text": "¿Ya te vas? Si todavía no hemos tomado el café…"
    },
    {
     "who": "b",
     "text": "No, gracias. No quiero molestar más."
    }
   ],
   "problem": [
    2
   ],
   "react": 3,
   "cat": "topic",
   "why": "话本身没有错，问题在时机：盘子一空就起身。在西班牙不少家庭里，饭后大家还会坐着喝咖啡、聊天（la sobremesa），马上离开容易让主人以为你待得不舒服。",
   "whyEn": "Nothing is wrong with the words; the problem is the moment: getting up the minute the plate is empty. In many homes in Spain people stay at the table for coffee and talk (la sobremesa), and leaving at once can make the hosts think you were not comfortable.",
   "variant": "也有家庭并不在意，尤其是你事先说过几点要走。各家习惯不同，拉丁美洲各国也不一样。",
   "variantEn": "Some families do not mind at all, especially if you said beforehand when you had to leave. Habits differ from family to family, and across Latin American countries too.",
   "inner": {
    "a": "她刚吃完就要走？是不是我们让她不自在了？咖啡还没上呢，我还想多了解她一点。",
    "aEn": "Leaving the moment she has finished? Did we make her uncomfortable? The coffee isn't even out, and I wanted to get to know her a bit.",
    "b": "已经吃了两个小时了。吃完还坐着不走，会给人家添麻烦的。",
    "bEn": "We have been eating for two hours. Staying on after the meal would be a burden for them."
   },
   "rewrite": {
    "line": 2,
    "purpose": "告诉主人饭很好吃，做一个让主人高兴的客人",
    "purposeEn": "tell the host the meal was good and be a guest the hosts enjoy having",
    "options": [
     {
      "kind": "good",
      "text": "Sí, mucho. Estaba muy rica. ¿Os ayudo a preparar el café?",
      "reply": "No, no, tú quédate sentada. Ahora lo traigo."
     },
     {
      "kind": "good",
      "text": "Sí, estaba muy rica. Tengo que irme a las cinco, pero antes tomo un café con vosotros.",
      "reply": "¡Claro! Hay tiempo de sobra."
     },
     {
      "kind": "politeOnly",
      "text": "Sí, mucho. Muchas gracias por todo. Perdón, me voy ya. ¡Adiós!",
      "why": "加了感谢和 perdón，还是一吃完就走。",
      "whyEn": "Thanks and perdón are added, but she still leaves the minute the meal ends."
     },
     {
      "kind": "avoid",
      "act": "不说话，一直看手机，等别人先站起来",
      "actEn": "Say nothing and look at your phone until someone else gets up",
      "why": "人是留下了，可是没有夸饭菜，也没有和大家聊。",
      "whyEn": "She stays, but neither praises the food nor joins the talk."
     },
     {
      "kind": "other",
      "text": "Sí, mucho. La paella estaba muy rica y el postre también. Me voy. ¡Adiós!",
      "why": "夸得更多了，离开的时机没变。",
      "whyEn": "More praise, but the moment of leaving is unchanged."
     }
    ],
    "features": [
     "不在盘子一空的时候告别：留下来喝咖啡，或者帮忙",
     "真要早走，说出几点、为什么，并且先坐一会儿",
     "还是夸了饭菜"
    ],
    "featuresEn": [
     "No goodbye the minute the plate is empty: stays for coffee or offers to help",
     "If she must leave early, says when and stays a while first",
     "Still praises the food"
    ]
   }
  },
  {
   "id": "dos-besos",
   "title": "第一次见面的两个吻",
   "titleEn": "Two kisses at a first meeting",
   "kcs": [
    "kt:es-soc-greeting-customs",
    "kt:es-soc-intercultural"
   ],
   "people": {
    "a": {
     "name": "Marta",
     "role": "朋友的朋友",
     "roleEn": "A friend of a friend"
    },
    "b": {
     "name": "Mark",
     "role": "来马德里不久的学生",
     "roleEn": "A student who has not been in Madrid long"
    }
   },
   "rel": {
    "setting": "马德里，朋友家的聚会",
    "settingEn": "A party at a friend's flat in Madrid",
    "up": 0,
    "close": 0,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "在马德里的一次聚会上，朋友把 Marta 介绍给 Mark。Marta 走近一步，把脸颊凑过来。",
     "narrEn": "At a party in Madrid a friend introduces Marta to Mark. Marta steps closer and brings her cheek towards his."
    },
    {
     "who": "a",
     "text": "¡Hola, Mark! Encantada."
    },
    {
     "who": "b",
     "text": "¡Eh! Perdona, ¿qué haces?"
    },
    {
     "who": "a",
     "text": "Ay, perdona… Solo quería saludarte."
    },
    {
     "who": "b",
     "text": "Ah. Hola. Mucho gusto."
    }
   ],
   "problem": [
    2
   ],
   "react": 3,
   "cat": "implicature",
   "why": "在西班牙，朋友聚会上第一次见面时贴两下脸颊（dar dos besos）常常只是“你好”的意思，没有别的含义。Mark 没看出这是打招呼。",
   "whyEn": "In Spain, at a party among friends, two cheek kisses (dar dos besos) at a first meeting are often simply “hello” and mean nothing more. Mark did not read the gesture as a greeting.",
   "variant": "不是每个人、每个场合都这样：正式场合多半握手，拉丁美洲很多地方是一个吻，也有人只挥挥手。不习惯的话，可以先伸出手，再说一句话。",
   "variantEn": "Not everyone does this everywhere: formal settings usually call for a handshake, much of Latin America gives one kiss, and some people just wave. If you are not comfortable, hold out your hand first and say so.",
   "inner": {
    "a": "我只是像平时一样打招呼，他那样一说，好像我做了什么奇怪的事。有点尴尬。",
    "aEn": "I was only saying hello the way I always do, and he reacted as if I had done something strange. Rather awkward.",
    "b": "我们才刚认识，她为什么靠这么近？在我的国家，第一次见面是握手。",
    "bEn": "We have only just met; why is she so close? In my country you shake hands the first time."
   },
   "rewrite": {
    "line": 2,
    "purpose": "和 Marta 打招呼、认识一下",
    "purposeEn": "greet Marta and get to know her",
    "options": [
     {
      "kind": "good",
      "text": "¡Hola, Marta! Encantado.",
      "reply": "¿De dónde eres, Mark?"
     },
     {
      "kind": "good",
      "text": "¡Hola, Marta! Encantado. En mi país damos la mano, ¿te importa?",
      "reply": "¡Claro que no! Encantada."
     },
     {
      "kind": "politeOnly",
      "text": "Perdona, por favor, ¿qué haces?",
      "why": "加了 por favor，还是把打招呼当成了奇怪的举动。",
      "whyEn": "Por favor is added, but the greeting is still treated as something strange."
     },
     {
      "kind": "avoid",
      "act": "往后退一步，什么也不说",
      "actEn": "Step back and say nothing",
      "why": "没有打招呼，她更不知道发生了什么。",
      "whyEn": "No greeting at all; she has even less idea what happened."
     },
     {
      "kind": "other",
      "text": "¡Eh! Perdone, ¿qué hace usted?",
      "why": "改成了 usted，问题不在称呼。",
      "whyEn": "It switches to usted, but the form of address was never the problem."
     }
    ],
    "features": [
     "把对方的动作当作打招呼来回应",
     "不习惯贴脸，可以说出自己的习惯（En mi país damos la mano）",
     "语气友好，像在聚会上认识新朋友"
    ],
    "featuresEn": [
     "Responds to the gesture as a greeting",
     "If cheek kisses are uncomfortable, says what he is used to (En mi país damos la mano)",
     "A friendly tone, as when meeting someone at a party"
    ]
   }
  },
  {
   "id": "regalo-luego",
   "title": "“我等会儿再拆”",
   "titleEn": "“I'll open it later”",
   "kcs": [
    "kt:es-fn-celebrations-wishes"
   ],
   "people": {
    "a": {
     "name": "Sofía",
     "role": "今天过生日的同学",
     "roleEn": "A classmate whose birthday it is"
    },
    "b": {
     "name": "Yuki",
     "role": "Sofía 的同学",
     "roleEn": "Sofía's classmate"
    }
   },
   "rel": {
    "setting": "Sofía 家的生日聚会，门口",
    "settingEn": "Sofía's birthday party at her flat; at the front door",
    "up": 0,
    "close": 1,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "Yuki 带着礼物来参加 Sofía 的生日聚会。Sofía 来开门。",
     "narrEn": "Yuki arrives at Sofía's birthday party with a present. Sofía opens the door."
    },
    {
     "who": "b",
     "text": "¡Feliz cumpleaños, Sofía! Toma, esto es para ti."
    },
    {
     "who": "a",
     "text": "¡Gracias! Lo dejo aquí y lo abro luego. Pasa, pasa."
    },
    {
     "who": "b",
     "text": "Vale… ¿Te ayudo con algo?"
    },
    {
     "who": "a",
     "text": "No, no. Ahora vuelvo."
    },
    {
     "who": "n",
     "narr": "Sofía 跑进了厨房。Yuki 一个人站在门口。",
     "narrEn": "Sofía runs into the kitchen. Yuki is left standing alone by the door."
    }
   ],
   "problem": [
    2
   ],
   "react": 4,
   "cat": "none",
   "why": "Yuki 的话没有问题：¡Feliz cumpleaños! 和 esto es para ti 都很得体。Sofía 回答得短，是因为她正忙着自己的事。一次匆忙的回答说明不了“这里的人收到礼物都不在意”。",
   "whyEn": "Yuki said nothing wrong: ¡Feliz cumpleaños! and esto es para ti are just right. Sofía's answer is short because she is busy with something of her own. One hurried reply does not show that “people here don't care about presents”.",
   "variant": "礼物什么时候拆，各家、各人的习惯不同；要是很想知道，可以直接问一句 ¿Es normal aquí abrir los regalos más tarde?",
   "variantEn": "When presents are opened varies between families and people; if you really want to know, just ask: ¿Es normal aquí abrir los regalos más tarde?",
   "inner": {
    "a": "蛋糕还在烤箱里，快糊了，还有十个人马上到。礼物我等会儿一定好好拆，跟 Yuki 没关系。",
    "aEn": "The cake is still in the oven and about to burn, and ten more people are on their way. I'll open the present properly later; it's nothing to do with Yuki.",
    "b": "她看都没看礼物。是我说错了什么，还是这里的人不喜欢当面收礼物？",
    "bEn": "She didn't even look at the present. Did I say something wrong, or do people here not like being handed presents?"
   },
   "rewrite": {
    "line": 3,
    "purpose": "祝 Sofía 生日快乐，做一个不添乱的客人",
    "purposeEn": "wish Sofía a happy birthday and be an easy guest",
    "options": [
     {
      "kind": "good",
      "act": "不用改：生日祝福和问要不要帮忙都很合适，她在忙，就等一等",
      "actEn": "No change: the birthday wish and the offer to help were both fine; she is busy, so just wait"
     },
     {
      "kind": "good",
      "text": "Tranquila, te espero en el salón.",
      "reply": "Gracias, Yuki. Dos minutos y estoy contigo."
     },
     {
      "kind": "over",
      "text": "Perdona, perdona. ¿No te gusta el regalo? Lo siento mucho.",
      "why": "你没有做错什么，一再道歉只会让她更忙。",
      "whyEn": "You did nothing wrong; repeated apologies only give her more to deal with."
     },
     {
      "kind": "over",
      "text": "Disculpe, señora. ¿He hecho algo mal?",
      "why": "对同学改用 usted 和 señora，显得很奇怪，也没有必要。",
      "whyEn": "Switching to usted and señora with a classmate sounds odd and is not needed."
     }
    ],
    "features": [
     "这里不需要改说法",
     "看对方在忙，就等一等，或者说一句让她放心的话",
     "不把一次匆忙的回答当成自己说错了，也不当成“他们都这样”"
    ],
    "featuresEn": [
     "Nothing here needs changing",
     "She is busy: wait, or say something that puts her at ease",
     "Does not take one hurried reply as a mistake, or as “they are all like that”"
    ]
   }
  }
 ],
 "review": [
  "te-invito：坚持各付各的是否真的会让对方不舒服，因人、因年龄而不同；pagar a medias 的说法（也说 pagar a pachas，口语，没有放进练习）",
  "te-invito：Deja, deja 和 ¡Hecho! 对 A2 学习者是否合适",
  "enhorabuena-antes：¿Enhorabuena? Pero si todavía no he aprobado… 的反应是否自然；¡Felicidades! 判为“改动没落在这一类上”",
  "vecina-usted：对年长邻居说 Oye, ¿y tú…? 的失礼程度在西班牙各地、各年龄层感受不同；这里按“稳妥做法是跟着对方用 usted”处理",
  "vecina-usted：¿Es usted el nuevo vecino del segundo? 与 joven 作称呼是否自然；Háblame de tú ／ Tutéame 只写在说明里",
  "sobremesa：下午三点半吃完甜点、饭后喝咖啡聊天是西班牙常见的做法，不是规则；Os ayudo、con vosotros 用了西班牙的 vosotros",
  "sobremesa：¿Te ha gustado la paella? 用现在完成时（西班牙用法）；Si todavía no hemos tomado el café 里 si 的口语用法",
  "dos-besos：两个吻的习惯因国家、场合、性别、年代而不同，这里只写马德里朋友聚会这一种情况；En mi país damos la mano, ¿te importa? 是否自然",
  "regalo-luego：礼物当面拆还是过后拆，这里不下结论；内心独白里的原因是虚构的",
  "没有放进练习、待确认的题材：打喷嚏后说 ¡Salud! ／ ¡Jesús!，对正在吃饭的人说 ¡Que aproveche!，进小店和电梯时打招呼，约会迟到多久算正常",
  "所有 cat、rel 刻度和改写选项的 kind 是编写者判断，需要母语教师逐条核对"
 ],
 "reviewEn": [
  "te-invito: whether insisting on splitting really makes the other person uncomfortable varies by person and age; the phrase pagar a medias (colloquial pagar a pachas is left out)",
  "te-invito: whether Deja, deja and ¡Hecho! suit A2 learners",
  "enhorabuena-antes: whether the reaction ¿Enhorabuena? Pero si todavía no he aprobado… is natural; ¡Felicidades! is marked as a change in the wrong place",
  "vecina-usted: how rude Oye, ¿y tú…? is to an older neighbour differs by region and age group in Spain; treated here as “the safe move is to mirror usted”",
  "vecina-usted: whether ¿Es usted el nuevo vecino del segundo? and joven as a form of address are natural; Háblame de tú / Tutéame appear only in the notes",
  "sobremesa: finishing dessert at 3.30 pm and staying for coffee is common in Spain, not a rule; Os ayudo and con vosotros use Peninsular vosotros",
  "sobremesa: ¿Te ha gustado la paella? uses the present perfect (Peninsular usage); the colloquial si in Si todavía no hemos tomado el café",
  "dos-besos: the two-kiss custom varies by country, setting, gender and generation; only a party among friends in Madrid is described; whether En mi país damos la mano, ¿te importa? is natural",
  "regalo-luego: no claim is made about opening presents at once or later; the reason in the inner monologue is invented",
  "Left out of the drills, to be confirmed: ¡Salud! / ¡Jesús! after a sneeze, ¡Que aproveche! to people who are eating, greeting people on entering a small shop or a lift, how late is normal when meeting friends",
  "Every cat, relationship scale and rewrite kind is the author's judgement and needs checking item by item by a native-speaker teacher"
 ]
};
