import diagram  from "../client/bus/CUBUS and COM V3.0 Block Diagram.pdf";


// ─── TYPES (common type of bus system and mission) ────────────────────────────────────────────────────────────────────
import type { OpenSourceItem, } from "./MissionDetails";

// ─── DATA ─────────────────────────────────────────────────────────────────────

export const busSystemITEMS: OpenSourceItem[] = [
 
  {
    id: "1",
    title: "CUBUS and COM - Block Diagram",
    description:
      "Block Diagram of CUBUS and COM subsystem showcasing the core components and their interactions within the satellite bus architecture.",
    imageSrc: "https://s2s.antarikchya.org.np/admin/upload/mission/img/1765266343_adcswebp.webp",
    imageAlt: "transmission plan",
    resources: [
      { label: "Introduction PDF", icon: "pdf", href: diagram},
      // { label: "Hardware Schematics",     icon: "hardware"},
      // { label: "Files ZIP",        icon: "zip", link: "" },
      // { label: "GitHub Repo",      icon: "github", link: "" },
    ],
  },


];