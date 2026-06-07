export interface Playbook {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  outcome: string;
  phases: string[];
  artefacts: string[];
}

export const playbooks: Playbook[] = [
  {
    slug: 'first-site-visit',
    title: 'The first site visit playbook',
    audience: 'Founders, heads of product, implementation leads',
    outcome: 'Leave the building with a mapped workflow, named bottlenecks, and one buildable wedge.',
    summary: 'A practical agenda for the first day an engineer spends inside a customer operation, warehouse, clinic, field team, branch, or back office.',
    phases: [
      'Start with the money/workflow trail: what event creates value, what blocks it, and who touches it?',
      'Shadow the real operators without interrupting them. Capture exceptions, re-keying, queue waits, and local language.',
      'Draw the system map in front of the team so they can correct it while the context is fresh.',
      'Pick one wedge that can be shipped in days, measured in the workflow, and either killed or generalised.'
    ],
    artefacts: ['workflow map', 'exception log', 'systems inventory', 'first-wedge decision memo']
  },
  {
    slug: 'ai-workflow-discovery',
    title: 'AI workflow discovery for real operations',
    audience: 'AI product teams and operational businesses',
    outcome: 'Find AI use cases that survive contact with messy documents, approvals, handoffs, and edge cases.',
    summary: 'A field-first way to discover where agents, extraction, search, copilots, and automation should actually live.',
    phases: [
      'Inventory decisions, not tasks. AI helps most where judgement, documents, and latency collide.',
      'Sample ugly inputs: scans, emails, call notes, spreadsheets, policy text, and partial records.',
      'Rank opportunities by feedback speed, error cost, data access, and human-in-the-loop clarity.',
      'Prototype with audit trails from day one so trust can compound instead of becoming a late compliance panic.'
    ],
    artefacts: ['decision inventory', 'data-readiness scorecard', 'risk register', 'human-review workflow']
  },
  {
    slug: 'implementation-rescue',
    title: 'Implementation rescue playbook',
    audience: 'Teams with stalled enterprise rollouts',
    outcome: 'Turn a drifting implementation into a measurable operational recovery plan.',
    summary: 'Use when customers are stuck in onboarding, integrations keep slipping, or everyone is politely pretending the rollout is fine.',
    phases: [
      'Separate contractual scope from the live workflow the customer actually needs to run.',
      'Find the blocking path: identity, data quality, integration, training, authority, reporting, or change management.',
      'Ship one visible unblocker before reopening the entire programme plan.',
      'Create a product feedback lane so the same failure mode does not become your next customer’s problem.'
    ],
    artefacts: ['blocker tree', 'customer comms brief', 'integration trace', 'unblocker release note']
  },
  {
    slug: 'field-to-product-loop',
    title: 'Field-to-product feedback loop',
    audience: 'Product and engineering leaders',
    outcome: 'Convert bespoke customer work into reusable product decisions without becoming a custom dev shop.',
    summary: 'The operating model that keeps FDE work from disappearing into Slack threads and heroic one-offs.',
    phases: [
      'Tag every field request by pattern: local constraint, market segment, integration primitive, workflow primitive, or support debt.',
      'Require evidence: screenshots, timings, affected users, revenue risk, and repeatability across customers.',
      'Run a weekly field review with product, engineering, GTM, and support in the same room.',
      'Promote only the repeatable primitives; document why the rest stays local.'
    ],
    artefacts: ['field evidence packet', 'pattern backlog', 'promotion decision log', 'customer impact note']
  },
  {
    slug: 'board-level-fde-case',
    title: 'Board-level case for forward deployed engineering',
    audience: 'CEOs, boards, investors',
    outcome: 'Explain why embedded technical delivery is leverage, not services drag.',
    summary: 'A concise argument for funding FDE capacity when the company needs faster learning, stickier customers, and stronger product-market fit.',
    phases: [
      'Show the current tax: slow onboarding, churn risk, custom promises, and product guesses detached from operations.',
      'Frame FDE as learning infrastructure: each engagement should reduce future cost or increase platform capability.',
      'Define guardrails so services revenue does not quietly become the business model.',
      'Track board-level metrics: time-to-first-value, implementation margin, productised field fixes, expansion, and churn reduction.'
    ],
    artefacts: ['investment memo', 'guardrail charter', 'metrics dashboard', 'quarterly field-learning report']
  },
  {
    slug: 'public-sector-delivery',
    title: 'Public-sector embedded delivery playbook',
    audience: 'Government, councils, NGOs, regulated service teams',
    outcome: 'Deliver software improvements while respecting policy, auditability, equity, and frontline reality.',
    summary: 'How to bring FDE discipline into public services without bulldozing governance or pretending policy constraints are optional.',
    phases: [
      'Map policy intent, service promises, frontline constraints, and citizen impact separately.',
      'Make audit and accessibility non-negotiable product requirements, not late-stage paperwork.',
      'Pilot in a bounded service line where operational staff can shape the tool safely.',
      'Publish what was learned: what improved, what failed, and what should become shared capability.'
    ],
    artefacts: ['service blueprint', 'policy-to-system trace', 'accessibility checklist', 'pilot evaluation']
  }
];
