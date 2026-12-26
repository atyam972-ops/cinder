// Cinder — site content.
// Edit text, prices and stock here. Every page reads from this file.

export const IMG = '/assets/images/';

export const site = {
  name: 'Cinder',
  drop: 'Drop 07',
  dropName: 'Ash',
  currency: 'CAD',
  email: 'hello@cinder.example',
  credit: 'Designed & developed by Mahmoud Atya Kasem',
};

// Fit notes by chart key (used on every product page).
export const fitNotes = {
  tees: 'Runs about half a size big. Take your usual size for the boxy cut, or size down for a closer fit.',
  hoodies: 'Oversized through the body. Take your usual size, or size down for a regular fit.',
  knits: 'True to size with a relaxed drape. Take your usual size.',
  jackets: 'True to size. Sized to layer over a hoodie without pulling.',
};

// Drop 07 — the current run. Order here is the order on the rail and in the shop.
// sizeStock: pieces left per size (must add up to `left`; sold-out sizes are 0).
export const products = [
  {
    no: '01', slug: 'heavy-blank-tee', name: 'Heavy Blank Tee', colour: 'White', price: 42,
    image: 'heavy-blank-tee.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: [], left: 31, run: 60,
    chart: 'tees', sizeStock: { S: 9, M: 10, L: 7, XL: 5 },
    description: 'The blank we built the label on. Heavy, boxy and plain on purpose.',
    fabric: '280 gsm combed cotton, garment washed', fit: 'Boxy, dropped shoulder, cropped a little',
    care: 'Cold wash, inside out. Hang dry.',
    details: [
      'Numbered run of 60, stamped inside the hem',
      'Garment washed so it will not shrink',
      'Woven label sewn last in the studio',
      'Plain on purpose — no print, no logo',
    ],
    pairs: ['pit-knit', 'raw-denim-jacket', 'shell-harrington'],
  },
  {
    no: '02', slug: 'gothic-tee', name: 'Gothic Tee', colour: 'Black', price: 48,
    image: 'gothic-tee.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: ['S'], left: 9, run: 60,
    chart: 'tees', sizeStock: { S: 0, M: 4, L: 3, XL: 2 },
    description: 'The heavy tee with the wordmark across the chest in soft water-based ink.',
    fabric: '280 gsm combed cotton, water-based print', fit: 'Boxy, dropped shoulder',
    care: 'Cold wash, inside out. Do not iron the print.',
    details: [
      'Numbered run of 60, stamped inside the hem',
      'Wordmark pulled by hand in water-based ink',
      'Soft hand feel — the print will not crack',
      'Woven label sewn last in the studio',
    ],
    pairs: ['blank-hoodie', 'flight-bomber', 'rope-knit'],
  },
  {
    no: '03', slug: 'mark-longsleeve', name: 'Mark Longsleeve', colour: 'Black', price: 58,
    image: 'mark-longsleeve.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: [], left: 22, run: 60,
    chart: 'tees', sizeStock: { S: 6, M: 7, L: 5, XL: 4 },
    description: 'A heavy long sleeve with a small chest mark and ribbed cuffs.',
    fabric: '260 gsm cotton jersey', fit: 'Regular, long sleeve with 2x1 rib cuffs',
    care: 'Cold wash. Hang dry.',
    details: [
      'Numbered run of 60, stamped inside the hem',
      'Small chest mark printed in water-based ink',
      '2x1 rib cuffs that stay tight',
      'Side seams taped for a flat finish',
    ],
    pairs: ['gothic-hoodie', 'pit-knit', 'raw-denim-jacket'],
  },
  {
    no: '04', slug: 'pit-knit', name: 'Pit Knit', colour: 'Charcoal', price: 96,
    image: 'pit-knit.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: ['XL'], left: 14, run: 40,
    chart: 'knits', sizeStock: { S: 4, M: 5, L: 5, XL: 0 },
    description: 'A dense crew knit in charcoal wool blend, close to black under street light.',
    fabric: '70% wool, 30% recycled nylon', fit: 'Relaxed, dropped shoulder',
    care: 'Hand wash cold. Dry flat.',
    details: [
      'Numbered run of 40, stamped inside the hem',
      'Dense 7-gauge knit that holds its shape',
      'Ribbed collar, cuffs and hem',
      'Charcoal that reads close to black at night',
    ],
    pairs: ['heavy-blank-tee', 'shell-harrington', 'raw-denim-jacket'],
  },
  {
    no: '05', slug: 'gothic-hoodie', name: 'Gothic Hoodie', colour: 'Oxblood', price: 118,
    image: 'gothic-hoodie.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: ['M'], left: 6, run: 60,
    chart: 'hoodies', sizeStock: { S: 2, M: 0, L: 3, XL: 1 },
    description: 'The only colour in the drop. Heavy fleece with the wordmark across the chest.',
    fabric: '460 gsm brushed-back fleece, water-based print', fit: 'Oversized, double-layer hood',
    care: 'Cold wash, inside out. Hang dry.',
    details: [
      'Numbered run of 60, stamped inside the hem',
      'Double-layer hood with a flat drawcord',
      'Wordmark pulled by hand in water-based ink',
      'The only oxblood piece in Drop 07',
    ],
    pairs: ['ember-tee', 'raw-denim-jacket', 'blank-hoodie'],
  },
  {
    no: '06', slug: 'ash-hoodie', name: 'Ash Hoodie', colour: 'Ash', price: 112,
    image: 'ash-hoodie.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: [], left: 18, run: 60,
    chart: 'hoodies', sizeStock: { S: 5, M: 6, L: 4, XL: 3 },
    description: 'Washed ash fleece with a printed chest mark. The colour this drop is named for.',
    fabric: '460 gsm brushed-back fleece, garment dyed', fit: 'Oversized, double-layer hood',
    care: 'Cold wash, inside out. Hang dry.',
    details: [
      'Numbered run of 60, stamped inside the hem',
      'Garment dyed after sewing for an even fade',
      'Double-layer hood with a flat drawcord',
      'The colour Drop 07 is named for',
    ],
    pairs: ['mark-longsleeve', 'flight-bomber', 'ember-tee'],
  },
  {
    no: '07', slug: 'raw-denim-jacket', name: 'Raw Denim Jacket', colour: 'Indigo', price: 168,
    image: 'raw-denim-jacket.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: ['S'], left: 11, run: 30,
    chart: 'jackets', sizeStock: { S: 0, M: 5, L: 4, XL: 2 },
    description: 'Rigid indigo denim with a corduroy collar. It softens and fades to you.',
    fabric: '14 oz rigid selvedge denim, corduroy collar', fit: 'Classic trucker, slightly boxy',
    care: 'Wash rarely. Cold, inside out.',
    details: [
      'Numbered run of 30, stamped inside the hem',
      '14 oz rigid selvedge denim that fades to you',
      'Corduroy collar and copper buttons',
      'Four pockets — two chest, two hand',
    ],
    pairs: ['pit-knit', 'heavy-blank-tee', 'ember-tee'],
  },
  {
    no: '08', slug: 'shell-harrington', name: 'Shell Harrington', colour: 'Black', price: 148,
    image: 'shell-harrington.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: [], left: 20, run: 40,
    chart: 'jackets', sizeStock: { S: 5, M: 6, L: 5, XL: 4 },
    description: 'A water-shy shell jacket with a stand collar and a check lining.',
    fabric: 'Nylon shell, cotton check lining', fit: 'Regular, elasticated hem and cuffs',
    care: 'Wipe clean or cold wash.',
    details: [
      'Numbered run of 40, stamped inside the hem',
      'Cotton check lining you see when it opens',
      'Stand collar with a hidden snap',
      'Elasticated hem and cuffs keep the weather out',
    ],
    pairs: ['rope-knit', 'gothic-tee', 'mark-longsleeve'],
  },
  {
    no: '09', slug: 'flight-bomber', name: 'Flight Bomber', colour: 'Rust', price: 172,
    image: 'flight-bomber.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: ['S', 'XL'], left: 4, run: 30,
    chart: 'jackets', sizeStock: { S: 0, M: 3, L: 1, XL: 0 },
    description: 'A rust nylon bomber with a sleeve pocket and rib trims.',
    fabric: 'Nylon shell, polyester padding', fit: 'Regular, rib collar and hem',
    care: 'Cold wash, low tumble.',
    details: [
      'Numbered run of 30, stamped inside the hem',
      'Zip sleeve pocket and a pen slot',
      'Rib collar, cuffs and hem',
      'Light padding — built for three seasons',
    ],
    pairs: ['blank-hoodie', 'gothic-tee', 'rope-knit'],
  },
  {
    no: '10', slug: 'ember-tee', name: 'Ember Tee', colour: 'Ash', price: 48,
    image: 'ember-tee.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: [], left: 27, run: 60,
    chart: 'tees', sizeStock: { S: 8, M: 8, L: 6, XL: 5 },
    description: 'The ring seal tee. Black ink on washed ash cotton.',
    fabric: '280 gsm cotton, garment dyed, water-based print', fit: 'Boxy, dropped shoulder',
    care: 'Cold wash, inside out.',
    details: [
      'Numbered run of 60, stamped inside the hem',
      'Ring seal graphic printed in black water-based ink',
      'Garment dyed ash cotton, soft from day one',
      'Print pulled by hand, one at a time',
    ],
    pairs: ['raw-denim-jacket', 'ash-hoodie', 'flight-bomber'],
  },
  {
    no: '11', slug: 'rope-knit', name: 'Rope Knit', colour: 'Bone', price: 104,
    image: 'rope-knit.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: [], left: 12, run: 40,
    chart: 'knits', sizeStock: { S: 3, M: 4, L: 3, XL: 2 },
    description: 'A chunky rib knit in undyed bone with a soft mock neck.',
    fabric: '100% lambswool', fit: 'Relaxed, mock neck',
    care: 'Hand wash cold. Dry flat.',
    details: [
      'Numbered run of 40, stamped inside the hem',
      'Chunky rib knit in undyed lambswool',
      'Soft mock neck, no itch',
      'Bone reads warm under street light',
    ],
    pairs: ['shell-harrington', 'raw-denim-jacket', 'ember-tee'],
  },
  {
    no: '12', slug: 'blank-hoodie', name: 'Blank Hoodie', colour: 'Black', price: 108,
    image: 'blank-hoodie.webp', sizes: ['S', 'M', 'L', 'XL'], soldOut: [], left: 33, run: 60,
    chart: 'hoodies', sizeStock: { S: 10, M: 10, L: 8, XL: 5 },
    description: 'A heavy black hoodie with a small mark. The one people buy twice.',
    fabric: '460 gsm brushed-back fleece', fit: 'Oversized, double-layer hood',
    care: 'Cold wash, inside out. Hang dry.',
    details: [
      'Numbered run of 60, stamped inside the hem',
      'Small chest mark, tone on tone',
      'Heavy brushed-back fleece, 460 gsm',
      'Double-layer hood with a flat drawcord',
    ],
    pairs: ['shell-harrington', 'mark-longsleeve', 'raw-denim-jacket'],
  },
];

