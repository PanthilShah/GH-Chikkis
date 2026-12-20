import type { Product } from "./types";

export type ChikkiTextureKey =
  | "crisp-nutty"
  | "fine-seed"
  | "rich-layered"
  | "soft-chewy"
  | "light-airy";

export type LocationScopeKey = "ahmedabad" | "gujarat" | "india" | "international";

export interface VarietyGuideProfile {
  slug: string;
  name: string;
  gujaratiName: string;
  aliases: string[];
  defaultDescription: string;
  defaultTastingNote: string;
  defaultIngredients: string;
  defaultNutritionHighlights: string;
  allergensNote: string;
  crunchProfile: string;
  textureKey: ChikkiTextureKey;
  sweetnessLevel: "Barely sweet" | "Mild & mellow" | "Balanced" | "Rich & celebratory";
  nutFree: boolean;
  highProtein: boolean;
  winterFavorite: boolean;
  festiveFavorite: boolean;
  kidFriendly: boolean;
  travelResilient: boolean;
  bestForSummary: string;
  pairingTip: string;
  storageTip: string;
  typeTags: string[];
  displayOrder: number;
}

export interface LocationGuide {
  slug: string;
  name: string;
  shortName: string;
  scope: LocationScopeKey;
  regionLabel: string;
  eyebrow: string;
  title: string;
  h1: string;
  metaDescription: string;
  heroIntro: string;
  localHighlight: string;
  deliveryMethod: string;
  leadTimeNote: string;
  climateStorageTip: string;
  recommendedSlugs: string[];
  neighborhoodsOrCities: string[];
  keywords: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export interface ChikkiTypeGuide {
  slug: string;
  name: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  h1: string;
  metaDescription: string;
  intro: string;
  whyThisType: string;
  recommendedSlugs: string[];
  recommendedPackaging: string;
  occasionTip: string;
  keywords: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export interface GiftBoxSummary {
  id: string;
  name: string;
  tagline: string;
  subtitle: string;
  material: string;
  capacity: string;
  dimensions: string;
  secondLife: string;
  image: string;
}

export const GIFT_BOX_SUMMARIES: GiftBoxSummary[] = [
  {
    id: "royal-octagonal",
    name: "The Royal Octagonal Chest",
    tagline: "Heirloom Sheesham Wood & Solid Brass",
    subtitle: "Hand-carved wooden keepsake chest with centerpiece fluted brass lotus diya",
    material: "Hand-carved Sheesham wood & solid brass clasp",
    capacity: "8 radial wedges (approx. 800 g – 1 kg artisan assortment)",
    dimensions: "28 cm × 28 cm × 7 cm",
    secondLife: "Heirloom jewelry chest or ceremonial altar keepsake",
    image: "/gifting/royal-maroon-octagonal-box.jpg",
  },
  {
    id: "signature-blush",
    name: "The Signature Lotus Box",
    tagline: "Textured Blush Board & Satin Ribbon Bow",
    subtitle: "Gold foil embossed lotus jharokha with hand-tied satin ribbon",
    material: "800 GSM textured paper board & gold foil debossing",
    capacity: "Whole-slab artisan chikkis (approx. 500 g – 750 g)",
    dimensions: "24 cm × 18 cm × 6 cm",
    secondLife: "Keepsake stationery chest or memory box",
    image: "/gifting/lotus-blush-box-ribbon.jpg",
  },
  {
    id: "jewel-lacquer-tin",
    name: "Peacock Teal & Royal Chocolate Gift Boxes",
    tagline: "Boutique Rigid & Tin Assortments",
    subtitle: "Custom belly bands, corporate foil stamping, and wax-sealed ribbon finishes",
    material: "Rigid archival board or jewel lacquer tin with glassine parchment dividers",
    capacity: "Customisable weights (250 g, 500 g, 750 g, 1 kg+)",
    dimensions: "Tailored to order brief",
    secondLife: "Reusable dry pantry tin or desk organiser",
    image: "/gifting/peacock-teal-round-box.jpg",
  },
];

export const VARIETY_PROFILES: VarietyGuideProfile[] = [
  {
    slug: "groundnut-chikki",
    name: "Groundnut Chikki",
    gujaratiName: "સીંગ ચીકી",
    aliases: ["Sing Chikki", "Peanut Chikki", "Shengdana Chikki", "સીંગ પાક"],
    defaultDescription:
      "Our founding variety. Groundnuts are roasted slowly and set in a dark, caramelised base, then cut into thick pieces with a clean snap. Nutty, warm and unmistakably handmade.",
    defaultTastingNote: "Deep roasted, toasty, with a bittersweet edge.",
    defaultIngredients: "Premium groundnuts (peanuts)\nPure jaggery\nAmul cow ghee",
    defaultNutritionHighlights: "Protein\nVitamin E\nMagnesium",
    allergensNote: "Contains peanuts (groundnuts) and cow ghee (dairy).",
    crunchProfile: "Thick crisp snap · Deep caramelised roast",
    textureKey: "crisp-nutty",
    sweetnessLevel: "Balanced",
    nutFree: false,
    highProtein: true,
    winterFavorite: true,
    festiveFavorite: true,
    kidFriendly: true,
    travelResilient: true,
    bestForSummary: "Daily household snacking, Uttarayan, travel packs & first-time tasters",
    pairingTip: "Pairs naturally with masala chai or as an afternoon roasted-nut bite.",
    storageTip: "Keep sealed in an airtight jar at cool room temperature away from moisture.",
    typeTags: [
      "jaggery-chikki",
      "cow-ghee-chikki",
      "uttarayan-makar-sankranti",
      "protein-peanut-chikki",
      "nri-travel-packs",
      "corporate-gifting",
    ],
    displayOrder: 1,
  },
  {
    slug: "white-til-chikki",
    name: "White Til Chikki",
    gujaratiName: "સફેદ તલની ચીકી",
    aliases: ["White Sesame Chikki", "Safed Tal Chikki", "Til Patti", "તલની ચીકી"],
    defaultDescription:
      "White sesame, toasted just until fragrant, set in a pale, delicate base. Lighter on the palate than the nut varieties, with a fine, even crunch.",
    defaultTastingNote: "Fragrant, delicate, a clean finish.",
    defaultIngredients: "Premium white sesame seeds\nPure jaggery\nAmul cow ghee",
    defaultNutritionHighlights: "Calcium\nIron\nDietary Fibre\nMagnesium",
    allergensNote: "Contains sesame seeds and cow ghee (dairy). Tree-nut and peanut free by recipe.",
    crunchProfile: "Thin delicate snap · Toasted seed shimmer",
    textureKey: "fine-seed",
    sweetnessLevel: "Balanced",
    nutFree: true,
    highProtein: false,
    winterFavorite: true,
    festiveFavorite: true,
    kidFriendly: true,
    travelResilient: true,
    bestForSummary: "Uttarayan & Makar Sankranti, winter warmth & nut-free gifting",
    pairingTip: "Best enjoyed crisp in winter mornings or alongside post-lunch warmth.",
    storageTip: "Store tightly closed; fine sesame sheets soften fast if exposed to humidity.",
    typeTags: [
      "jaggery-chikki",
      "cow-ghee-chikki",
      "uttarayan-makar-sankranti",
      "winter-immunity",
      "light-crispy-snacks",
      "wedding-favors",
    ],
    displayOrder: 2,
  },
  {
    slug: "black-til-chikki",
    name: "Black Til Chikki",
    gujaratiName: "કાળા તલની ચીકી",
    aliases: ["Black Sesame Chikki", "Kala Tal Chikki", "Kala Til Gud Chikki"],
    defaultDescription:
      "Black sesame brings an earthier, deeper note. The set is dark, the crunch is fine, and the sweetness stays in the background.",
    defaultTastingNote: "Earthy, intense, quietly sweet.",
    defaultIngredients: "Premium black sesame seeds\nPure jaggery\nAmul cow ghee",
    defaultNutritionHighlights: "Calcium\nIron\nAntioxidants",
    allergensNote: "Contains sesame seeds and cow ghee (dairy). Tree-nut and peanut free by recipe.",
    crunchProfile: "Fine crisp sheet · Deep toasted intensity",
    textureKey: "fine-seed",
    sweetnessLevel: "Mild & mellow",
    nutFree: true,
    highProtein: false,
    winterFavorite: true,
    festiveFavorite: false,
    kidFriendly: false,
    travelResilient: true,
    bestForSummary: "Less-sweet winter wellness, traditional Makar Sankranti & elders' tables",
    pairingTip: "Ideal when you want roasted sesame depth without heavy sweetness.",
    storageTip: "Store in a cool, dry jar; keeps its fine crispness for weeks when sealed.",
    typeTags: [
      "jaggery-chikki",
      "cow-ghee-chikki",
      "uttarayan-makar-sankranti",
      "winter-immunity",
    ],
    displayOrder: 3,
  },
  {
    slug: "dry-fruit-chikki",
    name: "Dry Fruit Chikki",
    gujaratiName: "ડ્રાય ફ્રૂટ ચીકી",
    aliases: ["Kaju Badam Pista Chikki", "Royal Dryfruit Chikki", "Mixed Nut Brittle"],
    defaultDescription:
      "A richer chikki built around a mix of dry fruits. Heavier, more textured and made in smaller quantities than the everyday varieties.",
    defaultTastingNote: "Rich, layered, celebratory.",
    defaultIngredients:
      "Premium cashews\nPremium almonds\nPremium pistachios\nPure jaggery\nAmul cow ghee",
    defaultNutritionHighlights: "Protein\nVitamin E\nMagnesium",
    allergensNote: "Contains tree nuts (cashews, almonds, pistachios) and cow ghee (dairy).",
    crunchProfile: "Dense celebratory crunch · Whole-nut texture",
    textureKey: "rich-layered",
    sweetnessLevel: "Rich & celebratory",
    nutFree: false,
    highProtein: true,
    winterFavorite: true,
    festiveFavorite: true,
    kidFriendly: true,
    travelResilient: true,
    bestForSummary: "Diwali hampers, corporate executive gifts, weddings & NRI gift chests",
    pairingTip: "The centerpiece variety inside Royal Octagonal Sheesham & Lotus gift boxes.",
    storageTip: "Keep sealed away from heat so the rich ghee-roasted dry fruits stay crisp.",
    typeTags: [
      "jaggery-chikki",
      "cow-ghee-chikki",
      "diwali-festive-gifting",
      "corporate-gifting",
      "wedding-favors",
      "winter-immunity",
      "nri-travel-packs",
    ],
    displayOrder: 4,
  },
  {
    slug: "coconut-chikki",
    name: "Coconut Chikki",
    gujaratiName: "કોપરા ચીકી",
    aliases: ["Kopra Chikki", "Nariyal Chikki", "Kopra Pak Brittle"],
    defaultDescription:
      "Dried coconut folded through the base for a softer, chewier bite. A gentler sweetness, closer to a home-style sweet than a hard candy.",
    defaultTastingNote: "Soft, fragrant, gently sweet.",
    defaultIngredients: "Premium coconut\nPure jaggery\nAmul cow ghee",
    defaultNutritionHighlights: "Dietary Fibre\nHealthy Fats\nManganese\nCopper",
    allergensNote: "Contains coconut and cow ghee (dairy).",
    crunchProfile: "Tender toasted flake · Gentle chew",
    textureKey: "soft-chewy",
    sweetnessLevel: "Balanced",
    nutFree: true,
    highProtein: false,
    winterFavorite: false,
    festiveFavorite: true,
    kidFriendly: true,
    travelResilient: false,
    bestForSummary: "Gentle tooth-friendly mithai feel, kids & family dessert plates",
    pairingTip: "A home-style after-meal sweet for those who prefer softer bite over hard crunch.",
    storageTip: "Enjoy fresh and keep sealed in a cool dry pantry; best consumed sooner in humid coastal cities.",
    typeTags: [
      "jaggery-chikki",
      "cow-ghee-chikki",
      "diwali-festive-gifting",
      "wedding-favors",
    ],
    displayOrder: 5,
  },
  {
    slug: "mamra-chikki",
    name: "Mamra Chikki",
    gujaratiName: "મમરા ચીકી",
    aliases: ["Puffed Rice Chikki", "Murmura Chikki", "Kurmura Gud Patti", "મમરાના લાડુ સ્ટાઇલ ચીકી"],
    defaultDescription:
      "Mamra — flattened rice — is folded through the hot base, so the set is light and airy rather than dense. It has a melt-in-the-mouth finish and is the most delicate of the varieties we make.",
    defaultTastingNote: "Light, toasty, barely sweet.",
    defaultIngredients: "Crispy mamra (puffed/flattened rice), pure jaggery, Amul cow ghee (ask kitchen to confirm batch specifics).",
    defaultNutritionHighlights: "Light carbohydrates\nLow-fat puffed grain crunch",
    allergensNote: "Contains cow ghee (dairy). Ask us before ordering for specific batch ingredient confirmation.",
    crunchProfile: "Airy crackle · Melt-in-mouth finish",
    textureKey: "light-airy",
    sweetnessLevel: "Barely sweet",
    nutFree: true,
    highProtein: false,
    winterFavorite: true,
    festiveFavorite: false,
    kidFriendly: true,
    travelResilient: false,
    bestForSummary: "Kids' tiffins, evening tea-time, Uttarayan & light guilt-free crunch",
    pairingTip: "Featherlight texture makes it easy to snack on without feeling heavy.",
    storageTip: "Reseal immediately after opening — puffed rice loses crispness fast in open air.",
    typeTags: [
      "jaggery-chikki",
      "cow-ghee-chikki",
      "uttarayan-makar-sankranti",
      "light-crispy-snacks",
    ],
    displayOrder: 6,
  },
  {
    slug: "daliya-chikki",
    name: "Daliya Chikki",
    gujaratiName: "દાળિયા ચીકી",
    aliases: ["Dalia Chikki", "Roasted Gram Chikki", "Split Wheat / Daliya Gud Chikki"],
    defaultDescription:
      "Cracked wheat gives this chikki its rustic texture. Hearty, less sweet than the nut varieties, and a different kind of crunch altogether.",
    defaultTastingNote: "Rustic, hearty, mellow.",
    defaultIngredients: "Premium daliya (broken wheat)\nPure jaggery\nAmul cow ghee",
    defaultNutritionHighlights:
      "Dietary Fibre\nComplex Carbohydrates\nPlant-based Protein\nIron",
    allergensNote: "Contains wheat (gluten) and cow ghee (dairy).",
    crunchProfile: "Hearty rustic snap · Light roasted crunch",
    textureKey: "crisp-nutty",
    sweetnessLevel: "Mild & mellow",
    nutFree: true,
    highProtein: true,
    winterFavorite: false,
    festiveFavorite: false,
    kidFriendly: true,
    travelResilient: true,
    bestForSummary: "Low-sweetness everyday crunch, fibre-rich tea snacks & travel tins",
    pairingTip: "Mellow sweetness and clean crunch make it a repeat staple for daily snacking.",
    storageTip: "Stores reliably in sealed jars across warm and cool Indian climates.",
    typeTags: [
      "jaggery-chikki",
      "cow-ghee-chikki",
      "light-crispy-snacks",
      "protein-peanut-chikki",
      "nri-travel-packs",
    ],
    displayOrder: 7,
  },
];

export const LOCATION_GUIDES: LocationGuide[] = [
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    shortName: "Ahmedabad",
    scope: "ahmedabad",
    regionLabel: "Ahmedabad, Gujarat",
    eyebrow: "Ahmedabad · Paldi Kitchen",
    title: "Best Handmade Chikki in Ahmedabad — Fresh from Paldi",
    h1: "Best Handmade Chikki in Ahmedabad, rolled thin in Paldi.",
    metaDescription:
      "Order the best handmade chikki in Ahmedabad from GH Chikkis in Paldi (380007). Seven pure jaggery & Amul cow ghee varieties by sisters Gopi & Himani Shah — zero refined sugar.",
    heroIntro:
      "Handcrafted in small batches at our family kitchen in Paldi, Ahmedabad (380007) by sisters Gopi Shah and Himani Shah. Pure jaggery, Amul cow ghee, and zero liquid glucose — arranged directly for local collection or Porter delivery across Ahmedabad.",
    localHighlight:
      "Because our kitchen operates right in Sanjivbaug Society near Jainnagar, Paldi, Ahmedabad customers receive the freshest sheets cut that week — with custom weights, festive Uttarayan assortments, and corporate keepsake chests coordinated on WhatsApp.",
    deliveryMethod: "Direct Paldi kitchen collection (by prior arrangement) or same-city Porter across Ahmedabad",
    leadTimeNote: "Regular 250 g & 500 g packs confirmed quickly; bulk & festive boxes planned around your date.",
    climateStorageTip:
      "Ahmedabad's dry winter air keeps thin jaggery sheets extra snappy; during July–September monsoon humidity, store in a tightly sealed jar.",
    recommendedSlugs: ["groundnut-chikki", "dry-fruit-chikki", "white-til-chikki", "black-til-chikki"],
    neighborhoodsOrCities: [
      "Paldi & Vasna",
      "Navrangpura & CG Road",
      "Satellite & Prahlad Nagar",
      "Vastrapur & Bodakdev",
      "Bopal & South Bopal",
      "Thaltej & SG Highway",
      "Maninagar & Drive-In",
    ],
    keywords: [
      "best chikki in Ahmedabad",
      "homemade chikki Ahmedabad",
      "Paldi chikki Ahmedabad",
      "pure jaggery chikki Ahmedabad",
      "sing chikki Ahmedabad",
      "corporate chikki gifts Ahmedabad",
    ],
    faqs: [
      {
        question: "Where is GH Chikkis located in Ahmedabad?",
        answer:
          "Our family kitchen is at 3, Gopal Nivas, Besides Prakruti Tower, Sanjivbaug Society, Near Jainnagar, Paldi, Ahmedabad - 380007. We operate from a home kitchen rather than a public showroom, so please confirm via the enquiry form or WhatsApp before visiting.",
      },
      {
        question: "How fast can I get handmade chikki delivered within Ahmedabad?",
        answer:
          "Once availability is confirmed on WhatsApp or via enquiry, local Ahmedabad orders are arranged via home collection in Paldi or intra-city Porter delivery.",
      },
      {
        question: "What makes GH Chikkis different from factory chikki shops in Ahmedabad?",
        answer:
          "Every batch is handmade in small quantities by Gopi and Himani Shah using pure jaggery (gud) and Amul cow ghee, with zero added refined white sugar and zero liquid glucose, rolled thin for a clean crunch.",
      },
      {
        question: "Can I order mixed variety boxes or custom weights in Ahmedabad?",
        answer:
          "Yes. Besides standard 250 g and 500 g packs, we prepare custom kilogram assortments, Uttarayan mixes, wedding favours, and Royal Sheesham or Lotus gifting boxes.",
      },
    ],
  },
  {
    slug: "paldi-ahmedabad",
    name: "Paldi, Ahmedabad",
    shortName: "Paldi",
    scope: "ahmedabad",
    regionLabel: "Paldi, Ahmedabad 380007",
    eyebrow: "Home Kitchen Neighbourhood · 380007",
    title: "Handmade Chikki Near Paldi & Jainnagar, Ahmedabad",
    h1: "Pure Jaggery Chikki crafted right in Paldi, Ahmedabad.",
    metaDescription:
      "Fresh homemade chikki crafted in Sanjivbaug Society near Jainnagar, Paldi, Ahmedabad 380007. Arrange direct kitchen pickup or fast Porter delivery for 7 pure gud & cow ghee varieties.",
    heroIntro:
      "Made steps away from Jainnagar and Dharnidhar in Paldi, Ahmedabad 380007. Message us to check what is freshly cut this week and coordinate convenient pickup or short-distance Porter dispatch.",
    localHighlight:
      "Paldi, Vasna, Ellisbridge, and Usmanpura residents can coordinate zero-transit pickup straight from our family kitchen once an enquiry is confirmed.",
    deliveryMethod: "Direct pickup in Paldi (by prior confirmation) or quick local Porter",
    leadTimeNote: "Ideal for last-minute family hosting, weekend gifting, and fresh weekly batches.",
    climateStorageTip:
      "Keep sheets in an airtight steel dabba or glass jar away from kitchen stove steam.",
    recommendedSlugs: ["groundnut-chikki", "coconut-chikki", "mamra-chikki", "dry-fruit-chikki"],
    neighborhoodsOrCities: ["Jainnagar", "Dharnidhar", "Vasna", "Ellisbridge", "Parimal Garden", "Usmanpura"],
    keywords: ["chikki in Paldi Ahmedabad", "Jainnagar Paldi homemade chikki", "GH Chikkis Paldi 380007"],
    faqs: [
      {
        question: "Can I walk into the Paldi kitchen without messaging first?",
        answer:
          "No — GH Chikkis is a home kitchen, not a walk-in retail store. Always send a quick enquiry or WhatsApp message first so we can confirm batch availability and pickup timing.",
      },
      {
        question: "Which chikkis are best for regular home tea-time in Paldi?",
        answer:
          "Groundnut Chikki, Daliya Chikki, and airy Mamra Chikki are everyday household favorites, while Coconut Chikki brings a softer homemade bite.",
      },
      {
        question: "Do you supply Paldi society events and family gatherings?",
        answer:
          "Yes — share your date and approximate kg requirement and we pack fresh batches in 250 g, 500 g, or bespoke boxes.",
      },
      {
        question: "Are all varieties cooked with Amul cow ghee?",
        answer:
          "Yes, all seven GH Chikkis varieties are cooked with pure jaggery and Amul cow ghee with zero refined sugar or liquid glucose.",
      },
    ],
  },
  {
    slug: "navrangpura-cg-road-ahmedabad",
    name: "Navrangpura & CG Road, Ahmedabad",
    shortName: "Navrangpura & CG Road",
    scope: "ahmedabad",
    regionLabel: "Central-West Ahmedabad",
    eyebrow: "Navrangpura · CG Road · Ashram Road",
    title: "Handmade Chikki & Corporate Gifting in Navrangpura & CG Road, Ahmedabad",
    h1: "Fresh Chikki & Corporate Gift Boxes for Navrangpura & CG Road.",
    metaDescription:
      "Order pure jaggery handmade chikki and corporate gift boxes in Navrangpura, CG Road, and Ashram Road, Ahmedabad. Fresh Paldi batches via Porter.",
    heroIntro:
      "Minutes across the riverfront corridor from Paldi, our kitchen supplies Navrangpura, CG Road, and Ashram Road offices, clinics, and homes with pure jaggery chikki and custom-branded keepsake gift chests.",
    localHighlight:
      "Popular among CG Road jewellers, Navrangpura consulting offices, and university-area families seeking refined, zero-glucose festive mithai alternatives.",
    deliveryMethod: "15–25 minute Porter dispatch from Paldi or arranged collection",
    leadTimeNote: "Same-week availability for regular packs; book 5–10 days ahead for branded Diwali or corporate runs.",
    climateStorageTip:
      "Office pantry packs stay crunchy for weeks in air-conditioned rooms when lid-sealed.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "white-til-chikki", "daliya-chikki"],
    neighborhoodsOrCities: ["Navrangpura", "CG Road", "Law Garden", "Ashram Road", "Gulbai Tekra", "Commerce Six Roads"],
    keywords: ["chikki Navrangpura Ahmedabad", "corporate gifting CG Road Ahmedabad", "homemade chikki Gulbai Tekra"],
    faqs: [
      {
        question: "Can CG Road or Navrangpura companies add their logo to chikki gift boxes?",
        answer:
          "Yes. Through our Gift Atelier on /gifting, we customize belly bands, foil-stamped inserts, and satin ribbon finishes around your box count.",
      },
      {
        question: "How does delivery from Paldi to Navrangpura work?",
        answer:
          "We confirm your order and total first, then dispatch neatly boxed sheets via Porter straight to your office or residence.",
      },
      {
        question: "Do you share GST invoices for corporate gifting orders?",
        answer:
          "Yes — let us know your billing company details when confirming your bulk or corporate order.",
      },
      {
        question: "Which chikki packs travel best for gifting to visiting clients?",
        answer:
          "Dry Fruit Chikki in the Signature Lotus Box or Royal Octagonal Sheesham Chest travels neatly in cabin baggage.",
      },
    ],
  },
  {
    slug: "satellite-prahlad-nagar-ahmedabad",
    name: "Satellite & Prahlad Nagar, Ahmedabad",
    shortName: "Satellite & Prahlad Nagar",
    scope: "ahmedabad",
    regionLabel: "West Ahmedabad",
    eyebrow: "Satellite · Prahlad Nagar · Vastrapur",
    title: "Artisan Chikki Delivery in Satellite, Prahlad Nagar & Vastrapur",
    h1: "Thin, Crunchy Homemade Chikki for Satellite, Prahlad Nagar & Vastrapur.",
    metaDescription:
      "Get thin, pure-jaggery homemade chikki delivered to Satellite, Prahlad Nagar, Shyamal, and Vastrapur in Ahmedabad. Seven varieties made with Amul cow ghee.",
    heroIntro:
      "Serving families across Satellite, Shyamal, Jodhpur, Prahlad Nagar, and Vastrapur with small-batch chikki rolled thin by hand in Paldi — crafted purely from gud, roasted nuts or seeds, and cow ghee.",
    localHighlight:
      "A favourite across West Ahmedabad corporate towers on Prahlad Nagar Road and joint families stocking up for Makar Sankranti and weekend family dinners.",
    deliveryMethod: "Fast Porter delivery from Paldi across West Ahmedabad",
    leadTimeNote: "Confirmed directly on WhatsApp with transparent packaging weights.",
    climateStorageTip:
      "Keep 250 g and 500 g boxes closed between servings so Mamra and White Til hold their snap.",
    recommendedSlugs: ["groundnut-chikki", "dry-fruit-chikki", "mamra-chikki", "coconut-chikki"],
    neighborhoodsOrCities: ["Satellite", "Prahlad Nagar", "Vastrapur", "Shyamal", "Jodhpur", "Bodakdev"],
    keywords: ["chikki Satellite Ahmedabad", "homemade chikki Prahlad Nagar", "Vastrapur chikki delivery"],
    faqs: [
      {
        question: "Do you deliver to Prahlad Nagar corporate offices and Satellite homes?",
        answer:
          "Yes. Once availability is confirmed, we send orders quickly via Porter from our Paldi kitchen across Satellite, Prahlad Nagar, and Vastrapur.",
      },
      {
        question: "Is there any liquid glucose or artificial crispener in GH Chikkis?",
        answer:
          "Never. Only pure jaggery cooked to the exact caramel stage and Amul cow ghee.",
      },
      {
        question: "What chikki is best for children's tiffins and after-school snacks?",
        answer:
          "Mamra Chikki, White Til Chikki, and Groundnut Chikki are popular for kids because they are light, nutty, and free of refined sugar.",
      },
      {
        question: "How are multiple varieties packed for one family order?",
        answer:
          "Each variety is packed separately in 250 g or 500 g food-grade boxes or parchment-divided gift trays so flavors never mix.",
      },
    ],
  },
  {
    slug: "bopal-bodakdev-sg-highway-ahmedabad",
    name: "Bopal, Bodakdev & SG Highway, Ahmedabad",
    shortName: "Bopal & SG Highway",
    scope: "ahmedabad",
    regionLabel: "West & SG Highway Ahmedabad",
    eyebrow: "Bopal · Bodakdev · Thaltej · SG Highway",
    title: "Best Handmade Chikki in Bopal, Bodakdev, Thaltej & SG Highway",
    h1: "Pure Gud Chikki & Luxury Gift Chests for Bopal, Thaltej & SG Highway.",
    metaDescription:
      "Order authentic Ahmedabad handmade chikki in Bopal, South Bopal, Bodakdev, Thaltej, and SG Highway. Pure jaggery, Amul cow ghee & corporate gift hampers.",
    heroIntro:
      "Whether hosting guests in Bodakdev and Thaltej, planning society celebrations in Bopal, or sending client hampers along SG Highway, GH Chikkis delivers authentic homemade chikki rolled thin by hand.",
    localHighlight:
      "Equipped for both family home orders and multi-box executive gifting along Sindhu Bhavan Road, Thaltej, Science City, and SG Highway.",
    deliveryMethod: "Porter dispatch across West Ahmedabad & SG Highway, or Paldi pickup",
    leadTimeNote: "Flexible batch scheduling for bulk corporate and residential gifting.",
    climateStorageTip:
      "Store in cool pantry cabinets away from direct balcony sunlight.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "black-til-chikki", "daliya-chikki"],
    neighborhoodsOrCities: ["Bopal", "South Bopal", "Bodakdev", "Sindhu Bhavan Road", "Thaltej", "Science City", "SG Highway"],
    keywords: ["chikki Bopal Ahmedabad", "chikki SG Highway Ahmedabad", "Thaltej corporate chikki gifts"],
    faqs: [
      {
        question: "Do you deliver across South Bopal, Thaltej, and Science City?",
        answer:
          "Yes — Porter dispatch reaches all SG Highway, Bopal, Bodakdev, Thaltej, and Science City addresses smoothly.",
      },
      {
        question: "What keepsake boxes are available for Sindhu Bhavan & SG Highway gifting?",
        answer:
          "You can choose the hand-carved Royal Octagonal Sheesham Chest with a solid brass diya, the Signature Lotus Box, or bespoke lacquer tins.",
      },
      {
        question: "Which chikki suits health-conscious families looking for less sweetness?",
        answer:
          "Black Til Chikki, Daliya Chikki, and Mamra Chikki offer mild, nutty or earthy flavor with restrained sweetness.",
      },
      {
        question: "How do I check current weekly prices?",
        answer:
          "Prices vary slightly with dry-fruit and seasonal jaggery crops, so tap Enquire or WhatsApp for your exact quote.",
      },
    ],
  },
  {
    slug: "gujarat",
    name: "Gujarat",
    shortName: "Gujarat",
    scope: "gujarat",
    regionLabel: "Gujarat, India",
    eyebrow: "Gujarat-Wide Craft Dispatch",
    title: "Best Authentic Handmade Chikki in Gujarat — From Ahmedabad",
    h1: "Authentic Gujarati Gud Chikki, crafted in Ahmedabad and shipped across Gujarat.",
    metaDescription:
      "Looking for the best handmade chikki in Gujarat? GH Chikkis makes seven pure jaggery & Amul cow ghee chikkis in Ahmedabad, shipped fresh to Surat, Vadodara, Rajkot, and Gandhinagar.",
    heroIntro:
      "Rooted in Gujarati home-kitchen tradition — 'Gud ki mithaas, Ghee ki richness' — GH Chikkis crafts seven small-batch varieties in Ahmedabad and dispatches cushioned parcels across Gujarat for daily eating, Uttarayan, and weddings.",
    localHighlight:
      "From Saurashtra-style roasted Sing Chikki and Uttarayan Til Chikkis to festive Dry Fruit hampers, every sheet is cut within 48 hours of dispatch for crisp crunch across Gujarat.",
    deliveryMethod: "Protective intra-state courier across all Gujarat districts and cities",
    leadTimeNote: "Typically 1–3 business days transit within Gujarat after fresh kitchen batching.",
    climateStorageTip:
      "In coastal Gujarat (Surat, Bharuch, Jamnagar, Bhavnagar), keep boxes tightly sealed immediately after serving to guard against sea humidity.",
    recommendedSlugs: ["groundnut-chikki", "white-til-chikki", "black-til-chikki", "dry-fruit-chikki"],
    neighborhoodsOrCities: ["Ahmedabad", "Gandhinagar", "Surat", "Vadodara", "Rajkot", "Anand", "Bhavnagar", "Jamnagar", "Mehsana"],
    keywords: [
      "best chikki in Gujarat",
      "authentic Gujarati chikki",
      "handmade gud chikki Gujarat",
      "Uttarayan chikki Gujarat",
      "online chikki order Gujarat",
    ],
    faqs: [
      {
        question: "Which cities in Gujarat do you deliver handmade chikki to?",
        answer:
          "We deliver across all Gujarat cities and towns including Ahmedabad, Gandhinagar, Surat, Vadodara, Rajkot, Anand, Nadiad, Bhavnagar, Jamnagar, Bharuch, and Mehsana.",
      },
      {
        question: "How does chikki stay unbroken during courier transit in Gujarat?",
        answer:
          "We line sheets with food-grade butter parchment and pack boxes inside cushioned transit cartons sized tightly to prevent shifting.",
      },
      {
        question: "Do you accept Gujarat wedding and Diwali bulk orders?",
        answer:
          "Yes. Families and businesses across Gujarat order wedding mithai hampers, custom-weight tins, and branded corporate gift boxes directly with us.",
      },
      {
        question: "Are Gujarati varieties like Sing, Tal, Kopra, Mamra, and Daliya all available?",
        answer:
          "Yes — all seven signature varieties are made in our Ahmedabad kitchen using pure jaggery and Amul cow ghee.",
      },
    ],
  },
  {
    slug: "gandhinagar",
    name: "Gandhinagar",
    shortName: "Gandhinagar & GIFT City",
    scope: "gujarat",
    regionLabel: "Gandhinagar & GIFT City, Gujarat",
    eyebrow: "Twin City · GIFT City",
    title: "Handmade Chikki & Corporate Gifting in Gandhinagar & GIFT City",
    h1: "Fresh Ahmedabad Chikki & Executive Hampers for Gandhinagar & GIFT City.",
    metaDescription:
      "Order pure jaggery handmade chikki and GIFT City corporate gift hampers delivered fresh from Ahmedabad to Gandhinagar sectors, Kudasan, and Infocity.",
    heroIntro:
      "Just across the Sabarmati corridor from Ahmedabad, Gandhinagar households and GIFT City corporate teams enjoy rapid dispatch of freshly cut chikki sheets and custom keepsake gift chests.",
    localHighlight:
      "Fast delivery for Kudasan, Sargasan, Infocity, and GIFT City financial firms seeking thoughtful Gujarati-crafted client gifts.",
    deliveryMethod: "Direct courier or arranged intercity dispatch from Ahmedabad",
    leadTimeNote: "Fast delivery to Gandhinagar sectors and GIFT City campuses.",
    climateStorageTip:
      "Dry inland weather keeps jaggery chikki crisp for weeks in sealed jars.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "daliya-chikki", "white-til-chikki"],
    neighborhoodsOrCities: ["GIFT City", "Kudasan", "Sargasan", "Infocity", "Sector 1–30", "Adalaj"],
    keywords: ["chikki Gandhinagar", "GIFT City corporate gifting chikki", "handmade chikki Kudasan"],
    faqs: [
      {
        question: "Do you handle corporate gift orders for GIFT City and Infocity offices?",
        answer:
          "Yes, we provide custom-branded belly bands, personalized greeting cards, and keepsake boxes tailored for executive gifting in GIFT City and Gandhinagar.",
      },
      {
        question: "How quickly do orders reach Gandhinagar from Paldi?",
        answer:
          "Delivery between Ahmedabad and Gandhinagar is rapid via local courier or Porter arrangement once your batch is packed.",
      },
      {
        question: "What pack sizes can families in Gandhinagar order?",
        answer:
          "Choose 250 g, 500 g, or custom multi-kilogram assortments across any of our seven varieties.",
      },
      {
        question: "Is there any refined white sugar in your chikki?",
        answer:
          "None at all — every variety uses pure jaggery and Amul cow ghee.",
      },
    ],
  },
  {
    slug: "surat",
    name: "Surat",
    shortName: "Surat",
    scope: "gujarat",
    regionLabel: "Surat, South Gujarat",
    eyebrow: "Surat · South Gujarat",
    title: "Handmade Ahmedabad Chikki Delivery in Surat, Gujarat",
    h1: "Thin, Crispy Pure-Jaggery Chikki delivered fresh to Surat.",
    metaDescription:
      "Order authentic handmade chikki from Ahmedabad to Surat. Seven varieties — Groundnut, White & Black Til, Dry Fruit, Coconut, Mamra & Daliya — made with pure gud and Amul cow ghee.",
    heroIntro:
      "Suratis love bold flavor and spotless quality — from diamond and textile corporate hampers on Ring Road to Uttarayan and family snack jars in Vesu, Piplod, and Adajan, GH Chikkis ships crisp Ahmedabad-made batches straight to Surat.",
    localHighlight:
      "Moisture-conscious parchment wrapping protects every thin brittle sheet from South Gujarat's coastal breeze.",
    deliveryMethod: "Protective express parcel courier from Ahmedabad to Surat",
    leadTimeNote: "Dispatched fresh from our Ahmedabad kitchen; shipping charges confirmed upfront.",
    climateStorageTip:
      "Because Surat has coastal humidity, transfer open boxes into an airtight glass or steel container immediately to preserve the snap.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "white-til-chikki", "coconut-chikki"],
    neighborhoodsOrCities: ["Vesu", "Piplod", "Adajan", "City Light", "Athwa", "Ring Road", "Varachha"],
    keywords: ["chikki delivery Surat", "handmade chikki Surat", "corporate chikki hampers Surat"],
    faqs: [
      {
        question: "Can GH Chikkis handle large Diwali or corporate orders in Surat?",
        answer:
          "Yes. Businesses across Surat's textile and diamond hubs order our Royal Octagonal Chests and Signature Lotus Boxes with custom corporate branding.",
      },
      {
        question: "How do you keep chikki crisp despite Surat's coastal weather?",
        answer:
          "Every parcel uses food-grade moisture barriers and snug parchment dividers; at home, simply reseal tightly between servings.",
      },
      {
        question: "How are courier charges calculated for Surat?",
        answer:
          "Shipping charges are borne by the customer and confirmed transparently before you place your order.",
      },
      {
        question: "Which chikki travels best to Surat?",
        answer:
          "Groundnut, Dry Fruit, Daliya, and Til varieties travel exceptionally well in protective transit cartons.",
      },
    ],
  },
  {
    slug: "vadodara",
    name: "Vadodara",
    shortName: "Vadodara",
    scope: "gujarat",
    regionLabel: "Vadodara, Central Gujarat",
    eyebrow: "Vadodara · Baroda",
    title: "Artisan Homemade Chikki Delivery in Vadodara, Gujarat",
    h1: "Small-Batch Ahmedabad Gud Chikki delivered to Vadodara.",
    metaDescription:
      "Order fresh handmade chikki from GH Chikkis Ahmedabad to Vadodara (Alkapuri, Gotri, Akota, Manjalpur). Pure jaggery, Amul cow ghee, 7 artisanal varieties.",
    heroIntro:
      "For Vadodara families who appreciate traditional home recipes free of commercial glucose, GH Chikkis prepares small batches in Ahmedabad and couriers neatly packed 250 g, 500 g, and festive gift assortments across Baroda.",
    localHighlight:
      "Popular for festive family visits, NRI relatives visiting Baroda, and heritage wedding hampers.",
    deliveryMethod: "Express courier from Ahmedabad to Vadodara",
    leadTimeNote: "Quick central-Gujarat transit after fresh batching.",
    climateStorageTip:
      "Store in a cool cupboard away from sunlight and stove warmth.",
    recommendedSlugs: ["groundnut-chikki", "black-til-chikki", "dry-fruit-chikki", "daliya-chikki"],
    neighborhoodsOrCities: ["Alkapuri", "Akota", "Gotri", "Manjalpur", "Fatehgunj", "Karelibaug", "Waghodia Road"],
    keywords: ["chikki Vadodara", "homemade gud chikki Baroda", "pure jaggery chikki Vadodara"],
    faqs: [
      {
        question: "Do you ship handmade chikki directly to Vadodara?",
        answer:
          "Yes — we ship fresh Ahmedabad batches to all areas of Vadodara via protective courier.",
      },
      {
        question: "Do NRI families visiting Vadodara pre-order travel packs?",
        answer:
          "Yes, many NRI guests order custom multi-kg packs in advance to carry back to the US, UK, Canada, and New Zealand.",
      },
      {
        question: "Can I mix 250 g packs across several varieties in one Vadodara shipment?",
        answer:
          "Yes! Tell us which varieties and pack weights you want on WhatsApp or our enquiry form and we will pack them together.",
      },
      {
        question: "Are your chikkis suitable for vegetarians?",
        answer:
          "Yes, all varieties are 100% vegetarian, crafted from roasted nuts/seeds/grains, pure jaggery, and Amul cow ghee.",
      },
    ],
  },
  {
    slug: "rajkot",
    name: "Rajkot",
    shortName: "Rajkot & Saurashtra",
    scope: "gujarat",
    regionLabel: "Rajkot, Saurashtra, Gujarat",
    eyebrow: "Rajkot · Saurashtra Heritage",
    title: "Homemade Jaggery & Cow Ghee Chikki Delivery in Rajkot",
    h1: "Thin-Rolled Homemade Chikki shipped fresh to Rajkot & Saurashtra.",
    metaDescription:
      "Order pure jaggery and Amul cow ghee handmade chikki in Rajkot. Seven small-batch varieties by GH Chikkis Ahmedabad including roasted Groundnut, Black Til & Dry Fruit.",
    heroIntro:
      "Rajkot and Saurashtra know quality groundnuts better than anywhere else. Our founding Groundnut Chikki uses slow-roasted whole peanuts folded into pure caramelised jaggery and Amul cow ghee — rolled unmistakably thin by hand.",
    localHighlight:
      "Alongside classic Sing Chikki, Rajkot customers frequently add Dry Fruit Chikki, Black Til Chikki, and Daliya Chikki to family hampers.",
    deliveryMethod: "Protective parcel courier from Ahmedabad to Rajkot",
    leadTimeNote: "Packed fresh to order in protective cushioning.",
    climateStorageTip:
      "Keep dry in airtight tins; ideal crispness lasts comfortably in Saurashtra's dry climate.",
    recommendedSlugs: ["groundnut-chikki", "black-til-chikki", "dry-fruit-chikki", "white-til-chikki"],
    neighborhoodsOrCities: ["Kalawad Road", "University Road", "Race Course", "Yagnik Road", "Gondal Road", "Jamnagar", "Bhavnagar"],
    keywords: ["chikki Rajkot", "Saurashtra groundnut chikki", "pure jaggery chikki Rajkot"],
    faqs: [
      {
        question: "Why order GH Chikkis from Ahmedabad to Rajkot?",
        answer:
          "Our home-kitchen recipe balances thin hand-rolling, Amul cow ghee richness, and pure jaggery with zero liquid glucose — offering a distinct homemade texture alongside our signature Dry Fruit, Til, Mamra, and Daliya varieties.",
      },
      {
        question: "Do you deliver to Morbi, Jamnagar, Junagadh, and Bhavnagar as well?",
        answer:
          "Yes, we ship across every district in Gujarat including all Saurashtra cities.",
      },
      {
        question: "How is Groundnut Chikki made?",
        answer:
          "Whole peanuts are slow-roasted, folded into jaggery and Amul cow ghee cooked to the crack stage, rolled thin by hand, and cut warm.",
      },
      {
        question: "Can I order bulk gift chests for Rajkot weddings?",
        answer:
          "Yes, enquire early with your wedding date and box count for Royal Octagonal Chests or Lotus Gift Boxes.",
      },
    ],
  },
  {
    slug: "india",
    name: "India (Pan-India)",
    shortName: "India",
    scope: "india",
    regionLabel: "All Indian States",
    eyebrow: "Pan-India Dispatch · Made in Gujarat",
    title: "Best Handmade Chikki in India — Shipped Nationwide from Ahmedabad",
    h1: "Best Handmade Jaggery & Cow Ghee Chikki, shipped across India.",
    metaDescription:
      "Order authentic Gujarati handmade chikki anywhere in India from GH Chikkis Ahmedabad. Seven pure jaggery & Amul cow ghee varieties — Mumbai, Bengaluru, Delhi NCR, Pune, Hyderabad & all states.",
    heroIntro:
      "Having grown from a family kitchen in Ahmedabad to serving 5–6 tonnes a year across Indian homes and businesses, GH Chikkis brings pure-jaggery, zero-glucose Gujarati chikki to every state in India.",
    localHighlight:
      "Every outstation order is handcrafted within 48 hours of dispatch, layered with food-grade parchment dividers, and shipped door-to-door across metro and tier-2 cities.",
    deliveryMethod: "Cushioned pan-India express parcel delivery across all Indian states",
    leadTimeNote: "Typically 2–5 business days across India depending on pin code; courier fees confirmed upfront.",
    climateStorageTip:
      "In coastal or humid Indian cities (Mumbai, Chennai, Kolkata, Goa), always store in airtight glass or stainless containers away from humidity.",
    recommendedSlugs: ["groundnut-chikki", "dry-fruit-chikki", "white-til-chikki", "daliya-chikki"],
    neighborhoodsOrCities: ["Mumbai", "Bengaluru", "Delhi NCR", "Pune", "Hyderabad", "Chennai", "Kolkata", "Jaipur", "Indore"],
    keywords: [
      "best handmade chikki in India",
      "authentic Gujarati chikki online India",
      "pure jaggery chikki delivery India",
      "homemade chikki Mumbai Bengaluru Delhi",
      "Indian festive chikki gift boxes",
    ],
    faqs: [
      {
        question: "Do you deliver GH Chikkis across all states in India?",
        answer:
          "Yes — we ship across all Indian states, including Mumbai, Bengaluru, Delhi NCR, Pune, Hyderabad, Chennai, Kolkata, Jaipur, and smaller towns.",
      },
      {
        question: "Why don't you show fixed online prices on the website?",
        answer:
          "Because orders vary by variety, pack weight, bespoke gifting box, and city shipping rates, we confirm exact current pricing and courier charges personally via WhatsApp or the enquiry form before you pay.",
      },
      {
        question: "Are your chikkis safe for shipping long distances across India?",
        answer:
          "Yes. Since 2022 we have shipped tonnes of chikki across India using parchment dividers and shock-absorbent packing so sheets stay crisp.",
      },
      {
        question: "How do I pay for a pan-India order?",
        answer:
          "We accept online payments (UPI and bank transfer) as well as cash on local collection; payment details are shared when confirming your order.",
      },
    ],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    shortName: "Mumbai",
    scope: "india",
    regionLabel: "Mumbai & MMR, Maharashtra",
    eyebrow: "Mumbai · Maharashtra",
    title: "Authentic Gujarati Homemade Chikki Delivery in Mumbai",
    h1: "Real Ahmedabad Gud & Cow Ghee Chikki, shipped fresh to Mumbai.",
    metaDescription:
      "Order handmade Gujarati chikki in Mumbai from GH Chikkis Ahmedabad. Seven pure jaggery & Amul cow ghee varieties delivered to South Mumbai, Bandra, Juhu, Andheri, Powai & Thane.",
    heroIntro:
      "Mumbai has been one of our strongest outstation homes since 2022. From Ghatkopar and Borivali family kitchens to South Mumbai and BKC corporate hampers, get true Ahmedabad homemade crunch without commercial liquid glucose.",
    localHighlight:
      "Moisture-sealed food-grade packs ensure crisp snap on arrival despite Mumbai's sea air.",
    deliveryMethod: "Overnight / 1–2 day express courier from Ahmedabad to Mumbai & MMR",
    leadTimeNote: "Frequent Ahmedabad–Mumbai corridor dispatches keep transit fast and crisp.",
    climateStorageTip:
      "Important for Mumbai: transfer sheets into an airtight jar or tin as soon as opened so monsoon or coastal humidity never softens the jaggery.",
    recommendedSlugs: ["groundnut-chikki", "dry-fruit-chikki", "black-til-chikki", "daliya-chikki"],
    neighborhoodsOrCities: ["South Mumbai", "Bandra", "Juhu", "Andheri", "Ghatkopar", "Powai", "Borivali", "Thane", "Navi Mumbai"],
    keywords: ["Gujarati chikki Mumbai", "homemade chikki delivery Mumbai", "pure jaggery chikki Mumbai"],
    faqs: [
      {
        question: "How long does chikki delivery take from Ahmedabad to Mumbai?",
        answer:
          "Express courier from Ahmedabad to Mumbai and Thane typically arrives within 1–2 business days after fresh batch packing.",
      },
      {
        question: "Will Mumbai humidity soften the chikki?",
        answer:
          "Parcels ship sealed with moisture protection. Once open in Mumbai, store pieces in a tight-lid jar or refrigerator-free cool dry cabinet to keep their snap.",
      },
      {
        question: "Do you supply Diwali corporate gifting in BKC, Lower Parel, or Nariman Point?",
        answer:
          "Yes — many Mumbai companies order our Dry Fruit and Signature Lotus or Royal Octagonal boxes with custom corporate branding.",
      },
      {
        question: "Is it different from Lonavala chikki?",
        answer:
          "Yes. Our Ahmedabad style is rolled notably thinner in small home-kitchen batches with pure jaggery and Amul cow ghee, giving a lighter, crisper snap with zero glucose stickiness.",
      },
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    shortName: "Bengaluru",
    scope: "india",
    regionLabel: "Bengaluru, Karnataka",
    eyebrow: "Bengaluru · Karnataka",
    title: "Artisan Pure Jaggery Chikki Delivery in Bengaluru",
    h1: "Authentic Ahmedabad Handmade Chikki delivered to Bengaluru.",
    metaDescription:
      "Missing real Gujarati gud chikki in Bengaluru? Order GH Chikkis handmade Groundnut, Dry Fruit, Til, Mamra & Daliya chikki shipped fresh from Ahmedabad to Indiranagar, Koramangala, Whitefield & Jayanagar.",
    heroIntro:
      "Whether stocking a healthier jaggery-sweetened snack jar at home in Indiranagar or curating tech-team Diwali hampers in Koramangala and Whitefield, enjoy small-batch Ahmedabad chikki crafted with pure jaggery and cow ghee.",
    localHighlight:
      "One of our longest-running pan-India destinations since 2022–2023, loved by both Gujarati families in Bengaluru and modern teams seeking clean-label sweets.",
    deliveryMethod: "Air / express parcel delivery from Ahmedabad to Bengaluru",
    leadTimeNote: "Typically 2–4 business days door-to-door across all Bengaluru pin codes.",
    climateStorageTip:
      "Bengaluru's pleasant weather suits chikki storage naturally; keep sealed in dry kitchen tins.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "daliya-chikki", "mamra-chikki"],
    neighborhoodsOrCities: ["Indiranagar", "Koramangala", "Whitefield", "Jayanagar", "Malleshwaram", "HSR Layout", "Electronic City"],
    keywords: ["chikki delivery Bengaluru", "pure jaggery chikki Bangalore", "corporate Diwali chikki gifts Bangalore"],
    faqs: [
      {
        question: "Do you ship individual home orders as well as team gift boxes to Bengaluru?",
        answer:
          "Yes — from 1 kg family mixes up to bulk tech-company festive hampers, we pack and courier directly to Bengaluru.",
      },
      {
        question: "Are the ingredients clean for everyday mindful snacking?",
        answer:
          "Yes: roasted nuts, seeds, coconut or grains bound only with pure jaggery and Amul cow ghee — no liquid glucose or artificial preservatives.",
      },
      {
        question: "Which chikkis hold up best on air parcels to Bengaluru?",
        answer:
          "Groundnut, Dry Fruit, Daliya, and Til varieties stay remarkably intact and snappy over multi-day express shipping.",
      },
      {
        question: "How do Bengaluru teams request bulk gifting quotes?",
        answer:
          "Share your box count, target date, and variety preference via /contact#enquiry or WhatsApp and we quote promptly.",
      },
    ],
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    shortName: "Delhi, Gurugram & Noida",
    scope: "india",
    regionLabel: "Delhi, Gurugram, Noida & Faridabad",
    eyebrow: "Delhi NCR · Winter & Festive",
    title: "Handmade Gud & Til Chikki Delivery in Delhi NCR",
    h1: "Pure Jaggery Til, Groundnut & Dry Fruit Chikki for Delhi NCR.",
    metaDescription:
      "Order authentic pure-jaggery Til, Groundnut, and Dry Fruit chikki in Delhi, Gurugram, and Noida from GH Chikkis Ahmedabad. Ideal for North Indian winters, Lohri, Makar Sankranti & Diwali.",
    heroIntro:
      "North Indian winters, Lohri, Makar Sankranti, and Diwali call for real gud-and-til warmth. GH Chikkis ships crisp, cow-ghee-crafted batches from Ahmedabad to homes and offices across Delhi, Gurugram, and Noida.",
    localHighlight:
      "Our White Til, Black Til, and Dry Fruit Chikkis are winter favorites across Delhi NCR alongside festive Royal Sheesham Chests.",
    deliveryMethod: "Express courier from Ahmedabad to Delhi, Gurugram, Noida & Faridabad",
    leadTimeNote: "2–4 business days delivery; order early ahead of Lohri/Makar Sankranti and Diwali.",
    climateStorageTip:
      "North Indian dry winter keeps sheets wonderfully crisp; keep sealed during humid monsoon months.",
    recommendedSlugs: ["white-til-chikki", "black-til-chikki", "dry-fruit-chikki", "groundnut-chikki"],
    neighborhoodsOrCities: ["South Delhi", "Gurugram", "Noida", "Greater Noida", "Faridabad", "Dwarka", "Vasant Kunj"],
    keywords: ["til chikki Delhi NCR", "gur peanut chikki Gurugram Noida", "Lohri chikki delivery Delhi"],
    faqs: [
      {
        question: "Do you deliver Til and Groundnut Chikki for Lohri and Makar Sankranti in Delhi NCR?",
        answer:
          "Yes! Both White Til and Black Til Chikkis as well as Groundnut and Dry Fruit varieties ship across Delhi, Gurugram, and Noida for Lohri and Sankranti.",
      },
      {
        question: "Are your Royal Octagonal Chests delivered to Gurugram and South Delhi?",
        answer:
          "Yes, every keepsake box is cushioned carefully in protective transit boxes for pan-India courier delivery.",
      },
      {
        question: "Is White Til or Black Til better for less sweetness?",
        answer:
          "Black Til Chikki has a deeper, earthier flavor with sweetness kept quietly in the background, while White Til is lighter and more fragrant.",
      },
      {
        question: "How far ahead should I enquire for Diwali boxes in Delhi NCR?",
        answer:
          "Reach out 2–3 weeks before Diwali for custom-branded bulk hampers so fresh batching and transit timing align smoothly.",
      },
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    shortName: "Pune",
    scope: "india",
    regionLabel: "Pune, Maharashtra",
    eyebrow: "Pune · Maharashtra",
    title: "Thin Gujarati Homemade Chikki Delivery in Pune",
    h1: "Thin-Rolled Ahmedabad Gud Chikki delivered to Pune.",
    metaDescription:
      "Order thin, crisp handmade chikki in Pune from GH Chikkis Ahmedabad. Seven pure jaggery & Amul cow ghee varieties — Groundnut, Dry Fruit, Til, Mamra & Daliya.",
    heroIntro:
      "For Pune households looking beyond thick commercial bars to thin-rolled, homemade Gujarati gud chikki cooked in Amul cow ghee, we dispatch small batches straight from Ahmedabad to Kothrud, Koregaon Park, Baner, and Hinjewadi.",
    localHighlight:
      "Light Daliya and Mamra varieties sit alongside rich Dry Fruit and classic Groundnut chikki for family jars and festive gifts.",
    deliveryMethod: "Express parcel delivery from Ahmedabad to Pune",
    leadTimeNote: "Typically 2–3 business days delivery after fresh kitchen dispatch.",
    climateStorageTip:
      "Store in dry airtight containers during monsoon months.",
    recommendedSlugs: ["groundnut-chikki", "daliya-chikki", "dry-fruit-chikki", "white-til-chikki"],
    neighborhoodsOrCities: ["Koregaon Park", "Kothrud", "Baner", "Aundh", "Viman Nagar", "Hinjewadi", "Camp"],
    keywords: ["chikki Pune delivery", "Gujarati handmade chikki Pune", "pure jaggery chikki Pune"],
    faqs: [
      {
        question: "How is GH Chikkis different from local Pune/Lonavala chikki?",
        answer:
          "We hand-roll small Ahmedabad family batches notably thinner using pure jaggery and Amul cow ghee without liquid glucose, giving a delicate, light snap.",
      },
      {
        question: "Can I order 500 g assortments across multiple varieties to Pune?",
        answer:
          "Yes — tell us the varieties and quantities you prefer and we confirm total and shipping before dispatch.",
      },
      {
        question: "Is Daliya Chikki available for Pune shipping?",
        answer:
          "Yes, Daliya Chikki travels very reliably and is popular with customers preferring lower sweetness.",
      },
      {
        question: "What payment options work for Pune orders?",
        answer:
          "Online UPI and bank transfers are accepted once your order is confirmed.",
      },
    ],
  },
  {
    slug: "international",
    name: "International / NRI",
    shortName: "Canada, UK, USA & NZ",
    scope: "international",
    regionLabel: "Canada, UK, USA, New Zealand & Worldwide",
    eyebrow: "Cross-Border Dispatch · Since 2025",
    title: "Handmade Indian Chikki Shipping to Canada, UK, USA & New Zealand",
    h1: "Authentic Ahmedabad Homemade Chikki for NRI Families Worldwide.",
    metaDescription:
      "GH Chikkis ships small-batch Indian handmade chikki to Canada, the United Kingdom, the United States, New Zealand, and select global destinations — or packs travel-ready bundles in Ahmedabad.",
    heroIntro:
      "Since 2025, GH Chikkis has crossed borders to reach families in Canada, the UK, the USA, and New Zealand. Order for select international dispatch or schedule extra-sealed luggage-ready packs when visiting Gujarat.",
    localHighlight:
      "Double-sealed in food-grade liners and rigid boxes to withstand long-haul flights and international courier handling.",
    deliveryMethod: "Select international express shipping or flight-ready packing for family pickup in India",
    leadTimeNote: "Allow extra lead time for customs documentation, fresh batching, and overseas transit.",
    climateStorageTip:
      "Once unpacked overseas, keep tightly sealed at dry room temperature — avoid freezing or damp kitchen corners.",
    recommendedSlugs: ["groundnut-chikki", "dry-fruit-chikki", "black-til-chikki", "daliya-chikki"],
    neighborhoodsOrCities: ["Toronto & Vancouver (Canada)", "London & Leicester (UK)", "New Jersey, Bay Area & Texas (USA)", "Auckland (New Zealand)"],
    keywords: [
      "Indian chikki shipping USA UK Canada New Zealand",
      "NRI handmade Gujarati chikki",
      "pure jaggery chikki export pack India",
    ],
    faqs: [
      {
        question: "Which countries have GH Chikkis already reached?",
        answer:
          "Since 2025 we have fulfilled orders for customers in Canada, the United Kingdom, the United States, and New Zealand.",
      },
      {
        question: "Which chikki varieties travel best internationally?",
        answer:
          "Groundnut, Dry Fruit, Black Til, White Til, and Daliya Chikkis travel best across long-haul flights due to their low moisture and firm snap.",
      },
      {
        question: "Can visiting NRIs pick up vacuum/moisture-sealed boxes in Ahmedabad for flight luggage?",
        answer:
          "Yes! Many NRI guests send an enquiry 5–7 days before flying out of Ahmedabad so we prepare freshly cut, luggage-safe travel packs.",
      },
      {
        question: "How are overseas shipping charges handled?",
        answer:
          "International courier rates depend on destination country and parcel weight; we quote exact shipping charges clearly before confirming your order.",
      },
    ],
  },
];

export const TYPE_GUIDES: ChikkiTypeGuide[] = [
  {
    slug: "jaggery-chikki",
    name: "Pure Jaggery (Gud) Chikki",
    shortLabel: "Pure Jaggery (Zero Refined Sugar)",
    eyebrow: "Ingredient Standard · Pure Gud",
    title: "Pure Jaggery (Gud) Chikki — No Refined Sugar, No Liquid Glucose",
    h1: "Pure Jaggery Chikki — zero refined white sugar, zero liquid glucose.",
    metaDescription:
      "Every GH Chikkis variety is handcrafted with pure jaggery (gud) and Amul cow ghee — never refined white sugar or commercial liquid glucose. Taste real Ahmedabad homemade chikki.",
    intro:
      "Commercial chikki often relies on liquid glucose or refined sugar for gloss and cheap bulk. At GH Chikkis, we cook only pure jaggery and Amul cow ghee to the exact crack stage by hand.",
    whyThisType:
      "Pure jaggery brings natural molasses warmth, trace minerals, and clean amber depth without artificial stickiness on the teeth.",
    recommendedSlugs: ["groundnut-chikki", "white-til-chikki", "black-til-chikki", "daliya-chikki", "dry-fruit-chikki", "coconut-chikki", "mamra-chikki"],
    recommendedPackaging: "250 g & 500 g family packs or custom kilogram tins",
    occasionTip: "Ideal for households replacing refined-sugar mithai with cleaner everyday traditional sweets.",
    keywords: ["pure jaggery chikki", "no sugar chikki Ahmedabad", "gud chikki without liquid glucose"],
    faqs: [
      {
        question: "Do ANY of your seven chikkis contain refined white sugar or liquid glucose?",
        answer:
          "No. All seven varieties are made solely with pure jaggery and Amul cow ghee, without added refined sugar or liquid glucose.",
      },
      {
        question: "Which pure jaggery chikki is the least sweet?",
        answer:
          "Mamra Chikki is barely sweet, while Black Til Chikki and Daliya Chikki keep sweetness quietly in the background.",
      },
      {
        question: "Does pure jaggery chikki soften faster in heat?",
        answer:
          "Because there are no artificial hardeners, pure jaggery should be stored in a cool, dry place away from sunlight and heat.",
      },
      {
        question: "Can I order a mixed pure-jaggery sampler box?",
        answer:
          "Yes — ask for a mixed multi-pack order via our enquiry form or WhatsApp.",
      },
    ],
  },
  {
    slug: "cow-ghee-chikki",
    name: "Amul Cow Ghee Chikki",
    shortLabel: "Pure Cow Ghee Crafted",
    eyebrow: "Gud Ki Mithaas · Ghee Ki Richness",
    title: "Pure Amul Cow Ghee Chikki — Homemade Ahmedabad Recipe",
    h1: "Handcrafted in Amul cow ghee for authentic warmth and clean melt.",
    metaDescription:
      "Taste handmade Gujarati chikki cooked with genuine Amul cow ghee and pure jaggery — never palm oil or vanaspati. Fresh small batches from Paldi, Ahmedabad.",
    intro:
      "'Gud ki mithaas, Ghee ki richness.' Adding genuine Amul cow ghee during the jaggery cook creates a clean aroma, rich mouthfeel, and golden sheen that oil-based commercial bars cannot replicate.",
    whyThisType:
      "Cow ghee tempers jaggery heat, prevents harsh bitterness, and leaves a clean home-kitchen finish.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "coconut-chikki", "white-til-chikki"],
    recommendedPackaging: "250 g, 500 g, or Signature Lotus Keepsake Box",
    occasionTip: "Our Dry Fruit and Coconut Chikkis showcase the warm aroma of cow ghee most prominently.",
    keywords: ["cow ghee chikki", "Amul ghee chikki Ahmedabad", "homemade ghee gud chikki"],
    faqs: [
      {
        question: "What ghee does GH Chikkis use?",
        answer:
          "We cook all our chikki varieties with Amul cow ghee alongside pure jaggery.",
      },
      {
        question: "Are GH Chikkis suitable for fasting (upvas / vrat) or satvik gifting?",
        answer:
          "Ask us directly before ordering for vrat needs — recipes vary by ingredient (e.g. Daliya contains wheat, Mamra contains puffed rice, while Groundnut, Til, Dry Fruit, and Coconut use seeds/nuts/coconut, jaggery, and cow ghee).",
      },
      {
        question: "Is there any palm oil or vanaspati in your chikki?",
        answer:
          "Never — our home-kitchen standard uses Amul cow ghee.",
      },
      {
        question: "How long does cow ghee chikki stay fresh?",
        answer:
          "Stored sealed in a cool, dry place away from moisture, sheets stay crisp and aromatic for weeks.",
      },
    ],
  },
  {
    slug: "uttarayan-makar-sankranti",
    name: "Uttarayan & Makar Sankranti Chikki",
    shortLabel: "Uttarayan & Sankranti Special",
    eyebrow: "Gujarat Winter Tradition · 14 January",
    title: "Uttarayan & Makar Sankranti Chikki — Til, Sing & Mamra in Ahmedabad",
    h1: "Uttarayan rooftop traditions: Sing, White Til, Black Til & Mamra Chikki.",
    metaDescription:
      "Celebrate Uttarayan and Makar Sankranti in Ahmedabad & Gujarat with handmade White Til, Black Til, Groundnut, and Mamra chikki cooked in pure jaggery and Amul cow ghee.",
    intro:
      "No Uttarayan terrace in Ahmedabad is complete without plates of crisp Sing Chikki, White & Black Til Chikki, and airy Mamra Chikki passed around between kite duels.",
    whyThisType:
      "Sesame seeds and jaggery naturally warm the body during January's winter breeze while pure cow ghee adds festive nourishment.",
    recommendedSlugs: ["white-til-chikki", "black-til-chikki", "groundnut-chikki", "mamra-chikki"],
    recommendedPackaging: "500 g rooftop share packs & multi-kg family bundles",
    occasionTip: "Enquire 1–2 weeks before January 14 to reserve freshly rolled Uttarayan batches.",
    keywords: ["Uttarayan chikki Ahmedabad", "Makar Sankranti til chikki Gujarat", "Kite festival chikki Ahmedabad"],
    faqs: [
      {
        question: "Which chikkis are must-haves for Uttarayan in Ahmedabad?",
        answer:
          "A classic rooftop platter combines Groundnut (Sing) Chikki, White Til Chikki, Black Til Chikki, and crisp Mamra Chikki.",
      },
      {
        question: "When should we place Uttarayan bulk orders?",
        answer:
          "Share your quantity in late December or early January so we reserve fresh kitchen batch slots ahead of January 14.",
      },
      {
        question: "Do you ship Uttarayan hampers to families outside Gujarat?",
        answer:
          "Yes — we ship Sankranti and Lohri assortments to Mumbai, Delhi NCR, Bengaluru, Pune, and across India.",
      },
      {
        question: "Can we buy a mixed Uttarayan box with all four traditional flavors?",
        answer:
          "Yes — specify your preferred mix in the enquiry form or WhatsApp and we will assemble it.",
      },
    ],
  },
  {
    slug: "diwali-festive-gifting",
    name: "Diwali & Festive Chikki Gifting",
    shortLabel: "Diwali & Keepsake Boxes",
    eyebrow: "Gift Atelier · Festive Edition",
    title: "Diwali Chikki Gift Boxes & Brass Diya Hampers — Ahmedabad & India",
    h1: "Bespoke Diwali Chikki Gift Chests with Hand-Fluted Brass Diyas.",
    metaDescription:
      "Curate luxury Diwali chikki gift boxes from GH Chikkis Ahmedabad: Royal Octagonal Sheesham Chests, gold-foil Signature Lotus Boxes & pure jaggery chikki assortments.",
    intro:
      "Replace short-lived sugary mithai with heirloom keepsake chests filled with seven pure-jaggery chikki varieties — pairing a solid fluted brass lotus diya with handcrafted crunch.",
    whyThisType:
      "Longer ambient shelf life than milk-based sweets, refined zero-glucose sweetness, and reusable Sheesham or lotus keepsake boxes.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "white-til-chikki", "coconut-chikki"],
    recommendedPackaging: "The Royal Octagonal Chest (800 g – 1 kg) & The Signature Lotus Box (500 g – 750 g)",
    occasionTip: "Preview every chest finish live inside The Gift Atelier on /gifting.",
    keywords: ["Diwali chikki gift box Ahmedabad", "luxury Diwali hampers Gujarat", "brass diya chikki box"],
    faqs: [
      {
        question: "What keepsake boxes are included in the Diwali Gift Atelier?",
        answer:
          "Choose from the hand-carved Royal Octagonal Sheesham Chest (Imperial Crimson or Sage Celadon) with a solid brass diya, the gold-foil Signature Lotus Box, or jewel lacquer tins.",
      },
      {
        question: "Why choose handmade chikki over traditional Diwali mithai?",
        answer:
          "Chikki stays fresh cleanly for weeks without refrigeration and is crafted with pure jaggery and Amul cow ghee rather than refined sugar.",
      },
      {
        question: "Can we customize the varieties inside each Diwali box?",
        answer:
          "Yes — use our interactive Gift Atelier on /gifting to pick your box and chikki assortment, then send your brief directly.",
      },
      {
        question: "Do you ship Diwali boxes pan-India?",
        answer:
          "Yes, every festive box ships with parchment dividers and shock-absorbent transit protection across India.",
      },
    ],
  },
  {
    slug: "corporate-gifting",
    name: "Corporate & Executive Gifting",
    shortLabel: "Corporate & Client Hampers",
    eyebrow: "B2B & Executive Atelier",
    title: "Corporate Chikki Gifting & Custom Branded Boxes — Ahmedabad & India",
    h1: "Memorable Corporate Gifting with Custom Belly Bands & Pure Craft.",
    metaDescription:
      "Partner with GH Chikkis Ahmedabad for corporate Diwali gifts, client onboarding hampers, and custom logo-branded keepsake chikki boxes delivered across Gujarat and India.",
    intro:
      "Stand out from generic dry-fruit jars with artisanal Ahmedabad chikki packaged in custom-branded belly bands, metallic foil stamping, wax-sealed ribbons, and bespoke greeting cards.",
    whyThisType:
      "Flexible MOQ planning, transparent per-order quoting, GST invoicing on request, and unified pan-India dispatch to client or employee addresses.",
    recommendedSlugs: ["dry-fruit-chikki", "groundnut-chikki", "daliya-chikki", "white-til-chikki"],
    recommendedPackaging: "Custom branded Royal Octagonal Chest, Lotus Box, or Peacock Teal Tin",
    occasionTip: "Ideal for Diwali, fiscal-year milestones, partner retreats, and GIFT City / Mumbai / Bengaluru client lists.",
    keywords: ["corporate gifting Ahmedabad", "custom branded Diwali hampers India", "corporate chikki gifts Gujarat"],
    faqs: [
      {
        question: "Can GH Chikkis add our company logo and custom greeting cards?",
        answer:
          "Yes — our Gift Atelier supports custom logo belly bands, metallic foil accents, satin ribbon colors, and printed calligraphy greeting inserts.",
      },
      {
        question: "Do you publish fixed corporate bulk pricing online?",
        answer:
          "We quote each corporate brief individually based on box count, selected chikki assortment, branding specifications, and delivery dates.",
      },
      {
        question: "Can you deliver to multiple employee or client addresses across India?",
        answer:
          "Yes, we coordinate bulk dispatch to single office locations or multi-city courier lists.",
      },
      {
        question: "How fresh are corporate gifting batches?",
        answer:
          "Once confirmed, every gifting batch is cooked and hand-cut in our Ahmedabad kitchen within 48 hours of dispatch.",
      },
    ],
  },
  {
    slug: "wedding-favors",
    name: "Wedding Favors & Trousseau Hampers",
    shortLabel: "Wedding Favors & Mithai",
    eyebrow: "Celebrations & Family Occasions",
    title: "Artisan Chikki Wedding Favours & Mithai Hampers in Gujarat",
    h1: "A considered Gujarati touch for wedding welcome hampers and favours.",
    metaDescription:
      "Curate custom handmade chikki wedding favours, room hampers, and Lotus satin-ribbon boxes for Gujarati weddings in Ahmedabad, Udaipur, Surat & pan-India.",
    intro:
      "Celebrate your wedding guests with authentic homemade Gujarati craft — from Blush Lotus Ribbon Boxes in hotel welcome hampers to gold-foil Dry Fruit & Coconut chikki favours.",
    whyThisType:
      "Travel-friendly for outstation wedding guests, individually parchment-wrapped, and completely free of artificial preservatives.",
    recommendedSlugs: ["dry-fruit-chikki", "coconut-chikki", "white-til-chikki", "groundnut-chikki"],
    recommendedPackaging: "Signature Blush Lotus Box with satin ribbon or custom 250 g favour packs",
    occasionTip: "Share your wedding date, city, and guest count early to lock kitchen production slots.",
    keywords: ["wedding mithai hampers Gujarat", "chikki wedding favors Ahmedabad", "destination wedding welcome hamper India"],
    faqs: [
      {
        question: "Are GH Chikkis boxes suited for hotel welcome hampers at destination weddings?",
        answer:
          "Yes — they require no refrigeration, pack flat and cleanly, and pair beautifully with floral welcome notes.",
      },
      {
        question: "Which varieties please mixed-age wedding guests most?",
        answer:
          "Dry Fruit Chikki for luxury gifting, Coconut Chikki for a soft home-sweet feel, and Groundnut or White Til for classic nostalgia.",
      },
      {
        question: "Can ribbon colors or greeting inserts match our wedding stationery?",
        answer:
          "Share your palette and brief early and we will confirm custom ribbon and insert options.",
      },
      {
        question: "What is the typical weight per guest room box?",
        answer:
          "Most wedding welcome hampers use 250 g, 500 g, or our 500–750 g Signature Lotus Box.",
      },
    ],
  },
  {
    slug: "winter-immunity",
    name: "Winter Wellness & Til Chikki",
    shortLabel: "Winter Til & Dry Fruit",
    eyebrow: "Seasonal Nourishment",
    title: "Winter Til & Dry Fruit Chikki — Calcium & Iron-Rich Traditional Bite",
    h1: "Traditional winter warmth: Calcium-rich Black & White Til, Dry Fruit & Gud.",
    metaDescription:
      "Stock up for Indian winters with handmade White Til, Black Til, Dry Fruit, and Groundnut chikkis rich in natural calcium, iron, antioxidants, and vitamin E.",
    intro:
      "Indian grandmothers always turned to sesame, nuts, pure jaggery, and cow ghee when winter arrived. Our til and dry-fruit varieties honor that seasonal wisdom in crisp, thin sheets.",
    whyThisType:
      "White and black sesame naturally bring calcium and iron; dry fruits and groundnuts carry protein, magnesium, and vitamin E.",
    recommendedSlugs: ["black-til-chikki", "white-til-chikki", "dry-fruit-chikki", "groundnut-chikki"],
    recommendedPackaging: "500 g winter pantry packs & combo assortments",
    occasionTip: "Keep a jar on the dining table for an effortless after-dinner winter bite.",
    keywords: ["winter til chikki India", "black til calcium chikki", "healthy winter jaggery chikki"],
    faqs: [
      {
        question: "Are nutritional highlights added artificially or naturally present?",
        answer:
          "All listed nutrients (such as calcium and iron in sesame, or protein and vitamin E in peanuts and dry fruits) occur naturally in the whole ingredients.",
      },
      {
        question: "Which variety is best if I want minimal sweetness for winter?",
        answer:
          "Black Til Chikki has an intense, earthy roast with sweetness kept subtly in the background.",
      },
      {
        question: "Do you make fresh batches throughout winter?",
        answer:
          "Yes — winter (November through February) is our peak kitchen season in Ahmedabad.",
      },
      {
        question: "Can elders eat your winter chikki comfortably?",
        answer:
          "Because our sheets are rolled thin and our Mamra and Coconut chikkis have lighter or softer textures, elders can pick gentler varieties easily.",
      },
    ],
  },
  {
    slug: "light-crispy-snacks",
    name: "Light & Crispy Tea-Time Chikki",
    shortLabel: "Light, Airy & Kid-Friendly",
    eyebrow: "Everyday Crunch",
    title: "Light & Crispy Chikki — Mamra, Daliya & White Til for Tea-Time & Kids",
    h1: "Airy, barely-sweet crunch for evening chai and school tiffins.",
    metaDescription:
      "Discover light, less-sweet homemade chikki: airy Mamra puffed-rice chikki, rustic Daliya chikki, and delicate White Til chikki rolled thin in Ahmedabad.",
    intro:
      "Not every craving calls for heavy nuts. Mamra (puffed rice), roasted Daliya (broken wheat), and delicate White Til give you satisfying snap with subtle sweetness and an airy bite.",
    whyThisType:
      "Nut-free by recipe (check batch allergens directly), low fat feel, gentle crunch for children, and effortless everyday snacking.",
    recommendedSlugs: ["mamra-chikki", "daliya-chikki", "white-til-chikki", "coconut-chikki"],
    recommendedPackaging: "250 g & 500 g family packs",
    occasionTip: "Ideal for school snack boxes, afternoon tea, and mindful late-evening bites.",
    keywords: ["mamra chikki Ahmedabad", "daliya chikki Gujarat", "light crispy chikki for kids"],
    faqs: [
      {
        question: "Which chikki is the lightest and least sweet?",
        answer:
          "Mamra Chikki is our airiest, barely-sweet variety with a melt-in-the-mouth puffed-rice crackle.",
      },
      {
        question: "Are Mamra, Daliya, and Til chikkis free of peanuts and tree nuts?",
        answer:
          "By recipe they do not include peanuts or tree nuts; however, all seven varieties are handcrafted in the same family kitchen, so always ask us before ordering if you have severe nut allergies.",
      },
      {
        question: "What does Daliya Chikki taste like?",
        answer:
          "It has a rustic, nutty-wheat flavor that is mellow and noticeably less sweet than traditional nut chikki.",
      },
      {
        question: "How should light Mamra Chikki be stored?",
        answer:
          "Reseal immediately after every serving in an airtight container so puffed rice stays crunchy.",
      },
    ],
  },
  {
    slug: "protein-peanut-chikki",
    name: "Protein-Rich Peanut & Daliya Chikki",
    shortLabel: "High-Protein & Roasted Crunch",
    eyebrow: "Whole-Food Energy",
    title: "Roasted Groundnut & Daliya Chikki — Natural Plant-Protein Bite",
    h1: "Slow-roasted groundnuts, dry fruits & daliya bound with pure gud.",
    metaDescription:
      "Fuel active days and travel with natural plant-protein chikki from GH Chikkis: slow-roasted Groundnut Chikki, Daliya Chikki, and Dry Fruit Chikki with zero refined sugar.",
    intro:
      "Before modern packaged protein bars, Indian kitchens paired roasted groundnuts, split grains, and pure jaggery for steady afternoon energy. Our thick-cut Groundnut, Daliya, and Dry Fruit varieties keep that tradition clean.",
    whyThisType:
      "Naturally carries plant protein, dietary fibre, vitamin E, magnesium, and iron without synthetic syrups or glucose.",
    recommendedSlugs: ["groundnut-chikki", "daliya-chikki", "dry-fruit-chikki"],
    recommendedPackaging: "500 g active pantry packs & custom multi-kg refills",
    occasionTip: "Keep desk-side or in gym and travel bags for a crisp pre-workout or evening pick-me-up.",
    keywords: ["protein peanut chikki India", "pure jaggery groundnut chikki", "daliya chikki protein"],
    faqs: [
      {
        question: "Why is handmade groundnut chikki better than commercial energy bars?",
        answer:
          "It uses just three honest ingredients — slow-roasted peanuts, pure jaggery, and Amul cow ghee — with zero refined sugar, glucose syrup, or emulsifiers.",
      },
      {
        question: "Do you sell macro-tested medical nutrition bars?",
        answer:
          "No — we are a home confectionery kitchen sharing honest ingredient facts; nothing on our site is medical or nutritional advice.",
      },
      {
        question: "Which chikki has the best mix of protein and lower sweetness?",
        answer:
          "Daliya Chikki and Groundnut Chikki both carry natural plant protein with mellow sweetness.",
      },
      {
        question: "Can I order 1 kg or 2 kg monthly refill packs?",
        answer:
          "Yes, specify your preferred weight in kilograms via our enquiry form.",
      },
    ],
  },
  {
    slug: "nri-travel-packs",
    name: "Travel & NRI Export Chikki Packs",
    shortLabel: "Flight & NRI Travel Packs",
    eyebrow: "Long-Haul & Global Reach",
    title: "Long-Shelf-Life Travel & NRI Gift Chikki Packs from Ahmedabad",
    h1: "Moisture-protected Ahmedabad chikki packed for flights & NRI families.",
    metaDescription:
      "Carry authentic Ahmedabad homemade chikki abroad or ship to family in Canada, UK, USA & New Zealand. Custom luggage-safe packing from GH Chikkis Paldi.",
    intro:
      "Whether flying out of Sardar Vallabhbhai Patel International Airport in Ahmedabad or sending a parcel of home to relatives abroad, we pack crisp, resilient varieties built for long transit.",
    whyThisType:
      "Dry-roasted nut and sesame sheets pack compactly without refrigeration, with protective butter-parchment layering and airtight bags.",
    recommendedSlugs: ["groundnut-chikki", "dry-fruit-chikki", "black-til-chikki", "daliya-chikki"],
    recommendedPackaging: "Travel-sealed 500 g packs or custom suitcase-friendly kg boxes",
    occasionTip: "Enquire 5–7 days before your Ahmedabad departure date for freshly cut luggage packs.",
    keywords: ["NRI chikki packing Ahmedabad", "carry chikki in flight luggage", "Indian chikki Canada UK USA NZ"],
    faqs: [
      {
        question: "Which varieties survive long international flights best?",
        answer:
          "Groundnut, Dry Fruit, Black Til, White Til, and Daliya Chikkis travel best because they are crisp, dense, and resilient when packed snugly.",
      },
      {
        question: "Can I collect suitcase-packed chikki right before flying out of Ahmedabad?",
        answer:
          "Yes — message us with your flight date and weight allowance and we will prepare fresh packs for collection in Paldi or Porter delivery to your Ahmedabad stay.",
      },
      {
        question: "Does GH Chikkis ship directly overseas?",
        answer:
          "We fulfill select international shipments (including Canada, the UK, the US, and New Zealand) with shipping charges quoted transparently upfront.",
      },
      {
        question: "How long does chikki stay fresh abroad?",
        answer:
          "Stored sealed in a cool, dry cupboard away from moisture, sheets stay fresh and crisp for weeks.",
      },
    ],
  },
];

export function getVarietyProfile(slug: string): VarietyGuideProfile | undefined {
  return VARIETY_PROFILES.find((item) => item.slug === slug);
}

export function getLocationGuide(slug: string): LocationGuide | undefined {
  return LOCATION_GUIDES.find((item) => item.slug === slug);
}

export function getTypeGuide(slug: string): ChikkiTypeGuide | undefined {
  return TYPE_GUIDES.find((item) => item.slug === slug);
}

export interface PersonalizerInput {
  locationSlug?: string;
  typeSlug?: string;
  texture?: ChikkiTextureKey | "any";
  nutFreeOnly?: boolean;
  query?: string;
}

export interface PersonalizedMatch {
  profile: VarietyGuideProfile;
  score: number;
  reasons: string[];
}

export function recommendChikkis(input: PersonalizerInput): PersonalizedMatch[] {
  const location = input.locationSlug ? getLocationGuide(input.locationSlug) : undefined;
  const typeGuide = input.typeSlug ? getTypeGuide(input.typeSlug) : undefined;
  const q = (input.query ?? "").trim().toLowerCase();

  const matches = VARIETY_PROFILES.filter((profile) => {
    if (input.nutFreeOnly && !profile.nutFree) return false;
    return true;
  }).map((profile) => {
    let score = 10 - profile.displayOrder * 0.1;
    const reasons: string[] = [];

    if (location) {
      const idx = location.recommendedSlugs.indexOf(profile.slug);
      if (idx !== -1) {
        score += 14 - idx * 2;
        reasons.push(`Popular in ${location.shortName}`);
      }
      if (location.scope === "international" && profile.travelResilient) {
        score += 6;
        reasons.push("Resilient for long transit");
      }
    }

    if (typeGuide) {
      const idx = typeGuide.recommendedSlugs.indexOf(profile.slug);
      if (idx !== -1) {
        score += 32 - idx * 4;
        reasons.push(`Matches ${typeGuide.shortLabel}`);
      } else if (profile.typeTags.includes(typeGuide.slug)) {
        score += 10;
      }
    }

    if (input.texture && input.texture !== "any" && profile.textureKey === input.texture) {
      score += 16;
      reasons.push(profile.crunchProfile);
    }

    if (q) {
      const haystack = [
        profile.name,
        profile.gujaratiName,
        ...profile.aliases,
        profile.defaultDescription,
        profile.defaultTastingNote,
        profile.defaultIngredients,
        profile.bestForSummary,
        ...profile.typeTags,
      ]
        .join(" ")
        .toLowerCase();
      const tokens = q.split(/\s+/).filter(Boolean);
      const hitCount = tokens.filter((token) => haystack.includes(token)).length;
      if (hitCount > 0) {
        score += hitCount * 20;
        reasons.push("Matches your search");
      } else {
        score -= 50;
      }
    }

    if (reasons.length === 0) {
      reasons.push(profile.bestForSummary);
    }

    return { profile, score, reasons: Array.from(new Set(reasons)).slice(0, 3) };
  });

  return matches
    .filter((entry) => (!q ? true : entry.score > 0))
    .sort((a, b) => b.score - a.score);
}

/** Merge live DB products over canonical guide defaults so fallback/enrichment stays accurate. */
export function buildFallbackProducts(nowIso: string): Product[] {
  return VARIETY_PROFILES.map((profile) => ({
    id: profile.slug,
    slug: profile.slug,
    name: profile.name,
    description: profile.defaultDescription,
    tastingNote: profile.defaultTastingNote,
    ingredients: profile.defaultIngredients,
    nutritionHighlights: profile.defaultNutritionHighlights,
    allergens: profile.allergensNote,
    ingredientsVerified: true,
    active: true,
    media: [],
    displayOrder: profile.displayOrder,
    packaging: [
      { id: `${profile.slug}-250`, label: "250 g", grams: 250, standardPricePaise: null },
      { id: `${profile.slug}-500`, label: "500 g", grams: 500, standardPricePaise: null },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  }));
}
