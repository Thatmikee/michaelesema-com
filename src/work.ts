import { INK, SNOW } from './site/tokens'

export type Shot = { src: string; alt: string; ratio: string; fit?: 'contain'; span?: 2 }

// One piece in a set. Both files are on disk (WebP, with a JPEG beside it), and the
// pixel size is given so the browser holds the space before the picture arrives.
export type Piece = { src: string; webp: string; alt: string; w: number; h: number }

// A brand world gives a case study its own ground and its own board sequence,
// the way the client's identity would. Every colour pair is checked for WCAG AA
// where it is chosen, so the page file never declares a colour of its own.
export type Theme = { ground: string; ink: string; accent: string; onAccent: string }

export type Board =
  | { kind: 'full'; shot: Shot }
  | { kind: 'pair'; shots: [Shot, Shot]; ratio: string; caption?: string }
  | { kind: 'palette'; swatches: { name: string; hex: string; text: string }[] }
  | { kind: 'flyers'; shots: Shot[]; caption?: string }
  | { kind: 'video'; src: string; poster: string; alt: string; caption?: string }
  | { kind: 'band'; text: string }
  | { kind: 'set'; title: string; text: string; link?: { to: string; label: string }; pieces: Piece[] }

// hero is 'scene' when the picture is a generated scene (title laid over it)
// and 'screen' for a plain screenshot (title stacked below). 'plain' has no picture
// at the top: the title takes the statement's place and leads straight into the work.
export type World = { theme: Theme; boards: Board[] } & ({ hero: 'scene' | 'screen'; statement: string } | { hero: 'plain' })

// Every field after `role` is optional on purpose: a case study shows only what
// is true and sourced. Nothing here is filled in to make a page look complete.
export type Project = {
  slug: string
  home: boolean
  title: string
  discipline: string
  years?: string
  role: string
  summary: string
  brief: string
  challenge?: string
  audience?: string
  made?: string[]
  process?: string
  outcome?: string
  world: World
  cover: Shot
  shots: Shot[]
  link?: { href: string; label: string }
}

