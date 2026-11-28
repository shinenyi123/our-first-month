/*
  ============================================================
  PERSONALIZE THE WEBSITE HERE
  ============================================================

  Edit this file to personalize the anniversary date, personal notes,
  hidden flower messages, dedication, photos, and music memories.

  PHOTO TIP
  1. Put each image inside: assets/images/her-photos/
  2. Set its `src` below, for example:
     src: "assets/images/her-photos/photo-01.jpg"
  3. Add a short, meaningful `alt` description and an optional caption.
  Leave `src: ""` to keep the styled placeholder frame.

*/

window.ANNIVERSARY_CONTENT = {
  site: {
    pageTitle: "ကိုယ်တို့နှစ်ယောက်ရဲ့ အမှတ်တရစာအုပ်",
    openingTitle: "ဆရာမကြီးရေ...",
    openingSubtitle:
      "ကိုယ်တို့နှစ်ယောက်ရဲ့ အမှတ်တရလေးတွေကို တစ်နေရာတည်းမှာ သိမ်းထားချင်လို့ပါ။",
    // Change the visible date and its machine-readable value together.
    anniversaryDate: "01 DECEMBER 2026",
    anniversaryDateTime: "2026-12-01",
    anniversarySubtitle: "ကိုယ်တို့ရဲ့ ပထမဆုံးတစ်လပြည့်နေ့ ♡",
    openStoryLabel: "အမှတ်တရများကို ဖတ်ရန်",
  },

  // Write your own short hidden messages; do not change the matching IDs.
  // Opening flowers use position "left" or "right"; timeline flowers use a zero-based timelineIndex.
  flowerMessages: [
    {
      id: "opening-left",
      location: "opening",
      position: "left",
      message: "တစ်ယောက်ယောက်ကို ချစ်တယ်ဆိုတာ စက္ကူပန်းတွေကို ထိုင်ငေးရသလိုပါဘဲ",
    },
    {
      id: "opening-right",
      location: "opening",
      position: "right",
      message: "ပါးပြင်ပေါ်က ဝက်ခြံလေးတွေက အစ\nမြေပြင်ပေါ်က အရိပ်လေးတွေအဆုံး\nမြတ်နိုးပါတယ်",
    },
    {
      id: "timeline-dream",
      location: "timeline",
      timelineIndex: 2,
      message: "မမြဲခြင်းတရားကိုဟောထားပါလျက်\nမင်းလက်လေးကိုမှ ဆုတ်ကိုင်ထားချင်မိတယ်\nဘုရားနဲ့ကျွန်တော် နားလည်မှုလွဲသွားတယ်",
    },
    {
      id: "timeline-wait",
      location: "timeline",
      timelineIndex: 5,
      message: "သူစိမ်းဖြစ်ဖို့အတွက်နဲ့တော့\nမရင်းနှီးချင်",
    },
  ],

  // Write your own short dedication below the cassette player.
  dedication: "ဥပဒေသတစ်ခုရှိတယ်\nလူတစ်ယောက်ကို\n-ရနံ့နဲ့တွဲမမှတ်ရဘူး\n-နေရာနဲ့တွဲမမှတ်ရဘူး\n-သီချင်းနဲ့တွဲမမှတ်ရဘူးတဲ့\nအကိုတော့ ထိုဥပဒေသကိုချိုးဖောက်မိသွားပီထင်ပါရဲ့",

  audio: {
    // Add your own legally obtained audio file at this local path.
    src: "assets/audio/comehere.mp3",
    title: "Come Here",
    enabled: true,
  },

  // This frontend-only password is visible in the site files; replace the placeholder.
  musicPassword: "kokogyi",

  musicMemories: [
    {
      id: "song-01",
      title: "Hidden Love",
      artist: "ညမ အကြိုက်ဆုံး song လို့ပြောဘူးတာလေး",
      audio: "assets/audio/hidden-love.mp3",
      memory: "ဒီသီချင်းလေးက ညမ အကြိုက်ဆုံးလို့ပြောတဲ့ သီချင်းလေးလေ\nအကိုလည်းနားထောင်ကြည့်ရင်းကြိုက်သွားတယ်ဗျ",
    },
    {
      id: "song-02",
      title: "မျောက်ဖြစ်ချင်တယ်",
      artist: "ကလေးမလေးနဲ့ တွဲမှတ်မိခဲ့တဲ့ Song",
      audio: "assets/audio/myut.mp3",
      memory: "ညမ Gym ကို ပထမ ဆုံးလာတဲ့နေ့ကပေါ့\nညမ Gym ထဲဝင်ဝင်လာခြင်း \nအဲ့သီချင်းလေးဖွင့်ထားတာလေ",
    },
  ],

  // Keep these real moments in chronological order.
  timeline: [
    {
      date: "30 July 2026",
      datetime: "2026-07-30",
      title: "ပထမဆုံး စကားပြောဖြစ်ခဲ့တဲ့နေ့",
      description: "အမှတ်တရ အဖြစ်ဆုံးဘဲ အဲ့နေ့လေးက",
    },
    {
      date: "7 August 2026",
      datetime: "2026-08-07",
      title: "နာမည်ကို သိခဲ့တဲ့နေ့",
      description: "နာမည်လေးက လှလိုက်တာလို့ပြောရင် မျက်ဝန်းလေးအပေါ်မတရားရာများကြနေမလား",
    },
    {
      date: "8 August 2026",
      datetime: "2026-08-08",
      title: "Dream to You",
      description:
        'ညကဘယ်ချိန်အိပ်တာလဲမေးရာကနေ ကိုရီးယားဇာတ်လမ်းတွဲ "Dream to You" အကြောင်း စပြောဖြစ်ခဲ့တယ်။\n\nဒီဇာတ်လမ်းတွဲအကြောင်း စကားပြောခဲ့ကြတာက မှတ်မိစရာအကြောင်းအရာတစ်ခု ဖြစ်လာခဲ့ပြီး ကိုယ်တို့နှစ်ယောက် ပိုရင်းနှီးလာဖို့လည်း အရေးပါတဲ့ အကြောင်းအရာတစ်ခု ဖြစ်ခဲ့တယ်။',
      photo: {
        src: "assets/images/timeline/dream-to-you.jpg",
        alt: "Dream to You ဇာတ်လမ်းပုံ",
        caption: "Dream to You",
      },
    },
    {
      date: "12 August 2026",
      datetime: "2026-08-12",
      title: "နည်းနည်းပိုရင်းနှီးလာတဲ့နေ့",
      description:
        '"Dream to You" အကြောင်း စကားပြောရင်း သူ့ Telegram အကောင့်ကို ရခဲ့တယ်။',
    },
    {
      date: "14 August 2026",
      datetime: "2026-08-14",
      title: "ရင်တွင်းစကား",
      description: "အဲဒီနေ့က ကိုယ့်မွေးနေ့လေ\nညမကို အကိုမေတ္တာရှိကြောင်း ဖွင့်ပြောခဲ့တဲ့နေ့ပေါ့ဗျာ\n",
    },
    {
      date: "28 August 2026",
      datetime: "2026-08-28",
      title: "စာမေးပွဲပြီးတဲ့အထိ စောင့်ပေးပါ",
      description:
        'ညမက "Hesitate If Your Love Someone" လို့ခေါ်တဲ့ TikTok ဗီဒီယိုတစ်ခုကို ပြခဲ့တယ်။\n\nသီတင်းကျွတ်စာမေးပွဲတွေ ပြီးတဲ့အထိ စောင့်ပေးဖို့ ပြောခဲ့ပြီး၊ အဲဒီနောက်မှ အဖြေပေးမယ်လို့ ပြောခဲ့တယ်။',
      photo: {
        src: "assets/images/timeline/hesitate-video.png",
        alt: "Hesitate If Your Love Someone TikTok ဗီဒီယို screenshot",
        caption: "Hesitate If Your Love Someone",
      },
    },
    {
      date: "1 November 2026",
      datetime: "2026-11-01T14:01:00",
      time: "2:01 PM",
      title: "အဖြေရခဲ့တဲ့နေ့",
      description: "အဲဒီနေ့မှာပဲ ဆရာမကြီးစီက အဖြေကို ရခဲ့တယ်။\n\nသူပို့ခဲ့တဲ့ စာအတိုင်းကတော့—",
      quote: "ချစ်တယ် အရူးကြီး",
      photo: {
        src: "assets/images/timeline/her-answer-1.png",
        alt: "သူပို့ပေးခဲ့တဲ့ အဖြေအမှန် screenshot",
        caption: "သူပို့ပေးခဲ့တဲ့ အဖြေ",
        answer: true,
      },
      featured: true,
    },
  ],

  gallery: {
    intro: "ကိုယ်သဘောအကျဆုံးပုံလေးတွေထည့်ထားတာပါ",
    // Add, remove, or replace photo objects freely. `rotation` is optional.
    photos: [
      {
        src: "assets/images/her-photos/her-photo-1.jpg",
        alt: "ဓာတ်ပုံ ထည့်ရန်နေရာ ၁",
        caption: "ကိုယ်သဘောအကျဆုံးပုံလေးဘဲဗျ ဝတ်ခြံလေးတွေနဲ့ ချစ်ဖို့ကောင်း",
        rotation: "-2deg",
      },
      {
        src: "assets/images/her-photos/her-photo-2.jpg",
        alt: "ဓာတ်ပုံ ထည့်ရန်နေရာ ၂",
        caption: "ကိုကို တက္ကသိုလ်ဝတ်စုံလေးနဲ့ ရိုက်ရင် အဲ့လိုလေးရိုက် ဆိုပီးပို့တဲ့ပုံလေးပေါ့",
        rotation: "2deg",
      },
      {
        src: "assets/images/her-photos/her-photo-3.jpg",
        alt: "ဓာတ်ပုံ ထည့်ရန်နေရာ ၃",
        caption: "သူပါပေါ့",
        rotation: "-1.2deg",
      },
      {
        src: "assets/images/her-photos/her-photo-4.jpg",
        alt: "ဓာတ်ပုံ ထည့်ရန်နေရာ ၄",
        caption: "မြန်မာဝတ်ဆုံလေးနဲ့ သိပ်လှ",
        rotation: "2.6deg",
      },
    ],
  },

  littleDetails: {
    heading: "မမေ့နိုင်တဲ့ အသေးစိတ်လေးတွေ",
    intro: "ကိုယ်မှတ်မိနေတဲ့ အသေးစိတ်လေးတွေကို ဒီမှာ သိမ်းထားတယ်...",
    // Keep exactly three editable notes. Change text, label, size, paperColor, and rotation here.
    notes: [
      {
        id: "detail-01",
        label: "အမှတ်တရ ၃",
        size: "large",
        paperColor: "#fffaf0",
        rotation: "-1.6deg",
        text: "နာမည်သိရတဲ့နေ့ ၂၀၂၆ ခုနှစ်၊ ဩဂုတ်လ ၇ ရက် ပေါ့ \n အဲ့နေ့က အကိုညမနာမည်ကိုမေးမယ်ဆိုပီးတွေးထားတာ \n မေးလည်းမေးဖို့ပါဘဲ စကားပြောရင်းမေးမယ်ပေါ့ \n ဒါမဲ့ ထူးထူးဆန်းဆန်းပါဘဲ \n ညမက အကို့ကိုမေးစရာရှိတယ်ဆိုပီး \n နာမည်ဘယ်လိုခေါ်လည်းမေးရာကနေ ညမနာမည်ပါ သိရခဲ့ \n `(*>﹏<*)′",
      },
      {
        id: "detail-02",
        label: "အမှတ်တရ ၂",
        size: "medium",
        paperColor: "#f8f1e4",
        rotation: "1.3deg",
        text: "ညမ acc တောင်းမယ်ပေါ့ တွေးထားတာ \n ဒါမဲ့ အဲ့နေ့ ၂၀၂၆ ခုနှစ်၊ ဩဂုတ်လ ၁၂ ရက် မှာဘဲ \n ညမကဘဲ tg သုံးလားဆိုပီး တောင်းသွားတယ် \n ヾ(≧▽≦*)o ",
      },
      {
        id: "detail-03",
        label: "အမှတ်တရ ၁",
        size: "small",
        paperColor: "#f5ead7",
        rotation: "-2.1deg",
        text: "ပထမဆုံးဆုံတွေ့ခြင်း\nအဲ့နေကသာ အကို Gym ကို မနက်ပိုင်းလာခဲ့မယ်ဆိုရင်တွေ့ဖြစ်မယ်မထင်",
      },
    ],
  },
};
