import localExplorerScreenshot1 from "@/assets/local_explorer.png";
import localExplorerScreenshot2 from "@/assets/local_explorer2.png";
import localExplorerPreview from "@/assets/local_explorer_preview.png";
import voiceAssistantPreviewTrial from "@/assets/AI_Voice_Assistant_preview_trial.jpg";
import voiceAssistantPreviewTrialWhite from "@/assets/AI_Voice_Assistant_preview_trial_white.png";
import voiceAssistantScreenshot from "@/assets/ai_voice_assistant_Screenshot.png";
import voiceAssistantArchitecture from "@/assets/ai_voice_assistant_system_architecture.png";
import notesHubPreview from "@/assets/NotesHub_logo_wide.png";
import notesHubPreviewBlack from "@/assets/NotesHub_logo_wide_black.png";
import notesHubScreenshot1 from "@/assets/screenshot1_NotesHub.webp";
import notesHubScreenshot2 from "@/assets/screenshot2_NotesHub.webp";
import notesHubScreenshot3 from "@/assets/screenshot3_NotesHub.webp";
import notesHubScreenshot4 from "@/assets/screenshot4_NotesHub.webp";
import nutrientTrackerVideoPoster from "@/assets/ai-nutrient-tracker-demo-poster.jpg";
import calorieTrackingAppPreview from "@/assets/calorie_tracking_app_preview.jpg";
import calorieTrackingAppScreenshot1 from "@/assets/calorie_tracking_app_screenshot_1.jpg";
import calorieTrackingAppScreenshot2 from "@/assets/calorie_tracking_app_screenshot_2.jpg";
import calorieTrackingAppScreenshot3 from "@/assets/calorie_tracking_app_screenshot_3.jpg";
import calorieTrackingAppScreenshot4 from "@/assets/calorie_tracking_app_screenshot_4.jpg";
import calorieTrackingAppScreenshot5 from "@/assets/calorie_tracking_app_screenshot_5.jpg";
import calorieTrackingAppScreenshot6 from "@/assets/calorie_tracking_app_screenshot_6.jpg";

export type ProjectStackGroup = {
  title: string;
  items: string[];
};

export type ProjectMetric = {
  label: string;
  value: string;
  note?: string;
};

export interface PortfolioProject {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  themedImage?: {
    light: string;
    dark: string;
  };
  screenshots?: string[];
  technologies: string[];
  previewMetrics?: string[];
  previewTechnologies?: string[];
  features?: string[];
  github: string;
  demo: string;
  walkthrough?: {
    src: string;
    poster: string;
    description: string;
  };
  category?: string;
  role?: string;
  team?: string;
  timeline?: string;
  status?: string;
  highlights?: string[];
  outcomes?: string[];
  fullStack?: ProjectStackGroup[];
  architectureTitle?: string;
  architectureDescription?: string;
  architectureImage?: string;
  architectureHighlights?: string[];
  hiddenFacts?: string[];
  metrics?: ProjectMetric[];
  screenshotScale?: number;
  screenshotLayout?: "desktop" | "mobile";
  previewMode?: "contain" | "cover" | "cover-top";
  previewScale?: number;
  showDetailHeroImage?: boolean;
  hiddenSections?: string[];
}

export const personalInfo = {
  name: "Mykyta Holovko",
  title:
    "UIC Computer Science Student · Web Development Intern · Backend and Applied AI",
  description:
    "I build and test mobile apps, REST APIs, and LLM-powered features. I’m looking for a Summer 2027 software engineering internship.",
  email: "golovkonikita25@gmail.com",
  phone: "+1 224-284-3342",
  location: "Chicago, IL",
};

export const skills = [
  { name: "Python", level: 90 },
  { name: "C++", level: 70 },
  { name: "HTML/CSS", level: 85 },
  { name: "Git", level: 85 },
  { name: "Docker", level: 70 },
  { name: "TensorFlow", level: 75 },
  { name: "SQL", level: 60 },
];

