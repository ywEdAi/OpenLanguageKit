/* Data pack for blocks/choose-by-intent.html (prim:choose-by-intent): choose-by-intent-en.
 *
 * Two or more forms are all grammatical; which one is right depends on what the speaker means.
 * Pack format (the object after "=" is strict JSON; instruction-language strings carry a parallel "...En" field):
 *   id, lang, speech (BCP 47 voice for playback), title, subtitle
 *   changes   which locked answers step 2 offers, from: fact | stance | none | invalid (only those the pack has an
 *             item for, so that no answer is offered that is never right)
 *   sets[]    one contrasting set: id, label, kcs[], forms[] {id, label, tone 1-4 (colour), term, means},
 *             ask (hint 1: the question to ask yourself), rule, limit (where the rule stops working),
 *             compare (shown to adults), contrast[2] {tl, gloss} (hint 3: one minimal pair)
 *   items[]   step 1: id, set, sit (the situation), cue (a substring of sit: what decides), frame (target-language
 *             sentence, "___" marks each gap), fill {formId: text | [text per gap]}, answer (formId),
 *             intents[] {form, t} (in the order of forms; left out = the forms' `means`), others {formId: {ok, t}}
 *             (ok true = also a correct sentence, t says what it would mean; ok false = t says why it cannot be
 *             said), why, trap (optional: the cue that seems to point the other way), kcs[] (optional override)
 *   swaps[]   step 2: id, set, sit?, frame, fill, from, to, fromMeans, change (one of `changes`),
 *             means[] {t, ok?} (for fact / stance: exactly one ok), why
 *   reads[]   step 3: id, set, form, sit?, tl (a full sentence), mark (substring to colour), opts[] {t, ok?}, why
 *   own[]     step 4: id, set, must (formId), intent, prompt, checks[], avoid[]?, adult {prompt, checks, avoid?}.
 *             A check is {t, any: [phrases]} | {t, next: {after: [words], in: [words] | suffix: [endings]}} |
 *             {t, suffix: [endings]} | {t, mark: "?"}; an `avoid` entry fails when it matches.
 *   child     (optional; without it the pack has no child band) ask, say, adult (one line for the adult alongside),
 *             pairs[] {id, set, kcs, a, b}; each side: form, frame, fill, pic (inline SVG, original), alt, why
 *   review[]  what a native-speaking teacher should confirm. Nothing listed there as doubtful is drilled.
 * All situations and sentences are original. Not yet checked by a native-speaking teacher: see `review`.
 */
