import type { ImageMetadata } from "astro";
import home from "../assets/DrC/DrCVision/DrCVisionHome.png";
import library from "../assets/DrC/DrCVision/DrCVisionLibrary.png";
import templates from "../assets/DrC/DrCVision/DrCVisionTemplates.png";
import patientPage from "../assets/DrC/DrCVision/Patient/PatientPage.png";
import patientContext from "../assets/DrC/DrCVision/Patient/PatientContext.png";
import needsAttention from "../assets/DrC/DrCVision/Patients/NeedsAttention.png";
import navExpanded from "../assets/DrC/DrCVision/NavExpanded.png";
import navCollapsed from "../assets/DrC/DrCVision/NavCollapsed.png";
import copilotNav from "../assets/DrC/DrCinspo/Copilot/CopilotNav.png";
import copilotNavCollapsed from "../assets/DrC/DrCinspo/Copilot/CopilotNavCollapsed.png";
import copilotHome from "../assets/DrC/DrCinspo/Copilot/CopilotHome.png";
import studioHome from "../assets/DrC/DrCinspo/CopilotStudio/Home.png";
import oneDrive from "../assets/DrC/DrCinspo/Copilot/OneDriveMinimal.png";
import copilotChats from "../assets/DrC/DrCinspo/Copilot/CopilotRecentChats.png";
import heidiSession from "../assets/DrC/DrCinspo/Heidi/HeidiSessionWChatOpen.png";
import copilotLibrary from "../assets/DrC/DrCinspo/Copilot/CopilotLibrary.png";
import copilotTasks from "../assets/DrC/DrCinspo/Copilot/CopilotTasks.png";
import automations from "../assets/DrC/DrCinspo/Copilot/CopilotAutomations.png";
import automation from "../assets/DrC/DrCinspo/Copilot/CopilotAutomation.png";
import homeAudit from "../assets/DrC/Audit/Painpoints/Home.png";
import navAudit from "../assets/DrC/Audit/Painpoints/Nav.png";
import libraryAudit from "../assets/DrC/Audit/Painpoints/Library.png";
import workflowsAudit from "../assets/DrC/Audit/Painpoints/Workflows.png";
import competitorsRaw from "../assets/DrC/Audit/DrCCompetitorAnalysisRaw.png";
import competitors from "../assets/DrC/Audit/DrCCompetitorAnalysis.png";
import competitorsTable from "../assets/DrC/DrCinspo/DrCCompetitorAnalysisTable2.png";
import internalAudit from "../assets/DrC/Audit/InternalAudit.png";

interface StudyImage {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export const navigationSlides: readonly StudyImage[] = [
  {
    src: navExpanded,
    alt: "Dragon Copilot concept with expanded navigation for Home, Patients, Tasks, Library, Templates, Workflows, and chats.",
    caption:
      "Expanded global navigation brings key workflow tools and chats to the surface.",
  },
  {
    src: navCollapsed,
    alt: "Dragon Copilot concept with the global navigation collapsed into an icon rail.",
    caption: "Collapsed navigation leaves more room for the current task.",
  },
];

export const productImages = {
  home: {
    src: home,
    alt: "Dragon Copilot home concept with an Ask Dragon prompt, attention items, and a Now & Next schedule.",
  },
  library: {
    src: library,
    alt: "Dragon Copilot library concept organizing prompts and voice shortcuts into a searchable list.",
  },
  templates: {
    src: templates,
    alt: "Dragon Copilot templates concept with separate note and section templates.",
  },
  patientPage: {
    src: patientPage,
    alt: "Dragon Copilot individual patient page with patient-specific information and workflow tools.",
  },
  patientContext: {
    src: patientContext,
    alt: "Dragon Copilot patient documentation with patient-specific context.",
  },
  needsAttention: {
    src: needsAttention,
    alt: "Dragon Copilot needs-attention view highlighting patients who require the clinician's focus.",
  },
  competitorPatient: {
    src: heidiSession,
    alt: "Heidi patient session reference showing documentation, multiple navigation areas, and an open chat panel.",
  },
} satisfies Record<string, StudyImage>;

export const alignmentImages = {
  navigation: [
    {
      src: copilotNav,
      alt: "Microsoft Copilot expanded navigation with page links followed by chats.",
    },
    {
      src: copilotNavCollapsed,
      alt: "Microsoft Copilot collapsed navigation rail.",
    },
  ],
  home: [
    {
      src: studioHome,
      alt: "Copilot Studio home with chat input and actionable suggestions.",
    },
    {
      src: copilotHome,
      alt: "Microsoft Copilot home with a central chat prompt and suggestions.",
    },
  ],
  chat: [
    {
      src: oneDrive,
      alt: "OneDrive Copilot entry point with suggested prompts.",
    },
  ],
  patients: [
    {
      src: copilotChats,
      alt: "Microsoft Copilot recent chats presented as a simple list.",
    },
  ],
  tasks: [
    {
      src: copilotTasks,
      alt: "Microsoft Copilot tasks list with status and task details.",
    },
  ],
  library: [
    {
      src: copilotLibrary,
      alt: "Microsoft Copilot library with content categories above a list.",
    },
  ],
  workflows: [
    {
      src: automations,
      alt: "Microsoft Copilot automations list with suggested automations.",
    },
    {
      src: automation,
      alt: "Microsoft Copilot automation details and configuration.",
    },
  ],
} satisfies Record<string, readonly StudyImage[]>;

export const processImages = {
  home: {
    src: homeAudit,
    alt: "Annotated Dragon Copilot home audit calling out dense information and navigation concerns.",
  },
  navigation: {
    src: navAudit,
    alt: "Annotated Dragon Copilot audit showing global and patient-specific content in overlapping drawers.",
  },
  library: {
    src: libraryAudit,
    alt: "Annotated Dragon Copilot library audit identifying confusing terminology and access to global content in a patient context.",
  },
  workflows: {
    src: workflowsAudit,
    alt: "Existing Dragon Copilot workflow editor requiring individually configured steps, wait times, and template actions.",
  },
  competitorsRaw: {
    src: competitorsRaw,
    alt: "Competitive audit board comparing screens, navigation, and interaction patterns across clinical AI products.",
  },
  competitors: {
    src: competitors,
    alt: "Clinical AI competitor summary comparing focus, strengths, and weaknesses.",
  },
  competitorsTable: {
    src: competitorsTable,
    alt: "Clinical AI competitor comparison matrix showing capabilities and opportunities.",
  },
  internal: {
    src: internalAudit,
    alt: "Internal Microsoft Copilot audit board comparing navigation, home, library, chat, and workflow patterns.",
  },
} satisfies Record<string, StudyImage>;
