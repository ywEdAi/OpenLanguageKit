/* Spanish language pack for blocks/story-frames.html (prim:sequence-retell): story-es.
 * It reuses the rabbit story, KT_SCENES["rabbit-carrot"] in data/story-frames.js (the registry entry names that file
 * under `scenes`, and the page loads it first). Format: see the header of data/story-frames.js; `gEn` / `modelGEn`
 * are the English glosses next to the Chinese `g` / `modelG`.
 * The story is told in the A2 past tenses (pretérito indefinido for events, imperfecto for states). The flashback frame is marked with a time
 * expression, not the pluperfect, which is beyond A2. checks are regular expressions over the pack's own connective
 * list; \b is avoided next to accented letters. The page does not check the choice between the two past tenses.
 * All sentences are original. Not yet checked by a native-speaking teacher: see `review`. */
KT_DATA["story-es"] = {
 "review": [
  "故事和过程三句由编写者自拟，还没有经过西班牙语母语教师核对",
  "补叙句用“时间词 + 简单过去时”（La noche anterior, el topo encontró la zanahoria…）：课程 A2 没有过去完成时（había encontrado），母语者讲故事时这里多半会用过去完成时；请确认这样教是否合适",
  "Tiró y tiró, pero la zanahoria no se movió：这里用 no se movió，no se movía 也说得通；页面不检查这一处的时态选择",
  "Todavía la tenía agarrada（tener + 宾语 + 过去分词）对 A2 可能偏难，靠图理解",
  "huerto（菜园）与 jardín、huerta 的选择；conejito、topo 是超出常用词表的词，靠图理解",
  "Se echó hacia atrás（身体往后仰）的说法是否自然；agarrar 与 coger（西班牙更常说 coger，拉美部分地区避讳）这里统一用 agarrar",
  "陷阱只认几种固定错法：主语后直接跟现在时动词、vió／fué／dió 多写重音、estaba／era hambre、en el final。西班牙语讲故事可以用历史现在时，页面在这里一律提示改成过去时",
  "机器语音（es-ES）读故事的语气不自然；任何一句都可以加 audio 换成真人录音"
 ],
 "id": "story-es",
 "lang": "es",
 "speech": "es-ES",
 "scene": "rabbit-carrot",
 "title": "连环画：小兔子拔萝卜（西班牙语，用过去时讲）",
 "titleEn": "Picture story: the little rabbit pulls a carrot (Spanish, told in the past)",
 "subtitle": "六幅画讲一个小故事。先猜下一幅再揭晓，把打乱的画按“发生”的先后排好，放上连接词，看动画说过程，最后撤掉文字复述。页面听不到你的声音，口头复述由你自己或搭档判断。",
 "subtitleEn": "Six pictures tell a short story. Guess the next picture before it is shown, put the shuffled pictures in the order things happened, add connectives, watch the animation and say the process, then retell with the text taken away. The page cannot hear you: a spoken retelling is judged by you or a partner.",
 "kcs": [
  "kt:es-sequencing-connectors",
  "kt:es-act-narrative"
 ],
 "readingLabel": null,
 "frames": {
  "wake": {
   "t": "Una mañana, un conejito se despertó. Tenía mucha hambre.",
   "b": "Un conejito se despertó. Tenía mucha hambre.",
   "cue": "Una mañana, …",
   "g": "一天早上，一只小兔子醒了。他很饿。",
   "gEn": "One morning, a little rabbit woke up. He was very hungry."
  },
  "garden": {
   "t": "Fue al huerto y vio una zanahoria muy grande.",
   "b": "Fue al huerto y vio una zanahoria muy grande.",
   "cue": "Entonces … / Luego …",
   "g": "他去了菜园，看见一根很大的胡萝卜。",
   "gEn": "He went to the vegetable garden and saw a very big carrot."
  },
  "pull": {
   "t": "Tiró y tiró, pero la zanahoria no se movió.",
   "b": "Tiró y tiró. La zanahoria no se movió.",
   "cue": "… pero …",
   "g": "他拔呀拔，可是胡萝卜一动不动。",
   "gEn": "He pulled and pulled, but the carrot did not move."
  },
  "pop": {
   "t": "De repente, la zanahoria salió, ¡y con ella salió un topo!",
   "b": "La zanahoria salió. ¡Con ella salió un topo!",
   "cue": "De repente, …",
   "g": "突然，胡萝卜出来了——一只鼹鼠也跟着出来了！",
   "gEn": "Suddenly the carrot came out, and a mole came out with it!"
  },
  "night": {
   "t": "La noche anterior, el topo encontró la zanahoria bajo tierra. Todavía la tenía agarrada.",
   "b": "Era de noche. Un topo encontró la zanahoria bajo tierra y la agarró.",
   "cue": "La noche anterior, …",
   "g": "前一天晚上，鼹鼠在地底下发现了这根胡萝卜。他还一直抱着它。",
   "gEn": "The night before, the mole found the carrot underground. He was still holding on to it."
  },
  "share": {
   "t": "Al final, compartieron la zanahoria.",
   "b": "Compartieron la zanahoria.",
   "cue": "Al final, …",
   "g": "最后，他们把胡萝卜分着吃了。",
   "gEn": "In the end, they shared the carrot."
  }
 },
 "directions": {
  "on": {
   "w": "y luego …",
   "zh": "接着往下说",
   "en": "the story carries on"
  },
  "turn": {
   "w": "pero …",
   "zh": "可是，出了意外",
   "en": "but something unexpected happens"
  },
  "close": {
   "w": "por eso … / al final …",
   "zh": "于是有了结果",
   "en": "so there is an outcome"
  },
  "back": {
   "w": "antes de eso …",
   "zh": "不接这一句：回头说以前的事",
   "en": "not a continuation: go back to something earlier"
  }
 },
 "picks": {
  "pop": [
   {
    "t": "La zanahoria salió.",
    "right": true
   },
   {
    "t": "El conejito volvió a casa."
   },
   {
    "t": "La zanahoria se hizo más grande."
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
   "id": "luego",
   "w": "Luego",
   "cat": "seq"
  },
  {
   "id": "despues",
   "w": "Después,",
   "cat": "seq"
  },
  {
   "id": "poreso",
   "w": "Por eso",
   "cat": "cause"
  },
  {
   "id": "pero",
   "w": "Pero de repente",
   "cat": "contrast"
  },
  {
   "id": "mientras",
   "w": "Mientras",
   "cat": "same",
   "no": "Mientras 表示两件事同时发生；这两幅是一先一后。",
   "noEn": "Mientras means two things happen at the same time; these two pictures come one after the other."
  },
  {
   "id": "anterior",
   "w": "La noche anterior,",
   "cat": "back",
   "no": "这里没有回头说更早的事，用不上 la noche anterior。",
   "noEn": "Nothing here goes back to an earlier event, so la noche anterior does not fit."
  },
  {
   "id": "final",
   "w": "Al final,",
   "cat": "end",
   "no": "Al final 用在故事的结尾，这里故事还没完。",
   "noEn": "Al final belongs at the close of a story; here the story is not over yet."
  }
 ],
 "backNote": "这里用时间词标出“更早”：La noche anterior, el topo encontró la zanahoria.（以后会学到 había encontrado 这种说法。）",
 "backNoteEn": "Here a time expression marks \"earlier\": La noche anterior, el topo encontró la zanahoria. (Later you will meet había encontrado for this.)",
 "process": {
  "steps": [
   {
    "t": "Agarró las hojas con las dos manos.",
    "g": "他用两只手抓住叶子。",
    "gEn": "He took hold of the leaves with both hands."
   },
   {
    "t": "Se echó hacia atrás y tiró.",
    "g": "他身体往后仰，用力拔。",
    "gEn": "He leaned back and pulled."
   },
   {
    "t": "Tiró con más fuerza, pero la zanahoria no se movió.",
    "g": "他更用力地拔，可是胡萝卜没动。",
    "gEn": "He pulled harder, but the carrot did not move."
   }
  ],
  "words": "Primero … Luego … Después …",
  "model": "Primero, agarró las hojas con las dos manos. Luego se echó hacia atrás y tiró. Después tiró con más fuerza, pero la zanahoria no se movió.",
  "modelG": "他先用两只手抓住叶子，然后身体往后仰用力拔，接着拔得更用力，可是胡萝卜没动。",
  "modelGEn": "First, he took hold of the leaves with both hands. Then he leaned back and pulled. After that he pulled harder, but the carrot did not move."
 },
 "checks": {
  "devices": [
   {
    "id": "Una mañana / Primero",
    "re": "\\b(primero|un d[ií]a|una (ma[nñ]ana|vez))"
   },
   {
    "id": "Luego",
    "re": "\\bluego\\b"
   },
   {
    "id": "Después",
    "re": "\\bdespu[eé]s\\b"
   },
   {
    "id": "Entonces",
    "re": "\\bentonces\\b"
   },
   {
    "id": "De repente",
    "re": "\\bde (repente|pronto)\\b"
   },
   {
    "id": "pero",
    "re": "\\bpero\\b"
   },
   {
    "id": "por eso / así que",
    "re": "\\bpor eso\\b|\\bas[ií] que\\b"
   },
   {
    "id": "Más tarde",
    "re": "\\bm[aá]s tarde\\b"
   },
   {
    "id": "Al final / Por último",
    "re": "\\bal final\\b|\\bpor [uú]ltimo\\b|\\bfinalmente\\b"
   },
   {
    "id": "La noche anterior / antes",
    "re": "\\bla noche anterior\\b|\\bantes\\b|\\bhab[ií]a (ya )?(encontr|agarr|cogid|descub|visto)"
   },
   {
    "id": "cuando / mientras",
    "re": "\\b(cuando|mientras)\\b"
   }
  ],
  "back": "\\bla noche anterior\\b|\\bantes\\b|\\banoche\\b|\\bhab[ií]a (ya )?(encontr|agarr|cogid|descub|visto)",
  "traps": [
   {
    "re": "\\b(conejo|conejito|topo|zanahoria)\\s+(ve|va|tira|sale|encuentra|se despierta|tiene|agarra|come|comparte)\\b|\\b(ellos|los dos)\\s+(comparten|comen)\\b",
    "msg": "这里是讲过去的事，动词要用过去时：se despertó、fue、vio、tiró、salió、encontró、compartieron（*Luego el conejito ve una zanahoria）。只靠 una mañana 这样的时间词不够。",
    "msgEn": "This story is told in the past, so put the verbs in the past: se despertó, fue, vio, tiró, salió, encontró, compartieron (*Luego el conejito ve una zanahoria). A time expression like una mañana is not enough on its own."
   },
   {
    "re": "\\b(vió|fué|dió)",
    "msg": "vio、fue、dio 是单音节词，不写重音符号。",
    "msgEn": "vio, fue and dio are one-syllable words and are written without an accent mark."
   },
   {
    "re": "\\b(estaba|estuvo|era|fue)\\s+(muy\\s+|mucha\\s+)?hambre\\b",
    "msg": "“饿”用 tener：Tenía mucha hambre（不说 *Estaba hambre、*Era hambre）。",
    "msgEn": "Hunger takes tener: Tenía mucha hambre (not *Estaba hambre or *Era hambre)."
   },
   {
    "re": "\\ben el final,?\\s+(compart|com|los|ellos|el|la)",
    "msg": "故事的结局用 Al final（不是 *En el final）。",
    "msgEn": "For how a story ends, say Al final (not *En el final)."
   }
  ],
  "monoRe": "\\bluego\\b",
  "mono": "全是 luego：换几种说法（Después, / De repente, / pero / Al final,）。",
  "monoEn": "It is all luego: vary it (Después, / De repente, / pero / Al final,).",
  "list": [
   "Una mañana, …",
   "Luego …",
   "Después, …",
   "… pero …",
   "De repente, …",
   "La noche anterior, …",
   "Al final, …"
  ]
 },
 "selfCheck": [
  "每一幅图我都说到了",
  "我用了至少三种不同的连接词，不是一路 luego",
  "发生的事用了简单过去时（fue、vio、tiró），当时的状态用了未完成过去时（tenía hambre）",
  "鼹鼠那一段，我用 la noche anterior 或 antes 说明那是更早的事"
 ],
 "selfCheckEn": [
  "I mentioned every picture",
  "I used at least three different connectives, not luego all the way through",
  "I used the preterite for what happened (fue, vio, tiró) and the imperfect for how things were (tenía hambre)",
  "For the mole part, I used la noche anterior or antes to show it happened earlier"
 ],
 "partner": "有搭档更好：一个人只看图复述，另一个人看着原文，在每幅图上打勾。",
 "partnerEn": "A partner helps: one person retells from the pictures only, the other follows the original text and ticks each picture."
};
