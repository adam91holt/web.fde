export interface AlphaReport {
  slug: string;
  title: string;
  sector: string;
  thesis: string;
  summary: string;
  signals: string[];
  moves: string[];
  risks: string[];
}

export const alphaReports: AlphaReport[] = [
  {
    slug: 'nz-midmarket-ai-ops',
    title: 'NZ mid-market AI operations: the wedge is not chat, it is exception handling',
    sector: 'AI operations',
    thesis: 'The highest-value near-term AI work in New Zealand mid-market companies is buried in exception queues: documents that do not match, orders that need judgement, jobs stuck between systems, and approvals waiting for context.',
    summary: 'A practical alpha memo for founders and operators looking for AI opportunities that can ship before a grand platform rewrite.',
    signals: ['Manual triage queues with high variance', 'Shared inboxes acting as workflow engines', 'ERP/CRM fields corrected after the fact', 'Managers approving work based on context scattered across emails and PDFs'],
    moves: ['Build audit-first extraction and recommendation tools', 'Keep humans in the loop at the decision boundary', 'Measure time-to-resolution, rework, and exception ageing', 'Productise repeated exception patterns into workflow primitives'],
    risks: ['Over-automating high-liability decisions', 'Ignoring data ownership across customer systems', 'Treating LLM accuracy as the only metric']
  },
  {
    slug: 'agritech-field-software',
    title: 'Agritech field software: paddock reality beats dashboard theatre',
    sector: 'Agritech',
    thesis: 'The winning agritech products will be built around seasonal urgency, rural connectivity, compliance load, and the operator’s actual day — not boardroom dashboards alone.',
    summary: 'Where forward deployed engineers can unlock compounding product advantage in farms, growers, processors, and rural service networks.',
    signals: ['Offline or low-connectivity field capture', 'Compliance work duplicated into spreadsheets', 'Seasonal peaks that break normal support models', 'Advisers and contractors bridging multiple systems manually'],
    moves: ['Design offline-first workflows for the field edge', 'Automate compliance evidence packs', 'Embed engineers during seasonal peaks', 'Turn adviser workflows into platform primitives'],
    risks: ['Assuming urban SaaS onboarding works rurally', 'Missing trust dynamics around farm data', 'Building around average seasons instead of extremes']
  },
  {
    slug: 'logistics-control-towers',
    title: 'Logistics control towers: visibility is cheap, intervention is the moat',
    sector: 'Logistics',
    thesis: 'Dashboards are no longer scarce. The advantage is software that recommends and executes the next best intervention when freight, labour, weather, customs, or customer promises drift.',
    summary: 'An alpha view on where FDE teams should look inside ports, carriers, warehouses, and last-mile operations.',
    signals: ['Dispatchers juggling phones, spreadsheets, and portals', 'ETA data visible but not actionable', 'Manual escalation rules held by experienced staff', 'Customer updates written after the operational decision'],
    moves: ['Map intervention points, not just milestones', 'Prototype dispatcher copilots with override logging', 'Connect exception detection to customer comms', 'Instrument dwell, rework, missed windows, and avoided escalations'],
    risks: ['Optimising one party while shifting cost downstream', 'Overlooking union/labour constraints', 'Treating real-time data feeds as inherently reliable']
  },
  {
    slug: 'health-admin-backlogs',
    title: 'Health admin backlogs: the near-term prize is safer throughput',
    sector: 'Health operations',
    thesis: 'Healthcare software alpha sits in administrative drag: referrals, eligibility, coding, recalls, scheduling, and documentation gaps that slow care without looking like clinical innovation.',
    summary: 'Where embedded technical teams can improve throughput while respecting safety, privacy, and professional judgement.',
    signals: ['Referral queues manually reprioritised', 'Staff copying data between clinical and admin systems', 'Patients waiting because context is missing', 'Policy rules interpreted from PDFs and local memory'],
    moves: ['Build decision-support queues with visible provenance', 'Automate completeness checks before handoff', 'Prioritise staff review UX over flashy autonomy', 'Measure avoided rework and days removed from wait states'],
    risks: ['Unsafe clinical inference', 'Weak consent and access controls', 'Creating another queue instead of reducing one']
  },
  {
    slug: 'trades-and-field-service',
    title: 'Trades and field service: the job packet is the product surface',
    sector: 'Field service',
    thesis: 'For trades, utilities, installers, and maintenance teams, the software battle is won or lost in the job packet: instructions, parts, photos, approvals, quotes, compliance, and customer communication.',
    summary: 'An FDE lens on the overlooked workflow layer between office planning and field execution.',
    signals: ['Technicians calling the office for missing context', 'Photos and notes trapped in messaging apps', 'Quote variations discovered after leaving site', 'Compliance evidence assembled days later'],
    moves: ['Prototype mobile-first job packets', 'Use AI to summarise site history and missing evidence', 'Close the loop from field notes to invoicing and parts planning', 'Make exception capture effortless'],
    risks: ['Adding admin burden to technicians', 'Ignoring device and connectivity constraints', 'Building for managers instead of crews']
  },
  {
    slug: 'tourism-experience-ops',
    title: 'Tourism experience ops: personalisation only matters after reliability',
    sector: 'Tourism',
    thesis: 'The strongest AI opportunities in tourism start with operational reliability — availability, staffing, weather, refunds, supplier coordination, and guest communication — before glossy personalisation.',
    summary: 'A pragmatic view for tourism operators, marketplaces, and regional experience businesses.',
    signals: ['Weather-driven rescheduling handled manually', 'Supplier availability checked outside the booking system', 'Guest updates written one by one', 'Refund and exception policies interpreted under time pressure'],
    moves: ['Automate operational briefings and exception comms', 'Connect booking data with supplier and weather realities', 'Create reviewable AI responses for common disruption scenarios', 'Measure saved admin time and guest response speed'],
    risks: ['Brand damage from careless automation', 'Seasonal data sparsity', 'Supplier systems that are not API-ready']
  }
];
