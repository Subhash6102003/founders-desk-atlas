export interface DispatchItem {
  id: string;
  issue: string;
  category: 'US & Europe' | 'SG · JP · KR' | 'Playbooks';
  regionTag: string;
  format: string;
  title: string;
  summary: string;
  image: string;
  publishWindow: string;
  keyTakeaways: string[];
  hashtags: string[];
}

export const DISPATCHES: DispatchItem[] = [
  {
    id: 'day-1', issue: 'Issue 01', category: 'US & Europe', regionTag: 'Global', format: '4:5 Portrait',
    title: 'Founder by Title. Entire Team by Reality.',
    summary: 'Every early company begins with one builder wearing five hats before replacing each role systematically.',
    image: '/media/day1_founder_reality.jpg', publishWindow: '9:00 AM ET · 2:00 PM London · 7:30 PM IST',
    keyTakeaways: ['Doing sales, product, copy, design, and support manually reveals what actually converts.', 'Document recurring workflows while doing them so delegation stays clean.'],
    hashtags: ['#FounderLife', '#SoloFounder', '#Foundersdesk'],
  },
  {
    id: 'day-2', issue: 'Issue 02', category: 'US & Europe', regionTag: 'USA · Data', format: '4:5 Data Card',
    title: '63% of New Stripe Atlas C-Corps Are Solo-Founded',
    summary: 'AI leverage compressed early team sizes. Distribution — not shipping speed — is the real bottleneck.',
    image: '/media/day2_solo_63_stat.jpg', publishWindow: '9:00 AM ET · 2:00 PM London · 7:30 PM IST',
    keyTakeaways: ['AI enables one person to ship what once took a small team.', 'Reallocate half your week from building features into real distribution loops.'],
    hashtags: ['#SoloFounder', '#AIStartups', '#Foundersdesk'],
  },
  {
    id: 'day-3', issue: 'Issue 03', category: 'Playbooks', regionTag: 'USA · YC', format: '4:5 Quote Card',
    title: 'Build Something 100 People Love',
    summary: 'Brian Chesky’s core Airbnb principle via Paul Graham: deep loyalty beats lukewarm reach in year one.',
    image: '/media/day3_chesky_quote.jpg', publishWindow: '9:00 AM ET · 2:00 PM London · 7:30 PM IST',
    keyTakeaways: ['Early Airbnb obsessed over a tiny group of hosts before scaling paid ads.', 'Talk to ten acute-pain buyers before chasing vanity impressions.'],
    hashtags: ['#ProductMarketFit', '#YCombinator', '#Foundersdesk'],
  },
  {
    id: 'day-4', issue: 'Issue 04', category: 'Playbooks', regionTag: 'Europe · Copy', format: '4:5 Comparison',
    title: 'Sell the Outcome, Not 40 Custom Widgets',
    summary: 'Clear positioning formula lifting homepage clarity: [Specific Result] in [Timeframe] without [Biggest Pain].',
    image: '/media/day4_europe_positioning.jpg', publishWindow: '9:00 AM ET · 3:00 PM Berlin · 7:30 PM IST',
    keyTakeaways: ['Feature-heavy headlines blur into every competitor.', 'If strangers cannot explain your pitch in 5 seconds, rewrite it.'],
    hashtags: ['#Copywriting', '#Positioning', '#Foundersdesk'],
  },
  {
    id: 'day-5', issue: 'Issue 05', category: 'SG · JP · KR', regionTag: 'Asia Tech', format: '4:5 Carousel',
    title: 'Why Singapore, Tokyo & Seoul Build Giants Differently',
    summary: 'Day-1 cross-border scale, obsessive product craft, and execution speed outside Silicon Valley.',
    image: '/media/day5_asia_tech.jpg', publishWindow: '9:00 AM ET · 10:00 PM SG · 7:30 PM IST',
    keyTakeaways: ['Singapore drives Day-1 regional scale.', 'Japan rewards durability and long-term trust.', 'South Korea pairs speed with design precision.'],
    hashtags: ['#GlobalStartups', '#AsiaTech', '#Foundersdesk'],
  },
  {
    id: 'day-6', issue: 'Issue 06', category: 'US & Europe', regionTag: 'USA · AI Infra', format: 'Brief + Visual',
    title: 'AI Agents Made Cost-Per-Token a Boardroom Metric',
    summary: 'Enterprise agent adoption pushes unit economics ahead of flashy demos.',
    image: '/media/post_01_bg_desk.jpg', publishWindow: '9:00 AM ET · 2:00 PM London · 7:30 PM IST',
    keyTakeaways: ['Track inference spend per completed customer job from Day 1.', 'Position AI around saved dollars or recovered hours.'],
    hashtags: ['#AIAgents', '#UnitEconomics', '#Foundersdesk'],
  },
  {
    id: 'day-7', issue: 'Issue 07', category: 'Playbooks', regionTag: 'Cohort 01', format: '9:16 + Feed',
    title: 'A Virtual Founder School Built on Execution, Not Grades',
    summary: 'Real distribution, customer interviews, and global Demo Day visibility instead of legacy debt.',
    image: '/media/reel_01_bg_tech.jpg', publishWindow: '1:00 PM ET · 6:00 PM London · 11:30 PM IST',
    keyTakeaways: ['Prove value in public before charging tuition.', 'Run a small paid workshop before scaling Cohort 01.'],
    hashtags: ['#FounderSchool', '#Startups', '#Foundersdesk'],
  },
];