export const PROJECTS: Project[] = [
  {
    slug: 'sarah-bellus',
    home: true,
    title: 'Sarah Bellus',
    discipline: 'Brand identity, print, website',
    years: '2026',
    role: 'Designer',
    summary: 'An identity for a Nigerian caterer in the UK, carried from the logo to the menu and the website.',
    brief: 'Create an identity for Sarah Bellus, a Nigerian caterer in the UK who cooks to order, and carry it from the logo to the printed menu and a one-page website.',
    challenge: 'She needed a name people could trust before they tasted anything, and a mark that still read on a phone screen and on a sticker the size of a coin.',
    audience: 'People in the UK booking food for weddings, naming ceremonies, birthdays and church events.',
    made: [
      'The SiB monogram, in two colourways',
      'A printed menu',
      'Food photography treated with the mark',
      'A one-page website with an enquiry form',
    ],
    process: 'A serving spoon stands in for the dot of the i. The palette is aubergine and cream with a single orange, taken from the colour of jollof. The same mark then went onto the menu, the food photos and the website.',
    // Colours are sampled from Sarah's own logo files. Verified contrast:
    // bone on aubergine 16.26, aubergine on orange 5.84, orange on aubergine 5.84.
    // Orange on bone is 2.78 and fails, so it is only ever used as a fill.
    world: {
      theme: { ground: '#1A0F1F', ink: '#F6EEF0', accent: '#E86B42', onAccent: '#1A0F1F' },
      statement: 'A name people can trust before they taste anything.',
      hero: 'scene',
      boards: [
        { kind: 'pair', ratio: '1 / 1', shots: [
          { src: '/work/sarahbellus-logo-on-aubergine.jpg', alt: 'The SiB monogram in cream on aubergine', ratio: '1 / 1' },
          { src: '/work/sarahbellus-logo-on-bone.jpg', alt: 'The SiB monogram in aubergine on cream', ratio: '1 / 1' },
        ] },
        { kind: 'palette', swatches: [
          { name: 'Aubergine', hex: '#1A0F1F', text: '#F6EEF0' },
          { name: 'Bone', hex: '#F6EEF0', text: '#1A0F1F' },
          { name: 'Orange', hex: '#E86B42', text: '#1A0F1F' },
        ] },
        { kind: 'pair', ratio: '1 / 1', shots: [
          { src: '/work/sb-box.jpg', alt: 'Mock-up of a takeaway box with the SiB mark on a coin-sized round sticker', ratio: '1 / 1' },
          { src: '/work/sb-bag.jpg', alt: 'Mock-up of a kraft carrier bag with the SiB mark printed on the front', ratio: '1 / 1' },
        ] },
        { kind: 'video', src: '/work/sb-live.mp4', poster: '/work/sb-live-poster.jpg', alt: 'A recording of sarahbellus.com scrolling from the welcome line, through the services, to the enquiry form' },
        { kind: 'pair', ratio: '4 / 5', shots: [
          { src: '/work/sarahbellus-menu-poster.jpg', alt: 'The printed Sarah Bellus menu', ratio: '4 / 5' },
          { src: '/work/sarahbellus-efo-riro.jpg', alt: 'A bowl of efo riro marked with the SiB logo', ratio: '4 / 5' },
        ] },
        { kind: 'band', text: 'Cooked to order for weddings, naming ceremonies, birthdays and church events.' },
        { kind: 'pair', ratio: '1 / 1', shots: [
          { src: '/work/sb-services.jpg', alt: 'The services section of the Sarah Bellus website', ratio: '16 / 10' },
          { src: '/work/sb-mobile.jpg', alt: 'The Sarah Bellus website on a phone', ratio: '4 / 5', fit: 'contain' },
        ] },
      ],
    },
    cover: { src: '/work/sarahbellus-scene.jpg', alt: 'The Sarah Bellus menu and logo card laid on a table beside a plate of jollof rice', ratio: '16 / 10' },
    shots: [
      { src: '/work/sb-screen.jpg', alt: 'The Sarah Bellus website: a welcome line, an enquiry button and a plate of jollof rice', ratio: '16 / 10', span: 2 },
      { src: '/work/sarahbellus-logo-on-aubergine.jpg', alt: 'The SiB monogram in cream on aubergine', ratio: '1 / 1' },
      { src: '/work/sarahbellus-menu-poster.jpg', alt: 'The printed Sarah Bellus menu', ratio: '4 / 5' },
      { src: '/work/sb-services.jpg', alt: 'The services section of the Sarah Bellus website', ratio: '16 / 10' },
      { src: '/work/sarahbellus-logo-on-bone.jpg', alt: 'The SiB monogram in aubergine on cream', ratio: '1 / 1' },
      { src: '/work/sarahbellus-efo-riro.jpg', alt: 'A bowl of efo riro marked with the SiB logo', ratio: '4 / 5' },
      { src: '/work/sb-mobile.jpg', alt: 'The Sarah Bellus website on a phone', ratio: '4 / 5', fit: 'contain' },
    ],
    link: { href: 'https://sarahbellus.com', label: 'sarahbellus.com' },
  },
  {
    slug: 'silent-party-9ja',
    home: true,
    title: 'Silent Party 9ja',
    discipline: 'Event branding, promotional materials, website',
    years: '2018 to 2026',
    role: 'Design lead, then designer',
    summary: 'Part-time design lead for a silent-disco events brand in Nigeria from 2018 to 2023, and the designer of its new identity and booking site in 2026.',
    brief: 'I was part-time design lead for Silent Party 9ja, a silent-disco events brand in Nigeria, from 2018 to February 2023, and in 2026 I designed its new identity and booking site.',
    challenge: 'The new site had to show that each guest picks their own channel.',
    audience: 'Partygoers, and the people booking a party.',
    made: [
      'Visual identity and promotional materials from 2018, as part-time design lead until February 2023.',
      'A new identity and booking site, 2026.',
    ],
    process: 'Each channel owns one colour and only one is ever live at a time, so the page changes colour as you turn the dial.',
    // Colours sampled from the brand's own site screens. Pink on ground 4.94,
    // ink on ground 16.97. The site gives each channel one colour; pink is shown here.
    world: {
      theme: { ground: '#140B11', ink: '#F2F0EA', accent: '#EC2D93', onAccent: '#140B11' },
      statement: 'Three DJs, three channels, and every guest picks their own.',
      hero: 'scene',
      boards: [
        { kind: 'pair', ratio: '16 / 10', shots: [
          { src: '/work/sp-how.jpg', alt: 'The how-it-works section: a party you wear on your head', ratio: '16 / 10' },
          { src: '/work/sp-mobile.jpg', alt: 'The Silent Party 9ja site on a phone', ratio: '4 / 5', fit: 'contain' },
        ] },
        { kind: 'flyers', shots: [
          { src: '/work/sp-abuja-silent-disco.jpg', alt: 'Abuja Silent Disco flyer, 17 February, 5pm: a bearded man in mirrored sunglasses and cream headphones against a coral and violet gradient, with neon lightning bolts and glowing headphone rings', ratio: '830 / 1080' },
          { src: '/work/sp-lagos-in-house-2020.jpg', alt: 'Lagos Silent Party, In House Edition, 8 August 2020, 9pm: bold grey lettering inside a colourful hand-drawn headphone arch topped with Lagos landmarks', ratio: '1 / 1' },
          { src: '/work/sp-in-house-edition.jpg', alt: 'Silent Party 9ja, In House Edition: yellow neon lettering over a magenta club blur, with a smiling woman in headphones and the line An all headphones party', ratio: '1 / 1' },
          { src: '/work/sp-silent-cinema-2022.jpg', alt: 'Silent Cinema, Silent Party flyer dated 20 August 2022: glowing white lettering over a red cinema with popcorn and sponsor logos', ratio: '1 / 1' },
          { src: '/work/sp-silent-disco-2025.jpg', alt: 'Silent Disco, an all headphones party, 13 September 2025: bold white lettering in a frame over dark teal swirls, gold inflatable rings and a pink and purple headphone', ratio: '1 / 1' },
        ] },
        { kind: 'band', text: 'The page changes colour as you turn the dial.' },
      ],
    },
    cover: { src: '/work/sp-board.jpg', alt: 'The new Silent Party 9ja site on a tablet and a phone, lit in pink', ratio: '16 / 10' },
    shots: [
      { src: '/work/sp-how.jpg', alt: 'The how-it-works section: a party you wear on your head', ratio: '16 / 10' },
      { src: '/work/sp-mobile.jpg', alt: 'The Silent Party 9ja site on a phone', ratio: '4 / 5', fit: 'contain' },
    ],
    link: { href: 'https://www.instagram.com/silentparty9ja/', label: 'Silent Party 9ja on Instagram' },
  },
  {
    slug: 'bs-hive',
    home: true,
    title: "B's Hive Hotels & Suites",
    discipline: 'Brand identity, stationery, merchandise, promotions',
    years: '2019 to 2023',
    role: 'Designer, alongside Head Accountant',
    summary: 'The logo for a hotel in Abuja, and everything it was printed on, designed while I was running its accounts.',
    brief: "Design the logo for B's Hive Hotels & Suites in Abuja, and everything it was printed on, while running the hotel's accounts.",
    challenge: 'One mark had to work on a letterhead, as a watermark, and on small objects such as pens and mugs.',
    audience: 'Hotel guests, and the managers, investors and partners who received its documents.',
    made: [
      "The logo: a B and an H locked into one block, in the hotel's red and blue",
      'A letterhead with the monogram repeated as a watermark',
      'Notebooks, jotters, pens, mugs and flasks',
      'Promotions and social posts for the hotel and its lounge',
      'Event flyers, seasonal campaign assets and digital signage, 2020 to 2023',
    ],
    process: 'For printed pieces I wrote the briefs for outside print vendors, checked proofs and delivered final files to budget and deadline.',
    // Blue and red are sampled from the logo on the letterhead. Blue on white 7.05,
    // red on white 4.6, white on red 4.6. White on blue is 7.05.
    world: {
      theme: { ground: '#FFFFFF', ink: '#0F1630', accent: '#CF434C', onAccent: '#FFFFFF' },
      statement: 'One mark that had to work on a letterhead and on a mug.',
      hero: 'scene',
      boards: [
        { kind: 'palette', swatches: [
          { name: 'Blue', hex: '#3C559D', text: '#FFFFFF' },
          { name: 'Red', hex: '#CF434C', text: '#FFFFFF' },
        ] },
        { kind: 'flyers', shots: [
          { src: '/work/bsh-silent-cinema.jpg', alt: "Silent Cinema flyer for B's Hive, 22 April 2022: gold lettering over red curtains, popcorn and a film reel", ratio: '1286 / 1385' },
          { src: '/work/bsh-abuja-silent-party.jpg', alt: "Flyer for the Abuja Silent Party, B's Hive Hotels with Silent Party 9ja: silver DJ headphones over layered triangles in pink and blue", ratio: '1296 / 1462' },
          { src: '/work/bsh-lounge-karaoke.jpg', alt: "B's Hive Lounge karaoke nights flyer on a blue striped ground with an orange panel and a microphone", ratio: '1220 / 1577' },
          { src: '/work/bsh-womens-day.jpg', alt: "International Women's Day post for B's Hive in blue and red, with three women embracing", ratio: '1296 / 1305' },
          { src: '/work/bsh-fathers-day.jpg', alt: "Father's Day post for B's Hive: a continuous blue line drawing of a father with a child on his shoulders", ratio: '1320 / 1305' },
          { src: '/work/bsh-playroom-karaoke.jpg', alt: "Karaoke Night flyer for Playroom at B's Hive Hotel: silver lettering on a purple city-night ground with a black disc and dice", ratio: '1320 / 1630' },
          { src: '/work/bsh-epl-weekend.jpg', alt: "B's Hive flyer, Watch the EPL live in HD every weekend: seven footballers on a blue sunburst ground with bold white and yellow lettering", ratio: '1320 / 922' },
        ] },
        { kind: 'pair', ratio: '4 / 5', shots: [
          { src: '/work/bshive-letterhead.jpg', alt: "The B's Hive letterhead with logo, watermark and address footer", ratio: '210 / 297', fit: 'contain' },
          { src: '/work/bshive-board.jpg', alt: "Mock-up of the B's Hive letterhead on a stone desk beside a room key and a pen", ratio: '4 / 5' },
        ] },
        { kind: 'band', text: 'Letterhead, notebooks, jotters, pens, mugs and flasks.' },
      ],
    },
    cover: { src: '/work/bshive-merch.jpg', alt: "The B's Hive logo on a notebook, a mug, a flask and a jotter", ratio: '3 / 2' },
    shots: [
      { src: '/work/bshive-board.jpg', alt: "The B's Hive letterhead on a stone desk beside a room key and a pen", ratio: '16 / 10', span: 2 },
      { src: '/work/bshive-letterhead.jpg', alt: "The B's Hive letterhead with logo, watermark and address footer", ratio: '210 / 297', fit: 'contain', span: 2 },
    ],
  },
  {
    slug: 'posters',
    home: true,
    title: 'Posters and social graphics',
    discipline: 'Event posters, social graphics, print',
    role: 'Designer',
    summary: "Event posters for Silent Party 9ja, social graphics and a printed carrier bag for B's Hive Hotels & Suites, and a flyer for a weekly games night.",
    brief: 'Event posters, social graphics and print for a party brand, a hotel and a games night.',
    // The site's own black and snow white, from tokens.ts. Ink on snow is 17.7.
    world: {
      theme: { ground: SNOW.hex, ink: INK.hex, accent: INK.hex, onAccent: SNOW.hex },
      hero: 'plain',
      boards: [
        { kind: 'set', title: 'Silent Party 9ja',
          text: "Posters for silent parties in Ilorin, Osogbo and Abuja, 2019 to 2020. I was the brand's part-time design lead from 2018 to February 2023.",
          link: { to: '/work/silent-party-9ja', label: 'View the Silent Party 9ja project' },
          pieces: [
            { src: '/work/sp-ilorin-jan-2020.jpg', webp: '/work/sp-ilorin-jan-2020.webp', w: 1051, h: 1051, alt: 'Ilorin Silent Party poster, January 2020, Lights by Pheyt presents: white block lettering inside a rainbow hand-drawn headphone arch topped with a city skyline, on dark navy' },
            { src: '/work/sp-osun-oct-24.jpg', webp: '/work/sp-osun-oct-24.webp', w: 1040, h: 1040, alt: 'Osun Silent Party poster, 24 October, 9pm, Osogbo: white lettering between yellow headphones under a yellow city skyline, on purple waves' },
            { src: '/work/sp-ilorin-nov-7.jpg', webp: '/work/sp-ilorin-nov-7.webp', w: 800, h: 800, alt: 'Ilorin Silent Party poster, Saturday 7 November, Venus Lounge: brushed white lettering and a hand-drawn pink and blue headphone on a pink to yellow ground' },
            { src: '/work/sp-abuja-nov-2020.jpg', webp: '/work/sp-abuja-nov-2020.webp', w: 1000, h: 1000, alt: "Abuja Silent Party poster, 13 November 2020, 8pm, B's Hive with Lights by Pheyt: white lettering inside orange glitter headphones over a crowd in silhouette" },
            { src: '/work/sp-abuja-dec-18.jpg', webp: '/work/sp-abuja-dec-18.webp', w: 761, h: 1080, alt: "Abuja Silent Party poster, Friday 18 December, 7pm, B's Hive with Lights by Pheyt: dark 3D lettering lit in neon green under a red and yellow neon headphone, above a city skyline" },
            { src: '/work/sp-ilorin-instagram.jpg', webp: '/work/sp-ilorin-instagram.webp', w: 1186, h: 1324, alt: 'The January 2020 Ilorin Silent Party poster in a post by the verified Instagram account silentparty9ja' },
          ] },
        { kind: 'set', title: "B's Hive Hotels & Suites",
          text: 'Social graphics for the hotel in Abuja, and the logo I designed for it, printed on a carrier bag.',
          link: { to: '/work/bs-hive', label: "View the B's Hive Hotels & Suites project" },
          pieces: [
            { src: '/work/bsh-carrier-bag.jpg', webp: '/work/bsh-carrier-bag.webp', w: 600, h: 450, alt: "Photograph of a white carrier bag printed with the B's Hive Hotels & Suites logo, the line a taste of good living, and the hotel's address" },
            { src: '/work/bsh-eid-el-maulud.jpg', webp: '/work/bsh-eid-el-maulud.webp', w: 1000, h: 1000, alt: "Eid El-Maulud greeting from B's Hive Hotel & Suites: navy script lettering on light grey, with teal and orange lattice shapes and a lantern" },
            { src: '/work/bsh-friday-special.jpg', webp: '/work/bsh-friday-special.webp', w: 1000, h: 1000, alt: "B's Hive Friday Special Day offer, 10% off all drinks from 7pm to 9pm every Friday night: gold line lettering over purple smoke on navy, with a mug of beer" },
            { src: '/work/bsh-karaoke-wednesday.jpg', webp: '/work/bsh-karaoke-wednesday.webp', w: 1000, h: 1000, alt: "B's Hive karaoke flyer, every Wednesday from 6pm to 9pm: silver lettering under two chrome microphones on a purple ground" },
          ] },
        { kind: 'set', title: 'Game Night',
          text: "A flyer for The Weekend Shutdown's weekly games night at The Hangover.",
          pieces: [
            { src: '/work/game-night.jpg', webp: '/work/game-night.webp', w: 720, h: 726, alt: 'Game Night flyer, The Weekend Shutdown at The Hangover, 6pm every Saturday: red and black graffiti lettering on white, above a stack of red cups and a ping-pong ball' },
          ] },
      ],
    },
    cover: { src: '/work/posters-cover.jpg', alt: 'Eight posters and social graphics in two rows: silent parties in Abuja, Ilorin and Osun, an Eid greeting, a game night and a karaoke night', ratio: '16 / 10' },
    shots: [],
  },
]

export const bySlug = (slug?: string) => PROJECTS.find(p => p.slug === slug)
