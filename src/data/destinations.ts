import type { Destination } from "@/types";

export const DESTINATIONS: Destination[] = [
  {
    slug: "srinagar",
    name: "Srinagar",
    region: "Central Kashmir",
    district: "Srinagar",
    tagline: "Lakeside heritage, historic gardens, and the welcoming heart of Kashmir.",
    summary:
      "The summer capital of Jammu and Kashmir, anchored by Dal and Nigeen lakes, terraced Mughal gardens, old-city craft bazaars, and Sheikh ul-Alam International Airport.",
    introduction:
      "Set at roughly 1,585 metres along the Jhelum River, Srinagar is where most Kashmir journeys begin and end. Beyond its lakeside boulevards, the city pairs seventeenth-century Mughal garden architecture with living Kashmiri craft traditions—paper-mâché workshops, walnut woodcarving, and hand-loomed Pashmina—making it an ideal base for gentle cultural exploration before heading into the surrounding alpine valleys.",
    altitudeMeters: 1585,
    distanceFromSrinagarKm: 0,
    driveDurationText: "Airport to city centre: approx. 25–45 minutes depending on traffic and security checks",
    coordinates: { lat: 34.0837, lng: 74.7973 },
    image: "/images/destinations/srinagar.webp",
    imageAlt: "Dal Lake and the Zabarwan mountain backdrop in Srinagar, Kashmir",
    bestTimeToVisit: "March to November for gardens and lakes; December to February for crisp winter calm",
    bestMonths: ["March", "April", "May", "June", "September", "October", "November"],
    seasonalNotes: {
      spring: "Almond blooms at Badamwari and peak Tulip Garden displays (typically late March to April, subject to weather).",
      summer: "Warm daytime sun (22°C–30°C) with cool lakeside evenings and full access to mountain excursions.",
      autumn: "Golden and crimson Chinar foliage across Naseem Bagh, Nishat, and Shalimar from October to mid-November.",
      winter: "Quiet lakeside mornings, snow dustings on surrounding Zabarwan ridges, and heated heritage stays.",
    },
    attractions: [
      { name: "Dal & Nigeen Lakes", description: "Mirror-like urban lakes known for cedarwood houseboats, shikara cruises, and morning vegetable markets." },
      { name: "Shankaracharya Temple", description: "Hilltop stone shrine overlooking Srinagar basin and Dal Lake (strict security check; cameras/phones restricted inside)." },
      { name: "Hazratbal & Jamia Masjid", description: "Revered lakeside shrine and historic wooden mosque featuring 378 deodar pillars in Nowhatta." },
      { name: "Indira Gandhi Memorial Tulip Garden", description: "Asia's largest terraced tulip garden at the foothills of the Zabarwan range, open briefly each spring." },
    ],
    thingsToDo: [
      "Sunrise shikara glide through floating lotus beds and morning vegetable boats",
      "Guided heritage walk through Old City bazaars and Shah Hamdan shrine",
      "Afternoon tea in Chinar-shaded Mughal terraced gardens",
      "Curated craft studio visit with local Kashmiri artisans",
    ],
    howToReach: {
      byAir: "Sheikh ul-Alam International Airport (SXR) sits in Humhama, roughly 12 km from Lal Chowk and minutes from the Yaari Holidays office.",
      byRail: "Connected via Banihal–Baramulla railway to Nowgam (Srinagar) station; Katra–Banihal broad-gauge sections connect to the wider Indian rail network (verify current direct train schedules before booking).",
      byRoad: "Accessible via NH-44 from Jammu (approx. 245–270 km; 6–8 hours depending on highway traffic and weather advisories).",
    },
    accommodationGuidance:
      "Choose between Boulevard Road hotels for promenade convenience, Nigeen Lake houseboats for quiet serenity, or boutique stays near Rajbagh and Gupt Ganga.",
    localTips: [
      "Allow extra buffer time when travelling to Srinagar Airport due to outer perimeter security checks.",
      "Pre-paid / post-paid SIM cards: note that out-of-state prepaid SIMs do not work in Jammu & Kashmir; carry a postpaid connection.",
      "Check official Tulip Garden bloom dates in late March–April before planning around the festival.",
    ],
    permitsAndAccess:
      "No special permit required for Srinagar city. Carry valid government photo ID for hotel check-ins and airport approach.",
    accessibilityNotes:
      "Boulevard Road, major hotels, and lower terraces of Mughal gardens are flat and accessible; Shankaracharya Temple involves steep steps.",
    nearbySlugs: ["dal-lake", "nigeen-lake", "mughal-gardens", "dachigam"],
    faqs: [
      {
        question: "How far is the Yaari Holidays office from Srinagar Airport?",
        answer: "Our Humhama head office is located near Srinagar International Airport (coordinates 34.032953, 74.741196), making arrival meet-and-greet transfers straightforward.",
      },
      {
        question: "Do prepaid mobile SIM cards work in Srinagar?",
        answer: "No. Under regional telecom regulations, prepaid SIM cards issued outside Jammu & Kashmir do not latch onto local networks. Bring a postpaid SIM or arrange a local connection with valid KYC.",
      },
    ],
  },
  {
    slug: "dal-lake",
    name: "Dal Lake",
    region: "Central Kashmir",
    district: "Srinagar",
    tagline: "Iconic cedarwood houseboats, floating gardens, and unhurried shikara mornings.",
    summary:
      "Srinagar's signature urban lake framed by the Zabarwan hills, celebrated for historic carved-walnut houseboats, Char Chinar island, and tranquil shikara waterways.",
    introduction:
      "Often described as the jewel in Srinagar's crown, Dal Lake is far more than a scenic postcard—it is a living water-borne neighbourhood of vegetable growers, flower sellers, artisans, and century-old cedarwood houseboats. Experiencing the lake at dawn, before daytime boat traffic builds, reveals mist drifting off the Zabarwan slopes and quiet reflections across the interior canals.",
    altitudeMeters: 1583,
    distanceFromSrinagarKm: 4,
    driveDurationText: "Approx. 25–40 minutes from Srinagar Airport to Boulevard Road ghats",
    coordinates: { lat: 34.1106, lng: 74.8683 },
    image: "/images/destinations/dal-lake.webp",
    imageAlt: "Traditional shikaras gliding on calm waters of Dal Lake in Srinagar",
    bestTimeToVisit: "April to October for warm reflections and lotus blooms; winter offers crisp solitude",
    bestMonths: ["April", "May", "June", "July", "August", "September", "October"],
    seasonalNotes: {
      spring: "Fresh willow buds along interior canals and clear snow-dusted peaks behind the lake.",
      summer: "Pink water lilies bloom in interior backwaters (typically July–August); breezy evenings.",
      autumn: "Deep golden Chinar reflections on Char Chinar island and mellow afternoon light.",
      winter: "Portions of shallow canals may frost over in severe cold; houseboats use traditional bukhari or electric heating.",
    },
    attractions: [
      { name: "Char Chinar (Ropa Lank)", description: "Small lake island shaded by four Chinar trees, ideal for golden-hour photography." },
      { name: "Floating Vegetable Market", description: "Early-morning wholesale boat market near Karapora where growers trade fresh produce between 5:30 AM and 7:30 AM." },
      { name: "Nehru Park & Boulevard Ghat", description: "Classic boarding point for sunset shikara rides facing the Zabarwan range." },
    ],
    thingsToDo: [
      "Stay one night aboard a heritage cedarwood houseboat with private verandah",
      "Take a 2-hour sunrise shikara loop through quiet interior backwaters",
      "Watch sunset light turn the Zabarwan ridge amber from Char Chinar",
    ],
    howToReach: {
      byAir: "Approx. 15–18 km from Srinagar Airport (30–45 minutes depending on city traffic).",
      byRail: "Approx. 16 km from Srinagar (Nowgam) railway station.",
      byRoad: "Directly accessible along Boulevard Road and Foreshore Road in Srinagar.",
    },
    accommodationGuidance:
      "Heritage houseboats are categorised from Standard to Deluxe and Super Deluxe. Confirm heating arrangements if visiting between November and March.",
    localTips: [
      "Agree on standard shikara ride duration and route at official ghat rate boards before boarding.",
      "Early morning (6:00 AM–8:00 AM) offers the calmest water and best light without midday crowds.",
      "Be selective when browsing floating craft boats; visit established workshops on shore for major purchases.",
    ],
    permitsAndAccess: "Public waterfront with no special entry permits.",
    accessibilityNotes:
      "Stepping from wooden ghats into shikaras and houseboats requires a short step down; lakeside Boulevard promenades are level.",
    nearbySlugs: ["srinagar", "nigeen-lake", "mughal-gardens"],
    faqs: [
      {
        question: "Should we stay on Dal Lake or Nigeen Lake?",
        answer: "Dal Lake offers lively scenery and easy access to Boulevard Road, while Nigeen Lake is quieter and more secluded. We often recommend one night on a houseboat paired with a shore hotel.",
      },
    ],
  },
  {
    slug: "nigeen-lake",
    name: "Nigeen Lake",
    region: "Central Kashmir",
    district: "Srinagar",
    tagline: "Srinagar's tranquil sister lake known for serene houseboats and clear waters.",
    summary:
      "Connected to Dal Lake via a narrow causeway near Hazratbal, Nigeen Lake offers a peaceful, less-crowded setting prized by travellers seeking quiet houseboat stays.",
    introduction:
      "Tucked beside Hari Parbat hill and lined with weeping willows and poplars, Nigeen Lake shares Dal Lake's heritage houseboat culture in a markedly calmer setting. With fewer commercial hawker boats and a spacious waterscape, Nigeen is favoured by honeymooners, writers, and families who want unhurried evenings overlooking mirrored water.",
    altitudeMeters: 1584,
    distanceFromSrinagarKm: 7,
    driveDurationText: "Approx. 35–45 minutes from Srinagar Airport",
    coordinates: { lat: 34.1185, lng: 74.8322 },
    image: "/images/destinations/nigeen-lake.webp",
    imageAlt: "Peaceful waters and wooden houseboats on Nigeen Lake, Srinagar",
    bestTimeToVisit: "March to November for serene lakeside stays",
    bestMonths: ["March", "April", "May", "June", "September", "October", "November"],
    seasonalNotes: {
      spring: "Quiet willow-fringed canals and comfortable daytime temperatures.",
      summer: "Cool lake breezes and peaceful sunset shikara paddles.",
      autumn: "Reflective golden Chinar trees near nearby Naseem Bagh.",
      winter: "Crisp mist over the water and quiet heritage hospitality.",
    },
    attractions: [
      { name: "Nigeen Club & Waterfront", description: "Calm lakeside promenade with views toward Hari Parbat Fort." },
      { name: "Hazratbal & Naseem Bagh", description: "Just minutes away on foot or by shikara, shaded by ancient Chinar groves." },
    ],
    thingsToDo: [
      "Unwind on a luxury houseboat deck away from bustling main ghats",
      "Take a quiet evening shikara ride linking Nigeen and Khushal Sar channels",
      "Walk through Naseem Bagh's historic Chinar park",
    ],
    howToReach: {
      byAir: "Approx. 19 km from Srinagar International Airport.",
      byRail: "Approx. 17 km from Srinagar railway station.",
      byRoad: "Reached via Rainawari or Hazratbal road in northern Srinagar.",
    },
    accommodationGuidance:
      "Home to some of Srinagar's finest quiet heritage houseboats and boutique lakeside guesthouses.",
    localTips: [
      "Ideal for guests who prefer reading on a houseboat deck over busy bazaar energy.",
      "Pair a Nigeen stay with morning excursions to Old Srinagar and Hazratbal.",
    ],
    permitsAndAccess: "No permits required.",
    accessibilityNotes: "Boarding a houseboat involves stepping across a narrow wooden plank or short shikara transfer.",
    nearbySlugs: ["srinagar", "dal-lake", "mughal-gardens"],
    faqs: [
      {
        question: "Is Nigeen Lake connected to Dal Lake?",
        answer: "Yes, Nigeen connects to Dal Lake through a narrow channel under the Ashaibagh bridge, allowing scenic shikara rides between both lakes.",
      },
    ],
  },
  {
    slug: "mughal-gardens",
    name: "Mughal Gardens",
    region: "Central Kashmir",
    district: "Srinagar",
    tagline: "Terraced Persian-style gardens framed by Chinar groves and mountain springs.",
    summary:
      "A historic chain of royal lakeside gardens—Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Pari Mahal—arranged in rising stone terraces overlooking Dal Lake.",
    introduction:
      "Built during the reigns of Emperors Jahangir and Shah Jahan, Srinagar's Mughal Gardens exemplify classic Charbagh geometry: tiered lawns, central water channels fed by mountain springs, carved stone pavilions, and centuries-old Chinar trees. Visiting them sequentially along Foreshore and Boulevard Road paints an unforgettable architectural portrait of seventeenth-century Kashmir.",
    altitudeMeters: 1615,
    distanceFromSrinagarKm: 11,
    driveDurationText: "Approx. 25–45 minutes along Dal Lake Boulevard depending on traffic",
    coordinates: { lat: 34.1246, lng: 74.8805 },
    image: "/images/destinations/mughal-gardens.webp",
    imageAlt: "Terraced lawns, fountains, and Chinar trees at Nishat Bagh Mughal Garden",
    bestTimeToVisit: "April to October (Spring tulips/roses & Autumn Chinar colours)",
    bestMonths: ["April", "May", "June", "September", "October", "November"],
    seasonalNotes: {
      spring: "Bursting flowerbeds, lilac shrubs, and adjacent Tulip Garden bloom in April.",
      summer: "Shaded Chinar terraces and cool fountain mist provide afternoon relief.",
      autumn: "Signature flame-red and amber Chinar leaves carpet the stone paths.",
      winter: "Quiet bare-branched architecture with crisp views over Dal Lake; fountains usually dry.",
    },
    attractions: [
      { name: "Nishat Bagh", description: "12-terrace 'Garden of Joy' offering wide panoramic views straight across Dal Lake." },
      { name: "Shalimar Bagh", description: "Emperor Jahangir's four-terrace 'Abode of Love' featuring the black marble Diwan-e-Khas pavilion." },
      { name: "Chashme Shahi", description: "Compact terraced garden built around a cool natural mountain spring." },
      { name: "Pari Mahal", description: "Seven-terraced stone observatory and monument perched high above Dal Lake." },
    ],
    thingsToDo: [
      "Morning loop starting at Pari Mahal and Chashme Shahi before midday crowds",
      "Stroll Nishat and Shalimar terraces beneath 400-year-old Chinar trees",
      "Combine with Dachigam Wildlife Sanctuary nearby on open days",
    ],
    howToReach: {
      byAir: "Approx. 22–26 km from Srinagar Airport along Boulevard Road.",
      byRail: "Approx. 20 km from Nowgam station.",
      byRoad: "Easily covered in a half-day private cab circuit from any Srinagar hotel.",
    },
    accommodationGuidance: "Stay along Boulevard Road, Brein, or Nishat for walkable morning access to the gardens.",
    localTips: [
      "Visit Pari Mahal near late afternoon for sweeping sunset vistas over Dal Lake.",
      "Entry tickets are nominal and paid per garden at official counters.",
    ],
    permitsAndAccess: "Public heritage gardens open daily during daylight hours; modest entry fees apply.",
    accessibilityNotes: "Upper terraces involve stone staircases; lower terraces of Nishat and Shalimar are accessible via ramps or level walkways.",
    nearbySlugs: ["dal-lake", "srinagar", "dachigam"],
    faqs: [
      {
        question: "How long does it take to see all the Mughal Gardens?",
        answer: "Allow 3 to 4 hours for a relaxed circuit covering Pari Mahal, Chashme Shahi, Nishat Bagh, and Shalimar Bagh.",
      },
    ],
  },
  {
    slug: "gulmarg",
    name: "Gulmarg",
    region: "North-West Kashmir",
    district: "Baramulla",
    tagline: "High-altitude alpine meadow, winter snowfields, and the Gulmarg Gondola.",
    summary:
      "At ~2,650 metres in the Pir Panjal range, Gulmarg is Kashmir's premier hill station for Gondola cable car ascents to Apharwat Peak, summer golf meadows, and winter snow sports.",
    introduction:
      "Known historically as 'Meadow of Flowers', Gulmarg transforms dramatically with the seasons—lush wildflower pastures in summer give way to deep powdery snowscapes in winter. Its flagship experience, the two-stage Gulmarg Gondola operated by the Jammu & Kashmir Cable Car Corporation (JKCCC), lifts travellers from pine-rimmed bowls to nearly 3,980 metres at Apharwat Peak.",
    altitudeMeters: 2650,
    distanceFromSrinagarKm: 52,
    driveDurationText: "Approx. 1.5–2.5 hours from Srinagar via Tangmarg depending on snow and road traffic",
    coordinates: { lat: 34.0484, lng: 74.3805 },
    image: "/images/destinations/gulmarg.webp",
    imageAlt: "Gulmarg Gondola rising above pine forests and snowy slopes in Kashmir",
    bestTimeToVisit: "Year-round: Dec–Mar for snow & skiing; Apr–Jun & Sep–Oct for green meadows and clear peak views",
    bestMonths: ["January", "February", "March", "April", "May", "June", "September", "October", "December"],
    seasonalNotes: {
      spring: "Melting snowlines reveal early wildflowers; Phase 2 often retains snow into April–May.",
      summer: "Cool 15°C–22°C days ideal for gentle meadow walks, golf views, and clear Gondola panoramas.",
      autumn: "Crisp golden light across pine slopes and quieter trails before winter snowfall.",
      winter: "Peak snow season (Jan–Feb). Anti-skid snow chains are mandatory beyond Tangmarg during heavy snow; snowfall is never guaranteed on specific dates.",
    },
    attractions: [
      { name: "Gulmarg Gondola Phase 1 & 2", description: "Ropeway to Kongdoori (~3,050 m) and Apharwat (~3,980 m). Closed every 2nd & 4th Monday for routine maintenance." },
      { name: "St. Mary's Church & Maharani Temple", description: "Historic stone landmarks nestled within the central meadow loop." },
      { name: "Gulmarg Golf Course & Strawberry Valley", description: "High-altitude 18-hole golf course and quiet pine-fringed picnic clearings." },
    ],
    thingsToDo: [
      "Ride Gondola Phase 1 (Kongdoori) and Phase 2 (Apharwat) with early morning slots",
      "Walk the 5 km circular Outer Circular Walk through tall deodar and pine forests",
      "Book certified ski instruction or beginner snow activities in winter",
    ],
    howToReach: {
      byAir: "Approx. 58 km from Srinagar Airport (1.5–2.5 hours via Narbal and Tangmarg).",
      byRail: "Nearest railhead is Srinagar (Nowgam) or Baramulla.",
      byRoad: "Well-paved mountain highway up to Tangmarg, followed by a 12 km forested climb to Gulmarg. In winter snow, 4x4 snow-chained vehicles from Tangmarg are required by traffic police.",
    },
    accommodationGuidance:
      "Limited luxury and heritage resorts sit right on the snow bowl; booking well ahead for Dec–Feb and May–Jun is strongly advised.",
    localTips: [
      "Book Gondola tickets strictly online via the official JKCCC portal (jammukashmircablecar.com) well in advance; Phase 2 requires a Phase 1 Transaction ID.",
      "Gondola Phase 2 is weather-dependent and may close temporarily in high winds.",
      "In heavy winter snow, private sedans stop at Tangmarg and switch to 4x4 chained local taxis.",
    ],
    permitsAndAccess:
      "No inner-line permit required. Note JKCCC Gondola maintenance closures (2nd and 4th Monday of every month) and winter Tangmarg snow-chain traffic advisories.",
    accessibilityNotes:
      "Gondola cabins accommodate boarding at base stations, though walking at Apharwat (~3,980 m) involves uneven snow/rocky terrain and high altitude.",
    nearbySlugs: ["tangmarg", "doodhpathri", "srinagar"],
    faqs: [
      {
        question: "How do I book Gulmarg Gondola tickets safely?",
        answer: "Tickets should be booked directly on the official Jammu & Kashmir Cable Car Corporation website (jammukashmircablecar.com). Book Phase 1 first, then use its transaction ID to book Phase 2 for the same date.",
      },
      {
        question: "When is the Gulmarg Gondola closed?",
        answer: "Routine maintenance closures occur on the 2nd and 4th Monday of each month, and Phase 2 operations can pause temporarily during high winds or poor visibility.",
      },
    ],
  },
  {
    slug: "pahalgam",
    name: "Pahalgam",
    region: "South Kashmir",
    district: "Anantnag",
    tagline: "Confluence of rushing glacial rivers, pine valleys, and tranquil mountain lodges.",
    summary:
      "At ~2,130 metres where the Lidder and Sheshnag streams meet, Pahalgam is Kashmir's finest riverside valley retreat and gateway to Aru, Betaab, and Chandanwari.",
    introduction:
      "Surrounded by dense spruce and fir forests and bisected by the crystal-clear Lidder River, Pahalgam sets a gentler, unhurried rhythm than high-altitude hill stations. Whether sipping morning kahwa beside rushing glacier water, exploring Aru and Betaab valleys by local union cab, or walking the pine trails above town, Pahalgam deserves at least two nights.",
    altitudeMeters: 2130,
    distanceFromSrinagarKm: 92,
    driveDurationText: "Approx. 2.5–3 hours from Srinagar via Pampore saffron fields and Avantipura ruins",
    coordinates: { lat: 34.0161, lng: 75.315 },
    image: "/images/destinations/pahalgam.webp",
    imageAlt: "Lidder River flowing past pine-covered mountains in Pahalgam, Kashmir",
    bestTimeToVisit: "March to November for greenery and river walks; December to February for snow scenery",
    bestMonths: ["March", "April", "May", "June", "July", "August", "September", "October", "November"],
    seasonalNotes: {
      spring: "Swelling glacial waters, crisp morning air, and blooming apple orchards along the approach road.",
      summer: "Lush meadows (18°C–26°C) ideal for family picnics, river rafting (seasonal), and pony trails.",
      autumn: "Golden willows and Chinar trees lining the Lidder valley floor.",
      winter: "Quiet snow-dusted pine resorts; interior roads to Chandanwari often close due to snow.",
    },
    attractions: [
      { name: "Lidder River & Riverside Parks", description: "Cold mountain river running right through town, ideal for walks and riverside retreats." },
      { name: "Avantipura & Pampore En Route", description: "9th-century stone temple ruins and seasonal autumn saffron fields along the Srinagar–Pahalgam highway." },
      { name: "Baisaran & Aru–Betaab–Chandanwari Circuit", description: "Surrounding high meadows and valleys reachable via local pony trails or Pahalgam union cabs." },
    ],
    thingsToDo: [
      "Hire a local Pahalgam union cab for the Aru, Betaab, and Chandanwari circuit",
      "Enjoy riverside walks and local trout dining",
      "Visit Pampore saffron fields (harvest peak late October–November) en route",
    ],
    howToReach: {
      byAir: "Approx. 95 km from Srinagar Airport (2.5–3 hours via NH-44 and Khanabal).",
      byRail: "Approx. 45 km from Anantnag railway station or 90 km from Srinagar.",
      byRoad: "Smooth highway to Pahalgam town. Outside tourist cabs must park in town; inner side-valleys (Aru, Betaab, Chandanwari) require local Pahalgam Union cabs.",
    },
    accommodationGuidance:
      "Riverside properties along Rafting Point, Laripora, and Aru Road provide the most peaceful settings.",
    localTips: [
      "Factor in the Pahalgam Taxi Union rule: Srinagar cabs cannot enter Aru, Betaab, or Chandanwari; budget separately for an official union cab at fixed stand rates.",
      "During peak Amarnath Yatra months (typically June–August), traffic timings and convoy windows apply along the highway—plan early starts.",
    ],
    permitsAndAccess:
      "No permit for Pahalgam town. Local union cab mandatory for ABC circuit; seasonal Yatra traffic advisories apply in summer.",
    accessibilityNotes:
      "Main town market, riverside parks, and Betaab Valley paved paths are family-friendly; Baisaran meadow requires uphill pony/foot tracks.",
    nearbySlugs: ["aru-valley", "betaab-valley", "verinag", "kokernag"],
    faqs: [
      {
        question: "Why can't our Srinagar cab take us to Aru and Betaab Valley?",
        answer: "Under local Pahalgam Taxi Union regulations, outside commercial vehicles drop guests in Pahalgam town and local union taxis operate the Aru–Betaab–Chandanwari routes at fixed official stand rates.",
      },
    ],
  },
  {
    slug: "aru-valley",
    name: "Aru Valley",
    region: "South Kashmir",
    district: "Anantnag",
    tagline: "Serene alpine hamlet, pine-framed meadows, and trailhead of the Lidder watershed.",
    summary:
      "Sitting 12 km northwest of Pahalgam at ~2,426 metres, Aru Valley is a tranquil mountain village of timber cottages, vast green pastures, and glacial streams.",
    introduction:
      "Quieter and higher than Pahalgam town, Aru feels worlds away from busy tourist markets. A winding forested climb along the upper Lidder stream opens into a broad amphitheatre of rolling meadows ringed by snow-streaked peaks—perfect for unhurried picnics, gentle village walks, or longer treks toward Kolahoi Glacier and Tarsar-Marsar.",
    altitudeMeters: 2426,
    distanceFromSrinagarKm: 104,
    driveDurationText: "Approx. 35–45 minutes from Pahalgam by local union taxi (3–3.5 hrs total from Srinagar)",
    coordinates: { lat: 34.0913, lng: 75.2633 },
    image: "/images/destinations/aru-valley.webp",
    imageAlt: "Wooden cabins and expansive green meadows in Aru Valley near Pahalgam",
    bestTimeToVisit: "April to October for meadows and walking trails; snow visits depend on winter road clearance",
    bestMonths: ["April", "May", "June", "July", "August", "September", "October"],
    seasonalNotes: {
      spring: "Melting snow patches and fresh emerald grass across the amphitheatre.",
      summer: "Cool highland breezes (14°C–22°C) and prime trekking trailhead weather.",
      autumn: "Golden pine-edge ridges and quiet pastoral scenes.",
      winter: "Heavy snow; road beyond Pahalgam is accessible only when cleared and safe.",
    },
    attractions: [
      { name: "Aru Upper Meadow", description: "Wide panoramic grazing pasture overlooking timber village rooftops and pine slopes." },
      { name: "Lidderwat Trail", description: "Scenic forest walk along the roaring mountain stream." },
    ],
    thingsToDo: [
      "Morning picnic and unhurried meadow photography",
      "Short riverside nature walk along the Lidder stream",
      "Continue onward to Betaab Valley on a combined Pahalgam union cab circuit",
    ],
    howToReach: {
      byAir: "Via Srinagar Airport and Pahalgam (~105 km).",
      byRail: "Via Anantnag / Srinagar station.",
      byRoad: "Reached strictly via a 12 km local Pahalgam Union taxi ride from Pahalgam town.",
    },
    accommodationGuidance:
      "Intimate homestays, alpine eco-cottages, and mountain lodges exist in Aru for travellers wanting complete quiet.",
    localTips: [
      "Start from Pahalgam around 8:00 AM–9:00 AM to enjoy Aru before midday day-trippers arrive.",
      "Carry a warm layer even in June—mountain winds drop temperatures quickly.",
    ],
    permitsAndAccess: "Must use a Pahalgam Union taxi; no special tourist permit required.",
    accessibilityNotes: "Road reaches the village edge; meadow paths are grassy and slightly sloped.",
    nearbySlugs: ["pahalgam", "betaab-valley", "kokernag"],
    faqs: [
      {
        question: "Can we stay overnight in Aru Valley instead of Pahalgam?",
        answer: "Yes, Aru has peaceful eco-lodges and guesthouses ideal for travellers seeking mountain quiet and stargazing away from town traffic.",
      },
    ],
  },
  {
    slug: "betaab-valley",
    name: "Betaab Valley",
    region: "South Kashmir",
    district: "Anantnag",
    tagline: "Crystalline streams, landscaped lawns, and towering snow peaks near Pahalgam.",
    summary:
      "Located just 7 km northeast of Pahalgam along the Chandanwari road, Betaab Valley pairs easily navigable riverside gardens with dramatic mountain backdrops.",
    introduction:
      "Originally named Hajan Valley before gaining nationwide fame as a film backdrop, Betaab Valley sits along the East Lidder river where manicured lawns, wooden footbridges, and towering deodar forests frame snowy ridgelines. Because its central park pathways are flat and well maintained, it is one of the easiest high-scenery valleys in Kashmir for multi-generational families.",
    altitudeMeters: 2180,
    distanceFromSrinagarKm: 99,
    driveDurationText: "Approx. 20 minutes from Pahalgam via local union taxi",
    coordinates: { lat: 34.0355, lng: 75.3526 },
    image: "/images/destinations/betaab-valley.webp",
    imageAlt: "Clear mountain river winding through pine forests in Betaab Valley, Pahalgam",
    bestTimeToVisit: "March to November",
    bestMonths: ["March", "April", "May", "June", "July", "August", "September", "October", "November"],
    seasonalNotes: {
      spring: "Crisp air and snowy crests framing emerging spring greens.",
      summer: "Vibrant willow groves and cool glacial river spray.",
      autumn: "Golden foliage reflected across calm river eddies.",
      winter: "Quiet snow-covered gardens; open subject to Pahalgam road clearance.",
    },
    attractions: [
      { name: "East Lidder Footbridges", description: "Photogenic wooden bridges crossing clear boulder-strewn streams." },
      { name: "Deodar Riverbank Lawns", description: "Flat shaded clearings ideal for seniors and young children." },
    ],
    thingsToDo: [
      "Gentle family strolls and riverside photography",
      "Pair with Aru Valley (and Chandanwari when open) in one union cab trip",
    ],
    howToReach: {
      byAir: "Via Srinagar Airport and Pahalgam.",
      byRail: "Via Anantnag / Srinagar station.",
      byRoad: "7 km from Pahalgam via local Pahalgam Union cab.",
    },
    accommodationGuidance: "Base in Pahalgam town for easy morning access.",
    localTips: [
      "Park entry fee is collected separately at the Betaab Valley gate.",
      "Combine early with Aru before peak afternoon tour groups.",
    ],
    permitsAndAccess: "Local Pahalgam union taxi required; nominal park gate ticket applies.",
    accessibilityNotes: "Well-paved footpaths near the entrance make it one of South Kashmir's most senior-friendly valleys.",
    nearbySlugs: ["pahalgam", "aru-valley", "verinag"],
    faqs: [
      {
        question: "Is Betaab Valley suitable for elderly travellers?",
        answer: "Yes. Unlike steeper pony-only meadows, Betaab Valley has paved pathways and flat riverside lawns right near the drop-off point.",
      },
    ],
  },
  {
    slug: "sonamarg",
    name: "Sonamarg",
    region: "Central-North Kashmir",
    district: "Ganderbal",
    tagline: "Meadow of Gold, rushing Sindh river gorges, and alpine glacial valleys.",
    summary:
      "At ~2,730 metres along the Sindh River corridor, Sonamarg offers jagged alpine peaks, Thajiwas Glacier excursions, and high-mountain drama just 2.5–3 hours from Srinagar.",
    introduction:
      "Following the turquoise Sindh River past Kangan and Gund, the highway climbs dramatically into Sonamarg—a sun-drenched valley ringed by towering jagged peaks and hanging glaciers. Known as the 'Meadow of Gold', Sonamarg serves both as a stunning day or overnight excursion from Srinagar and as the western staging point before Zoji La pass toward Ladakh.",
    altitudeMeters: 2730,
    distanceFromSrinagarKm: 81,
    driveDurationText: "Approx. 2.5–3 hours from Srinagar via Ganderbal and Kangan (subject to highway weather)",
    coordinates: { lat: 34.2996, lng: 75.2932 },
    image: "/images/destinations/sonamarg.webp",
    imageAlt: "Snow-capped mountains and alpine valley meadow in Sonamarg, Kashmir",
    bestTimeToVisit: "April to October for full meadow & glacier trail access; winter access depends on Z-Morh tunnel & snow clearance",
    bestMonths: ["April", "May", "June", "July", "August", "September", "October"],
    seasonalNotes: {
      spring: "Dramatic snow walls along the valley floor (late March–May) with brightening blue skies.",
      summer: "Lush green meadows, glacial meltwaters, and access to Thajiwas & Vishansar trails.",
      autumn: "Golden riverbanks and crystal-clear alpine peaks before early snowfalls.",
      winter: "Heavy snow and avalanche zones along the Sindh gorge; check live Ganderbal road status before winter travel.",
    },
    attractions: [
      { name: "Thajiwas Glacier", description: "Signature short excursion (~3–4 km from main Sonamarg stand) reached by local union pony or walk." },
      { name: "Sindh River & Zero Point Route", description: "Emerald alpine riverbanks; Zero Point / Zoji La access is strictly seasonal (typically May–October)." },
      { name: "Baltal Valley", description: "Scenic glacial bowl situated 15 km beyond Sonamarg along the Sindh river." },
    ],
    thingsToDo: [
      "Day trip or 1-night alpine stay along the Sindh River",
      "Walk or ride a local union pony to Thajiwas Glacier viewpoint",
      "Visit Kheer Bhawani temple at Tulmulla en route (carry valid ID)",
    ],
    howToReach: {
      byAir: "Approx. 95 km from Srinagar Airport via Srinagar bypass and Ganderbal.",
      byRail: "Via Srinagar (Nowgam) station.",
      byRoad: "NH-1D (Srinagar–Leh highway). Local union vehicles or ponies handle interior Thajiwas/Zero Point excursions.",
    },
    accommodationGuidance:
      "Seasonal boutique hotels, riverside camps, and alpine lodges operate primarily from April to November.",
    localTips: [
      "Leave Srinagar by 8:00 AM to enjoy crisp morning mountain light before afternoon clouds roll over the peaks.",
      "Pre-verify winter road and Zoji La / Zero Point status—heavy snowfall frequently closes upper stretches.",
    ],
    permitsAndAccess:
      "No permit for Sonamarg town; interior excursions to Thajiwas/Zero Point follow local union rules and seasonal BRO clearances.",
    accessibilityNotes:
      "Main Sindh riverside lawns are reachable by car; reaching Thajiwas Glacier face involves uneven rocky/snow trails.",
    nearbySlugs: ["srinagar", "gurez-valley", "dal-lake"],
    faqs: [
      {
        question: "Is Sonamarg open in winter?",
        answer: "Winter accessibility depends on snowfall, avalanche advisories, and tunnel/highway clearance along the Ganderbal–Sonamarg stretch. We always confirm live road status prior to scheduling winter trips.",
      },
    ],
  },
  {
    slug: "doodhpathri",
    name: "Doodhpathri",
    region: "Central-West Kashmir",
    district: "Budgam",
    tagline: "Vast velvety green pastures and sparkling streams—Kashmir's 'Valley of Milk'.",
    summary:
      "Just ~42 km southwest of Srinagar in Budgam district, Doodhpathri offers wide undulating meadows, fir forests, and frothy glacier-fed streams without heavy commercial bustle.",
    introduction:
      "Set at roughly 2,730 metres in the Pir Panjal foothills, Doodhpathri earns its poetic name ('Valley of Milk') from the white frothy waters of the Shaliganga stream rushing over smooth stones. Closer to Srinagar Airport than either Gulmarg or Pahalgam, its expansive, unfenced meadows feel remarkably pristine—ideal for families, picnics, and slow afternoon walks.",
    altitudeMeters: 2730,
    distanceFromSrinagarKm: 42,
    driveDurationText: "Approx. 1.5–2 hours from Srinagar via Budgam and Khansahib",
    coordinates: { lat: 33.8548, lng: 74.5681 },
    image: "/images/destinations/doodhpathri.webp",
    imageAlt: "Rolling green meadows and distant pine mountains in Doodhpathri, Budgam",
    bestTimeToVisit: "April to October for lush meadows; snow visits possible in winter when roads are cleared",
    bestMonths: ["April", "May", "June", "July", "August", "September", "October"],
    seasonalNotes: {
      spring: "Early green shoots and white snow caps visible on surrounding Pir Panjal ridges.",
      summer: "Cool 16°C–24°C meadow afternoons with grazing sheep and refreshing stream breezes.",
      autumn: "Quiet golden-brown grasslands and peaceful mountain horizons.",
      winter: "Thick snow carpet; local Budgam administration clears the approach road periodically depending on weather.",
    },
    attractions: [
      { name: "Shaliganga Stream & Mujpathri", description: "White foaming alpine stream cutting across lush grassy pastures." },
      { name: "Tangnar & Palmaidan", description: "Scenic pine-lined approaches and expansive picnic grounds." },
      { name: "Diskhal Ridge", description: "Gentle viewpoint trail overlooking the meadow bowl." },
    ],
    thingsToDo: [
      "Unfussy meadow picnic beside the Shaliganga stream",
      "Short guided walks to Tangnar and Palmaidan clearings",
      "Combine seamlessly on arrival or departure days given proximity to Humhama/Airport",
    ],
    howToReach: {
      byAir: "Approx. 38 km from Srinagar Airport via Humhama–Budgam–Khansahib.",
      byRail: "Approx. 35 km from Budgam or Srinagar railway station.",
      byRoad: "Smooth single-lane mountain road climbing gently through Budgam orchards.",
    },
    accommodationGuidance:
      "Primarily experienced as a full-day excursion from Srinagar, though limited JKTDC tourist huts and eco-stays exist locally.",
    localTips: [
      "Pack snacks, water, and warm jackets as commercial restaurant options inside the main meadow are limited.",
      "No special permit required—only nominal Doodhpathri Development Authority entry/parking toll at the gate.",
    ],
    permitsAndAccess: "No entry permits needed; nominal local development authority vehicle/entry toll applies.",
    accessibilityNotes: "Cars reach the main parking plateau beside flat meadow trails; gentle slopes throughout.",
    nearbySlugs: ["yusmarg", "srinagar", "tangmarg"],
    faqs: [
      {
        question: "Can Doodhpathri be done as a day trip from Srinagar?",
        answer: "Yes, at roughly 1.5–2 hours each way from Srinagar (and even closer from Humhama/Airport), Doodhpathri makes an effortless half- or full-day excursion.",
      },
    ],
  },
  {
    slug: "yusmarg",
    name: "Yusmarg",
    region: "Central-South Kashmir",
    district: "Budgam",
    tagline: "Quiet cedar forests, alpine pastures, and tranquil walks to Nilnag Lake.",
    summary:
      "Perched ~47 km south of Srinagar in Budgam district, Yusmarg is a peaceful pine-walled meadow famous for quiet nature trails, Doodhganga river walks, and Nilnag Lake.",
    introduction:
      "Ringed by dense conifers and the snowy peaks of Sunset Peak and Tatakooti, Yusmarg ('Meadow of Jesus' in local folklore) offers a quiet contrast to Kashmir's busier tourist hubs. Travellers come here for unhurried forest air, gentle trail walks down to the emerald Doodhganga river, and quiet mornings overlooking Nilnag Lake.",
    altitudeMeters: 2396,
    distanceFromSrinagarKm: 47,
    driveDurationText: "Approx. 1.5–2 hours from Srinagar via Chadoora and Charar-i-Sharief",
    coordinates: { lat: 33.8336, lng: 74.6637 },
    image: "/images/destinations/yusmarg.webp",
    imageAlt: "Conifer forest framing tranquil alpine grasslands in Yusmarg, Kashmir",
    bestTimeToVisit: "April to October (and cleared winter snow days)",
    bestMonths: ["April", "May", "June", "September", "October"],
    seasonalNotes: {
      spring: "Fragrant pine needles and blooming meadow edges.",
      summer: "Cool shaded forest trails and crisp mountain air.",
      autumn: "Golden hues and clear panoramic vistas toward Pir Panjal peaks.",
      winter: "Deep snow blankets the meadow; winter access depends on Budgam road clearance.",
    },
    attractions: [
      { name: "Yusmarg Main Meadow & Doodhganga River", description: "Lush grazing meadow leading down through pines to a rushing clear mountain river." },
      { name: "Nilnag Lake", description: "Quiet forest-fringed lake accessible via a gentle trail or forest track." },
      { name: "Charar-i-Sharief Shrine", description: "Revered historic Sufi shrine located along the approach route." },
    ],
    thingsToDo: [
      "Forest hike from the main meadow down to Doodhganga stream",
      "Visit Nilnag Lake and Pakherpora scenic viewpoints",
      "Stop respectfully at Charar-i-Sharief town en route",
    ],
    howToReach: {
      byAir: "Approx. 44 km from Srinagar Airport via Chadoora–Charar-i-Sharief.",
      byRail: "Approx. 42 km from Srinagar (Nowgam) station.",
      byRoad: "Scenic blacktop road through apple orchards and Budgam villages.",
    },
    accommodationGuidance:
      "Quiet JKTDC cottages and small guesthouses are available for peaceful overnight stays; otherwise ideal as a relaxed day trip from Srinagar.",
    localTips: [
      "Wear sturdy walking shoes if hiking down to Doodhganga or Nilnag.",
      "Ideal for travellers who have already visited Gulmarg/Pahalgam and crave forest solitude.",
    ],
    permitsAndAccess: "No permits required; nominal local authority entry/parking fee.",
    accessibilityNotes: "Main meadow viewpoint is flat near parking; river trails are uneven forest footpaths.",
    nearbySlugs: ["doodhpathri", "aharbal", "srinagar"],
    faqs: [
      {
        question: "How is Yusmarg different from Doodhpathri?",
        answer: "Doodhpathri features wider, open rolling pastures, whereas Yusmarg feels more intimate and forest-enclosed with tall fir and pine trails.",
      },
    ],
  },
  {
    slug: "gurez-valley",
    name: "Gurez Valley",
    region: "North Kashmir (Frontier)",
    district: "Bandipora",
    tagline: "Dramatic Kishenganga river gorges, Habba Khatoon peak, and log-built Dard-Shina villages.",
    summary:
      "Crossed via the 11,600-ft Razdan Pass north of Bandipora, Gurez Valley is one of Kashmir's most extraordinary offbeat mountain sanctuaries, open seasonally from May to October.",
    introduction:
      "Tucked deep in the High Himalayas along the turquoise Kishenganga river, Gurez preserves traditional Dard-Shina timber architecture, buckwheat terraces, and the striking pyramid silhouette of Habba Khatoon peak. Because the valley is cut off each winter when snow closes Razdan Pass, visiting Gurez requires careful seasonal timing, multi-night pacing, and strict adherence to checkpoint registration.",
    altitudeMeters: 2438,
    distanceFromSrinagarKm: 125,
    driveDurationText: "Approx. 5–6 hours from Srinagar via Bandipora and Razdan Pass (seasonal road)",
    coordinates: { lat: 34.6345, lng: 74.8351 },
    image: "/images/destinations/gurez-valley.webp",
    imageAlt: "Iconic pyramid mountain of Habba Khatoon overlooking Gurez Valley, Kashmir",
    bestTimeToVisit: "Late May to October (strictly closed Nov–Apr due to snow at Razdan Pass)",
    bestMonths: ["May", "June", "July", "August", "September", "October"],
    seasonalNotes: {
      spring: "Razdan Pass typically clears in May; snow walls remain high at the pass.",
      summer: "Green terraced fields, comfortable afternoons, and ideal access to Dawar and Tulail.",
      autumn: "Golden poplars along the Kishenganga before early October frosts.",
      winter: "Highway over Razdan Pass closes from mid-November through April due to heavy snow and avalanche hazard.",
    },
    attractions: [
      { name: "Habba Khatoon Peak & Spring", description: "Distinctive pyramid limestone mountain towering above Dawar town." },
      { name: "Razdan Pass (~3,550 m / 11,600 ft)", description: "High mountain pass offering dramatic Himalayan views and Wular Lake vistas on descent." },
      { name: "Dawar & Tulail Villages", description: "Traditional log-house settlements along the serene upper Kishenganga river." },
    ],
    thingsToDo: [
      "Spend 2 nights in Dawar to break up the mountain drive across Razdan Pass",
      "Explore Tulail valley hamlets and wooden river bridges",
      "Stop at Wular Lake viewpoints around Bandipora en route",
    ],
    howToReach: {
      byAir: "Via Srinagar Airport (~135 km via Bandipora–Tragbal–Razdan Pass).",
      byRail: "Via Srinagar or Sopore railheads.",
      byRoad: "Single-lane mountain highway over Razdan Pass; daylight transit only. Night travel across the pass is restricted.",
    },
    accommodationGuidance:
      "Homestays, JKTDC bungalows, and modest alpine lodges in Dawar; book early for June–September.",
    localTips: [
      "Carry original government photo ID (Aadhaar/Passport) for mandatory checkpoint logging at Tragbal and Kanzalwan.",
      "Foreign nationals require prior written clearance from the Deputy Commissioner's office in Bandipora.",
      "Mobile connectivity is limited outside BSNL/Jio/Airtel pockets around Dawar; plan offline maps and cash.",
    ],
    permitsAndAccess:
      "Indian nationals: valid original photo ID required at security checkpoints. Foreign nationals: prior written DC Bandipora permit required. Road closed roughly Nov–Apr.",
    accessibilityNotes:
      "Long winding mountain road over 11,600 ft pass; not recommended for travellers sensitive to high-altitude mountain bends.",
    nearbySlugs: ["bangus-valley", "sonamarg", "srinagar"],
    faqs: [
      {
        question: "When is Gurez Valley open for tourists?",
        answer: "The Bandipora–Razdan Pass–Gurez road generally operates from May to October and closes from mid-November to April due to heavy snow. Always verify live pass status with our Srinagar team.",
      },
      {
        question: "Do foreign nationals need a permit for Gurez?",
        answer: "Yes. Foreign passport holders generally require prior permission from the Deputy Commissioner (DC) office in Bandipora before crossing Razdan Pass.",
      },
    ],
  },
  {
    slug: "bangus-valley",
    name: "Bangus Valley",
    region: "North Kashmir",
    district: "Kupwara",
    tagline: "Untouched high-altitude bowl of wildflowers, pine ridges, and pastoral stillness.",
    summary:
      "Situated at ~3,000 metres in Kupwara district, Bangus Valley (Bodh Bangus & Lokut Bangus) is a vast, unspoiled alpine grassland accessible seasonally subject to district advisories.",
    introduction:
      "Surrounded by thick coniferous forests of the Rajwar and Mawer ranges, Bangus Valley remains one of Kashmir's least commercialized alpine basins. Stretching across broad rolling meadows dotted with shepherd dokas and clear streams, Bangus rewards adventurous travellers who value wilderness over resort amenities—provided current Kupwara district access rules and daylight travel windows are respected.",
    altitudeMeters: 3000,
    distanceFromSrinagarKm: 112,
    driveDurationText: "Approx. 3.5–4.5 hours from Srinagar via Handwara / Langate (seasonal & advisory-dependent)",
    coordinates: { lat: 34.3712, lng: 74.0518 },
    image: "/images/destinations/bangus-valley.webp",
    imageAlt: "Expansive green alpine grasslands and mountain ridges in Bangus Valley, Kupwara",
    bestTimeToVisit: "May to September/early October, subject to live Kupwara district administration status",
    bestMonths: ["May", "June", "July", "August", "September"],
    seasonalNotes: {
      spring: "Late snow clearance; roads become accessible around May depending on snowmelt.",
      summer: "Lush emerald meadows carpeted with alpine flora and pleasant daytime weather.",
      autumn: "Crisp early-autumn skies before frost arrives in late September/October.",
      winter: "Snowbound and generally inaccessible for standard tourist vehicles.",
    },
    attractions: [
      { name: "Bodh Bangus (Big Bangus)", description: "Broad open alpine valley encircled by forested Pir Panjal spurs." },
      { name: "Lokut Bangus (Small Bangus)", description: "Intimate adjoining meadow pocket with gentle streams." },
    ],
    thingsToDo: [
      "Full-day nature immersion from Srinagar or overnight base near Handwara/Kupwara",
      "Botanical photography and gentle meadow walks",
    ],
    howToReach: {
      byAir: "Via Srinagar Airport (~120 km via Baramulla–Handwara–Mawer).",
      byRail: "Nearest railhead is Baramulla or Srinagar.",
      byRoad: "Approached via Handwara–Mawer or Chowkibal routes; SUVs recommended for final mountain stretches.",
    },
    accommodationGuidance:
      "Minimal permanent hotels at the meadow itself; travellers typically stay near Handwara/Kupwara or return to Srinagar the same evening.",
    localTips: [
      "Verify Kupwara District Magistrate e-Pass or local security checkpoint requirements prior to departure, as border-district advisories can change dynamically.",
      "Carry packed lunch, drinking water, cash, and layered clothing.",
    ],
    permitsAndAccess:
      "Indian citizens must carry original photo ID and check Kupwara District Administration e-Pass / checkpoint advisories; foreign nationals face strict border-zone clearance rules.",
    accessibilityNotes:
      "Remote alpine terrain with minimal built facilities; bumpy final approach road best handled by high-clearance vehicles.",
    nearbySlugs: ["gurez-valley", "tangmarg", "gulmarg"],
    faqs: [
      {
        question: "Is an advance permit required for Bangus Valley?",
        answer: "Access requirements in Kupwara border zones can shift between checkpoint ID registration and online Kupwara District Magistrate e-Pass requirements. We verify current rules before scheduling any Bangus trip.",
      },
    ],
  },
  {
    slug: "aharbal",
    name: "Aharbal",
    region: "South-West Kashmir",
    district: "Kulgam",
    tagline: "The thundering 'Niagara of Kashmir' plunging through a basalt pine gorge.",
    summary:
      "Situated at ~2,266 metres on the Veshaw River in Kulgam district, Aharbal Waterfall cascades 25 metres into a dramatic rocky canyon framed by dense fir woods.",
    introduction:
      "Where the glacier-fed Veshaw River narrows between dark volcanic boulders and plunges into a misty emerald pool, Aharbal creates one of Kashmir's most visceral natural spectacles. Unlike gentle valley streams, Aharbal is loud, sculptural, and surrounded by pine-scented trails leading toward Kungwattan meadow and the high-altitude Kausar Nag trail.",
    altitudeMeters: 2266,
    distanceFromSrinagarKm: 73,
    driveDurationText: "Approx. 2–2.5 hours from Srinagar via Pulwama and Shopian",
    coordinates: { lat: 33.6436, lng: 74.7794 },
    image: "/images/destinations/aharbal.webp",
    imageAlt: "Aharbal Waterfall plunging down dark rocky gorge in Kulgam, Kashmir",
    bestTimeToVisit: "May to October (strongest waterfall flow in May–June)",
    bestMonths: ["May", "June", "July", "August", "September", "October"],
    seasonalNotes: {
      spring: "Heavy snowmelt turns the falls into a powerful roaring cascade.",
      summer: "Cool mist from the gorge offers a refreshing escape from valley warmth.",
      autumn: "Lower emerald water flow framed by crisp mountain foliage.",
      winter: "Icicles form along canyon edges; verify Kulgam road clearance before winter travel.",
    },
    attractions: [
      { name: "Aharbal Waterfall Viewpoints", description: "Fenced stone overlooks facing the main 25-metre cascade." },
      { name: "Kungwattan Meadow", description: "Scenic 8 km forest hike/horse trail starting near the falls." },
    ],
    thingsToDo: [
      "Day excursion through South Kashmir apple country to the waterfall",
      "Short nature walk through Kulgam pine groves",
    ],
    howToReach: {
      byAir: "Approx. 70 km from Srinagar Airport via Pulwama–Shopian.",
      byRail: "Nearest stations are Anantnag or Qazigund (~40–45 km).",
      byRoad: "Paved highway via Shopian and Nihama; check local Kulgam travel advisories before setting out.",
    },
    accommodationGuidance: "JKTDC tourist huts sit above the river; most guests visit as a day trip or en route between Srinagar and South Kashmir.",
    localTips: [
      "Keep safely behind fenced stone railings—wet basalt ledges near the falls are slippery.",
      "Always verify current district travel advisories with our Srinagar desk ahead of departure.",
    ],
    permitsAndAccess: "No special tourist permit needed; nominal development authority parking/entry fee applies. Check live local advisories.",
    accessibilityNotes: "Upper viewpoints are near the parking lot; descending to lower gorge platforms involves stone steps.",
    nearbySlugs: ["yusmarg", "kokernag", "verinag"],
    faqs: [
      {
        question: "When is Aharbal Waterfall at its most impressive?",
        answer: "May and June offer the heaviest water volume from Himalayan snowmelt, while September–October bring serene emerald tones and clear skies.",
      },
    ],
  },
  {
    slug: "kokernag",
    name: "Kokernag",
    region: "South-East Kashmir",
    district: "Anantnag",
    tagline: "Natural mountain springs, terraced rose gardens, and crystal trout streams.",
    summary:
      "At ~2,000 metres in Breng Valley, Kokernag is celebrated for its medicinal mineral springs, landscaped botanical gardens, and Kashmir's historic trout hatchery.",
    introduction:
      "Set amid terraced lawns and rose gardens in South Kashmir's Breng Valley, Kokernag takes its name from a cluster of fresh mountain springs gushing from the base of a wooded hillside. Quiet, unhurried, and wonderfully cool even at the height of summer, Kokernag pairs effortlessly with nearby Verinag and Daksum into a serene South Kashmir circuit.",
    altitudeMeters: 2000,
    distanceFromSrinagarKm: 80,
    driveDurationText: "Approx. 2–2.5 hours from Srinagar via Anantnag and Achabal",
    coordinates: { lat: 33.5881, lng: 75.2974 },
    image: "/images/destinations/kokernag.webp",
    imageAlt: "Botanical gardens, pine hillsides, and spring channels in Kokernag, Kashmir",
    bestTimeToVisit: "April to October",
    bestMonths: ["April", "May", "June", "July", "August", "September", "October"],
    seasonalNotes: {
      spring: "Roses, iris beds, and clear surging springs.",
      summer: "Shaded lawns and crisp afternoon breeze.",
      autumn: "Golden trees framing quiet streams.",
      winter: "Quiet off-season; chilly mornings.",
    },
    attractions: [
      { name: "Kokernag Botanical & Rose Gardens", description: "Expansive landscaped park fed by natural spring channels." },
      { name: "Kokernag Trout Fish Farm", description: "Historic cold-water rainbow and brown trout breeding centre." },
      { name: "Achabal Mughal Garden (En Route)", description: "Terraced spring garden just 15 km before Kokernag." },
    ],
    thingsToDo: [
      "Leisurely garden picnic and spring walk",
      "Explore nearby Daksum forest valley (approx. 18 km further up)",
      "Combine with Verinag and Pahalgam on a South Kashmir itinerary",
    ],
    howToReach: {
      byAir: "Approx. 82 km from Srinagar Airport.",
      byRail: "Approx. 25 km from Anantnag railway station.",
      byRoad: "Smooth highway via NH-44 to Khanabal, then Achabal–Kokernag road.",
    },
    accommodationGuidance: "JKTDC tourist bungalows and local cottages overlook the park; easily visited as a day circuit from Pahalgam or Srinagar.",
    localTips: ["Pair Achabal, Kokernag, and Verinag into one relaxed South Kashmir spring-garden loop."],
    permitsAndAccess: "No permits required; nominal garden gate entry fee.",
    accessibilityNotes: "Wide paved garden walkways make Kokernag very accessible for families and seniors.",
    nearbySlugs: ["verinag", "pahalgam", "aharbal"],
    faqs: [
      {
        question: "Can Kokernag and Verinag be visited together?",
        answer: "Yes, they lie roughly 25–30 km apart in South Kashmir and make a natural half- or full-day cultural and spring-garden circuit.",
      },
    ],
  },
  {
    slug: "verinag",
    name: "Verinag",
    region: "South Kashmir",
    district: "Anantnag",
    tagline: "Octagonal Mughal spring basin—the traditional source of the Jhelum River.",
    summary:
      "Located near the Banihal gateway at ~1,875 metres, Verinag features an octagonal stone basin built by Emperor Jahangir around the turquoise spring considered the source of the Jhelum.",
    introduction:
      "Resting quietly at the foothills of the Pir Panjal near the Jawahar/Banihal corridor, Verinag holds immense historical and ecological heritage. Emperor Jahangir enclosed its deep emerald spring inside a graceful arched stone arcade and terraced Chinar garden—forming the serene headwaters that wind north through Srinagar as the Vyeth (Jhelum) River.",
    altitudeMeters: 1875,
    distanceFromSrinagarKm: 80,
    driveDurationText: "Approx. 2 hours from Srinagar via NH-44",
    coordinates: { lat: 33.5415, lng: 75.2495 },
    image: "/images/destinations/verinag.webp",
    imageAlt: "Lush green valley landscapes surrounding Verinag in South Kashmir",
    bestTimeToVisit: "March to November",
    bestMonths: ["March", "April", "May", "June", "September", "October", "November"],
    seasonalNotes: {
      spring: "Vibrant garden blooms and lush valley fields.",
      summer: "Cool spring-fed courtyard shade.",
      autumn: "Golden Chinar canopy reflecting in the octagonal pool.",
      winter: "Quiet mist rising from the natural spring basin.",
    },
    attractions: [
      { name: "Verinag Octagonal Spring & Mughal Arcade", description: "17th-century stone arches encircling a deep turquoise mountain spring." },
      { name: "Jhelum Origin Channel", description: "Crystal outflow channel flowing through manicured Chinar lawns." },
    ],
    thingsToDo: [
      "Walk the Mughal garden and observe trout gliding in the clear spring basin",
      "Pair with Kokernag and Achabal for a full heritage-gardens day",
    ],
    howToReach: {
      byAir: "Approx. 82 km from Srinagar Airport.",
      byRail: "Just ~12 km from Qazigund / Banihal rail corridor and ~28 km from Anantnag station.",
      byRoad: "Easily accessible via NH-44 turning west at Lower Munda / Qazigund.",
    },
    accommodationGuidance: "Best visited as a day stop from Pahalgam or Srinagar, or en route when travelling by road between Jammu and Srinagar.",
    localTips: ["Morning light illuminates the octagonal turquoise spring best for photography."],
    permitsAndAccess: "No permits required; small ASI/garden entry fee applies.",
    accessibilityNotes: "Mostly level paved walkways throughout the garden grounds.",
    nearbySlugs: ["kokernag", "pahalgam", "aharbal"],
    faqs: [
      {
        question: "Why is Verinag historically significant?",
        answer: "Verinag is celebrated as the traditional source of the Jhelum River, enclosed in an octagonal stone basin and Chinar garden commissioned by Mughal Emperor Jahangir.",
      },
    ],
  },
  {
    slug: "dachigam",
    name: "Dachigam",
    region: "Central Kashmir",
    district: "Srinagar",
    tagline: "Protected Himalayan wildlife sanctuary and home of the endangered Kashmir Stag (Hangul).",
    summary:
      "Lying just 22 km from central Srinagar on the slopes above Nishat and Harwan, Dachigam National Park protects rich temperate forests, alpine ridges, and Kashmir's rare Hangul deer.",
    introduction:
      "Originally conserved to protect Srinagar's clean drinking water supply, Dachigam National Park preserves an astonishing ecological gradient just minutes from the city—from riverine willow-poplar groves in Lower Dachigam to sub-alpine pastures higher up. Visitors come for quiet forest drives, autumn foliage, birdwatching, and early-morning chances to spot the endangered Hangul (Kashmir Stag).",
    altitudeMeters: 1700,
    distanceFromSrinagarKm: 22,
    driveDurationText: "Approx. 40–55 minutes from central Srinagar via Nishat and Harwan",
    coordinates: { lat: 34.1394, lng: 74.9182 },
    image: "/images/destinations/dachigam.webp",
    imageAlt: "Forests and mountain slopes near Sarband Reservoir and Dachigam National Park",
    bestTimeToVisit: "March to November for greenery & birding; Oct–Mar lower-valley sightings of Hangul (closed Tuesdays)",
    bestMonths: ["March", "April", "May", "September", "October", "November"],
    seasonalNotes: {
      spring: "Fresh forest canopy and lively birdlife along Dagwan stream.",
      summer: "Cool forested valley walks (Upper Dachigam remains restricted).",
      autumn: "Spectacular crimson and gold foliage; Hangul descend toward Lower Dachigam.",
      winter: "Hangul frequently graze in lower meadows; crisp morning air (check open status).",
    },
    attractions: [
      { name: "Lower Dachigam Wildlife Corridor", description: "Riverine forest valley habitat for Hangul, Himalayan black bear, and pheasant species." },
      { name: "Sarband Reservoir & Harwan Garden", description: "Scenic Chinar-lined reservoir gateway right outside the sanctuary gate." },
    ],
    thingsToDo: [
      "Early-morning guided wildlife walk/drive in Lower Dachigam with official forest guide",
      "Birdwatching and photography along the Dagwan stream",
      "Pair with Harwan Garden and Shalimar Bagh nearby",
    ],
    howToReach: {
      byAir: "Approx. 32 km from Srinagar Airport via Boulevard Road and Harwan.",
      byRail: "Approx. 28 km from Srinagar railway station.",
      byRoad: "Direct road access up to Harwan / Dachigam main checkpost.",
    },
    accommodationGuidance: "Stay in Srinagar (Nishat/Boulevard/Nigeen) and visit at opening hours.",
    localTips: [
      "Closed every Tuesday. Standard timings are typically morning (~8:00 AM) to 5:00 PM with early afternoon last entry.",
      "Advance permit from J&K Department of Wildlife Protection (online portal or Srinagar office) and a mandatory local forest guide apply. Upper Dachigam requires special clearance.",
      "Wildlife sightings can never be guaranteed—approach quietly in muted colours.",
    ],
    permitsAndAccess:
      "Wildlife Department entry permit required (approx. ₹100 Indian / ₹500 foreign nationals + camera/guide fees; verify exact current tariff on official J&K Wildlife portal). Closed Tuesdays.",
    accessibilityNotes: "Main Lower Dachigam track is vehicle-accessible up to permitted checkpoints; forest walking trails are uneven.",
    nearbySlugs: ["mughal-gardens", "dal-lake", "srinagar"],
    faqs: [
      {
        question: "Do we need an advance permit for Dachigam National Park?",
        answer: "Yes. Lower Dachigam entry requires a permit from the J&K Department of Wildlife Protection, and the park is typically closed on Tuesdays. We assist guests with permit guidance when including Dachigam.",
      },
    ],
  },
  {
    slug: "tangmarg",
    name: "Tangmarg",
    region: "North-West Kashmir",
    district: "Baramulla",
    tagline: "Foothill gateway to Gulmarg, famous for frozen winter cascades at Drung Waterfall.",
    summary:
      "Situated 40 km west of Srinagar at ~2,150 metres, Tangmarg is the lively pine-foothill town linking Srinagar's plains to Gulmarg's alpine meadow—and home to Drung Waterfall.",
    introduction:
      "Every road journey to Gulmarg passes through Tangmarg, yet this charming foothill town merits a dedicated pause of its own. Beyond its role as the winter snow-chain staging hub for Gulmarg climbs, Tangmarg hosts the scenic Drung village gorge—where glacial waterfalls turn into dramatic turquoise icicle curtains in deep winter.",
    altitudeMeters: 2150,
    distanceFromSrinagarKm: 40,
    driveDurationText: "Approx. 1–1.5 hours from Srinagar via Magam",
    coordinates: { lat: 34.0587, lng: 74.4267 },
    image: "/images/destinations/tangmarg.webp",
    imageAlt: "Pine-lined mountain road climbing through Tangmarg toward Gulmarg",
    bestTimeToVisit: "Year-round (March–June for lush stream & Drung greenery; Jan–Feb for frozen waterfall formations)",
    bestMonths: ["January", "February", "March", "April", "May", "June", "September", "October"],
    seasonalNotes: {
      spring: "Bright green terraced fields and surging mountain streams.",
      summer: "Pleasant breezy stopover en route to or returning from Gulmarg.",
      autumn: "Golden roadside poplars and crisp visibility.",
      winter: "Base for hiring winter boots/overcoats and switching to 4x4 chained cabs for Gulmarg; Drung falls often freeze (weather-dependent).",
    },
    attractions: [
      { name: "Drung Waterfall", description: "Short detour (~3–4 km off Tangmarg) famous for cascading rock pools and winter icicles." },
      { name: "Ferozepur Nallah", description: "Rushing pine-rimmed alpine stream ideal for quiet roadside pauses." },
    ],
    thingsToDo: [
      "Detour to Drung Waterfall on the way down from Gulmarg",
      "Pause for hot kahwa and Kashmiri walnut bakeries in town",
    ],
    howToReach: {
      byAir: "Approx. 45 km from Srinagar Airport.",
      byRail: "Approx. 35 km from Pattan / Baramulla or 45 km from Srinagar station.",
      byRoad: "Direct highway from Srinagar; local 4x4 vehicles operate Drung and snowy Gulmarg climbs.",
    },
    accommodationGuidance: "Often chosen for quieter value stays just 20–25 minutes below Gulmarg's peak hotel rates.",
    localTips: [
      "If visiting Gulmarg in Jan–Feb, Tangmarg is where traffic authorities mandate switching from 2WD sedans to 4x4 snow-chained cabs.",
      "Visit Drung Waterfall in the morning before afternoon groups arrive.",
    ],
    permitsAndAccess: "No permit required; winter snow-chain checkpoint rules apply between Tangmarg and Gulmarg.",
    accessibilityNotes: "Drung approach involves a rough local track best navigated in an SUV or local cab.",
    nearbySlugs: ["gulmarg", "doodhpathri", "srinagar"],
    faqs: [
      {
        question: "Why do vehicles stop at Tangmarg during winter?",
        answer: "When heavy snow covers the 12 km uphill climb to Gulmarg, traffic police require 4x4 vehicles with snow chains from Tangmarg for passenger safety.",
      },
    ],
  },
];
