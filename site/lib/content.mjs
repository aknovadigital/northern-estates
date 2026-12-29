/** Editorial copy for service, category, locality and guide pages. Plain HTML allowed in `html`. */
export const stages = [
  {
    key: 'pre-launch', formValue: 'Pre-Launch', url: '/pre-launch-projects-in-mohali/',
    name: 'Pre-launch', line: 'On paper.',
    card: { title: 'Pre-Launch Properties', copy: 'Explore new project opportunities at an early stage and learn about availability, plans and launch details.', cta: 'Enquire about pre-launch' },
    ask: ['Is the project registered with RERA Punjab?', 'Which units are open, and at what price?', 'When does construction start?'],
    title: 'Pre-Launch Projects in Mohali', description: 'What a pre-launch property in Mohali really involves: RERA registration, early pricing, payment risk and the questions to ask before you commit.',
    drawing: 'plan', h1: 'Pre-launch projects <em>in Mohali</em>',
    intro: 'Pre-launch is the earliest point at which a project is discussed with buyers. You are choosing from plans rather than walking through rooms, so the paperwork matters more than the brochure.',
    body: [
      { h: 'Start with the registration number', html: '<p>Under the Real Estate (Regulation and Development) Act, 2016, a promoter must register a project that falls under the Act before advertising, booking or selling units in it. In practice that means one early question settles a lot: what is the RERA Punjab registration number?</p><p>If a project is not registered yet, you can still learn about it, but do not pay a booking amount on the strength of a verbal assurance. Ask when registration is expected and look again once the number is public.</p>' },
      { h: 'What you gain, and what you take on', html: '<p>Buying early usually means a wider choice of units, floors and orientations. In exchange you accept a longer wait and the possibility that layouts, timelines or specifications change. If your move date is fixed, an <a href="{under-construction}">under-construction</a> or <a href="{ready-to-move}">ready-to-move</a> home may suit you better.</p>' },
      { h: 'Before you pay anything', html: '<ul><li>Read the approved layout plan, not only the marketing plan.</li><li>Check who owns the land and who the promoter is.</li><li>Ask for the carpet area in writing.</li><li>Remember that a promoter cannot take more than 10% of the cost before a written agreement for sale is registered.</li></ul>' },
    ],
    faq: [['Can I book a unit before a project has a RERA number?', 'Where the project needs registration, the promoter may not accept bookings before it is registered. Wait for the number, then check it on the RERA Punjab website yourself.'], ['Is pre-launch pricing always lower?', 'Not always. Compare the full cost, including parking, club and other charges, with nearby projects that are further along.']],
  },
  {
    key: 'under-construction', formValue: 'Under-Construction', url: '/under-construction-projects-in-mohali/',
    name: 'Under construction', line: 'Taking shape.',
    card: { title: 'Under-Construction', copy: 'Discover projects in progress and ask about construction status, layouts and payment schedules.', cta: 'Enquire about projects' },
    ask: ['What stage has the building reached today?', 'What is each payment tied to?', 'What possession date is in the agreement?'],
    title: 'Under-Construction Projects in Mohali', description: 'How to assess an under-construction property in Mohali: site progress, payment schedules, GST, possession dates and your rights if a project is delayed.',
    drawing: 'frame', h1: 'Under-construction projects <em>in Mohali</em>',
    intro: 'The structure is up and you can stand in front of it. That gives you something a brochure cannot: evidence of progress to compare with the promised schedule.',
    body: [
      { h: 'Read the payment schedule against the site', html: '<p>Many projects ask for payment as construction milestones are reached. Visit before each large instalment, or ask for dated photographs, and check that the milestone has actually been met. Registered projects also file progress updates with RERA Punjab, which makes a useful second source.</p>' },
      { h: 'Budget for GST', html: '<p>GST generally applies to a home bought while it is under construction, and generally does not apply when it is bought after the completion certificate has been issued. Stamp duty and registration charges apply in both cases. Rates change, so confirm the current figure with your tax adviser before comparing prices.</p>' },
      { h: 'If possession is late', html: '<p>The agreement for sale must state a possession date. Under the RERA Act, a buyer in a delayed project can choose to withdraw and claim a refund with interest, or stay in and claim interest for the period of delay. Keep every receipt and letter in one place.</p>' },
    ],
    faq: [['Can I visit the site before booking?', 'You should. Go on a working day, wear closed shoes and ask to see the floor your unit is on, if access is safe.'], ['Will my bank lend on an under-construction flat?', 'Many lenders do, releasing the loan in stages as construction moves ahead. Ask whether the project is already approved by the lender you plan to use.']],
  },
  {
    key: 'ready-to-move', formValue: 'Ready-to-Move', url: '/ready-to-move-homes-in-mohali/',
    name: 'Ready to move', line: 'Yours to walk through.',
    card: { title: 'Ready-to-Move', copy: 'Looking to move soon? Share your requirements for completed homes and available options.', cta: 'Find a ready home' },
    ask: ['Is there a completion or occupancy certificate?', 'Are there dues on the property?', 'How soon can it be handed over?'],
    title: 'Ready-to-Move Homes in Mohali', description: 'Buying a completed home in Mohali: what to look for on a site visit, the certificates and dues to check, and the costs that sit on top of the price.',
    image: 'house-dusk', h1: 'Ready-to-move homes <em>in Mohali</em>',
    intro: 'What you see is what you buy. You can check the light, the water pressure and the neighbours before you decide, and there is no construction schedule to wait on.',
    body: [
      { h: 'Make the visit count', html: '<p>See the home twice, once in daylight and once in the evening. Run every tap, open every window and look at ceilings and external walls for damp. Ask about power backup, parking, and what the monthly maintenance covers.</p>' },
      { h: 'Papers for a completed home', html: '<ul><li>Completion or occupancy certificate for the building.</li><li>The chain of ownership documents, and the seller’s identity.</li><li>An encumbrance check for existing loans on the property.</li><li>No-dues confirmation for maintenance, electricity, water and property tax.</li><li>Transfer permission, where the plot was allotted by a development authority.</li></ul><p>Have a property lawyer read these before you pay more than a token amount.</p>' },
      { h: 'Costs on top of the price', html: '<p>Allow for stamp duty, registration, legal fees, any society or authority transfer charge, and the work you want done before moving in. A home that has been lived in may also need rewiring or waterproofing.</p>' },
    ],
    faq: [['Is GST charged on a ready-to-move home?', 'Generally not, if the completion certificate was issued before you bought it. Stamp duty and registration charges still apply.'], ['How long does a resale purchase take?', 'It depends on the loan, the seller’s papers and any authority transfer permission. Settle the dates in the agreement to sell.']],
  },
];

