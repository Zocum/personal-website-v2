/** "case" links to a page on this site (opens in the same tab); the others open in a new tab. */
export type LinkKind = "case" | "live" | "source" | "video" | "guide";

export interface ProjectLink {
  kind: LinkKind;
  label: string;
  url: string;
}

export interface Project {
  title: string;
  /** Short badge shown next to the title, e.g. "Proof of concept". */
  status?: string;
  description: string;
  image: string;
  /** describes the picture for screen readers */
  imageAlt: string;
  tags: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: "La Palma Energy",
    description:
      "A monitoring app for my family's off-grid solar home on La Palma: a Victron inverter, two solar chargers and a 19 kWh battery, with the grid only as a backup. One Expo codebase runs on the web, iOS and Android, with a Supabase backend, an ESP32 that streams one-second live values from the house, and Claude writing a daily briefing and answering questions about the data. Accessible by design: WCAG 2.2 AA in a light and a dark theme, reduced motion respected, English and German.",
    image: "/la-palma-energy/dashboard-dark.jpg",
    imageAlt: "The La Palma Energy dashboard in its dark theme: solar, grid, inverter, loads and battery with live power values, over a star map.",
    tags: ["React Native (Expo)", "TypeScript", "Supabase", "Claude API", "ESP32", "WCAG 2.2 AA"],
    links: [
      { kind: "case", label: "Case study", url: "/la-palma-energy/" },
      { kind: "live", label: "Live demo", url: "https://la-palma-energy--demo.expo.app" },
    ],
  },
  {
    title: "Induction Furnace",
    description:
      "A high-power induction furnace built from scratch and rebuilt twice on camera. It started as a 4 kW ESP32 prototype driving a full-bridge MOSFET inverter with a PID frequency lock that tracks the LC tank's resonance in real time, then grew into a 14 kW three-phase machine on IGBT modules running at nearly 600 VDC. Getting there meant hunting down shoot-through, transformer saturation, flux walking, Miller turn-on and EMI — the failures that stay harmless at low power and destroy switches at high power. It melts aluminum, brass, copper and stainless steel, and reaches past 2000 °C to make calcium carbide.",
    image: "/induction-furnace.png",
    imageAlt: "\"DIY metal melter\": the copper work coil and capacitor bank of the induction heater, and molten metal being poured from a crucible into a mold.",
    tags: ["Power electronics", "Embedded C/C++", "STM32", "PCB & magnetics"],
    links: [
      { kind: "video", label: "Part 1 — 4 kW build", url: "https://youtu.be/ZBoxISZrN2Y" },
      { kind: "video", label: "Part 2 — Rebuild", url: "https://youtu.be/mvL91OWx5RU" },
      { kind: "video", label: "Part 3 — 14 kW", url: "https://youtu.be/7b1zsku5o-A" },
      { kind: "guide", label: "Build guide", url: "https://www.instructables.com/DIY-4kW-Induction-Heater/" },
      { kind: "source", label: "Schematic & firmware", url: "https://github.com/Zocum/induction-heater" },
    ],
  },
];
