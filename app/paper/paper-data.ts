// Content that only the paper homepage needs. Projects, skills and contacts come
// from the shared room/xp data so every view stays in sync.

export const headlineStats = [
  { value: "85.37", unit: "%", label: "model accuracy, Jernih" },
  { value: "3,278", label: "water measurements trained on" },
  { value: "3.95", label: "GPA / 4.00" },
  // CONVERGENT AI paper left out until its registration is settled.
  { value: "1", label: "paper accepted, ICoDiT 2026" },
];

// Which part of each screenshot stays visible when the figure frame crops it.
// The screenshots are much wider than the frames, so a fixed "left top" cut off
// Jernih's headline and GlucoGuard's main form.
export const shotFocus: Record<string, string> = {
  jernih: "36% center",
  glucoguard: "right top",
  codejoin: "left top",
};

export type Role = {
  label: string;
  org: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM, inclusive
  note: string;
  lane: number;
  current?: boolean;
};

// Same roles as room-data experiences, with machine-readable dates for Figure 4.
export const roles: Role[] = [
  { label: "Freshmen Partner", org: "BINUS University", start: "2024-09", end: "2025-06", note: "Onboarded a cohort of 9 freshmen.", lane: 0 },
  { label: "New Mentor", org: "BINUS University (SASC)", start: "2024-09", end: "2025-01", note: "Guided 3 students through a hard semester.", lane: 1 },
  { label: "Senior Mentor", org: "BINUS University (SASC)", start: "2025-09", end: "2026-01", note: "Mentored 2 students on technical concepts.", lane: 1 },
  {
    label: "Frontend Developer Intern",
    org: "BCA",
    start: "2026-02",
    end: "2027-02",
    note: "Merchant management web app: forms, settings, OTP flows, UAT fixes.",
    lane: 2,
    current: true,
  },
];

export const TIMELINE_START = "2024-09";
export const TIMELINE_MONTHS = 30;

// Months between two YYYY-MM strings.
export function monthIndex(month: string, from = TIMELINE_START) {
  const [y, m] = month.split("-").map(Number);
  const [fy, fm] = from.split("-").map(Number);
  return (y - fy) * 12 + (m - fm);
}

export const citation = (email: string, url: string) => `@misc{wijaya2026,
  author = {Jeremy Wijaya},
  title  = {Full-Stack Developer and AI Enthusiast},
  year   = {2026},
  url    = {${url}},
  email  = {${email}}
}`;
