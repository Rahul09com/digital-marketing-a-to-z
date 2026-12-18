// Story of the animation. Each chapter = one 3D scene + one caption.
export const INTRO = [
  { kind: 'intro', kicker: 'An animated 3D explainer', title: 'Digital Marketing from A to Z',
    body: 'What digital marketing is, what it is not, and the 26 ideas every marketer should know, one letter at a time.' },
  { kind: 'define', kicker: 'Chapter 1 · The definition', title: 'What is digital marketing?',
    body: 'Digital marketing is promoting a brand, product or service through online channels — search engines, social media, websites, email, video and messaging apps — to reach the right people at the right moment and turn them into customers.' },
  { kind: 'why', kicker: 'Chapter 2 · Why it matters', title: 'Why every business uses it',
    body: 'People now discover, compare and buy online. Digital marketing meets them there.',
    points: ['Targeted: reach people by interest, location and intent', 'Measurable: every click, lead and sale can be tracked', 'Flexible: start small, scale what works', 'Always on: your shop window never closes'] },
  { kind: 'is', kicker: 'Chapter 3 · What it is', title: 'What digital marketing IS',
    points: ['A system: attract → engage → convert → retain', 'Data-driven: decisions based on numbers, not guesses', 'Customer-first: solving real problems with useful content', 'A long game: trust and results compound over time', 'A mix of free (organic) and paid channels'] },
  { kind: 'not', kicker: 'Chapter 4 · What it is not', title: 'What digital marketing is NOT',
    points: ['Not just posting on Instagram', 'Not instant: SEO and brand-building take months', 'Not free: time, tools or ad money are always involved', 'Not buying fake followers or likes', 'Not spam: no unsolicited messages to random people', 'Not only for big brands: a local shop can win too'] },
  { kind: 'az', kicker: 'Chapter 5', title: 'The A to Z of digital marketing', body: '26 letters. 26 ideas. Let’s go.' },
];

export const AZ = [
  ['A', 'Analytics', 'Measuring what happens on your website, ads and social pages — visitors, clicks, sales — using tools like Google Analytics 4.', 'See which ad brought the most sales last week.', 'bars'],
  ['B', 'Branding', 'The name, logo, colours, voice and promise that make people recognise and trust you.', 'A consistent logo and tone on every post.', 'badge'],
  ['C', 'Content Marketing', 'Creating useful blogs, videos, guides and posts that attract and help your audience instead of just selling.', 'A “5 skincare mistakes” carousel.', 'cards'],
  ['D', 'Display Ads', 'Banner and image ads shown on websites and apps across the internet, great for awareness.', 'Your banner on a news website.', 'billboards'],
  ['E', 'Email Marketing', 'Sending newsletters, offers and automated messages to people who chose to hear from you.', 'A welcome email with a 10% code.', 'envelope'],
  ['F', 'Funnel', 'The journey from awareness to interest, consideration, purchase and loyalty, with fewer people at each step.', '10,000 see an ad → 300 visit → 9 buy.', 'funnel'],
  ['G', 'Google Ads', 'Paying to appear at the top of Google search, YouTube and partner sites when people look for what you sell.', 'Showing up for “best gym near me”.', 'search'],
  ['H', 'Hashtags', 'Tags like #DigitalMarketing that group posts by topic so more people can discover them.', 'Using 3–5 relevant hashtags per post.', 'hash'],
  ['I', 'Influencer Marketing', 'Partnering with creators whose audience trusts them to recommend your brand.', 'A fitness creator reviewing your shoes.', 'star'],
  ['J', 'Customer Journey', 'Every touchpoint a person has with you, from first seeing a Reel to buying and coming back.', 'Reel → Google search → website → WhatsApp → order.', 'path'],
  ['K', 'Keywords', 'The words people type into search engines. Choosing the right ones drives SEO and ads.', '“affordable wedding photographer Pune”.', 'words'],
  ['L', 'Landing Page', 'A focused web page built for one campaign with one clear action, such as buy, book or sign up.', 'A page only for your Diwali offer.', 'browser'],
  ['M', 'Mobile Marketing', 'Reaching people on their phones: mobile-friendly sites, app ads, SMS and push notifications.', 'Making checkout work in two taps.', 'phone'],
  ['N', 'Native Advertising', 'Paid content that looks and feels like the platform it appears on, such as sponsored articles or in-feed posts.', 'A “Sponsored” post in a news feed.', 'native'],
  ['O', 'Organic Reach', 'People who see your content without you paying for it, through followers, shares and search.', 'A Reel going viral without ads.', 'tree'],
  ['P', 'PPC (Pay-Per-Click)', 'An ad model where you pay only when someone clicks your ad.', 'Paying ₹12 each time someone clicks.', 'coins'],
  ['Q', 'Quality Score', 'Google’s 1–10 rating of how relevant your ad, keyword and landing page are. Higher scores mean cheaper clicks.', 'Better landing page → lower CPC.', 'meter'],
  ['R', 'Retargeting', 'Showing ads to people who already visited your website or engaged with you, to bring them back.', 'Seeing the shoes you viewed on Instagram.', 'target'],
  ['S', 'SEO', 'Search Engine Optimisation: improving your website so it ranks higher in free Google results.', 'Ranking #1 for “cake shop in Indore”.', 'magnifier'],
  ['T', 'Target Audience', 'The specific group of people most likely to buy from you, defined by age, location, interests and needs.', 'Working women 25–35 in metro cities.', 'bullseye'],
  ['U', 'UGC (User-Generated Content)', 'Photos, reviews and videos created by real customers about your brand: the most trusted kind of content.', 'Reposting a customer’s unboxing video.', 'bubbles'],
  ['V', 'Video Marketing', 'Using Reels, Shorts, YouTube and ads to explain, entertain and sell with video.', 'A 30-second product demo Reel.', 'play'],
  ['W', 'WhatsApp Marketing', 'Using WhatsApp Business for catalogues, broadcasts, order updates and one-to-one chat with customers.', 'Sending order updates and answering queries.', 'chat'],
  ['X', 'eXperience (CX/UX)', 'How easy and pleasant it feels to find, use and buy from you, on every screen and in every reply.', 'A fast site + quick replies = more sales.', 'smile'],
  ['Y', 'YouTube Marketing', 'Growing on the world’s biggest video platform with tutorials, reviews and ads. It is also a search engine.', 'A “how to use” video for your product.', 'youtube'],
  ['Z', 'ZMOT', 'Zero Moment of Truth: the moment someone researches you online (reviews, videos, comparisons) before deciding to buy.', 'Reading Google reviews before visiting a restaurant.', 'zmot'],
];

export const OUTRO = { kind: 'outro', kicker: 'Summary', title: 'Attract. Engage. Convert. Delight. Measure.',
  body: 'Digital marketing is a system: the right message, to the right people, on the right channel, measured and improved every week. Now you know it from A to Z.' };

export function buildChapters() {
  return [
    ...INTRO,
    ...AZ.map(([letter, term, body, example, prop], i) => ({ kind: 'letter', letter, term, kicker: `${letter} is for`, title: term, body, example, prop, hue: (i / 26) * 300 + 190 })),
    OUTRO,
  ];
}
