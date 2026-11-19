/* Data pack for blocks/choose-by-intent.html (prim:choose-by-intent): choose-by-intent-fr.
 *
 * Two or more forms are all grammatical; which one is right depends on what the speaker means.
 * Format: see the header of data/choose-by-intent.js. Explained in English (and Chinese); metropolitan French.
 * The child band covers tu / vous only (who Léa is speaking to shows in the picture).
 * All situations and sentences are original. Not yet checked by a native-speaking teacher: see `review`.
 */
KT_DATA["choose-by-intent-fr"] = {
 "id": "choose-by-intent-fr",
 "lang": "fr",
 "speech": "fr-FR",
 "title": "按意思选形式（法语）",
 "titleEn": "Choose by meaning (French)",
 "subtitle": "c'est 还是 il est、tu 还是 vous、savoir 还是 connaître：选哪个要看你想说什么、在对谁说。先定意思，再选形式；然后反过来，看换一个形式会变成什么。",
 "subtitleEn": "c'est or il est, tu or vous, savoir or connaître: the choice depends on what you mean and who you are speaking to. Settle the meaning first, then choose the form; then go the other way and see what the other form would say.",
 "changes": [
  "fact",
  "stance",
  "none",
  "invalid"
 ],
 "sets": [
  {
   "id": "cest-ilest",
   "label": "c'est / il est",
   "kcs": [
    "kt:fr-g-cest-presentatives"
   ],
   "forms": [
    {
     "id": "cest",
     "label": "c'est",
     "tone": 1,
     "term": "c'est：介绍、指认；评价一件事",
     "termEn": "c'est: presenting, identifying; a general comment",
     "means": "介绍这是谁、是什么，或者评价一件事、一个情况",
     "meansEn": "Presenting who or what it is, or commenting on a thing or a situation"
    },
    {
     "id": "ilest",
     "label": "il est / elle est",
     "tone": 3,
     "term": "il / elle est：描述已经说明是谁的人或东西",
     "termEn": "il / elle est: describing someone or something already identified",
     "means": "描述一个已经说明是谁（是什么）的人或东西",
     "meansEn": "Describing a person or thing that is already identified"
    }
   ],
   "ask": "你是在介绍这是谁、是什么（或者评价整件事），还是在描述一个你们都已经知道的人或东西？",
   "askEn": "Are you presenting who or what it is (or commenting on the whole situation), or describing a person or thing you both already have in mind?",
   "rule": "c'est + un / une / le / mon … + 名词：介绍、指认（C'est mon voisin. C'est un médecin.）。il / elle est + 形容词，或 + 不带冠词的职业、国籍：描述已经知道是谁的人（Il est médecin. Elle est sympa.）。c'est + 形容词：评价一件事或整个情况（C'est beau !）。",
   "ruleEn": "c'est + un / une / le / mon … + noun presents or identifies: C'est mon voisin. C'est un médecin. il / elle est + adjective, or + a job or nationality with no article, describes someone already identified: Il est médecin. Elle est sympa. c'est + adjective comments on a thing or a situation as a whole: C'est beau !",
   "limit": "说职业时两种说法意思一样，只是搭配不同：Il est médecin = C'est un médecin（不说 *Il est un médecin、*C'est médecin）。c'est + 形容词说的不是人：C'est gentil 评价对方做的事，Il est gentil 描述他这个人。",
   "limitEn": "With a job the two say the same and only the build differs: Il est médecin = C'est un médecin (never *Il est un médecin, *C'est médecin). And c'est + adjective is not about a person: C'est gentil comments on what someone did; Il est gentil describes him.",
   "compare": "汉语都说“他是……”“他很……”，英语都说 he is；法语在介绍、指认时把主语换成 ce（c'est），动词不变。",
   "compareEn": "English says “he is” in both cases (He is my neighbour / He is nice), so English speakers write *Il est un médecin. French changes the subject, not the verb.",
   "contrast": [
    {
     "tl": "C'est gentil.",
     "gloss": "（你这样做）真好。",
     "glossEn": "That is kind (what you did)."
    },
    {
     "tl": "Il est gentil.",
     "gloss": "他人很好。",
     "glossEn": "He is kind."
    }
   ]
  },
  {
   "id": "tu-vous",
   "label": "tu / vous",
   "kcs": [
    "kt:fr-soc-tu-vous"
   ],
   "forms": [
    {
     "id": "tu",
     "label": "tu",
     "tone": 2,
     "term": "tu：一个亲近的人，或小孩",
     "termEn": "tu: one person you are close to, or a child",
     "means": "对一个亲近的人或一个小孩说",
     "meansEn": "Speaking to one person I am close to, or to a child"
    },
    {
     "id": "vous",
     "label": "vous",
     "tone": 4,
     "term": "vous：一个不熟的成年人，或几个人",
     "termEn": "vous: one adult you are not close to, or several people",
     "means": "对一个不熟的成年人说，或者对不止一个人说",
     "meansEn": "Speaking to one adult I am not close to, or to more than one person"
    }
   ],
   "ask": "你在对谁说话：一个人还是几个人？如果是一个人：朋友、家人、小孩，还是不认识或要保持距离的成年人？",
   "askEn": "Who are you speaking to: one person or several? If one: a friend, a relative, a child — or an adult you do not know or must keep a distance from?",
   "rule": "tu：一个亲近的人（朋友、家人、同学）或小孩。vous：一个不认识或需要客气的成年人（商店、办公室、街上），以及对不止一个人说话时。选了哪个，动词和固定说法也跟着变：s'il te plaît / s'il vous plaît。",
   "ruleEn": "tu: one person you are close to (friend, family, classmate) or a child. vous: one adult you do not know or must be formal with (shop, office, street), and always when you speak to more than one person. The choice also changes the verb and the set phrases: s'il te plaît / s'il vous plaît.",
   "limit": "年龄和亲疏单独都不能决定：两个好朋友在一起要用 vous（复数）；奶奶通常用 tu（家人）；第一次见面的小孩用 tu。",
   "limitEn": "Age and closeness do not settle it alone: two close friends together are vous (plural); a grandmother is usually tu (family); a small child you have never met is tu.",
   "compare": "汉语的“您”主要用来尊敬长辈；法语的 vous 对任何不熟的成年人都是默认用法，而且对几个人说话时一律用 vous。",
   "compareEn": "English has only “you”, so nothing in English tells you which to pick: decide from the person in front of you. Tu with an adult stranger can sound rude; vous with a close friend sounds cold or like a joke.",
   "contrast": [
    {
     "tl": "Tu as l'heure ?",
     "gloss": "（问朋友）你知道几点吗？",
     "glossEn": "Have you got the time? (to a friend)"
    },
    {
     "tl": "Vous avez l'heure ?",
     "gloss": "（问陌生人，或问几个人）您／你们知道几点吗？",
     "glossEn": "Have you got the time? (to a stranger, or to several people)"
    }
   ]
  },
  {
   "id": "savoir-connaitre",
   "label": "savoir / connaître",
   "kcs": [
    "kt:fr-g-modals"
   ],
   "forms": [
    {
     "id": "savoir",
     "label": "savoir",
     "tone": 1,
     "term": "savoir：一个信息，或会做一件事",
     "termEn": "savoir: a piece of information, or how to do something",
     "means": "知道一个信息，或者会做一件事",
     "meansEn": "Having a piece of information, or knowing how to do something"
    },
    {
     "id": "connaitre",
     "label": "connaître",
     "tone": 3,
     "term": "connaître：认识、熟悉人、地方、东西",
     "termEn": "connaître: being familiar with a person, place or thing",
     "means": "认识、熟悉一个人、一个地方或一样东西",
     "meansEn": "Being familiar with a person, a place or a thing"
    }
   ],
   "ask": "这是一个信息或一种本领（说得出、做得到），还是对某个人或某样东西的熟悉（见过、去过、看过）？",
   "askEn": "Is it information or a skill (I can say it, I can do it) — or familiarity with someone or something (I have met them, been there, seen it)?",
   "rule": "savoir + 动词原形（学会的本领），savoir + que / où / quand / comment …（一个信息）。connaître + 名词：你熟悉的人、地方、书、歌。",
   "ruleEn": "savoir + infinitive (a learned skill), savoir + que / où / quand / comment … (a piece of information). connaître + noun: a person, a place, a book, a song you are familiar with.",
   "limit": "少数表示信息的名词两个动词都能用、意思一样：Je sais la réponse = Je connais la réponse。另外，学会的本领用 savoir，不用 pouvoir：Je sais nager（学过），Je peux nager（现在可以）。",
   "limitEn": "With a few nouns for information both are used and mean the same: Je sais la réponse = Je connais la réponse. And a learned skill is savoir, not pouvoir: Je sais nager (I learned), Je peux nager (it is possible now).",
   "compare": "汉语有“知道、会”和“认识、熟悉”的分别，和法语大致对应：savoir 是知道、会，connaître 是认识、熟悉；英语都说 know。",
   "compareEn": "English has one verb, “know”, for both, so the choice has to be made each time: know how / know that → savoir; know a person or a place → connaître.",
   "contrast": [
    {
     "tl": "Je sais où est Lyon.",
     "gloss": "我知道里昂在哪儿。",
     "glossEn": "I know where Lyon is."
    },
    {
     "tl": "Je connais Lyon.",
     "gloss": "我熟悉里昂（去过）。",
     "glossEn": "I know Lyon (I have been there)."
    }
   ]
  }
 ],
 "items": [
  {
   "id": "prof",
   "set": "cest-ilest",
   "sit": "朋友指着照片里的一位女士，问她是谁。她是你的法语老师。",
   "sitEn": "Your friend points at a woman in a photo and asks who she is. She is your French teacher.",
   "cue": "问她是谁",
   "cueEn": "asks who she is",
   "frame": "___ ma prof de français.",
   "fill": {
    "cest": "C'est",
    "ilest": "Elle est"
   },
   "answer": "cest",
   "intents": [
    {
     "form": "cest",
     "t": "指认：说明这是谁",
     "tEn": "Identify her: say who this is"
    },
    {
     "form": "ilest",
     "t": "描述一个我们已经知道是谁的人",
     "tEn": "Describe someone we have already identified"
    }
   ],
   "others": {
    "ilest": {
     "ok": false,
     "t": "说明一个人是谁、后面是 ma / mon / un + 名词时，法语用 c'est 来介绍：C'est ma prof。",
     "tEn": "To say who someone is, with ma / mon / un + noun, French presents the person with c'est: C'est ma prof."
    }
   },
   "why": "指认，后面是限定词 + 名词：c'est。",
   "whyEn": "Identifying, with a determiner + noun: c'est."
  },
  {
   "id": "infirmier",
   "set": "cest-ilest",
   "sit": "你们一直在聊你的邻居 Paul。朋友问他做什么工作。他是护士。",
   "sitEn": "You have been talking about your neighbour Paul. Your friend asks what his job is. He is a nurse.",
   "cue": "他做什么工作",
   "cueEn": "what his job is",
   "frame": "___ infirmier.",
   "fill": {
    "cest": "C'est",
    "ilest": "Il est"
   },
   "answer": "ilest",
   "intents": [
    {
     "form": "cest",
     "t": "介绍一个新出现的人：这是谁",
     "tEn": "Present someone new: who this is"
    },
    {
     "form": "ilest",
     "t": "说一说我们正在聊的 Paul：他的工作",
     "tEn": "Say something about Paul, whom we already have in mind: his job"
    }
   ],
   "others": {
    "cest": {
     "ok": false,
     "t": "不能说 *C'est infirmier。不带冠词的职业跟 il est；用 c'est 就要加冠词：C'est un infirmier。",
     "tEn": "*C'est infirmier is not possible. Without an article, a job goes with il est; with c'est you need the article: C'est un infirmier."
    }
   },
   "why": "不带冠词的职业是在描述这个人：il est + 职业。",
   "whyEn": "A job with no article describes the person: il est + job."
  },
  {
   "id": "sophie",
   "set": "cest-ilest",
   "sit": "你在跟朋友说你的新同事 Sophie，朋友知道你说的是谁。你描述她：她人很好。",
   "sitEn": "You are telling a friend about your new colleague Sophie. Your friend knows who you mean. You describe her: she is very nice.",
   "cue": "你描述她",
   "cueEn": "You describe her",
   "frame": "___ très sympa.",
   "fill": {
    "cest": "C'est",
    "ilest": "Elle est"
   },
   "answer": "ilest",
   "intents": [
    {
     "form": "cest",
     "t": "评价一件事或一个情况",
     "tEn": "Comment on a thing or a situation"
    },
    {
     "form": "ilest",
     "t": "描述 Sophie 这个人",
     "tEn": "Describe Sophie"
    }
   ],
   "others": {
    "cest": {
     "ok": true,
     "t": "C'est très sympa 评价的是一件事或一个情况（这真不错），不是 Sophie 这个人。",
     "tEn": "C'est très sympa comments on a thing or a situation (that is very nice), not on Sophie herself."
    }
   },
   "why": "描述已经知道是谁的人：elle est + 形容词。",
   "whyEn": "Describing a person already identified: elle est + adjective."
  },
  {
   "id": "aeroport",
   "set": "cest-ilest",
   "sit": "朋友提出早上五点开车送你去机场。你对这个提议说一句。",
   "sitEn": "Your friend offers to drive you to the airport at five in the morning. You comment on the offer.",
   "cue": "对这个提议说一句",
   "cueEn": "You comment on the offer",
   "frame": "___ très gentil !",
   "fill": {
    "cest": "C'est",
    "ilest": "Il est"
   },
   "answer": "cest",
   "intents": [
    {
     "form": "cest",
     "t": "评价他为我做的这件事",
     "tEn": "Comment on what he is doing for me"
    },
    {
     "form": "ilest",
     "t": "描述我们谈到的一个男人",
     "tEn": "Describe a man we are talking about"
    }
   ],
   "others": {
    "ilest": {
     "ok": true,
     "t": "Il est très gentil 描述的是第三个人（他人很好）。你是在对朋友说他的提议。",
     "tEn": "Il est très gentil describes a third person (he is very kind). You are speaking to your friend about his offer."
    }
   },
   "why": "c'est + 形容词：评价这件事、这个做法。",
   "whyEn": "c'est + adjective: a comment on the act or the situation."
  },
  {
   "id": "vue",
   "set": "cest-ilest",
   "sit": "你爬到山顶，看着整片景色：山谷、河、光线。",
   "sitEn": "You reach the top of a hill and look at the whole view: the valley, the river, the light.",
   "cue": "整片景色",
   "cueEn": "the whole view",
   "frame": "___ beau !",
   "fill": {
    "cest": "C'est",
    "ilest": "Il est"
   },
   "answer": "cest",
   "intents": [
    {
     "form": "cest",
     "t": "评价我看到的这一切",
     "tEn": "Comment on everything I see"
    },
    {
     "form": "ilest",
     "t": "描述一个男人或一样阳性的东西",
     "tEn": "Describe one man or one masculine thing"
    }
   ],
   "others": {
    "ilest": {
     "ok": true,
     "t": "Il est beau 描述的是前面提到的一个男人或一样阳性的东西（他很帅）。你说的是整片景色。",
     "tEn": "Il est beau describes one man or one masculine thing already named (he is handsome). You mean the whole view."
    }
   },
   "why": "c'est + 形容词：对眼前这一切的评价。",
   "whyEn": "c'est + adjective: a general comment."
  },
  {
   "id": "marco",
   "set": "cest-ilest",
   "sit": "朋友见过 Marco 一次。现在她问他是哪国人。他是意大利人。",
   "sitEn": "Your friend has met Marco once. Now she asks where he is from. He is from Italy.",
   "cue": "他是哪国人",
   "cueEn": "where he is from",
   "frame": "___ italien.",
   "fill": {
    "cest": "C'est",
    "ilest": "Il est"
   },
   "answer": "ilest",
   "intents": [
    {
     "form": "cest",
     "t": "说一样东西、一种产品是意大利的",
     "tEn": "Say that a thing or a product is Italian"
    },
    {
     "form": "ilest",
     "t": "说 Marco 的国籍",
     "tEn": "Say Marco's nationality"
    }
   ],
   "others": {
    "cest": {
     "ok": true,
     "t": "C'est italien 说的是一样东西或一种产品（这是意大利的：这块奶酪、这辆车），不是 Marco。",
     "tEn": "C'est italien is about a thing or a product (it is Italian: this cheese, this car), not about Marco."
    }
   },
   "why": "已经知道是谁的人的国籍：il est + 形容词。",
   "whyEn": "The nationality of a person already identified: il est + adjective."
  },
  {
   "id": "boulangerie",
   "set": "tu-vous",
   "sit": "你走进一家面包店。面包师是个你从没见过的成年人。你问有没有可颂。",
   "sitEn": "You walk into a bakery. The baker is an adult you have never seen before. You ask whether there are croissants.",
   "cue": "你从没见过的成年人",
   "cueEn": "an adult you have never seen before",
   "frame": "Bonjour ! ___ des croissants ?",
   "fill": {
    "tu": "Tu as",
    "vous": "Vous avez"
   },
   "answer": "vous",
   "others": {
    "tu": {
     "ok": true,
     "t": "问的是同一件事，但 tu 把不认识的成年人当成朋友或小孩：可能显得没礼貌。",
     "tEn": "Same question, but tu treats an adult stranger like a friend or a child: it can sound rude."
    }
   },
   "why": "不认识的成年人：vous。",
   "whyEn": "An adult you do not know: vous."
  },
  {
   "id": "chloe",
   "set": "tu-vous",
   "sit": "Chloé 是你多年的同学和朋友。你问她有没有笔。",
   "sitEn": "Chloé has been your classmate and friend for years. You ask her whether she has a pen.",
   "cue": "多年的同学和朋友",
   "cueEn": "your classmate and friend for years",
   "frame": "Chloé, ___ un stylo ?",
   "fill": {
    "tu": "tu as",
    "vous": "vous avez"
   },
   "answer": "tu",
   "others": {
    "vous": {
     "ok": true,
     "t": "问的是同一件事，但 vous 在你和好朋友之间拉开了距离：显得冷淡，或者像在开玩笑。",
     "tEn": "Same question, but vous puts a distance between you and a close friend: it sounds cold or like a joke."
    }
   },
   "why": "一个亲近的朋友：tu。",
   "whyEn": "One close friend: tu."
  },
  {
   "id": "cinema",
   "set": "tu-vous",
   "sit": "你和两个最好的朋友 Hugo 和 Inès 在一起。你同时问他们两个今晚来不来看电影。",
   "sitEn": "You are with your two best friends, Hugo and Inès. You ask both of them at once whether they are coming to the cinema tonight.",
   "cue": "同时问他们两个",
   "cueEn": "both of them at once",
   "frame": "___ au cinéma ce soir ?",
   "fill": {
    "tu": "Tu viens",
    "vous": "Vous venez"
   },
   "answer": "vous",
   "others": {
    "tu": {
     "ok": true,
     "t": "Tu viens … ? 只问了其中一个人。你是在问两个人。",
     "tEn": "Tu viens … ? asks only one of them. You are asking both."
    }
   },
   "why": "不止一个人：一律 vous。",
   "whyEn": "More than one person: always vous.",
   "trap": "“最好的朋友”看起来像是要用 tu。可是有两个人：复数用 vous。",
   "trapEn": "“Best friends” looks like a cue for tu. It is not when there are two of them: the plural is vous."
  },
  {
   "id": "petit-frere",
   "set": "tu-vous",
   "sit": "在朋友家，你第一次见到她的弟弟。他六岁。你问他叫什么。",
   "sitEn": "At a friend's house you meet her little brother for the first time. He is six. You ask his name.",
   "cue": "他六岁",
   "cueEn": "He is six",
   "frame": "Comment ___ ?",
   "fill": {
    "tu": "tu t'appelles",
    "vous": "vous vous appelez"
   },
   "answer": "tu",
   "others": {
    "vous": {
     "ok": true,
     "t": "问的是同一件事，但对六岁的孩子说 vous 很奇怪：对小孩用 tu。",
     "tEn": "Same question, but vous to a six-year-old sounds strange: children are addressed with tu."
    }
   },
   "why": "小孩：用 tu，第一次见面也一样。",
   "whyEn": "A child: tu, even at a first meeting.",
   "trap": "“第一次见”看起来像是要用 vous。对小孩不是这样。",
   "trapEn": "“For the first time” looks like a cue for vous. With a small child it is not."
  },
  {
   "id": "entretien",
   "set": "tu-vous",
   "sit": "你在参加求职面试。面试官 Lefèvre 女士说得很快。你请她再说一遍。",
   "sitEn": "You are in a job interview. The interviewer, Madame Lefèvre, speaks fast. You ask her to repeat.",
   "cue": "求职面试",
   "cueEn": "a job interview",
   "frame": "___ répéter, s'il ___ plaît ?",
   "fill": {
    "tu": [
     "Tu peux",
     "te"
    ],
    "vous": [
     "Vous pouvez",
     "vous"
    ]
   },
   "answer": "vous",
   "others": {
    "tu": {
     "ok": true,
     "t": "请求是一样的，但在求职面试里用 tu 太随便了。",
     "tEn": "Same request, but tu in a job interview is far too familiar."
    }
   },
   "why": "和一个成年人的正式关系：vous，还有 s'il vous plaît。",
   "whyEn": "A formal relation with one adult: vous, and s'il vous plaît."
  },
  {
   "id": "mamie",
   "set": "tu-vous",
   "sit": "你在奶奶家。你们很亲；和大多数家庭一样，你们家里人之间不讲客套。你问她要不要喝茶。",
   "sitEn": "You are at your grandmother's. You are very close; in your family, as in most, nobody is formal with relatives. You offer her tea.",
   "cue": "家里人之间不讲客套",
   "cueEn": "nobody is formal with relatives",
   "frame": "Mamie, ___ du thé ?",
   "fill": {
    "tu": "tu veux",
    "vous": "vous voulez"
   },
   "answer": "tu",
   "others": {
    "vous": {
     "ok": true,
     "t": "问的是同一件事，但 vous 在你和奶奶之间拉开了这个家里本来没有的距离。",
     "tEn": "Same offer, but vous puts a distance between you and your grandmother that this family does not have."
    }
   },
   "why": "家人：不论年龄都用 tu。",
   "whyEn": "Family: tu, whatever the age.",
   "trap": "年纪大的人看起来像是要用 vous。在家里通常不是。",
   "trapEn": "An older person looks like a cue for vous. Inside a family it usually is not."
  },
  {
   "id": "nager",
   "set": "savoir-connaitre",
   "sit": "朋友约你去游泳池，问你会不会游泳。你小时候学过。",
   "sitEn": "A friend invites you to the pool and asks whether you can swim. You learned as a child.",
   "cue": "你小时候学过",
   "cueEn": "You learned as a child",
   "frame": "Oui, je ___ nager.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "answer": "savoir",
   "others": {
    "connaitre": {
     "ok": false,
     "t": "不能说 *Je connais nager：connaître 后面不能跟动词原形。",
     "tEn": "*Je connais nager is not possible: connaître is never followed by an infinitive."
    }
   },
   "why": "学会的本领：savoir + 动词原形。",
   "whyEn": "A learned skill: savoir + infinitive.",
   "kcs": [
    "kt:fr-g-modals"
   ]
  },
  {
   "id": "bordeaux",
   "set": "savoir-connaitre",
   "sit": "朋友提到波尔多。你在那儿住过两年，对这座城市很熟。",
   "sitEn": "Your friend mentions Bordeaux. You lived there for two years: you are familiar with the city.",
   "cue": "你在那儿住过两年",
   "cueEn": "You lived there for two years",
   "frame": "Je ___ bien Bordeaux.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "answer": "connaitre",
   "others": {
    "savoir": {
     "ok": false,
     "t": "不能说 *Je sais Bordeaux：savoir 的宾语不能是一个地方。",
     "tEn": "*Je sais Bordeaux is not possible: savoir does not take a place as its object."
    }
   },
   "why": "熟悉一个地方：connaître + 名词。",
   "whyEn": "Familiarity with a place: connaître + noun."
  },
  {
   "id": "gare",
   "set": "savoir-connaitre",
   "sit": "游客问火车站在哪儿。你有这个信息：在市政厅后面。",
   "sitEn": "A tourist asks where the station is. You have the information: it is behind the town hall.",
   "cue": "你有这个信息",
   "cueEn": "You have the information",
   "frame": "Oui, je ___ où est la gare.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "answer": "savoir",
   "others": {
    "connaitre": {
     "ok": false,
     "t": "不能说 *Je connais où …：在 où、que、quand、comment 前面用 savoir。",
     "tEn": "*Je connais où … is not possible: before où, que, quand, comment, French uses savoir."
    }
   },
   "why": "一个信息（où …）：savoir。",
   "whyEn": "A piece of information (où …): savoir.",
   "trap": "句子里有一个地方（la gare），看起来像是要用 connaître。可你有的是一个信息：它在哪儿。",
   "trapEn": "A place (la gare) looks like a cue for connaître. What you have here is a piece of information: where it is."
  },
  {
   "id": "julie",
   "set": "savoir-connaitre",
   "sit": "朋友说起 Julie Martin。你见过 Julie 好几次。",
   "sitEn": "Your friend talks about Julie Martin. You have met Julie several times.",
   "cue": "你见过 Julie 好几次",
   "cueEn": "You have met Julie several times",
   "frame": "Je ___ Julie.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "answer": "connaitre",
   "others": {
    "savoir": {
     "ok": false,
     "t": "不能说 *Je sais Julie：见过、认识的人用 connaître。",
     "tEn": "*Je sais Julie is not possible: a person you have met is connaître."
    }
   },
   "why": "认识一个人：connaître。",
   "whyEn": "Being acquainted with a person: connaître."
  },
  {
   "id": "magasin",
   "set": "savoir-connaitre",
   "sit": "朋友想七点半去商店。你知道一个信息：它七点关门。",
   "sitEn": "Your friend wants to go to the shop at half past seven. You have a piece of information: it closes at seven.",
   "cue": "你知道一个信息",
   "cueEn": "You have a piece of information",
   "frame": "Je ___ que le magasin ferme à 19 h.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "answer": "savoir",
   "others": {
    "connaitre": {
     "ok": false,
     "t": "不能说 *Je connais que …：在 que 前面用 savoir。",
     "tEn": "*Je connais que … is not possible: before que, French uses savoir."
    }
   },
   "why": "一个事实（que …）：savoir。",
   "whyEn": "A fact (que …): savoir."
  },
  {
   "id": "restaurant",
   "set": "savoir-connaitre",
   "sit": "朋友提议去火车站附近的一家小餐馆。你在那儿吃过两次。",
   "sitEn": "Your friend suggests a small restaurant near the station. You have eaten there twice.",
   "cue": "你在那儿吃过两次",
   "cueEn": "You have eaten there twice",
   "frame": "Je ___ ce restaurant.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "answer": "connaitre",
   "others": {
    "savoir": {
     "ok": false,
     "t": "不能说 *Je sais ce restaurant：去过的地方用 connaître。",
     "tEn": "*Je sais ce restaurant is not possible: a place you have been to is connaître."
    }
   },
   "why": "熟悉一个地方：connaître + 名词。",
   "whyEn": "Familiarity with a place: connaître + noun."
  }
 ],
 "swaps": [
  {
   "id": "heure",
   "set": "tu-vous",
   "sit": "对街上一位不认识的成年人说。",
   "sitEn": "Said to an adult stranger in the street.",
   "frame": "Pardon, ___ l'heure ?",
   "fill": {
    "tu": "tu as",
    "vous": "vous avez"
   },
   "from": "vous",
   "to": "tu",
   "fromMeans": "客气地问一个不认识的人。",
   "fromMeansEn": "A polite question to someone you do not know.",
   "change": "stance",
   "means": [
    {
     "t": "现在是在问几个人",
     "tEn": "You now ask several people"
    },
    {
     "t": "问的还是同一件事，但你把陌生人当成了朋友或小孩：可能显得没礼貌",
     "tEn": "Same question, but you treat the stranger like a friend or a child: it can sound rude",
     "ok": true
    },
    {
     "t": "现在问的是另一个时间",
     "tEn": "You now ask about a different time"
    }
   ],
   "why": "tu / vous 不改变问的内容；改变的是你把自己和对方放在什么关系里。",
   "whyEn": "tu / vous does not change the question; it changes the relation you claim with the listener."
  },
  {
   "id": "sophie",
   "set": "cest-ilest",
   "sit": "你们一直在聊你的同事 Sophie。",
   "sitEn": "You have been talking about your colleague Sophie.",
   "frame": "___ très sympa.",
   "fill": {
    "cest": "C'est",
    "ilest": "Elle est"
   },
   "from": "ilest",
   "to": "cest",
   "fromMeans": "Sophie 人很好。",
   "fromMeansEn": "Sophie is very nice.",
   "change": "fact",
   "means": [
    {
     "t": "现在评价的是一件事或一个情况，不是 Sophie",
     "tEn": "The comment is now about a thing or a situation, not about Sophie",
     "ok": true
    },
    {
     "t": "Sophie 只有今天人很好",
     "tEn": "Sophie is nice today only"
    },
    {
     "t": "Sophie 以前人很好",
     "tEn": "Sophie used to be nice"
    }
   ],
   "why": "c'est + 形容词评价一件事或一个情况；描述一个人要用 il / elle est。",
   "whyEn": "c'est + adjective comments on a thing or a situation; to describe a person French uses il / elle est."
  },
  {
   "id": "nager",
   "set": "savoir-connaitre",
   "frame": "Je ___ nager.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "from": "savoir",
   "to": "connaitre",
   "fromMeans": "我会游泳（学过）。",
   "fromMeansEn": "I can swim (I learned).",
   "change": "invalid",
   "why": "connaître 后面不能跟动词原形。",
   "whyEn": "connaître is never followed by an infinitive.",
   "kcs": [
    "kt:fr-g-modals"
   ]
  },
  {
   "id": "marco",
   "set": "cest-ilest",
   "sit": "你们一直在聊 Marco。",
   "sitEn": "You have been talking about Marco.",
   "frame": "___ italien.",
   "fill": {
    "cest": "C'est",
    "ilest": "Il est"
   },
   "from": "ilest",
   "to": "cest",
   "fromMeans": "Marco 是意大利人。",
   "fromMeansEn": "Marco is Italian.",
   "change": "fact",
   "means": [
    {
     "t": "Marco 会说意大利语",
     "tEn": "Marco speaks Italian"
    },
    {
     "t": "Marco 现在在意大利",
     "tEn": "Marco is in Italy now"
    },
    {
     "t": "现在说的是一样东西或一种产品：它是意大利的",
     "tEn": "It is now about a thing or a product: it is Italian",
     "ok": true
    }
   ],
   "why": "C'est italien 说的是东西；说人的国籍用 il est。",
   "whyEn": "C'est italien is about a thing; for a person's nationality French uses il est."
  },
  {
   "id": "infirmier",
   "set": "cest-ilest",
   "frame": "___ infirmier.",
   "fill": {
    "cest": "C'est",
    "ilest": "Il est"
   },
   "from": "ilest",
   "to": "cest",
   "fromMeans": "他是护士。",
   "fromMeansEn": "He is a nurse.",
   "change": "invalid",
   "why": "不说 *C'est infirmier：用 c'est 时职业前要加冠词（C'est un infirmier）。",
   "whyEn": "*C'est infirmier is not possible: with c'est the job needs an article (C'est un infirmier)."
  },
  {
   "id": "reponse",
   "set": "savoir-connaitre",
   "frame": "Je ___ la réponse.",
   "fill": {
    "savoir": "sais",
    "connaitre": "connais"
   },
   "from": "savoir",
   "to": "connaitre",
   "fromMeans": "我知道答案。",
   "fromMeansEn": "I know the answer.",
   "change": "none",
   "why": "跟 la réponse 连用时两个动词都能说，意思一样。这是少数选哪个都没差别的名词之一。",
   "whyEn": "With la réponse both verbs are used and mean the same. This is one of the few nouns where the choice makes no difference."
  }
 ],
 "reads": [
  {
   "id": "prets",
   "set": "tu-vous",
   "form": "vous",
   "tl": "Vous êtes prêts ?",
   "mark": "Vous",
   "opts": [
    {
     "t": "一个成年人，客气地说",
     "tEn": "One adult, addressed formally"
    },
    {
     "t": "好几个人",
     "tEn": "Several people",
     "ok": true
    },
    {
     "t": "一个好朋友",
     "tEn": "One close friend"
    }
   ],
   "why": "prêts 是复数（带 -s）：说话人在对好几个人说。对一个成年人说是 Vous êtes prêt ? / prête ?",
   "whyEn": "prêts is plural (with -s): the speaker is talking to several people. To one adult it would be Vous êtes prêt ? / prête ?"
  },
  {
   "id": "lyon",
   "set": "savoir-connaitre",
   "form": "connaitre",
   "tl": "Je connais Lyon.",
   "mark": "connais",
   "opts": [
    {
     "t": "我去过那儿，对这座城市熟悉",
     "tEn": "I have been there: I am familiar with the city",
     "ok": true
    },
    {
     "t": "我知道里昂在地图上的位置",
     "tEn": "I know where Lyon is on the map"
    },
    {
     "t": "我知道怎么去里昂",
     "tEn": "I know how to get to Lyon"
    }
   ],
   "why": "connaître + 地点：熟悉。只是知道位置要说 Je sais où est Lyon。",
   "whyEn": "connaître + place: familiarity. For the bare information: Je sais où est Lyon."
  },
  {
   "id": "gentil",
   "set": "cest-ilest",
   "form": "cest",
   "sit": "对刚帮你把买的东西提上楼的邻居说。",
   "sitEn": "Said to a neighbour who has just carried your shopping upstairs.",
   "tl": "C'est gentil !",
   "mark": "C'est",
   "opts": [
    {
     "t": "描述两人都认识的一个好心的男人",
     "tEn": "It describes a kind man the two of them know"
    },
    {
     "t": "评价邻居刚才做的事",
     "tEn": "It comments on what the neighbour has just done",
     "ok": true
    },
    {
     "t": "描述这栋楼",
     "tEn": "It describes the building"
    }
   ],
   "why": "c'est + 形容词：评价一件事。描述人是 Il est gentil。",
   "whyEn": "c'est + adjective: a comment on an act. Describing a person would be Il est gentil."
  },
  {
   "id": "conduire",
   "set": "savoir-connaitre",
   "form": "savoir",
   "tl": "Tu sais conduire ?",
   "mark": "sais",
   "opts": [
    {
     "t": "你今天可以开车吗？",
     "tEn": "Are you allowed to drive today?"
    },
    {
     "t": "你认识会开车的人吗？",
     "tEn": "Do you know a driver?"
    },
    {
     "t": "你学过开车吗？",
     "tEn": "Have you learned how to drive?",
     "ok": true
    }
   ],
   "why": "savoir + 动词原形：学会的本领。现在可不可以、能不能要说 Tu peux conduire ?",
   "whyEn": "savoir + infinitive: a learned skill. Whether it is possible or allowed now would be Tu peux conduire ?",
   "kcs": [
    "kt:fr-g-modals"
   ]
  },
  {
   "id": "poste",
   "set": "tu-vous",
   "form": "vous",
   "sit": "一个中学生在街上对一个人说。",
   "sitEn": "Said by a teenager to one person in the street.",
   "tl": "Excusez-moi, vous savez où est la poste ?",
   "mark": "vous",
   "opts": [
    {
     "t": "一个他不认识的成年人",
     "tEn": "An adult the speaker does not know",
     "ok": true
    },
    {
     "t": "一个好朋友",
     "tEn": "A close friend"
    },
    {
     "t": "一个小孩",
     "tEn": "A small child"
    }
   ],
   "why": "对一个人说 vous：不熟的成年人。",
   "whyEn": "vous to one person: an adult you are not close to."
  }
 ],
 "own": [
  {
   "id": "vendeur",
   "set": "tu-vous",
   "must": "vous",
   "intent": "你在对一个不认识的成年人说话",
   "intentEn": "you are speaking to one adult you do not know",
   "prompt": "向一位你不认识的店员要一样你需要的东西。写一句话，用 vous 和一个客气的词（bonjour、s'il vous plaît、excusez-moi）。",
   "promptEn": "Ask a shop assistant you do not know for something you need. One sentence with vous and a polite word (bonjour, s'il vous plaît, excusez-moi).",
   "checks": [
    {
     "t": "vous",
     "tEn": "vous",
     "any": [
      "vous"
     ]
    },
    {
     "t": "一个客气的词（bonjour、s'il vous plaît、excusez-moi……）",
     "tEn": "a polite word (bonjour, s'il vous plaît, excusez-moi …)",
     "any": [
      "bonjour",
      "s'il vous plaît",
      "s'il vous plait",
      "excusez-moi",
      "pardon",
      "madame",
      "monsieur"
     ]
    }
   ],
   "avoid": [
    {
     "t": "没有 tu / te / toi",
     "tEn": "no tu / te / toi",
     "any": [
      "tu",
      "te",
      "toi"
     ]
    }
   ],
   "adult": {
    "prompt": "写两三句话：先向不认识的店员要一样东西（vous + 客气的词），再向好朋友要同一样东西（tu）。",
    "promptEn": "Two or three sentences: ask a shop assistant you do not know for something (vous + a polite word), then ask a close friend for the same thing (tu).",
    "checks": [
     {
      "t": "vous",
      "tEn": "vous",
      "any": [
       "vous"
      ]
     },
     {
      "t": "一个客气的词（bonjour、s'il vous plaît、excusez-moi……）",
      "tEn": "a polite word (bonjour, s'il vous plaît, excusez-moi …)",
      "any": [
       "bonjour",
       "s'il vous plaît",
       "s'il vous plait",
       "excusez-moi",
       "pardon",
       "madame",
       "monsieur"
      ]
     },
     {
      "t": "tu",
      "tEn": "tu",
      "any": [
       "tu"
      ]
     }
    ]
   }
  },
  {
   "id": "photo",
   "set": "cest-ilest",
   "must": "cest",
   "intent": "这个人是谁",
   "intentEn": "who this person is",
   "prompt": "像给人看照片那样介绍一个你认识的人：C'est + mon / ma / un / une + 名词。",
   "promptEn": "Present someone you know, as if showing a photo: C'est + mon / ma / un / une + noun.",
   "checks": [
    {
     "t": "c'est",
     "tEn": "c'est",
     "any": [
      "c'est"
     ]
    },
    {
     "t": "c'est 后面紧跟 mon / ma / un / une / le / la……",
     "tEn": "c'est followed directly by mon / ma / un / une / le / la …",
     "next": {
      "after": [
       "c'est"
      ],
      "in": [
       "un",
       "une",
       "mon",
       "ma",
       "mes",
       "le",
       "la",
       "les",
       "notre",
       "son",
       "sa"
      ]
     }
    }
   ],
   "avoid": [
    {
     "t": "没有 il est un / elle est une",
     "tEn": "no il est un / elle est une",
     "any": [
      "il est un",
      "il est une",
      "elle est un",
      "elle est une"
     ]
    }
   ],
   "adult": {
    "prompt": "写两三句话：先介绍一个你认识的人（C'est + mon / ma / un / une + 名词），再描述他（Il est / Elle est + 形容词或不带冠词的职业）。",
    "promptEn": "Two or three sentences: present someone you know (C'est + mon / ma / un / une + noun), then describe them (Il est / Elle est + adjective, or a job with no article).",
    "checks": [
     {
      "t": "c'est",
      "tEn": "c'est",
      "any": [
       "c'est"
      ]
     },
     {
      "t": "c'est 后面紧跟 mon / ma / un / une / le / la……",
      "tEn": "c'est followed directly by mon / ma / un / une / le / la …",
      "next": {
       "after": [
        "c'est"
       ],
       "in": [
        "un",
        "une",
        "mon",
        "ma",
        "mes",
        "le",
        "la",
        "les",
        "notre",
        "son",
        "sa"
       ]
      }
     },
     {
      "t": "il est / elle est",
      "tEn": "il est / elle est",
      "any": [
       "il est",
       "elle est"
      ]
     }
    ],
    "avoid": [
     {
      "t": "没有 il est un / elle est une",
      "tEn": "no il est un / elle est une",
      "any": [
       "il est un",
       "il est une",
       "elle est un",
       "elle est une"
      ]
     }
    ]
   }
  },
  {
   "id": "talent",
   "set": "savoir-connaitre",
   "must": "savoir",
   "intent": "你学会做的一件事",
   "intentEn": "something you have learned to do",
   "prompt": "说一件你学会做的事：Je sais + 动词原形。",
   "promptEn": "Say one thing you have learned to do: Je sais + infinitive.",
   "checks": [
    {
     "t": "sais",
     "tEn": "sais",
     "any": [
      "sais"
     ]
    },
    {
     "t": "sais 后面紧跟动词原形",
     "tEn": "sais followed directly by an infinitive",
     "next": {
      "after": [
       "sais"
      ],
      "suffix": [
       "er",
       "ir",
       "re"
      ]
     }
    }
   ],
   "adult": {
    "prompt": "写两三句话：一件你学会做的事（Je sais + 动词原形），再说一个你熟悉的人或地方（Je connais + 名词）。",
    "promptEn": "Two or three sentences: one thing you have learned to do (Je sais + infinitive), then one person or place you are familiar with (Je connais + noun).",
    "checks": [
     {
      "t": "sais",
      "tEn": "sais",
      "any": [
       "sais"
      ]
     },
     {
      "t": "sais 后面紧跟动词原形",
      "tEn": "sais followed directly by an infinitive",
      "next": {
       "after": [
        "sais"
       ],
       "suffix": [
        "er",
        "ir",
        "re"
       ]
      }
     },
     {
      "t": "connais",
      "tEn": "connais",
      "any": [
       "connais"
      ]
     }
    ],
    "avoid": [
     {
      "t": "没有 connais que / où / comment",
      "tEn": "no connais que / où / comment",
      "any": [
       "connais que",
       "connais où",
       "connais comment"
      ]
     }
    ]
   }
  }
 ],
 "child": {
  "ask": "Léa 在说话。哪一句对？",
  "askEn": "Léa is speaking. Which one fits?",
  "say": "指着图，把 Léa 说的话说出来。",
  "sayEn": "Point at the picture and say what Léa says.",
  "adult": "孩子选之前先问：“Léa 在跟谁说话？一个人还是两个人？是朋友，还是她不认识的大人？”不要说出答案；选得不合适，就指着图再问一次。",
  "adultEn": "Before the child chooses, ask: “Who is Léa talking to? One person or two? A friend, or a grown-up she does not know?” Do not give the answer; if the choice does not fit, point at the picture and ask again.",
  "pairs": [
   {
    "id": "crayon",
    "set": "tu-vous",
    "kcs": [
     "kt:fr-soc-tu-vous"
    ],
    "a": {
     "form": "tu",
     "frame": "___ un crayon rouge ?",
     "fill": {
      "tu": "Tu as",
      "vous": "Vous avez"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M51 108V128 M61 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#e0703c\"/><rect x=\"45\" y=\"68\" width=\"22\" height=\"15\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"56\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M46 69a10 10 0 0 1 20 0z\" fill=\"#6b3f22\"/><circle cx=\"52.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"59.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M53 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M70 20h30a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-20l-8 8v-8h-2a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"85\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"94\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><path d=\"M167 108V128 M177 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"162\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#3d8f6a\"/><circle cx=\"172\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M162 69a10 10 0 0 1 20 0z\" fill=\"#2b2b2b\"/><circle cx=\"168.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"175.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M169 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><rect x=\"186\" y=\"96\" width=\"30\" height=\"12\" rx=\"3\" fill=\"#7b5fc0\"/><path d=\"M190 93l22 -8\" stroke=\"#d2463c\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
     "alt": "Léa 在问她的朋友，朋友拿着笔袋",
     "altEn": "Léa asks her friend, who has a pencil case",
     "why": "一个朋友：tu。",
     "whyEn": "A friend: tu."
    },
    "b": {
     "form": "vous",
     "frame": "___ un crayon rouge ?",
     "fill": {
      "tu": "Tu as",
      "vous": "Vous avez"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M51 108V128 M61 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#e0703c\"/><rect x=\"45\" y=\"68\" width=\"22\" height=\"15\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"56\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M46 69a10 10 0 0 1 20 0z\" fill=\"#6b3f22\"/><circle cx=\"52.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"59.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M53 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M70 20h30a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-20l-8 8v-8h-2a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"85\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"94\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><path d=\"M184.8 99V128 M199.2 99V128\" stroke=\"#3b3b4a\" stroke-width=\"5.8\" stroke-linecap=\"round\"/><rect x=\"177.5\" y=\"58.4\" width=\"29\" height=\"43.5\" rx=\"8.7\" fill=\"#4a5fb0\"/><circle cx=\"192\" cy=\"43.9\" r=\"14.5\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M177.5 42.9a14.5 14.5 0 0 1 29 0z\" fill=\"#9a9a9a\"/><circle cx=\"186.9\" cy=\"46.8\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"197.1\" cy=\"46.8\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M187.7 51.2q4.3 4.3 8.7 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><rect x=\"128\" y=\"94\" width=\"104\" height=\"34\" rx=\"3\" fill=\"#c9a36b\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"146\" y=\"78\" width=\"16\" height=\"16\" rx=\"2\" fill=\"#7b5fc0\"/><path d=\"M150 78v-14\" stroke=\"#d2463c\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M154 78v-14\" stroke=\"#3d8f6a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M158 78v-14\" stroke=\"#3d6fb0\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
     "alt": "Léa 在问柜台后面的店主",
     "altEn": "Léa asks a shopkeeper behind a counter",
     "why": "她不认识的大人：vous。",
     "whyEn": "A grown-up she does not know: vous."
    }
   },
   {
    "id": "nom",
    "set": "tu-vous",
    "kcs": [
     "kt:fr-soc-tu-vous"
    ],
    "a": {
     "form": "vous",
     "frame": "Comment ___ ?",
     "fill": {
      "tu": "tu t'appelles",
      "vous": "vous vous appelez"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M51 108V128 M61 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#e0703c\"/><rect x=\"45\" y=\"68\" width=\"22\" height=\"15\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"56\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M46 69a10 10 0 0 1 20 0z\" fill=\"#6b3f22\"/><circle cx=\"52.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"59.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M53 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M70 20h30a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-20l-8 8v-8h-2a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"85\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"94\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><path d=\"M176.8 99V128 M191.2 99V128\" stroke=\"#3b3b4a\" stroke-width=\"5.8\" stroke-linecap=\"round\"/><rect x=\"169.5\" y=\"58.4\" width=\"29\" height=\"43.5\" rx=\"8.7\" fill=\"#b0477a\"/><rect x=\"168.5\" y=\"41.9\" width=\"31\" height=\"21.8\" rx=\"3\" fill=\"#5a3a1a\"/><circle cx=\"184\" cy=\"43.9\" r=\"14.5\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M169.5 42.9a14.5 14.5 0 0 1 29 0z\" fill=\"#5a3a1a\"/><circle cx=\"178.9\" cy=\"46.8\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"189.1\" cy=\"46.8\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M179.7 51.2q4.3 4.3 8.7 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><rect x=\"202\" y=\"92\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#5a3a1a\"/><path d=\"M205 92q5 -10 10 0\" fill=\"none\" stroke=\"#5a3a1a\" stroke-width=\"2\"/></svg>",
     "alt": "Léa 在问一位提着包的女士",
     "altEn": "Léa asks a lady with a handbag",
     "why": "她不认识的大人：vous。",
     "whyEn": "A grown-up she does not know: vous."
    },
    "b": {
     "form": "tu",
     "frame": "Comment ___ ?",
     "fill": {
      "tu": "tu t'appelles",
      "vous": "vous vous appelez"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M51 108V128 M61 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#e0703c\"/><rect x=\"45\" y=\"68\" width=\"22\" height=\"15\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"56\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M46 69a10 10 0 0 1 20 0z\" fill=\"#6b3f22\"/><circle cx=\"52.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"59.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M53 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M70 20h30a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-20l-8 8v-8h-2a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"85\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"94\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><path d=\"M167 108V128 M177 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"162\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#7b5fc0\"/><circle cx=\"172\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M162 69a10 10 0 0 1 20 0z\" fill=\"#c58a2a\"/><circle cx=\"168.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"175.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M169 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><rect x=\"166\" y=\"90\" width=\"12\" height=\"7\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/></svg>",
     "alt": "Léa 在问一个新来的小朋友",
     "altEn": "Léa asks a new child",
     "why": "一个小朋友：tu。",
     "whyEn": "A child: tu."
    }
   },
   {
    "id": "jouer",
    "set": "tu-vous",
    "kcs": [
     "kt:fr-soc-tu-vous"
    ],
    "a": {
     "form": "tu",
     "frame": "___ jouer ?",
     "fill": {
      "tu": "Tu veux",
      "vous": "Vous voulez"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M51 108V128 M61 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#e0703c\"/><rect x=\"45\" y=\"68\" width=\"22\" height=\"15\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"56\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M46 69a10 10 0 0 1 20 0z\" fill=\"#6b3f22\"/><circle cx=\"52.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"59.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M53 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M70 20h30a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-20l-8 8v-8h-2a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"85\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"94\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><path d=\"M163 108V128 M173 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"158\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#3d8f6a\"/><circle cx=\"168\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M158 69a10 10 0 0 1 20 0z\" fill=\"#2b2b2b\"/><circle cx=\"164.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"171.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M165 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"204\" cy=\"118\" r=\"9\" fill=\"#f3b33d\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M195 118q9 -9 18 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/></svg>",
     "alt": "Léa 在问一个朋友，旁边有一个球",
     "altEn": "Léa asks one friend; there is a ball",
     "why": "一个朋友：tu。",
     "whyEn": "One friend: tu."
    },
    "b": {
     "form": "vous",
     "frame": "___ jouer ?",
     "fill": {
      "tu": "Tu veux",
      "vous": "Vous voulez"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M51 108V128 M61 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#e0703c\"/><rect x=\"45\" y=\"68\" width=\"22\" height=\"15\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"56\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M46 69a10 10 0 0 1 20 0z\" fill=\"#6b3f22\"/><circle cx=\"52.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"59.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M53 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M70 20h30a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-20l-8 8v-8h-2a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"85\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><circle cx=\"94\" cy=\"31\" r=\"2\" fill=\"#3b3b4a\"/><path d=\"M145 108V128 M155 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"140\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#3d8f6a\"/><circle cx=\"150\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M140 69a10 10 0 0 1 20 0z\" fill=\"#2b2b2b\"/><circle cx=\"146.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"153.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M147 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M195 108V128 M205 108V128\" stroke=\"#3b3b4a\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"190\" y=\"80\" width=\"20\" height=\"30\" rx=\"6\" fill=\"#7b5fc0\"/><rect x=\"189\" y=\"68\" width=\"22\" height=\"15\" rx=\"3\" fill=\"#c58a2a\"/><circle cx=\"200\" cy=\"70\" r=\"10\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M190 69a10 10 0 0 1 20 0z\" fill=\"#c58a2a\"/><circle cx=\"196.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"203.5\" cy=\"72\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M197 75q3 3 6 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"175\" cy=\"118\" r=\"9\" fill=\"#f3b33d\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M166 118q9 -9 18 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/></svg>",
     "alt": "Léa 在问两个朋友，中间有一个球",
     "altEn": "Léa asks two friends; there is a ball between them",
     "why": "两个朋友：vous。",
     "whyEn": "Two friends: vous."
    }
   }
  ]
 },
 "review": [
  "C'est ma prof 一题把 Elle est ma prof 判为“这里不能这样说”。Elle est ma prof 并非完全不可能，请确认对 A1 这样处理是否合适。",
  "C'est bon ! 对 Il est bon（说刚尝的蛋糕）：两个都自然，没有放进练习。",
  "Je sais la réponse = Je connais la réponse 作为“没有实际差别”的题；请确认两句同样自然。",
  "Je sais cette chanson（背得出）对 Je connais cette chanson：没有放进练习，请确认是否值得加入。",
  "对奶奶用 tu：题目里写明了“家里人之间不讲客套”。有些家庭对祖父母用 vous，请确认这样写够清楚。",
  "儿童版：孩子对面包店、文具店的店主用 vous，对新来的小朋友用 tu。请确认图和句子（Vous avez un crayon rouge ? / Comment vous vous appelez ?）对孩子自然；Comment vous appelez-vous ? 更规范，这里为了和 tu 的句子平行用了口语语序。",
  "passé composé 用 avoir 还是 être 没有收入：那是按动词定的形式规则，不是按意思选。（monter、sortir、passer 等带宾语时换助动词并改变意思，属于 B1，可以以后加。）",
  "savoir / connaître 在课程里没有单独的知识点；只有 savoir + 动词原形的题绑定了 kt:fr-g-modals。"
 ],
 "reviewEn": [
  "The item C'est ma prof treats Elle est ma prof as “not possible here”. Elle est ma prof is not strictly impossible; please confirm this simplification is acceptable at A1.",
  "C'est bon ! against Il est bon (of a cake just tasted): both are natural, so the pair is not in the drills.",
  "Je sais la réponse = Je connais la réponse is used as the “no real difference” item; please confirm both are equally natural.",
  "Je sais cette chanson (by heart) against Je connais cette chanson: left out of the drills; please confirm whether it is worth adding.",
  "Tu to a grandmother: the item states that nobody is formal with relatives in this family. Some families use vous with grandparents; please confirm the wording is clear enough.",
  "Child version: a child says vous to a shopkeeper and tu to a new child. Please confirm the pictures and sentences (Vous avez un crayon rouge ? / Comment vous vous appelez ?) are natural for children; Comment vous appelez-vous ? is more standard, and the spoken word order is used here to stay parallel with the tu sentence.",
  "Passé composé with avoir or être is left out: it is a form rule set by the verb, not a choice by meaning. (Verbs such as monter, sortir, passer change auxiliary and meaning with an object; that is B1 and could be added later.)",
  "savoir / connaître has no knowledge point of its own in the curriculum; only the savoir + infinitive items are bound to kt:fr-g-modals."
 ]
};
