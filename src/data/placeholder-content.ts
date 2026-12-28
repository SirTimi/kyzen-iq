// PLACEHOLDER CONTENT. Every article below comes from the design mockups.
// None of it is published KyzenIQ work. Replace before launch: swap these
// entries for real pieces (or move to Astro content collections).
import infra from '../assets/images/card-infrastructure.jpg';
import cities from '../assets/images/card-cities.jpg';
import work from '../assets/images/card-work.jpg';
import feature from '../assets/images/feature-commodity.jpg';
import g1 from '../assets/images/grid-1.jpg';
import g2 from '../assets/images/grid-2.jpg';
import g3 from '../assets/images/grid-3.jpg';
import g4 from '../assets/images/grid-4.jpg';
import g5 from '../assets/images/grid-5.jpg';
import g6 from '../assets/images/grid-6.jpg';
import r1 from '../assets/images/related-1.jpg';
import r2 from '../assets/images/related-2.jpg';

export const SAMPLE_BRIEF_HREF = '/intelligence/what-happens-when-intelligence-becomes-a-commodity/';

export const homeLatest = [
  { category: 'Infrastructure', date: '10 Jan 2025', title: 'The next chapter for digital infrastructure in Africa', summary: 'What a more resilient, inclusive and locally relevant digital backbone could look like across the continent.', image: infra, href: '/intelligence/' },
  { category: 'Innovation', date: '08 Jan 2025', title: 'African cities are becoming innovation testbeds', summary: 'How everyday challenges in African cities are shaping practical, scalable solutions with global relevance.', image: cities, href: '/intelligence/' },
  { category: 'Work', date: '06 Jan 2025', title: 'The future of work is more intentional', summary: 'Tools, practices and mindsets for a more focused, human and sustainable way of working in the years ahead.', image: work, href: '/intelligence/' },
];

export const featured = {
  category: 'Kyzen Brief',
  title: 'What happens when intelligence becomes a commodity?',
  summary: 'As advanced AI capabilities become more accessible, we explore what commoditisation could mean for businesses, builders and economies across the world.',
  image: feature,
  href: SAMPLE_BRIEF_HREF,
};

export const intelligenceGrid = [
  { category: 'Perspectives', title: 'Africa’s next decade of technology opportunity', summary: 'A closer look at the structural shifts, talent momentum and market dynamics that could define Africa’s next chapter in tech.', image: g1 },
  { category: 'Protocols', title: 'A practical framework for responsible AI adoption', summary: 'Key principles and a straightforward approach for organisations that want to build and deploy AI with discipline and long-term value.', image: g2 },
  { category: 'Field Notes', title: 'How great teams are actually using AI', summary: 'Observations from real teams on the workflows, habits and small changes that are making a meaningful difference in day-to-day work.', image: g3 },
  { category: 'Briefs', title: 'The infrastructure question in an AI-driven world', summary: 'From compute to energy, we examine the foundational infrastructure choices that will shape how intelligence scales globally.', image: g4 },
  { category: 'Perspectives', title: 'Building for global impact from Africa', summary: 'Why more African founders and teams are designing for global markets from the ground up, and what it takes to compete and win.', image: g5 },
  { category: 'Field Notes', title: 'What we’re reading on technology and the future', summary: 'A curated selection of recent articles, reports and papers that offer useful thinking on where technology, business and society are heading.', image: g6 },
];

export const related = [
  { category: 'Kyzen Briefs', title: 'Beyond the model: building real value with AI', summary: 'Why the next chapter of AI is less about bigger models and more about practical use.', image: r1 },
  { category: 'Kyzen Briefs', title: 'Infrastructure, talent and the next wave of AI adoption', summary: 'Key building blocks for turning access into lasting impact, especially in emerging markets.', image: r2 },
];