KT_DATA["choose-by-intent-en"] = {
 "id": "choose-by-intent-en",
 "lang": "en",
 "speech": "en-GB",
 "title": "按意思选形式（英语）",
 "titleEn": "Choose by meaning (English)",
 "subtitle": "will 还是 be going to、some 还是 any、一般现在时还是现在进行时：两个都是对的形式，选哪个要看你想说什么。先定意思，再选形式；然后反过来，看换一个形式意思会变成什么。",
 "subtitleEn": "will or be going to, some or any, present simple or continuous: both are correct forms, and the choice depends on what you mean. Settle the meaning first, then choose the form; then go the other way and see what the other form would say.",
 "changes": [
  "fact",
  "none",
  "invalid"
 ],
 "sets": [
  {
   "id": "will-goingto",
   "label": "will / be going to",
   "kcs": [
    "kt:en-will-future",
    "kt:en-going-to",
    "kt:en-future-prediction"
   ],
   "forms": [
    {
     "id": "will",
     "label": "will",
     "tone": 1,
     "term": "will：当场决定、提议、承诺",
     "termEn": "will: a decision made now, an offer, a promise",
     "means": "说话这一刻才决定的事，或者提议、承诺",
     "meansEn": "Something decided at this moment, or an offer or promise"
    },
    {
     "id": "goingto",
     "label": "be going to",
     "tone": 3,
     "term": "be going to：早就定好的打算；根据眼前迹象的预测",
     "termEn": "be going to: a plan already made; a prediction from what you can see",
     "means": "说话之前就定好的打算，或者眼看就要发生的事",
     "meansEn": "A plan made before now, or something you can see is about to happen"
    }
   ],
   "ask": "这件事是你现在才决定的，还是早就定好的？如果是预测：你眼前看得到迹象吗？",
   "askEn": "Are you deciding now, or was it decided before? If it is a prediction: can you see the evidence in front of you?",
   "rule": "will + 动词原形：说话当时才做的决定、主动提出帮忙、承诺。be going to + 动词原形：说话之前就有的打算或计划，或者根据眼前迹象做的预测。",
   "ruleEn": "will + verb: a decision made at the moment of speaking, an offer, a promise. be going to + verb: an intention or plan that existed before speaking, or a prediction from evidence you can see now.",
   "limit": "tomorrow 这类时间词不决定用哪个：两个都说将来。只凭看法做预测时，两个常常可以互换：I think it will rain tomorrow / I think it's going to rain tomorrow。",
   "limitEn": "A time word such as tomorrow does not decide: both forms talk about the future. And for a prediction that rests only on opinion the two are often interchangeable: I think it will rain tomorrow / I think it's going to rain tomorrow.",
   "compare": "汉语用“会、要、打算”，而且常常不标：“我明天去。”英语必须选一个形式，选的是“什么时候决定的”。",
   "compareEn": "Many languages use one future form, or none, for all of these. English makes you show when the decision was made.",
   "contrast": [
    {
     "tl": "I'll have the soup.",
     "gloss": "（看着菜单当场决定）我要汤。",
     "glossEn": "Decided now, looking at the menu."
    },
    {
     "tl": "I'm going to have the soup.",
     "gloss": "（来之前就想好了）我打算点汤。",
     "glossEn": "Decided before, e.g. on the way here."
    }
   ]
  },
  {
   "id": "some-any",
   "label": "some / any",
   "kcs": [
    "kt:en-some-any"
   ],
   "forms": [
    {
     "id": "some",
     "label": "some",
     "tone": 2,
     "term": "some：有一些；提供和请求",
     "termEn": "some: an amount that is there; offers and requests",
     "means": "确实有一些，或者提供、请求东西（期待对方说好）",
     "meansEn": "An amount that is there, or an offer or request (I expect a yes)"
    },
    {
     "id": "any",
     "label": "any",
     "tone": 4,
     "term": "any：不知道有没有的提问；否定",
     "termEn": "any: open questions; negatives",
     "means": "真不知道有没有才问，或者一点都没有",
     "meansEn": "An open question (I do not know whether there is any), or none at all"
    }
   ],
   "ask": "你是在说“有一些”、在提供或请求，还是在问“有没有”、在说“一点都没有”？",
   "askEn": "Are you saying there is some, offering or asking for it — or asking whether there is any at all, or saying there is none?",
   "rule": "some：肯定句（There are some apples），以及其实是提供或请求的问句（Would you like some tea? Can I have some water?）。any：否定句（I don't have any money）和真不知道答案的问句（Is there any milk?）。",
   "ruleEn": "some: positive sentences (There are some apples), and questions that are really offers or requests (Would you like some tea? Can I have some water?). any: negatives (I don't have any money) and open questions where you do not know the answer (Is there any milk?).",
   "limit": "“疑问句用 any”不是规则：提供和请求在形式上是问句，却用 some。",
   "limitEn": "“Questions take any” is not the rule: an offer or a request is a question in form but takes some.",
   "compare": "汉语不标这组区别：“有牛奶吗？”“要喝点茶吗？”都不用选词。英语每次都要选。",
   "compareEn": "Many languages leave this unmarked (“Is there milk?”). English marks whether the speaker expects a yes.",
   "contrast": [
    {
     "tl": "Would you like some tea?",
     "gloss": "（提供）要喝点茶吗？",
     "glossEn": "An offer."
    },
    {
     "tl": "Is there any tea?",
     "gloss": "（不知道有没有）还有茶吗？",
     "glossEn": "An open question."
    }
   ]
  },
  {
   "id": "simple-continuous",
   "label": "present simple / continuous",
   "kcs": [
    "kt:en-present-simple",
    "kt:en-present-continuous"
   ],
   "forms": [
    {
     "id": "simple",
     "label": "present simple",
     "tone": 1,
     "term": "一般现在时：习惯、事实、状态",
     "termEn": "present simple: habits, facts, states",
     "means": "习惯、普遍事实或状态",
     "meansEn": "A habit, a general fact or a state"
    },
    {
     "id": "cont",
     "label": "present continuous",
     "tone": 3,
     "term": "现在进行时：此刻正在发生，或暂时如此",
     "termEn": "present continuous: in progress now, or temporary",
     "means": "此刻正在发生，或只是这段时间如此",
     "meansEn": "Happening now, or only for a limited time"
    }
   ],
   "ask": "这是经常、一直如此的事，还是此刻（或这几天）正在发生的事？",
   "askEn": "Is it what generally or regularly happens — or what is happening at this moment (or just these days)?",
   "rule": "一般现在时（I work）：习惯、惯例、普遍事实，以及状态（know、like、understand、want）。现在进行时（I am working）：说话此刻正在进行的动作，或暂时的情况（this week、these days）。",
   "ruleEn": "Present simple (I work): habits, routines, general facts, and states (know, like, understand, want). Present continuous (I am working): an action in progress at the moment of speaking, or a temporary situation (this week, these days).",
   "limit": "now 这个词不决定：状态动词即使说的是此刻也用一般现在时（Now I understand，不说 *I am understanding）。",
   "limitEn": "The word now does not decide: state verbs stay in the simple form even for this very moment (Now I understand, not *I am understanding).",
   "compare": "汉语用“在、正在”表示进行，但不是必须：“她在医院工作”可以是长期，也可以是现在。英语两种意思必须用两种形式。",
   "compareEn": "Many languages use one present form for both. In English the form itself says “in general” or “right now / for now”.",
   "contrast": [
    {
     "tl": "She works in a hospital.",
     "gloss": "她在医院工作（这是她的职业）。",
     "glossEn": "Her regular job."
    },
    {
     "tl": "She is working in a hospital.",
     "gloss": "她现在（这段时间）在医院工作。",
     "glossEn": "Now, or for the time being."
    }
   ]
  }
 ],
 "items": [
  {
   "id": "phone",
   "set": "will-goingto",
   "sit": "你和朋友在做饭。电话响了。谁去接没有事先说好，你这一秒才决定。",
   "sitEn": "You are cooking with a friend. The phone rings. Nobody planned who would answer; you decide this second.",
   "cue": "你这一秒才决定",
   "cueEn": "you decide this second",
   "frame": "___ get it!",
   "fill": {
    "will": "I'll",
    "goingto": "I'm going to"
   },
   "answer": "will",
   "others": {
    "goingto": {
     "ok": true,
     "t": "I'm going to get it 听起来像电话响之前你就打算去接。",
     "tEn": "I'm going to get it sounds as if you had already planned to answer before the phone rang."
    }
   },
   "why": "说话当时才做的决定：will。",
   "whyEn": "A decision made at the moment of speaking: will.",
   "kcs": [
    "kt:en-will-future"
   ]
  },
  {
   "id": "tokyo",
   "set": "will-goingto",
   "sit": "上星期你买了七月去东京的机票。朋友问你夏天做什么。",
   "sitEn": "Last week you bought plane tickets to Tokyo for July. A friend asks about your summer.",
   "cue": "上星期你买了七月去东京的机票",
   "cueEn": "Last week you bought plane tickets",
   "frame": "___ visit Tokyo in July.",
   "fill": {
    "will": "I'll",
    "goingto": "I'm going to"
   },
   "answer": "goingto",
   "others": {
    "will": {
     "ok": true,
     "t": "I'll visit Tokyo 听起来像此刻才决定，或者像一个承诺，而不是已经有的计划。",
     "tEn": "I'll visit Tokyo sounds like a decision made right now, or a promise — not a plan you already have."
    }
   },
   "why": "说话之前就有的计划：be going to。",
   "whyEn": "A plan made before speaking: be going to.",
   "kcs": [
    "kt:en-going-to",
    "kt:en-will-future"
   ]
  },
  {
   "id": "rain",
   "set": "will-goingto",
   "sit": "你往窗外看：天黑压压的，头几滴雨已经打在玻璃上。",
   "sitEn": "You look out of the window: the sky is black and the first drops are hitting the glass.",
   "cue": "天黑压压的，头几滴雨已经打在玻璃上",
   "cueEn": "the sky is black and the first drops are hitting the glass",
   "frame": "Look at the sky. ___ rain.",
   "fill": {
    "will": "It'll",
    "goingto": "It's going to"
   },
   "answer": "goingto",
   "intents": [
    {
     "form": "will",
     "t": "一个猜测：我觉得会怎样",
     "tEn": "A guess: what I think will happen"
    },
    {
     "form": "goingto",
     "t": "我看得出它就要来了",
     "tEn": "I can see it coming"
    }
   ],
   "others": {
    "will": {
     "ok": true,
     "t": "It'll rain 是凭看法做的预测。这里你指着看得见的迹象，要用 going to。",
     "tEn": "It'll rain is a prediction from opinion. Here you are pointing at evidence you can see, and that calls for going to."
    }
   },
   "why": "根据眼前迹象做的预测：be going to。",
   "whyEn": "A prediction from present evidence: be going to.",
   "kcs": [
    "kt:en-going-to",
    "kt:en-future-prediction"
   ]
  },
  {
   "id": "bags",
   "set": "will-goingto",
   "sit": "朋友提着四个很重的袋子，很吃力。你看到了，当场提出帮忙。",
   "sitEn": "Your friend is struggling with four heavy bags. You see it and offer to help on the spot.",
   "cue": "当场提出帮忙",
   "cueEn": "offer to help on the spot",
   "frame": "Wait, ___ carry one for you.",
   "fill": {
    "will": "I'll",
    "goingto": "I'm going to"
   },
   "answer": "will",
   "others": {
    "goingto": {
     "ok": true,
     "t": "I'm going to carry one 听起来像在宣布一个计划，不像看到袋子后提出帮忙。",
     "tEn": "I'm going to carry one sounds like the announcement of a plan, not an offer made on seeing the bags."
    }
   },
   "why": "主动提出帮忙：will。",
   "whyEn": "An offer: will.",
   "kcs": [
    "kt:en-will-future"
   ]
  },
  {
   "id": "meat",
   "set": "will-goingto",
   "sit": "上个月你决定从一月起不吃肉。现在朋友问你新年有什么打算。",
   "sitEn": "Last month you decided to stop eating meat from January. Now a friend asks about your plans for the new year.",
   "cue": "上个月你决定",
   "cueEn": "Last month you decided",
   "frame": "___ stop eating meat.",
   "fill": {
    "will": "I'll",
    "goingto": "I'm going to"
   },
   "answer": "goingto",
   "others": {
    "will": {
     "ok": true,
     "t": "I'll stop eating meat 听起来像此刻才做的决定，或者对听的人做的承诺。",
     "tEn": "I'll stop eating meat sounds like a decision made at this moment, or a promise to the listener."
    }
   },
   "why": "早就有的打算：be going to。",
   "whyEn": "An intention that already exists: be going to.",
   "kcs": [
    "kt:en-going-to"
   ]
  },
  {
   "id": "parcel",
   "set": "will-goingto",
   "sit": "朋友有个包裹要寄，可是病了。你本来没打算去邮局；听到以后，你现在决定明天去寄。",
   "sitEn": "Your friend has a parcel to post but is ill. You had no plan to go to the post office; hearing this, you decide now to do it tomorrow.",
   "cue": "你现在决定",
   "cueEn": "you decide now",
   "frame": "Don't worry, ___ post it for you tomorrow.",
   "fill": {
    "will": "I'll",
    "goingto": "I'm going to"
   },
   "answer": "will",
   "others": {
    "goingto": {
     "ok": true,
     "t": "I'm going to post it 的意思是朋友开口之前你就有这个打算。",
     "tEn": "I'm going to post it says you already had this plan before your friend spoke."
    }
   },
   "why": "现在才做的决定和提议：will，虽然事情是明天做。",
   "whyEn": "A decision and offer made now: will — even though the action is tomorrow.",
   "trap": "tomorrow 看起来像是在说计划（going to）。决定用哪个的不是事情发生的时间，而是做决定的时间。",
   "trapEn": "“Tomorrow” looks like a cue for a plan (going to). The time of the action does not decide; the time of the decision does.",
   "kcs": [
    "kt:en-will-future"
   ]
  },
  {
   "id": "tea",
   "set": "some-any",
   "sit": "客人刚到你家。你泡好了茶，请他喝。",
   "sitEn": "A guest has just arrived at your home. You have made tea and you offer it.",
   "cue": "请他喝",
   "cueEn": "you offer it",
   "frame": "Would you like ___ tea?",
   "fill": {
    "some": "some",
    "any": "any"
   },
   "answer": "some",
   "others": {
    "any": {
     "ok": true,
     "t": "Would you like any tea? 也是对的句子，但听起来不太像期待客人接受的提供。",
     "tEn": "Would you like any tea? is also correct, but it sounds less like an offer you expect the guest to accept."
    }
   },
   "why": "提供东西：用 some，虽然这是问句。",
   "whyEn": "An offer: some, although the sentence is a question.",
   "trap": "问句的形式看起来像是要用 any。提供东西时不是。",
   "trapEn": "The question form looks like a cue for any. In an offer it is not."
  },
  {
   "id": "milk",
   "set": "some-any",
   "sit": "你想往咖啡里加牛奶。你完全不知道冰箱里有没有，就问室友。",
   "sitEn": "You want milk for your coffee. You have no idea whether there is milk in the fridge, so you ask your flatmate.",
   "cue": "你完全不知道冰箱里有没有",
   "cueEn": "You have no idea whether there is milk",
   "frame": "Is there ___ milk in the fridge?",
   "fill": {
    "some": "some",
    "any": "any"
   },
   "answer": "any",
   "others": {
    "some": {
     "ok": true,
     "t": "Is there some milk…? 用在你觉得答案是“有”的时候。这里你完全不知道。",
     "tEn": "Is there some milk…? is possible when you think the answer is yes. Here you have no idea."
    }
   },
   "why": "真不知道才问：any。",
   "whyEn": "An open question: any."
  },
  {
   "id": "water",
   "set": "some-any",
   "sit": "在咖啡馆，你请服务员给你拿水。这是一个请求。",
   "sitEn": "In a café you ask the waiter to bring you water. It is a request.",
   "cue": "这是一个请求",
   "cueEn": "It is a request",
   "frame": "Can I have ___ water, please?",
   "fill": {
    "some": "some",
    "any": "any"
   },
   "answer": "some",
   "others": {
    "any": {
     "ok": false,
     "t": "请求不这样说：请求是期待对方说“好”的，所以用 some。",
     "tEn": "A request is not made this way: a request expects a yes, so some."
    }
   },
   "why": "请求：some。",
   "whyEn": "A request: some.",
   "trap": "形式上又是问句，但不是“有没有”的提问。",
   "trapEn": "Again a question in form, but not an open question."
  },
  {
   "id": "money",
   "set": "some-any",
   "sit": "朋友想跟你借十欧元。你的钱包是空的：一个硬币也没有。",
   "sitEn": "A friend asks you to lend her ten euros. Your wallet is empty: not one coin.",
   "cue": "一个硬币也没有",
   "cueEn": "not one coin",
   "frame": "Sorry, I don't have ___ money.",
   "fill": {
    "some": "some",
    "any": "any"
   },
   "answer": "any",
   "others": {
    "some": {
     "ok": false,
     "t": "*I don't have some money 不对：not 后面表示“一点都没有”用 any。",
     "tEn": "*I don't have some money is not correct: after not, for “none at all”, English uses any."
    }
   },
   "why": "否定：not … any。",
   "whyEn": "A negative: not … any."
  },
  {
   "id": "apples",
   "set": "some-any",
   "sit": "你看了看桌子，上面有三四个苹果。你告诉朋友桌上有什么。",
   "sitEn": "You look at the table and see three or four apples. You tell your friend what is there.",
   "cue": "上面有三四个苹果",
   "cueEn": "see three or four apples",
   "frame": "There are ___ apples on the table.",
   "fill": {
    "some": "some",
    "any": "any"
   },
   "answer": "some",
   "others": {
    "any": {
     "ok": false,
     "t": "*There are any apples 在肯定句里不对：确实有一些，用 some。",
     "tEn": "*There are any apples is not correct in a positive sentence: for an amount that is there, some."
    }
   },
   "why": "肯定句，确实有一些：some。",
   "whyEn": "A positive sentence, an amount that is there: some."
  },
  {
   "id": "siblings",
   "set": "some-any",
   "sit": "你在和新同学聊天。你对她的家庭一无所知，问了一个开放的问题。",
   "sitEn": "You are chatting with a new classmate. You know nothing about her family and ask an open question.",
   "cue": "你对她的家庭一无所知",
   "cueEn": "You know nothing about her family",
   "frame": "Do you have ___ brothers or sisters?",
   "fill": {
    "some": "some",
    "any": "any"
   },
   "answer": "any",
   "others": {
    "some": {
     "ok": false,
     "t": "Do you have some brothers or sisters? 在这里不自然：你不知道答案，所以用 any。",
     "tEn": "Do you have some brothers or sisters? is not natural here: you do not know the answer, so any."
    }
   },
   "why": "真不知道才问：any。",
   "whyEn": "An open question: any."
  },
  {
   "id": "nurse",
   "set": "simple-continuous",
   "sit": "你姐姐是护士，这是她的固定工作。此刻她正在海边度假。有人问她是做什么的。",
   "sitEn": "Your sister is a nurse: that is her regular job. Right now she is on holiday at the beach. Someone asks what she does.",
   "cue": "这是她的固定工作",
   "cueEn": "that is her regular job",
   "frame": "She ___ in a hospital.",
   "fill": {
    "simple": "works",
    "cont": "is working"
   },
   "answer": "simple",
   "others": {
    "cont": {
     "ok": true,
     "t": "She is working in a hospital 说的是此刻正在做，或者只是这段时间。可她此刻在海边，而且这是固定工作。",
     "tEn": "She is working in a hospital says it is happening now or only for a while. Right now she is on the beach, and the job is permanent."
    }
   },
   "why": "固定的工作：一般现在时。",
   "whyEn": "A permanent job: present simple.",
   "trap": "情境里有“此刻”，但它说的是度假，不是工作。",
   "trapEn": "“Right now” is in the situation, but it is about the holiday, not about the job.",
   "kcs": [
    "kt:en-present-simple",
    "kt:en-present-continuous"
   ]
  },
  {
   "id": "cooking",
   "set": "simple-continuous",
   "sit": "朋友打电话问你方不方便说话。你正做晚饭做到一半。",
   "sitEn": "Your friend phones and asks whether you can talk. You are in the middle of cooking dinner.",
   "cue": "正做晚饭做到一半",
   "cueEn": "in the middle of cooking dinner",
   "frame": "Sorry, ___ dinner.",
   "fill": {
    "simple": "I cook",
    "cont": "I'm cooking"
   },
   "answer": "cont",
   "others": {
    "simple": {
     "ok": true,
     "t": "I cook dinner 说的是你的习惯（家里是我做饭），没有说你此刻正忙。",
     "tEn": "I cook dinner says it is your habit (I am the one who cooks). It does not say you are busy at this moment."
    }
   },
   "why": "说话此刻正在进行：现在进行时。",
   "whyEn": "In progress at the moment of speaking: present continuous.",
   "kcs": [
    "kt:en-present-continuous",
    "kt:en-present-simple"
   ]
  },
  {
   "id": "water-boils",
   "set": "simple-continuous",
   "sit": "科学课上，老师说了一个关于水的普遍事实。",
   "sitEn": "In a science class the teacher states a general fact about water.",
   "cue": "普遍事实",
   "cueEn": "a general fact",
   "frame": "Water ___ at 100 °C.",
   "fill": {
    "simple": "boils",
    "cont": "is boiling"
   },
   "answer": "simple",
   "others": {
    "cont": {
     "ok": true,
     "t": "Water is boiling 的意思是此刻有水正在开（比如壶里的）。老师说的是一个永远成立的事实。",
     "tEn": "Water is boiling means some water is boiling right now (in the kettle). The teacher is stating a fact that is always true."
    }
   },
   "why": "普遍事实：一般现在时。",
   "whyEn": "A general fact: present simple.",
   "kcs": [
    "kt:en-present-simple",
    "kt:en-present-continuous"
   ]
  },
  {
   "id": "strike",
   "set": "simple-continuous",
   "sit": "Tom 平时坐公共汽车。只有这个星期公交罢工，所以他走路去。",
   "sitEn": "Tom normally takes the bus. This week only, the buses are on strike, so he goes on foot.",
   "cue": "只有这个星期",
   "cueEn": "This week only",
   "frame": "This week Tom ___ to work.",
   "fill": {
    "simple": "walks",
    "cont": "is walking"
   },
   "answer": "cont",
   "others": {
    "simple": {
     "ok": true,
     "t": "Tom walks to work 把它说成他平常的做法。情境说的是只有这个星期。",
     "tEn": "Tom walks to work presents it as his normal routine. The situation says it is only for this week."
    }
   },
   "why": "暂时的情况：现在进行时。",
   "whyEn": "A temporary situation: present continuous.",
   "kcs": [
    "kt:en-present-continuous",
    "kt:en-present-simple"
   ]
  },
  {
   "id": "understand",
   "set": "simple-continuous",
   "sit": "朋友把这条语法规则讲了三遍。就在这一刻，你终于明白了。",
   "sitEn": "A friend has explained the grammar rule three times. At this very moment it finally becomes clear to you.",
   "cue": "你终于明白了",
   "cueEn": "it finally becomes clear to you",
   "frame": "Thanks! Now I ___.",
   "fill": {
    "simple": "understand",
    "cont": "am understanding"
   },
   "answer": "simple",
   "intents": [
    {
     "form": "simple",
     "t": "一种状态：我知道、我明白",
     "tEn": "A state: what I know or understand"
    },
    {
     "form": "cont",
     "t": "一个正在进行的动作",
     "tEn": "An action in progress"
    }
   ],
   "others": {
    "cont": {
     "ok": false,
     "t": "不说 *I am understanding：understand 是状态动词，只用一般现在时。",
     "tEn": "*I am understanding is not used: understand is a state verb and stays in the simple form."
    }
   },
   "why": "状态动词：即使说的是此刻，也用一般现在时。",
   "whyEn": "A state verb: present simple, even for this very moment.",
   "trap": "now 看起来像是要用进行时。状态动词不是这样。",
   "trapEn": "“Now” looks like a cue for the continuous. With a state verb it is not.",
   "kcs": [
    "kt:en-present-continuous",
    "kt:en-present-simple"
   ]
  },
  {
   "id": "fence",
   "set": "simple-continuous",
   "sit": "你往窗外看。邻居 Lee 先生拿着刷子在院子里，栅栏已经有一半刷成绿色了。",
   "sitEn": "You look out of the window. Your neighbour Mr Lee is in his garden with a brush, and half the fence is already green.",
   "cue": "拿着刷子在院子里",
   "cueEn": "is in his garden with a brush",
   "frame": "Look! Mr Lee ___ his fence.",
   "fill": {
    "simple": "paints",
    "cont": "is painting"
   },
   "answer": "cont",
   "others": {
    "simple": {
     "ok": true,
     "t": "Mr Lee paints his fence 说的是他经常这样做。你指的是眼前正在发生的事。",
     "tEn": "Mr Lee paints his fence would say he does it regularly. You are pointing at what is happening now."
    }
   },
   "why": "此刻正在进行：现在进行时。",
   "whyEn": "In progress now: present continuous.",
   "kcs": [
    "kt:en-present-continuous",
    "kt:en-present-simple"
   ]
  }
 ],
 "swaps": [
  {
   "id": "rain",
   "set": "will-goingto",
   "sit": "你没看天气预报，只是你自己的看法。",
   "sitEn": "You have not seen a forecast; it is only your opinion.",
   "frame": "I think ___ rain tomorrow.",
   "fill": {
    "will": "it will",
    "goingto": "it's going to"
   },
   "from": "will",
   "to": "goingto",
   "fromMeans": "我的看法：明天会下雨。",
   "fromMeansEn": "My opinion: rain tomorrow.",
   "change": "none",
   "why": "只凭看法做预测时，两个形式可以互换。只有指着看得见的迹象时，才明确要用 going to。",
   "whyEn": "For a prediction that rests on opinion only, the two forms are interchangeable. Going to is the clear choice only when you point at evidence you can see.",
   "kcs": [
    "kt:en-future-prediction"
   ]
  },
  {
   "id": "tokyo",
   "set": "will-goingto",
   "sit": "对问你夏天打算的朋友说。",
   "sitEn": "Said to a friend who asks about your summer.",
   "frame": "___ visit Tokyo in July.",
   "fill": {
    "will": "I'll",
    "goingto": "I'm going to"
   },
   "from": "goingto",
   "to": "will",
   "fromMeans": "我已经有的计划。",
   "fromMeansEn": "A plan I already have.",
   "change": "fact",
   "means": [
    {
     "t": "现在听起来像很久以前就定好的计划",
     "tEn": "It now sounds like a plan made a long time ago"
    },
    {
     "t": "现在听起来像此刻才做的决定，或者一个承诺",
     "tEn": "It now sounds like a decision made at this moment, or a promise",
     "ok": true
    },
    {
     "t": "现在说的是这趟旅行已经结束了",
     "tEn": "It now says the trip is already over"
    }
   ],
   "why": "will 把决定放在说话的这一刻；be going to 说的是早就有的计划。",
   "whyEn": "will puts the decision at the moment of speaking; be going to reports a plan that already exists.",
   "kcs": [
    "kt:en-will-future",
    "kt:en-going-to"
   ]
  },
  {
   "id": "nurse",
   "set": "simple-continuous",
   "frame": "She ___ in a hospital.",
   "fill": {
    "simple": "works",
    "cont": "is working"
   },
   "from": "simple",
   "to": "cont",
   "fromMeans": "她的固定工作。",
   "fromMeansEn": "Her regular job.",
   "change": "fact",
   "means": [
    {
     "t": "现在说的是此刻或这一段时间，不再是固定工作",
     "tEn": "It is now about this moment or a limited period, no longer presented as her permanent job",
     "ok": true
    },
    {
     "t": "她以前在那儿工作",
     "tEn": "She used to work there"
    },
    {
     "t": "她明年开始在那儿工作",
     "tEn": "She will start there next year"
    }
   ],
   "why": "进行时把它说成此刻或一段时间内的事。",
   "whyEn": "The continuous presents it as something of this moment or of a limited period."
  },
  {
   "id": "money",
   "set": "some-any",
   "frame": "I don't have ___ money.",
   "fill": {
    "some": "some",
    "any": "any"
   },
   "from": "any",
   "to": "some",
   "fromMeans": "我一点钱都没有。",
   "fromMeansEn": "I have none.",
   "change": "invalid",
   "why": "否定句里表示“一点都没有”用 any，不用 some。",
   "whyEn": "In a negative sentence, “none at all” takes any, not some."
  },
  {
   "id": "understand",
   "set": "simple-continuous",
   "frame": "Now I ___.",
   "fill": {
    "simple": "understand",
    "cont": "am understanding"
   },
   "from": "simple",
   "to": "cont",
   "fromMeans": "我现在明白了。",
   "fromMeansEn": "It is clear to me now.",
   "change": "invalid",
   "why": "understand 是状态动词，不用进行时。",
   "whyEn": "understand is a state verb and is not used in the continuous."
  },
  {
   "id": "what-do",
   "set": "simple-continuous",
   "frame": "What ___?",
   "fill": {
    "simple": "do you do",
    "cont": "are you doing"
   },
   "from": "simple",
   "to": "cont",
   "fromMeans": "问你的职业。",
   "fromMeansEn": "A question about your job.",
   "change": "fact",
   "means": [
    {
     "t": "现在问的是你将来的打算",
     "tEn": "It now asks about your plans for the future"
    },
    {
     "t": "现在问的是你的爱好",
     "tEn": "It now asks about your hobbies"
    },
    {
     "t": "现在问的是你此刻在做什么",
     "tEn": "It now asks what is happening at this moment",
     "ok": true
    }
   ],
   "why": "What do you do? 问职业；What are you doing? 问此刻在做什么。",
   "whyEn": "What do you do? asks about your job; What are you doing? asks about this moment."
  }
 ],
 "reads": [
  {
   "id": "fish",
   "set": "will-goingto",
   "form": "goingto",
   "sit": "在餐厅里，菜单还没送来时说的。",
   "sitEn": "Said in a restaurant, before the menus arrive.",
   "tl": "I'm going to have the fish.",
   "mark": "I'm going to",
   "opts": [
    {
     "t": "说话人此刻才在做决定",
     "tEn": "The speaker is deciding at this moment"
    },
    {
     "t": "说话人来之前就决定了",
     "tEn": "The speaker decided before coming",
     "ok": true
    },
    {
     "t": "说话人每个星期都在这儿吃鱼",
     "tEn": "The speaker has fish here every week"
    }
   ],
   "why": "be going to：说话之前就有的打算。当场决定会说 I'll have the fish。",
   "whyEn": "be going to: an intention formed before speaking. A decision made now would be I'll have the fish.",
   "kcs": [
    "kt:en-going-to"
   ]
  },
  {
   "id": "paris",
   "set": "simple-continuous",
   "form": "cont",
   "tl": "My brother is living in Paris.",
   "mark": "is living",
   "opts": [
    {
     "t": "巴黎是他长久的家",
     "tEn": "Paris is his permanent home"
    },
    {
     "t": "他以前在巴黎住过",
     "tEn": "He lived in Paris in the past"
    },
    {
     "t": "他这段时间住在那儿",
     "tEn": "He is there for the time being",
     "ok": true
    }
   ],
   "why": "进行时：暂时的情况。长久的家说 My brother lives in Paris。",
   "whyEn": "The continuous: a temporary situation. A permanent home would be My brother lives in Paris."
  },
  {
   "id": "cake",
   "set": "some-any",
   "form": "some",
   "tl": "Would you like some cake?",
   "mark": "some",
   "opts": [
    {
     "t": "提供：说话人希望你说好",
     "tEn": "An offer: the speaker hopes you will say yes",
     "ok": true
    },
    {
     "t": "说话人在确认还有没有蛋糕",
     "tEn": "The speaker is checking whether there is any cake"
    },
    {
     "t": "说话人在向你要蛋糕",
     "tEn": "The speaker is asking you for cake"
    }
   ],
   "why": "问句里用 some：这是在提供东西。",
   "whyEn": "some in a question: this is an offer."
  },
  {
   "id": "boxes",
   "set": "will-goingto",
   "form": "will",
   "sit": "看到同事抱着三个箱子时说的。",
   "sitEn": "Said on seeing a colleague carrying three boxes.",
   "tl": "I'll help you with those.",
   "mark": "I'll",
   "opts": [
    {
     "t": "两个人昨天就约好的事",
     "tEn": "An arrangement the two made yesterday"
    },
    {
     "t": "当场提出帮忙",
     "tEn": "An offer made on the spot",
     "ok": true
    },
    {
     "t": "说话人每天都做的事",
     "tEn": "Something the speaker does every day"
    }
   ],
   "why": "will：看到情况后当场提出帮忙。",
   "whyEn": "will: an offer made on seeing the situation.",
   "kcs": [
    "kt:en-will-future"
   ]
  },
  {
   "id": "tennis",
   "set": "simple-continuous",
   "form": "simple",
   "tl": "Do you play tennis?",
   "mark": "Do you play",
   "opts": [
    {
     "t": "你此刻在做什么？",
     "tEn": "What are you doing at this moment?"
    },
    {
     "t": "我们现在去打球好吗？",
     "tEn": "Shall we play now?"
    },
    {
     "t": "你平时打不打网球？",
     "tEn": "Is tennis something you do, in general?",
     "ok": true
    }
   ],
   "why": "一般现在时：问的是平时的习惯，不是此刻。",
   "whyEn": "Present simple: a question about what you generally do, not about this moment."
  }
 ],
 "own": [
  {
   "id": "weekend",
   "set": "will-goingto",
   "must": "goingto",
   "intent": "你已经有的打算",
   "intentEn": "a plan you already have",
   "prompt": "写一件你已经决定要做的事，用 be going to 和一个时间（this weekend、tomorrow、next week……）。",
   "promptEn": "Write one thing you have already decided to do, with be going to and a time (this weekend, tomorrow, next week …).",
   "checks": [
    {
     "t": "be going to",
     "tEn": "be going to",
     "any": [
      "going to"
     ]
    },
    {
     "t": "一个时间（this weekend、tomorrow……）",
     "tEn": "a time (this weekend, tomorrow …)",
     "any": [
      "this weekend",
      "tomorrow",
      "tonight",
      "next week",
      "next month",
      "next year",
      "on saturday",
      "on sunday",
      "this evening",
      "this summer"
     ]
    }
   ],
   "adult": {
    "prompt": "写两三句话：一件你已经决定要做的事（be going to + 时间），再写一个你此刻才做的决定（will / I'll）。",
    "promptEn": "Two or three sentences: one thing you have already decided to do (be going to + a time), then a decision you make right now (will / I'll).",
    "checks": [
     {
      "t": "be going to",
      "tEn": "be going to",
      "any": [
       "going to"
      ]
     },
     {
      "t": "一个时间（this weekend、tomorrow……）",
      "tEn": "a time (this weekend, tomorrow …)",
      "any": [
       "this weekend",
       "tomorrow",
       "tonight",
       "next week",
       "next month",
       "next year",
       "on saturday",
       "on sunday",
       "this evening",
       "this summer"
      ]
     },
     {
      "t": "will / I'll",
      "tEn": "will / I'll",
      "any": [
       "will",
       "i'll",
       "we'll"
      ]
     }
    ]
   }
  },
  {
   "id": "around",
   "set": "simple-continuous",
   "must": "cont",
   "intent": "此刻正在发生的事",
   "intentEn": "what is in progress at this moment",
   "prompt": "你周围此刻正在发生什么？写一句话，用 am / is / are + -ing 和一个表示“现在”的词（now、at the moment）。",
   "promptEn": "What is happening around you at this moment? One sentence with am / is / are + -ing and a word for now (now, at the moment).",
   "checks": [
    {
     "t": "am / is / are",
     "tEn": "am / is / are",
     "any": [
      "am",
      "is",
      "are",
      "i'm",
      "he's",
      "she's",
      "it's",
      "they're",
      "we're",
      "you're"
     ]
    },
    {
     "t": "一个 -ing 形式的动词",
     "tEn": "a verb in -ing",
     "suffix": [
      "ing"
     ]
    },
    {
     "t": "表示“现在”的词（now、at the moment）",
     "tEn": "a word for now (now, at the moment)",
     "any": [
      "now",
      "right now",
      "at the moment",
      "today"
     ]
    }
   ],
   "adult": {
    "prompt": "写两三句话：你周围此刻正在发生的事（am / is / are + -ing，加 now），再写一件你经常做的事（一般现在时，加 every …、usually、always 或 often）。",
    "promptEn": "Two or three sentences: what is happening around you at this moment (am / is / are + -ing, with now), then something you do regularly (present simple with every …, usually, always or often).",
    "checks": [
     {
      "t": "am / is / are",
      "tEn": "am / is / are",
      "any": [
       "am",
       "is",
       "are",
       "i'm",
       "he's",
       "she's",
       "it's",
       "they're",
       "we're",
       "you're"
      ]
     },
     {
      "t": "一个 -ing 形式的动词",
      "tEn": "a verb in -ing",
      "suffix": [
       "ing"
      ]
     },
     {
      "t": "表示“现在”的词（now、at the moment）",
      "tEn": "a word for now (now, at the moment)",
      "any": [
       "now",
       "right now",
       "at the moment",
       "today"
      ]
     },
     {
      "t": "表示习惯的词（every、usually、always、often）",
      "tEn": "a word for a habit (every, usually, always, often)",
      "any": [
       "every",
       "usually",
       "always",
       "often",
       "sometimes",
       "never"
      ]
     }
    ]
   }
  },
  {
   "id": "guest",
   "set": "some-any",
   "must": "some",
   "intent": "你在提供东西",
   "intentEn": "an offer",
   "prompt": "请客人吃点或喝点什么：用 some 的问句。",
   "promptEn": "Offer a guest something to eat or drink: a question with some.",
   "checks": [
    {
     "t": "some",
     "tEn": "some",
     "any": [
      "some"
     ]
    },
    {
     "t": "问号",
     "tEn": "a question mark",
     "mark": "?"
    }
   ],
   "avoid": [
    {
     "t": "没有 any",
     "tEn": "no any",
     "any": [
      "any"
     ]
    }
   ],
   "adult": {
    "prompt": "写两三句话：先请客人吃点或喝点什么（用 some 的问句），再说一样你没有的东西（not … any）。",
    "promptEn": "Two or three sentences: offer a guest something (a question with some), then say one thing you do not have (not … any).",
    "checks": [
     {
      "t": "some",
      "tEn": "some",
      "any": [
       "some"
      ]
     },
     {
      "t": "问号",
      "tEn": "a question mark",
      "mark": "?"
     },
     {
      "t": "any",
      "tEn": "any",
      "any": [
       "any"
      ]
     },
     {
      "t": "否定（don't、haven't、isn't、not……）",
      "tEn": "a negative (don't, haven't, isn't, not …)",
      "any": [
       "don't",
       "haven't",
       "isn't",
       "aren't",
       "not",
       "doesn't"
      ]
     }
    ]
   }
  }
 ],
 "child": {
  "ask": "看图：哪一个对？",
  "askEn": "Look at the picture. Which one fits?",
  "say": "指着图，说一说图里的事。",
  "sayEn": "Point at the picture and say what it shows.",
  "adult": "孩子选之前先问：“图里他现在正在做吗？还是他每天都做的事？”不要说出答案；选得不合适，就指着图再问一次。",
  "adultEn": "Before the child chooses, ask: “Is it happening now, in the picture? Or is it something done every day?” Do not give the answer; if the choice does not fit, point at the picture and ask again.",
  "pairs": [
   {
    "id": "apple",
    "set": "simple-continuous",
    "kcs": [
     "kt:en-present-continuous",
     "kt:en-present-simple"
    ],
    "a": {
     "form": "cont",
     "frame": "Look! Tom ___ an apple.",
     "fill": {
      "simple": "eats",
      "cont": "is eating"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M112.5 98V128 M127.5 98V128\" stroke=\"#3b3b4a\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"105\" y=\"56\" width=\"30\" height=\"45\" rx=\"9\" fill=\"#3d8f6a\"/><circle cx=\"120\" cy=\"41\" r=\"15\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M105 40a15 15 0 0 1 30 0z\" fill=\"#2b2b2b\"/><circle cx=\"114.8\" cy=\"44\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"125.2\" cy=\"44\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M115.5 48.5q4.5 4.5 9 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M132 74.0L144 53.0\" stroke=\"#3d8f6a\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"145\" cy=\"47\" r=\"9\" fill=\"#d2463c\"/><path d=\"M145 39.5v-6\" stroke=\"#5a3a1a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>",
     "alt": "Tom 现在正拿着一个苹果",
     "altEn": "Tom with an apple, right now",
     "why": "Tom 现在正在做这件事：is eating。",
     "whyEn": "Tom is doing it now: is eating."
    },
    "b": {
     "form": "simple",
     "frame": "Tom ___ an apple every day.",
     "fill": {
      "simple": "eats",
      "cont": "is eating"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><rect x=\"8\" y=\"12\" width=\"134\" height=\"52\" rx=\"4\" fill=\"#fdfaf2\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><rect x=\"14.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"22\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">M</text><circle cx=\"22\" cy=\"46\" r=\"4.5\" fill=\"#d2463c\"/><path d=\"M22 42.2v-3\" stroke=\"#5a3a1a\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><rect x=\"31.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"39\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">T</text><circle cx=\"39\" cy=\"46\" r=\"4.5\" fill=\"#d2463c\"/><path d=\"M39 42.2v-3\" stroke=\"#5a3a1a\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><rect x=\"48.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"56\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">W</text><circle cx=\"56\" cy=\"46\" r=\"4.5\" fill=\"#d2463c\"/><path d=\"M56 42.2v-3\" stroke=\"#5a3a1a\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><rect x=\"65.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"73\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">T</text><circle cx=\"73\" cy=\"46\" r=\"4.5\" fill=\"#d2463c\"/><path d=\"M73 42.2v-3\" stroke=\"#5a3a1a\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><rect x=\"82.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"90\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">F</text><circle cx=\"90\" cy=\"46\" r=\"4.5\" fill=\"#d2463c\"/><path d=\"M90 42.2v-3\" stroke=\"#5a3a1a\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><rect x=\"99.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"107\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">S</text><circle cx=\"107\" cy=\"46\" r=\"4.5\" fill=\"#d2463c\"/><path d=\"M107 42.2v-3\" stroke=\"#5a3a1a\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><rect x=\"116.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"124\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">S</text><circle cx=\"124\" cy=\"46\" r=\"4.5\" fill=\"#d2463c\"/><path d=\"M124 42.2v-3\" stroke=\"#5a3a1a\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><path d=\"M172 104V128 M184 104V128\" stroke=\"#3b3b4a\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><rect x=\"166\" y=\"70.4\" width=\"24\" height=\"36\" rx=\"7.2\" fill=\"#3d8f6a\"/><circle cx=\"178\" cy=\"58.4\" r=\"12\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M166 57.4a12 12 0 0 1 24 0z\" fill=\"#2b2b2b\"/><circle cx=\"173.8\" cy=\"60.8\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"182.2\" cy=\"60.8\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M174.4 64.4q3.6 3.6 7.2 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"210\" cy=\"119\" r=\"9\" fill=\"#f3b33d\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M201 119q9 -9 18 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/></svg>",
     "alt": "墙上的一周表每天都有一个苹果；Tom 现在在玩球",
     "altEn": "A week chart with an apple on every day; Tom is playing with a ball now",
     "why": "表上每天都有：eats。现在 Tom 在玩球。",
     "whyEn": "The chart shows every day: eats. Right now Tom is playing ball."
    }
   },
   {
    "id": "book",
    "set": "simple-continuous",
    "kcs": [
     "kt:en-present-continuous",
     "kt:en-present-simple"
    ],
    "a": {
     "form": "simple",
     "frame": "Mia ___ a book every day.",
     "fill": {
      "simple": "reads",
      "cont": "is reading"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><rect x=\"8\" y=\"12\" width=\"134\" height=\"52\" rx=\"4\" fill=\"#fdfaf2\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><rect x=\"14.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"22\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">M</text><rect x=\"16.8\" y=\"42.2\" width=\"10.5\" height=\"7.5\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M22 42.2v7.5\" stroke=\"#fff\" stroke-width=\"0.9\"/><rect x=\"31.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"39\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">T</text><rect x=\"33.8\" y=\"42.2\" width=\"10.5\" height=\"7.5\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M39 42.2v7.5\" stroke=\"#fff\" stroke-width=\"0.9\"/><rect x=\"48.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"56\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">W</text><rect x=\"50.8\" y=\"42.2\" width=\"10.5\" height=\"7.5\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M56 42.2v7.5\" stroke=\"#fff\" stroke-width=\"0.9\"/><rect x=\"65.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"73\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">T</text><rect x=\"67.8\" y=\"42.2\" width=\"10.5\" height=\"7.5\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M73 42.2v7.5\" stroke=\"#fff\" stroke-width=\"0.9\"/><rect x=\"82.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"90\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">F</text><rect x=\"84.8\" y=\"42.2\" width=\"10.5\" height=\"7.5\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M90 42.2v7.5\" stroke=\"#fff\" stroke-width=\"0.9\"/><rect x=\"99.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"107\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">S</text><rect x=\"101.8\" y=\"42.2\" width=\"10.5\" height=\"7.5\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M107 42.2v7.5\" stroke=\"#fff\" stroke-width=\"0.9\"/><rect x=\"116.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"124\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">S</text><rect x=\"118.8\" y=\"42.2\" width=\"10.5\" height=\"7.5\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M124 42.2v7.5\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M172 104V128 M184 104V128\" stroke=\"#3b3b4a\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><rect x=\"166\" y=\"70.4\" width=\"24\" height=\"36\" rx=\"7.2\" fill=\"#b0477a\"/><rect x=\"165\" y=\"56.4\" width=\"26\" height=\"18\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"178\" cy=\"58.4\" r=\"12\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M166 57.4a12 12 0 0 1 24 0z\" fill=\"#6b3f22\"/><circle cx=\"173.8\" cy=\"60.8\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"182.2\" cy=\"60.8\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M174.4 64.4q3.6 3.6 7.2 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"210\" cy=\"119\" r=\"9\" fill=\"#f3b33d\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M201 119q9 -9 18 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/></svg>",
     "alt": "墙上的一周表每天都有一本书；Mia 现在在玩球",
     "altEn": "A week chart with a book on every day; Mia is playing with a ball now",
     "why": "表上每天都有：reads。现在 Mia 在玩球。",
     "whyEn": "The chart shows every day: reads. Right now Mia is playing ball."
    },
    "b": {
     "form": "cont",
     "frame": "Look! Mia ___ a book.",
     "fill": {
      "simple": "reads",
      "cont": "is reading"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M112.5 98V128 M127.5 98V128\" stroke=\"#3b3b4a\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"105\" y=\"56\" width=\"30\" height=\"45\" rx=\"9\" fill=\"#b0477a\"/><rect x=\"104\" y=\"39\" width=\"32\" height=\"22.5\" rx=\"3\" fill=\"#6b3f22\"/><circle cx=\"120\" cy=\"41\" r=\"15\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M105 40a15 15 0 0 1 30 0z\" fill=\"#6b3f22\"/><circle cx=\"114.8\" cy=\"44\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"125.2\" cy=\"44\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M115.5 48.5q4.5 4.5 9 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><rect x=\"106\" y=\"67\" width=\"28\" height=\"20\" rx=\"1.5\" fill=\"#3d6fb0\"/><path d=\"M120 67v20\" stroke=\"#fff\" stroke-width=\"2.4\"/></svg>",
     "alt": "Mia 现在正拿着一本书",
     "altEn": "Mia with a book, right now",
     "why": "Mia 现在正在做这件事：is reading。",
     "whyEn": "Mia is doing it now: is reading."
    }
   },
   {
    "id": "milk",
    "set": "simple-continuous",
    "kcs": [
     "kt:en-present-continuous",
     "kt:en-present-simple"
    ],
    "a": {
     "form": "cont",
     "frame": "Look! Sam ___ milk.",
     "fill": {
      "simple": "drinks",
      "cont": "is drinking"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><path d=\"M112.5 98V128 M127.5 98V128\" stroke=\"#3b3b4a\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"105\" y=\"56\" width=\"30\" height=\"45\" rx=\"9\" fill=\"#4a5fb0\"/><circle cx=\"120\" cy=\"41\" r=\"15\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M105 40a15 15 0 0 1 30 0z\" fill=\"#c58a2a\"/><circle cx=\"114.8\" cy=\"44\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"125.2\" cy=\"44\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M115.5 48.5q4.5 4.5 9 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M132 74.0L144 53.0\" stroke=\"#4a5fb0\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"138.2\" y=\"38\" width=\"13.5\" height=\"18\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"139.8\" y=\"44\" width=\"10.5\" height=\"10.5\" fill=\"#dfe9f5\"/></svg>",
     "alt": "Sam 现在正拿着牛奶",
     "altEn": "Sam with milk, right now",
     "why": "Sam 现在正在做这件事：is drinking。",
     "whyEn": "Sam is doing it now: is drinking."
    },
    "b": {
     "form": "simple",
     "frame": "Sam ___ milk every day.",
     "fill": {
      "simple": "drinks",
      "cont": "is drinking"
     },
     "pic": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 150\"><rect width=\"240\" height=\"150\" rx=\"12\" fill=\"#fbf4e4\"/><path d=\"M0 128H240\" stroke=\"#d9cdb3\" stroke-width=\"2\"/><rect x=\"8\" y=\"12\" width=\"134\" height=\"52\" rx=\"4\" fill=\"#fdfaf2\" stroke=\"#3b3b4a\" stroke-width=\"1.5\"/><rect x=\"14.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"22\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">M</text><rect x=\"18.6\" y=\"41.5\" width=\"6.8\" height=\"9\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"19.4\" y=\"44.5\" width=\"5.2\" height=\"5.2\" fill=\"#dfe9f5\"/><rect x=\"31.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"39\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">T</text><rect x=\"35.6\" y=\"41.5\" width=\"6.8\" height=\"9\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"36.4\" y=\"44.5\" width=\"5.2\" height=\"5.2\" fill=\"#dfe9f5\"/><rect x=\"48.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"56\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">W</text><rect x=\"52.6\" y=\"41.5\" width=\"6.8\" height=\"9\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"53.4\" y=\"44.5\" width=\"5.2\" height=\"5.2\" fill=\"#dfe9f5\"/><rect x=\"65.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"73\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">T</text><rect x=\"69.6\" y=\"41.5\" width=\"6.8\" height=\"9\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"70.4\" y=\"44.5\" width=\"5.2\" height=\"5.2\" fill=\"#dfe9f5\"/><rect x=\"82.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"90\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">F</text><rect x=\"86.6\" y=\"41.5\" width=\"6.8\" height=\"9\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"87.4\" y=\"44.5\" width=\"5.2\" height=\"5.2\" fill=\"#dfe9f5\"/><rect x=\"99.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"107\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">S</text><rect x=\"103.6\" y=\"41.5\" width=\"6.8\" height=\"9\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"104.4\" y=\"44.5\" width=\"5.2\" height=\"5.2\" fill=\"#dfe9f5\"/><rect x=\"116.5\" y=\"32\" width=\"15\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1\"/><text x=\"124\" y=\"28\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" fill=\"#3b3b4a\">S</text><rect x=\"120.6\" y=\"41.5\" width=\"6.8\" height=\"9\" rx=\"1.5\" fill=\"#fff\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><rect x=\"121.4\" y=\"44.5\" width=\"5.2\" height=\"5.2\" fill=\"#dfe9f5\"/><path d=\"M172 104V128 M184 104V128\" stroke=\"#3b3b4a\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><rect x=\"166\" y=\"70.4\" width=\"24\" height=\"36\" rx=\"7.2\" fill=\"#4a5fb0\"/><circle cx=\"178\" cy=\"58.4\" r=\"12\" fill=\"#f1c9a5\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M166 57.4a12 12 0 0 1 24 0z\" fill=\"#c58a2a\"/><circle cx=\"173.8\" cy=\"60.8\" r=\"1.3\" fill=\"#3b3b4a\"/><circle cx=\"182.2\" cy=\"60.8\" r=\"1.3\" fill=\"#3b3b4a\"/><path d=\"M174.4 64.4q3.6 3.6 7.2 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"210\" cy=\"119\" r=\"9\" fill=\"#f3b33d\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/><path d=\"M201 119q9 -9 18 0\" fill=\"none\" stroke=\"#3b3b4a\" stroke-width=\"1.2\"/></svg>",
     "alt": "墙上的一周表每天都有牛奶；Sam 现在在玩球",
     "altEn": "A week chart with milk on every day; Sam is playing with a ball now",
     "why": "表上每天都有：drinks。现在 Sam 在玩球。",
     "whyEn": "The chart shows every day: drinks. Right now Sam is playing ball."
    }
   }
  ]
 },
 "review": [
  "Would you like some / any tea?：两个都合语法。练习按“提供用 some”处理，并说明 any 也对、只是不太像期待对方接受。请确认这样教合适。",
  "Look at the sky. It'll rain：被说明为“可以说，但这里指着迹象，要用 going to”。请确认。",
  "This week Tom walks to work：被说明为“把它说成平常的做法”。请确认这个解释。",
  "Do you have some brothers or sisters? 被判为“这里不自然”。请确认。",
  "I think it will rain / it is going to rain tomorrow 作为“没有实际差别”的题。"
 ],
 "reviewEn": [
  "Would you like some / any tea?: both are grammatical. The drill follows “offers take some” and says any is also correct but sounds less like an offer you expect to be accepted. Please confirm this is how it should be taught.",
  "Look at the sky. It'll rain is described as possible, but with visible evidence going to is expected. Please confirm.",
  "This week Tom walks to work is described as presenting it as his routine. Please confirm.",
  "Do you have some brothers or sisters? is treated as not natural here. Please confirm.",
  "I think it will rain / it is going to rain tomorrow is used as the “no real difference” item."
 ]
};
