import { projectImages } from "./project-images";
import ppidImageOne from "../assets/images/project/ppid/ppid-1.png";
import ppidImageTwo from "../assets/images/project/ppid/ppid-2.png";

const imagesFor = (slug: string) =>
  (projectImages[slug] ?? []).map((image) => ({ ...image, alt: `${image.caption} screenshot` }));

export const personalInfo = {
  name: "Athaullah Mustafa Madjid",
  shortName: "Mustafa Madjid",
  role: "Junior Software Engineer",
  focus: ["Go", "TypeScript", "PostgreSQL", "LLM Integration"],
  currentCompany: "WaHaHa Group",
  location: "Lampung, Indonesia",
  email: "madjidmustafa@gmail.com",
  resumeUrl: "/athaullah_resume.pdf",
  githubUrl: "https://github.com/mustafamadjid",
  linkedinUrl:
    "https://www.linkedin.com/in/athaullah-mustafa-madjid-60a330245/",
  heroCopy:
    "I maintain and improve WHOPS, WaHaHa Group's platform for multi-outlet restaurant operations: KPI dashboards, automated purchasing and HR workflows, and language-model features for ingredient substitution and recipe costing.",
  about:
    "I am a junior software engineer at WaHaHa Group, where I maintain and improve WHOPS. I build KPI dashboards, automate purchasing and HR workflows, and integrate language models for ingredient substitution and recipe costing. I have also developed Laravel and PostgreSQL APIs for an online learning platform and built a school examination system with Go, React, and PostgreSQL.",
  principles:
    "I prefer clear separation of concerns, explicit API contracts, normalized data models, and engineering decisions that can be explained and tested.",
};

export const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Explore", href: "/#explore" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const highlights = [
  { value: "<100 ms", label: "WHOPS initial home page render, down from 3.89 s" },
  { value: "40+", label: "performance metrics across 7 divisions in one dashboard" },
  { value: "100 VUs", label: "exam platform load test with no failed requests" },
  { value: "60+", label: "students guided through PostgreSQL labs" },
];

export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend",
    items: ["Go", "PHP", "Laravel", "Python", "Node.js", "Express.js", "REST APIs", "OpenAPI", "LLM integration"],
  },
  {
    title: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue.js", "Apache ECharts"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "MySQL", "Redis", "SQL", "Relational data modeling"],
  },
  {
    title: "Testing",
    items: ["Playwright", "Pest", "Vitest", "k6", "Unit testing", "API testing", "Load testing"],
  },
  {
    title: "DevOps & Automation",
    items: ["Docker", "Linux", "Git", "Traefik", "Prometheus", "Grafana", "Infisical", "n8n", "Workflow automation"],
  },
];

export const training = [
  { name: "AWS re/Start Graduate", issuer: "Amazon Web Services", date: "December 2026" },
];

export type Experience = {
  position: string;
  organization: string;
  period: string;
  keyContributions: string[];
};

export const experiences: Experience[] = [
  {
    position: "Junior Fullstack Developer (Contract)",
    organization: "WaHaHa Group",
    period: "Nov 2026 – Present",
    keyContributions: [
      "Built a Next.js dashboard replacing separate Notion reports with 40+ weekly performance metrics across 7 divisions. Used PostgreSQL materialized views for historical queries and added branch-level marketing reporting.",
      "Created PostgreSQL views and WHOPS reports ranking dishes by quantity sold and cooking method. Redesigned budgeting screens for store managers and finance staff and updated the sales quotation interface.",
      "Corrected unit handling for goods receiving, added a metric for unconfirmed supplier orders, and enabled kitchen staff to print labels before production was complete.",
      "Built an n8n workflow for guest relations reply reporting and configured Grafana alerts to reach Slack through ChatKora. Added Traefik response-time monitoring.",
      "Updated mobile break attendance screens and added photo reports and an HR follow-up workflow for employees.",
    ],
  },
  {
    position: "Fullstack Engineer Intern",
    organization: "PT HISSA Syariah Saham Indonesia",
    period: "Jun 2026 – Sep 2026",
    keyContributions: [
      "Developed Laravel REST APIs and Vue.js interfaces for authentication, courses, quizzes, learning progress, and certificate verification.",
      "Built PostgreSQL-backed stock analytics endpoints for filtering, aggregation, ranking, and pagination of investor-flow data.",
      "Designed normalized PostgreSQL schemas for a three-tier application and documented REST contracts for frontend integration.",
    ],
  },
  {
    position: "Database Practicum Assistant",
    organization: "Institut Teknologi Sumatera",
    period: "Feb 2026 – Jun 2026",
    keyContributions: [
      "Guided 60+ students through eight hands-on PostgreSQL practicum sessions.",
      "Taught joins, constraints, normalization, and relational modeling through database exercises.",
      "Reviewed assignments and helped students diagnose SQL syntax, query logic, and schema design issues.",
    ],
  },
  {
    position: "Backend Developer Intern",
    organization: "Public Relations Office of ITERA",
    period: "Jun 2025 – Aug 2025",
    keyContributions: [
      "Developed Laravel backend modules for managing public information, institutional documents, and administrative content.",
      "Designed MySQL tables and backend workflows for content organization and data management.",
      "Consolidated fragmented publishing workflows into one administrator panel to simplify content maintenance.",
    ],
  },
];

