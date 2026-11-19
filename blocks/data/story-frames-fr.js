/* French language pack for blocks/story-frames.html (prim:sequence-retell): story-fr.
 * It reuses the rabbit story, KT_SCENES["rabbit-carrot"] in data/story-frames.js (the registry entry names that file
 * under `scenes`, and the page loads it first). Format: see the header of data/story-frames.js; `gEn` / `modelGEn`
 * are the English glosses next to the Chinese `g` / `modelG`.
 * The story is told in the A2 past tenses (passé composé for events, imparfait for states). The flashback frame is marked with a time
 * expression, not the pluperfect, which is beyond A2. checks are regular expressions over the pack's own connective
 * list; \b is avoided next to accented letters. The page does not check the choice between the two past tenses.
 * All sentences are original. Not yet checked by a native-speaking teacher: see `review`. */
KT_DATA["story-fr"] = {
 "review": [
  "故事和过程三句由编写者自拟，还没有经过法语母语教师核对",
  "补叙句用“时间词 + 复合过去时”（La nuit d'avant, la taupe a trouvé la carotte…）：愈过去时（avait trouvé）超出 A2，母语者在这里多半会用愈过去时；La nuit d'avant 偏口语，书面多说 la veille 或 la nuit précédente；请确认这样教是否合适",
  "Il a tiré, tiré, mais la carotte n'a pas bougé：n'a pas bougé 与 ne bougeait pas 都说得通；页面不检查这一处的时态选择",
  "Elle la tenait encore（未完成过去时表示“还抱着”）是否自然；也可以说 Elle était encore accrochée à la carotte",
  "… et une taupe aussi ! 省略了动词；potager（菜园）、taupe 是超出常用词表的词，靠图理解",
  "une très grosse carotte 与 une très grande carotte：这里用 grosse",
  "Il s'est penché en arrière（身体往后仰）、Il a pris les feuilles avec les deux mains（也可以说 à deux mains）的说法是否自然",
  "陷阱只认几种固定错法：主语后直接跟现在时动词、aller／tomber／venir／arriver 用了 avoir、était faim、dans la fin。法语讲故事可以用叙事现在时，页面在这里一律提示改成过去时",
  "感叹号前用不换行空格；机器语音（fr-FR）读故事的语气和联诵不一定自然，任何一句都可以加 audio 换成真人录音"
 ],
 "id": "story-fr",
 "lang": "fr",
 "speech": "fr-FR",
 "scene": "rabbit-carrot",
 "title": "连环画：小兔子拔萝卜（法语，用过去时讲）",
 "titleEn": "Picture story: the little rabbit pulls a carrot (French, told in the past)",
 "subtitle": "六幅画讲一个小故事。先猜下一幅再揭晓，把打乱的画按“发生”的先后排好，放上连接词，看动画说过程，最后撤掉文字复述。页面听不到你的声音，口头复述由你自己或搭档判断。",
 "subtitleEn": "Six pictures tell a short story. Guess the next picture before it is shown, put the shuffled pictures in the order things happened, add connectives, watch the animation and say the process, then retell with the text taken away. The page cannot hear you: a spoken retelling is judged by you or a partner.",
 "kcs": [
  "kt:fr-fn-narrate",
  "kt:fr-dis-chronological",
  "kt:fr-act-read-stories"
 ],
 "readingLabel": null,
 "frames": {
  "wake": {
   "t": "Un matin, un petit lapin s'est réveillé. Il avait très faim.",
   "b": "Un petit lapin s'est réveillé. Il avait très faim.",
   "cue": "Un matin, …",
   "g": "一天早上，一只小兔子醒了。他很饿。",
   "gEn": "One morning, a little rabbit woke up. He was very hungry."
  },
  "garden": {
   "t": "Il est allé au potager et il a vu une très grosse carotte.",
   "b": "Il est allé au potager et il a vu une très grosse carotte.",
   "cue": "Alors … / Puis …",
   "g": "他去了菜园，看见一根很大的胡萝卜。",
   "gEn": "He went to the vegetable garden and saw a very big carrot."
  },
  "pull": {
   "t": "Il a tiré, tiré, mais la carotte n'a pas bougé.",
   "b": "Il a tiré, tiré. La carotte n'a pas bougé.",
   "cue": "… mais …",
   "g": "他拔呀拔，可是胡萝卜一动不动。",
   "gEn": "He pulled and pulled, but the carrot did not move."
  },
  "pop": {
   "t": "Tout à coup, la carotte est sortie… et une taupe aussi !",
   "b": "La carotte est sortie. Une taupe est sortie aussi !",
   "cue": "Tout à coup, …",
   "g": "突然，胡萝卜出来了——一只鼹鼠也跟着出来了！",
   "gEn": "Suddenly the carrot came out, and so did a mole!"
  },
  "night": {
   "t": "La nuit d'avant, la taupe a trouvé la carotte sous la terre. Elle la tenait encore.",
   "b": "C'était la nuit. Une taupe a trouvé la carotte sous la terre et elle l'a prise dans ses bras.",
   "cue": "La nuit d'avant, …",
   "g": "前一天夜里，鼹鼠在地底下发现了这根胡萝卜。她还一直抱着它。",
   "gEn": "The night before, the mole found the carrot under the ground. She was still holding it."
  },
  "share": {
   "t": "À la fin, ils ont partagé la carotte.",
   "b": "Ils ont partagé la carotte.",
   "cue": "À la fin, …",
   "g": "最后，他们把胡萝卜分着吃了。",
   "gEn": "In the end, they shared the carrot."
  }
 },
 "directions": {
  "on": {
   "w": "et ensuite …",
   "zh": "接着往下说",
   "en": "the story carries on"
  },
  "turn": {
   "w": "mais …",
   "zh": "可是，出了意外",
   "en": "but something unexpected happens"
  },
  "close": {
   "w": "alors … / à la fin …",
   "zh": "于是有了结果",
   "en": "so there is an outcome"
  },
  "back": {
   "w": "avant ça …",
   "zh": "不接这一句：回头说以前的事",
   "en": "not a continuation: go back to something earlier"
  }
 },
 "picks": {
  "pop": [
   {
    "t": "La carotte est sortie.",
    "right": true
   },
   {
    "t": "Le lapin est rentré à la maison."
   },
   {
    "t": "La carotte est devenue plus grosse."
   }
  ]
 },
 "cats": {
  "seq": "先后",
  "same": "同时",
  "cause": "因果",
  "contrast": "转折",
  "back": "补叙",
  "end": "收尾"
 },
 "catsEn": {
  "seq": "sequence",
  "same": "at the same time",
  "cause": "cause and effect",
  "contrast": "contrast",
  "back": "flashback",
  "end": "ending"
 },
 "connectives": [
  {
   "id": "puis",
   "w": "Puis",
   "cat": "seq"
  },
  {
   "id": "ensuite",
   "w": "Ensuite,",
   "cat": "seq"
  },
  {
   "id": "alors",
   "w": "Alors",
   "cat": "cause"
  },
  {
   "id": "mais",
   "w": "Mais tout à coup,",
   "cat": "contrast"
  },
  {
   "id": "pendant",
   "w": "Pendant que",
   "cat": "same",
   "no": "Pendant que 表示两件事同时发生；这两幅是一先一后。",
   "noEn": "Pendant que means two things happen at the same time; these two pictures come one after the other."
  },
  {
   "id": "avant",
   "w": "La nuit d'avant,",
   "cat": "back",
   "no": "这里没有回头说更早的事，用不上 la nuit d'avant。",
   "noEn": "Nothing here goes back to an earlier event, so la nuit d'avant does not fit."
  },
  {
   "id": "fin",
   "w": "À la fin,",
   "cat": "end",
   "no": "À la fin 用在故事的结尾，这里故事还没完。",
   "noEn": "À la fin belongs at the close of a story; here the story is not over yet."
  }
 ],
 "backNote": "这里用时间词标出“更早”：La nuit d'avant, la taupe a trouvé la carotte.（以后会学到 avait trouvé 这种说法。）",
 "backNoteEn": "Here a time expression marks \"earlier\": La nuit d'avant, la taupe a trouvé la carotte. (Later you will meet avait trouvé for this.)",
 "process": {
  "steps": [
   {
    "t": "Il a pris les feuilles avec les deux mains.",
    "g": "他用两只手抓住叶子。",
    "gEn": "He took hold of the leaves with both hands."
   },
   {
    "t": "Il s'est penché en arrière et il a tiré.",
    "g": "他身体往后仰，用力拔。",
    "gEn": "He leaned back and pulled."
   },
   {
    "t": "Il a tiré plus fort, mais la carotte n'a pas bougé.",
    "g": "他更用力地拔，可是胡萝卜没动。",
    "gEn": "He pulled harder, but the carrot did not move."
   }
  ],
  "words": "D'abord … Puis … Ensuite …",
  "model": "D'abord, il a pris les feuilles avec les deux mains. Puis il s'est penché en arrière et il a tiré. Ensuite, il a tiré plus fort, mais la carotte n'a pas bougé.",
  "modelG": "他先用两只手抓住叶子，然后身体往后仰用力拔，接着拔得更用力，可是胡萝卜没动。",
  "modelGEn": "First, he took hold of the leaves with both hands. Then he leaned back and pulled. After that he pulled harder, but the carrot did not move."
 },
 "checks": {
  "devices": [
   {
    "id": "Un matin / D'abord",
    "re": "\\bd['’]abord\\b|\\bun (matin|jour)\\b"
   },
   {
    "id": "Puis",
    "re": "\\bpuis\\b"
   },
   {
    "id": "Ensuite",
    "re": "\\bensuite\\b"
   },
   {
    "id": "Après",
    "re": "\\bapr[eè]s\\b"
   },
   {
    "id": "Tout à coup / Soudain",
    "re": "\\btout [aà] coup\\b|\\bsoudain"
   },
   {
    "id": "mais",
    "re": "\\bmais\\b"
   },
   {
    "id": "alors / donc",
    "re": "\\b(alors|donc)\\b"
   },
   {
    "id": "Plus tard",
    "re": "\\bplus tard\\b"
   },
   {
    "id": "À la fin / Enfin",
    "re": "(^|[^a-zà-ÿ])[aà] la fin\\b|\\b(enfin|finalement)\\b"
   },
   {
    "id": "La nuit d'avant / avant",
    "re": "\\bla nuit (d['’]avant|pr[eé]c[eé]dente)|\\bla veille\\b|\\bavant\\b|\\bavait (d[eé]j[aà] )?(trouv|pris|vu|attrap|d[eé]couv)"
   },
   {
    "id": "quand / pendant que",
    "re": "\\bquand\\b|\\bpendant qu"
   }
  ],
  "back": "\\bla nuit (d['’]avant|pr[eé]c[eé]dente)|\\bla veille\\b|\\bavant\\b|\\bavait (d[eé]j[aà] )?(trouv|pris|vu|attrap|d[eé]couv)",
  "traps": [
   {
    "re": "\\b(lapin|il|taupe|elle|carotte)\\s+(voit|va|tire|sort|trouve|se r[eé]veille|mange|prend|tient)\\b|\\bils\\s+(partagent|mangent)\\b",
    "msg": "这里是讲过去的事，动词要用过去时：s'est réveillé、est allé、a vu、a tiré、est sortie、a trouvé、ont partagé（*Puis le lapin voit une carotte）。只靠 un matin 这样的时间词不够。",
    "msgEn": "This story is told in the past, so put the verbs in the past: s'est réveillé, est allé, a vu, a tiré, est sortie, a trouvé, ont partagé (*Puis le lapin voit une carotte). A time expression like un matin is not enough on its own."
   },
   {
    "re": "\\b(a|ont)\\s+(all[eé]|tomb[eé]|venu|arriv[eé])|\\bs['’]a\\s+r[eé]veill",
    "msg": "aller、tomber、venir、arriver 和代词式动词的复合过去时用 être：il est allé、elle est tombée、il s'est réveillé。",
    "msgEn": "aller, tomber, venir, arriver and reflexive verbs form the passé composé with être: il est allé, elle est tombée, il s'est réveillé."
   },
   {
    "re": "(^|[^a-zà-ÿ])([eé]tait|est|a [eé]t[eé])\\s+(tr[eè]s\\s+)?faim\\b",
    "msg": "“饿”用 avoir：Il avait très faim（不说 *Il était faim）。",
    "msgEn": "Hunger takes avoir: Il avait très faim (not *Il était faim)."
   },
   {
    "re": "\\b(dans|en) la fin\\b",
    "msg": "故事的结局用 À la fin（不是 *Dans la fin）。",
    "msgEn": "For how a story ends, say À la fin (not *Dans la fin)."
   }
  ],
  "monoRe": "\\bpuis\\b",
  "mono": "全是 puis：换几种说法（Ensuite, / Tout à coup, / mais / À la fin,）。",
  "monoEn": "It is all puis: vary it (Ensuite, / Tout à coup, / mais / À la fin,).",
  "list": [
   "Un matin, …",
   "Puis …",
   "Ensuite, …",
   "… mais …",
   "Tout à coup, …",
   "La nuit d'avant, …",
   "À la fin, …"
  ]
 },
 "selfCheck": [
  "每一幅图我都说到了",
  "我用了至少三种不同的连接词，不是一路 puis",
  "发生的事用了复合过去时（est allé、a vu、a tiré），当时的状态用了未完成过去时（avait faim）",
  "鼹鼠那一段，我用 la nuit d'avant 或 avant 说明那是更早的事"
 ],
 "selfCheckEn": [
  "I mentioned every picture",
  "I used at least three different connectives, not puis all the way through",
  "I used the passé composé for what happened (est allé, a vu, a tiré) and the imparfait for how things were (avait faim)",
  "For the mole part, I used la nuit d'avant or avant to show it happened earlier"
 ],
 "partner": "有搭档更好：一个人只看图复述，另一个人看着原文，在每幅图上打勾。",
 "partnerEn": "A partner helps: one person retells from the pictures only, the other follows the original text and ticks each picture."
};