export const technologyGroups = [
  {
    title: "Programming",
    items: ["Python", "C++", "JavaScript", "TypeScript", "SQL", "Dart", "Kotlin"],
  },
  {
    title: "APIs & Testing",
    items: ["FastAPI", "REST APIs", "API Contracts", "Response Validation", "Automated Testing"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["React", "Flutter", "TensorFlow Lite", "Pandas", "NumPy"],
  },
  {
    title: "Data & Dev Tools",
    items: ["PostgreSQL", "MySQL", "SQLite", "Git", "CI/CD (GitHub Actions)", "Docker", "Google Cloud Run", "HTML"],
  },
];

export const about = {
  bio:
    "I’m a computer science student at the University of Illinois Chicago and a web development intern at Pace Mayo. I’ve built and tested mobile apps, REST APIs, and LLM-powered applications, from a nutrition tracker with a FastAPI backend to a desktop voice assistant. I’m looking for a Summer 2027 software engineering internship focused on backend development and applied AI.",
  experience: [
    {
      title: "Web Development Intern",
      company: "Pace Mayo",
      location: "Remote",
      period: "Nov 2026 – Present",
      description:
        "Scoped a partner API and webhook integration to sync meeting transcripts, summaries, and action items into the dashboard. I ship dashboard and website updates based on beta tester feedback.",
    },
    {
      title: "AI Trainer",
      company: "AfterQuery",
      location: "Remote",
      period: "Oct 2026 – Nov 2026",
      description:
        "Designed and submitted 61 image-based tasks to evaluate visual reasoning in multimodal models. Verified reference answers, documented measurement tolerances, compared responses with and without image analysis tools, and used tool-call logs and reviewer feedback to refine the evaluations.",
    },
    {
      title: "Seasonal Summer Worker",
      company: "Prospect Heights School District 23",
      location: "Prospect Heights, IL",
      period: "Jun 2023 – Aug 2024",
      description:
        "Set up and tested classroom computers, printers, and peripherals during summer technology refreshes.",
    },
  ],
  education: [
    {
      degree: "B.S. in Computer Science",
      school: "University of Illinois Chicago",
      period: "Expected May 2028",
      details: "GPA 3.44",
    },
    {
      degree: "A.S. in Engineering Science",
      school: "Harper College",
      period: "May 2026",
      details: "GPA 3.44 · STEM Scholar",
    },
  ],
  affiliations: [
    "Member, American Association for the Advancement of Science (AAAS)",
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Ukrainian", level: "Native" },
    { name: "Russian", level: "Native" },
  ],
  interests: ["AI", "Machine Learning", "Data Engineering", "Mobile Development", "Software Engineering", "Research"],
};

export const projects: PortfolioProject[] = [
  {
    id: 2,
    title: "AI Nutrient Tracker",
    description:
      "A Flutter nutrition tracker with a FastAPI backend that estimates calories and macros from meal photos, lets users correct portions, and updates their daily totals.",
    fullDescription:
      "I built the Flutter app and deployed its FastAPI backend to Google Cloud Run. The app creates a personalized plan during onboarding and supports photo-based and manual meal logging, portion confirmation, and edits. I added typed REST contracts, response validation, provider timeouts and retries, and logging. Unit and widget tests cover API parsing and meal logging.",
    image: calorieTrackingAppPreview,
    screenshots: [
      calorieTrackingAppScreenshot1,
      calorieTrackingAppScreenshot2,
      calorieTrackingAppScreenshot3,
      calorieTrackingAppScreenshot4,
      calorieTrackingAppScreenshot5,
      calorieTrackingAppScreenshot6,
    ],
    metrics: [
      {
        label: "Photo Analysis Latency",
        value: "5.83s",
        note: "Average across 100 test requests",
      },
    ],
    previewMetrics: ["5.83s avg photo analysis"],
    technologies: [
      "Flutter",
      "Dart",
      "Python",
      "FastAPI",
      "Material Design 3",
      "Shared Preferences",
      "Image Picker",
      "REST API Integration",
      "Widget Testing",
    ],
    previewTechnologies: [
      "Flutter",
      "Dart",
      "Python",
      "FastAPI",
      "Material Design 3",
      "Shared Preferences",
    ],
    features: [
      "Built a multi-step onboarding flow with saved draft state and persisted final nutrition targets so users can complete setup without losing progress.",
      "Implemented AI-assisted meal capture from camera and gallery input, plus a complete manual logging flow with meal type selection for flexibility.",
      "Built a custom backend flow for photo-food analysis with structured JSON output, API-key protection, and a dedicated portion-confirmation endpoint.",
      "Designed a portion confirmation step for uncertain AI results, making the overall experience more trustworthy and user-controlled.",
      "Added meal editing and deletion with proportional macro recalculation to keep calorie and nutrient totals accurate after changes.",
    ],
    highlights: [
      "Shows product thinking by supporting both AI-assisted and manual flows instead of relying on a single ideal user path.",
      "Demonstrates full-stack ownership by combining the mobile client with a purpose-built backend service for image analysis.",
      "Balances UX and reliability by adding confirmation and correction flows around AI output instead of treating model responses as always correct.",
    ],
    outcomes: [
      "Delivered a functional nutrition-tracking MVP with personalized targets, meal CRUD, AI-powered photo analysis, and backend-assisted portion confirmation.",
      "Improved usability by making the latest meal, macro progress, and daily calorie progress immediately visible from the home dashboard.",
      "Reduced friction for repeat use through draft-saving onboarding and persistent local meal history.",
      "Built a codebase that is easier to maintain and extend by separating mobile flows, meal session logic, backend contracts, configuration, and photo-analysis logic.",
    ],
    fullStack: [
      {
        title: "Mobile Application",
        items: [
          "Flutter with Material 3 UI",
          "Dart application logic",
          "Meal CRUD flows",
          "Home dashboard and onboarding experience",
        ],
      },
      {
        title: "Backend and API",
        items: [
          "Python backend service for photo-food analysis",
          "Typed REST contracts and response validation",
          "API-key protected endpoints",
          "Portion confirmation and unified error handling",
          "Google Cloud Run deployment",
        ],
      },
      {
        title: "Data and Product Logic",
        items: [
          "Personalized calorie and macro target calculations",
          "Meal session grouping with time-window classification",
          "Proportional macro recalculation on edit",
          "Local persistence with Shared Preferences",
        ],
      },
      {
        title: "Integration and Quality",
        items: [
          "Multipart image upload for meal analysis",
          "Camera and gallery input handling",
          "Runtime configuration via dart-define",
          "Unit and widget testing for core behavior",
        ],
      },
    ],
    category: "Mobile Health and Nutrition Application",
    role: "Independent developer responsible for product workflow design, Flutter implementation, backend API design, integration, persistence, and testing.",
    team: "Independent project",
    status: "Functional MVP",
    timeline: "Dec 2025 – Present",
    hiddenFacts: ["Team", "Timeline", "Status"],
    github: "https://github.com/DoLLIuk/AI_Nutrient_Tracker",
    demo: "https://dolliuk.github.io/AI_Nutrient_Tracker/",
    walkthrough: {
      src: `${import.meta.env.BASE_URL}videos/ai-nutrient-tracker-music.mp4`,
      poster: nutrientTrackerVideoPoster,
      description: "Set up a plan, log a meal from a photo, and update its portion and macros.",
    },
    previewMode: "cover-top",
    previewScale: 1.22,
    screenshotLayout: "mobile",
    showDetailHeroImage: false,
  },
  {
    id: 1,
    title: "AI Voice Assistant",
    description:
      "Desktop voice assistant with 5.35s end-to-end latency, web-aware routing, and resilient fallback behavior. Built as a practical voice product with a lean pipeline, smaller default models, and strong responsiveness on short everyday turns.",
    fullDescription:
      "I built a Python desktop voice assistant with Azure OpenAI transcription, Google speech-to-text fallback, rules-first routing, LLM responses, and text-to-speech. Audio capture, API requests, and speech playback run off the UI thread to keep the interface responsive. The assistant averaged 5.35 seconds across 100 end-to-end test requests.",
    image: voiceAssistantPreviewTrial,
    themedImage: {
      light: voiceAssistantPreviewTrialWhite,
      dark: voiceAssistantPreviewTrial,
    },
    screenshots: [voiceAssistantScreenshot],
    metrics: [
      {
        label: "End-to-End Latency",
        value: "5.35s",
        note: "Average across 100 end-to-end test requests",
      },
    ],
    previewMetrics: ["5.35s latency", "Web-aware routing"],
    technologies: [
      "Python",
      "Tkinter",
      "GitHub Models API",
      "Azure OpenAI",
      "LangChain",
      "Tavily",
      "NumPy",
      "WebRTC VAD",
      "SoundDevice",
    ],
    previewTechnologies: [
      "Python",
      "LLM Integration",
      "Prompt Engineering",
      "Desktop UI",
      "API Integration",
      "System Design",
    ],
    features: [
      "Designed an end-to-end voice pipeline for capture, transcription, reasoning, web routing, synthesis, and playback.",
      "Built a responsive desktop UI with background processing so recording, generation, and playback do not block the user experience.",
      "Added fallback logic, speech gating, and configurable runtime settings to make the MVP more stable and easier to test.",
      "Implemented grounded web routing and voice-safe response formatting for better handling of current questions and spoken output.",
    ],
    fullStack: [
      {
        title: "Application",
        items: [
          "Python 3.13",
          "Tkinter desktop UI",
          "Threaded background processing",
          "Modular architecture",
        ],
      },
      {
        title: "AI Layer",
        items: [
          "GitHub Models API",
          "Prompt design and persona logic",
          "Structured screen and speech answers",
          "Web-assisted response routing",
        ],
      },
      {
        title: "Reliability",
        items: [
          "Speech gating with WebRTC VAD",
          "Fallback transcription flow",
          "Persisted runtime settings",
          "Debug-friendly activity logging",
        ],
      },
    ],
    architectureTitle: "Voice Assistant System Architecture",
    architectureDescription:
      "The system is organized as a clean pipeline that turns raw audio into a grounded spoken response. Each stage is isolated so the product can be debugged, tested, and upgraded without rewriting the entire app.",
    architectureImage: voiceAssistantArchitecture,
    architectureHighlights: [
      "Input layer captures microphone audio and filters weak or silent input before expensive downstream processing.",
      "Speech layer routes audio through the configured STT backend and can fall back automatically for resilience.",
      "Decision layer uses GitHub Models for response generation and optionally invokes web search when the request depends on fresh external information.",
      "Output layer synthesizes speech with the selected TTS provider and plays it locally while keeping the UI responsive.",
    ],
    category: "Desktop AI Application",
    role: "Sole developer responsible for product design, Python architecture, AI integration, desktop UI, and reliability improvements.",
    team: "Independent project",
    timeline: "Apr 2026 – Jul 2026",
    status: "Stable MVP for manual testing",
    hiddenFacts: ["Team", "Timeline", "Status"],
    hiddenSections: ["highlights", "outcomes"],
    screenshotScale: 1.2,
    github: "https://github.com/DoLLIuk/Voice_assistant_Public",
    demo: "",
    previewMode: "cover",
    screenshotLayout: "desktop",
    showDetailHeroImage: false,
  },
  {
    id: 3,
    title: "NotesHub",
    description:
      "An offline Android app that classifies notes into five categories with a TensorFlow Lite model trained on 2,500 augmented, labeled examples.",
    fullDescription:
      "I built NotesHub in Kotlin and trained its note classifier in Python. I built a reproducible preprocessing pipeline and used token checks and model checksums to debug inference across the training and Android environments. Classification runs on the device.",
    image: notesHubPreview,
    themedImage: {
      light: notesHubPreview,
      dark: notesHubPreviewBlack,
    },
    screenshots: [
      notesHubScreenshot1,
      notesHubScreenshot2,
      notesHubScreenshot3,
      notesHubScreenshot4,
    ],
    technologies: [
      "Python",
      "Kotlin",
      "TensorFlow",
      "TensorFlow Lite",
      "NumPy",
      "Pandas",
      "Android SDK",
    ],
    previewMetrics: ["2,500 training examples", "5 note categories"],
    features: [
      "Custom NLP Pipeline: Trained a TensorFlow text classifier on 2,500 augmented, labeled examples.",
      "Mobile Optimization & Deployment: Converted and optimized the model with TensorFlow Lite to enable fast, private, and offline categorization directly on the device.",
      "Engineering Consistency: Designed a specialized preprocessing pipeline to ensure identical tokenization and inference results between the Python training environment and the Android (Kotlin) runtime.",
      "Technical Debugging: Solved complex cross-platform issues through token-level validation and model checksum comparisons, ensuring high reliability of the on-device model.",
    ],
    category: "Mobile ML Application",
    role: "Independent developer responsible for dataset preparation, NLP model training, TensorFlow Lite optimization, Android integration, and inference debugging.",
    timeline: "Nov 2024 – Jan 2025",
    hiddenFacts: ["Timeline"],
    github: "https://github.com/DoLLIuk/Note_Classification",
    demo: "",
    previewMode: "contain",
    screenshotLayout: "mobile",
    showDetailHeroImage: false,
  },
  {
    id: 4,
    title: "Local Explorer",
    description:
      "Native iOS app for location-based discovery and routing, built with SwiftUI and Google Maps integrations.",
    fullDescription:
      "Local Explorer is a native iOS app that helps users discover nearby points of interest with a clean, accessible SwiftUI interface. It integrates Google Maps SDK for dynamic map interactions and the Google Directions API for smart routing. The app preprocesses and parses JSON location data to ensure fast, accurate display of POIs and supports category-driven updates and smooth UI transitions.",
    image: localExplorerPreview,
    screenshots: [localExplorerScreenshot1, localExplorerScreenshot2],
    previewMetrics: ["Real-time routing", "Native iOS"],
    technologies: ["Swift", "SwiftUI", "Google Maps SDK", "Google Directions API"],
    features: [
      "Dynamic Map Interaction: Real-time discovery of nearby restaurants, hotels, and attractions using Google Maps SDK.",
      "Smart Routing: Automated route generation and distance calculation powered by the Google Directions API.",
      "Advanced Data Processing: Custom JSON parsing and transformation logic to ensure fast, accurate display of location data.",
      "Modern UI/UX: Clean, accessible SwiftUI interface with category-driven updates and smooth transitions.",
      "Tools & Setup: Implemented in Swift with Xcode; integrates Google Maps SDK and Google Directions API.",
    ],
    category: "Native iOS Application",
    role: "Developer responsible for SwiftUI interface design, map integration, routing logic, and location-data processing.",
    github: "",
    demo: "",
    previewMode: "cover-top",
    screenshotLayout: "mobile",
    showDetailHeroImage: false,
  },
];

export const socialLinks = {
  github: "https://github.com/DoLLIuk",
  linkedin: "https://www.linkedin.com/in/mykyta-holovko/",
  email: "mailto:golovkonikita25@gmail.com",
  phone: "tel:+12242843342",
};