export const otherRoles = [
  { position: "Lecturer Assistant, Selected Topics", organization: "Institut Teknologi Sumatera", period: "Sep 2025 – Nov 2025" },
  { position: "Education Mentor & PR Staff", organization: "HMIF Mengabdi", period: "Nov 2024" },
  { position: "Course Assistant, Intro to CS & Software", organization: "Institut Teknologi Sumatera", period: "Feb 2024 – May 2024" },
];

export type Org = "wahaha" | "hissa" | "campus";

export const orgLabels: Record<Org, string> = {
  wahaha: "WaHaHa Group",
  hissa: "HISSA",
  campus: "Campus",
};

export type Project = {
  slug: string;
  name: string;
  org: Org;
  period?: string;
  role: string;
  type: string;
  status?: string;
  problem?: string;
  description: string;
  result?: string;
  overview: string[];
  stack: string[];
  images: {
    src: string;
    alt: string;
    caption: string;
    fit?: "contain";
  }[];
  responsibilities: string[];
  features: string[];
  results: string[];
  featured?: boolean;
  featuredOrder?: number;
  decisions?: {
    decision: string;
    reason: string;
    tradeOff: string;
  }[];
  testing?: {
    scenario: string;
    environment: string;
    metrics: string[];
  };
  challenges?: {
    challenge: string;
    solution: string;
    lesson: string;
  }[];
  links?: {
    label: string;
    href: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "whops-operations-platform",
    name: "WHOPS - Enterprise Operations Management Platform",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Enterprise operations management",
    description: "An operations management platform connecting reservations, recipes, and procurement across restaurant outlets.",
    result: "Reduced initial home page rendering from 3.89 seconds to under 100 ms with React Suspense while data continued to load.",
    stack: ["Next.js","React","TypeScript"],
    images: imagesFor("whops-operations-platform"),
    overview: [],
    responsibilities: [
      "Maintained and improved the existing Next.js and TypeScript platform for multi-outlet restaurant operations, resolving workflow issues and extending operational features.",
      "Improved synchronization between reservations, recipes, and procurement and adapted operations screens for mobile users.",
    ],
    features: [
      "Reservation, recipe, and procurement data shared across outlet workflows.",
      "Operational dashboards and menu performance reports.",
      "Progressive rendering and mobile layouts for restaurant staff.",
    ],
    results: [
      "Reduced initial home page rendering from 3.89 seconds to under 100 ms with React Suspense while data continued to load.",
    ],
    featured: true,
    featuredOrder: 1,
  },
  {
    slug: "weekly-meeting-dashboard",
    name: "Weekly Meeting Dashboard",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Internal analytics",
    description: "A single dashboard that replaced separate Notion reports for weekly company meetings.",
    result: "Replaced fragmented Notion reports with one weekly view of 40+ metrics across 7 divisions.",
    stack: ["PostgreSQL","Playwright"],
    images: imagesFor("weekly-meeting-dashboard"),
    overview: [],
    responsibilities: [
      "Replaced separate Notion reports with a single dashboard tracking 40+ performance metrics across 7 divisions.",
      "Used PostgreSQL materialized views for historical comparisons and isolated query failures so other dashboard cards stayed available.",
      "Enforced access to detailed metrics using HR records. Wrote unit tests for business rules and Playwright tests for permissions.",
      "Separated business rules from database queries and loaded supporting records only when a user opened a metric.",
    ],
    features: [
      "Three-period trend comparisons, status indicators, and priority sorting.",
      "Server-side permissions based on HR records, including checks on drill-down requests.",
      "Separate queries for each division and independent error handling for each dashboard card.",
      "Historical summaries backed by PostgreSQL materialized views.",
    ],
    results: [
      "Replaced fragmented Notion reports with one weekly view of 40+ metrics across 7 divisions.",
      "Managers can investigate a missed target from its summary card without loading every underlying record.",
      "A failed query affects its own card while unrelated metrics remain visible.",
    ],
    featured: true,
    featuredOrder: 3,
  },
  {
    slug: "employee-kpi-performance",
    name: "Employee KPI & Performance Management",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Performance management",
    description: "Department-specific targets and weighted scores built from operations, purchasing, finance, and customer satisfaction data.",
    result: "Managers can compare actual performance with departmental targets and see how each metric contributes to the weighted score.",
    stack: ["Dashboards","Weighted scoring"],
    images: imagesFor("employee-kpi-performance"),
    overview: [],
    responsibilities: [
      "Implemented department-specific KPI targets and weighted scoring using operations, purchasing, finance, and customer satisfaction data.",
      "Built performance dashboards with drill-down views for employee engagement survey results.",
    ],
    features: [
      "Department-specific KPI weights and targets.",
      "Combined operational, purchasing, financial, and customer satisfaction indicators.",
      "Interactive employee survey breakdowns.",
    ],
    results: [
      "Managers can compare actual performance with departmental targets and see how each metric contributes to the weighted score.",
      "Survey summaries lead directly to the underlying engagement metrics for follow-up.",
    ],
  },
  {
    slug: "sales-quotation-cost-estimation",
    name: "Sales Quotation & Cost Estimation",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Catering and event pricing",
    description: "Pricing for catering and event bookings from the menu catalogs of 4 outlets.",
    result: "Brought menu catalogs from 4 outlets into one WHOPS quotation workflow.",
    stack: ["COGS calculation","CRM","Notion"],
    images: imagesFor("sales-quotation-cost-estimation"),
    overview: [],
    responsibilities: [
      "Combined menu catalogs from 4 outlets to price catering and event bookings by guest count, serving preferences, and menu selection.",
      "Calculated cost of goods sold from recipes and ingredient prices, with configurable fees, service charges, and taxes.",
      "Connected quotes to customer relationship management (CRM) records and booking invoices in Notion.",
    ],
    features: [
      "Guest counts, serving preferences, and menu selections for events and catering.",
      "Recipe-level cost of goods sold based on ingredient prices.",
      "Configurable fees, tax rates, and service charges.",
      "CRM records linked to Notion booking invoices.",
    ],
    results: [
      "Brought menu catalogs from 4 outlets into one WHOPS quotation workflow.",
      "Sales staff can adjust an event order, recalculate costs and charges, and carry the quote into the booking process.",
    ],
  },
  {
    slug: "menu-engineering-analytics",
    name: "Menu Engineering & Sales Analytics",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Sales analytics",
    description: "Sales views and contribution matrices that let managers compare menu performance across outlets.",
    result: "Managers can distinguish a popular dish from its most frequently ordered preparation method.",
    stack: ["PostgreSQL"],
    images: imagesFor("menu-engineering-analytics"),
    overview: [],
    responsibilities: [
      "Created PostgreSQL views to calculate sales volumes and rank menu items by quantity sold.",
      "Built contribution matrices and cross-outlet reports so managers could compare menu performance across locations.",
      "Grouped sales by preparation method to distinguish different versions of the same dish.",
    ],
    features: [
      "Quantity rankings by menu item and preparation method.",
      "Menu engineering quadrants and contribution matrices.",
      "Sales comparisons across restaurant outlets.",
    ],
    results: [
      "Managers can distinguish a popular dish from its most frequently ordered preparation method.",
      "Outlet teams can compare sales rankings with each item's contribution when reviewing the menu.",
    ],
  },
  {
    slug: "location-based-break-attendance",
    name: "Location-Based Employee Break Attendance",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Workforce tool",
    description: "GPS-validated break attendance with configurable rules for each outlet.",
    result: "Each outlet can apply its own break policy within WHOPS.",
    stack: ["GPS validation","Automation"],
    images: imagesFor("location-based-break-attendance"),
    overview: [],
    responsibilities: [
      "Validated break attendance by GPS with configurable location restrictions and break durations for each outlet.",
      "Added reminders, automatic closure for overdue sessions, exception approvals, and attendance history reporting.",
    ],
    features: [
      "Configurable GPS restrictions and break durations for each outlet.",
      "Automated reminders and session end rules.",
      "Exception approvals, attendance history, and reporting.",
    ],
    results: [
      "Each outlet can apply its own break policy within WHOPS.",
      "Staff can review exceptions alongside recorded break sessions and follow up through the approval workflow.",
    ],
  },
  {
    slug: "thermal-label-printing",
    name: "Network-Based Thermal Label Printing",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Central kitchen tooling",
    description: "Printing from the web app to networked thermal printers in the central kitchen, including from mobile devices.",
    result: "Kitchen staff can print labels from mobile devices through the web application.",
    stack: ["Local print server","Thermal printers"],
    images: imagesFor("thermal-label-printing"),
    overview: [],
    responsibilities: [
      "Designed a server-side printing workflow for mobile devices that could not communicate directly with kitchen printers.",
      "Integrated networked thermal printers with the web application through a local print server.",
      "Generated label content dynamically for food preparation and production tracking.",
    ],
    features: [
      "Central print job handling on the kitchen network.",
      "Dynamic labels for preparation and production records.",
      "Web-based access to networked thermal printers.",
    ],
    results: [
      "Kitchen staff can print labels from mobile devices through the web application.",
      "The local server handles printer communication, removing the need for each device to support the printer directly.",
    ],
  },
  {
    slug: "chatkora-ai-assistant",
    name: "ChatKora - AI Business Assistant",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "LLM integration",
    description: "A language-model assistant that recommends ingredient substitutions and compares their cost.",
    result: "Users can compare recipe alternatives using the quantities required for each substitution.",
    stack: ["LLM integration","FoodLM"],
    images: imagesFor("chatkora-ai-assistant"),
    overview: [],
    responsibilities: [
      "Integrated FoodLM with the existing language model assistant through structured requests and responses for ingredient substitutions.",
      "Compared the cost of substitutions using historical purchase prices from WHOPS and ingredient usage ratios.",
    ],
    features: [
      "FoodLM ingredient recommendations inside the existing assistant.",
      "Structured messages between the language model and recipe tools.",
      "Cost comparisons based on purchase history and ingredient usage ratios.",
    ],
    results: [
      "Users can compare recipe alternatives using the quantities required for each substitution.",
      "The assistant can present cost implications alongside suggestions, accounting for differences in usage as well as unit price.",
    ],
  },
  {
    slug: "image-storage-migration",
    name: "Image Storage Migration",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Storage infrastructure",
    description: "Moved images out of database BLOBs into self-hosted, S3-compatible object storage.",
    result: "Moved existing image files out of relational database BLOBs.",
    stack: ["RustFS","S3-compatible storage"],
    images: imagesFor("image-storage-migration"),
    overview: [],
    responsibilities: [
      "Designed a storage model that separates image files from relational records.",
      "Deployed a self-hosted RustFS instance and migrated existing image BLOBs to S3-compatible object storage.",
      "Refactored upload, retrieval, and storage management code to use the new destination.",
    ],
    features: [
      "Self-hosted S3-compatible storage through RustFS.",
      "Separate storage for image content and relational data.",
      "Upload and retrieval paths for migrated and newly added images.",
    ],
    results: [
      "Moved existing image files out of relational database BLOBs.",
      "The application can store and retrieve images independently of the database that holds business records.",
    ],
  },
  {
    slug: "infrastructure-secrets-management",
    name: "Application Infrastructure & Secrets Management",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "DevOps",
    description: "Central secrets management, reverse proxy routing, and private connectivity for containerized services.",
    result: "WHOPS and ChatKora now receive production configuration from one secret management service.",
    stack: ["Infisical","Headscale","Tailscale","Docker"],
    images: imagesFor("infrastructure-secrets-management"),
    overview: [],
    responsibilities: [
      "Deployed and configured a self-hosted Infisical instance for production secrets.",
      "Integrated environment variable injection into WHOPS and ChatKora deployments.",
      "Configured reverse proxy routes for containerized services and maintained private connectivity with Headscale and Tailscale.",
    ],
    features: [
      "Centralized secret storage and environment variable injection.",
      "Private connectivity through Headscale and Tailscale.",
      "Reverse proxy routing for containerized applications.",
    ],
    results: [
      "WHOPS and ChatKora now receive production configuration from one secret management service.",
      "Internal applications can use private network connections while the reverse proxy directs requests to the appropriate containers.",
    ],
  },
  {
    slug: "application-monitoring",
    name: "Application Monitoring",
    org: "wahaha",
    role: "Junior Fullstack Developer",
    type: "Observability",
    description: "Real-time infrastructure monitoring for self-hosted services.",
    result: "Operators can examine infrastructure health and resource consumption from one dashboard.",
    stack: ["Prometheus","Grafana"],
    images: imagesFor("application-monitoring"),
    overview: [],
    responsibilities: [
      "Deployed Prometheus to collect infrastructure and application metrics from self-hosted services.",
      "Connected Grafana to the Prometheus data source for real-time visualization.",
      "Built dashboards for checking infrastructure health and investigating resource use.",
    ],
    features: [
      "Centralized time series collection with Prometheus.",
      "Live Grafana panels for service health and resource utilization.",
      "Historical resource trends for performance investigations.",
    ],
    results: [
      "Operators can examine infrastructure health and resource consumption from one dashboard.",
      "The stored metrics provide a baseline for investigating when resource usage changes during a slowdown.",
    ],
  },
  {
    slug: "hissa-financial-data-engine",
    name: "HISSA Financial Data Engine",
    org: "hissa",
    period: "Jul 2026",
    role: "Fullstack Engineer",
    type: "Financial Data Platform",
    status: "Completed",
    problem:
      "Financial filing data needs a traceable and reliable path from XBRL discovery and parsing through validation, normalization, and publication.",
    description:
      "An end-to-end financial data processing pipeline for XBRL and iXBRL filings, combining a Laravel backend with a Python Arelle parser and operational review workflows.",
    result: "Reviewers can trace a published value to the original filing and the rule used to normalize it.",
    stack: [
      "Laravel",
      "PHP",
      "Python",
      "Arelle",
      "Redis",
      "MySQL",
      "Vue 3",
      "TypeScript",
      "Inertia.js",
      "JSON Schema",
      "OpenAPI",
    ],
    images: imagesFor("hissa-financial-data-engine"),
    overview: [
      "The engine processes XBRL and iXBRL filings from discovery and artifact download to parsing, normalization, validation, and publishing. A Python-based Arelle parser extracts facts, contexts, units, dimensions, and filing metadata for the Laravel backend.",
      "The system treats data quality and lineage as first-class concerns: raw facts remain immutable, decimal precision and XBRL nil values are preserved, and normalized financial concepts are governed by versioned mapping rules and contracts.",
    ],
    responsibilities: [
      "Built an end-to-end pipeline to discover, download, parse, validate, and publish financial data from XBRL and iXBRL filings.",
      "Integrated a Python parser using Arelle with Laravel to extract financial facts, reporting contexts, units, and dimensions.",
      "Split processing into Laravel Queue jobs backed by Redis. Added correlation IDs and idempotent retries for failed stages.",
      "Mapped source concepts to a common financial model with versioned rules, preserving decimal precision, nil values, and source links.",
      "Defined versioned JSON Schema and OpenAPI contracts for parser output, raw and normalized facts, mapping rules, validation results, and published data.",
      "Built operational dashboards for monitoring jobs, reviewing financial data, adjusting mappings, and reprocessing filings.",
    ],
    features: [
      "Publication checks with VERIFIED, REVIEW_REQUIRED, and FAILED states.",
      "Immutable source facts and links back to the filing.",
      "Preservation of decimal precision and XBRL nil values.",
      "Versioned concept mappings and a common financial data model.",
      "Stage-specific retries, idempotency controls, and correlation IDs.",
      "Review and reprocessing dashboards.",
    ],
    results: [
      "Reviewers can trace a published value to the original filing and the rule used to normalize it.",
      "Publication checks block unverified data and separate records requiring review from failed records.",
      "Operators can retry a failed stage without duplicating completed work.",
      "Versioned contracts give the Python parser and Laravel backend a common, machine-readable data format.",
    ],
    featured: true,
    featuredOrder: 2,
    links: [
      { label: "GitHub", href: "https://github.com/mustafamadjid/financial-data-engine" },
    ],
  },
  {
    slug: "hissa-stock-analysis-dashboard",
    name: "HISSA Stock Analysis Dashboard",
    org: "hissa",
    period: "Jul 2026",
    role: "Fullstack Engineer",
    type: "Internship Project",
    status: "Completed",
    problem:
      "Investors needed a clear way to explore stock accumulation, distribution, net value, and foreign/domestic investor flows across configurable date ranges and stock codes.",
    description:
      "A full-stack stock market analytics dashboard built with Laravel, PostgreSQL, Vue 3, and TypeScript for exploring market flows through interactive charts and rankings.",
    result: "Analysts can compare accumulation and distribution by stock and time period in one dashboard.",
    stack: [
      "Laravel",
      "PostgreSQL",
      "Vue 3",
      "TypeScript",
      "Apache ECharts",
      "TanStack Vue Query",
      "Zod",
    ],
    images: imagesFor("hissa-stock-analysis-dashboard"),
    overview: [
      "The dashboard turns stock-market data into practical views for accumulation, distribution, net value, and foreign/domestic investor flows. Users can narrow the analysis by date range and stock code while comparing ranked and aggregated results.",
      "The system combines a feature-oriented Laravel backend with a Vue 3 and TypeScript frontend so analytics endpoints, chart mappers, validation, and caching remain reusable across the dashboard.",
    ],
    responsibilities: [
      "Built Laravel and PostgreSQL APIs to filter stocks by date and ticker, rank net values, and aggregate foreign and domestic flows.",
      "Visualized investor activity in Vue 3 and TypeScript with Apache ECharts heatmaps, scatter plots, rankings, and cumulative flow charts.",
      "Cached responses with TanStack Vue Query and validated payloads with Zod before mapping data to charts.",
      "Added request throttling and query timing logs. Tested backend and frontend behavior with Pest, Vitest, and Vue Test Utils.",
      "Separated repositories, services, controllers, and contracts by feature to keep analysis rules independent of database queries.",
    ],
    features: [
      "Date and ticker filters, configurable parameters, rankings, and pagination.",
      "Stock heatmaps, foreign-flow scatter plots, and investor dominance ratios.",
      "Cumulative net value and domestic versus foreign flow charts.",
      "IP-based throttling, request validation, and query timing logs.",
    ],
    results: [
      "Analysts can compare accumulation and distribution by stock and time period in one dashboard.",
      "Reusable chart mappings keep investor flow and net value displays consistent across views.",
      "Request logs let developers distinguish slow database queries from overall API response time.",
    ],
    featured: true,
    featuredOrder: 6,
    testing: {
      scenario:
        "Automated API, frontend component, data-mapping, and TypeScript validation checks for analytics workflows.",
      environment: "Laravel, Pest, Vue 3, Vitest, Vue Test Utils, and TypeScript.",
      metrics: [
        "API parameter validation and throttling behavior covered.",
        "Frontend chart and response-mapping workflows covered.",
        "TypeScript type checking used to catch contract mismatches before release.",
      ],
    },
    links: [
      { label: "GitHub", href: "https://github.com/mustafamadjid/project-hissa-sandbox" },
    ],
  },
  {
    slug: "hissa-academy-learning-platform",
    name: "HISSA Academy Learning Platform",
    org: "hissa",
    period: "Jun 2026 – Jul 2026",
    role: "Fullstack Engineer",
    type: "Internship Project",
    status: "Completed",
    problem:
      "HISSA needed a learning platform for course delivery, learning progress, quizzes, and certificates while its frontend also consumed structured stock-market analytics from backend APIs.",
    description:
      "A Laravel and PostgreSQL learning platform with Vue.js and TypeScript interfaces for course management, dashboards, user workflows, certificates, and stock-market data visualization.",
    result: "Learners can follow progress and take quizzes within the same platform that manages their courses.",
    stack: ["Laravel", "PostgreSQL", "Vue.js", "TypeScript", "Laravel Sanctum"],
    images: imagesFor("hissa-academy-learning-platform"),
    overview: [
      "HISSA Academy combines learning content and investor workflows in one platform. The system supports authentication, course management, progress tracking, quizzes, certificate verification, dashboards, and stock-market data visualization.",
      "The backend uses Laravel and PostgreSQL with consistent resource endpoints, validation handling, pagination metadata, Laravel Sanctum authentication, and UUID-based public identifiers so internal database IDs are not exposed to clients.",
    ],
    responsibilities: [
      "Built Laravel and PostgreSQL REST APIs for course management, quizzes, progress tracking, and certificate verification.",
      "Integrated Vue.js and TypeScript interfaces for course administration and learner dashboards with Laravel Sanctum authentication.",
      "Standardized API validation errors and pagination metadata, and used public UUIDs to avoid exposing internal database IDs.",
    ],
    features: [
      "Laravel Sanctum authentication and public UUIDs.",
      "Course administration, learning progress, quizzes, and certificate verification.",
      "Consistent API errors and pagination metadata for Vue screens.",
    ],
    results: [
      "Learners can follow progress and take quizzes within the same platform that manages their courses.",
      "Administrators can verify certificates through public identifiers without exposing internal database keys.",
    ],
    featured: true,
    featuredOrder: 5,
    decisions: [
      { decision: "Use Laravel for fullstack delivery.", reason: "Laravel provides built-in authentication, ORM, and templating for fast end-to-end feature delivery by a single developer.", tradeOff: "Monolithic architecture is harder to split later than a Go or Node.js API." },
      { decision: "Use Google OAuth for user authentication.", reason: "HISSA investors expect a secure and low-friction login experience.", tradeOff: "OAuth adds external dependency on Google\u0027s service availability." },
      { decision: "Separate Academy and Charts as modules within the same Laravel app.", reason: "Three-month internship timeline made separate services impractical.", tradeOff: "Module boundaries become important as features diverge." },
    ],
    challenges: [
      { challenge: "Keeping learning workflows and analytics endpoints consistent across multiple frontend screens.", solution: "Defined shared response conventions, validation rules, pagination metadata, and resource boundaries.", lesson: "Consistent contracts reduce frontend integration cost as feature areas grow." },
      { challenge: "Preventing internal database identifiers from leaking into public API URLs.", solution: "Used UUID-based public identifiers and structured resource endpoints.", lesson: "Public API identifiers should be designed as part of the domain boundary." },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/mustafamadjid/hissa-academy" },
    ],
  },
  {
    slug: "web-based-examination-system",
    name: "Final Project - Web-Based Examination System",
    org: "campus",
    period: "Dec 2025 – Mar 2026",
    role: "Fullstack Engineer",
    type: "Academic Final Project",
    status: "Completed",
    problem:
      "SMA IT Fitrah Insani needed a structured exam platform to replace inconsistent manual administration, improve question management, and support concurrent exam sessions.",
    description:
      "A school examination platform with Go backend, React frontend, and PostgreSQL designed for structured exam administration, question management, concurrent sessions, and automated grading.",
    result: "Supported concurrent school sessions for 25 students and 5 teachers. A separate 10-minute k6 run with 100 virtual users recorded no failed requests or exam-flow failures on a 4 vCPU, 4 GB test server.",
    stack: ["Go", "React", "TypeScript", "PostgreSQL", "Docker"],
    images: imagesFor("web-based-examination-system"),
    overview: [
      "SMA IT Fitrah Insani relied on fragmented manual processes for exam administration. Question import workflows were inconsistent, exam session management had no centralized system, and the previous platform received a lower usability score.",
      "This system was built to provide structured exam lifecycle management from question creation and import to exam session scheduling, student participation, and submission handling — all through a unified web interface.",
    ],
    responsibilities: [
      "Built and deployed a Go, React, TypeScript, and PostgreSQL exam platform for SMA IT Fitrah Insani Bandar Lampung using Docker on Ubuntu.",
      "Processed imports of 50+ questions per batch and grading jobs with goroutines, channels, context cancellation, and WaitGroup.",
    ],
    features: [
      "Batch imports of 50+ questions and background grading.",
      "Concurrent exam sessions for teachers and students.",
      "Worker coordination with goroutines, channels, cancellation, and graceful shutdown.",
      "Containerized deployment on an Ubuntu VPS.",
    ],
    results: [
      "Supported concurrent school sessions for 25 students and 5 teachers. A separate 10-minute k6 run with 100 virtual users recorded no failed requests or exam-flow failures on a 4 vCPU, 4 GB test server.",
      "Passed 98% of functional tests and achieved a System Usability Scale (SUS) score of 71.88.",
    ],
    featured: true,
    featuredOrder: 4,
    decisions: [
      { decision: "Use Go for backend API.", reason: "Go concurrency model supports concurrent exam sessions and predictable latency.", tradeOff: "Go ecosystem is smaller than Node.js for complex frontend tasks." },
      { decision: "Use PostgreSQL.", reason: "Exam data is strongly relational and needs transactional consistency.", tradeOff: "Structured migrations add setup overhead and schema changes require planning." },
      { decision: "Use Docker Compose and Traefik.", reason: "Local development and VPS deployment use identical service topology.", tradeOff: "Adds orchestration complexity compared with bare Node/Go process hosting." },
      { decision: "Use token-based exam access.", reason: "Exam access should be role separated and auditable per session.", tradeOff: "Token validation adds a small auth step on every protected request." },
    ],
    testing: {
      scenario: "Black-box testing (user workflows and input validation), white-box testing (internal logic and control flow), and baseline/load testing across student exam workflow (login, get exam, load questions, save answers, submit).",
      environment: "4 vCPU / 4 GB RAM VPS, Ubuntu, Docker Compose, Traefik v3, PostgreSQL 16, k6.",
      metrics: [
        "Black-box: validated all user-facing exam workflows and error states.",
        "White-box: validated internal logic paths and backend control flow.",
        "Baseline 5 VUs: avg 18.61 ms, p95 28.20 ms, error 0%.",
        "Load 25 VUs: avg 22.85 ms, p95 28.15 ms, error 0%.",
        "Load 50 VUs: avg 23.66 ms, p95 25.42 ms, error 0%.",
        "Load 100 VUs: avg 29.36 ms, p95 19.13 ms, error 0%.",
      ],
    },
    challenges: [
      { challenge: "Handling concurrent examination sessions safely.", solution: "Moved exam access and submission flow to stateless endpoints and validated session scope at database layer.", lesson: "Concurrency issues surface early in stateful workflows and should be tested with more users than expected." },
      { challenge: "Keeping question import workflow consistent for teachers.", solution: "Used transactional batch import with clear validation errors per question row.", lesson: "Input-heavy workflows need human readable failure messages, not only API codes." },
      { challenge: "Managing visibility and permissions across roles.", solution: "Separated teacher and student routes, and added middleware-level checks for sensitive actions.", lesson: "Role checks belong in middleware, not only inside service functions." },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/mustafamadjid/web-app-cbt" },
      { label: "Live Demo", href: "https://ujian.smafi.my.id/" },
    ],
  },
  {
    slug: "itera-ppid-system",
    name: "PPID ITERA - Public Information Disclosure",
    org: "campus",
    period: "Jun 2025 – Aug 2025",
    role: "Backend Developer",
    type: "Institutional Information System",
    status: "Internship project",
    problem:
      "The public relations office used a legacy WordPress system with non-functional features and no maintenance, requiring a structured replacement for public information request handling.",
    description:
      "Institutional public information management system built to replace a legacy WordPress platform with a maintainable Laravel and MySQL backend.",
    result: "Replaced fragmented administrative workflows with a single web application for the public relations office.",
    stack: ["Laravel", "MySQL", "Docker"],
    images: [
      {
        src: ppidImageOne,
        alt: "ITERA PPID system preview",
        caption: "Main system preview",
      },
      {
        src: ppidImageTwo,
        alt: "Public information workflow preview",
        caption: "Administrative workflow",
      },
    ],
    overview: [
      "The Public Relations Office of ITERA previously managed public information requests through a WordPress-based website with broken features and no ongoing maintenance. This caused inconsistent workflows and limited scalability for institutional needs.",
      "The replacement system was developed to provide a structured backend for managing public information requests, administrative content publication, and institutional records.",
    ],
    responsibilities: [
      "Developed PHP and Laravel modules to manage public information, institutional documents, and administrative content.",
      "Implemented REST endpoints and server-side business rules using Eloquent ORM and MySQL.",
      "Separated administrative screens, business rules, and database operations while replacing legacy functionality.",
    ],
    features: [
      "Central administrator panel for public information and documents.",
      "REST API access to institutional content.",
      "Relational data management with MySQL and Eloquent.",
    ],
    results: [
      "Replaced fragmented administrative workflows with a single web application for the public relations office.",
      "Staff can manage documents and public information from the same panel.",
    ],
    featured: true,
    featuredOrder: 7,
    decisions: [
      { decision: "Replace WordPress with Laravel.", reason: "WordPress site was unmaintained and broken; Laravel supports structured relational backend and institutional workflows.", tradeOff: "Longer setup than customizing a theme, but easier to maintain over time." },
      { decision: "Use MySQL for the relational database.", reason: "Institutional records fit a relational model and MySQL is widely supported on the target VPS.", tradeOff: "Less native JSON support than PostgreSQL for future dynamic content." },
      { decision: "Deploy with Docker on the office VPS.", reason: "Docker made the environment reproducible across development and production.", tradeOff: "Requires container knowledge and monitoring on the institution's VPS." },
    ],
    challenges: [
      { challenge: "Understanding public information office workflows without documentation.", solution: "Worked directly with office stakeholders to map request and publication steps.", lesson: "Legacy replacement projects start with stakeholder interviews, not code." },
      { challenge: "Moving data from a broken WordPress site without breaking existing public URLs.", solution: "Scoped the project to backend workflows first, minimizing front-end URL changes.", lesson: "URL stability and stakeholder trust are constraints as real as technical ones." },
    ],
  },
  {
    slug: "tokoijo-ecommerce",
    name: "TokoIjo - E-Commerce Web Application",
    org: "campus",
    role: "Web Programming Course Project",
    type: "Course project",
    description: "An e-commerce web application with a React storefront and a Python Pyramid backend.",
    result: "Delivered a working storefront and backend for the final web programming assignment.",
    stack: ["React","Tailwind CSS","Python","Pyramid","PostgreSQL"],
    images: imagesFor("tokoijo-ecommerce"),
    overview: [],
    responsibilities: [
      "Built the storefront with React and Tailwind CSS for a web programming course.",
      "Implemented a Python backend using the Pyramid framework and PostgreSQL.",
      "Connected the web client to the server through REST APIs.",
    ],
    features: [
      "React storefront styled with Tailwind CSS.",
      "Headless architecture with REST communication.",
      "Python Pyramid services backed by PostgreSQL.",
    ],
    results: [
      "Delivered a working storefront and backend for the final web programming assignment.",
      "The frontend accesses server data through HTTP endpoints, keeping database access within the Python application.",
    ],
  },
  {
    slug: "green-education-information-system",
    name: "Environmental Education - Banjar Agung Village",
    org: "campus",
    period: "Sep 2024 – Dec 2024",
    role: "Backend Developer",
    type: "Information System",
    status: "Completed",
    problem:
      "Environmental reporting and illegal waste disposal data lacked a centralized system, requiring coordination across an 8-person development team for a village-level solution.",
    description:
      "Environmental education site for Banjar Agung Village, with an Express.js backend and MySQL database.",
    result: "Connected the village education website to a database-backed service.",
    stack: ["Express.js", "MySQL"],
    images: imagesFor("green-education-information-system"),
    overview: [
      "The project addressed the absence of a centralized system for environmental reporting and illegal waste disposal location tracking at the village level.",
      "As project manager and backend developer, I coordinated an 8-person team comprising 3 frontend developers, 1 requirement analyst, and 3 system designers while also building the Express.js API and MySQL database layer.",
    ],
    responsibilities: [
      "Built and maintained the Express.js backend for a village environmental education site.",
      "Managed the MySQL database and the server operations that supply content to the website.",
      "Worked with frontend developers to integrate the pages with backend services.",
    ],
    features: [
      "Express.js services for environmental education pages.",
      "MySQL storage for site data.",
      "Server responses integrated with the user-facing website.",
    ],
    results: [
      "Connected the village education website to a database-backed service.",
      "The frontend team can display stored educational content through the application backend.",
    ],
    featured: true,
    featuredOrder: 8,
    decisions: [
      { decision: "Use Express.js for backend.", reason: "Team had JavaScript experience, Express.js is lightweight and fast to prototype.", tradeOff: "Less structured than Laravel or Go for module boundaries and middleware composition." },
      { decision: "Use MySQL for structured reporting data.", reason: "Reporting entities (location, waste type) fit a relational model and MySQL was available on shared hosting.", tradeOff: "Shared hosting limits index and query tuning, which can add latency at scale." },
      { decision: "Deploy on shared hosting.", reason: "Budget and time limited, and cPanel-based hosting was accessible for the team.", tradeOff: "No Docker reproducibility and fewer environment controls than a VPS." },
      { decision: "Separate team into system design, frontend, and backend roles.", reason: "8 members needed clear ownership to avoid overlapping code changes.", tradeOff: "Requires lightweight coordination and API contracts across sub-teams." },
    ],
    challenges: [
      { challenge: "Coordinating an 8-person team with mixed skill levels and timelines.", solution: "Set explicit API contracts and weekly sync meetings to maintain end-to-end integration.", lesson: "Team coordination matters more than any framework choice for on-time delivery." },
      { challenge: "Shared hosting constraints limited server-side tooling.", solution: "Moved heavy data processing to daily cron scripts and kept API calls lightweight.", lesson: "Budget-hosted projects need deliberate trade-offs between feature scope and server capacity." },
    ],
  },
  {
    slug: "adventure-of-gozy-cat",
    name: "The Adventure of Gozy Cat",
    org: "campus",
    role: "Game Programmer",
    type: "Course project",
    description: "A 2D platform game written in Python, with levels tied to a storyline.",
    result: "Delivered a playable Python platformer for a university assignment.",
    stack: ["Python","2D platformer"],
    images: imagesFor("adventure-of-gozy-cat"),
    overview: [],
    responsibilities: [
      "Implemented character movement and obstacle interactions in Python for a 2D platform game.",
      "Programmed progression between levels and connected gameplay to the storyline.",
      "Combined the movement, obstacle, and progression logic into a playable course project.",
    ],
    features: [
      "Player movement in a two-dimensional environment.",
      "Obstacle interactions throughout each level.",
      "A storyline that advances as the player completes stages.",
    ],
    results: [
      "Delivered a playable Python platformer for a university assignment.",
      "Players can navigate obstacles and progress through multiple levels to complete the story.",
    ],
  },
];

export const education = [
  {
    school: "Institut Teknologi Sumatera (ITERA)",
    degree: "Bachelor of Engineering (B.E.), Informatics Engineering",
    period: "Sep 2022 – Sep 2026",
    detail: "GPA 3.60/4.00",
  },
  {
    school: "SMA IT Fitrah Insani Bandar Lampung",
    degree: "Natural Sciences",
    period: "May 2019 – May 2022",
    detail: "Score 90, Best Student",
  },
];

export const languages = [
  "Indonesian: Native",
  "English: 540 ITERA English Proficiency Test",
];
