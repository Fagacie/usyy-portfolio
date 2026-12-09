export interface ProjectStage {
  stageNumber: string;
  stageLabel: string;
  nodes: Array<{ title: string; tag: string }>;
}

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  category: "Web & Software" | "GIS & IoT";
  subcategory: string;
  statusLabel: string;
  timeline: string;
  shortOutcome: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  pills: [string, string, string];
  technologies: string[];
  image: string | null;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  screenshots?: Array<{
    src: string;
    title: string;
    alt: string;
    caption: string;
    /** Thumbnail fit inside the uniform gallery frame. Defaults to "cover". */
    fit?: "cover" | "contain";
  }>;
  screenshotsNote?: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  researchUrl?: string;
  stages: ProjectStage[];
  deliverables: Array<{ title: string; description: string }>;
  decisions: Array<{ challenge: string; decision: string }>;
}

export type AwardCategory =
  | "research"
  | "competition"
  | "academic"
  | "development"
  | "leadership";

export interface AwardItem {
  id: string;
  category: AwardCategory;
  categoryLabel: string;
  date: string;
  title: string;
  issuer: string;
  description: string;
  paperTitle?: string;
  preview: string | null;
  file: string | null;
  certRoute?: string;
}

export const PROFILE = {
  name: "Usman Abbas Adamu",
  shortName: "Usman",
  monogram: "UA",
  role: "Software Engineering | Software Development | AI & ML | Research",
  headline: "Building thoughtful software for real-world challenges.",
  subheadline:
    "I’m a software engineer focused on building web applications, geospatial solutions and technology-driven systems.",
  location: "Kano State, Nigeria",
  email: "abbasusman561@gmail.com",
  resumeUrl: "/assets/resume.pdf",
  portrait: "/assets/usman-abbas-adamu.png",
  agencyUrl: "https://usyytechsolutions.vercel.app/",
  academic: {
    degree: "Bachelor of Computer Science (Software Engineering) with Honours",
    institution: "Universiti Malaysia Terengganu (UMT)",
    entryYear: "2023",
    expectedGraduation: "March 2027",
    honour: "3× Dean's List",
  },
  socials: {
    github: "https://github.com/Fagacie",
    linkedin: "https://www.linkedin.com/in/fagacie",
    x: "https://x.com/fagacie_",
    instagram: "https://www.instagram.com/fagacie_/",
  },
} as const;

export const IUP_RESEARCH = {
  conference:
    "3rd International Undergraduate and Postgraduate Conference on Engineering, Technology and Science (IUP 2026)",
  shortConference: "IUP 2026",
  institution: "Universiti Malaysia Terengganu",
  date: "11–12 November 2026",
  paperTitle:
    "From Registration to Certification: Design and Implementation of an Integrated E-Learning Platform for Professional Training",
  role: "Presenter",
  coAuthor: "Prof. Ts. Dr. Muhammad Suzuri Hitam",
  coAuthorRole: "Co-author & Research Supervisor, Dean of FSKM, UMT",
  statusNote:
    "Oral conference presentation at IUP 2026, Universiti Malaysia Terengganu.",
  relatedProjectSlug: "psm-e-learning",
  relatedProjectTitle: "PSM E-Learning Management System",
  abstract:
    "This study presents the design and implementation of an integrated web-based e-learning platform built to unify professional training workflows within a single digital environment. Supporting students, instructors, and administrators through role-based access, the system connects user and course management, enrollment, payment processing, learning materials, online assessment, completion tracking, digital certificate generation, and QR-based credential verification. Developed through a structured Waterfall software engineering process and verified via end-to-end functional testing, the platform also received supplementary five-point Likert-scale feedback from 20 respondents (10 students, 5 instructors, and 5 administrators), achieving overall mean ratings of 4.70 for students, 4.51 for instructors, and 4.47 for administrators.",
  keywords: [
    "E-learning platform",
    "Professional training",
    "Online assessment",
    "Digital certification",
    "Credential verification",
  ],
  methodologySummary:
    "Developed sequentially using the Waterfall model (requirements analysis, system design, implementation, and testing) with functional workflow verification across enrollment, payment, learning, assessment, completion, certificate generation, and QR verification.",
  evaluation: {
    totalRespondents: 20,
    scale: "5-point Likert scale",
    note: "Descriptive user feedback collected as supplementary evaluation alongside functional workflow testing.",
    roles: [
      {
        role: "Students",
        count: 10,
        mean: "4.70",
        range: "4.45–4.80",
        highlight: "Rated assessment and overall integration / ease of use highest.",
      },
      {
        role: "Instructors",
        count: 5,
        mean: "4.51",
        range: "4.20–4.73",
        highlight: "Rated course and learning management highest.",
      },
      {
        role: "Administrators",
        count: 5,
        mean: "4.47",
        range: "4.20–4.70",
        highlight: "Rated user and enrollment administration highest.",
      },
    ],
  },
  evolutionSteps: [
    {
      step: "01",
      title: "Engineering Problem Framing",
      detail:
        "Identified administrative fragmentation across trainee registration, tuition verification, course progression, and manual certificate issuance during the PSM final year project.",
    },
    {
      step: "02",
      title: "System Architecture & Implementation",
      detail:
        "Engineered a containerized Java 17 MVC platform with strict 3-tier RBAC, normalized 3NF MySQL persistence, Paystack payment webhooks, and QR-verifiable PDF certificates.",
    },
    {
      step: "03",
      title: "PAMERKOM 2026 Evaluation",
      detail:
        "Exhibited the working system at PAMERKOM 2026 (PITA) and received a Consolation Prize in the Final Year Project Competition, validating its practical engineering rigor.",
    },
    {
      step: "04",
      title: "IUP 2026 Conference Presentation",
      detail:
        "Formalized the system architecture and workflow methodology with supervisor Prof. Ts. Dr. Muhammad Suzuri Hitam and presented the paper at IUP 2026.",
    },
  ],
  certificates: [
    {
      id: "iup-2026-appreciation",
      title: "Certificate of Appreciation (Research Paper Contribution)",
      recipient: "Usman Abbas Adamu & Prof. Ts. Dr. Muhammad Suzuri Hitam",
      date: "11–12 November 2026",
      file: "/assets/certificates/article_author_certificate_IUP.pdf",
      certRoute: "/cert/iup-appreciation",
    },
    {
      id: "iup-2026-presenter",
      title: "Certificate of Participation (Presenter)",
      recipient: "Usman Abbas Adamu",
      date: "11–12 November 2026",
      file: "/assets/certificates/presenter_IUP.pdf",
      certRoute: "/cert/iup-presenter",
    },
  ],
  photos: [
    {
      src: "/assets/research/iup-2026-architecture-presentation.jpeg",
      caption:
        "Presenting the methodology and three-tier architecture of the integrated e-learning platform at IUP 2026.",
      orientation: "portrait" as const,
    },
    {
      src: "/assets/research/iup-2026-session-presentation.jpeg",
      caption:
        "Oral presentation session outlining the professional training workflows and system stakeholders.",
      orientation: "portrait" as const,
    },
    {
      src: "/assets/research/iup-2026-conference-group.jpeg",
      caption:
        "Conference delegates, faculty, and presenters at IUP 2026, Universiti Malaysia Terengganu.",
      orientation: "landscape" as const,
    },
  ],
} as const;

