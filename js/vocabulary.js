
/* =================================
   THE SHAKESPEARE LIBRARY
   A-Z Vocabulary Database
================================= */

const vocabulary = [
  {
    letter: "A",
    word: "Adversity",
    ipa: "/ədˈvɝː.sə.t̬i/",
    meaning: "逆境、困境、不幸的處境"
  },
  {
    letter: "B",
    word: "Brevity",
    ipa: "/ˈbrev.ə.t̬i/",
    meaning: "簡潔、短暫"
  },
  {
    letter: "C",
    word: "Compunctious",
    ipa: "/kəmˈpʌŋk.ʃəs/",
    meaning: "懷有悔意的、感到良心不安的"
  },
  {
    letter: "D",
    word: "Dissemble",
    ipa: "/dɪˈsem.bəl/",
    meaning: "掩飾、假裝、隱瞞真實意圖"
  },
  {
    letter: "E",
    word: "Equivocation",
    ipa: "/ɪˌkwɪv.əˈkeɪ.ʃən/",
    meaning: "含糊其辭、模稜兩可"
  },
  {
    letter: "F",
    word: "Forbearance",
    ipa: "/fɔːrˈber.əns/",
    meaning: "克制、忍耐、寬容"
  },
  {
    letter: "G",
    word: "Grievance",
    ipa: "/ˈɡriː.vəns/",
    meaning: "委屈、不滿、怨恨"
  },
  {
    letter: "H",
    word: "Hypocrisy",
    ipa: "/hɪˈpɑː.krə.si/",
    meaning: "偽善、虛偽"
  },
  {
    letter: "I",
    word: "Imagination",
    ipa: "/ɪˌmædʒ.əˈneɪ.ʃən/",
    meaning: "想像力、想像"
  },
  {
    letter: "J",
    word: "Jealousy",
    ipa: "/ˈdʒel.ə.si/",
    meaning: "嫉妒、猜忌"
  },
  {
    letter: "K",
    word: "Knavery",
    ipa: "/ˈneɪ.vɚ.i/",
    meaning: "狡詐、欺騙、不誠實的行為"
  },
  {
    letter: "L",
    word: "Lamentable",
    ipa: "/ləˈmen.t̬ə.bəl/",
    meaning: "令人惋惜的、悲慘的"
  },
  {
    letter: "M",
    word: "Melancholy",
    ipa: "/ˈmel.əŋ.kɑː.li/",
    meaning: "憂鬱、哀愁"
  },
  {
    letter: "N",
    word: "Necessity",
    ipa: "/nəˈses.ə.t̬i/",
    meaning: "必要性、必需品"
  },
  {
    letter: "O",
    word: "Oblivion",
    ipa: "/əˈblɪv.i.ən/",
    meaning: "遺忘、湮沒"
  },
  {
    letter: "P",
    word: "Perjury",
    ipa: "/ˈpɝː.dʒɚ.i/",
    meaning: "偽證、宣誓後作偽證"
  },
  {
    letter: "Q",
    word: "Quintessence",
    ipa: "/kwɪnˈtes.əns/",
    meaning: "精髓、典型、本質"
  },
  {
    letter: "R",
    word: "Remorse",
    ipa: "/rɪˈmɔːrs/",
    meaning: "懊悔、悔恨"
  },
  {
    letter: "S",
    word: "Scruple",
    ipa: "/ˈskruː.pəl/",
    meaning: "顧忌、良心上的不安"
  },
  {
    letter: "T",
    word: "Treachery",
    ipa: "/ˈtretʃ.ɚ.i/",
    meaning: "背叛、背信、叛變"
  },
  {
    letter: "U",
    word: "Unnatural",
    ipa: "/ʌnˈnætʃ.ɚ.əl/",
    meaning: "不自然的、違反常理的"
  },
  {
    letter: "V",
    word: "Villainy",
    ipa: "/ˈvɪl.ə.ni/",
    meaning: "邪惡行為、惡行"
  },
  {
    letter: "W",
    word: "Wanton",
    ipa: "/ˈwɑːn.tən/",
    meaning: "放縱的、恣意的、無節制的"
  },
  {
    letter: "X",
    word: "Xanthippe",
    ipa: "/zænˈtɪp.i/",
    meaning: "悍婦；源自蘇格拉底妻子的名字"
  },
  {
    letter: "Y",
    word: "Yoke",
    ipa: "/joʊk/",
    meaning: "枷鎖、束縛；連結在一起"
  },
  {
    letter: "Z",
    word: "Zounds",
    ipa: "/zaʊndz/",
    meaning: "古老的感嘆詞，表達驚訝或憤怒"
  }
];

// 將每個單字的圖片與音檔路徑自動建立
vocabulary.forEach((item) => {
  const filename = item.word.toLowerCase();

  item.image = `images/${filename}.jpg`;
  item.wordAudio = `audio/words/${filename}-us.mp3`;
  item.sentenceAudio = `audio/sentences/${filename}-us.mp3`;
});
