/* Biafra Tours Safari — full EN / FR site language switcher */
(function () {
  var STORAGE_KEY = "biafra-lang";
  var dict = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.explore": "Explore",
      "nav.destinations": "Destinations",
      "nav.experiences": "Experiences",
      "nav.safaris": "Safaris",
      "nav.kilimanjaro": "Kilimanjaro",
      "nav.gallery": "Gallery",
      "nav.stories": "Stories",
      "nav.book": "Book",
      "nav.cta": "Let's talk",
      "nav.reserve": "Reserve",
      "nav.menu": "Open menu",
      "nav.lang": "Language",
      "nav.primary": "Primary",
      "skip": "Skip to content",
      "footer.tag": "Private safaris from Arusha.",
      "footer.explore": "Explore",
      "footer.destinations": "Destinations",
      "footer.contact": "Contact",
      "footer.booking": "Booking form",
      "footer.credits": "Photograph credits",
      "footer.find": "Find us on",
      "footer.start": "Start booking",
      "footer.travel": "Travel · Explore · Discover",
      "footer.whatsapp": "WhatsApp 0786978076",
      "footer.address": "P.O. BOX 16438 · Maji ya chai, Near Doly Estate, Arumeru · Arusha, Tanzania",
      "pkg.book": "Book now",
      "pkg.bookClimb": "Book now",
      "pkg.details": "Details",
      "pkg.more": "More info",
      "common.tourDetails": "Tour details",
      "ribbon.safari": "Safari",
      "ribbon.trek": "Trek",
      "ribbon.featured": "Featured",
      "ribbon.seasonal": "Seasonal",
      "ribbon.coast": "Coast",
      "wa.float": "WhatsApp",
      "pkg.kicker": "Main tour packages",
      "pkg.heading": "Six journeys we book most.",
      "pkg.intro": "Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru — private vehicles, private guides, written quotations from Arusha.",
      "pkg.intro.safaris": "Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru. Combinations and Zanzibar add-ons appear further down.",
      "pkg.serengeti.title": "Serengeti",
      "pkg.serengeti.summary": "Open grassland, predator country and seasonal migration herds — private game drives timed to where the wildlife actually is.",
      "pkg.tarangire.title": "Tarangire",
      "pkg.tarangire.summary": "Baobabs and dry-season elephant herds along the Tarangire River — a strong opening park day from Arusha.",
      "pkg.manyara.title": "Lake Manyara",
      "pkg.manyara.summary": "Groundwater forest under the Rift wall, lakeshore birds and a compact full- or half-day between Tarangire and Ngorongoro.",
      "pkg.manyara.summary.short": "Groundwater forest under the Rift wall, lakeshore birds and a compact park day between Tarangire and Ngorongoro.",
      "pkg.ngorongoro.title": "Ngorongoro",
      "pkg.ngorongoro.summary": "A focused crater morning for resident wildlife, highland air and Maasai pastoral country on the rim.",
      "pkg.kili.title": "Kilimanjaro",
      "pkg.kili.summary": "Uhuru Peak routes with private crews. See routes and from-prices on our Kilimanjaro treks page.",
      "pkg.kili.routes": "View routes & prices",
      "pkg.kili.routesShort": "Kilimanjaro routes & prices",
      "pkg.meru.title": "Mount Meru",
      "pkg.meru.summary": "A serious shorter climb above Arusha — giraffe and buffalo on the lower slopes, summit night at height, strong acclimatisation practice.",
      "pkg.meru.summary.short": "A serious shorter climb above Arusha — wildlife on the lower slopes, summit night at height.",
      "pkg.all": "All packages & combinations",
      "pkg.planTrip": "Start Planning Your Trip",
      "home.cta.explore": "Explore Tanzania",
      "home.intro.kicker": "Biafra Tours Safari · Arusha",
      "home.intro.h2": "Private wildlife days from Arusha.",
      "home.intro.p": "From dawn game drives on the Serengeti to crater mornings in Ngorongoro and slow days after the climb on Kilimanjaro, we plan private journeys. Every itinerary is written before you pay — so seasons, camps and park fees are clear from the start.",
      "home.dest.kicker": "Destinations",
      "home.dest.h2": "From the northern plains to the Indian Ocean.",
      "home.dest.p": "Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru — plus Arusha National Park and cultural visits. We explain seasons and wildlife so you arrive knowing what the land is doing.",
      "home.serengeti.h3": "Serengeti National Park",
      "home.serengeti.p": "Named by the Maasai for the “endless plains” — seasonal herds, resident big cats, and camps placed where the animals are that month.",
      "home.ngorongoro.h3": "Ngorongoro",
      "home.ngorongoro.p": "An early descent into the crater floor: black rhino, lion and elephant in one volcanic bowl.",
      "home.kili.h3": "Kilimanjaro",
      "home.kili.p": "Africa’s highest mountain at 5,895 m — climbed pole pole from Moshi on Machame, Lemosho or Marangu.",
      "home.tarangire.h3": "Tarangire",
      "home.tarangire.p": "Baobabs and dry-season elephant herds along the Tarangire River — a strong first park day.",
      "home.meru.h3": "Mount Meru",
      "mosaic.meru": "A serious 3–4 day climb above Arusha — wildlife on the lower slopes, summit night at height.",
      "home.manyara.h3": "Lake Manyara",
      "mosaic.manyara": "Rift forest, lakeshore birds and a compact park day between Tarangire and the crater.",
      "home.feature.kicker": "Northern circuit",
      "home.feature.h2": "Northern Classic — Tarangire, Ngorongoro and Serengeti.",
      "home.feature.p": "Elephants among baobabs, a focused crater morning, then full Serengeti days — with a private vehicle and guide.",
      "home.feature.cta": "View this package",
      "home.editorial.h2": "Wildlife first. Then the coast if you want it.",
      "home.editorial.p": "We lead with game drives and mountain days — Serengeti herds, crater mornings, Kilimanjaro climbs — and only then add Zanzibar when the trip calls for beach time.",
      "home.culture.kicker": "Maasai highlands",
      "home.culture.h2": "Culture beside the crater and the endless grass.",
      "home.culture.p": "Ngorongoro’s highlands are still pastoral land. Where permits allow, we arrange respectful cultural visits — shuka colours, beadwork, and stories told on Maasai time — never staged for a camera alone.",
      "title.about": "About Biafra Tours Safari | Arusha, Tanzania since January 2025",
      "about.kicker": "About us",
      "about.h1": "About Biafra Tours Safari — Arusha since January 2025",
      "about.mark": "Biafra Tours Safari — Private safaris from Arusha. Based in Arusha. P.O. BOX 16438 · Maji ya chai, Near Doly Estate, Arumeru.",
      "about.company.kicker": "The company",
      "about.company.h2": "Who we are.",
      "about.story": "Biafra Tours Safari is a company that began operating in January 2025. It is a company that works with integrity, honesty, and in accordance with all professional standards. We provide excellent service and care for our clients. A client is valuable to us. We work with everyone without discrimination.",
      "about.arrange.kicker": "What we arrange",
      "about.northern.title": "Northern circuit",
      "about.northern.p": "Tarangire’s elephants, Manyara’s rift forest, a crater morning, then Serengeti days placed for your season — from a short loop to a fortnight.",
      "about.mountains.title": "The mountains",
      "about.mountains.p": "Kilimanjaro on Machame, Lemosho and Marangu, plus Mount Meru in Arusha National Park for a shorter climb.",
      "about.cultural.title": "Cultural days",
      "about.cultural.p": "Maasai visits near Arusha and Arumeru — meeting hosts, hearing stories, and joining dance when invited.",
      "about.book.title": "How to book",
      "about.book.p.html": "WhatsApp <a href=\"https://wa.me/255786978076\">0786978076</a>, email <a href=\"mailto:Safarioiseauoiseau@yahoo.com\">Safarioiseauoiseau@yahoo.com</a>, or use the booking form. Full packages are listed on the Safaris page.",
      "about.cap.lioness": "Lioness on the plains",
      "about.cap.giraffe": "Giraffe under open sky",
      "about.cap.cheetahs": "Cheetahs on the plains",
      "about.cap.cruiser": "Our safari Land Cruiser",
      "about.cap.guide": "Our guides in the field",
      "about.cap.group": "Cultural visit with guests",
      "about.cap.serval": "Serval in the grass",
      "title.contact": "Contact Biafra Tours Safari | Book via WhatsApp 0786978076",
      "contact.kicker": "Book from Arusha",
      "contact.h1": "Book Biafra Tours Safari from Arusha",
      "contact.m1.span": "Method 1 · Recommended",
      "contact.m1.strong": "Fill in the form below",
      "contact.m1.p": "Enter your details first. When you submit, we open WhatsApp on 0786978076 with your booking request ready to send.",
      "contact.m2.span": "Method 2",
      "contact.m2.strong": "Call 0786978076",
      "contact.m2.p": "Use the same number for urgent departures or if you prefer to speak with the desk.",
      "contact.m3.span": "Method 3",
      "contact.m3.strong": "WhatsApp 0786978076",
      "contact.m3.p": "Message the desk directly if you already know the package and travel dates.",
      "contact.after": "After you contact us we send a written quotation covering itinerary, accommodation level, park fees and total. You confirm before any deposit.",
      "contact.desk.kicker": "The desk",
      "contact.desk.p": "Arusha, Tanzania. P.O. BOX 16438 · Maji ya chai, Near Doly Estate, Arumeru. Most safari guests arrive via Kilimanjaro International Airport (JRO) or Arusha Airport (ARK).",
      "contact.waCall": "WhatsApp / Call:",
      "contact.email": "Email:",
      "contact.address": "Address:",
      "contact.follow": "Follow:",
      "contact.allPackages": "See all tour packages",
      "contact.form.kicker": "Booking form → WhatsApp",
      "form.name": "Name",
      "form.email": "Email",
      "form.phone": "Phone / WhatsApp",
      "form.travellers": "Travellers",
      "form.dates": "Travel dates",
      "form.package": "Package",
      "form.accommodation": "Accommodation",
      "form.message": "Message",
      "form.fullName": "Full name",
      "form.selectedPackage": "Selected package",
      "form.submitContact": "Start Planning Your Trip on WhatsApp",
      "form.submitModal": "Send order to WhatsApp",
      "form.chooseLevel": "Choose a level",
      "form.acc.mid": "Mid-range tented camp",
      "form.acc.luxCamp": "Luxury camp",
      "form.acc.luxLodge": "Luxury lodge",
      "form.acc.mix": "Mix of camp and lodge",
      "form.acc.advise": "Advise me",
      "form.ph.dates": "June 2026, 8 days",
      "form.ph.message": "Tell us who is travelling and which package you want to book.",
      "form.ph.messageShort": "Anything we should know…",
      "form.opt.advise": "Not sure — please advise",
      "modal.kicker": "Booking form",
      "modal.title": "Send your request",
      "modal.lead": "Fill the form. On submit we open WhatsApp 0786978076 with your order ready to send.",
      "modal.close": "Close booking form",
      "modal.openingOrder": "Opening WhatsApp 0786978076 with your order…",
      "modal.openingBooking": "Opening WhatsApp 0786978076 with your booking request…",
      "fab.aria": "Chat with tour assistant on WhatsApp 0786978076",
      "title.kili": "Kilimanjaro Trek Routes & From-Prices | Biafra Tours Safari",
      "kili.kicker": "Kilimanjaro treks",
      "kili.h1": "Kilimanjaro trek routes and from-prices",
      "kili.lede": "Machame, Lemosho, Marangu, Rongai, Umbwe and the Northern Circuit — private guide teams from our Arusha desk. Confirm season, group size and inclusions when you enquire.",
      "kili.routesKicker": "Routes & from-prices",
      "kili.routesH2": "Choose your Kilimanjaro route.",
      "kili.routesP": "Park fees, crew wages and Arusha logistics appear in your written quotation before you pay.",
      "kili.perPerson": "per person",
      "kili.backSafaris": "All safari & trek packages",
      "kili.ribbon": "Trek",
      "kili.p.marangu2.title": "2 days Marangu Route Hike",
      "kili.p.marangu2.summary": "Not every visit to Kilimanjaro needs a full summit attempt. This short Marangu overnight at Mandara Hut is for travellers who want rainforest walking, hut lodging, and clear views of Mount Kilimanjaro without committing to five or more high-altitude nights.",
      "kili.p.marangu5.title": "5 days Marangu Route",
      "kili.p.marangu5.summary": "On Mount Kilimanjaro, the Marangu hut trail offers dorm lodges, a rainforest-to-saddle line, and a midnight push from Kibo. This five-day plan is a compact summit attempt for travellers who want hut lodging — and who accept a tighter acclimatisation window.",
      "kili.p.machame6.title": "6 days Machame Route",
      "kili.p.machame6.summary": "On Mount Kilimanjaro, the southern Machame line moves through rainforest ridges, the Shira shoulder, Lava Tower’s climb-high sleep-low day, then Barranco Wall and a southern-circuit finish. Scenic and demanding — suited to campers ready for a full Machame week.",
      "kili.p.marangu6.title": "6 days Marangu Route",
      "kili.p.marangu6.summary": "Same hut lodges on Kilimanjaro as the five-day plan — with one quieter night added at Horombo. That extra day is the practical difference: more settle time before the alpine saddle and the long night from Kibo.",
      "kili.p.umbwe6.title": "6 days Umbwe Route",
      "kili.p.umbwe6.summary": "Umbwe is the steep southern ridge of Kilimanjaro: narrow forest, quick height gain, and less social traffic than Machame’s opening days. For strong hikers who want a direct line and already know a compressed schedule means less room for error.",
      "kili.p.lemosho7.title": "7 days Lemosho Route",
      "kili.p.lemosho7.summary": "West-side forest, the open Shira Plateau, then the southern circuit’s Barranco–Karanga–Barafu rhythm. Seven days balances quieter early trekking with enough nights for solid height practice before the night ascent.",
      "kili.p.machame7.title": "7 days Machame Route",
      "kili.p.machame7.summary": "Seven days on Machame keep the rainforest-to-Barranco drama of the southern camping line, then split Karanga and Barafu so summit morning starts with a shorter approach day behind you. A strong southern camping choice.",
      "kili.p.rongai7.title": "7 days Rongai Route",
      "kili.p.rongai7.summary": "Approach Kilimanjaro from the Kenya-border north: drier air, open moorland, and fewer early-day crowds than the southern gates. Rongai suits travellers who want quieter trekking and a Gilman’s Point summit line.",
      "kili.p.lemosho8.title": "8 days Lemosho Route",
      "kili.p.lemosho8.summary": "Eight days on Lemosho is the western itinerary many climbers choose when they want more acclimatisation nights. Separate Shira nights, a Lava Tower day, and steady Barranco–Karanga–Barafu stages give time without rushing height gain.",
      "kili.p.northern9.title": "9 days Northern Circuit",
      "kili.p.northern9.summary": "Nine days is the long northern loop on Mount Kilimanjaro: western forest start, Shira Plateau, then quiet camps around the north side before School Hut. For travellers who can give Kilimanjaro real time — the fullest profile for gradual height gain.",
      "title.safaris": "Tanzania Safari Packages | Serengeti, Tarangire, Ngorongoro, Kilimanjaro | Biafra Tours Safari",
      "safaris.h1": "Tanzania safari packages — Serengeti to Kilimanjaro",
      "safaris.how.kicker": "How to book",
      "safaris.how.h2": "Pick a package, send your dates, receive a written quotation.",
      "safaris.how.p.html": "Every package below is privately arranged. When you book, choose mid-range tented camps, luxury camps or luxury lodges. Complete the form, then send on WhatsApp <strong>0786978076</strong>. Quotation written on request.",
      "safaris.bw1.span": "1 · Recommended",
      "safaris.bw1.strong": "Booking form",
      "safaris.bw1.p": "Enter your details first. We open WhatsApp on 0786978076 with your request ready to send.",
      "safaris.bw2.span": "2 · Call",
      "safaris.bw2.p": "The same number for climbs, wildlife safaris and Zanzibar packages.",
      "safaris.bw3.span": "3 · Full form",
      "safaris.bw3.strong": "Contact page",
      "safaris.bw3.p": "Use the longer enquiry form if you prefer more detail before messaging.",
      "safaris.split.mainland": "Mainland Tanzania",
      "safaris.split.mainland.strong": "Kilimanjaro, Serengeti, Ngorongoro, Ruaha",
      "safaris.split.mainland.p": "Game drives and mountain treks on the mainland.",
      "safaris.split.znz": "Zanzibar beaches",
      "safaris.split.znz.strong": "Nungwi, Kendwa, Paje, Stone Town",
      "safaris.split.znz.p": "Island days only — no national-park game drive.",
      "sg.kili.h2": "Kilimanjaro & mountains",
      "sg.kili.p": "Treks start from Moshi under the mountain. We confirm route, porter arrangements and park fees in writing before you leave town — <em>pole pole</em> pacing, not a race to the summit.",
      "sg.north.h2": "Northern circuit safaris",
      "sg.north.p": "Tarangire’s river elephants, Manyara’s rift forest, a crater morning, then Serengeti days placed for your season — the northern circuit as locals actually drive it.",
      "sg.south.h2": "Southern & remote parks",
      "sg.south.p": "Ruaha and Nyerere: river country, walking and boat days, fewer vehicles than Seronera. Usually reached by light aircraft from Arusha or the north.",
      "sg.combo.h2": "Mountain + safari",
      "sg.combo.p": "Summit first while legs are fresh, rest in Moshi, then continue by safari vehicle into the northern parks.",
      "sg.day.h2": "Culture from Moshi",
      "sg.day.p": "Chagga coffee farms above Moshi, waterfalls and cultural days that fit before or after a climb — mainland life between the mountain and the parks.",
      "sg.beach.h2": "Beach stays on their own",
      "sg.beach.p": "Stone Town’s alleys, spice farms, dhow days and Unguja beaches. No mainland game drive — book the island on its own when you want salt water after (or instead of) the dust.",
      "sg.sz.h2": "Bush and beach in one booking",
      "sg.sz.p": "For travellers who want parks and the island in one booking. Mainland and Zanzibar packages above can still be booked separately.",
      "title.destinations": "Tanzania Destinations | Serengeti, Tarangire, Ngorongoro, Kilimanjaro | Biafra Tours Safari",
      "dest.kicker": "Destinations",
      "dest.h1": "Tanzania destinations — Serengeti, Tarangire, Ngorongoro & Kilimanjaro",
      "title.experiences": "Private Safari Experiences from Arusha | Biafra Tours Safari",
      "exp.kicker": "Experiences",
      "exp.h1": "Private safari experiences with Biafra Tours Safari",
      "title.gallery": "Photo Gallery | Tanzania Safari Photos | Biafra Tours Safari",
      "gallery.kicker": "Photographs from the road",
      "gallery.h1": "Tanzania safari photo gallery",
      "title.stories": "Travel Stories | Field Notes from Tanzania | Biafra Tours Safari",
      "stories.kicker": "Field notes",
      "stories.h1": "Travel stories from Tanzania safaris",
      "title.home": "Biafra Tours Safari | Private Tanzania Safaris & Kilimanjaro from Arusha",
      "tour.0.title": "Kilimanjaro Lemosho",
      "tour.0.desc": "Walk the scenic western approach to Uhuru Peak with extra nights for acclimatisation, a private guide team and Moshi as your base. Porter loads and park fees appear in your written quotation before any deposit.",
      "tour.1.title": "Machame Route",
      "tour.1.desc": "The classic tented “Whiskey” route: rainforest to Barranco Wall to the summit push. Ideal if you want a proven itinerary and strong acclimatisation without the longer Lemosho schedule.",
      "tour.2.title": "Marangu Route",
      "tour.2.desc": "The hut route for travellers who prefer mountain huts and a shorter schedule. Still a serious high-altitude trek — we confirm days, fees and guiding in writing before you leave Moshi.",
      "tour.3.title": "Rongai Route",
      "tour.3.desc": "A quieter northern approach that often stays drier when the southern slopes are wet. Private guiding, tented camps and a clear quotation before you book.",
      "tour.4.title": "Mount Meru",
      "tour.4.desc": "Climb Socialist Peak in Arusha National Park — a serious mountain in its own right and the best warm-up before Kilimanjaro. Wildlife on the lower slopes comes with the trail.",
      "tour.5.title": "Northern Classic",
      "tour.5.desc": "Tarangire, Ngorongoro and Serengeti in one booking: elephants among Tarangire baobabs, a focused morning on the Ngorongoro Crater floor, then full Serengeti days with a private vehicle and guide. Choose mid-range tented camps, luxury camps or luxury lodges when you enquire.",
      "tour.6.title": "Great Migration",
      "tour.6.desc": "Follow the herds where they actually are: southern calving around Ndutu, or northern river country in the dry months. We place camps in the weeks before travel so your safari sits with the migration, not an empty plain.",
      "tour.7.title": "Serengeti &amp; Crater",
      "tour.7.desc": "Extra nights on the Serengeti for lion, leopard and cheetah, then a proper crater morning for dense wildlife and black rhino habitat. For travellers who want more time with big cats.",
      "tour.8.title": "Short northern safari",
      "tour.8.desc": "Tarangire, Manyara and Ngorongoro when time is short — after a climb, or when you still want the bush without a full circuit. Private vehicle, private guide, quotation on request.",
      "tour.9.title": "Family safari",
      "tour.9.desc": "Shorter drives, flexible picnic stops and a guide who works comfortably with children. The same northern parks, paced so the whole family can enjoy the day.",
      "tour.10.title": "Honeymoon safari",
      "tour.10.desc": "A private vehicle, quieter camp choices and a schedule written around the two of you — Serengeti plains, Ngorongoro and sundowners when the lodge can deliver them well.",
      "tour.11.title": "Day trips &amp; short escapes",
      "tour.11.desc": "A single-park day from Moshi or Arusha: Tarangire elephants or a Ngorongoro Crater descent. Ideal when you cannot take a full multi-day safari yet still want a proper game drive.",
      "tour.12.title": "Southern parks",
      "tour.12.desc": "Fly into southern Tanzania for river country, walking safaris and boat days with fewer vehicles than the northern circuit. Ruaha’s Great Ruaha River and Nyerere’s Rufiji channels in one remote week.",
      "tour.13.title": "Nyerere boat safari",
      "tour.13.desc": "Boat the Rufiji channels, drive quieter tracks and walk where the park allows. Hippo, crocodile, elephant and wild dog country — remote, river-led and privately guided.",
      "tour.14.title": "Ruaha only",
      "tour.14.desc": "Elephant, lion and outstanding birdlife along the Great Ruaha River. Walking with an armed ranger, dry-season river drives and space that the northern parks rarely match.",
      "tour.15.title": "Lemosho + Serengeti",
      "tour.15.desc": "Summit Africa’s highest mountain on Lemosho, rest in Moshi, then continue into the Serengeti and Ngorongoro. Mountain and wildlife in one carefully paced journey.",
      "tour.16.title": "Machame + safari",
      "tour.16.desc": "Machame summit week, then two quieter nights in Tarangire or Ngorongoro. Climb first while legs are fresh; finish with classic northern game drives.",
      "tour.17.title": "Meru + short safari",
      "tour.17.desc": "A shorter mountain in Arusha National Park, then Tarangire and Ngorongoro. Strong value when you want height and wildlife without a full Kilimanjaro week.",
      "tour.18.title": "Chagga coffee tour",
      "tour.18.desc": "Walk a working coffee shamba on the slopes above Moshi, meet the growers and taste at the source. An easy half day before or after your climb.",
      "tour.19.title": "Materuni waterfalls",
      "tour.19.desc": "A full day on Kilimanjaro’s lower slopes: the waterfall walk, a coffee-farm visit and lunch with the host family. Ideal between arrival and your trek.",
      "tour.20.title": "Kikuletwa Hot Springs",
      "tour.20.desc": "Swim the clear spring pools at Chemka under the trees — a restorative day trip from Moshi when you want water and shade after travel or a climb.",
      "tour.21.title": "Maasai cultural visit",
      "tour.21.desc": "A hosted visit only when the community has agreed that week. Hosts are paid directly. An honest cultural day alongside — never instead of — your wildlife focus.",
      "tour.22.title": "Beach escape",
      "tour.22.desc": "Boutique hotels on Nungwi, Kendwa or the east coast. Soft days set by the tide — no national park, no game drive — just salt water after (or instead of) the bush.",
      "tour.23.title": "Stone Town &amp; Nungwi",
      "tour.23.desc": "Coral-stone alleys and carved doors in UNESCO Stone Town, a spice-farm morning, then swimming days on the north coast at Nungwi.",
      "tour.24.title": "Sunset dhow",
      "tour.24.desc": "Board a traditional dhow from Stone Town harbour and watch the sun drop into the Indian Ocean. A simple, memorable island evening — quotation on request.",
      "tour.25.title": "Prison Island &amp; Nakupenda",
      "tour.25.desc": "Giant tortoises on Prison Island, then a swim stop on Nakupenda sandbank. The classic Zanzibar day out from Stone Town harbour.",
      "tour.26.title": "Spice farm",
      "tour.26.desc": "Walk a working plantation with a local guide — cloves, cinnamon, vanilla and tasting as you go. A half day that explains why the Spice Islands earned the name.",
      "tour.27.title": "Jozani Forest",
      "tour.27.desc": "Seek the red colobus monkey in Jozani’s forest and mangroves — the island’s green heart between Stone Town and the south.",
      "tour.28.title": "Honeymoon beach",
      "tour.28.desc": "A quiet boutique beach hotel, private transfers and quiet coast days for two. Stand-alone island romance with no game drive unless you add one.",
      "tour.29.title": "Mnemba reef and dolphins",
      "tour.29.desc": "Boat from the north coast to clear water off Mnemba for snorkelling with a local crew. Dolphins are possible, never promised. Quotation written on request.",
      "tour.30.title": "Clear kayak, Kendwa",
      "tour.30.desc": "Paddle a transparent kayak over Kendwa’s pale sand shelf — the water stays the view. Session length set for your group; quotation on request.",
      "tour.31.title": "North coast, reef and sunset",
      "tour.31.desc": "Stone Town and spices, Prison Island, Nungwi’s pale sand, a Mnemba morning and Kendwa sunsets — a full north-island week confirmed day by day in writing.",
      "tour.32.title": "East coast and the south",
      "tour.32.desc": "Palm beach at Paje, Jambiani’s village shore, Kuza Cave and a Menai Bay boat day when the sea allows. East-coast rhythm for travellers who like wind and space.",
      "tour.33.title": "Jozani, Paje and The Rock",
      "tour.33.desc": "Red colobus in the morning, then east-coast sand and lunch at The Rock when the tide allows. One full island day with a clear written plan.",
      "tour.34.title": "Safari + Zanzibar",
      "tour.34.desc": "Wildlife on the northern circuit first, then a flight to Zanzibar: Stone Town, spice farm and quiet beach days. Bush and beach in one booking — hotels confirmed before deposit.",
      "tour.35.title": "Kilimanjaro + Zanzibar",
      "tour.35.desc": "Summit week on Kilimanjaro, then a flight to the island and soft recovery days on the coast. Mountain first, salt water after — one continuous journey.",

      "safaris.cta.h2": "Choose a package, complete the form, then send on WhatsApp.",
      "dest.cultural.title": "Cultural visits &amp; Maasai days",
      "dest.cultural.p": "From our base at Maji ya chai near Doly Estate, Arumeru, we arrange respectful cultural visits with Maasai hosts — meeting families, hearing stories of pastoral life, and joining dance when invited. These days sit naturally before or after a northern-circuit safari and are never staged as a theme-park stop.",
      "dest.meru.title": "Mount Meru",
      "dest.meru.p": "Mount Meru rises above Arusha National Park to Socialist Peak at 4,566 metres. It is a serious three- or four-day climb — steeper in places than many Kilimanjaro days — and a strong choice when you want height, acclimatisation practice, or a shorter mountain week. Wildlife on the lower slopes (giraffe, buffalo, colobus monkeys) comes with the trail.",
      "dest.manyara.title": "Lake Manyara National Park",
      "dest.manyara.p": "Lake Manyara National Park sits under the western wall of the Great Rift Valley. Groundwater forest fed by natural springs opens onto grassland and the alkaline lake, which draws flamingos and other waterbirds when conditions allow. Hippo pools, baboons in the forest, elephants and — occasionally — the park’s well-known tree-climbing lions are part of the same compact landscape between Tarangire and Ngorongoro.",
      "dest.zanzibar.title": "Zanzibar",
      "dest.zanzibar.p": "Stone Town of Zanzibar is a UNESCO World Heritage Site of coral-stone houses, carved doors, alleyways and a working harbour. Unguja’s north coast — Nungwi and Kendwa — offers swimming through much of the year. The east coast (Paje, Jambiani and neighbours) is known for white sand, kite winds and tides that can pull far out at low water. Pemba lies further north across the channel for travellers who want a quieter island rhythm.",
      "dest.nyerere.title": "Nyerere National Park",
      "dest.nyerere.p": "Nyerere National Park was gazetted in 2019 from a large part of the former Selous Game Reserve. It is Tanzania’s largest national park at about 30,893 square kilometres. The Rufiji River and its lakes and channels shape the visit: boat safaris, game drives on quieter tracks, and walking in designated areas with an armed ranger. Elephant, lion, hippo, crocodile and wild dog are among the wildlife that define the park’s reputation.",
      "dest.kitulo.title": "Kitulo National Park",
      "dest.kitulo.p": "Kitulo covers about 413 square kilometres of montane grassland between the Poroto, Kipengere and Livingstone ranges. Locally it is called Bustani ya Mungu — the Garden of God — for the wildflowers, including many orchids, that paint the plateau mainly from December to April after the rains. This is walking and birdwatching country, not a classic Big Five game-drive park.",
      "dest.ruaha.title": "Ruaha National Park",
      "dest.ruaha.p": "Ruaha is Tanzania’s second-largest national park after Nyerere — roughly 20,000 square kilometres of miombo woodland, open savannah and riverine habitat along the Great Ruaha River. In the dry season the river and sand rivers pull elephant, lion, giraffe and a long bird list into view. Lion prides here can be large; wild dog are seen in some seasons. The park still feels remote compared with the northern circuit.",
      "dest.tarangire.title": "Tarangire National Park",
      "dest.tarangire.p": "Tarangire covers about 2,850 square kilometres south-west of Arusha. In the dry months — typically June to October — the Tarangire River and remaining waterholes draw large elephant herds into the park, often among the baobab woodland that gives the landscape its character. Predators, zebra, giraffe, buffalo and rich birdlife share the same river country.",
      "dest.kilimanjaro.title": "Kilimanjaro National Park",
      "dest.kilimanjaro.p": "Mount Kilimanjaro is Africa’s highest mountain at 5,895 metres on Uhuru Peak (Kibo). Mawenzi and Shira are the companion volcanic cones. The national park is managed by TANAPA; most climbs start from Moshi or Marangu. You walk through rainforest, heather and alpine desert before the summit push — a high-altitude trek, not a technical rock climb, but altitude still decides who reaches the top.",
      "dest.ngorongoro.title": "Ngorongoro",
      "dest.ngorongoro.p": "The Ngorongoro Conservation Area is a UNESCO World Heritage Site managed by the Ngorongoro Conservation Area Authority. Its centrepiece is the Ngorongoro Crater — an intact volcanic caldera about 20 kilometres across, with a floor of roughly 260 square kilometres. Game drives happen on that floor: black rhino, lion, elephant, buffalo, hippo and, when the soda lake holds water, flamingo and other waterbirds.",
      "dest.serengeti.title": "Serengeti National Park",
      "dest.serengeti.p": "In the Maasai language (Maa), Serengeti means “endless plains” — the name the Maasai gave this open grassland long before it became a national park. The park covers about 14,763 square kilometres of short-grass plains, woodland and granite kopjes, and sits at the heart of the Serengeti–Mara ecosystem — a UNESCO World Heritage Site. Guides here do not chase a fixed route; we watch the rains, the grass and the radio chatter from other vehicles.",
      "exp.s0.h2": "Wildlife safaris",
      "exp.s1.h2": "The Big Five",
      "exp.s2.h2": "The Great Migration",
      "exp.s3.h2": "Walking safaris",
      "exp.s4.h2": "Mountain trekking",
      "exp.s5.h2": "Culture, coffee and the coast",
      "exp.s6.h2": "Also arranged",
      "story.s0.h2": "Dust on the short grass",
      "story.s1.h2": "The road down",
      "story.s2.h2": "Cloud on the shamba",
      "story.s3.h2": "Balloons before the sun is gone",
      "story.s4.h2": "The lens stays on the beanbag",
      "story.s5.h2": "Stop for the evening",
      "gal.s0.h2": "Photos for each park and the coast.",
      "title.credits": "Photograph Credits | Biafra Tours Safari",
      "home.promise": "Private guides. Clear quotations. Steady days.",
      "dest.arusha.title": "Arusha National Park",
      "dest.arusha.p": "Arusha National Park sits on the doorstep of town — Momella Lakes, forest trails toward Tululusia waterfall, and open glades where giraffe and buffalo graze under Mount Meru’s silhouette. Walking with an armed ranger is the natural way to see the park up close when the day is not a summit climb.",
      "meta.home": "Biafra Tours Safari (biafratourssafari) — private wildlife safaris from Arusha since January 2025. Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru. WhatsApp 0786978076.",
      "meta.about": "About Biafra Tours Safari — operating since January 2025 from Maji ya chai near Doly Estate, Arumeru, Arusha. P.O. BOX 16438. Private safaris, Kilimanjaro and Mount Meru. Contact Safarioiseauoiseau@yahoo.com.",
      "meta.contact": "Book Biafra Tours Safari: WhatsApp 0786978076, email Safarioiseauoiseau@yahoo.com. Arusha, Tanzania — P.O. BOX 16438, Maji ya chai near Doly Estate, Arumeru.",
      "meta.safaris": "Private Tanzania safari packages from Arusha: Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru. EUR trek prices. Book with Biafra Tours Safari.",
      "meta.destinations": "Explore Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro, Mount Meru and Arusha National Park with Biafra Tours Safari, based in Arusha, Tanzania.",
      "meta.kili": "Kilimanjaro climbing packages from Arusha — Marangu, Machame, Lemosho, Rongai, Umbwe and Northern Circuit. Private crews. Book Biafra Tours Safari.",
      "meta.experiences": "Wildlife safaris, Great Migration, walking safaris, Kilimanjaro trekking and cultural days with Biafra Tours Safari in Arusha, Tanzania.",
      "meta.gallery": "Safari photo gallery from Biafra Tours Safari — Serengeti, Ngorongoro, Kilimanjaro, Tarangire, Manyara, Arusha National Park, Ruaha, Nyerere, Kitulo and Zanzibar.",
      "meta.stories": "Field notes from the Serengeti, Ngorongoro and the coffee slopes above Moshi — travel stories from Biafra Tours Safari in Arusha.",
      "meta.credits": "Photograph credits for images used on the Biafra Tours Safari website.",
    },
    fr: {
      "nav.home": "Accueil",
      "nav.about": "À propos",
      "nav.explore": "Explorer",
      "nav.destinations": "Destinations",
      "nav.experiences": "Expériences",
      "nav.safaris": "Safaris",
      "nav.kilimanjaro": "Kilimandjaro",
      "nav.gallery": "Galerie",
      "nav.stories": "Récits",
      "nav.book": "Réserver",
      "nav.cta": "Parlons-en",
      "nav.reserve": "Réserver",
      "nav.menu": "Ouvrir le menu",
      "nav.lang": "Langue",
      "nav.primary": "Principal",
      "skip": "Aller au contenu",
      "footer.tag": "Safaris privés depuis Arusha.",
      "footer.explore": "Explorer",
      "footer.destinations": "Destinations",
      "footer.contact": "Contact",
      "footer.booking": "Formulaire de réservation",
      "footer.credits": "Crédits photos",
      "footer.find": "Retrouvez-nous sur",
      "footer.start": "Commencer la réservation",
      "footer.travel": "Voyager · Explorer · Découvrir",
      "footer.whatsapp": "WhatsApp 0786978076",
      "footer.address": "B.P. 16438 · Maji ya chai, près de Doly Estate, Arumeru · Arusha, Tanzanie",
      "pkg.book": "Réserver maintenant",
      "pkg.bookClimb": "Réserver maintenant",
      "pkg.details": "Détails",
      "pkg.more": "En savoir plus",
      "common.tourDetails": "Détails du circuit",
      "ribbon.safari": "Safari",
      "ribbon.trek": "Trek",
      "ribbon.featured": "À la une",
      "ribbon.seasonal": "Saisonnier",
      "ribbon.coast": "Côte",
      "wa.float": "WhatsApp",
      "pkg.kicker": "Circuits principaux",
      "pkg.heading": "Six voyages que nous réservons le plus.",
      "pkg.intro": "Serengeti, Tarangire, lac Manyara, Ngorongoro, Kilimandjaro et mont Meru — véhicules privés, guides privés, devis écrits depuis Arusha.",
      "pkg.intro.safaris": "Serengeti, Tarangire, lac Manyara, Ngorongoro, Kilimandjaro et mont Meru. Combinaisons et extensions Zanzibar plus bas.",
      "pkg.serengeti.title": "Serengeti",
      "pkg.serengeti.summary": "Prairie ouverte, pays des prédateurs et troupeaux de migration — safaris privés calés sur où se trouve réellement la faune.",
      "pkg.tarangire.title": "Tarangire",
      "pkg.tarangire.summary": "Baobabs et troupeaux d’éléphants en saison sèche le long de la rivière Tarangire — une belle première journée depuis Arusha.",
      "pkg.manyara.title": "Lac Manyara",
      "pkg.manyara.summary": "Forêt de sources sous l’escarpement du Rift, oiseaux du lac et journée compacte entre Tarangire et Ngorongoro.",
      "pkg.manyara.summary.short": "Forêt de sources sous l’escarpement du Rift, oiseaux du lac et journée compacte entre Tarangire et Ngorongoro.",
      "pkg.ngorongoro.title": "Ngorongoro",
      "pkg.ngorongoro.summary": "Une matinée au cratère pour la faune résidente, l’air des hauts plateaux et le pays pastoral masaï sur la rim.",
      "pkg.kili.title": "Kilimandjaro",
      "pkg.kili.summary": "Voies vers Uhuru Peak avec équipes privées. Voir les voies et prix de départ sur notre page treks Kilimandjaro.",
      "pkg.kili.routes": "Voir les voies & prix",
      "pkg.kili.routesShort": "Voies & prix Kilimandjaro",
      "pkg.meru.title": "Mont Meru",
      "pkg.meru.summary": "Une ascension plus courte mais sérieuse au-dessus d’Arusha — girafe et buffle en bas, nuit de sommet en altitude, excellent entraînement.",
      "pkg.meru.summary.short": "Une ascension plus courte mais sérieuse au-dessus d’Arusha — faune en bas, nuit de sommet en altitude.",
      "pkg.all": "Tous les circuits & combinaisons",
      "pkg.planTrip": "Commencer à planifier votre voyage",
      "home.cta.explore": "Explorer la Tanzanie",
      "home.intro.kicker": "Biafra Tours Safari · Arusha",
      "home.intro.h2": "Des safaris privés depuis Arusha.",
      "home.intro.p": "Des safaris à l’aube dans le Serengeti aux matinées au cratère de Ngorongoro et aux jours calmes après le Kilimandjaro, nous planifions des voyages privés. Chaque itinéraire est écrit avant tout paiement — saisons, camps et frais de parc sont clairs dès le début.",
      "home.dest.kicker": "Destinations",
      "home.dest.h2": "Des plaines du nord à l’océan Indien.",
      "home.dest.p": "Serengeti, Tarangire, lac Manyara, Ngorongoro, Kilimandjaro et mont Meru — plus le parc national d’Arusha et les visites culturelles. Nous expliquons saisons et faune pour que vous arriviez en sachant ce que fait le pays.",
      "home.serengeti.h3": "Parc national du Serengeti",
      "home.serengeti.p": "Nommé par les Masaï pour les « plaines sans fin » — troupeaux saisonniers, grands félins résidents, et camps placés là où sont les animaux ce mois-ci.",
      "home.ngorongoro.h3": "Ngorongoro",
      "home.ngorongoro.p": "Une descente matinale sur le fond du cratère : rhinocéros noir, lion et éléphant dans un même bol volcanique.",
      "home.kili.h3": "Kilimandjaro",
      "home.kili.p": "Le plus haut sommet d’Afrique à 5 895 m — grimpé pole pole depuis Moshi sur Machame, Lemosho ou Marangu.",
      "home.tarangire.h3": "Tarangire",
      "home.tarangire.p": "Baobabs et troupeaux d’éléphants en saison sèche le long de la rivière Tarangire — une belle première journée.",
      "home.meru.h3": "Mont Meru",
      "mosaic.meru": "Une ascension de 3–4 jours au-dessus d’Arusha — faune en bas, nuit de sommet en altitude.",
      "home.manyara.h3": "Lac Manyara",
      "mosaic.manyara": "Forêt du Rift, oiseaux du lac et journée compacte entre Tarangire et le cratère.",
      "home.feature.kicker": "Circuit du nord",
      "home.feature.h2": "Northern Classic — Tarangire, Ngorongoro et Serengeti.",
      "home.feature.p": "Éléphants parmi les baobabs, une matinée au cratère, puis des journées complètes dans le Serengeti — véhicule et guide privés.",
      "home.feature.cta": "Voir ce circuit",
      "home.editorial.h2": "La faune d’abord. Puis la côte si vous le souhaitez.",
      "home.editorial.p": "Nous commençons par safaris et montagnes — troupeaux du Serengeti, matinées au cratère, ascensions du Kilimandjaro — puis Zanzibar quand le voyage appelle l’île.",
      "home.culture.kicker": "Hauts plateaux masaï",
      "home.culture.h2": "La culture près du cratère et des plaines sans fin.",
      "home.culture.p": "Les hauts plateaux de Ngorongoro restent un pays pastoral. Quand les permis le permettent, nous organisons des visites culturelles respectueuses — couleurs de shuka, perles et récits au rythme masaï — jamais mises en scène pour la seule photo.",
      "title.about": "À propos d’Biafra Tours Safari | Arusha, Tanzanie depuis janvier 2025",
      "about.kicker": "À propos de nous",
      "about.h1": "À propos d’Biafra Tours Safari — Arusha depuis janvier 2025",
      "about.mark": "Biafra Tours Safari — Safaris privés depuis Arusha. Basés à Arusha. B.P. 16438 · Maji ya chai, près de Doly Estate, Arumeru.",
      "about.company.kicker": "L’entreprise",
      "about.company.h2": "Qui nous sommes.",
      "about.story": "Biafra Tours Safari est une entreprise qui a commencé ses activités en janvier 2025. C’est une entreprise qui travaille avec intégrité, honnêteté et dans le respect de toutes les règles professionnelles. Nous offrons un service d’excellence et prenons soin de nos clients. Chaque client a de la valeur pour nous. Nous travaillons avec tout le monde, sans discrimination.",
      "about.arrange.kicker": "Ce que nous organisons",
      "about.northern.title": "Circuit du nord",
      "about.northern.p": "Éléphants de Tarangire, forêt du Rift à Manyara, matinée au cratère, puis jours Serengeti selon votre saison — d’une boucle courte à une quinzaine.",
      "about.mountains.title": "Les montagnes",
      "about.mountains.p": "Kilimandjaro sur Machame, Lemosho et Marangu, plus le mont Meru dans le parc national d’Arusha pour une ascension plus courte.",
      "about.cultural.title": "Journées culturelles",
      "about.cultural.p": "Visites masaï près d’Arusha et d’Arumeru — rencontrer les hôtes, écouter les récits, et danser quand on vous y invite.",
      "about.book.title": "Comment réserver",
      "about.book.p.html": "WhatsApp <a href=\"https://wa.me/255786978076\">0786978076</a>, e-mail <a href=\"mailto:Safarioiseauoiseau@yahoo.com\">Safarioiseauoiseau@yahoo.com</a>, ou le formulaire de réservation. Tous les circuits sont sur la page Safaris.",
      "about.cap.lioness": "Lionne dans les plaines",
      "about.cap.giraffe": "Girafe sous le ciel ouvert",
      "about.cap.cheetahs": "Guépards dans les plaines",
      "about.cap.cruiser": "Notre Land Cruiser safari",
      "about.cap.guide": "Nos guides sur le terrain",
      "about.cap.group": "Visite culturelle avec les voyageurs",
      "about.cap.serval": "Serval dans l’herbe",
      "title.contact": "Contact Biafra Tours Safari | WhatsApp 0786978076",
      "contact.kicker": "Réserver depuis Arusha",
      "contact.h1": "Réservez Biafra Tours Safari depuis Arusha",
      "contact.m1.span": "Méthode 1 · Recommandée",
      "contact.m1.strong": "Remplissez le formulaire ci-dessous",
      "contact.m1.p": "Saisissez d’abord vos coordonnées. À l’envoi, nous ouvrons WhatsApp sur 0786978076 avec votre demande prête à envoyer.",
      "contact.m2.span": "Méthode 2",
      "contact.m2.strong": "Appelez le 0786978076",
      "contact.m2.p": "Le même numéro pour les départs urgents ou si vous préférez parler au bureau.",
      "contact.m3.span": "Méthode 3",
      "contact.m3.strong": "WhatsApp 0786978076",
      "contact.m3.p": "Écrivez directement au bureau si vous connaissez déjà le circuit et les dates.",
      "contact.after": "Après votre message, nous envoyons un devis écrit avec itinéraire, niveau d’hébergement, frais de parc et total. Vous confirmez avant tout acompte.",
      "contact.desk.kicker": "Le bureau",
      "contact.desk.p": "Arusha, Tanzanie. B.P. 16438 · Maji ya chai, près de Doly Estate, Arumeru. La plupart des voyageurs arrivent via l’aéroport international du Kilimandjaro (JRO) ou l’aéroport d’Arusha (ARK).",
      "contact.waCall": "WhatsApp / Appel :",
      "contact.email": "E-mail :",
      "contact.address": "Adresse :",
      "contact.follow": "Suivre :",
      "contact.allPackages": "Voir tous les circuits",
      "contact.form.kicker": "Formulaire → WhatsApp",
      "form.name": "Nom",
      "form.email": "E-mail",
      "form.phone": "Téléphone / WhatsApp",
      "form.travellers": "Voyageurs",
      "form.dates": "Dates de voyage",
      "form.package": "Circuit",
      "form.accommodation": "Hébergement",
      "form.message": "Message",
      "form.fullName": "Nom complet",
      "form.selectedPackage": "Circuit choisi",
      "form.submitContact": "Planifier mon voyage sur WhatsApp",
      "form.submitModal": "Envoyer la demande sur WhatsApp",
      "form.chooseLevel": "Choisir un niveau",
      "form.acc.mid": "Camp de tente milieu de gamme",
      "form.acc.luxCamp": "Camp de luxe",
      "form.acc.luxLodge": "Lodge de luxe",
      "form.acc.mix": "Mélange camp et lodge",
      "form.acc.advise": "Conseillez-moi",
      "form.ph.dates": "Juin 2026, 8 jours",
      "form.ph.message": "Dites-nous qui voyage et quel circuit vous souhaitez réserver.",
      "form.ph.messageShort": "Quelque chose à savoir…",
      "form.opt.advise": "Pas sûr — conseillez-moi",
      "modal.kicker": "Formulaire de réservation",
      "modal.title": "Envoyez votre demande",
      "modal.lead": "Remplissez le formulaire. À l’envoi, nous ouvrons WhatsApp 0786978076 avec votre demande prête à envoyer.",
      "modal.close": "Fermer le formulaire",
      "modal.openingOrder": "Ouverture de WhatsApp 0786978076 avec votre demande…",
      "modal.openingBooking": "Ouverture de WhatsApp 0786978076 avec votre réservation…",
      "fab.aria": "Discuter avec l’assistant voyage sur WhatsApp 0786978076",
      "title.kili": "Voies et prix Kilimandjaro | Biafra Tours Safari",
      "kili.kicker": "Treks Kilimandjaro",
      "kili.h1": "Voies du Kilimandjaro et prix de départ",
      "kili.lede": "Machame, Lemosho, Marangu, Rongai, Umbwe et le Northern Circuit — équipes de guides privées depuis Arusha. Confirmez saison, taille du groupe et inclusions lorsque vous nous écrivez.",
      "kili.routesKicker": "Voies & prix de départ",
      "kili.routesH2": "Choisissez votre voie du Kilimandjaro.",
      "kili.routesP": "Frais de parc, salaires d’équipe et logistique Arusha figurent dans le devis écrit avant paiement.",
      "kili.perPerson": "par personne",
      "kili.backSafaris": "Tous les safaris & treks",
      "kili.ribbon": "Trek",
      "kili.p.marangu2.title": "Randonnée Marangu 2 jours",
      "kili.p.marangu2.summary": "Chaque visite du Kilimandjaro n’exige pas une tentative de sommet. Cette courte nuit Marangu à Mandara Hut convient à qui veut la forêt, un refuge, et de belles vues sans cinq nuits ou plus en altitude.",
      "kili.p.marangu5.title": "Voie Marangu 5 jours",
      "kili.p.marangu5.summary": "Sur le Kilimandjaro, la voie Marangu offre des refuges, une ligne forêt–selle, et une poussée de minuit depuis Kibo. Ce plan de cinq jours est une tentative de sommet compacte en refuge — avec une fenêtre d’acclimatation plus serrée.",
      "kili.p.machame6.title": "Voie Machame 6 jours",
      "kili.p.machame6.summary": "Sur le Kilimandjaro, la ligne sud Machame traverse forêts, épaule de Shira, journée Lava Tower, puis le mur de Barranco et la fin du circuit sud. Scenic et exigeante — pour les campeurs prêts pour une semaine Machame.",
      "kili.p.marangu6.title": "Voie Marangu 6 jours",
      "kili.p.marangu6.summary": "Les mêmes refuges que le plan de cinq jours — avec une nuit plus calme ajoutée à Horombo. Ce jour en plus donne plus de temps avant la selle alpine et la longue nuit depuis Kibo.",
      "kili.p.umbwe6.title": "Voie Umbwe 6 jours",
      "kili.p.umbwe6.summary": "Umbwe est la crête sud abrupte du Kilimandjaro : forêt étroite, gain d’altitude rapide, moins de monde que Machame. Pour randonneurs solides qui veulent une ligne directe et savent qu’un calendrier serré laisse peu de marge.",
      "kili.p.lemosho7.title": "Voie Lemosho 7 jours",
      "kili.p.lemosho7.summary": "Forêt ouest, plateau de Shira, puis le rythme Barranco–Karanga–Barafu. Sept jours équilibrent un début plus calme et assez de nuits pour bien s’acclimater avant l’ascension de nuit.",
      "kili.p.machame7.title": "Voie Machame 7 jours",
      "kili.p.machame7.summary": "Sept jours sur Machame gardent le spectacle forêt–Barranco, puis séparent Karanga et Barafu pour que le matin du sommet parte avec une approche plus courte derrière vous. Un excellent choix camping sud.",
      "kili.p.rongai7.title": "Voie Rongai 7 jours",
      "kili.p.rongai7.summary": "Approchez le Kilimandjaro par le nord côté Kenya : air plus sec, landes ouvertes, moins de monde qu’au sud. Rongai convient à qui veut un trek plus calme et la ligne de sommet Gilman’s Point.",
      "kili.p.lemosho8.title": "Voie Lemosho 8 jours",
      "kili.p.lemosho8.summary": "Huit jours sur Lemosho est l’itinéraire ouest que beaucoup choisissent quand les chances de sommet comptent le plus. Nuits Shira séparées, journée Lava Tower, et étapes Barranco–Karanga–Barafu sans précipiter l’altitude.",
      "kili.p.northern9.title": "Northern Circuit 9 jours",
      "kili.p.northern9.summary": "Neuf jours : la longue boucle nord du Kilimandjaro — départ forêt ouest, plateau de Shira, puis camps calmes au nord avant School Hut. Pour qui peut donner du vrai temps à la montagne — le profil le plus complet pour gagner l’altitude progressivement.",
      "title.safaris": "Circuits safari Tanzanie | Serengeti, Tarangire, Ngorongoro, Kilimandjaro | Biafra Tours Safari",
      "safaris.h1": "Circuits safari Tanzanie — du Serengeti au Kilimandjaro",
      "safaris.how.kicker": "Comment réserver",
      "safaris.how.h2": "Choisissez un circuit, envoyez vos dates, recevez un devis écrit.",
      "safaris.how.p.html": "Chaque circuit ci-dessous est organisé en privé. À la réservation, choisissez camps milieu de gamme, camps de luxe ou lodges de luxe. Remplissez le formulaire, puis envoyez sur WhatsApp <strong>0786978076</strong>. Devis écrit sur demande.",
      "safaris.bw1.span": "1 · Recommandé",
      "safaris.bw1.strong": "Formulaire de réservation",
      "safaris.bw1.p": "Saisissez d’abord vos coordonnées. Nous ouvrons WhatsApp sur 0786978076 avec votre demande prête à envoyer.",
      "safaris.bw2.span": "2 · Appel",
      "safaris.bw2.p": "Le même numéro pour ascensions, safaris et forfaits Zanzibar.",
      "safaris.bw3.span": "3 · Formulaire complet",
      "safaris.bw3.strong": "Page contact",
      "safaris.bw3.p": "Utilisez le formulaire plus long si vous préférez plus de détail avant d’écrire.",
      "safaris.split.mainland": "Tanzanie continentale",
      "safaris.split.mainland.strong": "Kilimandjaro, Serengeti, Ngorongoro, Ruaha",
      "safaris.split.mainland.p": "Safaris et treks montagne sur le continent.",
      "safaris.split.znz": "Plages de Zanzibar",
      "safaris.split.znz.strong": "Nungwi, Kendwa, Paje, Stone Town",
      "safaris.split.znz.p": "Jours d’île seulement — sans safari en parc national.",
      "sg.kili.h2": "Kilimandjaro & montagnes",
      "sg.kili.p": "Les treks partent de Moshi au pied de la montagne. Nous confirmons voie, porteurs et frais de parc par écrit avant le départ — rythme <em>pole pole</em>, pas une course au sommet.",
      "sg.north.h2": "Safaris du circuit nord",
      "sg.north.p": "Éléphants de rivière à Tarangire, forêt du Rift à Manyara, matinée au cratère, puis jours Serengeti selon votre saison — le circuit nord tel que les locaux le conduisent vraiment.",
      "sg.south.h2": "Parcs du sud & éloignés",
      "sg.south.p": "Ruaha et Nyerere : pays des rivières, marches et jours en bateau, moins de véhicules qu’à Seronera. Souvent accessibles en petit avion depuis Arusha ou le nord.",
      "sg.combo.h2": "Montagne + safari",
      "sg.combo.p": "Sommet d’abord pendant que les jambes sont fraîches, repos à Moshi, puis continuation en véhicule safari dans les parcs du nord.",
      "sg.day.h2": "Culture depuis Moshi",
      "sg.day.p": "Fermes de café chagga au-dessus de Moshi, cascades et journées culturelles avant ou après une ascension — la vie continentale entre montagne et parcs.",
      "sg.beach.h2": "Séjours plage seuls",
      "sg.beach.p": "Ruelles de Stone Town, fermes d’épices, jours en boutre et plages d’Unguja. Sans safari continental — réservez l’île seule quand vous voulez l’eau salée après (ou à la place de) la poussière.",
      "sg.sz.h2": "Brousse et plage en une réservation",
      "sg.sz.p": "Pour qui veut parcs et île dans une seule réservation. Les forfaits continent et Zanzibar ci-dessus peuvent aussi se réserver séparément.",
      "title.destinations": "Destinations Tanzanie | Serengeti, Tarangire, Ngorongoro, Kilimandjaro | Biafra Tours Safari",
      "dest.kicker": "Destinations",
      "dest.h1": "Destinations Tanzanie — Serengeti, Tarangire, Ngorongoro et Kilimandjaro",
      "title.experiences": "Expériences safari privées depuis Arusha | Biafra Tours Safari",
      "exp.kicker": "Expériences",
      "exp.h1": "Expériences safari privées avec Biafra Tours Safari",
      "title.gallery": "Galerie photos | Photos safari Tanzanie | Biafra Tours Safari",
      "gallery.kicker": "Photographies sur la route",
      "gallery.h1": "Galerie photo safari en Tanzanie",
      "title.stories": "Récits de voyage | Notes de terrain en Tanzanie | Biafra Tours Safari",
      "stories.kicker": "Notes de terrain",
      "stories.h1": "Récits de safari en Tanzanie",
      "title.home": "Biafra Tours Safari | Safaris privés et Kilimandjaro depuis Arusha",
      "tour.0.title": "Kilimanjaro Lemosho",
      "tour.0.desc": "Parcourez l’approche ouest scenic vers Uhuru Peak avec des nuits supplémentaires pour l’acclimatation, une équipe de guides privée et Moshi comme base. Charges de porteurs et frais de parc figurent dans le devis écrit avant tout acompte.",
      "tour.1.title": "Voie Machame",
      "tour.1.desc": "La classique voie « Whiskey » en tente : forêt tropicale, mur de Barranco, puis poussée au sommet. Idéale si vous voulez un itinéraire éprouvé et une bonne acclimatation sans le calendrier plus long de Lemosho.",
      "tour.2.title": "Voie Marangu",
      "tour.2.desc": "La voie en refuges pour qui préfère les lodges de montagne et un calendrier plus court. Toujours un trek d’altitude sérieux — nous confirmons jours, frais et guidage par écrit avant de quitter Moshi.",
      "tour.3.title": "Voie Rongai",
      "tour.3.desc": "Une approche nord plus calme, souvent plus sèche quand le sud est humide. Guidage privé, camps sous tente et devis clair avant la réservation.",
      "tour.4.title": "Mont Meru",
      "tour.4.desc": "Grimpez Socialist Peak dans le parc national d’Arusha — une montagne sérieuse à part entière et le meilleur échauffement avant le Kilimandjaro. La faune sur les pentes basses accompagne le sentier.",
      "tour.5.title": "Northern Classic",
      "tour.5.desc": "Éléphants parmi les baobabs, une matinée concentrée au cratère, puis des journées Serengeti — véhicule et guide privés depuis Arusha.",
      "tour.6.title": "Safari Grande Migration",
      "tour.6.desc": "Suivez les troupeaux selon la saison — vêlage à Ndutu ou traversées de rivière au nord — avec des camps placés là où la migration se trouve vraiment.",
      "tour.7.title": "Serengeti & Ngorongoro",
      "tour.7.desc": "Jours Serengeti plus une matinée au cratère : prédateurs, plaines et la caldeira dans un seul circuit privé.",
      "tour.8.title": "Safari nord court",
      "tour.8.desc": "Une boucle compacte Tarangire–Manyara–Ngorongoro (ou Serengeti selon la saison) quand le temps est limité mais la faune reste la priorité.",
      "tour.9.title": "Safari famille nord",
      "tour.9.desc": "Rythme plus doux, camps adaptés aux familles et journées placées pour enfants et adultes — toujours en véhicule privé.",
      "tour.10.title": "Safari lune de miel Tanzanie",
      "tour.10.desc": "Camps soignés, moments plus calmes et un rythme pensé pour deux — faune d’abord, romantisme inclus.",
      "tour.11.title": "Excursion Tarangire ou Ngorongoro",
      "tour.11.desc": "Une journée depuis Arusha : éléphants de Tarangire ou descente matinale dans le cratère de Ngorongoro.",
      "tour.12.title": "Parcs du sud",
      "tour.12.desc": "Une semaine dans le sud : paysages vastes, moins de véhicules, et jours bateau sur le Rufiji quand l’eau le permet.",
      "tour.13.title": "Safari Nyerere (Selous) en bateau",
      "tour.13.desc": "Safari terrestre et bateau dans Nyerere — hippopotames, crocodiles et plaines ouvertes loin de la foule du nord.",
      "tour.14.title": "Safari parc national de Ruaha",
      "tour.14.desc": "Grandes plaines, baobabs et prédateurs du sud — Ruaha pour qui veut de l’espace.",
      "tour.15.title": "Kilimanjaro Lemosho + safari Serengeti",
      "tour.15.desc": "Ascension Lemosho puis jours Serengeti — une seule devis montagne et faune.",
      "tour.16.title": "Kilimanjaro Machame + combo safari",
      "tour.16.desc": "Machame puis un circuit nord court — sommet et faune dans un même plan écrit.",
      "tour.17.title": "Mont Meru + safari court",
      "tour.17.desc": "Ascension Meru puis Tarangire et Ngorongoro — montagne et faune sans une semaine complète au Kilimandjaro.",
      "tour.18.title": "Visite café chagga à Moshi",
      "tour.18.desc": "Visite de ferme café sur les pentes du Kilimandjaro — culture chagga, dégustation et vue sur la montagne.",
      "tour.19.title": "Cascades Materuni & café",
      "tour.19.desc": "Une journée complète sur les basses pentes : marche à la cascade, visite café et déjeuner chez l’hôte. Idéal entre l’arrivée et le trek.",
      "tour.20.title": "Sources chaudes Kikuletwa",
      "tour.20.desc": "Nagez dans les bassins clairs de Chemka sous les arbres — une journée reposante depuis Moshi après le voyage ou une ascension.",
      "tour.21.title": "Visite culturelle masaï",
      "tour.21.desc": "Une visite hébergée seulement quand la communauté a accepté cette semaine. Les hôtes sont payés directement. Une journée culturelle honnête — jamais à la place de votre focus faune.",
      "tour.22.title": "Séjour plage Zanzibar (5–7 jours)",
      "tour.22.desc": "Jours de plage sur Unguja après (ou à la place de) la poussière du safari — hébergement et transferts organisés depuis Arusha.",
      "tour.23.title": "Stone Town & plage Nungwi",
      "tour.23.desc": "Ruelles historiques de Stone Town puis sable et mer à Nungwi — l’île en deux temps.",
      "tour.24.title": "Boutre au coucher du soleil",
      "tour.24.desc": "Sortie en boutre traditionnel au coucher du soleil le long de la côte de Zanzibar.",
      "tour.25.title": "Prison Island & banc de sable Nakupenda",
      "tour.25.desc": "Journée bateau : tortues à Prison Island et banc de sable de Nakupenda dans l’eau claire.",
      "tour.26.title": "Visite ferme d’épices Zanzibar",
      "tour.26.desc": "Promenade guidée dans une ferme d’épices — cannelle, clou de girofle, vanille et dégustations.",
      "tour.27.title": "Forêt de Jozani",
      "tour.27.desc": "Sentiers ombragés et colobes rouges dans la forêt de Jozani.",
      "tour.28.title": "Forfait lune de miel plage Zanzibar",
      "tour.28.desc": "Séjour plage pensé pour deux — calme, mer et rythme doux après le safari.",
      "tour.29.title": "Récif Mnemba et dauphins",
      "tour.29.desc": "Journée récif près de Mnemba — snorkelling et, selon la saison, dauphins au large.",
      "tour.30.title": "Kayak transparent Kendwa",
      "tour.30.desc": "Kayak transparent sur l’eau turquoise peu profonde près de Kendwa.",
      "tour.31.title": "Semaine côte nord Zanzibar",
      "tour.31.desc": "Une semaine sur la côte nord — Nungwi et Kendwa pour mer calme et couchers de soleil.",
      "tour.32.title": "Côte est et sud Zanzibar",
      "tour.32.desc": "Paje, Jambiani et le sud — vagues, villages côtiers et rythme plus calme.",
      "tour.33.title": "Jozani, Paje et The Rock",
      "tour.33.desc": "Forêt de Jozani, plage de Paje et le célèbre restaurant The Rock en une journée organisée.",
      "tour.34.title": "Safari + plage Zanzibar (8–10 jours)",
      "tour.34.desc": "Parcs du nord puis transfert vers Zanzibar — un seul plan écrit d’Arusha à la plage.",
      "tour.35.title": "Kilimanjaro + plage Zanzibar",
      "tour.35.desc": "Ascension puis récupération sur l’île — montagne et mer dans la même réservation.",

      "safaris.cta.h2": "Choisissez un circuit, remplissez le formulaire, puis envoyez sur WhatsApp.",
      "dest.cultural.title": "Visites culturelles & journées masaï",
      "dest.cultural.p": "Visites respectueuses avec des hôtes masaï près d’Arusha et d’Arumeru — quand la communauté a accepté.",
      "dest.meru.title": "Mont Meru",
      "dest.meru.p": "Ascension sérieuse de 3–4 jours au-dessus d’Arusha — faune en bas, nuit de sommet en altitude.",
      "dest.manyara.title": "Lac Manyara",
      "dest.manyara.p": "Forêt de sources sous le Rift, oiseaux du lac, journée compacte entre Tarangire et le cratère.",
      "dest.zanzibar.title": "Zanzibar",
      "dest.zanzibar.p": "Stone Town, fermes d’épices et plages d’Unguja — l’île seule ou après le safari.",
      "dest.nyerere.title": "Nyerere",
      "dest.nyerere.p": "Ancien Selous — rivière Rufiji, bateau et plaines ouvertes loin de la foule du nord.",
      "dest.kitulo.title": "Kitulo",
      "dest.kitulo.p": "Le jardin de Dieu — plateaux de fleurs et sentiers dans les montagnes du sud.",
      "dest.ruaha.title": "Parc national de Ruaha",
      "dest.ruaha.p": "Grandes plaines, baobabs et prédateurs du sud — Ruaha pour qui veut de l’espace et moins de véhicules.",
      "dest.tarangire.title": "Tarangire",
      "dest.tarangire.p": "Baobabs et éléphants de saison sèche le long de la rivière Tarangire.",
      "dest.kilimanjaro.title": "Parc national du Kilimandjaro",
      "dest.kilimanjaro.p": "Le plus haut sommet d’Afrique — voies depuis Moshi, rythme pole pole, devis écrit avant le départ.",
      "dest.ngorongoro.title": "Ngorongoro",
      "dest.ngorongoro.p": "Une caldeira volcanique intacte : rhinocéros noir, lion et éléphant sur le fond du cratère.",
      "dest.serengeti.title": "Serengeti",
      "dest.serengeti.p": "Plaines sans fin, troupeaux saisonniers et grands félins — le cœur de l’écosystème Serengeti–Mara.",
      "exp.s0.h2": "Faune safaris",
      "exp.s1.h2": "The Big Five",
      "exp.s2.h2": "The Great Migration",
      "exp.s3.h2": "Walking safaris",
      "exp.s4.h2": "Mountain trekking",
      "exp.s5.h2": "Culture, coffee and the coast",
      "exp.s6.h2": "Also arranged",
      "story.s0.h2": "Dust on the short grass",
      "story.s1.h2": "The road down",
      "story.s2.h2": "Cloud on the shamba",
      "story.s3.h2": "Balloons before the sun is gone",
      "story.s4.h2": "The lens stays on the beanbag",
      "story.s5.h2": "Stop for the evening",
      "gal.s0.h2": "Photos for each park and the coast.",
      "title.credits": "Crédits photos | Biafra Tours Safari",
      "home.promise": "Guides privés. Devis clairs. Journées régulières.",
      "dest.arusha.title": "Parc national d’Arusha",
      "dest.arusha.p": "Le parc national d’Arusha est à la porte de la ville — lacs Momella, sentiers forestiers vers la cascade de Tululusia, et clairières où girafes et buffles paissent sous la silhouette du mont Meru. Marcher avec un ranger armé est la façon naturelle de découvrir le parc de près quand la journée n’est pas une ascension.",
      "meta.home": "Biafra Tours Safari (biafratourssafari) — safaris privés depuis Arusha depuis janvier 2025. Serengeti, Tarangire, Manyara, Ngorongoro, Kilimandjaro et mont Meru. WhatsApp 0786978076.",
      "meta.about": "À propos d’Biafra Tours Safari — actifs depuis janvier 2025 à Maji ya chai près de Doly Estate, Arumeru, Arusha. B.P. 16438. Safaris privés, Kilimandjaro et mont Meru. Contact Safarioiseauoiseau@yahoo.com.",
      "meta.contact": "Réservez Biafra Tours Safari : WhatsApp 0786978076, e-mail Safarioiseauoiseau@yahoo.com. Arusha, Tanzanie — B.P. 16438, Maji ya chai près de Doly Estate, Arumeru.",
      "meta.safaris": "Circuits safari privés depuis Arusha : Serengeti, Tarangire, Manyara, Ngorongoro, Kilimandjaro et mont Meru. Prix des treks en EUR. Réservez avec Biafra Tours Safari.",
      "meta.destinations": "Explorez le Serengeti, Tarangire, Manyara, Ngorongoro, le Kilimandjaro, le mont Meru et le parc d’Arusha avec Biafra Tours Safari, basés à Arusha.",
      "meta.kili": "Ascensions du Kilimandjaro depuis Arusha — Marangu, Machame, Lemosho, Rongai, Umbwe et Northern Circuit. Équipes privées. Réservez Biafra Tours Safari.",
      "meta.experiences": "Safaris faune, Grande Migration, safaris à pied, treks Kilimandjaro et journées culturelles avec Biafra Tours Safari à Arusha, Tanzanie.",
      "meta.gallery": "Galerie photo d’Biafra Tours Safari — Serengeti, Ngorongoro, Kilimandjaro, Tarangire, Manyara, parc d’Arusha, Ruaha, Nyerere, Kitulo et Zanzibar.",
      "meta.stories": "Notes de terrain du Serengeti, du Ngorongoro et des pentes caféières au-dessus de Moshi — récits d’Biafra Tours Safari à Arusha.",
      "meta.credits": "Crédits photographiques des images utilisées sur le site d’Biafra Tours Safari.",
    }
  };

  function getLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "fr") return stored;
    } catch (e) {}
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("fr") === 0 ? "fr" : "en";
  }

  function setLang(lang) {
    if (!dict[lang]) lang = "en";
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === "fr" ? "fr" : "en";
    apply(lang);
    syncSwitcher(lang);
    try { document.dispatchEvent(new CustomEvent("biafra:lang", { detail: { lang: lang } })); } catch (e) {}
  }

  function fillWithArrow(el, text) {
    var wantsArrow = /book|cta|reserve|plan|submit|explore|feature|send|start/i.test(el.getAttribute("data-i18n") || "")
      || el.classList.contains("btn--forest") || el.classList.contains("btn--nav") || el.classList.contains("btn--hero-cta") || el.classList.contains("btn--gold");
    var hasArrowGlyph = text.indexOf("→") >= 0 || text.indexOf("↓") >= 0;
    var arrowHtml = "";
    if (!hasArrowGlyph && wantsArrow && (el.matches("button, a.btn, a.btn--nav, a.btn--forest, a.btn--gold, a.btn--hero-cta") || el.getAttribute("data-i18n-arrow") === "1")) {
      var down = (el.getAttribute("href") || "").indexOf("#") === 0 || /explore tanzania/i.test(text);
      arrowHtml = ' <span class="arrow" aria-hidden="true">' + (down && /explore/i.test(el.getAttribute("data-i18n")||"") ? "↓" : "→") + "</span>";
    }
    el.innerHTML = text + arrowHtml;
  }

  function apply(lang) {
    var table = dict[lang] || dict.en;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key || table[key] == null) return;
      var text = table[key];
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = text;
        return;
      }
      if (el.tagName === "TITLE") {
        document.title = text;
        el.textContent = text;
        return;
      }
      if (el.tagName === "OPTION") {
        el.textContent = text;
        return;
      }
      if (el.childElementCount && el.querySelector(".arrow")) {
        fillWithArrow(el, text);
        return;
      }
      if (el.childElementCount && el.matches("button, a.btn, a.btn--nav, a.btn--forest, a.btn--gold, a.btn--hero-cta, a.pkg-book")) {
        fillWithArrow(el, text);
        return;
      }
      el.textContent = text;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      if (el.hasAttribute("data-i18n")) return; // already handled
      var key = el.getAttribute("data-i18n-html");
      if (key && table[key] != null) el.innerHTML = table[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (key && table[key] != null) el.setAttribute("placeholder", table[key]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key && table[key] != null) el.setAttribute("aria-label", table[key]);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (key && table[key] != null) el.setAttribute("title", table[key]);
    });
    document.querySelectorAll("meta[data-i18n-content]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-content");
      if (key && table[key] != null) {
        el.setAttribute("content", table[key]);
        var propMap = {
          "og:description": true,
          "twitter:description": true
        };
        // Keep Open Graph / Twitter descriptions in sync with the active language.
        var desc = table[key];
        var ogd = document.querySelector('meta[property="og:description"]');
        var twd = document.querySelector('meta[name="twitter:description"]');
        if (ogd) ogd.setAttribute("content", desc);
        if (twd) twd.setAttribute("content", desc);
      }
    });
    var titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
      var tkey = titleEl.getAttribute("data-i18n");
      if (tkey && table[tkey] != null) {
        var ogt = document.querySelector('meta[property="og:title"]');
        var twt = document.querySelector('meta[name="twitter:title"]');
        if (ogt) ogt.setAttribute("content", table[tkey]);
        if (twt) twt.setAttribute("content", table[tkey]);
      }
    }
  }

  function syncSwitcher(lang) {
    document.querySelectorAll(".lang-switch").forEach(function (box) {
      box.querySelectorAll("[data-set-lang]").forEach(function (btn) {
        var on = btn.getAttribute("data-set-lang") === lang;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  }

  function ensureSwitcher() {
    document.querySelectorAll(".site-header .nav-list").forEach(function (list) {
      if (list.querySelector(".lang-switch")) return;
      var li = document.createElement("li");
      li.className = "nav-item--lang";
      li.innerHTML =
        '<div class="lang-switch" role="group" aria-label="Language">' +
        '<button type="button" class="lang-switch__btn" data-set-lang="en" aria-pressed="false" aria-label="English" title="English">' +
        '<img class="lang-switch__flag" src="images/flags/flag-uk.svg" alt="" width="28" height="19" decoding="async">' +
        '<span class="visually-hidden">English</span></button>' +
        '<button type="button" class="lang-switch__btn" data-set-lang="fr" aria-pressed="false" aria-label="Français" title="Français">' +
        '<img class="lang-switch__flag" src="images/flags/flag-fr.svg" alt="" width="28" height="19" decoding="async">' +
        '<span class="visually-hidden">Français</span></button>' +
        "</div>";
      var cta = list.querySelector(".nav-cta");
      if (cta) list.insertBefore(li, cta);
      else list.appendChild(li);
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-set-lang"));
      });
    });
  }

  function tagNav() {
    var map = [
      ["a[href='index.html']", "nav.home"],
      ["a[href='about.html']", "nav.about"],
      ["a[href='destinations.html']", "nav.destinations"],
      ["a[href='experiences.html']", "nav.experiences"],
      ["a[href='safaris.html']", "nav.safaris"],
      ["a[href='kilimanjaro-treks.html']", "nav.kilimanjaro"],
      ["a[href='gallery.html']", "nav.gallery"],
      ["a[href='stories.html']", "nav.stories"],
      ["a[href='contact.html']:not(.btn)", "nav.book"]
    ];
    map.forEach(function (pair) {
      document.querySelectorAll(".site-nav " + pair[0] + ", .footer " + pair[0]).forEach(function (a) {
        if (!a.getAttribute("data-i18n")) a.setAttribute("data-i18n", pair[1]);
      });
    });
    document.querySelectorAll(".nav-dropdown-btn").forEach(function (b) {
      if (!b.getAttribute("data-i18n")) b.setAttribute("data-i18n", "nav.explore");
    });
    document.querySelectorAll(".nav-cta .btn, a.btn--nav").forEach(function (a) {
      if (!a.getAttribute("data-i18n")) {
        var t = (a.textContent || "").toLowerCase();
        a.setAttribute("data-i18n", t.indexOf("reserve") >= 0 || t.indexOf("réserver") >= 0 ? "nav.reserve" : "nav.cta");
      }
    });
    document.querySelectorAll("a.skip").forEach(function (a) {
      if (!a.getAttribute("data-i18n")) a.setAttribute("data-i18n", "skip");
    });
    document.querySelectorAll(".nav-toggle").forEach(function (b) {
      if (!b.getAttribute("data-i18n-aria")) b.setAttribute("data-i18n-aria", "nav.menu");
    });
    document.querySelectorAll(".footer__tag").forEach(function (el) {
      if (!el.getAttribute("data-i18n")) el.setAttribute("data-i18n", "footer.tag");
    });
    document.querySelectorAll(".footer__heading").forEach(function (el) {
      if (el.getAttribute("data-i18n")) return;
      var t = (el.textContent || "").trim().toLowerCase();
      if (t === "explore" || t === "explorer") el.setAttribute("data-i18n", "footer.explore");
      else if (t.indexOf("destination") === 0) el.setAttribute("data-i18n", "footer.destinations");
      else if (t.indexOf("contact") === 0) el.setAttribute("data-i18n", "footer.contact");
    });
    document.querySelectorAll(".footer a[href='contact.html']").forEach(function (a) {
      var t = (a.textContent || "").toLowerCase();
      if (!a.getAttribute("data-i18n") && (t.indexOf("booking") >= 0 || t.indexOf("start") >= 0 || t.indexOf("formulaire") >= 0)) {
        a.setAttribute("data-i18n", t.indexOf("start") >= 0 ? "footer.start" : "footer.booking");
      }
    });
    document.querySelectorAll(".footer a[href='credits.html']").forEach(function (a) {
      if (!a.getAttribute("data-i18n")) a.setAttribute("data-i18n", "footer.credits");
    });
    document.querySelectorAll(".footer-trust__label").forEach(function (el) {
      if (!el.getAttribute("data-i18n")) el.setAttribute("data-i18n", "footer.find");
    });
    document.querySelectorAll(".footer__base em").forEach(function (el) {
      if (!el.getAttribute("data-i18n")) el.setAttribute("data-i18n", "footer.travel");
    });
    document.querySelectorAll(".footer__list a[href^='https://wa.me/']").forEach(function (a) {
      if (!a.getAttribute("data-i18n")) a.setAttribute("data-i18n", "footer.whatsapp");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    tagNav();
    ensureSwitcher();
    setLang(getLang());
  });

  window.BiafraI18n = { setLang: setLang, getLang: getLang, apply: apply, dict: dict, t: function (key) {
    var lang = getLang();
    var table = dict[lang] || dict.en;
    return (table[key] != null ? table[key] : (dict.en[key] || key));
  }};
})();
