/* Data pack for blocks/culture-incident.html (prim:culture-incident): culture-incident-fr.
 * Format: see the header of data/culture-incident.js. All incidents are invented; people and places are fictional.
 * Each incident describes these two people in this setting, not a whole culture. No child incidents in this pack.
 * Not yet checked by a native-speaking teacher: see `review`.
 */
KT_DATA["culture-incident-fr"] = {
 "id": "culture-incident-fr",
 "lang": "fr",
 "speech": "fr-FR",
 "title": "文化情境判读（法语）",
 "titleEn": "Critical incidents (French)",
 "subtitle": "读一段小误会，找出从哪一句开始不对劲，判断原因，再改写那一句。每件事只讲这两个人、这个场合；这里写的是法国，其他法语地区不一定一样。",
 "subtitleEn": "Read a small misunderstanding, find the line where it starts to go wrong, work out why, then rewrite that line. Each incident is about these two people in this setting; it describes France, and other French-speaking places may differ.",
 "incidents": [
  {
   "id": "tu-pharmacie",
   "title": "在药店说 tu",
   "titleEn": "Saying tu at the pharmacy",
   "kcs": [
    "kt:fr-soc-tu-vous"
   ],
   "people": {
    "a": {
     "name": "Mme Laurent",
     "role": "药店的药剂师，五十岁左右",
     "roleEn": "The pharmacist, about fifty"
    },
    "b": {
     "name": "Tom",
     "role": "来里昂学法语的学生",
     "roleEn": "A student learning French in Lyon"
    }
   },
   "rel": {
    "setting": "药店柜台，两人不认识",
    "settingEn": "The pharmacy counter; they do not know each other",
    "up": 1,
    "close": 0,
    "formal": 1
   },
   "lines": [
    {
     "who": "n",
     "narr": "Tom 咳嗽了三天，走进一家药店。柜台后面是一位他不认识的药剂师。",
     "narrEn": "Tom has had a cough for three days and walks into a pharmacy. Behind the counter is a pharmacist he does not know."
    },
    {
     "who": "b",
     "text": "Salut ! Tu as quelque chose pour la toux ?"
    },
    {
     "who": "a",
     "text": "Bonjour, monsieur. Oui, nous avons ce sirop."
    },
    {
     "who": "b",
     "text": "D'accord. Et tu peux me dire le prix ?"
    },
    {
     "who": "a",
     "text": "Huit euros cinquante, monsieur."
    }
   ],
   "problem": [
    1,
    3
   ],
   "react": 2,
   "cat": "register",
   "why": "对不认识的成年人，尤其是店里、药店里的工作人员，法语用 Bonjour, madame 和 vous。Salut 和 tu 是对朋友、家人说的。药剂师用 Bonjour, monsieur 回答，就是在把称呼拉回 vous。",
   "whyEn": "With an adult you do not know, especially someone serving you in a shop or pharmacy, French uses Bonjour, madame and vous. Salut and tu are for friends and family. By answering Bonjour, monsieur the pharmacist is steering the exchange back to vous.",
   "variant": "年轻人之间、有些工作场所里很快就会用 tu；魁北克用 tu 也更普遍。拿不准的时候先用 vous，等对方提出 On se tutoie ?",
   "variantEn": "Young people among themselves, and some workplaces, move to tu quickly; tu is also more widespread in Québec. When unsure, start with vous and wait to be offered On se tutoie ?",
   "inner": {
    "a": "他对我说 Salut、tu，像在跟同学说话。大概是外国学生，我不生气，不过我还是用 monsieur 和 vous 回答。",
    "aEn": "He says Salut and tu to me as if I were a classmate. Probably a foreign student; I'm not angry, but I answer with monsieur and vous all the same.",
    "b": "课上大家都说 tu，Salut 听起来很友好。我想表现得亲切一点。",
    "bEn": "Everyone says tu in class and Salut sounds friendly. I wanted to come across as warm."
   },
   "rewrite": {
    "line": 1,
    "purpose": "向药剂师要止咳的药",
    "purposeEn": "ask the pharmacist for something for a cough",
    "options": [
     {
      "kind": "good",
      "text": "Bonjour, madame. Est-ce que vous avez quelque chose contre la toux ?",
      "reply": "Bonjour ! Oui, bien sûr. Ce sirop est très bien."
     },
     {
      "kind": "good",
      "text": "Bonjour, madame. Je tousse beaucoup. Vous avez un sirop, s'il vous plaît ?",
      "reply": "Oui, tenez. Une cuillère le matin et le soir."
     },
     {
      "kind": "politeOnly",
      "text": "Salut ! Tu as quelque chose pour la toux, s'il te plaît ?",
      "why": "加了 s'il te plaît，Salut 和 tu 都还在。",
      "whyEn": "S'il te plaît is added; Salut and tu are both still there."
     },
     {
      "kind": "avoid",
      "act": "不说话，指一指架子上的一盒药",
      "actEn": "Say nothing and point at a box on the shelf",
      "why": "称呼的问题躲开了，可是药剂师不知道你哪里不舒服。",
      "whyEn": "The address problem is dodged, but the pharmacist does not learn what is wrong with you."
     },
     {
      "kind": "other",
      "text": "Salut ! Tu as un sirop pour la toux ? Je tousse depuis trois jours.",
      "why": "说得更清楚了，称呼没变。",
      "whyEn": "Clearer about the problem, but the form of address is unchanged."
     }
    ],
    "features": [
     "用 Bonjour, madame 开头，不用 Salut",
     "用 vous（vous avez、s'il vous plaît）",
     "还是把要买的东西说清楚了"
    ],
    "featuresEn": [
     "Opens with Bonjour, madame, not Salut",
     "Uses vous (vous avez, s'il vous plaît)",
     "Still says clearly what is needed"
    ]
   }
  },
  {
   "id": "salaire",
   "title": "问新同事挣多少",
   "titleEn": "Asking a new colleague what he earns",
   "kcs": [
    "kt:fr-soc-money"
   ],
   "people": {
    "a": {
     "name": "Julien",
     "role": "同一个部门的同事",
     "roleEn": "A colleague in the same department"
    },
    "b": {
     "name": "Anna",
     "role": "入职第一周的新同事",
     "roleEn": "A colleague in her first week"
    }
   },
   "rel": {
    "setting": "公司的咖啡机旁，休息时间",
    "settingEn": "By the office coffee machine, on a break",
    "up": 0,
    "close": 0,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "Anna 入职第一周。休息的时候，同事 Julien 在咖啡机旁边和她聊了起来。",
     "narrEn": "It is Anna's first week in a new job. On a break, her colleague Julien starts chatting by the coffee machine."
    },
    {
     "who": "a",
     "text": "Alors, ça se passe bien, ta première semaine ?"
    },
    {
     "who": "b",
     "text": "Oui, très bien, merci. Les collègues sont sympas."
    },
    {
     "who": "a",
     "text": "Tant mieux ! L'équipe est super, tu vas voir."
    },
    {
     "who": "b",
     "text": "Et toi, tu gagnes combien par mois ?"
    },
    {
     "who": "a",
     "text": "Euh… ça dépend. Bon, je retourne travailler. À plus tard !"
    }
   ],
   "problem": [
    4
   ],
   "react": 5,
   "cat": "topic",
   "why": "说法和语法都没问题，问题在话题：在法国，刚认识的同事之间一般不问对方挣多少钱，钱的事讲究分寸。可以聊工作本身、来了多久、周末做什么。",
   "whyEn": "The words and grammar are fine; the problem is the topic. In France colleagues who have just met do not usually ask what the other earns; money calls for discretion. Talk about the work itself, how long he has been there, or the weekend.",
   "variant": "很熟的朋友之间，或者在公开谈薪的行业里，有人会说个大概；但对刚认识的同事，这是冒险的话题。",
   "variantEn": "Close friends, or people in fields where pay is openly discussed, may give a rough idea; with a colleague you have just met it is a risky topic.",
   "inner": {
    "a": "工资？这个我连朋友都不怎么说。才认识几天就问，我不知道怎么回答，只好找个理由走开。",
    "aEn": "My salary? I hardly discuss that even with friends. After a few days' acquaintance I didn't know what to say, so I found a reason to leave.",
    "b": "我只是想多了解这家公司，也想表示我对他感兴趣。以前的同事之间会聊这个。",
    "bEn": "I only wanted to learn more about the company and show interest in him. My old colleagues used to talk about it."
   },
   "rewrite": {
    "line": 4,
    "purpose": "和新同事继续聊下去，多了解这份工作",
    "purposeEn": "keep chatting with a new colleague and learn about the job",
    "options": [
     {
      "kind": "good",
      "text": "Et toi, tu travailles ici depuis longtemps ?",
      "reply": "Depuis quatre ans. Le temps passe vite !"
     },
     {
      "kind": "good",
      "text": "Qu'est-ce que tu préfères dans ce travail ?",
      "reply": "Les projets avec les clients. Et les repas du vendredi !"
     },
     {
      "kind": "politeOnly",
      "text": "Excuse-moi, tu gagnes combien par mois, s'il te plaît ?",
      "why": "加了 excuse-moi 和 s'il te plaît，问的还是工资。",
      "whyEn": "Excuse-moi and s'il te plaît are added, but it is still a question about pay."
     },
     {
      "kind": "avoid",
      "act": "不再说话，笑一笑回到座位上",
      "actEn": "Say nothing more, smile and go back to your desk",
      "why": "话题是不问了，可是聊下去的目的也没了。",
      "whyEn": "The topic is gone, but so is the chance to keep talking."
     },
     {
      "kind": "other",
      "text": "Et vous, vous gagnez combien par mois ?",
      "why": "换成了 vous，话题没变。",
      "whyEn": "It switches to vous; the topic is the same."
     }
    ],
    "features": [
     "换了话题：不问钱，问工作本身、经历或感受",
     "问一个对方好回答的问题，把话聊下去",
     "语气轻松，适合休息时间"
    ],
    "featuresEn": [
     "A different topic: not money, but the work, experience or feelings",
     "A question that is easy to answer and keeps the chat going",
     "A light tone that fits a coffee break"
    ]
   }
  },
  {
   "id": "cest-moi-qui-invite",
   "title": "“C'est moi qui invite”",
   "titleEn": "“C'est moi qui invite”",
   "kcs": [
    "kt:fr-soc-money"
   ],
   "people": {
    "a": {
     "name": "Claire",
     "role": "一起上陶艺课的朋友",
     "roleEn": "A friend from the pottery class"
    },
    "b": {
     "name": "Ken",
     "role": "来法国工作一年的朋友",
     "roleEn": "A friend who is working in France for a year"
    }
   },
   "rel": {
    "setting": "看完电影后的咖啡馆，账单来了",
    "settingEn": "A café after the cinema; the bill has just arrived",
    "up": 0,
    "close": 1,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "看完电影，Ken 和 Claire 在咖啡馆喝了点东西。服务员把账单放在桌上。",
     "narrEn": "After the cinema Ken and Claire have a drink in a café. The waiter puts the bill on the table."
    },
    {
     "who": "a",
     "text": "Laisse, c'est moi qui invite aujourd'hui."
    },
    {
     "who": "b",
     "text": "Non, non. Je paie ma part. Voilà six euros."
    },
    {
     "who": "a",
     "text": "Ah… bon, comme tu veux."
    },
    {
     "who": "b",
     "text": "C'est plus juste, non ?"
    }
   ],
   "problem": [
    2
   ],
   "react": 3,
   "cat": "implicature",
   "why": "C'est moi qui invite 的意思是“这次我请客”，是一种友好的表示。常见的回应是先谢谢，再说下次自己请。坚持把自己那一份的钱数给对方，听起来像是拒绝这份好意。",
   "whyEn": "C'est moi qui invite means “this one is on me”; it is a friendly gesture. A common response is to say thanks and add that the next one is on you. Insisting on handing over your exact share can sound like turning the gesture down.",
   "variant": "朋友之间各付各的（chacun paie sa part）也很常见，尤其是学生；也有人先说一句 Mais non ! 再接受。",
   "variantEn": "Each paying their own share (chacun paie sa part) is also common among friends, students especially; some people say Mais non ! once before accepting.",
   "inner": {
    "a": "我只是想请他喝一杯，今天的电影是他选的，很好看。他把六欧元数给我，好像不想欠我什么。",
    "aEn": "I only wanted to buy him a drink; he chose today's film and it was good. He counted out six euros as if he didn't want to owe me anything.",
    "b": "让别人替我付钱不公平。各付各的最清楚，谁也不欠谁。",
    "bEn": "It isn't fair to let someone else pay for me. Each paying their own is clearest; nobody owes anybody."
   },
   "rewrite": {
    "line": 2,
    "purpose": "回应 Claire 的好意，同时不占她的便宜",
    "purposeEn": "respond to Claire's offer without taking advantage of her",
    "options": [
     {
      "kind": "good",
      "text": "Merci, Claire, c'est gentil ! La prochaine fois, c'est moi qui invite.",
      "reply": "D'accord ! Samedi, c'est toi qui paies."
     },
     {
      "kind": "good",
      "text": "C'est vrai ? Merci beaucoup. Alors le prochain café est pour moi.",
      "reply": "Ça marche !"
     },
     {
      "kind": "politeOnly",
      "text": "Non, merci. Je paie ma part, s'il te plaît.",
      "why": "加了 merci 和 s'il te plaît，还是没接受她的好意。",
      "whyEn": "Merci and s'il te plaît are added, but the offer is still turned down."
     },
     {
      "kind": "avoid",
      "act": "不说话，把六欧元放在桌上就走",
      "actEn": "Say nothing, leave six euros on the table and go",
      "why": "没有回应她的话，她更不知道你怎么想。",
      "whyEn": "Her offer gets no answer, so she knows even less what you think."
     },
     {
      "kind": "other",
      "text": "Non, Claire. Je paie ma part. Voilà six euros.",
      "why": "加了名字，意思没变。",
      "whyEn": "A name is added; the meaning is the same."
     }
    ],
    "features": [
     "听出 c'est moi qui invite 是“我请客”，先说谢谢",
     "用“下次我请”来保持公平（La prochaine fois, c'est moi qui invite）",
     "语气轻松，像朋友之间"
    ],
    "featuresEn": [
     "Hears c'est moi qui invite as “it's on me” and says thanks first",
     "Keeps things fair with “next time it's on me” (La prochaine fois, c'est moi qui invite)",
     "A light tone, as between friends"
    ]
   }
  },
  {
   "id": "bonne-nuit",
   "title": "进门说 Bonne nuit",
   "titleEn": "Bonne nuit at the front door",
   "kcs": [
    "kt:fr-fn-greetings"
   ],
   "people": {
    "a": {
     "name": "Mme Dubois",
     "role": "朋友 Hugo 的妈妈，今晚的主人",
     "roleEn": "Her friend Hugo's mother, tonight's host"
    },
    "b": {
     "name": "Lisa",
     "role": "Hugo 的同学，第一次来做客",
     "roleEn": "Hugo's classmate, a first-time guest"
    }
   },
   "rel": {
    "setting": "晚上八点，朋友父母家门口，来吃晚饭",
    "settingEn": "Eight in the evening at the door of a friend's parents' home; she has come for dinner",
    "up": 1,
    "close": 0,
    "formal": 1
   },
   "lines": [
    {
     "who": "n",
     "narr": "晚上八点，Lisa 到朋友 Hugo 的父母家吃晚饭。Hugo 的妈妈来开门。",
     "narrEn": "At eight in the evening Lisa arrives for dinner at her friend Hugo's parents' home. Hugo's mother opens the door."
    },
    {
     "who": "b",
     "text": "Bonne nuit, madame !"
    },
    {
     "who": "a",
     "text": "Bonne nuit ? Mais… vous partez déjà ?"
    },
    {
     "who": "b",
     "text": "Non, non ! J'arrive. Je viens pour le dîner."
    },
    {
     "who": "a",
     "text": "Ah, d'accord ! Entrez, entrez."
    }
   ],
   "problem": [
    1
   ],
   "react": 2,
   "cat": "wording",
   "why": "Bonne nuit 只在去睡觉、晚上最后分别的时候说，不是见面的问候。晚上见面说 Bonsoir；Bonne soirée 是分别时祝对方晚上愉快。",
   "whyEn": "Bonne nuit is said only when someone is going to bed or at the very last goodbye of the night; it is not a greeting. In the evening you greet with Bonsoir; Bonne soirée wishes someone a pleasant evening when you part.",
   "variant": "多数人马上能猜到是学法语的人说错了，笑一笑就过去了。魁北克的用法有些不同，这里说的是法国。",
   "variantEn": "Most people guess at once that a learner has mixed things up and laugh it off. Usage in Québec differs somewhat; this describes France.",
   "inner": {
    "a": "Bonne nuit？她才刚到，怎么就要走、要去睡觉了？哦，她是想说 Bonsoir。",
    "aEn": "Bonne nuit? She has only just arrived; is she leaving, going to bed? Oh, she means Bonsoir.",
    "b": "天已经黑了，晚上的问候不就是 Bonne nuit 吗？课本上它和 Bonsoir 排在一起。",
    "bEn": "It is dark already; isn't Bonne nuit what you say at night? The textbook lists it next to Bonsoir."
   },
   "rewrite": {
    "line": 1,
    "purpose": "进门时礼貌地向主人问好",
    "purposeEn": "greet the host politely on arriving",
    "options": [
     {
      "kind": "good",
      "text": "Bonsoir, madame ! Merci pour l'invitation.",
      "reply": "Bonsoir, Lisa ! Entrez, je vous en prie."
     },
     {
      "kind": "good",
      "text": "Bonsoir, madame Dubois. Vous allez bien ?",
      "reply": "Très bien, merci. Entrez !"
     },
     {
      "kind": "politeOnly",
      "text": "Bonne nuit, madame, et merci beaucoup !",
      "why": "加了感谢，Bonne nuit 还在。",
      "whyEn": "Thanks are added; Bonne nuit is still there."
     },
     {
      "kind": "avoid",
      "act": "不打招呼，笑一笑直接进门",
      "actEn": "Skip the greeting, smile and walk in",
      "why": "说错的词躲开了，可是进门不问好更失礼。",
      "whyEn": "The wrong word is avoided, but walking in without a greeting is worse."
     },
     {
      "kind": "other",
      "text": "Bonne nuit, madame Dubois !",
      "why": "加了姓，Bonne nuit 没换。",
      "whyEn": "The surname is added; Bonne nuit is unchanged."
     }
    ],
    "features": [
     "晚上见面用 Bonsoir，不用 Bonne nuit",
     "称呼保持礼貌（madame、vous）",
     "可以加一句感谢邀请的话"
    ],
    "featuresEn": [
     "Bonsoir, not Bonne nuit, when you arrive in the evening",
     "Keeps the polite address (madame, vous)",
     "Optionally thanks her for the invitation"
    ]
   }
  },
  {
   "id": "la-bise",
   "title": "第一次见面的贴面礼",
   "titleEn": "La bise at a first meeting",
   "kcs": [
    "kt:fr-lex-customs"
   ],
   "people": {
    "a": {
     "name": "Camille",
     "role": "朋友的朋友",
     "roleEn": "A friend of a friend"
    },
    "b": {
     "name": "Mark",
     "role": "来法国不久的学生",
     "roleEn": "A student who has not been in France long"
    }
   },
   "rel": {
    "setting": "朋友家的聚会",
    "settingEn": "A party at a friend's flat",
    "up": 0,
    "close": 0,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "在朋友家的聚会上，朋友把 Camille 介绍给 Mark。Camille 走近一步，把脸颊凑过来。",
     "narrEn": "At a party at a friend's flat, a friend introduces Camille to Mark. Camille steps closer and brings her cheek towards his."
    },
    {
     "who": "a",
     "text": "Salut, Mark ! Enchantée."
    },
    {
     "who": "b",
     "text": "Euh… Qu'est-ce que tu fais ?"
    },
    {
     "who": "a",
     "text": "Oh, pardon ! Je voulais juste te dire bonjour."
    },
    {
     "who": "b",
     "text": "Ah. Bonjour. Enchanté."
    }
   ],
   "problem": [
    2
   ],
   "react": 3,
   "cat": "implicature",
   "why": "在法国，朋友聚会上见面时贴脸颊（faire la bise）常常只是“你好”的意思，没有别的含义。Mark 没看出这是打招呼。",
   "whyEn": "In France, at a party among friends, touching cheeks (faire la bise) is often simply “hello” and means nothing more. Mark did not read the gesture as a greeting.",
   "variant": "不是每个人、每个场合都这样：工作和正式场合多半握手，贴几下各地不同，也有人只说一声 Salut。不习惯的话，可以先伸出手，再说一句话。",
   "variantEn": "Not everyone does this everywhere: at work and in formal settings people mostly shake hands, the number of kisses varies by region, and some people just say Salut. If you are not comfortable, hold out your hand first and say so.",
   "inner": {
    "a": "我只是像平时一样打招呼，他那样一问，好像我做了什么奇怪的事。有点尴尬。",
    "aEn": "I was only saying hello the way I always do, and his question made it sound as if I had done something strange. Rather awkward.",
    "b": "我们才刚认识，她为什么靠这么近？在我的国家，第一次见面是握手。",
    "bEn": "We have only just met; why is she so close? In my country you shake hands the first time."
   },
   "rewrite": {
    "line": 2,
    "purpose": "和 Camille 打招呼、认识一下",
    "purposeEn": "greet Camille and get to know her",
    "options": [
     {
      "kind": "good",
      "text": "Salut, Camille ! Enchanté.",
      "reply": "Tu viens d'où, Mark ?"
     },
     {
      "kind": "good",
      "text": "Salut, Camille ! Enchanté. Chez nous, on se serre la main. Ça te va ?",
      "reply": "Bien sûr ! Enchantée."
     },
     {
      "kind": "politeOnly",
      "text": "Pardon, qu'est-ce que tu fais, s'il te plaît ?",
      "why": "加了 pardon 和 s'il te plaît，还是把打招呼当成了奇怪的举动。",
      "whyEn": "Pardon and s'il te plaît are added, but the greeting is still treated as something strange."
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
      "text": "Euh… Qu'est-ce que vous faites ?",
      "why": "改成了 vous，问题不在称呼。",
      "whyEn": "It switches to vous, but the form of address was never the problem."
     }
    ],
    "features": [
     "把对方的动作当作打招呼来回应",
     "不习惯贴面礼，可以说出自己的习惯（Chez nous, on se serre la main）",
     "语气友好，像在聚会上认识新朋友"
    ],
    "featuresEn": [
     "Responds to the gesture as a greeting",
     "If la bise is uncomfortable, says what he is used to (Chez nous, on se serre la main)",
     "A friendly tone, as when meeting someone at a party"
    ]
   }
  },
  {
   "id": "fleurs",
   "title": "“先放那儿吧”",
   "titleEn": "“Put them down there”",
   "kcs": [
    "kt:fr-lex-customs"
   ],
   "people": {
    "a": {
     "name": "Hélène",
     "role": "请大家来家里吃饭的同事",
     "roleEn": "A colleague who has invited people to dinner at her home"
    },
    "b": {
     "name": "Yuki",
     "role": "Hélène 的同事",
     "roleEn": "Hélène's colleague"
    }
   },
   "rel": {
    "setting": "同事家的晚饭，门口",
    "settingEn": "Dinner at a colleague's home; at the front door",
    "up": 0,
    "close": 1,
    "formal": 0
   },
   "lines": [
    {
     "who": "n",
     "narr": "Yuki 带着一束郁金香到同事 Hélène 家吃晚饭。Hélène 来开门。",
     "narrEn": "Yuki arrives for dinner at her colleague Hélène's home with a bunch of tulips. Hélène opens the door."
    },
    {
     "who": "b",
     "text": "Bonsoir, Hélène ! Tiens, c'est pour toi."
    },
    {
     "who": "a",
     "text": "Oh, merci. Pose-les là. J'arrive !"
    },
    {
     "who": "b",
     "text": "D'accord… Je peux t'aider ?"
    },
    {
     "who": "a",
     "text": "Non, non. Deux minutes !"
    },
    {
     "who": "n",
     "narr": "Hélène 跑进了厨房。Yuki 拿着花，一个人站在门口。",
     "narrEn": "Hélène runs into the kitchen. Yuki is left standing in the hall with the flowers."
    }
   ],
   "problem": [
    2
   ],
   "react": 4,
   "cat": "none",
   "why": "Yuki 的话没有问题：到别人家吃饭带一束花，说 Tiens, c'est pour toi，都很得体。Hélène 回答得短，是因为她正忙着自己的事。一次匆忙的回答说明不了“这里的人收到花都不在意”。",
   "whyEn": "Yuki said nothing wrong: bringing flowers to a dinner and saying Tiens, c'est pour toi are both just right. Hélène's answer is short because she is busy with something of her own. One hurried reply does not show that “people here don't care about flowers”.",
   "variant": "要是一个人每次都这样回答，也许他就是不太在意礼物；那也是个人习惯，不是一种文化。",
   "variantEn": "If someone always answers like this, they may simply not care much about presents; that is a personal habit, not a culture.",
   "inner": {
    "a": "烤箱里的菜快糊了，还有四个人马上到。花很漂亮，我等会儿一定好好谢她，跟 Yuki 没关系。",
    "aEn": "The dish in the oven is about to burn and four more people are on their way. The flowers are lovely and I'll thank her properly in a minute; it's nothing to do with Yuki.",
    "b": "她看都没看花。是我说错了什么，还是在法国不该送花？",
    "bEn": "She didn't even look at the flowers. Did I say something wrong, or should you not bring flowers in France?"
   },
   "rewrite": {
    "line": 3,
    "purpose": "向主人问好、送上花，做一个不添乱的客人",
    "purposeEn": "greet the host, hand over the flowers and be an easy guest",
    "options": [
     {
      "kind": "good",
      "act": "不用改：问好、送花和问要不要帮忙都很合适，她在忙，就等一等",
      "actEn": "No change: the greeting, the flowers and the offer to help were all fine; she is busy, so just wait"
     },
     {
      "kind": "good",
      "text": "Pas de problème, je t'attends dans le salon.",
      "reply": "Merci, Yuki. J'arrive tout de suite !"
     },
     {
      "kind": "over",
      "text": "Pardon, pardon ! Tu n'aimes pas les fleurs ? Je suis vraiment désolée.",
      "why": "你没有做错什么，一再道歉只会让她更忙。",
      "whyEn": "You did nothing wrong; repeated apologies only give her more to deal with."
     },
     {
      "kind": "over",
      "text": "Excusez-moi, madame. Est-ce que j'ai fait une erreur ?",
      "why": "对同事改用 vous 和 madame，显得很奇怪，也没有必要。",
      "whyEn": "Switching to vous and madame with a colleague sounds odd and is not needed."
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
  "tu-pharmacie：药剂师用 Bonjour, monsieur 回答、继续用 vous 的反应是否自然；pour la toux 与 contre la toux 两种说法都用了",
  "tu-pharmacie：Une cuillère le matin et le soir 只是对话里的一句话，不是用药说明",
  "salaire：问工资在法国职场的冒险程度因行业、年龄、关系而不同；Euh… ça dépend 的回避说法是否自然",
  "cest-moi-qui-invite：坚持各付各的是否真的会让对方不舒服，因人而异；Laisse、Ça marche ! 对 A2 学习者是否合适",
  "bonne-nuit：Bonne nuit ? Mais… vous partez déjà ? 的反应是否写得过头；魁北克的用法只在说明里提了一句",
  "la-bise：贴面礼因地区、场合、性别、年代而不同，贴几下这里不写；Chez nous, on se serre la main. Ça te va ? 是否自然",
  "fleurs：送什么花合适这里不下结论（菊花与万圣节扫墓的联系、红玫瑰的含义没有放进练习，待确认）；内心独白里的原因是虚构的",
  "没有放进练习、待确认的题材：进店先说 Bonjour、晚饭迟到一刻钟、小费（service compris）、碰杯时的说法和目光、galette des rois",
  "所有 cat、rel 刻度和改写选项的 kind 是编写者判断，需要母语教师逐条核对"
 ],
 "reviewEn": [
  "tu-pharmacie: whether the pharmacist's Bonjour, monsieur and continued vous is a natural reaction; both pour la toux and contre la toux are used",
  "tu-pharmacie: Une cuillère le matin et le soir is a line of dialogue, not dosage advice",
  "salaire: how risky pay is as a topic at work in France varies by field, age and relationship; whether the evasive Euh… ça dépend is natural",
  "cest-moi-qui-invite: whether insisting on splitting really makes the other person uncomfortable varies; whether Laisse and Ça marche ! suit A2 learners",
  "bonne-nuit: whether the reaction Bonne nuit ? Mais… vous partez déjà ? is overdone; Québec usage is only mentioned in a note",
  "la-bise: la bise varies by region, setting, gender and generation, and no number of kisses is given; whether Chez nous, on se serre la main. Ça te va ? is natural",
  "fleurs: no claim is made about which flowers are suitable (chrysanthemums and All Saints' Day, the meaning of red roses are left out, to be confirmed); the reason in the inner monologue is invented",
  "Left out of the drills, to be confirmed: saying Bonjour on entering a shop, arriving a quarter of an hour late for dinner, tipping (service compris), words and eye contact when clinking glasses, the galette des rois",
  "Every cat, relationship scale and rewrite kind is the author's judgement and needs checking item by item by a native-speaker teacher"
 ]
};
