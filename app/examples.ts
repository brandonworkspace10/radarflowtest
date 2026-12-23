/** Sample campaigns. Written as illustrations, not real customers. */
export const examples = [
  {
    id: "pest-control",
    industry: "Pest control",
    company: "Restaurant with a recent pest citation",
    buyer: "Owner or general manager",
    reason:
      "Inspection results are public, and a cited kitchen needs help before the next visit.",
    subject: "Kitchen pest control, after hours",
    first:
      "Who handles pest control for your kitchen? We treat restaurants after closing and leave a written service report you can keep on file.",
    followUp:
      "Would it help to see the list of what we check in a restaurant kitchen?",
    question: "Can you come after we close?",
    answer:
      "Yes, we do most restaurant visits at night, so you don’t lose any service time.",
    decision: "Can you beat what we pay our current company?",
  },
  {
    id: "cleaning",
    industry: "Commercial cleaning",
    company: "Office property management firm",
    buyer: "Facilities manager",
    reason:
      "Every move-out leaves a space to turn around before the next lease.",
    subject: "After-hours office cleaning",
    first:
      "How do you handle cleaning between tenants? We clean offices after hours so your team can turn a space around for the next tenant.",
    followUp:
      "Would it help to see a checklist of what we cover before a new tenant moves in?",
    question: "Do you bring your own supplies?",
    answer:
      "Yes, our crew brings everything. If your building requires green products, we can use those too.",
    decision: "Could you cover all six of our buildings for one flat rate?",
  },
  {
    id: "it-services",
    industry: "IT services",
    company: "Multi-location law firm",
    buyer: "Director of operations",
    reason: "New hires at every office need a working laptop on day one.",
    subject: "IT support across your offices",
    first:
      "Who helps new hires get set up at each office? Our team handles laptop setup and account access for law firms with multiple locations.",
    followUp:
      "Would you like an example of how we prepare a new hire’s devices before their first day?",
    question: "Do you support Macs as well as PCs?",
    answer:
      "Yes, we set up and support both, including shared printers and phones at each office.",
    decision: "Can you match the terms in our current provider’s contract?",
  },
  {
    id: "staffing",
    industry: "Staffing",
    company: "Regional distribution center",
    buyer: "Warehouse operations manager",
    reason: "Busy weeks need more pickers and packers than the regular crew.",
    subject: "Extra coverage for peak shifts",
    first:
      "Do you bring in extra pickers and packers during busy weeks? We help distribution centers cover temporary shifts.",
    followUp:
      "If you’re planning for a peak period, would a sample staffing schedule be useful?",
    question: "How much notice do you need?",
    answer:
      "Two business days for most shifts. For weekends, we ask for the request by Wednesday.",
    decision: "Could you hold 20 people for us through the whole season?",
  },
  {
    id: "marketing-agencies",
    industry: "Marketing agencies",
    company: "B2B software company",
    buyer: "Head of marketing",
    reason: "Sales keeps asking for customer stories nobody has time to write.",
    subject: "Turning customer interviews into case studies",
    first:
      "Do you have customer stories waiting to be written? We interview software buyers and turn those conversations into case studies for sales teams.",
    followUp:
      "Can I send a sample interview outline so you can see what we’d ask your customers?",
    question: "Who runs the interviews?",
    answer:
      "One of our writers, on a 30-minute video call. You approve the questions first.",
    decision: "What discount would you give us if we booked ten?",
  },
  {
    id: "manufacturing",
    industry: "Manufacturing",
    company: "Industrial equipment distributor",
    buyer: "Purchasing manager",
    reason:
      "One late supplier can hold up every repair order that needs the part.",
    subject: "A second source for machined parts",
    first:
      "Are you reviewing suppliers for machined components? We manufacture small batches of replacement parts for equipment distributors.",
    followUp:
      "Would it be useful to compare our materials and tolerances with one of your current specs?",
    question: "What’s your minimum order?",
    answer:
      "25 pieces for most parts. Send a drawing and we’ll confirm it for yours.",
    decision: "Will you sign our supplier agreement as written?",
  },
] as const;
