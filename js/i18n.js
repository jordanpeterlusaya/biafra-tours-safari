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
      "footer.address": "Arusha, Tanzania",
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
      "pkg.heading": "Six journeys to explore.",
      "pkg.intro": "Explore Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru. Routes, accommodation and prices are set out in the package details.",
      "pkg.intro.safaris": "Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru. Combinations and Zanzibar add-ons appear further down.",
      "pkg.serengeti.title": "Serengeti",
      "pkg.serengeti.summary": "Open plains, rocky kopjes and resident wildlife, with seasonal herds moving through the wider ecosystem.",
      "pkg.tarangire.title": "Tarangire",
      "pkg.tarangire.summary": "Baobabs and river habitats define Tarangire; elephant movements vary with the season.",
      "pkg.manyara.title": "Lake Manyara",
      "pkg.manyara.summary": "Groundwater forest, lakeshore habitats and a one-day visit between Tarangire and Ngorongoro.",
      "pkg.manyara.summary.short": "Groundwater forest, lakeshore habitats and a one-day visit between Tarangire and Ngorongoro.",
      "pkg.ngorongoro.title": "Ngorongoro",
      "pkg.ngorongoro.summary": "A crater game drive and highland scenery; access and wildlife sightings depend on conditions and the confirmed itinerary.",
      "pkg.kili.title": "Kilimanjaro",
      "pkg.kili.summary": "Explore Kilimanjaro routes and starting prices. Confirm the route schedule, services and final exit in the written itinerary.",
      "pkg.kili.routes": "View routes & prices",
      "pkg.kili.routesShort": "Kilimanjaro routes & prices",
      "pkg.meru.title": "Mount Meru",
      "pkg.meru.summary": "A high-altitude climb above Arusha. Route stages, overnight stops and the summit schedule are confirmed before booking.",
      "pkg.meru.summary.short": "A high-altitude climb above Arusha; route stages and the summit schedule are confirmed before booking.",
      "pkg.all": "All packages & combinations",
      "pkg.planTrip": "Start Planning Your Trip",
      "home.cta.explore": "Explore Tanzania",
      "home.intro.kicker": "Biafra Tours Safari · Arusha",
      "home.intro.h2": "Wildlife days planned from Arusha.",
      "home.intro.p": "From Serengeti game drives to Ngorongoro and Kilimanjaro, we plan journeys around your dates. The written quotation sets out the proposed route, accommodation and park fees for you to review before booking.",
      "home.dest.kicker": "Destinations",
      "home.dest.h2": "From the northern plains to the Indian Ocean.",
      "home.dest.p": "Explore Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro, Mount Meru, Arusha National Park and cultural visits. Routes, access and seasonal activities depend on the confirmed itinerary.",
      "home.serengeti.h3": "Serengeti National Park",
      "home.serengeti.p": "Open plains, rocky kopjes, resident wildlife and seasonal herds. The route and camp area depend on the season and confirmed itinerary.",
      "home.ngorongoro.h3": "Ngorongoro",
      "home.ngorongoro.p": "Take a crater game drive and look out for wildlife such as lion, elephant and black rhino. Sightings are not guaranteed.",
      "home.kili.h3": "Kilimanjaro",
      "home.kili.p": "Africa’s highest mountain at 5,895 m — climbed pole pole from Moshi on Machame, Lemosho or Marangu.",
      "home.tarangire.h3": "Tarangire",
      "home.tarangire.p": "Baobabs and river habitats shape Tarangire’s landscape; elephant movements vary with the season.",
      "home.meru.h3": "Mount Meru",
      "mosaic.meru": "A serious 3–4 day climb above Arusha — wildlife on the lower slopes, summit night at height.",
      "home.manyara.h3": "Lake Manyara",
      "mosaic.manyara": "Rift forest, lakeshore birds and a compact park day between Tarangire and the crater.",
      "home.feature.kicker": "Northern circuit",
      "home.feature.h2": "Northern Classic — Tarangire, Ngorongoro and Serengeti.",
      "home.feature.p": "A game drive in Tarangire, a Ngorongoro Crater visit and time in the Serengeti. The six-day option adds another Serengeti day.",
      "home.feature.cta": "View this package",
      "home.editorial.h2": "Wildlife first. Then the coast if you want it.",
      "home.editorial.p": "Choose a wildlife safari, mountain trek or Zanzibar stay, or combine them in one trip. The final route and included activities are confirmed in your quotation.",
      "home.culture.h2": "Culture beside the crater and the endless grass.",
      "home.culture.p": "Where a community-hosted visit is available and welcomed, we arrange it with the hosts. Activities, duration and photography arrangements are agreed in advance.",
      "title.about": "About Biafra Tours Safari | Arusha, Tanzania",
      "about.kicker": "About us",
      "about.h1": "About Biafra Tours Safari — private trips from Arusha",
      "about.mark": "Biafra Tours Safari — private safaris from Arusha, Tanzania.",
      "about.company.kicker": "The company",
      "about.company.h2": "Who we are.",
      "about.story": "Biafra Tours Safari arranges private safaris and mountain treks from Arusha. We welcome travellers from all backgrounds and treat every guest with honesty, respect and care.",
      "about.arrange.kicker": "What we arrange",
      "about.northern.title": "Northern circuit",
      "about.northern.p": "Tarangire’s elephants, Manyara’s rift forest, a crater morning, then Serengeti days placed for your season — from a short loop to a fortnight.",
      "about.mountains.title": "The mountains",
      "about.mountains.p": "Kilimanjaro on Machame, Lemosho and Marangu, plus Mount Meru in Arusha National Park for a shorter climb.",
      "about.cultural.title": "Cultural days",
      "about.cultural.p": "Maasai visits near Arusha and Arumeru — meeting hosts, hearing stories, and joining dance when invited.",
      "about.book.title": "How to book",
      "about.book.p.html": "Contact us on WhatsApp at <a href=\"https://wa.me/255786978076\">0786978076</a>, or use the booking form. Full packages are listed on the Safaris page.",
      "about.cap.lioness": "Lioness on the plains",
      "about.cap.giraffe": "Giraffe under open sky",
      "about.cap.cheetahs": "Cheetahs on the plains",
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
      "contact.desk.p": "Arusha, Tanzania. Most safari guests arrive via Kilimanjaro International Airport (JRO) or Arusha Airport (ARK).",
      "contact.waCall": "WhatsApp / Call:",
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
      "form.ph.dates": "e.g. June 2027, 8 days",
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
      "title.kili": "Kilimanjaro Trek Routes and Prices | Biafra Tours Safari",
      "kili.kicker": "Kilimanjaro treks",
      "kili.h1": "Kilimanjaro trekking routes and prices",
      "kili.lede": "Compare Machame, Lemosho, Marangu, Rongai, Umbwe and Northern Circuit routes with starting prices. Confirm the group size, guide and porter arrangements, inclusions and final exit before booking.",
      "kili.routesKicker": "Routes and starting prices",
      "kili.routesH2": "Choose your Kilimanjaro route.",
      "kili.routesP": "The day-by-day plans below are proposed route outlines, not confirmed bookings. Confirm daily stages, overnight stops, meal inclusions, guide and porter arrangements, park fees, transfers and whether the advertised duration includes the final descent before you pay.",
      "kili.perPerson": "per person",
      "kili.backSafaris": "All safari & trek packages",
      "kili.ribbon": "Trek",
      "kili.p.marangu2.title": "2-day Marangu Route hike",
      "kili.p.marangu2.summary": "Enjoy a short rainforest trek on the Marangu Route, with an overnight stay at Mandara Hut and views of Kilimanjaro when conditions are clear. This walk does not include a summit attempt.",
      "kili.p.marangu5.title": "5-day Marangu Route",
      "kili.p.marangu5.summary": "The five-day Marangu Route follows a hut trail from rainforest to the alpine saddle, with a midnight summit attempt from Kibo. It is a shorter schedule with less time for acclimatisation.",
      "kili.p.machame6.title": "6-day Machame Route",
      "kili.p.machame6.summary": "The six-day Machame outline follows the southern route via Shira, Lava Tower and Barranco before the summit attempt. Confirm whether the final gate exit and transfer are included in the advertised duration.",
      "kili.p.marangu6.title": "6-day Marangu Route",
      "kili.p.marangu6.summary": "This route uses the same mountain huts as the five-day Marangu option, with an additional night at Horombo. The extra day allows more time to acclimatise before the alpine saddle and the long summit night from Kibo.",
      "kili.p.umbwe6.title": "6-day Umbwe Route",
      "kili.p.umbwe6.summary": "The Umbwe Route climbs Kilimanjaro’s steep southern ridge through narrow forest, gaining height quickly. It is a direct, demanding route for strong hikers who are comfortable with a compressed schedule.",
      "kili.p.lemosho7.title": "7-day Lemosho Route",
      "kili.p.lemosho7.summary": "Cross the western forest to the Shira Plateau, then follow the southern circuit via Barranco, Karanga and Barafu. Confirm the camp schedule and whether the final gate exit is included in the advertised duration.",
      "kili.p.machame7.title": "7-day Machame Route",
      "kili.p.machame7.summary": "The seven-day Machame route climbs from rainforest to Barranco, then gives separate days to Karanga and Barafu. This leaves a shorter approach before summit morning and adds time to acclimatise.",
      "kili.p.rongai7.title": "7-day Rongai Route",
      "kili.p.rongai7.summary": "Approach Kilimanjaro from the north via open moorland before the summit route towards Gilman’s Point. Confirm the route stages, camps and final exit in the written itinerary.",
      "kili.p.lemosho8.title": "8-day Lemosho Route",
      "kili.p.lemosho8.summary": "The eight-day Lemosho outline includes stages on the Shira Plateau and via Lava Tower, Barranco, Karanga and Barafu. Confirm the camp schedule and whether the final gate exit is included in the advertised duration.",
      "kili.p.northern9.title": "9-day Northern Circuit",
      "kili.p.northern9.summary": "The Northern Circuit begins in western forest, crosses the Shira Plateau and continues around Kilimanjaro’s northern side towards School Hut. Confirm the daily stages, camps and exit arrangements.",
      "title.safaris": "Tanzania Safari Packages | Serengeti, Tarangire, Ngorongoro, Kilimanjaro | Biafra Tours Safari",
      "safaris.h1": "Tanzania safari packages — Serengeti to Kilimanjaro",
      "safaris.how.kicker": "How to book",
      "safaris.how.h2": "Pick a package, send your dates, receive a written quotation.",
      "safaris.how.p.html": "Review the package options below and ask for a written quotation that confirms the route, accommodation, meals, park fees and transfers. Complete the form and send it to us on WhatsApp at <strong>0786978076</strong>.",
      "safaris.itinerary.note": "The package listings do not provide a confirmed day-by-day schedule for every trip. The route notes below reflect only the details currently published. Ask for a written itinerary confirming daily activities, accommodation, meals and transport before booking.",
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
      "sg.kili.p": "The packages list Kilimanjaro routes from the Moshi area. Confirm route stages, porter arrangements, park fees and transfers in writing before booking.",
      "sg.north.h2": "Northern circuit safaris",
      "sg.north.p": "Explore Tarangire, Lake Manyara, Ngorongoro and the Serengeti. Park order, timing and camp area depend on the confirmed itinerary and season.",
      "sg.south.h2": "Southern & remote parks",
      "sg.south.p": "Ruaha and Nyerere itineraries may include game drives, boat trips or walks where permitted. Confirm flights or transfers, accommodation and included activities.",
      "sg.combo.h2": "Mountain + safari",
      "sg.combo.p": "These itineraries pair a Kilimanjaro or Mount Meru trek with a safari. Confirm the order, recovery time, park selection and transfers.",
      "sg.day.h2": "Culture from Moshi",
      "sg.day.p": "The listed day trips cover coffee farms, waterfalls and cultural visits. Confirm activities, host arrangements, transport and meal inclusions.",
      "sg.beach.h2": "Beach stays on their own",
      "sg.beach.p": "Zanzibar packages cover beaches and excursions around Unguja. Confirm accommodation, meal plans, transfers and which excursions are included.",
      "sg.sz.h2": "Bush and beach in one booking",
      "sg.sz.p": "Combine a mainland safari with a Zanzibar stay. Confirm the route, flights, accommodation, meals and transfers in the quotation.",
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
      "title.home": "Biafra Tours Safari | Tanzania Safaris & Kilimanjaro from Arusha",
      "tour.0.title": "Kilimanjaro Lemosho",
      "tour.0.desc": "Follow the Lemosho route towards Uhuru Peak. Daily stages, acclimatisation days, camp assignments, porter arrangements and park fees are set out in the written plan.",
      "tour.1.title": "Machame Route",
      "tour.1.desc": "The Machame route passes through rainforest and the Shira area before the southern circuit and summit attempt. Confirm the daily stages, camps and final exit in the quotation.",
      "tour.2.title": "Marangu Route",
      "tour.2.desc": "The Marangu route uses mountain huts. The selected route, summit schedule, accommodation and final descent are confirmed in the written itinerary.",
      "tour.3.title": "Rongai Route",
      "tour.3.desc": "Rongai approaches Kilimanjaro from the north. Route stages, camps, summit schedule and final descent depend on the selected six- or seven-day plan.",
      "tour.4.title": "Mount Meru",
      "tour.4.desc": "Mount Meru is a high-altitude climb. Wildlife may be seen on the lower slopes; route stages, overnight stops and the summit plan are confirmed before booking.",
      "tour.5.title": "Northern Classic",
      "tour.5.desc": "Combine Tarangire, Ngorongoro and the Serengeti. The five-day itinerary includes one Serengeti game-drive day; the six-day option adds another. Accommodation, meals and transfers are confirmed in the quotation.",
      "tour.6.title": "Great Migration",
      "tour.6.desc": "A seasonal Serengeti itinerary planned around reported herd movements. Herd locations and wildlife sightings vary; calving and river crossings cannot be guaranteed.",
      "tour.7.title": "Serengeti &amp; Crater",
      "tour.7.desc": "Combine time in the Serengeti with a visit to the Ngorongoro area. Confirm whether the itinerary includes a crater descent; wildlife sightings vary.",
      "tour.8.title": "Short northern safari",
      "tour.8.desc": "A short itinerary covering Tarangire, Lake Manyara and the Ngorongoro area. Confirm the park order and whether a crater descent is included.",
      "tour.9.title": "Family safari",
      "tour.9.desc": "A northern safari planned around your family’s dates and preferences. Confirm daily driving times, accommodation suitability and any child-specific arrangements.",
      "tour.10.title": "Honeymoon safari",
      "tour.10.desc": "A safari itinerary for two through the Serengeti and Ngorongoro area. Accommodation and any special experiences are confirmed before booking.",
      "tour.11.title": "Day trips &amp; short escapes",
      "tour.11.desc": "Choose a single-park visit to Tarangire or Ngorongoro. The starting point, travel schedule and any crater descent depend on the confirmed itinerary.",
      "tour.12.title": "Southern parks",
      "tour.12.desc": "A proposed week combining Ruaha and Nyerere. Confirm the park order, flights or inter-park transfers, accommodation and which activities are included.",
      "tour.13.title": "Nyerere boat safari",
      "tour.13.desc": "Explore Nyerere by game vehicle and, where offered, by boat on the Rufiji. Walking activities require park approval and an authorised ranger; sightings vary.",
      "tour.14.title": "Ruaha only",
      "tour.14.desc": "Explore Ruaha on game drives around the Great Ruaha River and other park areas. Walking activities require park approval and an authorised ranger.",
      "tour.15.title": "Lemosho + Serengeti",
      "tour.15.desc": "Combine a Lemosho climb and summit attempt with a Serengeti and Ngorongoro safari. Confirm the climb schedule, recovery time, transfers and safari duration.",
      "tour.16.title": "Machame + safari",
      "tour.16.desc": "Combine a Machame climb with two safari nights in Tarangire or Ngorongoro. Confirm the park choice, climb schedule, recovery time and transfers.",
      "tour.17.title": "Meru + short safari",
      "tour.17.desc": "Combine a Mount Meru trek with visits to Tarangire and the Ngorongoro area. Confirm the climb length, park schedule and whether a crater descent is included.",
      "tour.18.title": "Chagga coffee tour",
      "tour.18.desc": "Visit a coffee farm near Moshi with a local host. Farm access, activities, any tasting and transport are confirmed before the visit.",
      "tour.19.title": "Materuni waterfalls",
      "tour.19.desc": "A Materuni day trip with a waterfall walk, coffee-farm visit and lunch as described in the package. Confirm the walking route, host arrangements, meal and transport.",
      "tour.20.title": "Kikuletwa Hot Springs",
      "tour.20.desc": "Visit Kikuletwa (Chemka) Hot Springs for time by the pools. Confirm access, swimming conditions, meals and transfers for your date.",
      "tour.21.title": "Maasai cultural visit",
      "tour.21.desc": "A community-hosted cultural visit arranged with the hosts’ consent. Agree the activities, duration, payment and photography arrangements before booking.",
      "tour.22.title": "Beach escape",
      "tour.22.desc": "Choose a Zanzibar beach stay at Nungwi, Kendwa or the east coast. Confirm the hotel, meal plan, transfers and any excursions in the quotation.",
      "tour.23.title": "Stone Town &amp; Nungwi",
      "tour.23.desc": "Combine time in historic Stone Town with a spice-farm visit and a stay in Nungwi. Confirm the excursion order, accommodation and transfers.",
      "tour.24.title": "Sunset dhow",
      "tour.24.desc": "Take a sunset dhow trip from Stone Town harbour. Departure time and route depend on the operator and sea conditions.",
      "tour.25.title": "Prison Island &amp; Nakupenda",
      "tour.25.desc": "A boat excursion to Prison Island and Nakupenda sandbank, subject to access, tides and weather. Confirm the schedule and any additional fees.",
      "tour.26.title": "Spice farm",
      "tour.26.desc": "Walk a spice plantation with a local guide. Crops on display and any tastings vary by season and host.",
      "tour.27.title": "Jozani Forest",
      "tour.27.desc": "Visit Jozani Forest and look for the Zanzibar red colobus. Wildlife sightings, access and any mangrove-boardwalk visit depend on conditions.",
      "tour.28.title": "Honeymoon beach",
      "tour.28.desc": "A Zanzibar beach stay for two. Confirm the hotel, room type, meal plan, transfers and any excursions in the quotation.",
      "tour.29.title": "Mnemba reef and dolphins",
      "tour.29.desc": "Take a north-coast boat trip for snorkelling near Mnemba, where permitted. Dolphin sightings depend on wildlife and cannot be guaranteed.",
      "tour.30.title": "Clear kayak, Kendwa",
      "tour.30.desc": "Try a clear-kayak session at Kendwa, subject to tide and sea conditions. Confirm the launch point, duration, equipment and safety briefing.",
      "tour.31.title": "North coast, reef and sunset",
      "tour.31.desc": "A proposed north-island itinerary covering Stone Town, a spice farm, Prison Island, Nungwi, the Mnemba area and Kendwa. Confirm the sequence, transfers, boat access and accommodation.",
      "tour.32.title": "East coast and the south",
      "tour.32.desc": "Visit Paje, Jambiani and Kuza Cave, with a Menai Bay boat trip if booked and sea conditions allow. Confirm travel between locations and excursion access.",
      "tour.33.title": "Jozani, Paje and The Rock",
      "tour.33.desc": "Combine Jozani Forest and Paje, with lunch at The Rock only if the restaurant and reservation are available for the tide. Confirm transport and timing.",
      "tour.34.title": "Safari + Zanzibar",
      "tour.34.desc": "Combine a northern safari with a flight to Zanzibar, Stone Town, a spice-farm visit and beach time. The 8–10-day options differ by optional safari or beach days; confirm flights, hotels, meals and transfers.",
      "tour.35.title": "Kilimanjaro + Zanzibar",
      "tour.35.desc": "Combine a Kilimanjaro climb with a Zanzibar stay. Confirm the route, trek-day count, island stay, flights and accommodation before booking.",

      "safaris.cta.h2": "Choose a package, complete the form, then send on WhatsApp.",
      "dest.cultural.title": "Cultural visits &amp; Maasai days",
      "dest.cultural.p": "From Arusha, we arrange respectful cultural visits with Maasai hosts — meeting families, hearing stories of pastoral life, and joining dance when invited. These days sit naturally before or after a northern-circuit safari and are never staged as a theme-park stop.",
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
      "home.promise": "Planned routes. Written quotations. Time to explore.",
      "dest.arusha.title": "Arusha National Park",
      "dest.arusha.p": "Arusha National Park sits on the doorstep of town — Momella Lakes, forest trails toward Tululusia waterfall, and open glades where giraffe and buffalo graze under Mount Meru’s silhouette. Walking with an armed ranger is the natural way to see the park up close when the day is not a summit climb.",
      "meta.home": "Biafra Tours Safari — Tanzania wildlife safaris and mountain treks from Arusha. Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro and Mount Meru. WhatsApp 0786978076.",
      "meta.about": "About Biafra Tours Safari — private safaris and mountain treks from Arusha, Tanzania.",
      "meta.contact": "Book Biafra Tours Safari on WhatsApp at 0786978076. Arusha, Tanzania.",
      "meta.safaris": "Tanzania safari packages and Kilimanjaro treks from Arusha, including the Serengeti, Tarangire, Ngorongoro and Mount Meru. Explore routes and prices with Biafra Tours Safari.",
      "meta.destinations": "Explore Serengeti, Tarangire, Lake Manyara, Ngorongoro, Kilimanjaro, Mount Meru and Arusha National Park with Biafra Tours Safari, based in Arusha, Tanzania.",
      "meta.kili": "Explore Kilimanjaro treks on the Marangu, Machame, Lemosho, Rongai, Umbwe and Northern Circuit routes, with starting prices published by Biafra Tours Safari in Arusha, Tanzania.",
      "meta.experiences": "Wildlife and Great Migration safaris, walking safaris, Kilimanjaro treks and cultural visits with Biafra Tours Safari in Arusha, Tanzania.",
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
      "footer.address": "Arusha, Tanzanie",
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
      "pkg.heading": "Six itinéraires à découvrir.",
      "pkg.intro": "Découvrez le Serengeti, Tarangire, le lac Manyara, Ngorongoro, le Kilimandjaro et le mont Meru. Les parcours, l’hébergement et les prix figurent dans les détails des forfaits.",
      "pkg.intro.safaris": "Serengeti, Tarangire, lac Manyara, Ngorongoro, Kilimandjaro et mont Meru. Combinaisons et extensions Zanzibar plus bas.",
      "pkg.serengeti.title": "Serengeti",
      "pkg.serengeti.summary": "Plaines ouvertes, kopjes rocheux et faune résidente, avec des troupeaux saisonniers dans l’écosystème.",
      "pkg.tarangire.title": "Tarangire",
      "pkg.tarangire.summary": "Baobabs et habitats riverains caractérisent Tarangire ; les déplacements des éléphants varient selon la saison.",
      "pkg.manyara.title": "Lac Manyara",
      "pkg.manyara.summary": "Forêt de sources, habitats lacustres et visite d’une journée entre Tarangire et Ngorongoro.",
      "pkg.manyara.summary.short": "Forêt de sources, habitats lacustres et visite d’une journée entre Tarangire et Ngorongoro.",
      "pkg.ngorongoro.title": "Ngorongoro",
      "pkg.ngorongoro.summary": "Safari dans le cratère et paysages des hauts plateaux ; l’accès et les observations dépendent des conditions et du programme confirmé.",
      "pkg.kili.title": "Kilimandjaro",
      "pkg.kili.summary": "Découvrez les voies du Kilimandjaro et les prix de départ. Confirmez le programme, les services et la sortie finale dans l’itinéraire écrit.",
      "pkg.kili.routes": "Voir les voies & prix",
      "pkg.kili.routesShort": "Voies & prix Kilimandjaro",
      "pkg.meru.title": "Mont Meru",
      "pkg.meru.summary": "Une ascension en haute altitude au-dessus d’Arusha. Étapes, nuitées et programme du sommet sont confirmés avant la réservation.",
      "pkg.meru.summary.short": "Une ascension en haute altitude au-dessus d’Arusha ; étapes et programme du sommet à confirmer avant la réservation.",
      "pkg.all": "Tous les circuits & combinaisons",
      "pkg.planTrip": "Commencer à planifier votre voyage",
      "home.cta.explore": "Explorer la Tanzanie",
      "home.intro.kicker": "Biafra Tours Safari · Arusha",
      "home.intro.h2": "Des safaris organisés depuis Arusha.",
      "home.intro.p": "Des safaris dans le Serengeti à Ngorongoro et au Kilimandjaro, nous organisons des voyages selon vos dates. Le devis écrit précise le parcours proposé, l’hébergement et les frais de parc avant la réservation.",
      "home.dest.kicker": "Destinations",
      "home.dest.h2": "Des plaines du nord à l’océan Indien.",
      "home.dest.p": "Découvrez le Serengeti, Tarangire, le lac Manyara, Ngorongoro, le Kilimandjaro, le mont Meru, le parc national d’Arusha et des visites culturelles. Parcours, accès et activités saisonnières dépendent du programme confirmé.",
      "home.serengeti.h3": "Parc national du Serengeti",
      "home.serengeti.p": "Plaines ouvertes, kopjes rocheux, faune résidente et troupeaux saisonniers. Le parcours et la zone du camp dépendent de la saison et du programme confirmé.",
      "home.ngorongoro.h3": "Ngorongoro",
      "home.ngorongoro.p": "Partez en safari dans le cratère et observez la faune, notamment les lions, les éléphants et les rhinocéros noirs. Les observations ne sont pas garanties.",
      "home.kili.h3": "Kilimandjaro",
      "home.kili.p": "Le plus haut sommet d’Afrique à 5 895 m — grimpé pole pole depuis Moshi sur Machame, Lemosho ou Marangu.",
      "home.tarangire.h3": "Tarangire",
      "home.tarangire.p": "Baobabs et habitats riverains caractérisent Tarangire ; les déplacements des éléphants varient selon la saison.",
      "home.meru.h3": "Mont Meru",
      "mosaic.meru": "Une ascension de 3–4 jours au-dessus d’Arusha — faune en bas, nuit de sommet en altitude.",
      "home.manyara.h3": "Lac Manyara",
      "mosaic.manyara": "Forêt du Rift, oiseaux du lac et journée compacte entre Tarangire et le cratère.",
      "home.feature.kicker": "Circuit du nord",
      "home.feature.h2": "Northern Classic — Tarangire, Ngorongoro et Serengeti.",
      "home.feature.p": "Safari à Tarangire, visite du cratère de Ngorongoro et temps dans le Serengeti. La formule de six jours ajoute une journée dans le Serengeti.",
      "home.feature.cta": "Voir ce circuit",
      "home.editorial.h2": "La faune d’abord. Puis la côte si vous le souhaitez.",
      "home.editorial.p": "Choisissez un safari, un trek en montagne ou un séjour à Zanzibar, ou combinez-les. Le parcours et les activités inclus sont confirmés dans le devis.",
      "home.culture.h2": "La culture près du cratère et des plaines sans fin.",
      "home.culture.p": "Lorsqu’une visite communautaire est proposée et souhaitée par ses hôtes, nous l’organisons avec eux. Les activités, la durée et les conditions de photographie sont convenues à l’avance.",
      "title.about": "À propos de Biafra Tours Safari | Arusha, Tanzanie",
      "about.kicker": "À propos de nous",
      "about.h1": "À propos de Biafra Tours Safari — safaris privés depuis Arusha",
      "about.mark": "Biafra Tours Safari — safaris privés depuis Arusha, Tanzanie.",
      "about.company.kicker": "L’entreprise",
      "about.company.h2": "Qui nous sommes.",
      "about.story": "Biafra Tours Safari organise des safaris privés et des treks en montagne depuis Arusha. Nous travaillons avec intégrité, honnêteté et attention pour chaque voyageur, sans discrimination.",
      "about.arrange.kicker": "Ce que nous organisons",
      "about.northern.title": "Circuit du nord",
      "about.northern.p": "Éléphants de Tarangire, forêt du Rift à Manyara, matinée au cratère, puis jours Serengeti selon votre saison — d’une boucle courte à une quinzaine.",
      "about.mountains.title": "Les montagnes",
      "about.mountains.p": "Kilimandjaro sur Machame, Lemosho et Marangu, plus le mont Meru dans le parc national d’Arusha pour une ascension plus courte.",
      "about.cultural.title": "Journées culturelles",
      "about.cultural.p": "Visites masaï près d’Arusha et d’Arumeru — rencontrer les hôtes, écouter les récits, et danser quand on vous y invite.",
      "about.book.title": "Comment réserver",
      "about.book.p.html": "WhatsApp <a href=\"https://wa.me/255786978076\">0786978076</a>, ou le formulaire de réservation. Tous les circuits sont sur la page Safaris.",
      "about.cap.lioness": "Lionne dans les plaines",
      "about.cap.giraffe": "Girafe sous le ciel ouvert",
      "about.cap.cheetahs": "Guépards dans les plaines",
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
      "contact.desk.p": "Arusha, Tanzanie. La plupart des voyageurs arrivent via l’aéroport international du Kilimandjaro (JRO) ou l’aéroport d’Arusha (ARK).",
      "contact.waCall": "WhatsApp / Appel :",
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
      "form.ph.dates": "Juin 2027, 8 jours",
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
      "kili.lede": "Comparez les voies Machame, Lemosho, Marangu, Rongai, Umbwe et Northern Circuit et leurs prix de départ. Confirmez la taille du groupe, les guides et porteurs, les inclusions et la sortie finale avant de réserver.",
      "kili.routesKicker": "Voies & prix de départ",
      "kili.routesH2": "Choisissez votre voie du Kilimandjaro.",
      "kili.routesP": "Les programmes jour par jour ci-dessous sont des propositions et non des réservations confirmées. Avant paiement, confirmez les étapes, les nuitées, les repas, les guides et porteurs, les frais de parc, les transferts et l’inclusion de la descente finale dans la durée annoncée.",
      "kili.perPerson": "par personne",
      "kili.backSafaris": "Tous les safaris & treks",
      "kili.ribbon": "Trek",
      "kili.p.marangu2.title": "Randonnée Marangu 2 jours",
      "kili.p.marangu2.summary": "Chaque visite du Kilimandjaro n’exige pas une tentative de sommet. Cette courte nuit Marangu à Mandara Hut convient à qui veut la forêt, un refuge, et de belles vues sans cinq nuits ou plus en altitude.",
      "kili.p.marangu5.title": "Voie Marangu 5 jours",
      "kili.p.marangu5.summary": "Sur le Kilimandjaro, la voie Marangu offre des refuges, une ligne forêt–selle, et une poussée de minuit depuis Kibo. Ce plan de cinq jours est une tentative de sommet compacte en refuge — avec une fenêtre d’acclimatation plus serrée.",
      "kili.p.machame6.title": "Voie Machame 6 jours",
      "kili.p.machame6.summary": "La proposition de six jours suit la voie sud Machame par Shira, Lava Tower et Barranco, avant la tentative d’ascension. Confirmez si la sortie finale et le transfert sont compris dans la durée annoncée.",
      "kili.p.marangu6.title": "Voie Marangu 6 jours",
      "kili.p.marangu6.summary": "Les mêmes refuges que le plan de cinq jours — avec une nuit plus calme ajoutée à Horombo. Ce jour en plus donne plus de temps avant la selle alpine et la longue nuit depuis Kibo.",
      "kili.p.umbwe6.title": "Voie Umbwe 6 jours",
      "kili.p.umbwe6.summary": "Umbwe est la crête sud abrupte du Kilimandjaro : forêt étroite, gain d’altitude rapide, moins de monde que Machame. Pour randonneurs solides qui veulent une ligne directe et savent qu’un calendrier serré laisse peu de marge.",
      "kili.p.lemosho7.title": "Voie Lemosho 7 jours",
      "kili.p.lemosho7.summary": "Traversez la forêt ouest jusqu’au plateau de Shira, puis suivez le circuit sud par Barranco, Karanga et Barafu. Confirmez les camps et l’inclusion de la sortie finale dans la durée annoncée.",
      "kili.p.machame7.title": "Voie Machame 7 jours",
      "kili.p.machame7.summary": "Sept jours sur Machame gardent le spectacle forêt–Barranco, puis séparent Karanga et Barafu pour que le matin du sommet parte avec une approche plus courte derrière vous. Un excellent choix camping sud.",
      "kili.p.rongai7.title": "Voie Rongai 7 jours",
      "kili.p.rongai7.summary": "Approchez le Kilimandjaro par le nord, à travers les landes, avant de rejoindre la voie du sommet vers Gilman’s Point. Confirmez les étapes, les camps et la sortie finale dans l’itinéraire écrit.",
      "kili.p.lemosho8.title": "Voie Lemosho 8 jours",
      "kili.p.lemosho8.summary": "La proposition de huit jours sur Lemosho comprend le plateau de Shira et des étapes par Lava Tower, Barranco, Karanga et Barafu. Confirmez les camps et l’inclusion de la sortie finale dans la durée annoncée.",
      "kili.p.northern9.title": "Northern Circuit 9 jours",
      "kili.p.northern9.summary": "Le Northern Circuit commence dans la forêt ouest, traverse le plateau de Shira et contourne le versant nord du Kilimandjaro vers School Hut. Confirmez les étapes, les camps et les modalités de sortie.",
      "title.safaris": "Circuits safari Tanzanie | Serengeti, Tarangire, Ngorongoro, Kilimandjaro | Biafra Tours Safari",
      "safaris.h1": "Circuits safari Tanzanie — du Serengeti au Kilimandjaro",
      "safaris.how.kicker": "Comment réserver",
      "safaris.how.h2": "Choisissez un circuit, envoyez vos dates, recevez un devis écrit.",
      "safaris.how.p.html": "Consultez les forfaits ci-dessous et demandez un devis écrit précisant le parcours, l’hébergement, les repas, les frais de parc et les transferts. Remplissez le formulaire et envoyez-le sur WhatsApp au <strong>0786978076</strong>.",
      "safaris.itinerary.note": "Les fiches ne présentent pas de programme confirmé jour par jour pour tous les voyages. Les étapes ci-dessous reprennent uniquement les informations publiées. Demandez un itinéraire écrit précisant les activités quotidiennes, l’hébergement, les repas et les transports avant de réserver.",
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
      "sg.kili.p": "Les forfaits présentent des voies du Kilimandjaro depuis la région de Moshi. Confirmez par écrit les étapes, les porteurs, les frais de parc et les transferts avant de réserver.",
      "sg.north.h2": "Safaris du circuit nord",
      "sg.north.p": "Découvrez Tarangire, le lac Manyara, Ngorongoro et le Serengeti. L’ordre des parcs, les horaires et la zone du camp dépendent du programme confirmé et de la saison.",
      "sg.south.h2": "Parcs du sud & éloignés",
      "sg.south.p": "Les circuits de Ruaha et Nyerere peuvent inclure des safaris en véhicule, des sorties en bateau ou des marches autorisées. Confirmez les vols ou transferts, l’hébergement et les activités incluses.",
      "sg.combo.h2": "Montagne + safari",
      "sg.combo.p": "Ces circuits associent une ascension du Kilimandjaro ou du mont Meru à un safari. Confirmez l’ordre, le temps de récupération, les parcs et les transferts.",
      "sg.day.h2": "Culture depuis Moshi",
      "sg.day.p": "Les excursions proposées comprennent des fermes de café, des cascades et des visites culturelles. Confirmez les activités, l’accueil, le transport et les repas inclus.",
      "sg.beach.h2": "Séjours plage seuls",
      "sg.beach.p": "Les forfaits de Zanzibar comprennent des séjours balnéaires et des excursions autour d’Unguja. Confirmez l’hébergement, les repas, les transferts et les excursions incluses.",
      "sg.sz.h2": "Brousse et plage en une réservation",
      "sg.sz.p": "Combinez un safari sur le continent et un séjour à Zanzibar. Confirmez le parcours, les vols, l’hébergement, les repas et les transferts dans le devis.",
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
      "title.home": "Biafra Tours Safari | Safaris en Tanzanie et Kilimandjaro depuis Arusha",
      "tour.0.title": "Kilimanjaro Lemosho",
      "tour.0.desc": "Suivez la voie Lemosho vers Uhuru Peak. Les étapes, les journées d’acclimatation, les camps, les porteurs et les frais de parc figurent dans le programme écrit.",
      "tour.1.title": "Voie Machame",
      "tour.1.desc": "La voie Machame traverse la forêt et la région de Shira, puis suit le circuit sud jusqu’à la tentative d’ascension. Confirmez les étapes, les camps et la descente finale dans le devis.",
      "tour.2.title": "Voie Marangu",
      "tour.2.desc": "La voie Marangu utilise des refuges de montagne. Le parcours choisi, le programme du sommet, l’hébergement et la descente finale sont précisés dans l’itinéraire écrit.",
      "tour.3.title": "Voie Rongai",
      "tour.3.desc": "La voie Rongai approche le Kilimandjaro par le nord. Les étapes, les camps, le programme du sommet et la descente finale dépendent de la formule de six ou sept jours.",
      "tour.4.title": "Mont Meru",
      "tour.4.desc": "Le mont Meru est une ascension en haute altitude. La faune peut être observée sur les pentes basses ; les étapes, les nuitées et le programme du sommet sont confirmés avant la réservation.",
      "tour.5.title": "Northern Classic",
      "tour.5.desc": "Combinez Tarangire, Ngorongoro et le Serengeti. Le programme de cinq jours comprend une journée de safari dans le Serengeti ; la formule de six jours en ajoute une autre. Hébergement, repas et transferts sont précisés dans le devis.",
      "tour.6.title": "Safari Grande Migration",
      "tour.6.desc": "Un itinéraire saisonnier dans le Serengeti, planifié selon les informations disponibles sur les déplacements des troupeaux. Leur emplacement et les observations varient ; vêlages et traversées ne sont pas garantis.",
      "tour.7.title": "Serengeti & Ngorongoro",
      "tour.7.desc": "Combinez un séjour dans le Serengeti avec une visite de la région de Ngorongoro. Confirmez si une descente dans le cratère est prévue ; les observations de faune varient.",
      "tour.8.title": "Safari nord court",
      "tour.8.desc": "Un itinéraire court passant par Tarangire, le lac Manyara et la région de Ngorongoro. Confirmez l’ordre des parcs et si une descente dans le cratère est incluse.",
      "tour.9.title": "Safari famille nord",
      "tour.9.desc": "Un safari dans le nord organisé selon les dates et les préférences de votre famille. Confirmez les temps de route, l’hébergement et les besoins spécifiques des enfants.",
      "tour.10.title": "Safari lune de miel Tanzanie",
      "tour.10.desc": "Un safari pour deux dans le Serengeti et la région de Ngorongoro. L’hébergement et toute activité particulière sont confirmés avant la réservation.",
      "tour.11.title": "Excursion Tarangire ou Ngorongoro",
      "tour.11.desc": "Choisissez une visite d’un seul parc, Tarangire ou Ngorongoro. Le point de départ, le temps de trajet et toute descente dans le cratère dépendent du programme confirmé.",
      "tour.12.title": "Parcs du sud",
      "tour.12.desc": "Un programme proposé d’une semaine combinant Ruaha et Nyerere. Confirmez l’ordre des parcs, les vols ou transferts, l’hébergement et les activités incluses.",
      "tour.13.title": "Safari Nyerere (Selous) en bateau",
      "tour.13.desc": "Explorez Nyerere en véhicule et, si proposé, en bateau sur le Rufiji. Les marches nécessitent l’autorisation du parc et un ranger habilité ; les observations varient.",
      "tour.14.title": "Safari parc national de Ruaha",
      "tour.14.desc": "Découvrez Ruaha en véhicule, autour de la Great Ruaha River et dans d’autres secteurs du parc. Les marches nécessitent l’autorisation du parc et un ranger habilité.",
      "tour.15.title": "Kilimanjaro Lemosho + safari Serengeti",
      "tour.15.desc": "Combinez l’ascension Lemosho et une tentative vers le sommet avec un safari au Serengeti et à Ngorongoro. Confirmez le programme, le repos, les transferts et la durée du safari.",
      "tour.16.title": "Kilimanjaro Machame + combo safari",
      "tour.16.desc": "Combinez l’ascension Machame avec deux nuits de safari à Tarangire ou Ngorongoro. Confirmez le parc, le programme de l’ascension, le repos et les transferts.",
      "tour.17.title": "Mont Meru + safari court",
      "tour.17.desc": "Combinez l’ascension du mont Meru avec des visites à Tarangire et dans la région de Ngorongoro. Confirmez la durée de l’ascension, le programme des parcs et toute descente dans le cratère.",
      "tour.18.title": "Visite café chagga à Moshi",
      "tour.18.desc": "Visitez une ferme de café près de Moshi avec un hôte local. L’accès, les activités, la dégustation et le transport sont à confirmer.",
      "tour.19.title": "Cascades Materuni & café",
      "tour.19.desc": "Une excursion à Materuni avec marche jusqu’à la cascade, visite d’une ferme de café et déjeuner comme indiqué dans le forfait. Confirmez l’itinéraire, l’accueil, le repas et le transport.",
      "tour.20.title": "Sources chaudes Kikuletwa",
      "tour.20.desc": "Visitez les sources chaudes de Kikuletwa (Chemka). Confirmez l’accès, les conditions de baignade, les repas et les transferts pour vos dates.",
      "tour.21.title": "Visite culturelle masaï",
      "tour.21.desc": "Une visite culturelle organisée avec le consentement des hôtes. Convenez des activités, de la durée, du paiement et des conditions de photographie avant la réservation.",
      "tour.22.title": "Séjour plage Zanzibar (5–7 jours)",
      "tour.22.desc": "Choisissez un séjour balnéaire à Nungwi, Kendwa ou sur la côte est de Zanzibar. Confirmez l’hôtel, les repas, les transferts et les excursions dans le devis.",
      "tour.23.title": "Stone Town & plage Nungwi",
      "tour.23.desc": "Combinez la découverte de Stone Town, une visite de ferme d’épices et un séjour à Nungwi. Confirmez l’ordre des visites, l’hébergement et les transferts.",
      "tour.24.title": "Boutre au coucher du soleil",
      "tour.24.desc": "Partez en boutre au coucher du soleil depuis le port de Stone Town. L’horaire et le parcours dépendent de l’opérateur et des conditions en mer.",
      "tour.25.title": "Prison Island & banc de sable Nakupenda",
      "tour.25.desc": "Excursion en bateau à Prison Island et au banc de sable de Nakupenda, selon l’accès, les marées et la météo. Confirmez l’horaire et les frais éventuels.",
      "tour.26.title": "Visite ferme d’épices Zanzibar",
      "tour.26.desc": "Visitez une plantation d’épices avec un guide local. Les cultures présentées et les dégustations varient selon la saison et l’hôte.",
      "tour.27.title": "Forêt de Jozani",
      "tour.27.desc": "Visitez la forêt de Jozani et cherchez le colobe rouge de Zanzibar. Les observations, l’accès et la visite de la passerelle dans la mangrove dépendent des conditions.",
      "tour.28.title": "Forfait lune de miel plage Zanzibar",
      "tour.28.desc": "Séjour balnéaire à Zanzibar pour deux. Confirmez l’hôtel, le type de chambre, les repas, les transferts et les excursions dans le devis.",
      "tour.29.title": "Récif Mnemba et dauphins",
      "tour.29.desc": "Excursion en bateau depuis la côte nord pour faire du snorkeling près de Mnemba, lorsque cela est autorisé. Les dauphins ne sont pas garantis.",
      "tour.30.title": "Kayak transparent Kendwa",
      "tour.30.desc": "Essayez le kayak transparent à Kendwa, selon les marées et l’état de la mer. Confirmez le point de départ, la durée, l’équipement et les consignes de sécurité.",
      "tour.31.title": "Semaine côte nord Zanzibar",
      "tour.31.desc": "Itinéraire proposé au nord de l’île : Stone Town, ferme d’épices, Prison Island, Nungwi, secteur de Mnemba et Kendwa. Confirmez les étapes, les transferts, les sorties en bateau et l’hébergement.",
      "tour.32.title": "Côte est et sud Zanzibar",
      "tour.32.desc": "Visitez Paje, Jambiani et Kuza Cave, avec une sortie en bateau dans la baie de Menai si elle est réservée et si la mer le permet. Confirmez les trajets et l’accès aux excursions.",
      "tour.33.title": "Jozani, Paje et The Rock",
      "tour.33.desc": "Combinez la forêt de Jozani et Paje, avec un déjeuner au restaurant The Rock uniquement si la marée et la réservation le permettent. Confirmez le transport et les horaires.",
      "tour.34.title": "Safari + plage Zanzibar (8–10 jours)",
      "tour.34.desc": "Combinez un safari dans le nord avec un vol vers Zanzibar, la découverte de Stone Town, une visite d’une ferme d’épices et du temps à la plage. Les formules de 8 à 10 jours varient selon les journées optionnelles ; confirmez vols, hôtels, repas et transferts.",
      "tour.35.title": "Kilimanjaro + plage Zanzibar",
      "tour.35.desc": "Combinez une ascension du Kilimandjaro avec un séjour à Zanzibar. Confirmez la voie, le nombre de jours en montagne, le séjour sur l’île, les vols et l’hébergement.",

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
      "home.promise": "Parcours organisés. Devis écrits. Du temps pour explorer.",
      "dest.arusha.title": "Parc national d’Arusha",
      "dest.arusha.p": "Le parc national d’Arusha est à la porte de la ville — lacs Momella, sentiers forestiers vers la cascade de Tululusia, et clairières où girafes et buffles paissent sous la silhouette du mont Meru. Marcher avec un ranger armé est la façon naturelle de découvrir le parc de près quand la journée n’est pas une ascension.",
      "meta.home": "Biafra Tours Safari — safaris et treks en Tanzanie depuis Arusha. Serengeti, Tarangire, Manyara, Ngorongoro, Kilimandjaro et mont Meru. WhatsApp 0786978076.",
      "meta.about": "À propos de Biafra Tours Safari — safaris privés et treks depuis Arusha, Tanzanie.",
      "meta.contact": "Réservez Biafra Tours Safari sur WhatsApp au 0786978076. Arusha, Tanzanie.",
      "meta.safaris": "Circuits safari et treks au Kilimandjaro depuis Arusha : Serengeti, Tarangire, Manyara, Ngorongoro et mont Meru. Prix des treks en USD. Contactez Biafra Tours Safari.",
      "meta.destinations": "Explorez le Serengeti, Tarangire, Manyara, Ngorongoro, le Kilimandjaro, le mont Meru et le parc d’Arusha avec Biafra Tours Safari, basés à Arusha.",
      "meta.kili": "Ascensions du Kilimandjaro depuis Arusha — Marangu, Machame, Lemosho, Rongai, Umbwe et Northern Circuit. Comparez les itinéraires et prix de départ de Biafra Tours Safari.",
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