export const LEGACY_RESOURCES = [
  { id: 'tpl-post', cat: 'Templates', badge: '4:5 · PNG', title: 'Editorial Image Post Brief', desc: '1080×1350 feed card creative prompt with clear hierarchy and dark fades.', body: `Create an Instagram post, 4:5 (1080×1350 px), for [topic].\nHeadline: "[bold opener + key words]"\nSubtext: "[one crisp line]"\nCTA: "[Save this / Follow @foundersdesk]"\nHigh contrast, generous margins, exact spelling required.` },
  { id: 'tpl-reel', cat: 'Templates', badge: '9:16 · 15s', title: '15-Second Reel / Short Brief', desc: 'Hook-first vertical video template with safe zones and audio loudness spec.', body: `0–3s: Scroll-stopping hook "[hook]" + subtle sub-hit.\n3–12s: Kinetic beats, J/L cuts, safe-zone captions (clear bottom 280px & right 120px).\n12–15s: Clean end card with CTA "[call to action]".\nAudio: Voice -6 to -12 dB, cleared music -24 to -30 dB, master -14 LUFS.` },
  { id: 'std-audio', cat: 'Standards', badge: 'Mix Spec', title: 'Short-Form Audio Loudness Sheet', desc: 'Standard mix levels so dialogue cuts cleanly on phone speakers with zero clipping.', body: `Voiceover: -6 dB to -12 dB\nSFX: -14 dB to -18 dB\nMusic bed (cleared only): -24 dB to -30 dB\nMaster: -14 LUFS · MP4 H.264 · 1080×1920 · 30 fps.` },
  { id: 'src-yc', cat: 'Research', badge: 'Primary Source', title: 'Y Combinator Startup Library', desc: 'Core essays and Requests for Startups directly from early-stage operators.', url: 'https://www.ycombinator.com/library' },
  { id: 'src-stripe', cat: 'Research', badge: 'Data', title: 'Stripe Atlas & Insights', desc: 'Primary formation data on solo founders and global commerce trends.', url: 'https://stripe.com/atlas' },
  { id: 'src-sec', cat: 'Research', badge: 'Filings', title: 'SEC.gov EDGAR Search', desc: 'Pull primary 10-K/10-Q numbers directly without rumor-mill distortion.', url: 'https://www.sec.gov/edgar/search/' },
  { id: 'src-pexels', cat: 'Audio & Video', badge: '9:16 Stock', title: 'Pexels Videos', desc: 'Free commercial-use vertical footage of modern workspaces and cities.', url: 'https://www.pexels.com/videos/' },
  { id: 'src-mixkit', cat: 'Audio & Video', badge: 'SFX', title: 'Mixkit Sound Effects', desc: 'Curated clean transitions and modern UI sound effects.', url: 'https://mixkit.co/free-sound-effects/' },
];

export const COMPLIANCE_CHECKS = [
  { id: 'ig-original', label: '100% original design or transformative commentary (passes originality rules).' },
  { id: 'ig-facts', label: 'All numbers, company moves, and quotes verified against primary sources.' },
  { id: 'ig-music', label: 'Audio pulled from cleared/royalty-free libraries or original voiceover.' },
  { id: 'ig-ai-label', label: 'AI disclosure label toggled ON when realistic AI portraits/video/voices appear.' },
  { id: 'ig-safe-zone', label: 'Headlines & captions clear bottom 280px & right 120px UI buttons.' },
  { id: 'ig-status', label: 'Account Status verified eligible for recommendations.' },
];

export const TIMEZONE_SLOTS = [
  { zone: 'New York (ET)', feed: '9:00 AM', xPost: '10:00 AM', reel: '1:00 PM' },
  { zone: 'London (GMT/BST)', feed: '2:00 PM', xPost: '3:00 PM', reel: '6:00 PM' },
  { zone: 'Berlin (CET)', feed: '3:00 PM', xPost: '4:00 PM', reel: '7:00 PM' },
  { zone: 'Singapore (SGT)', feed: '10:00 PM', xPost: '11:00 PM', reel: '2:00 AM (+1)' },
  { zone: 'Tokyo / Seoul (JST/KST)', feed: '11:00 PM', xPost: '12:00 AM (+1)', reel: '3:00 AM (+1)' },
  { zone: 'India (IST)', feed: '7:30 PM', xPost: '8:30 PM', reel: '11:30 PM' },
];