// Past drops, newest first.
export const drops = [
  {
    no: '06', name: 'Static', slug: 'static', pieces: 10, sold: 'Sold out in 41 hours',
    image: 'gothic-tee.webp',
    tagline: 'Heavy tees and one coach jacket, printed in a single run of black ink.',
    story: 'Static was the first drop printed by hand in our own room. Every tee has a slightly different edge to the print.',
  },
  {
    no: '05', name: 'Undertow', slug: 'undertow', pieces: 8, sold: 'Sold out in 19 hours',
    image: 'raw-denim-jacket.webp',
    tagline: 'Raw denim, rinsed once, with a corduroy collar we will not make again.',
    story: 'Undertow sold faster than anything we have made. The denim mill closed the line the month after.',
  },
  {
    no: '04', name: 'Night Bus', slug: 'night-bus', pieces: 9, sold: 'Sold out in 3 days',
    image: 'shell-harrington.webp',
    tagline: 'Shell jackets and long sleeves for the walk home after the last train.',
    story: 'Night Bus was cut for cold platforms: longer backs, deeper pockets, a hood that fits over a cap.',
  },
  {
    no: '03', name: 'Low Light', slug: 'low-light', pieces: 7, sold: 'Sold out in 26 hours',
    image: 'pit-knit.webp',
    tagline: 'Brushed knits and a hoodie in a black that reads brown under street lights.',
    story: 'Low Light was dyed twice to get the black right. The second bath is why it fades so evenly.',
  },
  {
    no: '02', name: 'Cold Open', slug: 'cold-open', pieces: 6, sold: 'Sold out in 2 days',
    image: 'blank-hoodie.webp',
    tagline: 'Our first hoodie and the tee that paid for the second drop.',
    story: 'Cold Open was six pieces, two colours and a lot of hope. It sold out on a Sunday night.',
  },
  {
    no: '01', name: 'First Run', slug: 'first-run', pieces: 4, sold: 'Sold out in 5 days',
    image: 'heavy-blank-tee.webp',
    tagline: 'Four blank tees in a weight we could not find anywhere else.',
    story: 'First Run was four tees sold from a folding table at a friend’s gallery. We still use the same blank.',
  },
];