/** Buyer guides by property type. */
export const categories = [
  {
    key: 'flats', url: '/flats-for-sale-in-mohali/', formValue: 'Flat or apartment', name: 'Flats and apartments',
    short: 'From compact two bedroom layouts to larger family homes, in new projects and completed buildings.',
    title: 'Flats for Sale in Mohali', description: 'Looking for a flat in Mohali? Compare 2 BHK and 3 BHK layouts, carpet area, maintenance and stage of construction, then enquire with Northern Estates.',
    image: 'apartments', h1: 'Flats for sale <em>in Mohali</em>',
    intro: 'Two flats with the same advertised size can feel very different inside. Start with how you live, then compare carpet area, layout and monthly cost.',
    body: [
      { h: '2 BHK or 3 BHK?', html: '<p>A 2 BHK suits a couple, a small family or a first purchase where monthly cost matters. A 3 BHK earns its price when you need a room for parents, a second child or regular work from home. Before paying for a third bedroom, check that it is large enough for a double bed and a wardrobe. In some layouts it is closer to a study.</p>' },
      { h: 'Compare carpet area, not super area', html: '<p>Carpet area is the usable floor inside your walls. Super built-up area adds a share of lobbies, lifts and other common space, so it always looks bigger. Divide the total price by carpet area to compare two projects fairly. Our <a href="{guide-area}">area guide</a> explains the terms.</p>' },
      { h: 'Flat or builder floor?', html: '<p>A builder floor is one level of a low-rise building on a single plot. You share with fewer households, but you may not get the lift, security or power backup that a larger society provides. Ask who maintains the common areas and how the roof and parking are divided in the documents.</p>' },
    ],
    faq: [['What should I ask about maintenance?', 'Ask for the monthly rate, what it covers, whether a deposit is due at possession, and who runs the building today.'], ['Which floor is best?', 'Lower floors are easier during lift or power problems. Higher floors usually get more light and less street noise. Visit both at the time of day you are most often home.']],
  },
  {
    key: 'plots', url: '/plots-for-sale-in-mohali/', formValue: 'Residential plot', name: 'Residential plots',
    short: 'Land for the house you want to build, on your own schedule.',
    title: 'Residential Plots for Sale in Mohali', description: 'Buying a residential plot in Mohali: authority-allotted and private colony plots, sizes in square yards and marla, approvals, and checks before you pay.',
    image: 'open-land', h1: 'Residential plots <em>in Mohali</em>',
    intro: 'A plot gives you the most freedom and asks for the most homework. The title, the approvals and the building rules decide what you can actually build.',
    body: [
      { h: 'Authority plot or private colony', html: '<p>Some plots in and around Mohali come from schemes developed by the Greater Mohali Area Development Authority (GMADA). Others are in private colonies that need their own licence. For an authority plot, check the allotment letter, outstanding instalments and transfer rules. For a private colony, check the licence and the approved layout before anything else.</p>' },
      { h: 'Get the size in square yards', html: '<p>Local sellers often quote marla and kanal. Twenty marla make a kanal, but the size of a marla varies between places and records, so ask for the plot in square yards or square metres and measure it on site. Front width matters too: a narrow plot limits your plan.</p>' },
      { h: 'Check what you can build', html: '<ul><li>Permitted number of floors, coverage and setbacks.</li><li>Any time limit for starting or completing construction.</li><li>Road width, corner charges and direction the plot faces.</li><li>Water, sewer and electricity connections at the boundary today.</li></ul>' },
    ],
    faq: [['Can I get a loan for a plot?', 'Lenders do offer plot loans, usually on different terms from home loans. Ask about the share of the price they will fund and whether you must build within a set period.'], ['Is a corner plot worth more?', 'It has light and access from two sides, and often carries an extra charge. It may also have an extra setback, so compare the buildable area.']],
  },
  {
    key: 'commercial', url: '/commercial-property-in-mohali/', formValue: 'Commercial property', name: 'Commercial spaces',
    short: 'Shops, showrooms and offices, for your own business or as an investment.',
    title: 'Commercial Property in Mohali', description: 'Considering a shop, showroom or office in Mohali? What to check on footfall, permitted use, running costs and leases before buying commercial property.',
    image: 'office-towers', h1: 'Commercial property <em>in Mohali</em>',
    intro: 'A shop lives on the people walking past it. An office depends on the people travelling to it. Decide which one you are buying before you compare prices.',
    body: [
      { h: 'Buying for your own business', html: '<p>Spend a weekday and a weekend near the property and count the people you would want as customers. Check parking, signage rights, loading access and whether your specific trade is permitted in that building.</p>' },
      { h: 'Buying to let', html: '<p>Rent is only income while a tenant stays. Read the existing lease in full: the lock-in period, rent increases, deposit and who pays for maintenance. Be careful with any offer that promises a fixed return, and ask who is legally bound to pay it.</p>' },
      { h: 'Costs that differ from a home', html: '<p>Tax treatment, maintenance rates, electricity tariffs and loan terms are all different for commercial property. Work out the yearly cost of holding the space empty for six months, and buy only if you are comfortable with that figure.</p>' },
    ],
    faq: [['Shop or office for a first commercial purchase?', 'Choose the one you can judge best. If you know a trade or a street well, that knowledge is worth more than a general rule.'], ['Does RERA cover commercial projects?', 'Yes. The Act covers commercial units such as shops and offices in projects that need registration.']],
  },
];

