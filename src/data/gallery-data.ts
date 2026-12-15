export interface GalleryFaq {
  question: string;
  answer: string;
}

export interface GalleryStyle {
  slug: string;
  name: string;
  category: "Photo memories" | "Romantic" | "Warmth" | "Occasion" | "Repair";
  eyebrow: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  bloomIds: string[];
  greeneryId: string;
  wrapId: string;
  envelopeId: string;
  musicId: string;
  sampleRecipient: string;
  sampleSender: string;
  sampleMessage: string;
  editorialBody: {
    heading: string;
    paragraphs: string[];
  }[];
  flowerRationale: {
    flowerId: string;
    reason: string;
  }[];
  faqs: GalleryFaq[];
}

export const GALLERY_STYLES: GalleryStyle[] = [
  {
    slug: "soft-romance",
    name: "Soft Romance",
    category: "Romantic",
    eyebrow: "VIRTUAL LOVE LETTER",
    primaryKeyword: "romantic digital bouquet",
    secondaryKeywords: [
      "virtual love letter with flowers",
      "send romantic flowers online",
      "rose peony ranunculus digital bouquet",
    ],
    metaTitle: "Romantic Digital Bouquet & Virtual Love Letter | MyDigibouquet",
    metaDescription:
      "Send a romantic digital bouquet paired with roses, lilies, and ranunculus plus a handwritten virtual love letter on MyDigibouquet. Create and share your link free.",
    h1: "A Digibouquet for a Virtual Love Letter",
    summary:
      "Soft Romance pairs classic roses, serene lilies, and layered ranunculus with blush wrapping and a warm handwritten love note—ideal for anniversaries, quiet evenings, and heartfelt affection.",
    image: "/gallery/soft-romance.webp",
    imageAlt: "Soft Romance digital flower bouquet with roses, lilies, and blush wrap",
    tags: ["Virtual Love Letters", "Anniversaries", "Long-Distance Romance"],
    bloomIds: ["rose", "rose", "ranunculus", "ranunculus", "lily", "peony", "orchid"],
    greeneryId: "eucalyptus",
    wrapId: "blush",
    envelopeId: "cute-love",
    musicId: "violin",
    sampleRecipient: "My Love,",
    sampleSender: "Always Yours",
    sampleMessage:
      "Even across busy days and miles apart, you are still my favorite quiet thought. I picked these blooms for every calm morning we share.",
    editorialBody: [
      {
        heading: "Why a romantic digital bouquet feels personal",
        paragraphs: [
          "A traditional text fades up a chat thread within minutes, while a custom romantic digital bouquet creates a deliberate moment of pause. Opening an envelope, reading handwritten lines on textured stationery, and seeing carefully selected blooms turns a simple evening message into a keepsake.",
          "With Soft Romance, the focus stays gentle and unhurried—warm blush paper, eucalyptus stems, and blooms chosen specifically for romantic clarity.",
        ],
      },
      {
        heading: "How to personalize your virtual love letter",
        paragraphs: [
          "Pair three roses for devotion with two ranunculus stems and a single white lily for balance. Add a favorite shared song or YouTube link on the final card page, or upload photo memories to complete the gift.",
        ],
      },
    ],
    flowerRationale: [
      { flowerId: "rose", reason: "Brings warmth and unmistakable romantic focus." },
      {
        flowerId: "ranunculus",
        reason: "Adds softness and layered emotional depth without heaviness.",
      },
      {
        flowerId: "lily",
        reason: "Introduces calm, refined breathing room and quiet structure.",
      },
    ],
    faqs: [
      {
        question: "How do I send a romantic digital bouquet online for free?",
        answer:
          "Open the Soft Romance template in our Color Bouquet studio, adjust your blooms or greenery, write your love letter on the stationery card, and click Create Link to share instantly via WhatsApp, iMessage, or QR code.",
      },
      {
        question: "Can I add music or a love song to my virtual love letter?",
        answer:
          "Yes. In Step 4 of the bouquet studio, you can choose from six built-in instrumental tracks or paste a YouTube song link to appear on the final page of your letter.",
      },
    ],
  },
  {
    slug: "warm-gratitude",
    name: "Warm Gratitude",
    category: "Warmth",
    eyebrow: "THANK-YOU LETTER BOUQUET",
    primaryKeyword: "thank you digital bouquet",
    secondaryKeywords: [
      "virtual gratitude flowers",
      "appreciation flower note online",
      "digital thank you card with flowers",
    ],
    metaTitle: "Thank You & Mother's Day Digital Bouquet | MyDigibouquet",
    metaDescription:
      "Craft a thoughtful thank you digital bouquet with carnations, anemones, and lilies on MyDigibouquet. Send virtual gratitude flowers with a handwritten card free.",
    h1: "A Digibouquet for a Thank-You Letter",
    summary:
      "Warm Gratitude blends steady carnations, articulate anemones, and calm lilies in kraft wrapping—crafted for thanking mentors, friends, teachers, or family members with genuine warmth.",
    image: "/gallery/warm-gratitude.webp",
    imageAlt: "Warm Gratitude thank-you digital bouquet with carnations and kraft paper wrap",
    tags: ["Thank-You Notes", "Teacher Appreciation", "Mentors & Friends"],
    bloomIds: ["carnation", "carnation", "anemone", "lily", "dahlia", "daisy"],
    greeneryId: "olive",
    wrapId: "kraft",
    envelopeId: "signature-note",
    musicId: "guitar",
    sampleRecipient: "Dear Friend,",
    sampleSender: "With Gratitude",
    sampleMessage:
      "Thank you for showing up with patience and kindness when it mattered most. Your generosity made a real difference this week.",
    editorialBody: [
      {
        heading: "Saying thank you beyond a quick emoji",
        paragraphs: [
          "When someone steps up for you—helping with a move, mentoring a project, or cheering you on—a generic text can feel too small. A thank you digital bouquet gives your words a dedicated frame.",
          "Carnations carry centuries of meaning around enduring appreciation and Mother's Day warmth, while olive foliage adds an understated, grounded finish.",
        ],
      },
      {
        heading: "Ideas for teachers, mentors, friends, and Mother's Day",
        paragraphs: [
          "Pair Warm Gratitude with acoustic guitar audio, a short voice note, or kraft paper wrapping when thanking parents, coaches, or colleagues across any distance.",
        ],
      },
    ],
    flowerRationale: [
      {
        flowerId: "carnation",
        reason: "Provides loyalty, emotional steadiness, and lasting care.",
      },
      {
        flowerId: "anemone",
        reason: "Adds honesty, emotional clarity, and articulateness.",
      },
      {
        flowerId: "lily",
        reason: "Introduces calm, refined breathing room and quiet structure.",
      },
    ],
    faqs: [
      {
        question: "Which flowers mean thank you in a digital bouquet?",
        answer:
          "Carnations, dahlias, lilies, and daisies are classic gratitude blooms symbolizing enduring care, dignity, serenity, and warm appreciation.",
      },
      {
        question: "Do I need an account to send a thank-you bouquet link?",
        answer:
          "No sign-up is required. You can arrange your thank-you blooms, write your card, and generate a shareable link or QR code immediately.",
      },
    ],
  },
  {
    slug: "quiet-apology",
    name: "Quiet Apology",
    category: "Repair",
    eyebrow: "LETTER OF APOLOGY",
    primaryKeyword: "apology digital bouquet",
    secondaryKeywords: [
      "sorry virtual flowers",
      "apology letter with digital flowers",
      "peace offering bouquet online",
    ],
    metaTitle: "Apology Digital Bouquet — Sincere Sorry Flowers | MyDigibouquet",
    metaDescription:
      "Send a sincere apology digital bouquet with tulips, anemones, and white lilies on MyDigibouquet. Share calm virtual sorry flowers with an optional privacy PIN free.",
    h1: "A Digibouquet for a Sincere Letter of Apology",
    summary:
      "Quiet Apology avoids loud theatrics in favor of sincere tulips, honest anemones, and calm white lilies wrapped in soft mist paper—letting your apology speak clearly and gently.",
    image: "/gallery/quiet-apology.webp",
    imageAlt: "Quiet Apology digital bouquet with tulips, white lilies, and mist paper wrap",
    tags: ["Sincere Apologies", "Making Amends", "Gentle Repair"],
    bloomIds: ["tulip", "tulip", "anemone", "anemone", "lily", "lily"],
    greeneryId: "sage",
    wrapId: "mist",
    envelopeId: "envelope",
    musicId: "melancholy",
    sampleRecipient: "Hey,",
    sampleSender: "Truly Sorry",
    sampleMessage:
      "I have been thinking about how I handled things, and I am truly sorry for hurting you. No pressure to reply right away—I just wanted to send care.",
    editorialBody: [
      {
        heading: "Why gentle virtual sorry flowers work better than over-the-top gestures",
        paragraphs: [
          "Good apologies leave space for the other person without demanding immediate forgiveness. Muted sage foliage, soft mist wrap, and understated tulips keep the tone respectful and grounded.",
          "Writing a calm, card-sized note gives you room to acknowledge what happened clearly without overwhelming the recipient.",
        ],
      },
    ],
    flowerRationale: [
      { flowerId: "tulip", reason: "Keeps the bouquet approachable, gentle, and human." },
      {
        flowerId: "anemone",
        reason: "Adds honesty, emotional clarity, and articulateness.",
      },
      {
        flowerId: "lily",
        reason: "Introduces calm, refined breathing room and quiet structure.",
      },
    ],
    faqs: [
      {
        question: "What flowers symbolize apology and peace?",
        answer:
          "White lilies, soft tulips, and anemones traditionally symbolize sincerity, renewal, and thoughtful reflection—making them ideal for an apology bouquet.",
      },
      {
        question: "Can I add a PIN to protect a private apology letter?",
        answer:
          "Yes! On Step 5 (Share), you can optionally lock your digital bouquet with a private PIN code before sending the link.",
      },
    ],
  },
  {
    slug: "bright-birthday",
    name: "Bright Birthday",
    category: "Occasion",
    eyebrow: "BIRTHDAY BOUQUET ONLINE",
    primaryKeyword: "digital birthday bouquet",
    secondaryKeywords: [
      "virtual birthday flowers free",
      "happy birthday flower link",
      "sunflower peony birthday bouquet",
    ],
    metaTitle: "Digital Birthday Bouquet — Virtual Birthday Flowers Free | MyDigibouquet",
    metaDescription:
      "Celebrate with a bright digital birthday bouquet of sunflowers, peonies, and zinnias on MyDigibouquet. Add a handwritten card, music, or 3D virtual cake free.",
    h1: "A Digibouquet for a Bright Birthday Letter",
    summary:
      "Bright Birthday brings celebratory sunflowers, lush peonies, and playful zinnias together in warm sage wrapping—an instant, everlasting birthday surprise across any time zone.",
    image: "/gallery/bright-birthday.webp",
    imageAlt: "Bright Birthday digital bouquet featuring sunflowers, peonies, and zinnias",
    tags: ["Birthday Wishes", "Celebration", "Last-Minute Gift"],
    bloomIds: ["sunflower", "sunflower", "peony", "peony", "zinnia", "zinnia", "daisy"],
    greeneryId: "babys-breath",
    wrapId: "sage",
    envelopeId: "birthday",
    musicId: "glow",
    sampleRecipient: "Happy Birthday!",
    sampleSender: "Cheering for You",
    sampleMessage:
      "Wishing you a year filled with sunny mornings, easy laughter, and every good thing you have been working toward. Celebrate big today!",
    editorialBody: [
      {
        heading: "Instant virtual birthday flowers across every time zone",
        paragraphs: [
          "Whether it is midnight on their birthday or you are miles away in another country, a digital birthday bouquet arrives the exact second you send the link—never wilted, never delayed by couriers.",
          "Pair Bright Birthday with our interactive Virtual Birthday Cake studio when you want to send both blooms and interactive candles.",
        ],
      },
    ],
    flowerRationale: [
      {
        flowerId: "sunflower",
        reason: "Creates instant brightness and outward celebratory energy.",
      },
      {
        flowerId: "peony",
        reason: "Rounds out the bouquet with generosity and lush fullness.",
      },
      {
        flowerId: "zinnia",
        reason: "Adds playfulness, youthfulness, and bright durability.",
      },
    ],
    faqs: [
      {
        question: "Can I send a digital birthday bouquet and a virtual cake together?",
        answer:
          "Yes! Create your Bright Birthday bouquet here, and visit our Virtual Cake studio to design a matching 3D-style birthday cake with interactive candles.",
      },
      {
        question: "Does a digital birthday bouquet ever expire?",
        answer:
          "No. Unlike cut flowers that fade in a week, your shared Digibouquet link stays available whenever they want to revisit your birthday note.",
      },
    ],
  },
  {
    slug: "gentle-miss-you",
    name: "Gentle Miss You",
    category: "Warmth",
    eyebrow: "MISS YOU LETTER BOUQUET",
    primaryKeyword: "miss you digital bouquet",
    secondaryKeywords: [
      "long distance relationship virtual flowers",
      "thinking of you flowers online",
      "long distance love note",
    ],
    metaTitle: "Miss You Digital Bouquet — Long-Distance Virtual Flowers | MyDigibouquet",
    metaDescription:
      "Bridge the distance with a Gentle Miss You digital bouquet of tulips, ranunculus, and anemones on MyDigibouquet. Free long-distance virtual flowers via link.",
    h1: "A Digibouquet for a Thinking-of-You Letter",
    summary:
      "Gentle Miss You combines approachable tulips, dreamy ranunculus, and honest anemones in lilac wrap—built for long-distance partners, faraway siblings, and close friends.",
    image: "/gallery/gentle-miss-you.webp",
    imageAlt: "Gentle Miss You digital bouquet with tulips, ranunculus, and lilac wrap",
    tags: ["Long Distance", "Thinking of You", "Faraway Friends"],
    bloomIds: ["tulip", "tulip", "ranunculus", "ranunculus", "anemone", "orchid"],
    greeneryId: "eucalyptus",
    wrapId: "lilac",
    envelopeId: "violet",
    musicId: "digital",
    sampleRecipient: "Thinking of You,",
    sampleSender: "Counting the Days",
    sampleMessage:
      "Saw something today that reminded me of your laugh. Sending a small handful of blooms across the miles until we can grab coffee in person.",
    editorialBody: [
      {
        heading: "Thoughtful long-distance connection without waiting for shipping",
        paragraphs: [
          "International flower delivery is expensive and often unreliable. A Miss You digital bouquet lets you send an instant, bespoke arrangement paired with your voice or favorite playlist track across borders and time zones.",
        ],
      },
      {
        heading: "What to write in a long-distance thinking-of-you note",
        paragraphs: [
          "Keep your letter grounded in one shared memory or upcoming visit—mentioning a small everyday detail alongside calm tulips and eucalyptus feels genuine without overwhelming the screen.",
        ],
      },
    ],
    flowerRationale: [
      { flowerId: "tulip", reason: "Keeps the bouquet approachable, gentle, and human." },
      {
        flowerId: "ranunculus",
        reason: "Adds softness and layered emotional depth without heaviness.",
      },
      {
        flowerId: "anemone",
        reason: "Adds honesty, emotional clarity, and articulateness.",
      },
    ],
    faqs: [
      {
        question: "Why choose a digital bouquet for a long-distance relationship?",
        answer:
          "Digital bouquets arrive instantaneously in any country with zero delivery fees, never wilt, and include personal stationery, music, voice notes, and photo memories.",
      },
      {
        question: "How do I send a Miss You bouquet via WhatsApp or iMessage?",
        answer:
          "Customize Gentle Miss You in the studio, write your card, and click Create Link on Step 5 to copy your instant URL and paste it directly into WhatsApp, iMessage, or SMS.",
      },
    ],
  },
  {
    slug: "tender-encouragement",
    name: "Tender Encouragement",
    category: "Warmth",
    eyebrow: "ENCOURAGEMENT LETTER BOUQUET",
    primaryKeyword: "encouragement digital bouquet",
    secondaryKeywords: [
      "get well soon virtual flowers",
      "supportive flower note online",
      "cheer up digital bouquet",
    ],
    metaTitle: "Encouragement & Get Well Digital Bouquet | MyDigibouquet",
    metaDescription:
      "Send quiet strength with a Tender Encouragement digital bouquet of daisies, carnations, and lilies on MyDigibouquet. Thoughtful virtual flowers for hard weeks.",
    h1: "A Digibouquet for an Encouragement Letter",
    summary:
      "Tender Encouragement is for sending steadiness—pairing optimistic daisies, loyal carnations, and serene lilies so someone going through a hard week feels quietly supported.",
    image: "/gallery/tender-encouragement.webp",
    imageAlt: "Tender Encouragement digital bouquet featuring daisies, carnations, and lilies",
    tags: ["Recovery", "Supportive Check-In", "Hard Week Care"],
    bloomIds: ["daisy", "daisy", "carnation", "carnation", "lily", "sunflower"],
    greeneryId: "sage",
    wrapId: "sage",
    envelopeId: "signature-note",
    musicId: "saxophone",
    sampleRecipient: "Sending Strength,",
    sampleSender: "In Your Corner",
    sampleMessage:
      "Take things one slow hour at a time this week. You do not have to carry everything at once—I am right here cheering you on.",
    editorialBody: [
      {
        heading: "Quiet encouragement without noisy pressure",
        paragraphs: [
          "When someone is recovering, burnt out, or navigating an uncertain chapter, forced cheerfulness can feel exhausting. Tender Encouragement balances bright daisies with grounded carnations and calm lilies.",
        ],
      },
      {
        heading: "Pair with a voice note for extra warmth",
        paragraphs: [
          "Sometimes hearing a familiar voice matters even more than reading words on a page. Record a 20-second encouraging voice clip on Step 4 alongside your handwritten note.",
        ],
      },
    ],
    flowerRationale: [
      { flowerId: "daisy", reason: "Adds lightness, optimism, and gentle hope." },
      {
        flowerId: "carnation",
        reason: "Provides loyalty, emotional steadiness, and lasting care.",
      },
      {
        flowerId: "lily",
        reason: "Introduces calm, refined breathing room and quiet structure.",
      },
    ],
    faqs: [
      {
        question: "What are the best virtual flowers for get well soon or encouragement?",
        answer:
          "Daisies represent gentle hope, carnations signify steady care, and lilies bring calm tranquility—making them an ideal trio for encouragement notes.",
      },
      {
        question: "Is sending an encouragement bouquet completely free?",
        answer:
          "Yes. Every bloom, greenery option, handwritten card, voice recording, and share link on MyDigibouquet is free with no account required.",
      },
    ],
  },
  {
    slug: "photobooth-online-girlfriend",
    name: "Photo Booth Love Story",
    category: "Photo memories",
    eyebrow: "PHOTO MEMORY BOUQUET",
    primaryKeyword: "photo booth digital bouquet for girlfriend",
    secondaryKeywords: [
      "virtual flower card with photos",
      "romantic photo memory bouquet",
      "online photobooth gift for girlfriend",
    ],
    metaTitle: "Photo Booth Digital Bouquet for Girlfriend & Partner | MyDigibouquet",
    metaDescription:
      "Pair up to 5 photo booth snapshots with a custom digital flower bouquet and handwritten love letter on MyDigibouquet. Create a romantic photo gift link free.",
    h1: "A Photo Booth Love Story Paired with Digital Flowers",
    summary:
      "Combine candid photo booth strips and favorite snapshots directly inside your digital bouquet envelope—turning everyday memories into an unforgettable romantic gift link.",
    image: "/frame/photobooth-girl-01.webp",
    imageAlt: "Photo booth love story frame paired with a digital flower bouquet",
    tags: ["Photo Memories", "For Girlfriend", "Date Night Keepsake"],
    bloomIds: ["rose", "peony", "ranunculus", "tulip", "orchid", "rose"],
    greeneryId: "babys-breath",
    wrapId: "blush",
    envelopeId: "gift",
    musicId: "glow",
    sampleRecipient: "For My Favorite Person,",
    sampleSender: "From Our Best Days",
    sampleMessage:
      "Every candid snapshot with you turns into my favorite memory. Here are flowers to go with the moments I keep replaying.",
    editorialBody: [
      {
        heading: "Why photo memories elevate a virtual bouquet",
        paragraphs: [
          "Pairing photo booth strips or camera-roll snapshots with fresh digital blooms transforms a floral card into a miniature scrapbook. Your recipient opens the bouquet, reads your card, and flips through up to five personal photos.",
        ],
      },
      {
        heading: "Add a shared song or YouTube memory",
        paragraphs: [
          "On Step 4 of the Bouquet Studio, attach a built-in acoustic track or paste a YouTube song link meaningful to your relationship—ideal for anniversaries, Valentine's Day, and girlfriend birthdays.",
        ],
      },
    ],
    flowerRationale: [
      { flowerId: "rose", reason: "Anchors the arrangement in unmistakable romance." },
      { flowerId: "peony", reason: "Adds lush fullness and celebratory warmth." },
      { flowerId: "orchid", reason: "Brings modern keepsake elegance to the frame." },
    ],
    faqs: [
      {
        question: "How many photos can I add to a digital bouquet?",
        answer:
          "You can attach up to 5 personal photos directly in Step 4 of our Bouquet Studio, and they appear alongside your card in the shareable keepsake link.",
      },
      {
        question: "Can I add a custom song or protect the photo bouquet with a PIN?",
        answer:
          "Yes. You can add a YouTube song link, record a personal voice note, and optionally lock the share link with a privacy PIN on Step 5.",
      },
    ],
  },
];

export function getGalleryStyleBySlug(slug: string): GalleryStyle | undefined {
  return GALLERY_STYLES.find((g) => g.slug === slug);
}
