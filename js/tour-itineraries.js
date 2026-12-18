(function () {
  var safariServices = {
    meals: "Breakfast, lunch, dinner and any packed lunches are not specified in the package listing; confirm which meals are included in the written quotation.",
    accommodation: "The overnight area and property are selected for your dates and accommodation level; no specific property is confirmed here.",
    transport: "Road transfers and game-drive arrangements are subject to the final route; confirm pick-up, drop-off, vehicle and timings."
  };
  var islandServices = {
    meals: "Breakfast, lunch and dinner are not specified in the package listing; confirm the hotel meal plan and any excursion meals.",
    accommodation: "The listed coast or hotel category is indicative; the property and room plan are confirmed for your dates.",
    transport: "Island transfers, boat departures and pick-up points depend on the booked activity; confirm them before travel."
  };
  var mountainServices = {
    meals: "Breakfast, lunch, dinner and drinking water are not specified in the package listing; confirm meal inclusions and any packed lunches with the operator.",
    accommodation: "Mountain accommodation is route-dependent; confirm each overnight stop and whether the advertised duration includes the final descent and transfer.",
    transport: "Confirm the trailhead transfer, guide and porter arrangements, route schedule and return transfer in the written itinerary."
  };
  var dayTripServices = {
    meals: "Breakfast, lunch and dinner are not specified unless noted in the package description; confirm whether refreshments or a packed lunch are included.",
    accommodation: "Not applicable to the advertised day trip; any overnight extension requires a separate written confirmation.",
    transport: "The departure point, pick-up, return transfer and transport mode are not specified; confirm them when booking."
  };
  var plans = {
    "pkg.serengeti.title": {
      duration: "3–7 days",
      services: safariServices,
      note: "Choose the number of Serengeti days within the advertised range. The camp area and game-drive plan should follow the season and current wildlife movements.",
      days: [
        { title: "Arrive in the Serengeti", activity: "Travel to the park by the road or air arrangement confirmed for your dates. Settle in and, if arrival time and park rules allow, take an afternoon game drive.", travel: "Road or light-aircraft access is not fixed in the listing; confirm the route and park transfer." },
        { title: "Central Serengeti", activity: "Explore the central plains and kopjes on a game drive, looking for resident wildlife. Sightings are never guaranteed." },
        { title: "Serengeti game drive", activity: "Continue game viewing in the area chosen with your guide; the route should reflect the season, wildlife reports and driving distances.", optional: true },
        { title: "Optional additional Serengeti day", activity: "Add another day to explore the selected area at a measured pace.", optional: true },
        { title: "Optional additional Serengeti day", activity: "Use a further day to follow wildlife movements or explore another area, subject to the route and available accommodation.", optional: true },
        { title: "Optional additional Serengeti day", activity: "A further game-drive day may be added for the longer stay; the area is confirmed before booking.", optional: true },
        { title: "Depart the Serengeti", activity: "Take a final game drive only if timing and park regulations permit, then travel to the confirmed onward point." }
      ]
    },
    "pkg.tarangire.title": {
      duration: "1–3 days",
      services: safariServices,
      note: "The one-day version is a day trip; longer versions add park days and require accommodation to be arranged. Choose the exact length and departure point in advance.",
      days: [
        { title: "Tarangire National Park", activity: "Travel to Tarangire and explore its baobab country and river habitats on a game drive. Wildlife varies by season; elephant gatherings are especially associated with the dry season.", travel: "Road transfer from the confirmed starting point; route and travel times need confirmation." },
        { title: "Optional additional Tarangire day", activity: "For a longer stay, take another game drive in a different part of the park or revisit a productive area.", optional: true },
        { title: "Optional additional Tarangire day and return", activity: "Enjoy a final park activity before returning to the confirmed drop-off point. The one-day version returns after the first park day.", optional: true }
      ]
    },
    "pkg.manyara.title": {
      duration: "1 day",
      services: dayTripServices,
      note: "This is a single-park day trip. The listing does not specify the start town, meal plan or exact transfer schedule.",
      days: [
        { title: "Lake Manyara National Park", activity: "Travel to the park and explore its groundwater forest, lakeshore and other habitats on a game drive. The route and time in each area depend on conditions and park regulations.", travel: "Road transfer from the confirmed starting point; pick-up and return times need confirmation." }
      ]
    },
    "pkg.ngorongoro.title": {
      duration: "1–2 days",
      services: safariServices,
      note: "The crater visit is subject to conservation-area rules, vehicle access and the confirmed route. An overnight stay is not specified for the one-day option.",
      days: [
        { title: "Ngorongoro Conservation Area and crater", activity: "Travel to the conservation area and, if included in the confirmed itinerary, descend to the crater floor for a focused game drive. A crater descent is subject to permits, opening hours and the booked schedule.", travel: "Road transfer and crater access arrangements must be confirmed in the quotation." },
        { title: "Optional highlands or additional crater-area day", activity: "For a two-day booking, use the additional day for the activity confirmed by the operator. A second crater descent is not assumed and requires explicit confirmation.", optional: true }
      ]
    },
    "pkg.meru.title": {
      duration: "3–4 days",
      services: mountainServices,
      note: "This is a proposed outline for the advertised trek length. The route card identifies Arusha National Park and Socialist Peak; confirm the exact gate, hut allocation, ranger arrangements and whether the advertised duration includes the final descent.",
      days: [
        { title: "Momella Gate to Miriakamba Hut", activity: "Complete park entry formalities and begin the guided ascent through forest and open glades. Wildlife may be seen along the trail but sightings are not guaranteed.", stay: "Miriakamba Hut is a commonly used route stop; confirm that it is the overnight stop on your booked itinerary.", travel: "Transfer to the confirmed park gate; ranger and guide arrangements must be confirmed." },
        { title: "Miriakamba to Saddle Hut", activity: "Continue uphill through changing vegetation to the Saddle area. The pace and any acclimatisation activity are set by the guide and conditions.", stay: "Saddle Hut is a commonly used route stop; confirm the overnight arrangement and facilities." },
        { title: "Socialist Peak and descent", activity: "Make the summit attempt on the route agreed with the guide, then descend according to the confirmed schedule. Summit success is not guaranteed.", stay: "The overnight stop after the summit, if included, depends on the selected three- or four-day itinerary.", travel: "The return to the park gate and transfer out must be confirmed against the advertised duration." },
        { title: "Optional additional descent or recovery day", activity: "The four-day option may allow a less compressed descent or recovery day; the exact activity and overnight stop are not specified in the listing.", optional: true }
      ]
    },
    "tour.3.title": {
      duration: "6–7 days",
      services: mountainServices,
      note: "Suggested Rongai route outline. The seven-day option adds a night at Second Cave; the six-day version may combine the northern approach stages. The operator must confirm the actual route, camps, meals and exit/transfer timing.",
      days: [
        { title: "Rongai Gate to Simba Camp", activity: "Begin the northern approach through forest and open country. Meals: confirm. Overnight: Simba Camp, subject to booking. Gate transfer: confirm." },
        { title: "Optional Second Cave acclimatisation stop", activity: "The seven-day option may include a night at Second Cave; the six-day version may continue directly towards Kikelewa. Confirm the route and overnight camp.", optional: true },
        { title: "Continue to Kikelewa Camp", activity: "Continue through the northern moorland towards Kikelewa. Meals and overnight camp: confirm." },
        { title: "Kikelewa to Mawenzi Tarn", activity: "Ascend towards Mawenzi Tarn and follow the acclimatisation plan set by the guide. Meals: confirm. Overnight camp: confirm." },
        { title: "Mawenzi Tarn to Kibo Hut", activity: "Cross the saddle towards Kibo Hut and prepare for the summit attempt. Meals: confirm. Overnight: Kibo Hut, subject to booking." },
        { title: "Summit attempt and descent", activity: "Attempt Uhuru Peak via the northern approach if conditions allow, then descend to the overnight point specified by the operator. Summit success is not guaranteed. Meals and camp: confirm." },
        { title: "Final descent and exit", activity: "Descend to the confirmed gate and meet the return transfer. Confirm whether the exit and transfer are included within the advertised six- or seven-day duration.", last: true }
      ]
    },
    "tour.6.title": {
      duration: "7–10 days",
      services: safariServices,
      note: "Migration locations change with rainfall and herd movements. The sequence below is a planning framework, not a promise of a crossing or a specific herd location; the final park areas are selected close to travel.",
      days: [
        { title: "Travel to the Serengeti", activity: "Reach the Serengeti using the road or air arrangement confirmed for your dates. If time and park rules allow, take an introductory game drive.", travel: "Confirm whether the trip starts with a road transfer or flight and which airstrip or park gate is used." },
        { title: "Serengeti wildlife viewing", activity: "Explore the area chosen for the season. Your guide may focus on resident wildlife as well as the migration, without guaranteeing sightings." },
        { title: "Migration-focused game drive", activity: "Follow current reports to an appropriate viewing area. River crossings, calving and herd locations cannot be guaranteed." },
        { title: "Serengeti game drive", activity: "Continue game viewing and adjust the route to wildlife movement, driving time and park conditions." },
        { title: "Serengeti or Ngorongoro-area activity", activity: "Use the final full safari day for the activity confirmed in the written itinerary; the chosen area depends on the route and season." },
        { title: "Travel towards the Ngorongoro area", activity: "Travel to the confirmed overnight area. A crater descent or other activity is included only if confirmed in writing.", travel: "Road transfer and overnight area must be agreed before departure." },
        { title: "Optional additional Serengeti day", activity: "Add another day in the selected migration area or a nearby zone, as confirmed before booking.", optional: true, beforeLast: true },
        { title: "Optional additional Serengeti day", activity: "Use an extra day to allow more time in the area where wildlife is reported; sightings remain unpredictable.", optional: true, beforeLast: true },
        { title: "Optional Ngorongoro-area day", activity: "The ten-day version can include an agreed highlands activity or crater visit, subject to permits and the written route.", optional: true, beforeLast: true },
        { title: "Depart the safari area", activity: "Travel to the confirmed onward point. The departure route and timing depend on the selected itinerary." }
      ]
    },
    "tour.7.title": {
      duration: "7–8 days",
      services: safariServices,
      note: "The package lists the Serengeti, Ngorongoro and Tarangire but does not publish nights per park. This suggested sequence must be confirmed against the selected start point and accommodation.",
      days: [
        { title: "Arusha to Tarangire", activity: "Travel to Tarangire for a game drive among baobabs and river habitats.", travel: "Road transfer from Arusha or another agreed starting point; exact times to confirm." },
        { title: "Tarangire and onward travel", activity: "Continue game viewing if the route allows, then travel towards the Ngorongoro highlands or the next confirmed overnight area." },
        { title: "Ngorongoro area", activity: "Explore the highlands or take the crater activity specifically included in the written itinerary. Crater access requires the relevant booking and permits." },
        { title: "Travel to the Serengeti", activity: "Drive into the Serengeti with wildlife viewing en route where permitted and practical. The chosen park area depends on season and accommodation." },
        { title: "Serengeti game drives", activity: "Spend the day exploring the plains and kopjes with a guide, adjusting the route to current wildlife conditions." },
        { title: "Serengeti game drives", activity: "Continue game viewing in the selected area; sightings and the route are not guaranteed." },
        { title: "Return or onward transfer", activity: "Travel to the confirmed exit point. A crater visit on this day is only included if stated in the written itinerary.", last: true },
        { title: "Optional extra Serengeti day", activity: "For the eight-day version, add a further game-drive day before departure; the camp and exit plan shift accordingly.", optional: true, beforeLast: true }
      ]
    },
    "tour.8.title": {
      duration: "3–4 days",
      services: safariServices,
      note: "The listing mentions Tarangire, Manyara and Ngorongoro. Park order, overnight areas and whether a crater descent is included must be confirmed before booking.",
      days: [
        { title: "Tarangire National Park", activity: "Travel to Tarangire for a game drive among baobabs and river habitats.", travel: "Road transfer from the agreed starting point; confirm pick-up, route and times." },
        { title: "Lake Manyara National Park", activity: "Explore forest and lakeshore habitats on a game drive, subject to the confirmed route and park conditions." },
        { title: "Ngorongoro Conservation Area", activity: "Travel to the highlands. A crater descent is included only if the written quotation confirms access, permits and timing.", last: true },
        { title: "Optional extra park or crater-area day", activity: "The four-day version can add a day in a park or the highlands, as selected and confirmed by the operator.", optional: true, beforeLast: true }
      ]
    },
    "tour.9.title": {
      duration: "5–7 days",
      services: safariServices,
      note: "A family-paced proposal using shorter game-drive blocks and rest breaks. The operator should confirm child-appropriate drive lengths, accommodation, car seats if needed and park order.",
      days: [
        { title: "Arrive and transfer to the first park area", activity: "Meet the guide and travel to the first confirmed northern park or overnight base. Keep activities light after a long arrival journey.", travel: "Pick-up point and transfer arrangements are not published; confirm family equipment and luggage capacity." },
        { title: "Tarangire game drive", activity: "Explore Tarangire at a flexible pace, with breaks as needed and time to observe wildlife." },
        { title: "Lake Manyara or highlands", activity: "Visit Lake Manyara or travel to the Ngorongoro highlands, depending on the final route and the family's preferred pace." },
        { title: "Serengeti or additional park day", activity: "If Serengeti is included in the quotation, travel there with stops agreed in advance; otherwise continue in the selected northern park." },
        { title: "Game drive and rest breaks", activity: "Spend the day on a guided game drive with flexible breaks and an early return if needed.", last: true },
        { title: "Optional additional family safari day", activity: "Add a day for a gentler pace, extra rest or another park activity agreed with the family.", optional: true, beforeLast: true },
        { title: "Optional additional family safari day", activity: "A seventh day can extend time in the selected park or provide a shorter final activity before departure.", optional: true, beforeLast: true }
      ]
    },
    "tour.10.title": {
      duration: "6–8 days",
      services: safariServices,
      note: "A suggested private safari sequence for two, using the Serengeti and Ngorongoro named in the listing. Exact camp locations and any special experiences should be confirmed before booking.",
      days: [
        { title: "Travel to the Serengeti", activity: "Meet your guide and travel to the Serengeti by the road or air arrangement confirmed for your dates. An introductory game drive depends on arrival time." },
        { title: "Serengeti game drive", activity: "Explore the plains and resident-wildlife areas selected for the season. Any balloon flight or special activity requires separate confirmation." },
        { title: "Serengeti wildlife viewing", activity: "Continue game viewing at a measured pace, with the area selected according to current conditions." },
        { title: "Travel to the Ngorongoro area", activity: "Travel to the highlands and enjoy the agreed activity or time at the overnight property. Crater access is subject to permits and the confirmed plan." },
        { title: "Ngorongoro crater or highlands activity", activity: "Complete the crater or highlands activity specifically confirmed for your dates. A crater descent is not included unless stated in writing." },
        { title: "Departure", activity: "Travel to the agreed onward point according to the final road or air itinerary.", last: true },
        { title: "Optional additional Serengeti day", activity: "Add another full game-drive day for the seven-day version; the overnight location and subsequent transfers shift.", optional: true, beforeLast: true },
        { title: "Optional extra day at a selected park", activity: "An eighth day can provide more wildlife viewing or a slower pace in the agreed park, subject to camp availability.", optional: true, beforeLast: true }
      ]
    },
    "tour.11.title": {
      duration: "1–3 days",
      services: dayTripServices,
      note: "Choose one park for a one-day visit, or request a multi-day route. The listing names Tarangire and Ngorongoro; it does not specify overnight stays or the park allocation for longer versions.",
      days: [
        { title: "Selected park day", activity: "Travel from the agreed starting point to either Tarangire or Ngorongoro for the activity confirmed at booking. A crater descent is subject to permits and a written confirmation.", travel: "Road transfer from Arusha or Moshi is not fixed in the listing; confirm departure point and timing." },
        { title: "Optional additional park day", activity: "For a longer booking, add a second park day or overnight stay only after the operator confirms the destination and accommodation.", optional: true },
        { title: "Optional final park day and return", activity: "The three-day version may include a further park activity before returning to the agreed drop-off point. The route and overnight stops require confirmation.", optional: true }
      ]
    },
    "tour.12.title": {
      duration: "7 days",
      services: {
        meals: safariServices.meals,
        accommodation: "No property is named; confirm the camp or lodge and meal plan in each park.",
        transport: "The listing describes access to southern Tanzania by air; confirm flight sectors, luggage limits, airstrips and park transfers."
      },
      note: "A proposed one-week sequence combining Ruaha and Nyerere. Flight timetables and park order can affect the schedule; confirm both before booking.",
      days: [
        { title: "Fly to Ruaha", activity: "Travel to the southern circuit using the flight arrangement confirmed for your dates. Settle in and take a short activity only if arrival time allows.", travel: "Light-aircraft access is described, but the route, operator and schedule are not specified." },
        { title: "Ruaha game drives", activity: "Explore habitats around the Great Ruaha River and surrounding park areas with a guide." },
        { title: "Ruaha safari activity", activity: "Continue with game viewing; a guided walk is possible only if authorised, available and explicitly confirmed." },
        { title: "Transfer to Nyerere", activity: "Travel between the parks using the route and flight connections confirmed by the operator. Activities depend on arrival time.", travel: "Inter-park transfer mode and connection times are not published; confirm them before travel." },
        { title: "Nyerere and the Rufiji", activity: "Explore the Rufiji area on a game drive or boat activity if the selected package and conditions allow." },
        { title: "Nyerere safari activity", activity: "Continue with the confirmed boat or vehicle activity. Walking is only undertaken where permitted and with the required ranger." },
        { title: "Depart Nyerere", activity: "Transfer to the confirmed airstrip or onward point; flight schedule and check-in requirements need confirmation.", last: true }
      ]
    },
    "tour.13.title": {
      duration: "4–6 days",
      services: {
        meals: safariServices.meals,
        accommodation: "No property is named; confirm the camp or lodge, location and meal plan.",
        transport: "Confirm access to Nyerere, transfers between airstrip or road entry and accommodation, and the vehicle/boat schedule."
      },
      note: "The package lists Rufiji boat trips, game drives and walks where permitted. The order and availability of activities depend on the season, water conditions and park rules.",
      days: [
        { title: "Arrive in Nyerere", activity: "Travel to the confirmed park entry or airstrip and transfer to the booked accommodation. A first activity depends on arrival time.", travel: "Access by road or air is not specified; confirm the route, transfers and baggage limits." },
        { title: "Rufiji boat safari", activity: "Explore the Rufiji channels by boat if conditions and the confirmed schedule allow; observe wildlife from the vessel." },
        { title: "Game drive or guided walk", activity: "Take a vehicle safari or a guided walk where authorised. Walking requires the park's permission and an authorised ranger." },
        { title: "Nyerere safari and departure", activity: "Choose a final boat or vehicle activity if timing permits, then transfer to the confirmed departure point.", last: true },
        { title: "Optional additional boat or game-drive day", activity: "Add a day to repeat or vary the boat and vehicle activities, subject to conditions and operator confirmation.", optional: true, beforeLast: true },
        { title: "Optional additional Nyerere day", activity: "A sixth day extends time in the park; the extra night, activity and departure transfer must be confirmed.", optional: true, beforeLast: true }
      ]
    },
    "tour.14.title": {
      duration: "4–6 days",
      services: {
        meals: safariServices.meals,
        accommodation: "No property is named; confirm the camp or lodge, location and meal plan.",
        transport: "Confirm travel to Ruaha, transfers between airstrip or gate and accommodation, and daily vehicle arrangements."
      },
      note: "The listing names the Great Ruaha River, game drives and walking with an armed ranger. Walking depends on park approval, ranger availability and the confirmed itinerary.",
      days: [
        { title: "Arrive in Ruaha", activity: "Travel to the confirmed park access point and transfer to the booked accommodation. A short afternoon activity depends on arrival time.", travel: "Access by road or air is not specified; confirm route, transfers and baggage limits." },
        { title: "Great Ruaha River game drive", activity: "Explore the river area and surrounding habitats by vehicle, with wildlife sightings dependent on conditions." },
        { title: "Ruaha safari activity", activity: "Take another game drive or an authorised guided walk. Walking is not guaranteed and requires an armed ranger and park approval." },
        { title: "Final safari activity and departure", activity: "Complete a final activity if time permits, then transfer to the confirmed departure point.", last: true },
        { title: "Optional additional Ruaha day", activity: "Add a day to explore another area of the park or revisit river habitats, subject to the final route.", optional: true, beforeLast: true },
        { title: "Optional additional Ruaha day", activity: "A sixth day allows a slower pace or further game viewing; accommodation and the departure plan must be confirmed.", optional: true, beforeLast: true }
      ]
    },
    "tour.15.title": {
      duration: "12–14 days",
      services: {
        meals: "Breakfast, lunch and dinner are not specified; confirm the mountain and safari meal plans and any packed lunches in writing.",
        accommodation: "Mountain camps and safari properties are not named; confirm every overnight stop and accommodation level.",
        transport: "Confirm trailhead and exit transfers, recovery-day transport and the road/flight connection to the safari parks."
      },
      note: "A proposed combination of a seven- or eight-day Lemosho climb with a Serengeti and Ngorongoro safari. The exact trek schedule, recovery time, safari duration and transfer/flight links need operator confirmation.",
      days: [
        { title: "Lemosho trek: western forest", activity: "Transfer to the trailhead and begin the western approach through forest. Daily route and overnight stop follow the confirmed climbing itinerary.", travel: "Trailhead and post-trek transfers must be specified in the written plan." },
        { title: "Lemosho trek: Shira Plateau", activity: "Continue towards the Shira Plateau and follow the acclimatisation plan set by the mountain guide." },
        { title: "Lemosho trek: acclimatisation stage", activity: "Continue the route at a gradual pace. Exact trail stage and camp depend on the selected seven- or eight-day option." },
        { title: "Lemosho trek: southern circuit", activity: "Follow the route via the southern circuit; activities and overnight stop are confirmed by the guide team." },
        { title: "Lemosho trek: Barranco/Karanga stages", activity: "Continue the agreed mountain stages, with the exact daily sequence set by the selected route." },
        { title: "Lemosho trek: Barafu approach", activity: "Reach the confirmed high camp and prepare for the summit attempt under the guide's instructions." },
        { title: "Lemosho trek: summit and descent", activity: "Attempt Uhuru Peak and descend according to the booked route and conditions. Summit success is not guaranteed." },
        { title: "Recovery in Moshi", activity: "Allow time to rest and recover after the climb. Accommodation and any transfers are not named in the listing." },
        { title: "Travel to the Serengeti", activity: "Continue to the Serengeti by the road or flight connection confirmed for your dates." },
        { title: "Serengeti game drive", activity: "Explore the park area selected for the season and wildlife conditions." },
        { title: "Ngorongoro area", activity: "Travel to the Ngorongoro highlands or complete the crater activity if included in the written itinerary." },
        { title: "Departure", activity: "Transfer to the agreed onward point. For the longer versions, add one or two safari days before this departure day.", last: true },
        { title: "Optional additional safari day", activity: "The 13-day option adds a Serengeti or northern-park day as confirmed by the operator.", optional: true, beforeLast: true },
        { title: "Optional additional safari day", activity: "The 14-day option adds a further agreed wildlife day; the departure plan shifts accordingly.", optional: true, beforeLast: true }
      ]
    },
    "tour.16.title": {
      duration: "9–11 days",
      services: {
        meals: "Breakfast, lunch and dinner are not specified; confirm the mountain and safari meal plans and any packed lunches in writing.",
        accommodation: "Mountain camps and safari properties are not named; confirm each overnight stop and accommodation level.",
        transport: "Confirm trailhead and exit transfers, post-trek recovery transport and the transfer to the selected safari park."
      },
      note: "The listing combines a six- or seven-day Machame summit trek with two safari nights. It does not specify whether those nights are in Tarangire or Ngorongoro; the climb, recovery and park sequence must be confirmed.",
      days: [
        { title: "Machame trek: rainforest", activity: "Transfer to the gate and begin the ascent through rainforest on the booked route." },
        { title: "Machame trek: Shira", activity: "Continue to the Shira area on the route and camp schedule set by the guide." },
        { title: "Machame trek: Barranco stage", activity: "Follow the agreed southern-route stage; acclimatisation activities depend on the booked route." },
        { title: "Machame trek: Karanga or route stage", activity: "Continue the mountain ascent according to the selected six- or seven-day itinerary." },
        { title: "Machame trek: Barafu approach", activity: "Reach the confirmed high camp and prepare for the summit attempt." },
        { title: "Machame trek: summit and descent", activity: "Attempt the summit and descend as directed by the guide team. Summit success is not guaranteed." },
        { title: "Recovery and transfer", activity: "Allow recovery time, then travel towards Tarangire or Ngorongoro as confirmed. Whether this day is included in the advertised duration needs confirmation.", travel: "Post-trek transfer and accommodation are not specified; confirm the itinerary and transport." },
        { title: "Safari night one", activity: "Take a game drive in the selected park if arrival time and park rules allow. The park and overnight area must be confirmed." },
        { title: "Safari night two", activity: "Continue the agreed safari activity; final transfer timing depends on the departure point.", last: true },
        { title: "Optional additional day", activity: "The ten-day version can add a rest or game-drive day before the final departure.", optional: true, beforeLast: true },
        { title: "Optional additional day", activity: "The eleven-day version can add a further safari day in the park selected with the operator.", optional: true, beforeLast: true }
      ]
    },
    "tour.17.title": {
      duration: "6–7 days",
      services: {
        meals: "Breakfast, lunch and dinner are not specified; confirm the mountain and safari meal plans and any packed lunches in writing.",
        accommodation: "Mountain huts and safari properties are not confirmed; verify all overnight stops and accommodation levels.",
        transport: "Confirm park entry and exit transfers, the road transfer to the safari parks and the final return route."
      },
      note: "A proposed Mount Meru climb followed by Tarangire and Ngorongoro. The listing does not specify the number of days in each park or the route back to Arusha.",
      days: [
        { title: "Mount Meru: Momella to Miriakamba", activity: "Enter Arusha National Park and begin the guided climb through forest and open glades. Wildlife sightings are not guaranteed." },
        { title: "Mount Meru: Saddle Hut", activity: "Continue uphill to the Saddle area. Guide instructions and conditions determine the pace." },
        { title: "Mount Meru: Socialist Peak and descent", activity: "Make the summit attempt and descend according to the confirmed three- or four-day route. Summit success is not guaranteed." },
        { title: "Transfer to Tarangire", activity: "Travel from the mountain area to Tarangire by the route confirmed in the quotation. Rest or a game drive depends on arrival time.", travel: "Road transfer time and overnight area need confirmation." },
        { title: "Tarangire game drive", activity: "Explore Tarangire's river habitats and baobab country with a guide." },
        { title: "Ngorongoro area", activity: "Travel to Ngorongoro and complete the crater or highlands activity included in the written itinerary.", last: true },
        { title: "Optional extra safari day", activity: "The seven-day option adds a park or recovery day selected with the operator; the park and departure sequence need confirmation.", optional: true, beforeLast: true }
      ]
    },
    "tour.18.title": {
      duration: "Half day",
      services: {
        meals: "Food or drinks during the visit are not specified; confirm any tasting or refreshments with the host.",
        accommodation: "Not applicable to the half-day tour.",
        transport: "Transport to the farm and return to Moshi are not specified; confirm pick-up and drop-off."
      },
      note: "A half-day visit on the slopes above Moshi. The host, farm access and visit sequence are arranged by agreement.",
      session: true,
      days: [
        { title: "Coffee shamba visit", activity: "Meet the local growers, walk through a working coffee shamba and learn about the crop and its processing. Finish with a tasting if offered by the host; exact activities depend on the farm." }
      ]
    },
    "tour.19.title": {
      duration: "1 day",
      services: {
        meals: "A local lunch with a host family is mentioned in the package description; confirm what is included. Breakfast and dinner are not specified.",
        accommodation: "Not applicable to the day trip.",
        transport: "Road transfer from the agreed starting point; pick-up and return arrangements need confirmation."
      },
      note: "The package description includes a waterfall walk, coffee-farm visit and local lunch. Walking conditions, host availability and the visit order should be confirmed.",
      days: [
        { title: "Materuni village and waterfall", activity: "Travel to the Kilimanjaro foothills, walk to Materuni Waterfall with a local guide, then visit a coffee farm. Share lunch with a host family as described, subject to confirmation of the meal and host arrangements." }
      ]
    },
    "tour.20.title": {
      duration: "1 day",
      services: dayTripServices,
      note: "Swimming conditions, access and transfer arrangements should be checked for the chosen date. No facilities or meals are guaranteed by the listing.",
      days: [
        { title: "Kikuletwa/Chemka Hot Springs", activity: "Travel from Moshi to the spring pools, spend time swimming and relaxing, then return to the agreed drop-off point. Water conditions and access can change.", travel: "Road transfer from Moshi is described; vehicle, pick-up time and return arrangements need confirmation." }
      ]
    },
    "tour.21.title": {
      duration: "Half / full day",
      services: {
        meals: "Meals and refreshments are not specified; confirm whether the host offers anything during the visit.",
        accommodation: "Not applicable to the visit.",
        transport: "The host community and visit location determine the transfer; confirm these details before booking."
      },
      note: "This visit takes place only with community consent and host availability. The listing states that hosts are paid directly; agree the duration, activities and any photography expectations with the host in advance.",
      session: true,
      days: [
        { title: "Community-hosted cultural visit", activity: "Meet the host community and take part in the activities they choose to share. A half-day or full-day programme is arranged with consent; no ceremony, performance or specific activity is guaranteed." }
      ]
    },
    "tour.22.title": {
      duration: "5–7 days",
      services: islandServices,
      note: "A flexible beach stay with no mainland game drive. Days marked as optional extend the five-day outline; the final transfer takes place on the last day booked.",
      days: [
        { title: "Arrive on Zanzibar", activity: "Arrive at the agreed airport or harbour and transfer to the selected coast. Transfer arrangements and arrival times must be confirmed.", travel: "Confirm island arrival point, transfer type and hotel check-in arrangements." },
        { title: "Coast day", activity: "Settle into the selected coast and enjoy free time by the sea. Swimming and beach conditions vary by location and tide." },
        { title: "Leisure day", activity: "Enjoy a flexible day at the beach or choose an optional island activity after checking availability and conditions." },
        { title: "Optional additional coast day", activity: "Add a relaxed day at the selected beach or a pre-arranged excursion.", optional: true, beforeLast: true },
        { title: "Optional additional coast day", activity: "A seventh-day version adds further leisure time; no excursion is included unless confirmed.", optional: true, beforeLast: true },
        { title: "Final coast day", activity: "Enjoy the last planned beach time, subject to your departure schedule." },
        { title: "Depart Zanzibar", activity: "Transfer to the confirmed airport or harbour for onward travel.", last: true }
      ]
    },
    "tour.23.title": {
      duration: "4–5 days",
      services: islandServices,
      note: "The listing names Stone Town, a spice-farm visit and Nungwi. Exact hotel locations, excursion days and transfer times are not published.",
      days: [
        { title: "Arrive in Stone Town", activity: "Arrive on Zanzibar and settle into the confirmed accommodation. Explore nearby streets if arrival time allows.", travel: "Confirm airport/harbour pick-up and transfer to the hotel." },
        { title: "Stone Town, spice farm and transfer north", activity: "Explore Stone Town's historic streets and visit a working spice farm if the day’s schedule permits, then transfer to Nungwi. Visit order and guide arrangements are subject to confirmation.", travel: "Road transfers, luggage arrangements and spice-farm access need confirmation." },
        { title: "Nungwi coast", activity: "Enjoy time by the sea; any boat or snorkelling excursion is optional and must be booked separately." },
        { title: "Depart Zanzibar", activity: "Transfer from Nungwi to the confirmed airport or harbour. The five-day version includes one extra coast day before departure.", last: true },
        { title: "Optional additional Nungwi day", activity: "For the five-day version, add a relaxed beach day before departure.", optional: true, beforeLast: true }
      ]
    },
    "tour.24.title": {
      duration: "1 day",
      services: {
        meals: "Meals are not specified; confirm whether refreshments are available or bring what you need.",
        accommodation: "Not applicable to this excursion.",
        transport: "The listing identifies Stone Town harbour as the departure point; confirm meeting time, vessel, duration and return arrangements."
      },
      note: "A single sunset sailing from Stone Town harbour. Sailing is weather- and sea-condition-dependent; confirm the operator's safety arrangements and cancellation terms.",
      days: [
        { title: "Stone Town sunset dhow", activity: "Meet at the confirmed harbour point, board the traditional dhow and sail along the coast around sunset if conditions permit. Return time and exact route depend on the operator and sea conditions." }
      ]
    },
    "tour.25.title": {
      duration: "1 day",
      services: {
        meals: "Meals are not specified; confirm whether lunch or refreshments are included.",
        accommodation: "Not applicable to this day trip.",
        transport: "Boat transfers are implied by the island and sandbank visits; confirm vessel, harbour meeting point, safety equipment and return time."
      },
      note: "The route is subject to tides, weather, sea conditions and island access. Confirm the order and whether landing fees or permits are included.",
      days: [
        { title: "Prison Island and Nakupenda sandbank", activity: "Travel by boat from the confirmed harbour to Prison Island to see the giant tortoises, then continue to Nakupenda sandbank for time on the shore and a swim if conditions allow. Return by boat to the agreed harbour." }
      ]
    },
    "tour.26.title": {
      duration: "Half day",
      services: {
        meals: "Tastings are mentioned; confirm what is included and advise the host of dietary requirements.",
        accommodation: "Not applicable to the half-day visit.",
        transport: "Transport and meeting point are not specified; confirm pick-up and return arrangements."
      },
      note: "A guided walk through a working spice plantation. Crop availability and tastings vary by season and host.",
      session: true,
      days: [
        { title: "Zanzibar spice farm", activity: "Walk the plantation with a local guide and learn about spices such as cloves, cinnamon and vanilla. Tasting and any purchase are subject to the farm's offer on the day." }
      ]
    },
    "tour.27.title": {
      duration: "Half day",
      services: {
        meals: "Meals are not specified; confirm whether refreshments are available.",
        accommodation: "Not applicable to the half-day visit.",
        transport: "Transport to Jozani and return to the agreed location are not specified; confirm pick-up and drop-off."
      },
      note: "Wildlife sightings are not guaranteed. Follow park rules and the guide's instructions in the forest and mangroves.",
      session: true,
      days: [
        { title: "Jozani Forest and mangroves", activity: "Walk the designated forest trails with a local guide and look for Zanzibar red colobus and other wildlife. If included and accessible, continue to the mangrove boardwalk; sightings and access depend on conditions." }
      ]
    },
    "tour.28.title": {
      duration: "5–7 days",
      services: islandServices,
      note: "The listing mentions a boutique beach hotel and private transfers but does not name the hotel or confirm its meal plan. Days marked optional extend the five-day stay.",
      days: [
        { title: "Arrival and private transfer", activity: "Meet the arranged driver and transfer to the selected beach hotel. Confirm arrival point, pick-up and room availability.", travel: "Private transfers are stated in the listing; the provider and exact route require confirmation." },
        { title: "Coast day", activity: "Enjoy a flexible day by the sea at the selected coast. Tide and swimming conditions vary." },
        { title: "Leisure or optional island activity", activity: "Spend the day at the hotel or add an excursion only if it is included in the written plan." },
        { title: "Optional additional coast day", activity: "The longer stay adds time to relax or take a confirmed excursion.", optional: true, beforeLast: true },
        { title: "Optional additional coast day", activity: "A seventh-day version adds another flexible beach day before departure.", optional: true, beforeLast: true },
        { title: "Final coast day", activity: "Enjoy the remaining time at the selected beach, subject to check-out and departure timing." },
        { title: "Private transfer and departure", activity: "Use the arranged private transfer to the confirmed airport or harbour.", last: true }
      ]
    },
    "tour.29.title": {
      duration: "1 day",
      services: {
        meals: "Meals are not specified; confirm whether any refreshments or lunch are included.",
        accommodation: "Not applicable to the day excursion.",
        transport: "A boat with a local crew is described; confirm departure point, vessel, safety equipment, itinerary and return time."
      },
      note: "Snorkelling and any dolphin sightings depend on sea conditions and wildlife behaviour. Dolphins are not guaranteed; follow local wildlife-viewing guidance.",
      days: [
        { title: "North coast to Mnemba waters", activity: "Meet the local crew at the agreed north-coast departure point, travel by boat to the permitted snorkelling area and return when conditions allow. The exact route and access rules must be confirmed." }
      ]
    },
    "tour.30.title": {
      duration: "Short session",
      services: {
        meals: "Not applicable to the short activity; confirm whether water or refreshments are provided.",
        accommodation: "Not applicable.",
        transport: "Meeting point and any transfer are not specified; confirm the operator, launch area and return arrangements."
      },
      note: "A short, tide- and weather-dependent activity. Confirm session length, equipment, safety briefing and cancellation arrangements with the operator.",
      session: true,
      days: [
        { title: "Kendwa clear-kayak session", activity: "Meet at the confirmed launch point, receive the operator's safety instructions and paddle over the shallows in a transparent kayak. Route and duration depend on tide, weather and sea conditions." }
      ]
    },
    "tour.31.title": {
      duration: "7 days",
      services: islandServices,
      note: "A proposed seven-day north-island sequence using the places named in the listing. Hotel locations, transfers, boat availability and the order of excursions need confirmation.",
      days: [
        { title: "Arrive in Stone Town", activity: "Arrive on Zanzibar, transfer to the confirmed accommodation and explore nearby streets if time allows." },
        { title: "Stone Town and spice farm", activity: "Explore Stone Town and visit a spice farm with a local guide if confirmed for this day." },
        { title: "Prison Island and transfer north", activity: "Take the boat excursion to Prison Island if weather and access allow, then transfer to the north coast. The order may change to suit conditions.", travel: "Boat and road transfers require confirmation." },
        { title: "Nungwi coast", activity: "Enjoy a beach day in Nungwi. Optional swimming and water activities are subject to local conditions." },
        { title: "Mnemba-area boat trip", activity: "Take a snorkelling boat trip in the permitted area if booked and sea conditions allow. Wildlife sightings are not guaranteed.", travel: "Confirm departure location, boat operator, access and safety arrangements." },
        { title: "Kendwa sunset", activity: "Spend time on Kendwa beach and watch the sunset if weather permits; transfer details depend on the chosen hotel." },
        { title: "Depart Zanzibar", activity: "Transfer to the confirmed airport or harbour for onward travel.", last: true }
      ]
    },
    "tour.32.title": {
      duration: "6 days",
      services: islandServices,
      note: "A proposed east- and south-coast sequence. The listing names Paje, Jambiani, Kuza Cave and Menai Bay; excursion order and boat availability depend on tides and sea conditions.",
      days: [
        { title: "Arrive on the east coast", activity: "Transfer to the selected east-coast base, such as Paje or Jambiani, and settle in." },
        { title: "Paje coast", activity: "Enjoy time on the beach and explore the shoreline; swimming and water activities depend on tides and conditions." },
        { title: "Jambiani village shore", activity: "Visit the Jambiani area respectfully and enjoy time along the coast. Any village visit or community activity must be arranged with consent." },
        { title: "Kuza Cave", activity: "Visit Kuza Cave if access and opening arrangements are confirmed; follow local guidance around the site." },
        { title: "Menai Bay excursion", activity: "Take a boat trip in Menai Bay only if booked and sea conditions permit. Confirm the vessel, route and safety arrangements.", travel: "Boat departure point and transfers depend on the confirmed operator and weather." },
        { title: "Final coast time and departure", activity: "Enjoy a final beach period if timing allows, then transfer to the agreed departure point.", last: true }
      ]
    },
    "tour.33.title": {
      duration: "1 day",
      services: {
        meals: "Lunch at The Rock is mentioned but depends on the tide and restaurant availability; confirm the reservation and meal cost. Breakfast and dinner are not specified.",
        accommodation: "Not applicable to the day trip.",
        transport: "Road transfers between Jozani, Paje and The Rock are not specified; confirm vehicle, pick-up and drop-off."
      },
      note: "The Rock lunch is tide-dependent and subject to availability. Confirm the reservation and daily route before travel.",
      days: [
        { title: "Jozani, Paje and The Rock", activity: "Visit Jozani Forest in the morning with a guide, then continue to Paje for time on the coast. Have lunch at The Rock only if the tide, reservation and restaurant availability allow; return to the agreed drop-off point." }
      ]
    },
    "tour.35.title": {
      duration: "10–12 days",
      services: {
        meals: "Breakfast, lunch and dinner are not specified; confirm mountain meal inclusions, the island hotel meal plan and any excursion refreshments.",
        accommodation: "Mountain camps/huts and the Zanzibar hotel are not named; confirm each overnight stop and room plan.",
        transport: "Confirm trailhead and exit transfers, post-trek transport, flight schedule and island airport/harbour transfers."
      },
      note: "A suggested combination of a Kilimanjaro climb and Zanzibar stay. The listing does not state the climbing route, trek-day count, island allocation or flight schedule; confirm these before accepting the total duration.",
      days: [
        { title: "Kilimanjaro climb: trailhead and forest", activity: "Transfer to the confirmed trailhead and begin the selected route with the guide team." },
        { title: "Kilimanjaro: mountain stage", activity: "Continue along the booked route and acclimatisation schedule; camp or hut allocation must be confirmed." },
        { title: "Kilimanjaro: mountain stage", activity: "Follow the guide's route plan and pacing. Exact destinations depend on the route selected." },
        { title: "Kilimanjaro: high camp approach", activity: "Continue towards the confirmed high camp and prepare for the summit attempt." },
        { title: "Kilimanjaro summit attempt", activity: "Attempt the summit if conditions and the guide's assessment allow; success is not guaranteed." },
        { title: "Kilimanjaro descent", activity: "Descend according to the booked route. Confirm whether the advertised duration includes the final gate exit and transfer." },
        { title: "Recovery and transfer", activity: "Allow time to recover, then transfer to the confirmed airport for the Zanzibar flight. Flight timing and accommodation are not specified." },
        { title: "Arrive on Zanzibar", activity: "Fly to Zanzibar using the confirmed flight and transfer to the selected coast." },
        { title: "Island leisure day", activity: "Enjoy a flexible coast day; activities are optional unless included in the written itinerary." },
        { title: "Depart Zanzibar", activity: "Transfer to the confirmed airport or harbour. Longer versions add one or two coast days before departure.", last: true },
        { title: "Optional additional island day", activity: "The eleven-day version adds a day at the selected coast or a pre-arranged island activity.", optional: true, beforeLast: true },
        { title: "Optional additional island day", activity: "The twelve-day version adds another flexible coast day; the departure transfers shift accordingly.", optional: true, beforeLast: true }
      ]
    }
  };

  function addText(parent, tag, text, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    parent.appendChild(node);
    return node;
  }

  function renderPlan(body, key, plan) {
    if (!plan || body.querySelector(".tour-itinerary")) return;
    var section = document.createElement("details");
    section.className = "tour-itinerary pkg-itinerary";
    section.setAttribute("lang", "en");
    addText(section, "summary", "Tour Itinerary · " + plan.duration);
    addText(section, "p", "Suggested outline, not a confirmed booking. Confirm route order, dates, services and availability in the written quotation. " + plan.note, "pkg-itinerary__note");

    var list = document.createElement("ol");
    var days = plan.days.filter(function (day) { return !day.beforeLast; });
    var extensions = plan.days.filter(function (day) { return day.beforeLast; });
    var finalIndex = days.findIndex(function (day) { return day.last; });
    days.splice(finalIndex < 0 ? days.length : finalIndex, 0, ...extensions);
    var baseDay = 0;
    var extensionsSeen = 0;
    days.forEach(function (day) {
      var item = document.createElement("li");
      var heading;
      if (day.optional) {
        heading = "Optional extension — " + day.title;
        extensionsSeen += 1;
      } else if (plan.session) {
        heading = plan.duration + " — " + day.title;
      } else if (day.last) {
        var shortestFinalDay = baseDay + 1;
        var longestFinalDay = shortestFinalDay + extensionsSeen;
        heading = extensionsSeen
          ? "Day " + shortestFinalDay + " of the shorter option / day " + longestFinalDay + " of the longest option — " + day.title
          : "Day " + shortestFinalDay + " — " + day.title;
      } else {
        baseDay += 1;
        heading = extensionsSeen
          ? "Day " + baseDay + " of the shorter option / day " + (baseDay + extensionsSeen) + " of the longest option — " + day.title
          : "Day " + baseDay + " — " + day.title;
      }
      addText(item, "strong", heading);
      addText(item, "p", "Activities: " + day.activity);
      addText(item, "p", "Meals: " + (day.meals || plan.services.meals));
      addText(item, "p", "Accommodation: " + (day.stay || plan.services.accommodation));
      addText(item, "p", "Transport: " + (day.travel || plan.services.transport));
      list.appendChild(item);
    });
    section.appendChild(list);

    var action = body.querySelector(".tour-actions, .pkg-actions, .pkg-book");
    if (action) body.insertBefore(section, action);
    else body.appendChild(section);
  }

  document.querySelectorAll(".tour-body h3[data-i18n], .pkg h3[data-i18n]").forEach(function (heading) {
    var packageCard = heading.closest(".pkg");
    var body = heading.closest(".tour-body") || (packageCard && packageCard.querySelector(".pkg-body"));
    if (!body) return;
    var key = heading.getAttribute("data-i18n");
    renderPlan(body, key, plans[key]);
  });
})();