/** Locality guides. Facts come from GMADA documents and press reports listed in REDESIGN_REPORT.md. */
export const localities = [
  {
    key: 'aerocity', name: 'Aerocity', url: '/locations/aerocity-mohali/',
    fact: 'A GMADA township laid out on both sides of the 200-foot road to the airport.',
    title: 'Property in Aerocity Mohali: Area Guide', description: 'A buyer’s guide to Aerocity, Mohali: where the GMADA township sits, how plots and floors differ, how it relates to Aerotropolis, and what to check.',
    image: 'house-day', h1: 'Property in <em>Aerocity,</em> Mohali',
    intro: 'Aerocity was planned by the Greater Mohali Area Development Authority around the airport. Residential, commercial and industrial plots line both sides of the 200-foot road, from the Sector 66 and 66A junction towards the Chandigarh–Patiala highway near Chhat.',
    body: [
      { h: 'Plots first, floors second', html: '<p>Aerocity began as a plotted scheme, so much of what changes hands is either a residential plot or a house or independent floor built on one. That makes the original allotment papers important even when you are buying a finished home.</p><p>Listings quote a wide range of plot sizes. Ask for the block, plot number and exact area before you compare two prices.</p>' },
      { h: 'Aerocity is not Aerotropolis', html: '<p>The names are easily confused. Aerotropolis is a separate and much larger GMADA township planned next to the airport. If a price in “Aero” anything looks unusually low, check which of the two the seller means.</p>' },
      { h: 'Visit with your ears open', html: '<p>Living near an airport is a real advantage if you fly often. Stand on the plot while a flight passes, then decide how much the sound matters to you. Go again at rush hour to see how traffic on the main road affects your turning.</p>' },
    ],
    links: ['plots', 'commercial'], related: ['airport-road', 'it-city'],
    faq: [['Who developed Aerocity?', 'The Greater Mohali Area Development Authority, known as GMADA.'], ['What should I check on a resale plot in Aerocity?', 'The allotment letter, any dues to GMADA, transfer permission and whether a construction deadline applies.']],
  },
  {
    key: 'it-city', name: 'IT City', url: '/locations/it-city-mohali/',
    fact: 'Sectors 82A, 83A and 101A, with a 50-acre site allotted to Infosys.',
    title: 'Property in IT City Mohali: Area Guide', description: 'IT City, Mohali explained: Sectors 82A, 83A and 101A, the employers behind the plan, who the area suits, and what to check before buying there.',
    image: 'office-towers', h1: 'Property in <em>IT City,</em> Mohali',
    intro: 'IT City is GMADA’s planned technology district, covering Sectors 82A, 83A and 101A. It was drawn around employers first, with housing alongside, which gives it a different rhythm from Mohali’s older sectors.',
    body: [
      { h: 'Built around work', html: '<p>GMADA has allotted industrial plots here to technology companies, the largest being 50 acres to Infosys. If you or a tenant will work in the district, the short commute is the main reason to buy. If not, weigh it honestly against sectors with established markets and schools.</p>' },
      { h: 'A district still filling in', html: '<p>Parts of IT City are built and occupied, and others are not. Look at the exact street rather than the sector name. Check for working street lights, a completed approach road and the nearest place to buy groceries, because these vary from one pocket to the next.</p>' },
      { h: 'Letting to professionals', html: '<p>Buyers often picture a tenant from a nearby office. Before relying on that, find out what similar homes within walking distance are actually let for, and how long they stood empty.</p>' },
    ],
    links: ['flats', 'plots'], related: ['aerocity', 'airport-road'],
    faq: [['Which sectors make up IT City?', 'GMADA documents describe IT City as Sectors 82A, 83A and 101A.'], ['Is IT City close to the airport?', 'Yes. It lies in the same southern part of Mohali as the airport. Drive your own route at the time you would normally travel, as rush hour changes it.']],
  },
  {
    key: 'airport-road', name: 'Airport Road', url: '/locations/airport-road-mohali/',
    fact: 'The PR-7 corridor, linking the Kharar side of the city with Zirakpur.',
    title: 'Property on Airport Road Mohali: Area Guide', description: 'A guide to Airport Road (PR-7), Mohali: the corridor between the Kharar side and Zirakpur, frontage versus inner streets, and road works to factor in.',
    image: 'white-villa', h1: 'Property on <em>Airport Road,</em> Mohali',
    intro: 'Airport Road, officially PR-7, is the 200-foot corridor that carries traffic between the Kharar side of Mohali, the airport and Zirakpur. An address “on Airport Road” can mean many different sectors, so the pocket matters more than the label.',
    body: [
      { h: 'Frontage or one street back', html: '<p>Property facing the road gets visibility, which suits showrooms, offices and food businesses. Homes usually do better a street or two behind it, where you keep the access and lose most of the noise. Ask for the exact distance from the carriageway.</p>' },
      { h: 'A road that is still changing', html: '<p>GMADA has been extending PR-7 towards New Chandigarh and has planned widening on the stretch between Chhat and Sector 82. Better access is welcome, but works bring diversions and service-road changes. Ask how the finished layout will affect entry to the property.</p>' },
      { h: 'Choosing a stretch', html: '<p>Start from where you travel most. The northern end suits regular trips to Kharar and the older sectors. The southern end is closer to the airport and Zirakpur. Drive your weekday route once before shortlisting.</p>' },
    ],
    links: ['commercial', 'flats'], related: ['it-city', 'aerocity'],
    faq: [['What is PR-7?', 'It is the official name of Airport Road, one of the periphery roads planned around Mohali.'], ['Is Airport Road good for a shop?', 'Visibility is strong, but passing traffic does not always stop. Check parking, the nearest U-turn and service-road access before you decide.']],
  },
];

