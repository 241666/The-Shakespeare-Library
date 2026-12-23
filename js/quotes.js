// 金句、出處、翻譯與語境（以單字對應）
const quotes = {
  "Adversity": {
    "quote": "Sweet are the uses of adversity,\nWhich, like the toad, ugly and venomous,\nWears yet a precious jewel in his head.\nAnd this our life, exempt from public haunt,\nFinds tongues in trees, books in the running brooks,\nSermons in stones, and good in everything.",
    "source": "As You Like It, 2.1",
    "speaker": "Duke Senior",
    "translation": "逆境也有甜美的用處，像醜陋有毒的蟾蜍，頭上卻藏著寶石。遠離塵囂的生活，讓我們從樹木聽見言語，從溪水讀到書本，從石頭得到啟示，在萬物中發現美好。",
    "context": "流亡中的公爵以樂觀態度看待困境。"
  },
  "Brevity": {
    "quote": "Therefore, ⟨since⟩ brevity is the soul of wit,\nAnd tediousness the limbs and outward flourishes,\nI will be brief. Your noble son is mad.",
    "source": "Hamlet, 2.2",
    "speaker": "Polonius",
    "translation": "既然簡潔是智慧的靈魂，而冗長只是外在的裝飾，我就長話短說：您尊貴的兒子瘋了。",
    "context": "自稱簡潔的 Polonius 其實十分囉唆。⟨since⟩ 為編輯補字。"
  },
  "Compunctious": {
    "quote": "Stop up th’ access and passage to remorse,\nThat no compunctious visitings of nature\nShake my fell purpose, nor keep peace between\nTh’ effect and it.",
    "source": "Macbeth, 1.5",
    "speaker": "Lady Macbeth",
    "translation": "堵住通往悔恨的入口，別讓天性中的良心不安動搖我殘酷的意圖，阻礙它化為行動。",
    "context": "她盤算弒君，祈求消除內心的猶豫。"
  },
  "Dissemble": {
    "quote": "Well, I’ll put it on and I will dissemble myself in ’t,\nAnd I would I were the first that ever dissembled\nIn such a gown.",
    "source": "Twelfth Night, 4.2",
    "speaker": "Feste",
    "translation": "好吧，我穿上它假扮一番。但願我是第一個穿著這種袍子裝模作樣的人。",
    "context": "Feste 穿上牧師袍，假扮 Sir Topas。"
  },
  "Equivocation": {
    "quote": "I pull in resolution and begin\nTo doubt th’ equivocation of the fiend,\nThat lies like truth.",
    "source": "Macbeth, 5.5",
    "speaker": "Macbeth",
    "translation": "我的決心動搖了，開始懷疑那惡魔的雙關話：謊言聽來竟像真理。",
    "context": "Macbeth 察覺女巫預言暗藏陷阱。"
  },
  "Forbearance": {
    "quote": "That’s my fear. I pray you have a continent\nforbearance till the speed of his rage goes slower;\nAnd, as I say, retire with me to my lodging, from\nwhence I will fitly bring you to hear my lord speak.",
    "source": "King Lear, 1.2",
    "speaker": "Edmund",
    "translation": "這正是我擔心的。請你暫且忍耐，等他的怒氣緩和；先隨我回住處，我會找適當時機帶你去聽父親說話。",
    "context": "Edmund 假意關心 Edgar，暗中設計陷害他。"
  },
  "Grievance": {
    "quote": "We talk here in the public haunt of men.\nEither withdraw unto some private place,\nOr reason coldly of your grievances,\nOr else depart. Here all eyes gaze on us.",
    "source": "Romeo and Juliet, 3.1",
    "speaker": "Benvolio",
    "translation": "我們在公共場所說話。不如退到僻靜處，冷靜談你們的恩怨，否則就各自離開；大家都在看著。",
    "context": "Benvolio 試圖阻止街頭衝突。"
  },
  "Hypocrisy": {
    "quote": "Naked in bed, Iago, and not mean harm?\nIt is hypocrisy against the devil!\nThey that mean virtuously, and yet do so,\nThe devil their virtue tempts, and they tempt heaven.",
    "source": "Othello, 4.1",
    "speaker": "Othello",
    "translation": "赤身同床卻說沒有惡意？這是連對魔鬼都虛偽！心存善念卻這麼做的人，是讓魔鬼試探其美德，也是在試探上天。",
    "context": "Othello 受 Iago 挑撥，疑心愈來愈重。"
  },
  "Imagination": {
    "quote": "The lunatic, the lover, and the poet\nAre of imagination all compact.",
    "source": "A Midsummer Night’s Dream, 5.1",
    "speaker": "Theseus",
    "translation": "瘋子、戀人與詩人，全是由想像力構成的。",
    "context": "Theseus 談想像如何讓人看見現實之外的事物。"
  },
  "Jealousy": {
    "quote": "O, beware, my lord, of jealousy!\nIt is the green-eyed monster which doth mock\nThe meat it feeds on.",
    "source": "Othello, 3.3",
    "speaker": "Iago",
    "translation": "主人啊，當心嫉妒！它是綠眼怪物，玩弄著自己吞食的獵物。",
    "context": "Iago 表面勸告，實則引導 Othello 猜忌。"
  },
  "Knavery": {
    "quote": "’Tis here, but yet confused.\nKnavery’s plain face is never seen till used.",
    "source": "Othello, 2.1",
    "speaker": "Iago",
    "translation": "計謀已在心中，卻仍模糊；奸詐的真面目，要到施展時才看得見。",
    "context": "Iago 正盤算如何利用他人。"
  },
  "Lamentable": {
    "quote": "And, ere thou bid good night, to quite their griefs,\nTell thou the lamentable tale of me,\nAnd send the hearers weeping to their beds.",
    "source": "Richard II, 5.1",
    "speaker": "King Richard",
    "translation": "道晚安之前，為回報他們的傷心故事，你就說出我的悲慘遭遇，讓聽者流著淚去就寢。",
    "context": "失去王位的 Richard 與王后訣別。"
  },
  "Melancholy": {
    "quote": "Turn melancholy forth to funerals;\nThe pale companion is not for our pomp.",
    "source": "A Midsummer Night’s Dream, 1.1",
    "speaker": "Theseus",
    "translation": "把憂鬱趕去葬禮吧；那蒼白的傢伙不適合我們的盛典。",
    "context": "Theseus 籌備婚禮慶祝。"
  },
  "Necessity": {
    "quote": "I am sworn brother, sweet,\nTo grim necessity, and he and I\nWill keep a league till death.",
    "source": "Richard II, 5.1",
    "speaker": "King Richard",
    "translation": "親愛的，我已與嚴酷的必然結為兄弟，這盟約將持續到死。",
    "context": "Richard 明白自己只能接受命運。"
  },
  "Oblivion": {
    "quote": "Now whether it be\nBestial oblivion or some craven scruple\nOf thinking too precisely on th’ event\n(A thought which, quartered, hath but one part wisdom\nAnd ever three parts coward), I do not know.",
    "source": "Hamlet, 4.4",
    "speaker": "Hamlet",
    "translation": "不知是出於禽獸般的健忘，還是對後果想得太細的怯懦顧慮（這種念頭分成四份，只有一份智慧，三份懦弱）。",
    "context": "Hamlet 反省自己為何遲遲不行動。"
  },
  "Perjury": {
    "quote": "Who spake aloud, “What scourge for perjury\nCan this dark monarchy afford false Clarence?”",
    "source": "Richard III, 1.4",
    "speaker": "Clarence（轉述夢中的 Warwick）",
    "translation": "他高聲說：「這黑暗王國有什麼刑罰，能懲治背誓的 Clarence？」",
    "context": "Clarence 的惡夢反映他的愧疚與恐懼。"
  },
  "Quintessence": {
    "quote": "And yet, to me, what is this quintessence of dust? Man\ndelights not me, ⟨no,⟩ nor women neither, though by\nyour smiling you seem to say so.",
    "source": "Hamlet, 2.2",
    "speaker": "Hamlet",
    "translation": "然而在我看來，這塵土的精華算什麼？人引不起我的興趣，女人也不能，儘管你們的笑似乎不以為然。",
    "context": "Hamlet 讚嘆人類之後，話鋒轉為幻滅。⟨no,⟩ 為編輯標記。"
  },
  "Remorse": {
    "quote": "Hence both are gone with conscience and remorse;\nThey could not speak; and so I left them both\nTo bear this tidings to the bloody king.",
    "source": "Richard III, 4.3",
    "speaker": "Tyrrel",
    "translation": "兩人滿懷良心的譴責與悔恨離開，說不出話；我便與他們分手，向嗜血的國王回報。",
    "context": "Tyrrel 回報受命行兇者事後的反應。"
  },
  "Scruple": {
    "quote": "My conscience first received a tenderness,\nScruple, and prick on certain speeches uttered\nBy th’ Bishop of Bayonne, then French ambassador,\nWho had been hither sent on the debating\nA marriage ’twixt the Duke of Orleans and\nOur daughter Mary.",
    "source": "Henry VIII, 2.4",
    "speaker": "King Henry",
    "translation": "我的良心最初感到不安、疑慮與刺痛，起因是當時的法國大使 Bayonne 主教的一番話；他奉派來商議奧爾良公爵與我女兒 Mary 的婚事。",
    "context": "國王回顧自己良心疑慮的起點（節錄）。"
  },
  "Treachery": {
    "quote": "I am justly killed with mine own treachery.",
    "source": "Hamlet, 5.2",
    "speaker": "Laertes",
    "translation": "我死於自己的詭計，罪有應得。",
    "context": "Laertes 臨終承認自己的陰謀。"
  },
  "Unnatural": {
    "quote": "Sure her offense\nMust be of such unnatural degree\nThat monsters it, or your forevouched affection\nFall into taint; which to believe of her\nMust be a faith that reason without miracle\nShould never plant in me.",
    "source": "King Lear, 1.1",
    "speaker": "King of France",
    "translation": "她的過錯必定大逆常理到駭人的地步，否則就是您先前宣稱的疼愛變了質；要我相信她如此，單憑理性而無奇蹟是辦不到的。",
    "context": "法國國王質疑 Lear 為何突然厭棄 Cordelia。"
  },
  "Villainy": {
    "quote": "None but libertines delight in him, and the commendation\nIs not in his wit but in his villainy, for he\nBoth pleases men and angers them, and then they\nLaugh at him and beat him.",
    "source": "Much Ado About Nothing, 2.1",
    "speaker": "Beatrice",
    "translation": "只有浪蕩子喜歡他；他受賞識不是因為機智，而是因為惡劣，他逗人又惹人，於是人們笑他、揍他。",
    "context": "Beatrice 藉舞會面具當面嘲諷 Benedick。"
  },
  "Wanton": {
    "quote": "Nay, that’s certain. They that dally nicely with\nwords may quickly make them wanton.",
    "source": "Twelfth Night, 3.1",
    "speaker": "Viola",
    "translation": "那是當然。巧弄文字的人，很快就能讓文字變得輕浮。",
    "context": "Viola 與 Feste 鬥嘴玩文字遊戲。"
  },
  "Xanthippe": {
    "quote": "As old as Sibyl, and as curst and shrewd\nAs Socrates’ Xanthippe, or a worse,\nShe moves me not, or not removes at least\nAffection’s edge in me.",
    "source": "The Taming of the Shrew, 1.2",
    "speaker": "Petruchio",
    "translation": "即使她像 Sibyl 一樣老，像蘇格拉底的妻子 Xanthippe 一樣兇悍甚至更甚，也動搖不了我，至少磨不鈍我的意願。",
    "context": "Petruchio 表明只求娶富家女；典故帶有時代性別偏見。"
  },
  "Yoke": {
    "quote": "Where many of the best respect in Rome,\nExcept immortal Caesar, speaking of Brutus\nAnd groaning underneath this age’s yoke,\nHave wished that noble Brutus had his eyes.",
    "source": "Julius Caesar, 1.2",
    "speaker": "Cassius",
    "translation": "羅馬許多德高望重的人（不朽的凱撒除外）談起 Brutus，在時代的重軛下呻吟，盼望高貴的 Brutus 能看清。",
    "context": "Cassius 遊說 Brutus 挺身而出。"
  },
  "Zounds": {
    "quote": "Consort? What, dost thou make us minstrels?\nAn thou make minstrels of us, look to hear\nnothing but discords. Here’s my fiddlestick; here’s\nthat shall make you dance. Zounds, consort!",
    "source": "Romeo and Juliet, 3.1",
    "speaker": "Mercutio",
    "translation": "「結伴」？你當我們是賣藝樂師？若是如此，就準備聽刺耳的聲音吧。這是我的琴弓（指劍），能叫你跳舞。該死，什麼結伴！",
    "context": "Mercutio 故意曲解 Tybalt 的 consort 一詞挑釁。"
  }
};
