import type { Org } from "../../data/portfolio-data";

export type ModelKind =
  | "shop"
  | "board"
  | "robot"
  | "printer"
  | "server"
  | "pipeline"
  | "chart"
  | "books"
  | "exam"
  | "building"
  | "tree"
  | "cat";

export type Station = {
  id: string;
  zone: Org;
  model: ModelKind;
  label: string;
  /** Offset from the centre of its island. */
  offset: [number, number];
  projects: string[];
};

export type Zone = {
  id: Org;
  label: string;
  caption: string;
  position: [number, number];
  radius: number;
  color: string;
};

export const zones: Zone[] = [
  { id: "hissa", label: "HISSA", caption: "Internship, 2026", position: [-8.6, 2.4], radius: 3.6, color: "#A4B6C6" },
  { id: "wahaha", label: "WaHaHa Group", caption: "Current role", position: [0, -1.6], radius: 4.8, color: "#A9BAA2" },
  { id: "campus", label: "Campus", caption: "ITERA years", position: [9.4, 2.4], radius: 4.2, color: "#DBC48D" },
];

export const stations: Station[] = [
  {
    id: "operations",
    zone: "wahaha",
    model: "shop",
    label: "Restaurant operations",
    offset: [0, -2.4],
    projects: ["whops-operations-platform", "sales-quotation-cost-estimation", "menu-engineering-analytics"],
  },
  {
    id: "dashboards",
    zone: "wahaha",
    model: "board",
    label: "Dashboards & KPI",
    offset: [-2.8, -0.5],
    projects: ["weekly-meeting-dashboard", "employee-kpi-performance"],
  },
  {
    id: "assistant",
    zone: "wahaha",
    model: "robot",
    label: "AI assistant",
    offset: [2.8, -0.5],
    projects: ["chatkora-ai-assistant"],
  },
  {
    id: "kitchen",
    zone: "wahaha",
    model: "printer",
    label: "Kitchen & attendance",
    offset: [-1.6, 2.3],
    projects: ["thermal-label-printing", "location-based-break-attendance"],
  },
  {
    id: "infrastructure",
    zone: "wahaha",
    model: "server",
    label: "Infrastructure",
    offset: [1.7, 2.2],
    projects: ["infrastructure-secrets-management", "application-monitoring", "image-storage-migration"],
  },
  {
    id: "data-engine",
    zone: "hissa",
    model: "pipeline",
    label: "Financial Data Engine",
    offset: [0, -1.6],
    projects: ["hissa-financial-data-engine"],
  },
  {
    id: "stocks",
    zone: "hissa",
    model: "chart",
    label: "Stock dashboard",
    offset: [-1.7, 1.3],
    projects: ["hissa-stock-analysis-dashboard"],
  },
  {
    id: "academy",
    zone: "hissa",
    model: "books",
    label: "HISSA Academy",
    offset: [1.7, 1.3],
    projects: ["hissa-academy-learning-platform"],
  },
  {
    id: "exam",
    zone: "campus",
    model: "exam",
    label: "Exam system",
    offset: [-1.7, 1.5],
    projects: ["web-based-examination-system"],
  },
  {
    id: "ppid",
    zone: "campus",
    model: "building",
    label: "ITERA PPID",
    offset: [-1.5, -1.6],
    projects: ["itera-ppid-system"],
  },
  {
    id: "green",
    zone: "campus",
    model: "tree",
    label: "Environmental education",
    offset: [1.7, -1.4],
    projects: ["green-education-information-system"],
  },
  {
    id: "coursework",
    zone: "campus",
    model: "cat",
    label: "Course projects",
    offset: [1.6, 1.7],
    projects: ["tokoijo-ecommerce", "adventure-of-gozy-cat"],
  },
];

export const getStationPosition = (station: Station): [number, number] => {
  const zone = zones.find((item) => item.id === station.zone)!;
  return [zone.position[0] + station.offset[0], zone.position[1] + station.offset[1]];
};
