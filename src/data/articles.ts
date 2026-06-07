export interface Article { slug: string; title: string; summary: string; points: string[]; }
export const articles: Article[] = [
  {
    "slug": "what-is-a-forward-deployed-engineer",
    "title": "What is a forward deployed engineer?",
    "summary": "A forward deployed engineer is a senior technical operator embedded close to the customer, frontline team, or operational environment. They discover, design, build, integrate, and harden software while sitting near the messy reality it must serve.",
    "points": [
      "Embedded with users, not hidden behind a ticket queue.",
      "Builds prototypes and production systems, not just slide decks.",
      "Turns bespoke pain into reusable product, platform, or process improvements."
    ]
  },
  {
    "slug": "fde-vs-solutions-engineer",
    "title": "Forward deployed engineer vs solutions engineer",
    "summary": "The roles overlap, but the centre of gravity differs. A solutions engineer proves fit and helps win or implement; an FDE owns ambiguous operational outcomes and is expected to ship software when the answer does not already exist.",
    "points": [
      "SE: demonstrate, configure, integrate.",
      "FDE: discover, build, deploy, learn, generalise.",
      "The best teams pair both rather than pretending one replaces the other."
    ]
  },
  {
    "slug": "when-to-hire-an-fde",
    "title": "When should a company hire a forward deployed engineer?",
    "summary": "Hire an FDE when customer value is blocked by complex workflows, integrations, data quality, implementation drag, or a gap between what product thinks and what users actually do.",
    "points": [
      "Enterprise customers keep asking for “custom” work.",
      "Implementation takes too long and teaches nothing back to product.",
      "Your product team is guessing from dashboards instead of watching operations."
    ]
  },
  {
    "slug": "how-fdes-work-with-product",
    "title": "How FDEs work with product teams",
    "summary": "A good FDE does not become a rogue custom-build factory. They identify patterns, ship narrow solutions, document what repeats, and help product decide what belongs in the core platform.",
    "points": [
      "Instrument the field work.",
      "Separate one-off constraints from repeatable demand.",
      "Return with evidence, not vibes."
    ]
  },
  {
    "slug": "fde-playbook-first-30-days",
    "title": "The first 30 days of a forward deployed engineering engagement",
    "summary": "The first month is about orientation, trust, and one sharp operational win. The FDE maps the workflow, interviews users, traces systems, picks a painful bottleneck, and ships a working improvement fast.",
    "points": [
      "Week 1: map users, systems, data, constraints.",
      "Week 2: shadow operations and pick a narrow wedge.",
      "Weeks 3–4: ship, measure, and decide whether to generalise."
    ]
  },
  {
    "slug": "new-zealand-fde-opportunity",
    "title": "Why New Zealand companies need forward deployed engineers",
    "summary": "New Zealand businesses often run lean teams across real-world operations: logistics, trades, agritech, health, government, manufacturing, tourism, and services. That is perfect FDE territory.",
    "points": [
      "Small teams cannot afford months of consultancy drift.",
      "Regional operations need context-aware software.",
      "AI makes embedded technical leverage cheaper and faster than before."
    ]
  }
];
