export const tracks = [
  { id: "hsc", label: "এইচএসসি", hint: "একাদশ ও দ্বাদশ" },
  { id: "ssc", label: "এসএসসি", hint: "নবম ও দশম" },
  { id: "bcs", label: "বিসিএস", hint: "প্রিলিমিনারি ও লিখিত" },
  { id: "medical", label: "মেডিকেল ভর্তি", hint: "ভর্তি পরীক্ষা" },
] as const;

export type Track = (typeof tracks)[number]["id"];

export function isTrack(value: string): value is Track {
  return tracks.some((track) => track.id === value);
}

export function trackLabel(value: string | null | undefined) {
  return tracks.find((track) => track.id === value)?.label ?? null;
}
