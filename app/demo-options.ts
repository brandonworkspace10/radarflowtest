export const demoAudiences = [
  "New buyers",
  "Leads I already have",
  "Both new and existing leads",
] as const;

export const enterpriseVolumes = [
  "2,501–5,000",
  "5,001–10,000",
  "More than 10,000",
  "Not sure yet",
] as const;

export const demoVolumes = [
  "Up to 1,000",
  "1,001–2,500",
  ...enterpriseVolumes,
] as const;
