/** Sample campaigns, written as illustrations. None of these are real
    customers. Each industry has a new prospect and an old lead. */
export const examples = [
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
    oldLead: {
      company: "Accounting firm with two offices",
      buyer: "Office manager",
      reason: "She asked for an IT support quote in May and never wrote back.",
      subject: "Your IT support quote from May",
      first:
        "In May you asked us to quote IT support for your two offices, and we never heard what you decided. Is it still on your list, or did you go another way?",
      followUp:
        "If the timing was wrong, that’s fine. Is there a better month for us to pick this up?",
    },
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
    oldLead: {
      company: "B2B software company",
      buyer: "Head of marketing",
      reason: "He said six case studies cost more than he wanted to spend.",
      subject: "A smaller first step on case studies",
      first:
        "Earlier this year you said six case studies was more than you wanted to spend. We could write two first and leave the rest for later. Is that closer to what you had in mind?",
      followUp:
        "Would it help to read one finished case study before you decide?",
    },
  },
  {
    id: "recruiting-agencies",
    industry: "Recruiting agencies",
    company: "Software company with open sales roles",
    buyer: "VP of sales",
    reason:
      "Job posts are public, and every open sales seat is a territory nobody is working.",
    subject: "Your open account executive roles",
    first:
      "Are you still hiring account executives? We recruit salespeople for software companies and send a short list of candidates we’ve already interviewed.",
    followUp:
      "Would it help to see a sample candidate profile, with the notes we take in each interview?",
    question: "Do you only recruit for sales roles?",
    answer:
      "Sales is our focus. We also fill sales manager and customer success roles for the same teams.",
    decision: "Would you lower your fee if we gave you every open role?",
    oldLead: {
      company: "Software company that paused hiring",
      buyer: "VP of sales",
      reason: "Two sales roles were on hold in June until the new budget.",
      subject: "Are the two sales roles open again?",
      first:
        "In June you told us hiring was on hold until the new budget. Have the two account executive roles opened up again?",
      followUp: "If they’re still on hold, which month should we ask again?",
    },
  },
  {
    id: "commercial-insurance-brokers",
    industry: "Commercial insurance brokers",
    company: "Construction company that’s adding crews",
    buyer: "Chief financial officer",
    reason:
      "Business policies usually renew every year, and new crews and trucks change what needs to be covered.",
    subject: "Your next insurance renewal",
    first:
      "Has your insurance kept up with the crews and trucks you’ve added? We help construction companies compare coverage and quotes before their policies renew.",
    followUp:
      "Would a short checklist of what to review before your renewal be useful?",
    question: "Do you work with more than one insurance company?",
    answer:
      "Yes. We’re an independent broker, so we can bring you quotes from several insurers to compare.",
    decision: "Can you promise a lower premium than we pay now?",
    oldLead: {
      company: "Construction company",
      buyer: "Chief financial officer",
      reason:
        "She stayed with her current broker for the fleet policy last spring.",
      subject: "A second quote before your renewal",
      first:
        "Last spring you stayed with your current broker for the fleet policy. Your renewal is probably coming up, so would a second quote be useful to compare?",
      followUp:
        "If you’re happy where you are, just say so and we’ll close your file.",
    },
  },
] as const;