// Home — "Seen out" strip.
export const seenOut = [
  { no: '01', image: 'seen-01.webp', caption: 'Blank Hoodie, Black' },
  { no: '02', image: 'seen-02.webp', caption: 'Blank Hoodie, Black' },
  { no: '03', image: 'seen-03.webp', caption: 'Gothic Hoodie, worn inside out' },
  { no: '04', image: 'seen-04.webp', caption: 'Blank Hoodie, Black' },
  { no: '05', image: 'seen-05.webp', caption: 'Shell Harrington, Black' },
  { no: '06', image: 'seen-06.webp', caption: 'Pit Knit under a zip' },
];

// Lookbook — eight looks.
export const looks = [
  { no: '01', image: 'look-01.webp', quote: 'Ribbed knit, close to the skin.', product: 'Pit Knit, Charcoal', place: 'Studio, 2am' },
  { no: '02', image: 'look-02.webp', quote: 'Shell up against the wind off the lake.', product: 'Shell Harrington, Black', place: 'Liberty Village' },
  { no: '03', image: 'look-03.webp', quote: 'Hood up, walking home the long way.', product: 'Blank Hoodie, Black', place: 'Queen Street West' },
  { no: '04', image: 'look-04.webp', quote: 'Low and still under a red bulb.', product: 'Flight Bomber, Rust', place: 'Car park, level 3' },
  { no: '05', image: 'look-05.webp', quote: 'Last light on the office towers.', product: 'Raw Denim Jacket, Indigo', place: 'King and Bay' },
  { no: '06', image: 'look-06.webp', quote: 'Half the face, all the fleece.', product: 'Ash Hoodie, Ash', place: 'Studio' },
  { no: '07', image: 'look-07.webp', quote: 'Fence, leather, a white tee underneath.', product: 'Heavy Blank Tee, White', place: 'Rail yards' },
  { no: '08', image: 'look-08.webp', quote: 'Long coat over the long sleeve.', product: 'Mark Longsleeve, Black', place: 'Distillery lane' },
];