export const guides = [
  {
    key: 'guide-rera', url: '/blog/how-to-check-rera-registration-punjab/', date: '2026-12-29', image: 'white-villa',
    name: 'How to check a project’s RERA registration in Punjab', title: 'How to Check RERA Registration in Punjab', description: 'A short walk-through for checking a housing project on the RERA Punjab website, what the record should tell you, and what registration does not promise.',
    intro: 'It takes a few minutes, costs nothing and can save you from the most expensive mistake a buyer can make.',
    body: [
      { h: 'Ask for the number first', html: '<p>Every registered project has its own registration number, and it should appear in the project’s advertisements. A large development may have several, one for each phase, so make sure the number covers the tower or block you are being shown.</p>' },
      { h: 'Look it up yourself', html: '<p>Open the official website, <a href="https://rera.punjab.gov.in" rel="noopener">rera.punjab.gov.in</a>, and search the registered projects by number, project or promoter name. Type the address yourself instead of following a link from a message or a brochure.</p>' },
      { h: 'What to compare', html: '<ul><li>The project and promoter names match your paperwork.</li><li>The registration is current for your phase.</li><li>The declared completion date matches what you were told.</li><li>The approved plans match the layout in the brochure.</li></ul>' },
      { h: 'What the law gives you', html: '<p>For projects covered by the Act, a promoter cannot accept more than 10% of the cost before a written agreement for sale is registered. Seventy per cent of the money received from buyers must go into a separate account for that project’s land and construction costs. Structural defects reported within five years of possession must be put right without further charge.</p>' },
      { h: 'What registration does not promise', html: '<p>Registration is not a recommendation. It does not say that a price is fair, that the area will grow or that a project will finish on time. Small projects, such as those on 500 square metres or less, may also fall outside the requirement. Use it as your first check, not your only one.</p>' },
      { h: 'Agents register too', html: '<p>A real estate agent who helps sell units in registered projects must also be registered with the authority. You are entitled to ask any agent for their registration number, including us.</p>' },
    ], faq: [],
  },
  {
    key: 'guide-area', url: '/blog/carpet-area-built-up-area-super-area/', date: '2026-12-29', image: 'bright-interior',
    name: 'Carpet, built-up and super area, in plain words', title: 'Carpet Area vs Built-Up vs Super Area Explained', description: 'What carpet area, built-up area and super built-up area include, with a worked example showing how to compare the price of two flats fairly.',
    intro: 'Three numbers describe the same flat. Only one of them tells you how much room you will live in.',
    body: [
      { h: 'Carpet area', html: '<p>The net usable floor area inside the home, including internal partition walls. Under the RERA Act it leaves out external walls, service shafts and exclusive balconies, verandahs and open terraces. This is the figure to compare.</p>' },
      { h: 'Built-up area', html: '<p>Carpet area plus the external walls, and usually the balconies. It describes the footprint of the unit rather than the space you can furnish.</p>' },
      { h: 'Super built-up area', html: '<p>Built-up area plus a share of the common parts: lobby, stairs, lifts and sometimes the clubhouse. The share is called loading, and it varies from project to project. The term is a sales convention, so ask exactly what has been counted.</p>' },
      { h: 'A worked example', html: '<p>These are invented numbers, only to show the method.</p><div class="table-wrap"><table><thead><tr><th scope="col"></th><th scope="col">Flat A</th><th scope="col">Flat B</th></tr></thead><tbody><tr><th scope="row">Price</th><td>₹90 lakh</td><td>₹95 lakh</td></tr><tr><th scope="row">Super area</th><td>1,500 sq ft</td><td>1,450 sq ft</td></tr><tr><th scope="row">Carpet area</th><td>1,000 sq ft</td><td>1,100 sq ft</td></tr><tr><th scope="row">Per sq ft, super area</th><td>₹6,000</td><td>₹6,552</td></tr><tr><th scope="row">Per sq ft, carpet area</th><td>₹9,000</td><td>₹8,636</td></tr></tbody></table></div><p>Flat A looks cheaper on super area. On the space you will use, Flat B is the better value.</p>' },
      { h: 'What to ask', html: '<ul><li>What is the RERA carpet area of this exact unit?</li><li>Is it written into the agreement for sale?</li><li>What happens to the price if the final measurement differs?</li></ul>' },
    ], faq: [],
  },
];

export const services = [
  ['Buying a home', 'Tell us your budget, preferred area and moving date. We look for pre-launch, under-construction and ready-to-move options that fit, and explain how the stages differ.'],
  ['Plots and commercial spaces', 'Looking for land or a place to run a business? Share the size, location and intended use, and we will take the search from there.'],
  ['Site visits', 'A visit answers questions a listing cannot. Ask for one through the enquiry form, with the days and times that suit you.'],
  ['Property guidance', 'Construction status, layouts, payment schedules, possession dates. If something in the offer is unclear, ask us before you commit.'],
];

export const areas = ['Aerocity', 'IT City', 'Airport Road', 'Another part of Mohali'];
export const budgets = ['Below ₹50 lakh', '₹50 lakh – ₹1 crore', '₹1 crore – ₹2 crore', 'Above ₹2 crore', 'Open to suggestions'];
