export interface CaseStudy { slug: string; title: string; location: string; summary: string; lesson: string; }
export const caseStudies: CaseStudy[] = [
  {
    "slug": "palantir-fde",
    "title": "Palantir: forward deployed engineering as product discovery at enterprise scale",
    "location": "United States / Global",
    "summary": "Palantir popularised the modern FDE model: engineers embedded with customers, building operational workflows beside users, and feeding product learnings back into reusable platforms.",
    "lesson": "The lesson: the FDE is not staff augmentation. They are the compression layer between ambiguous operations and repeatable software."
  },
  {
    "slug": "stripe-launch-engineering",
    "title": "Stripe: launch engineering for complex customer rollouts",
    "location": "Global fintech",
    "summary": "Stripe’s strongest customer work has often paired product engineering instincts with hands-on integration support for high-stakes launches.",
    "lesson": "The lesson: the best technical GTM teams turn bespoke integration pain into platform improvements."
  },
  {
    "slug": "tesla-manufacturing-software",
    "title": "Tesla: software engineers inside manufacturing reality",
    "location": "United States / Global manufacturing",
    "summary": "Tesla’s software advantage comes partly from engineers close to factory, supply-chain, vehicle, and service realities rather than detached from operations.",
    "lesson": "The lesson: operational proximity reveals constraints no ticket queue can describe."
  },
  {
    "slug": "shopify-merchant-ops",
    "title": "Shopify: merchant empathy turned into platform leverage",
    "location": "Canada / Global commerce",
    "summary": "Shopify’s platform grew by deeply understanding merchant operations, checkout edge cases, fulfilment pain, and small-business workflows.",
    "lesson": "The lesson: engineers who understand users’ money flows build better product primitives."
  },
  {
    "slug": "gov-uk-digital",
    "title": "GOV.UK: multidisciplinary teams embedded with public-service users",
    "location": "United Kingdom",
    "summary": "Government Digital Service showed that public-sector technology improves when product, design, policy, and engineering sit close to the service being delivered.",
    "lesson": "The lesson: embedded delivery reduces policy-to-software translation loss."
  },
  {
    "slug": "remote-health-africa",
    "title": "Remote health operations: field software under unreliable conditions",
    "location": "Africa / Global health",
    "summary": "Health NGOs and field teams repeatedly show the need for software designed around connectivity gaps, frontline data capture, and local workflows.",
    "lesson": "The lesson: if software cannot survive the field, it is not deployed — it is merely installed."
  },
  {
    "slug": "logistics-singapore",
    "title": "Singapore logistics: operational systems as national advantage",
    "location": "Singapore",
    "summary": "Port, supply-chain, customs, and mobility systems succeed when engineers understand operational throughput, bottlenecks, and exception handling.",
    "lesson": "The lesson: FDE thinking turns messy logistics into measurable flow."
  },
  {
    "slug": "agritech-new-zealand",
    "title": "New Zealand agritech: software that respects paddock reality",
    "location": "New Zealand",
    "summary": "NZ agritech teams win when engineers understand seasonal peaks, rural connectivity, compliance, and the lived workflow of growers and farmers.",
    "lesson": "The lesson: local context is not decoration; it is the product surface."
  }
];