// Pop-ups. Home shows the first four, About shows all six.
export const popups = [
  { city: 'Toronto', venue: 'Level 3, Ossington car park', address: 'Ossington Ave at Dundas St W', dates: 'Fri 13 Nov to Sun 15 Nov', status: 'Next' },
  { city: 'Montréal', venue: 'Atelier Saint-Laurent', address: 'Boul. Saint-Laurent, Mile End', dates: 'Sat 5 Dec to Sun 6 Dec', status: 'Next' },
  { city: 'Chicago', venue: 'Kinzie loading dock', address: 'W Kinzie St, Fulton Market', dates: 'Sat 16 Jan to Sun 17 Jan', status: 'Next' },
  { city: 'London', venue: 'Arch 42', address: 'Bethnal Green, E2', dates: 'Sat 13 Feb to Sun 14 Feb', status: 'Next' },
  { city: 'Berlin', venue: 'Hof 4', address: 'Kreuzberg, 10997', dates: 'Sat 13 Mar to Sun 14 Mar', status: 'Next' },
  { city: 'Vancouver', venue: 'Railtown studio', address: 'Railway St, Vancouver', dates: 'Sat 10 Oct', status: 'Past' },
];

// Questions. Home shows the first four, Contact shows all eight.
export const faqs = [
  { q: 'When does a drop open?', a: 'Drops open at 12:00 Eastern on a Friday and close on Sunday at 23:59, or when the run sells out. Drop alerts go out an hour before.' },
  { q: 'Will you restock?', a: 'No. Each piece is made once in a numbered run. When it is gone, it is gone.' },
  { q: 'How do the sizes run?', a: 'Tees and hoodies are boxy and run a half size big. Knits and jackets are true to size. Every product page has flat measurements.' },
  { q: 'Where do you ship?', a: 'Canada, the US, the UK and the EU. Orders leave the studio within three working days.' },
  { q: 'Can I return something?', a: 'Yes, unworn and within 14 days. Exchanges depend on what is left in the run.' },
  { q: 'How do I hear about drops first?', a: 'Join the drop list at the bottom of any page. One text or email per drop, nothing else.' },
  { q: 'Do you do pop-ups?', a: 'A few each year, usually on the weekend a drop opens. The next dates are on the About page.' },
  { q: 'Who makes the clothes?', a: 'Blanks are cut and sewn in Toronto and Montréal. We print every piece by hand in our own room.' },
];

// Size guide — flat measurements in centimetres. `key` links a product's `chart` to its table.
export const sizeCharts = [
  { key: 'tees', title: 'Tees and longsleeves', rows: [['S', 53, 70], ['M', 56, 72], ['L', 59, 74], ['XL', 62, 76]] },
  { key: 'hoodies', title: 'Hoodies', rows: [['S', 59, 67], ['M', 62, 69], ['L', 65, 71], ['XL', 68, 73]] },
  { key: 'knits', title: 'Knits', rows: [['S', 52, 65], ['M', 55, 67], ['L', 58, 69], ['XL', 61, 71]] },
  { key: 'jackets', title: 'Jackets', rows: [['S', 56, 64], ['M', 59, 66], ['L', 62, 68], ['XL', 65, 70]] },
];
