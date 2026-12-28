import type { ProjectListing } from '../types/atlas';

/**
 * Starter listings for the Teams & Projects directory.
 * Every sample entry is explicitly labeled `isIllustrative: true` — zero fake real-world claims.
 */
export const STARTER_PROJECT_LISTINGS: ProjectListing[] = [
  {
    id: 'demo-beauty-d2c',
    title: 'Humid-Weather Clean Skincare Line (D2C)',
    businessType: 'Beauty / Consumer Brand',
    stage: 'Validated',
    budgetLabel: '₹0 Cash · Co-founder Equity / Rev Share',
    compModel: 'Zero Budget / Equity',
    rolesNeeded: ['Tech Team / Store Builder', 'Performance Marketing Partner'],
    summary:
      'Small-batch formulations tested with 30 local customers. Have manufacturer samples and repeat interest — looking for a technical/store partner and growth lead to launch online.',
    phase1Qual: 'Complete Basic Tech & AI or Marketing pillar (or share 1 live store/campaign link).',
    phase2Test: 'Share a 1-page plan for our first product page + how you would track first 50 orders.',
    phase3Fit: '10 hrs/week commitment, honest expectations on equity vesting & zero upfront cash.',
    ownerLabel: 'Sample Listing (Illustrative)',
    isIllustrative: true,
    createdAt: '2026-12-01',
  },
  {
    id: 'demo-food-tiffin',
    title: 'Office Park Home-Style Lunch Boxes',
    businessType: 'Food / Beverage Brand',
    stage: 'First Customers',
    budgetLabel: 'Partner Revenue Share (15–20% net)',
    compModel: 'Partner / Rev Share',
    rolesNeeded: ['Sales & Corporate Outreach Partner', 'Operations Lead'],
    summary:
      'Delivering 35 lunch boxes/day via WhatsApp. Kitchen and repeat taste are working; need a partner to close 5 office teams and streamline delivery routes.',
    phase1Qual: 'Complete Sales & Pitching basics (or show 1 real outreach win).',
    phase2Test: 'Write a 4-line message to an office admin asking to pilot 10 sample boxes next Tuesday.',
    phase3Fit: 'Comfortable visiting nearby offices in person and tracking daily order margins.',
    ownerLabel: 'Sample Listing (Illustrative)',
    isIllustrative: true,
    createdAt: '2026-12-04',
  },
  {
    id: 'demo-saas-tutor',
    title: 'Neighborhood Coaching Attendance & Fee Tracker',
    businessType: 'Software / SaaS',
    stage: 'Pilot / MVP',
    budgetLabel: '₹15,000 Milestone Payout + Small Equity',
    compModel: 'Equity + Payout',
    rolesNeeded: ['Tech Team / Full-Stack Developer'],
    summary:
      'Two coaching centers agreed to pilot a clean WhatsApp-linked fee reminder tool. Spec and wireframes are ready; looking for a builder to ship v1 in 3 weeks.',
    phase1Qual: 'Show 1 live deployed web app and comfort with databases + payments.',
    phase2Test: 'Reply with a short milestone breakdown (auth, student list, fee status, reminders).',
    phase3Fit: 'Agreement on code ownership, fixed milestone payment, and weekly check-ins.',
    ownerLabel: 'Sample Listing (Illustrative)',
    isIllustrative: true,
    createdAt: '2026-12-07',
  },
  {
    id: 'demo-ecomm-craft',
    title: 'Regional Handloom Home Decor Marketplace',
    businessType: 'E-commerce / D2C',
    stage: 'Idea',
    budgetLabel: 'Paid Contract (Per Deliverable)',
    compModel: 'Paid Payout',
    rolesNeeded: ['Product / Brand Designer', 'Tech Team / Developer'],
    summary:
      'Working with 8 artisan families to sell directly online without middlemen. Looking for a designer or freelancer to set up a fast mobile catalog and order flow.',
    phase1Qual: 'Portfolio of 2 clean mobile commerce or catalog projects.',
    phase2Test: 'Suggest 1 simple checkout flow minimizing drop-offs for first-time buyers.',
    phase3Fit: 'Clear milestone quote, delivery date, and ownership under founder’s domain.',
    ownerLabel: 'Sample Listing (Illustrative)',
    isIllustrative: true,
    createdAt: '2026-12-10',
  },
];
