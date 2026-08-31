/**
 * Tokyo Destination Dataset
 * Curated list of iconic landmarks, cultural sanctuaries, vibrant districts, and hidden culinary spots.
 */
const TOKYO_PLACES = [
  {
    id: "senso-ji",
    name: "Senso-ji Temple",
    japaneseName: "浅草寺",
    category: "culture",
    categoryLabel: "Culture & Heritage",
    district: "Asakusa",
    metroStation: "Asakusa Station (G19/A18)",
    rating: 4.8,
    reviewsCount: 1420,
    reviews: [
      { author: "Kenji S.", rating: 5, comment: "Breathtaking in the early morning before the crowds arrive. The Nakamise shopping street is great for snacks." },
      { author: "Elena R.", rating: 4, comment: "Very crowded in the afternoon, but the incense burner rituals and architecture are unforgettable." }
    ],
    admission: 0,
    description: "Tokyo's oldest and most significant Buddhist temple, founded in 645 AD. Dedicated to Kannon, the Bodhisattva of Mercy, featuring the colossal Kaminarimon (Thunder Gate) lantern.",
    tags: ["Historic", "Photography", "Free Entry", "Spiritual"],
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    openingHours: "06:00 - 17:00 (Main Hall)",
    estimatedVisitTime: "1.5 hours"
  },
  {
    id: "shibuya-crossing",
    name: "Shibuya Scramble Crossing",
    japaneseName: "渋谷スクランブル交差点",
    category: "landmark",
    categoryLabel: "Iconic Landmarks",
    district: "Shibuya",
    metroStation: "Shibuya Station (JR/F16/G01/Z01)",
    rating: 4.7,
    reviewsCount: 2310,
    reviews: [
      { author: "Marcus V.", rating: 5, comment: "The sheer synchronized chaos of thousands crossing simultaneously under neon billboards is electrifying." },
      { author: "Aoi T.", rating: 4, comment: "Best viewed from the Shibuya Sky rooftop observatory right around sunset." }
    ],
    admission: 0,
    description: "The world's busiest pedestrian intersection where up to 3,000 people traverse in a single light change, framed by gigantic digital video screens and neon signs.",
    tags: ["Nightlife", "Iconic", "Free Entry", "City Lights"],
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80",
    openingHours: "Open 24 Hours",
    estimatedVisitTime: "45 mins"
  },
  {
    id: "teamlab-planets",
    name: "teamLab Planets",
    japaneseName: "チームラボプラネッツ",
    category: "culture",
    categoryLabel: "Art & Digital",
    district: "Toyosu",
    metroStation: "Shin-Toyosu Station (Yurikamome)",
    rating: 4.9,
    reviewsCount: 3120,
    reviews: [
      { author: "Sarah W.", rating: 5, comment: "Wading knee-deep in water with digital koi fish swimming around you is an absolute sensory masterpiece." },
      { author: "Liam D.", rating: 5, comment: "Book in advance! The crystal universe room alone is worth every yen." }
    ],
    admission: 3800,
    description: "An immersive body-immersive digital art museum where visitors walk barefoot through knee-deep water and interact with luminous projection-mapped flora, crystal infinity spaces, and floating gardens.",
    tags: ["Digital Art", "Sensory", "Family", "Instagrammable"],
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
    openingHours: "09:00 - 22:00",
    estimatedVisitTime: "2 hours"
  },
  {
    id: "tsukiji-outer-market",
    name: "Tsukiji Outer Market",
    japaneseName: "築地場外市場",
    category: "dining",
    categoryLabel: "Culinary & Street Food",
    district: "Tsukiji",
    metroStation: "Tsukiji Shijo Station (E18)",
    rating: 4.6,
    reviewsCount: 1840,
    reviews: [
      { author: "Hiroshi N.", rating: 5, comment: "Start at 8 AM for the freshest otoro sushi, grilled tamagoyaki skewers, and fresh sea urchin." },
      { author: "Chloe M.", rating: 4, comment: "Come hungry with cash on hand; many artisanal stall vendors do not take cards." }
    ],
    admission: 0,
    description: "A labyrinth of narrow alleys brimming with over 400 culinary stalls serving supreme grade sashimi, tamagoyaki, wagyu beef skewers, and specialized chef knives.",
    tags: ["Seafood", "Street Food", "Breakfast", "Historic"],
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    openingHours: "05:00 - 14:00 (Most stalls)",
    estimatedVisitTime: "2 hours"
  },
  {
    id: "meiji-jingu",
    name: "Meiji Jingu Shrine",
    japaneseName: "明治神宮",
    category: "culture",
    categoryLabel: "Culture & Heritage",
    district: "Harajuku",
    metroStation: "Harajuku Station (JR Yamanote) / Meiji-jingumae (C03/F15)",
    rating: 4.8,
    reviewsCount: 1650,
    reviews: [
      { author: "David K.", rating: 5, comment: "The peaceful 170-acre evergreen forest isolates you completely from the Harajuku youth hub outside." },
      { author: "Mika O.", rating: 4, comment: "Don't miss the enormous sake barrel wall (Kazaridaru) donated by wineries and breweries." }
    ],
    admission: 0,
    description: "Nestled within an expansive 170-acre forest composed of over 120,000 trees donated from across Japan, this serene Shinto shrine honors Emperor Meiji and Empress Shoken.",
    tags: ["Serene", "Forest", "Shinto", "Free Entry"],
    image: "https://images.unsplash.com/photo-1583083527882-4bee9aba2eea?auto=format&fit=crop&w=800&q=80",
    openingHours: "Sunrise to Sunset",
    estimatedVisitTime: "1.5 hours"
  },
  {
    id: "akihabara-electric-town",
    name: "Akihabara Electric Town",
    japaneseName: "秋葉原電気街",
    category: "landmark",
    categoryLabel: "Tech & Subculture",
    district: "Akihabara",
    metroStation: "Akihabara Station (JR/H16)",
    rating: 4.5,
    reviewsCount: 1980,
    reviews: [
      { author: "Alex G.", rating: 4, comment: "A paradise for retro gaming consoles, radio parts, anime figurines, and multi-story arcade centers." },
      { author: "Sora K.", rating: 4, comment: "Visit on Sundays when Chuo Dori street is closed to vehicle traffic for pedestrian strolls." }
    ],
    admission: 0,
    description: "The global epicenter of Japanese otaku culture, retro video gaming, electronics superstores like Yodobashi-Akiba, and vibrant retro arcades like Gigo and Radio Kaikan.",
    tags: ["Gaming", "Electronics", "Anime", "Shopping"],
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    openingHours: "10:00 - 21:00 (Store hours vary)",
    estimatedVisitTime: "3 hours"
  },
  {
    id: "yanaka-ginza",
    name: "Yanaka Ginza Shitamachi",
    japaneseName: "谷中銀座",
    category: "hidden",
    categoryLabel: "Hidden Gems",
    district: "Yanaka",
    metroStation: "Nippori Station (JR) / Sendagi (C15)",
    rating: 4.7,
    reviewsCount: 890,
    reviews: [
      { author: "Nora F.", rating: 5, comment: "Feels like stepping back into 1960s Showa-era Tokyo. Lovely resident cats and freshly fried croquettes." },
      { author: "Taiki B.", rating: 4, comment: "Sunset at Yuyake Dandan stairs is classic nostalgic Tokyo photography." }
    ],
    admission: 0,
    description: "A tranquil neighborhood that miraculously survived both the 1923 Great Kanto earthquake and WWII bombings, preserving old-world Tokyo charm, wooden storefronts, and local artisans.",
    tags: ["Old Tokyo", "Vintage", "Local Vibe", "Quiet"],
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    openingHours: "10:00 - 19:00",
    estimatedVisitTime: "2 hours"
  },
  {
    id: "omoide-yokocho",
    name: "Omoide Yokocho (Memory Lane)",
    japaneseName: "思い出横丁",
    category: "dining",
    categoryLabel: "Culinary & Street Food",
    district: "Shinjuku",
    metroStation: "Shinjuku Station (West Exit)",
    rating: 4.6,
    reviewsCount: 1540,
    reviews: [
      { author: "Julian P.", rating: 5, comment: "Tiny 6-seat counters, smoky yakitori grills, and cold draft beer under red lanterns." },
      { author: "Yumi H.", rating: 4, comment: "Cozy and authentic! Don't hesitate to sit right next to friendly salarymen after work." }
    ],
    admission: 0,
    description: "Atmospheric collection of narrow alleys packed with approximately 60 miniature izakayas serving skewered yakitori, simmered motshu, and highballs under glowing red lanterns.",
    tags: ["Izakaya", "Yakitori", "Nightlife", "Historic"],
    image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=800&q=80",
    openingHours: "17:00 - 24:00 (Varies)",
    estimatedVisitTime: "2 hours"
  },
  {
    id: "shinjuku-gyoen",
    name: "Shinjuku Gyoen National Garden",
    japaneseName: "新宿御苑",
    category: "culture",
    categoryLabel: "Nature & Parks",
    district: "Shinjuku",
    metroStation: "Shinjuku-gyoenmae Station (M10)",
    rating: 4.8,
    reviewsCount: 2200,
    reviews: [
      { author: "Emily T.", rating: 5, comment: "Sprawling traditional Japanese gardens, French formal gardens, and tranquil greenhouse pavilions." },
      { author: "Daiki S.", rating: 4, comment: "Alcohol is strictly prohibited, which keeps the park peaceful and exceptionally clean." }
    ],
    admission: 500,
    description: "One of Tokyo's largest imperial parks blending Japanese traditional landscaping with English landscape and French formal gardens, framed by Shinjuku's dramatic skyscrapers.",
    tags: ["Gardens", "Cherry Blossom", "Peaceful", "Nature"],
    image: "https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80",
    openingHours: "09:00 - 17:30 (Closed Mondays)",
    estimatedVisitTime: "2.5 hours"
  },
  {
    id: "shimokitazawa",
    name: "Shimokitazawa Vintage District",
    japaneseName: "下北沢",
    category: "hidden",
    categoryLabel: "Hidden Gems",
    district: "Setagaya",
    metroStation: "Shimokitazawa Station (Keio Inokashira / Odakyu)",
    rating: 4.7,
    reviewsCount: 1120,
    reviews: [
      { author: "Camille L.", rating: 5, comment: "Incredible curated vintage clothing shops, indie vinyl record stores, and exceptional pour-over cafes." },
      { author: "Rin M.", rating: 4, comment: "Relaxed bohemian counter-culture vibe compared to flashy Shibuya or Ginza." }
    ],
    admission: 0,
    description: "Tokyo's bohemian indie quarter, renowned for winding pedestrian lanes filled with secondhand clothing boutiques, vinyl record shops, live music houses, and specialty curry spots.",
    tags: ["Bohemian", "Vintage", "Music", "Coffee"],
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    openingHours: "11:00 - 20:00",
    estimatedVisitTime: "3 hours"
  },
  {
    id: "roppongi-hills-mori-tower",
    name: "Roppongi Hills Mori Tower & Museum",
    japaneseName: "六本木ヒルズ森タワー",
    category: "landmark",
    categoryLabel: "Iconic Landmarks",
    district: "Roppongi",
    metroStation: "Roppongi Station (H04/E23)",
    rating: 4.7,
    reviewsCount: 1750,
    reviews: [
      { author: "Patrick J.", rating: 5, comment: "Unbeatable 360-degree night vista of Tokyo Tower illuminated in warm amber." },
      { author: "Sayaka K.", rating: 4, comment: "The Mori Art Museum on the 53rd floor consistently hosts world-class contemporary exhibitions." }
    ],
    admission: 2000,
    description: "A 54-story skyscraper featuring the Tokyo City View observation deck with panoramic views of Tokyo Tower and Mount Fuji, alongside the acclaimed contemporary Mori Art Museum.",
    tags: ["Skyline", "Contemporary Art", "Night View", "Architecture"],
    image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80",
    openingHours: "10:00 - 22:00",
    estimatedVisitTime: "2 hours"
  },
  {
    id: "nakano-broadway",
    name: "Nakano Broadway Subculture Complex",
    japaneseName: "中野ブロードウェイ",
    category: "hidden",
    categoryLabel: "Hidden Gems",
    district: "Nakano",
    metroStation: "Nakano Station (JR Chuo / Tozai)",
    rating: 4.6,
    reviewsCount: 1340,
    reviews: [
      { author: "Thomas H.", rating: 5, comment: "Dozens of specialized Mandarake shops offering rare vintage toys, animation cels, and luxury watches." },
      { author: "Haruto Y.", rating: 4, comment: "Try the 8-layered soft serve ice cream at Daily Chico in the basement floor!" }
    ],
    admission: 0,
    description: "A four-story multi-level complex packed with rare vintage manga, collector toys, animation production art, luxury timepieces, and retro Japanese pop culture artifacts.",
    tags: ["Retro", "Collectibles", "Vintage Toys", "Indoor"],
    image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80",
    openingHours: "11:00 - 20:00",
    estimatedVisitTime: "2 hours"
  }
];

// Budget options
const TRANSIT_PASSES = [
  { id: "metro-24h", name: "Tokyo Subway 24-Hour Pass", price: 800 },
  { id: "metro-48h", name: "Tokyo Subway 48-Hour Pass", price: 1200 },
  { id: "metro-72h", name: "Tokyo Subway 72-Hour Pass", price: 1500 },
  { id: "jr-tokunai", name: "JR 1-Day Tokunai Pass", price: 760 },
  { id: "suica-custom", name: "Suica / Pasmo IC Card Credit", price: 2000 }
];

const ACCOMMODATION_TIERS = [
  { id: "capsule", name: "Capsule Pod Hotel", pricePerNight: 4500 },
  { id: "business", name: "Standard City Business Hotel", pricePerNight: 11000 },
  { id: "boutique", name: "Boutique Ryokan / Design Hotel", pricePerNight: 26000 },
  { id: "luxury", name: "5-Star High-Rise Luxury", pricePerNight: 55000 }
];
