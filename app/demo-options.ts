export const demoAudiences = [
  "Old leads I already have",
  "New prospects",
  "Both",
] as const;

export const enterpriseVolumes = [
  "2,501–5,000",
  "5,001–10,000",
  "More than 10,000",
  "Not sure yet",
] as const;

export const demoVolumes = [
  "Up to 300 (100 old leads)",
  "301–2,500",
  ...enterpriseVolumes,
] as const;

/** Call times offered in the Book a call popup, all Eastern Time. */
export const callTimes = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
] as const;

/** How many days ahead someone can pick. */
export const callWindowDays = 45;