export const TECH_MARQUEE = [
  "Laravel",
  "PHP 8.4",
  "React",
  "Next.js",
  "Vue 3",
  "TypeScript",
  "Java EE",
  "Python",
  "MySQL 3NF",
  "PostgreSQL",
  "Docker",
  "Leaflet GIS",
  "MicroPython",
  "MQTT",
] as const;

/** Ordered strictly Biggest -> Smaller */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "etms-training-management",
    code: "01",
    title: "Eco HydroTech Training Management System (ETMS)",
    shortTitle: "Eco HydroTech Training System (ETMS)",
    category: "Web & Software",
    subcategory: "Professional Training Management Platform",
    statusLabel: "In Development",
    timeline: "Aug 2026 – Present",
    shortOutcome:
      "Training management platform covering sessions, instructors, bookings, modules, payments, and digital certification.",
    summary:
      "Professional training management platform developed during industrial training at Eco Hydrotech Solutions Sdn. Bhd., supporting training sessions, instructor management, customer registration, bookings, module access, payment integration, and digital certification.",
    challenge:
      "Organizations running scheduled training cohorts and self-paced modules needed a single system to manage registrations, entitlements, payments, and credentials.",
    solution:
      "Engineered a Laravel + MySQL + Redis platform separating scheduled session bookings from modular learning products with automated certificate workflows.",
    outcome:
      "Streamlines trainee onboarding, instructor delivery, and administrative oversight in one relational platform.",
    pills: ["Laravel", "MySQL", "Redis"],
    technologies: ["PHP 8.4", "Laravel", "MySQL", "Redis", "Blade / Tailwind", "Docker"],
    image: "/assets/projects/etms-training-management/home.jpg",
    imageFit: "contain",
    screenshots: [
      {
        src: "/assets/projects/etms-training-management/home.jpg",
        title: "Training portal overview",
        alt: "Eco HydroTech Training Management System home screen showing training sessions, catalogue, and onboarding entry points",
        caption:
          "Main entry interface for browsing scheduled training cohorts, independent modules, and registration workflows.",
      },
      {
        src: "/assets/projects/etms-training-management/etms2.jpg",
        title: "Course & session catalogue",
        alt: "ETMS course and session catalogue view",
        caption: "Browse scheduled cohorts, discipline filters, and available seats.",
      },
      {
        src: "/assets/projects/etms-training-management/etms3.jpg",
        title: "Training details & syllabus",
        alt: "ETMS training detail and module breakdown view",
        caption: "Detailed session overview covering schedule, objectives, and module access.",
      },
      {
        src: "/assets/projects/etms-training-management/etms4.jpg",
        title: "Booking & registration flow",
        alt: "ETMS trainee registration and booking workflow",
        caption: "Streamlined cohort booking and participant registration interface.",
      },
      {
        src: "/assets/projects/etms-training-management/etms6.jpg",
        title: "Dashboard workspace",
        alt: "ETMS authenticated workspace dashboard",
        caption: "Central workspace tracking active sessions, enrolments, and progress.",
      },
      {
        src: "/assets/projects/etms-training-management/etms7.jpg",
        title: "Session & instructor management",
        alt: "ETMS instructor and session management screen",
        caption: "Administrative controls for managing cohorts, schedules, and instructors.",
      },
      {
        src: "/assets/projects/etms-training-management/etms8.jpg",
        title: "Module & entitlement controls",
        alt: "ETMS module access and entitlement management",
        caption: "Role-gated controls separating scheduled cohorts from self-paced modules.",
      },
      {
        src: "/assets/projects/etms-training-management/etms9.jpg",
        title: "Reporting & certification records",
        alt: "ETMS records and certification management view",
        caption: "Participant tracking, payment verification, and completion certificate management.",
      },
    ],
    githubUrl: "https://github.com/Fagacie/EHTS_MTS",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Portals",
        nodes: [
          { title: "Trainee Portal", tag: "Sessions & Modules" },
          { title: "Instructor Workspace", tag: "Attendance & Delivery" },
          { title: "Admin Console", tag: "Catalogue & Ops" },
        ],
      },
      {
        stageNumber: "02",
        stageLabel: "Backend & Data",
        nodes: [
          { title: "Laravel Application", tag: "Bookings & Entitlements" },
          { title: "MySQL & Redis", tag: "3NF + Queues" },
        ],
      },
    ],
    deliverables: [
      {
        title: "Training Sessions & Bookings",
        description: "End-to-end cohort scheduling, capacity tracking, and registration management.",
      },
      {
        title: "Independent Learning Modules",
        description: "Modular self-paced learning products with separate entitlement controls.",
      },
      {
        title: "Payments & Certificates",
        description: "Automated checkout verification and tamper-evident completion certificates.",
      },
    ],
    decisions: [
      {
        challenge: "Supporting both scheduled cohorts and standalone modules without schema duplication.",
        decision: "Modeled unified entitlement records linking trainees to either cohort sessions or individual modules cleanly.",
      },
    ],
  },
  {
    slug: "travel-visa-platform",
    code: "02",
    title: "Travel & Visa Management Platform",
    shortTitle: "Travel & Visa Platform",
    category: "Web & Software",
    subcategory: "Full-Stack Booking & Operations Platform",
    statusLabel: "Backend Implemented",
    timeline: "2026",
    shortOutcome:
      "Vue 3 and Laravel platform uniting travel bookings, visas, and payments.",
    summary:
      "Full-stack travel and visa operations platform built with Vue 3, Laravel, PostgreSQL, and Redis covering packages, hotels, visa workflows, and payments.",
    challenge:
      "Travel agencies coordinate bookings, hotel packages, visa document reviews, and payments across disconnected spreadsheets and chats.",
    solution:
      "Architected a decoupled Vue 3 SPA and Laravel REST API backed by PostgreSQL, Redis queues, and Paystack webhook reconciliation.",
    outcome:
      "Centralizes customer bookings, traveller records, visa processing stages, and staff fulfillment in one platform.",
    pills: ["Vue 3", "Laravel", "PostgreSQL"],
    technologies: ["Vue 3", "Laravel", "PostgreSQL", "Redis", "Paystack", "REST API"],
    image: "/assets/projects/travel-visa-platform/home.jpg",
    imageFit: "contain",
    screenshots: [
      {
        src: "/assets/projects/travel-visa-platform/home.jpg",
        title: "Platform homepage",
        alt: "Travel and Visa platform homepage with search entry, featured services, and booking navigation",
        caption:
          "Public storefront introducing flight offers, curated travel packages, hotel listings, and visa services.",
      },
      {
        src: "/assets/projects/travel-visa-platform/flight-offers.jpg",
        title: "Flight offers",
        alt: "Green Grass flight offers page with search filters and sample fares",
        caption:
          "Agency-published flight offers with origin, cabin, and trip-type filters.",
      },
      {
        src: "/assets/projects/travel-visa-platform/travel-packages.jpg",
        title: "Travel packages",
        alt: "Green Grass Travel Packages page showing Holiday, Umrah, and Hajj categories and example itineraries",
        caption:
          "A package catalogue preview; package details and payment flows are prototype content.",
      },
      {
        src: "/assets/projects/travel-visa-platform/hotel-listings.jpg",
        title: "Hotel listings",
        alt: "Green Grass hotel listings with destination filters and sample properties",
        caption:
          "Curated hotel listings with destination, occupancy, and rate details.",
      },
      {
        src: "/assets/projects/travel-visa-platform/package-detail.jpg",
        title: "Package itinerary & details",
        alt: "Travel package itinerary and pricing breakdown",
        caption: "Detailed travel package breakdown with inclusions and booking options.",
      },
      {
        src: "/assets/projects/travel-visa-platform/visa-services.jpg",
        title: "Visa application workflows",
        alt: "Visa processing services and application workflow screen",
        caption: "Structured visa requirements, document checklists, and submission steps.",
      },
      {
        src: "/assets/projects/travel-visa-platform/booking-flow.jpg",
        title: "Customer booking & account view",
        alt: "Customer booking management and reservation workflow",
        caption: "Unified traveller booking management and order status tracking.",
      },
    ],
    screenshotsNote:
      "Prototype preview: fares and property details are sample content; payments, reservations, and supplier confirmations are simulated.",
    liveUrl: "https://green-grass-travelling-agency.pages.dev/",
    liveLabel: "Visit Live Platform",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Client Apps",
        nodes: [
          { title: "Public Website", tag: "Catalogue & Packages" },
          { title: "Customer Portal", tag: "Bookings & Visas" },
          { title: "Staff Workspace", tag: "Fulfillment & Ops" },
        ],
      },
      {
        stageNumber: "02",
        stageLabel: "API & Persistence",
        nodes: [
          { title: "Laravel API", tag: "Auth & Workflows" },
          { title: "PostgreSQL & Redis", tag: "Transactional + Cache" },
          { title: "Payment Gateway", tag: "Paystack Webhooks" },
        ],
      },
    ],
    deliverables: [
      {
        title: "Travel Catalogue & Bookings",
        description: "Structured hotel, flight, and package browsing with multi-traveller booking flows.",
      },
      {
        title: "Visa Application Pipelines",
        description: "Document collection, review checklists, and auditable status transitions.",
      },
      {
        title: "Payments & Staff Administration",
        description: "Server-verified Paystack transactions and role-gated operational consoles.",
      },
    ],
    decisions: [
      {
        challenge: "Separating booking confirmation from payment settlement and visa approval states.",
        decision: "Implemented explicit state machines for booking, payment, and visa lifecycles to prevent inconsistent records.",
      },
    ],
  },
  {
    slug: "survey-estimation-system",
    code: "03",
    title: "Survey Estimation System (SES)",
    shortTitle: "Survey Estimation System (SES)",
    category: "GIS & IoT",
    subcategory: "Hydrographic & Geospatial Estimation Software",
    statusLabel: "In Development",
    timeline: "Aug 2026 – Present",
    shortOutcome:
      "Hydrographic survey planning platform for SBES workflows, distance/time estimation, geospatial mapping, and drone mapping estimation.",
    summary:
      "Digital engineering platform developed at Eco Hydrotech Solutions Sdn. Bhd. supporting SBES survey planning, survey distance and time estimation, geospatial mapping, drone mapping estimation, and repeatable engineering calculation workflows.",
    challenge:
      "Marine survey teams spent days calculating MBES, SBES, and ADCP expedition durations and quotations across manual spreadsheets.",
    solution:
      "Engineered a Laravel 12 + MySQL 8 application with interactive Leaflet and Turf.js GIS line planning, deterministic calculation engines, and DomPDF quotation exports.",
    outcome:
      "Compresses multi-day hydrographic quotation workflows into a repeatable minutes-long web process.",
    pills: ["Laravel", "Leaflet GIS", "MySQL"],
    technologies: ["PHP 8.4", "Laravel 12", "MySQL 8.0", "Leaflet GIS", "Turf.js", "DomPDF", "Docker"],
    image: "/assets/projects/survey-estimation-system/map-planner.jpg",
    imageFit: "contain",
    screenshots: [
      {
        src: "/assets/projects/survey-estimation-system/map-planner.jpg",
        title: "Interactive GIS survey planner",
        alt: "Survey Estimation System Leaflet GIS map planner with hydrographic survey boundaries and tracklines",
        caption:
          "Interactive Leaflet and Turf.js workspace for plotting survey boundaries, tracklines, and distance estimates.",
      },
      {
        src: "/assets/projects/survey-estimation-system/report-map-preview.jpg",
        title: "Survey report map",
        alt: "Cropped hydrographic survey report preview showing the mapped boundary and tracklines",
        caption:
          "A report preview focused on the mapped survey output; project and quotation details are omitted.",
      },
      {
        src: "/assets/projects/survey-estimation-system/ses2.jpg",
        title: "Survey parameters & vessel setup",
        alt: "SES survey parameters and calculation inputs",
        caption: "Configurable hydrographic survey parameters, line spacing, and speed inputs.",
      },
      {
        src: "/assets/projects/survey-estimation-system/ses4.jpg",
        title: "Distance & duration estimation",
        alt: "SES geodesic distance and expedition duration estimator",
        caption: "Deterministic distance, line count, and operational duration calculations.",
      },
      {
        src: "/assets/projects/survey-estimation-system/ses5.jpg",
        title: "Cost & mobilization breakdown",
        alt: "SES cost and mobilization rate calculation view",
        caption: "Structured vessel, crew, equipment, and mobilization cost estimation.",
      },
      {
        src: "/assets/projects/survey-estimation-system/ses6.jpg",
        title: "Drone mapping estimation",
        alt: "SES drone mapping estimation workspace",
        caption: "Geospatial flight planning and coverage estimation for aerial drone surveys.",
      },
      {
        src: "/assets/projects/survey-estimation-system/ses7.jpg",
        title: "Project archive & revisions",
        alt: "SES saved projects and estimate revision history",
        caption: "Normalized archive of past survey estimates and rate-card comparisons.",
      },
      {
        src: "/assets/projects/survey-estimation-system/ses8.jpg",
        title: "Export & reporting summary",
        alt: "SES quotation and report export screen",
        caption: "Printable engineering calculation summary and structured export options.",
      },
    ],
    githubUrl: "https://github.com/Fagacie/survey_estimation_system",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "GIS Input",
        nodes: [
          { title: "Interactive GIS Planner", tag: "Leaflet + Turf.js" },
          { title: "Sensor Profiles", tag: "MBES / SBES / ADCP" },
        ],
      },
      {
        stageNumber: "02",
        stageLabel: "Engine",
        nodes: [
          { title: "Duration Estimator", tag: "Geodesic Distance" },
          { title: "Cost Calculator", tag: "Vessel & Crew Rates" },
        ],
      },
      {
        stageNumber: "03",
        stageLabel: "Storage",
        nodes: [
          { title: "MySQL 8 Store", tag: "3NF Schema" },
          { title: "Revision Archive", tag: "Eloquent ORM" },
        ],
      },
      {
        stageNumber: "04",
        stageLabel: "Export",
        nodes: [
          { title: "Quotation PDF", tag: "DomPDF" },
          { title: "Spreadsheet Export", tag: "Laravel Excel" },
        ],
      },
    ],
    deliverables: [
      {
        title: "Interactive GIS Line Planning",
        description: "KML imports, polyline plotting, and automatic geodesic distance calculation via Turf.js.",
      },
      {
        title: "Multi-Sensor Estimation Engine",
        description: "Modular domain formulas tailored to MBES, SBES, and ADCP marine expeditions.",
      },
      {
        title: "Automated Cost Quotations",
        description: "Deterministic vessel, fuel, crew, and mobilization totals with printable PDF reports.",
      },
      {
        title: "Normalized Expedition Archive",
        description: "Historical rate cards and project estimate comparisons stored in 3NF MySQL.",
      },
    ],
    decisions: [
      {
        challenge: "Supporting distinct MBES, SBES, and ADCP formulas without brittle conditionals.",
        decision: "Encapsulated each survey methodology into its own modular Laravel domain calculation service.",
      },
    ],
  },
  {
    slug: "psm-e-learning",
    code: "04",
    title: "PSM E-Learning Management System",
    shortTitle: "PSM E-Learning Platform",
    category: "Web & Software",
    subcategory: "Full-Stack Educational Platform",
    statusLabel: "Live",
    timeline: "Aug 2025 – Jul 2026",
    shortOutcome:
      "Role-based learning portal with Paystack checkout and QR certificates.",
    summary:
      "An end-to-end professional training and learning management platform engineered to unify learner registration, tuition verification, structured course delivery, timed assessments, and tamper-evident digital certification inside a single web application. Built as a containerized Java 17 MVC system with strict three-tier role isolation across students, instructors, and administrators, it replaces fragmented manual administration with one auditable relational workflow.",
    challenge:
      "Training providers and academic programmes frequently manage enrolment, tuition confirmation, syllabus delivery, grading, and certificate issuance across disconnected spreadsheets and manual checks. That fragmentation slows onboarding, creates role-permission gaps between staff and learners, and leaves completion certificates vulnerable to forgery without an automated verification path.",
    solution:
      "Architected a multi-tier Java 17 web application (JSP/JSTL views, HTTP Servlet controllers, and a centralized RBAC filter chain) backed by a normalized 3NF MySQL 8.0 schema and deployed in Docker on Apache Tomcat. Enrolment payments are reconciled server-side via Paystack webhooks, while completed courses automatically generate PDF certificates embedded with SHA-256 QR codes for one-scan verification.",
    outcome:
      "Deployed live at psmels.software in a reproducible Docker environment, eliminating manual enrolment and certificate checks across the full learner lifecycle. The platform earned a Consolation Prize at the PAMERKOM 2026 Final Year Project Competition and was presented as a research paper at IUP 2026 at Universiti Malaysia Terengganu.",
    pills: ["Java 17", "MySQL", "Docker"],
    technologies: ["Java 17", "JSP & Servlets", "MySQL 8.0 (3NF)", "Paystack API", "Docker", "Tomcat"],
    image: "/assets/projects/psm-e-learning/dashboard-overview.jpg",
    imageAlt:
      "Full PSM E-Learning dashboard showing navigation, progress metrics, current learning, and course shortcuts",
    imageFit: "contain",
    screenshots: [
      {
        src: "/assets/projects/psm-e-learning/dashboard-overview.jpg",
        title: "Learner dashboard",
        alt: "PSM E-Learning learner dashboard showing navigation, progress metrics, current learning, and course shortcuts",
        caption:
          "The learner dashboard with progress metrics, current learning, and quick access to enrolled courses.",
      },
      {
        src: "/assets/projects/psm-e-learning/home.jpg",
        title: "Public landing page",
        alt: "PSM E-Learning public landing page introducing the platform",
        caption:
          "The public entry point introducing the platform before sign-in.",
      },
      {
        src: "/assets/projects/psm-e-learning/course-view.jpg",
        title: "Learner course module",
        alt: "PSM E-Learning course module showing embedded training material about registration, learning, assessment, and certification",
        caption:
          "A learner module view with embedded course material and progress indicators.",
      },
      {
        src: "/assets/projects/psm-e-learning/profile-settings.jpg",
        title: "Profile settings",
        alt: "PSM E-Learning profile settings page with email, date of birth, gender, student ID, and registration number redacted",
        caption:
          "The profile form with contact details, date of birth, and student identifiers withheld from this public preview.",
      },
      {
        src: "/assets/projects/psm-e-learning/certificate-template.jpg",
        title: "Completion certificate",
        alt: "PSM E-Learning completion certificate with student ID, certificate number, and QR verification content withheld",
        caption:
          "The certificate layout, with student ID, certificate number, and QR verification content withheld.",
        fit: "contain",
      },
      {
        src: "/assets/projects/psm-e-learning/platform-features.jpg",
        title: "Platform feature overview",
        alt: "PSM E-Learning public landing page describing course management, assessments, certification, and role-based portals",
        caption:
          "A public overview of the platform's learning, assessment, payment, and certificate features.",
      },
    ],
    screenshotsNote:
      "The profile and certificate screenshots are redacted to omit contact details, date of birth, personal identifiers, and verification details.",
    liveUrl: "https://psmels.software/landing",
    liveLabel: "Launch Live Platform",
    githubUrl: "https://github.com/Fagacie/psm-elms",
    researchUrl: "/research",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Actors",
        nodes: [
          { title: "Student Portal", tag: "Enrollment & Exams" },
          { title: "Instructor Console", tag: "Syllabus & Grading" },
          { title: "Admin Console", tag: "Governance & Audits" },
        ],
      },
      {
        stageNumber: "02",
        stageLabel: "Presentation",
        nodes: [{ title: "JSP & JSTL Views", tag: "Role-Scoped UI" }],
      },
      {
        stageNumber: "03",
        stageLabel: "Services",
        nodes: [
          { title: "Servlet Controllers", tag: "Business Workflows" },
          { title: "RBAC Filter Chain", tag: "Session Guards" },
        ],
      },
      {
        stageNumber: "04",
        stageLabel: "Persistence",
        nodes: [
          { title: "MySQL 8.0", tag: "3NF ACID Store" },
          { title: "Paystack & QR PDF", tag: "SHA-256 Verified" },
        ],
      },
    ],
    deliverables: [
      {
        title: "Three-Tier RBAC Portals",
        description: "Strict session and authorization boundaries separating Student, Instructor, and Admin routes.",
      },
      {
        title: "Syllabus & Assessment Engine",
        description: "Structured course modules, timed assessments, and automated gradebook tracking.",
      },
      {
        title: "Paystack Payment Integration",
        description: "Live enrollment checkout with server-side webhook verification and digital receipts.",
      },
      {
        title: "QR-Verified PDF Certificates",
        description: "Automated completion certificates embedded with one-scan cryptographic verification codes.",
      },
    ],
    decisions: [
      {
        challenge: "Preventing unauthorized cross-role URL access between students, instructors, and admins.",
        decision: "Implemented centralized HTTP Servlet authentication and role-guard filters validating every protected request.",
      },
    ],
  },
  {
    slug: "kano-delivery-platform",
    code: "05",
    title: "Kano Delivery & Logistics Platform",
    shortTitle: "Kano Delivery Platform",
    category: "Web & Software",
    subcategory: "Multi-App Logistics & Geospatial Dispatch",
    statusLabel: "Active R&D",
    timeline: "2026 – Ongoing",
    shortOutcome:
      "Multi-app regional logistics architecture with PostGIS routing and FastAPI.",
    summary:
      "Polyglot monorepo uniting Flutter customer/rider mobile apps, a Next.js operations dashboard, NestJS + PostGIS API, and FastAPI dispatch intelligence.",
    challenge:
      "Regional merchants and couriers coordinate deliveries over scattered calls without live geospatial tracking or structured dispatch.",
    solution:
      "Architected a Docker Compose monorepo combining Flutter mobile clients, Next.js admin web, NestJS + PostgreSQL/PostGIS, Redis queues, and Python FastAPI.",
    outcome:
      "Established a modular, containerized regional logistics foundation built for Kano State.",
    pills: ["Flutter", "NestJS", "PostGIS"],
    technologies: ["Flutter", "Next.js", "NestJS", "PostgreSQL + PostGIS", "Redis", "Python FastAPI", "Docker"],
    image: null,
    githubUrl: "https://github.com/Fagacie/kano_delivery_platform",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Clients",
        nodes: [
          { title: "Customer & Rider Apps", tag: "Flutter Mobile" },
          { title: "Operations Console", tag: "Next.js Web" },
        ],
      },
      {
        stageNumber: "02",
        stageLabel: "Core API",
        nodes: [
          { title: "NestJS API", tag: "Order State Machine" },
          { title: "Redis Queues", tag: "Live Location Cache" },
        ],
      },
      {
        stageNumber: "03",
        stageLabel: "Intelligence",
        nodes: [{ title: "FastAPI Service", tag: "Dispatch & ETA" }],
      },
      {
        stageNumber: "04",
        stageLabel: "Spatial DB",
        nodes: [{ title: "PostgreSQL + PostGIS", tag: "Geospatial Indexing" }],
      },
    ],
    deliverables: [
      {
        title: "Dual Flutter Mobile Apps",
        description: "Separated customer ordering and courier dispatch mobile applications.",
      },
      {
        title: "NestJS + PostGIS Backend",
        description: "Location-aware order matching and zone indexing backed by Redis queues.",
      },
      {
        title: "FastAPI Dispatch Tier",
        description: "Dedicated Python microservice for ETA modeling and courier scoring.",
      },
    ],
    decisions: [
      {
        challenge: "Coordinating mobile, web, Node API, and Python AI services cleanly.",
        decision: "Structured a unified pnpm + Docker Compose monorepo with explicit service boundaries.",
      },
    ],
  },
  {
    slug: "pku-management",
    code: "06",
    title: "PKU Healthcare Management System",
    shortTitle: "PKU Healthcare System",
    category: "Web & Software",
    subcategory: "Clinical Operations & Billing Platform",
    statusLabel: "Completed",
    timeline: "Oct – Dec 2024",
    shortOutcome:
      "Role-gated clinical platform managing intake, scheduling, and itemized billing.",
    summary:
      "Role-gated clinical operations platform digitizing patient intake, doctor appointment queues, consultation records, and itemized medical billing.",
    challenge:
      "Paper clinic intake and disconnected spreadsheets create queue bottlenecks, privacy risks, and billing errors.",
    solution:
      "Engineered a Java MVC system (JSP, Servlets, 3NF MySQL 8.0) enforcing strict privilege separation across receptionists, physicians, and administrators.",
    outcome:
      "Delivered a complete normalized clinical workflow from patient onboarding through itemized invoicing.",
    pills: ["Java 17", "JSP & Servlets", "MySQL"],
    technologies: ["Java 17", "JSP & Servlets", "MySQL 8.0 (3NF)", "JSTL", "Apache Tomcat"],
    image: null,
    githubUrl: "https://github.com/Fagacie/pkumanagementsystem",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Roles",
        nodes: [
          { title: "Receptionist", tag: "Intake & Queue" },
          { title: "Medical Doctor", tag: "Clinical Notes" },
          { title: "Administrator", tag: "Audits & Billing" },
        ],
      },
      {
        stageNumber: "02",
        stageLabel: "Guards",
        nodes: [{ title: "RBAC Servlet Filter", tag: "Session Isolation" }],
      },
      {
        stageNumber: "03",
        stageLabel: "Logic",
        nodes: [{ title: "Billing & Queue Engine", tag: "Java Servlets" }],
      },
      {
        stageNumber: "04",
        stageLabel: "Data",
        nodes: [{ title: "MySQL 3NF Store", tag: "ACID Integrity" }],
      },
    ],
    deliverables: [
      {
        title: "Patient Onboarding & History",
        description: "Centralized digital patient records preserving longitudinal consultation notes.",
      },
      {
        title: "Role-Gated Clinical Access",
        description: "Strict privilege boundaries separating reception intake from private physician notes.",
      },
      {
        title: "Atomic Multi-Line Billing",
        description: "Itemized consultation, procedure, and medication invoicing with price snapshots.",
      },
    ],
    decisions: [
      {
        challenge: "Preserving historical invoice accuracy when clinic service tariffs change.",
        decision: "Snapshotted unit prices directly onto invoice line items at billing time.",
      },
    ],
  },
  {
    slug: "smart-campus-iot",
    code: "07",
    title: "Smart Campus IoT Monitoring Station",
    shortTitle: "Smart Campus IoT Station",
    category: "GIS & IoT",
    subcategory: "Edge-to-Cloud Hardware Telemetry",
    statusLabel: "Live Telemetry",
    timeline: "Feb – May 2026",
    shortOutcome:
      "MicroPython sensor station and dashboard for environmental telemetry via MQTT.",
    summary:
      "Autonomous Raspberry Pi Pico W microcontroller node polling atmospheric and security sensors over I²C/GPIO and streaming live telemetry over MQTT.",
    challenge:
      "Conventional facility monitoring relies on costly proprietary hubs, limiting dense real-time sensor deployments.",
    solution:
      "Built a zero-gateway RP2040 edge node in asynchronous MicroPython interfacing AHT20, BMP280, HC-SR04, and PIR sensors with watchdog MQTT publishing.",
    outcome:
      "Streams live environmental and security metrics every 5 minutes to ThingSpeak and campus-iot.me.",
    pills: ["Pico W", "MicroPython", "MQTT"],
    technologies: ["Raspberry Pi Pico W", "MicroPython", "MQTT", "Hardware I²C & GPIO", "ThingSpeak"],
    image: "/assets/projects/smart-campus-iot/dashboard.jpg",
    imageFit: "contain",
    screenshots: [
      {
        src: "/assets/projects/smart-campus-iot/dashboard.jpg",
        title: "Telemetry dashboard",
        alt: "Smart Campus IoT monitoring dashboard displaying atmospheric and perimeter sensor metrics",
        caption:
          "Live telemetry dashboard surfacing temperature, humidity, barometric pressure, and security sensor readings.",
      },
      {
        src: "/assets/projects/smart-campus-iot/historical-trends.jpg",
        title: "Historical sensor trends",
        alt: "IoT dashboard showing historical temperature, humidity, air pressure, and water-level charts",
        caption:
          "The archived dashboard view highlights the sensor history and chart layouts.",
      },
    ],
    screenshotsNote:
      "This archived capture reports “No Data” in the API status while displaying sensor summaries and trends. It documents the interface at that moment, not a live-service check.",
    liveUrl: "https://campus-iot.me/",
    liveLabel: "Live Dashboard",
    githubUrl: "https://github.com/Fagacie/IoT-Environmental-Monitor",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Sensors",
        nodes: [
          { title: "AHT20 & BMP280", tag: "Hardware I²C" },
          { title: "PIR & HC-SR04", tag: "GPIO Interrupts" },
        ],
      },
      {
        stageNumber: "02",
        stageLabel: "Edge",
        nodes: [{ title: "Raspberry Pi Pico W", tag: "uasyncio Firmware" }],
      },
      {
        stageNumber: "03",
        stageLabel: "Transport",
        nodes: [{ title: "MQTT Client", tag: "Wi-Fi QoS-1" }],
      },
      {
        stageNumber: "04",
        stageLabel: "Cloud",
        nodes: [
          { title: "ThingSpeak DB", tag: "Time-Series" },
          { title: "Web Telemetry UI", tag: "campus-iot.me" },
        ],
      },
    ],
    deliverables: [
      {
        title: "Atmospheric Sensor Array",
        description: "Calibrated temperature, humidity, and barometric pressure over 400kHz I²C.",
      },
      {
        title: "Perimeter Security Sensing",
        description: "Ultrasonic distance ranging paired with PIR motion anomaly triggers.",
      },
      {
        title: "Watchdog MQTT Pipeline",
        description: "Direct Wi-Fi telemetry with automatic reconnect backoff and live cloud charts.",
      },
    ],
    decisions: [
      {
        challenge: "Preventing Wi-Fi dropouts from halting the microcontroller polling loop.",
        decision: "Added state-machine supervision with exponential reconnect backoff and hardware watchdog recovery.",
      },
    ],
  },
  {
    slug: "nmcim-community-website",
    code: "08",
    title: "Nigerian Muslim Community in Malaysia Website",
    shortTitle: "NMCIM Website",
    category: "Web & Software",
    subcategory: "Community Website & Content Management",
    statusLabel: "Live Website",
    timeline: "2025 – 2026",
    shortOutcome:
      "Community web platform with events, gallery, and content administration.",
    summary:
      "Responsive React and TypeScript community website presenting leadership, events, gallery, and contact information with a dedicated admin interface.",
    challenge:
      "The community needed a central, accessible online home for announcements, leadership info, and event updates.",
    solution:
      "Designed and engineered a fast React, TypeScript, Vite, and Tailwind CSS platform with public community pages and content management tools.",
    outcome:
      "Launched publicly at nmcim.vercel.app to streamline community communication and event visibility.",
    pills: ["React", "TypeScript", "Tailwind"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Framer Motion"],
    image: "/assets/projects/nmcim-community-website/homepage.jpg",
    screenshots: [
      {
        src: "/assets/projects/nmcim-community-website/homepage.jpg",
        title: "Community homepage",
        alt: "NMCIM community website homepage with mission statement, featured activities, and navigation",
        caption:
          "Public landing page introducing the Nigerian Muslim Community in Malaysia and key programmes.",
      },
      {
        src: "/assets/projects/nmcim-community-website/events-page.jpg",
        title: "Community events",
        alt: "NMCIM public events page with programme categories, search, and event cards",
        caption:
          "Public event listings with programme summaries and event details.",
      },
      {
        src: "/assets/projects/nmcim-community-website/nmcim3.jpg",
        title: "About & community leadership",
        alt: "NMCIM leadership and community mission page",
        caption: "Organizational overview, objectives, and executive committee directory.",
      },
      {
        src: "/assets/projects/nmcim-community-website/nmcim4.jpg",
        title: "Media & community gallery",
        alt: "NMCIM community photo gallery",
        caption: "Curated gallery showcasing community gatherings and programmes.",
      },
      {
        src: "/assets/projects/nmcim-community-website/nmcim5.jpg",
        title: "Contact & community portal",
        alt: "NMCIM contact and engagement section",
        caption: "Direct channels for member enquiries, RSVPs, and community announcements.",
      },
    ],
    liveUrl: "https://nmcim.vercel.app",
    liveLabel: "Visit Live Website",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Public Site",
        nodes: [{ title: "Community Pages", tag: "About, Events & Gallery" }],
      },
      {
        stageNumber: "02",
        stageLabel: "Administration",
        nodes: [{ title: "Content Manager", tag: "Events, RSVP & Media" }],
      },
    ],
    deliverables: [
      {
        title: "Community & Leadership Hub",
        description: "Public pages presenting organizational mission, leadership, and contact channels.",
      },
      {
        title: "Events & Media Gallery",
        description: "Dedicated sections showcasing community activities, announcements, and photography.",
      },
      {
        title: "Content Administration",
        description: "Administrative interface managing events, gallery uploads, RSVPs, and enquiries.",
      },
    ],
    decisions: [
      {
        challenge: "Keeping public community information fast and easy to update.",
        decision: "Structured modular React routes with a clean administrative content management flow.",
      },
    ],
  },
  {
    slug: "masakjerr",
    code: "09",
    title: "MasakJerr! Recipe Management Platform",
    shortTitle: "MasakJerr!",
    category: "Web & Software",
    subcategory: "Authenticated CRUD Web Application",
    statusLabel: "Completed",
    timeline: "2024 – 2025",
    shortOutcome:
      "Authenticated culinary sharing platform built on Java MVC and MySQL.",
    summary:
      "Authenticated recipe cookbook web application engineered with Java, JSP/Servlets, parameterized DAO persistence, and a normalized 3NF MySQL schema.",
    challenge:
      "Home cooks lose structured recipes across scattered notes without private cookbook management.",
    solution:
      "Implemented a Java MVC web application with session-scoped ownership guards and a 1:N relational recipe-ingredient MySQL database.",
    outcome:
      "Demonstrates clean MVC separation, parameterized JDBC security, and normalized relational design.",
    pills: ["Java 17", "JSP", "MySQL"],
    technologies: ["Java 17", "JSP & Servlets", "JSTL", "MySQL 8.0", "DAO Pattern", "Tomcat"],
    image: null,
    githubUrl: "https://github.com/Fagacie/masakjerr-project1",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Views",
        nodes: [{ title: "JSP Recipe UI", tag: "JSTL Templates" }],
      },
      {
        stageNumber: "02",
        stageLabel: "Persistence",
        nodes: [{ title: "Servlet & DAO Layer", tag: "MySQL 3NF" }],
      },
    ],
    deliverables: [
      {
        title: "Authenticated CRUD Workflows",
        description: "Full create, edit, categorize, and delete flows for recipes and ingredients.",
      },
      {
        title: "Scoped User Ownership",
        description: "Server-side session checks ensuring users can only modify their own recipes.",
      },
      {
        title: "Parameterized DAO Layer",
        description: "Clean JDBC PreparedStatements preventing SQL injection.",
      },
    ],
    decisions: [
      {
        challenge: "Handling variable-length ingredient lists cleanly on recipe updates.",
        decision: "Normalized ingredients into a child table updated transactionally inside the DAO layer.",
      },
    ],
  },
  {
    slug: "weatherhub",
    code: "10",
    title: "WeatherHub Live Weather Intelligence",
    shortTitle: "WeatherHub",
    category: "Web & Software",
    subcategory: "REST API & Firebase Edge App",
    statusLabel: "Live App",
    timeline: "2025",
    shortOutcome:
      "Live meteorological forecast web app with debounced search on Firebase.",
    summary:
      "Zero-framework ES6+ meteorological web application querying live weather telemetry and forecasts via REST APIs with local caching on Firebase CDN.",
    challenge:
      "Weather interfaces often suffer from layout shifts, redundant API calls, and poor offline fallback handling.",
    solution:
      "Built an async Fetch pipeline with 350ms debounced search, localStorage hydration caching, and responsive CSS Grid layouts deployed on Firebase.",
    outcome:
      "Delivers instant, resilient weather forecasts globally via Firebase Hosting.",
    pills: ["JavaScript", "REST API", "Firebase"],
    technologies: ["JavaScript (ES6+)", "REST APIs", "HTML5", "CSS Grid", "Firebase Hosting"],
    image: "/assets/projects/weatherhub/map.jpg",
    imageFit: "contain",
    screenshots: [
      {
        src: "/assets/projects/weatherhub/forecast.jpg",
        title: "Live meteorological forecast",
        alt: "WeatherHub live temperature, humidity, wind, and multi-day forecast dashboard",
        caption:
          "Real-time weather metrics, hourly conditions, and multi-day forecasts with debounced city search.",
      },
      {
        src: "/assets/projects/weatherhub/map.jpg",
        title: "Interactive weather map",
        alt: "WeatherHub live meteorological map interface",
        caption:
          "Interactive forecast and weather map interface powered by REST API queries and local caching.",
      },
    ],
    liveUrl: "https://weather-hub-9c3f8.web.app/",
    liveLabel: "Launch Live App",
    githubUrl: "https://github.com/Fagacie/Weather-Hub",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Client",
        nodes: [{ title: "Debounced Search", tag: "ES6+ Fetch" }],
      },
      {
        stageNumber: "02",
        stageLabel: "Delivery",
        nodes: [{ title: "REST API & Firebase", tag: "Edge CDN" }],
      },
    ],
    deliverables: [
      {
        title: "Live Forecast Telemetry",
        description: "Real-time temperature, humidity, wind, and multi-day forecast metrics.",
      },
      {
        title: "Debounced Search & Caching",
        description: "350ms throttling and localStorage caching for instant initial paint.",
      },
      {
        title: "Firebase Edge Hosting",
        description: "Global HTTPS static delivery with zero framework bundle overhead.",
      },
    ],
    decisions: [
      {
        challenge: "Preventing UI flicker while waiting for asynchronous weather payloads.",
        decision: "Cached the last verified payload in localStorage for instant hydration.",
      },
    ],
  },
  {
    slug: "elite-soccer-feed",
    code: "11",
    title: "Elite Soccer Feed: Editorial Sports Platform",
    shortTitle: "Elite Soccer Feed",
    category: "Web & Software",
    subcategory: "Editorial Web Design & Frontend",
    statusLabel: "Live Website",
    timeline: "2025",
    shortOutcome:
      "Responsive sports editorial platform deployed on the Vercel Edge Network.",
    summary:
      "Static-first sports editorial web layout organizing matchday headlines, fixtures, and dedicated player profile pages on Vercel Edge.",
    challenge:
      "High-density sports portals often suffer from cluttered typography and poor mobile readability.",
    solution:
      "Crafted a semantic HTML5, CSS Grid/Flexbox, and vanilla JS editorial layout with fluid responsive breakpoints deployed on Vercel.",
    outcome:
      "Delivers near-instant page loads with clear editorial hierarchy across mobile and desktop.",
    pills: ["HTML5", "CSS Grid", "Vercel"],
    technologies: ["Semantic HTML5", "CSS Grid & Flexbox", "JavaScript (ES6)", "Vercel"],
    image: null,
    liveUrl: "https://elitesoccerfeed.vercel.app/",
    liveLabel: "Visit Live Website",
    githubUrl: "https://github.com/Fagacie/ESFhomepage",
    stages: [
      {
        stageNumber: "01",
        stageLabel: "Layout",
        nodes: [{ title: "Semantic Grid System", tag: "HTML5 & CSS Grid" }],
      },
      {
        stageNumber: "02",
        stageLabel: "Edge",
        nodes: [{ title: "Vercel Network", tag: "Global CDN" }],
      },
    ],
    deliverables: [
      {
        title: "Editorial Matchday Grid",
        description: "Multi-column CSS Grid prioritizing featured stories and fixture schedules.",
      },
      {
        title: "Player Profile Pages",
        description: "Structured athlete biographies, club histories, and season statistics.",
      },
      {
        title: "Static-First Edge Delivery",
        description: "Zero-framework performance served over Vercel Edge CDN.",
      },
    ],
    decisions: [
      {
        challenge: "Adapting a dense multi-column desktop layout cleanly onto mobile screens.",
        decision: "Used progressive CSS Grid template areas so lead stories stay prominent on small viewports.",
      },
    ],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "iup-2026-appreciation",
    category: "research",
    categoryLabel: "Research & Conference Presentations",
    date: "11–12 November 2026",
    title: "Certificate of Appreciation: IUP 2026 Research Paper",
    issuer:
      "3rd International Undergraduate & Postgraduate Conference on Engineering, Technology & Science (IUP 2026), UMT",
    paperTitle:
      "From Registration to Certification: Design and Implementation of an Integrated E-Learning Platform for Professional Training",
    description:
      "Jointly awarded with Prof. Ts. Dr. Muhammad Suzuri Hitam in recognition of the research paper presented at IUP 2026.",
    preview: null,
    file: "/assets/certificates/article_author_certificate_IUP.pdf",
    certRoute: "/cert/iup-appreciation",
  },
  {
    id: "iup-2026-presenter",
    category: "research",
    categoryLabel: "Research & Conference Presentations",
    date: "11–12 November 2026",
    title: "Certificate of Participation: IUP 2026 Presenter",
    issuer:
      "3rd International Undergraduate & Postgraduate Conference on Engineering, Technology & Science (IUP 2026), UMT",
    description:
      "Recognising participation as a Presenter at the 3rd International Undergraduate and Postgraduate Conference on Engineering, Technology and Science.",
    preview: null,
    file: "/assets/certificates/presenter_IUP.pdf",
    certRoute: "/cert/iup-presenter",
  },
  {
    id: "pamerkom-2026-consolation",
    category: "competition",
    categoryLabel: "Competitions & Awards",
    date: "2 July 2026",
    title: "Consolation Prize, PAMERKOM 2026 Final Year Project Competition",
    issuer:
      "Universiti Malaysia Terengganu (in conjunction with Cisco Country Digital Acceleration Program CDA-UMT)",
    description:
      "Awarded Consolation Prize in the PAMERKOM 2026 Final Year Project Competition for the PSM E-Learning System.",
    preview: "/assets/certificates/consolation-prize-preview.jpg",
    file: "/assets/certificates/consolation-prize.pdf",
    certRoute: "/cert/pamerkom-consolation",
  },
  {
    id: "pamerkom-2026-participation",
    category: "competition",
    categoryLabel: "Competitions & Awards",
    date: "2 July 2026",
    title: "Certificate of Participation: PAMERKOM 2026 Final Year Project Exhibition",
    issuer: "Faculty of Computer Science & Mathematics, Universiti Malaysia Terengganu",
    description:
      "Recognising active participation and exhibition of the PSM E-Learning System at PAMERKOM 2026 (Pameran Projek Ilmiah Tahun Akhir, PITA).",
    preview: null,
    file: "/assets/certificates/pamerkom-2026.pdf",
    certRoute: "/cert/pamerkom-participation",
  },
  {
    id: "deans-sem4",
    category: "academic",
    categoryLabel: "Academic Recognition",
    date: "Semester II · 2024/2025",
    title: "Dean's Award Certificate, Semester II (2024/2025)",
    issuer: "Faculty of Computer Science & Mathematics, Universiti Malaysia Terengganu",
    description:
      "Conferred by the University Senate for outstanding academic performance in Bachelor of Computer Science (Software Engineering) with Honours.",
    preview: "/assets/certificates/dean-list-sem4.jpeg",
    file: "/assets/certificates/dean-list-sem4.jpeg",
    certRoute: "/cert/deans-sem4",
  },
  {
    id: "deans-sem3",
    category: "academic",
    categoryLabel: "Academic Recognition",
    date: "Semester I · 2024/2025",
    title: "Dean's Award Certificate, Semester I (2024/2025)",
    issuer: "Faculty of Computer Science & Mathematics, Universiti Malaysia Terengganu",
    description:
      "Conferred by the University Senate for outstanding academic performance in Bachelor of Computer Science (Software Engineering) with Honours.",
    preview: "/assets/certificates/dean-list-sem3.jpeg",
    file: "/assets/certificates/dean-list-sem3.jpeg",
    certRoute: "/cert/deans-sem3",
  },
  {
    id: "autumn-school-2025",
    category: "development",
    categoryLabel: "Professional Development",
    date: "3–6 November 2025",
    title: "International Autumn School 2025: Economic Evaluation of Health Informatics Systems",
    issuer: "Samarkand State University & University of Georgia (USA)",
    description:
      "Certificate of Participation in the international academic programme on economic evaluation methods for health informatics systems.",
    preview: "/assets/certificates/autumn-school-preview.jpg",
    file: "/assets/certificates/autumn-school.pdf",
    certRoute: "/cert/autumn-school",
  },
  {
    id: "aspire-2025",
    category: "development",
    categoryLabel: "Professional Development",
    date: "October 2025",
    title: "ASPIRE 2025 Professionalism Programme",
    issuer: "Faculty of Computer Science & Mathematics, Universiti Malaysia Terengganu",
    description:
      "Alumni Synergy for Professionalism, Impact & Readiness Enhancement focusing on career readiness and engineering communication.",
    preview: "/assets/certificates/aspire-programme.jpeg",
    file: "/assets/certificates/aspire-programme.jpeg",
    certRoute: "/cert/aspire",
  },
  {
    id: "aspire-2025-resume",
    category: "development",
    categoryLabel: "Professional Development",
    date: "11 October 2025",
    title: "Certificate of Appreciation: ASPIRE 2025 Resume Contest",
    issuer: "Faculty of Computer Science & Mathematics, Universiti Malaysia Terengganu",
    description:
      "Recognising active participation in the ASPIRE 2025 Resume Contest organised by FSKM, UMT.",
    preview: "/assets/certificates/aspire-programme-2.jpeg",
    file: "/assets/certificates/aspire-programme-2.jpeg",
    certRoute: "/cert/aspire-resume",
  },
  {
    id: "ifuture-2025",
    category: "development",
    categoryLabel: "Professional Development",
    date: "26 June 2025",
    title: "iFuture @ Universiti Malaysia Terengganu",
    issuer: "International Centre, Universiti Malaysia Terengganu",
    description:
      "Certificate of Appreciation for participating in the iFuture @ UMT student leadership and innovation programme.",
    preview: "/assets/certificates/ifuture-preview.jpg",
    file: "/assets/certificates/ifuture.pdf",
    certRoute: "/cert/ifuture",
  },
  {
    id: "nmcim-mpo",
    category: "leadership",
    categoryLabel: "Leadership & Community Service",
    date: "May 2026 – Present",
    title: "Media & Publicity Officer, NMCIM",
    issuer: "Nigerian Muslim Community in Malaysia",
    description:
      "Directing official digital communications, publicity materials, and the community web platform (nmcim.vercel.app); previously served as Treasurer (2025 – April 2026).",
    preview: null,
    file: "/assets/certificates/media-publicity-officer.pdf",
    certRoute: "/cert/nmcim",
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: "August 2026 – Present",
    role: "Software Engineering Intern",
    org: "Eco Hydrotech Solutions Sdn. Bhd.",
    detail:
      "Ongoing industrial training developing the Survey Estimation System (SES) and Eco HydroTech Training Management System (ETMS) under Assoc. Prof. Dr. Effi Helmy Ariffin (company supervisor), Dr. Siti NurFarahim Binti Shaharudin (faculty supervisor), and Dr. Nurul Hidayah Binti Mat Zaki (technical guidance).",
  },
  {
    period: "Feb 2026 – Present",
    role: "Founder & Software Engineer",
    org: "USYYTECH SOLUTIONS",
    detail:
      "Building full-stack web platforms, PHP/Laravel & Java backends, normalized 3NF databases, and connected IoT software for real-world clients.",
  },
  {
    period: "2023 – March 2027 (Expected)",
    role: "Bachelor of Computer Science (Software Engineering) with Honours",
    org: "Universiti Malaysia Terengganu (UMT)",
    detail:
      "Three-time Dean's List recipient, PAMERKOM 2026 Consolation Prize recipient, and IUP 2026 research conference presenter.",
  },
  {
    period: "2025 – Present",
    role: "Media & Publicity Officer (Former Treasurer)",
    org: "Nigerian Muslim Community in Malaysia (NMCIM)",
    detail:
      "Designed and launched nmcim.vercel.app; previously managed organizational budgets and audited financial records as Treasurer (2025 – April 2026).",
  },
] as const;
