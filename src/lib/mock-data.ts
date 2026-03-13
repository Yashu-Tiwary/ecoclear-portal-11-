export type ApplicationStatus = 
  | "draft"
  | "submitted" 
  | "under_scrutiny" 
  | "essential_docs_sought" 
  | "referred" 
  | "mom_generated" 
  | "finalized";

export interface Application {
  id: string;
  projectName: string;
  sector: string;
  category: string;
  location: string;
  investment: string;
  description: string;
  status: ApplicationStatus;
  proponentId: string;
  proponentName: string;
  submittedAt: string;
  updatedAt: string;
  documents: Document[];
  paymentStatus: "pending" | "paid" | "failed";
  paymentTransactionId?: string;
  scrutinyOfficer?: string;
  deficiencies?: string[];
  meetingGist?: string;
  mom?: string;
  momLocked?: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
  url?: string;
}

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  under_scrutiny: "Under Scrutiny",
  essential_docs_sought: "Essential Documents Sought",
  referred: "Referred for Meeting",
  mom_generated: "MoM Generated",
  finalized: "Finalized",
};

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  submitted: "bg-info text-info-foreground",
  under_scrutiny: "bg-warning text-warning-foreground",
  essential_docs_sought: "bg-destructive text-destructive-foreground",
  referred: "bg-primary text-primary-foreground",
  mom_generated: "bg-accent text-accent-foreground",
  finalized: "bg-success text-success-foreground",
};

export const WORKFLOW_ORDER: ApplicationStatus[] = [
  "draft",
  "submitted",
  "under_scrutiny",
  "essential_docs_sought",
  "referred",
  "mom_generated",
  "finalized",
];

export const SECTORS = [
  "Mining", "Thermal Power", "River Valley", "Infrastructure",
  "Industry", "Nuclear Power", "Coastal Regulation", "Building & Construction",
];

export const CATEGORIES = [
  "Category A", "Category B1", "Category B2",
];

export const MOCK_APPLICATIONS: Application[] = [
  {
    id: "EC-2024-001",
    projectName: "Green Valley Solar Park",
    sector: "Infrastructure",
    category: "Category A",
    location: "Rajasthan, India",
    investment: "₹450 Crore",
    description: "Construction of 200MW solar power generation facility across 500 acres in Jaisalmer district.",
    status: "submitted",
    proponentId: "2",
    proponentName: "Rajesh Kumar",
    submittedAt: "2024-12-15",
    updatedAt: "2024-12-15",
    documents: [
      { id: "d1", name: "Environmental Impact Assessment.pdf", type: "PDF", size: "12.5 MB", uploadedAt: "2024-12-14" },
      { id: "d2", name: "Site Layout Plan.pdf", type: "PDF", size: "8.2 MB", uploadedAt: "2024-12-14" },
      { id: "d3", name: "Consent to Establish.pdf", type: "PDF", size: "2.1 MB", uploadedAt: "2024-12-14" },
    ],
    paymentStatus: "paid",
    paymentTransactionId: "TXN-2024-78901",
  },
  {
    id: "EC-2024-002",
    projectName: "Coastal Highway Extension",
    sector: "Infrastructure",
    category: "Category A",
    location: "Kerala, India",
    investment: "₹1,200 Crore",
    description: "Extension of NH-66 coastal highway with eco-friendly design along the Malabar coast.",
    status: "under_scrutiny",
    proponentId: "2",
    proponentName: "Rajesh Kumar",
    submittedAt: "2024-11-20",
    updatedAt: "2024-12-10",
    documents: [
      { id: "d4", name: "EIA Report.pdf", type: "PDF", size: "18.3 MB", uploadedAt: "2024-11-19" },
      { id: "d5", name: "Coastal Zone Analysis.pdf", type: "PDF", size: "5.7 MB", uploadedAt: "2024-11-19" },
    ],
    paymentStatus: "paid",
    paymentTransactionId: "TXN-2024-78234",
    scrutinyOfficer: "Dr. Priya Sharma",
  },
  {
    id: "EC-2024-003",
    projectName: "Bharat Steel Expansion",
    sector: "Industry",
    category: "Category B1",
    location: "Jharkhand, India",
    investment: "₹800 Crore",
    description: "Expansion of steel manufacturing capacity from 2 MTPA to 5 MTPA.",
    status: "referred",
    proponentId: "5",
    proponentName: "Sunita Devi",
    submittedAt: "2024-10-05",
    updatedAt: "2024-12-01",
    documents: [
      { id: "d6", name: "EIA Report.pdf", type: "PDF", size: "22.1 MB", uploadedAt: "2024-10-04" },
      { id: "d7", name: "Pollution Control Plan.pdf", type: "PDF", size: "4.8 MB", uploadedAt: "2024-10-04" },
      { id: "d8", name: "Public Hearing Report.pdf", type: "PDF", size: "9.5 MB", uploadedAt: "2024-10-04" },
    ],
    paymentStatus: "paid",
    paymentTransactionId: "TXN-2024-67123",
    scrutinyOfficer: "Dr. Priya Sharma",
    meetingGist: "Project involves expansion of existing steel plant. Key environmental concerns include air quality, water usage, and waste management. The EAC recommends conditional approval with enhanced monitoring.",
  },
  {
    id: "EC-2024-004",
    projectName: "Narmada Mining Project",
    sector: "Mining",
    category: "Category A",
    location: "Madhya Pradesh, India",
    investment: "₹350 Crore",
    description: "Limestone mining project across 150 hectares in Narmada valley region.",
    status: "essential_docs_sought",
    proponentId: "2",
    proponentName: "Rajesh Kumar",
    submittedAt: "2024-09-15",
    updatedAt: "2024-11-28",
    documents: [
      { id: "d9", name: "Mining Plan.pdf", type: "PDF", size: "6.3 MB", uploadedAt: "2024-09-14" },
    ],
    paymentStatus: "paid",
    paymentTransactionId: "TXN-2024-56789",
    scrutinyOfficer: "Dr. Priya Sharma",
    deficiencies: [
      "Environmental Impact Assessment report not submitted",
      "Forest clearance certificate required",
      "Wildlife impact study missing",
    ],
  },
  {
    id: "EC-2024-005",
    projectName: "Wind Energy Farm Phase II",
    sector: "Infrastructure",
    category: "Category B2",
    location: "Tamil Nadu, India",
    investment: "₹600 Crore",
    description: "Phase II expansion of offshore wind energy farm with 50 additional turbines.",
    status: "finalized",
    proponentId: "5",
    proponentName: "Sunita Devi",
    submittedAt: "2024-06-01",
    updatedAt: "2024-10-15",
    documents: [
      { id: "d10", name: "EIA Report.pdf", type: "PDF", size: "15.2 MB", uploadedAt: "2024-05-30" },
      { id: "d11", name: "Marine Impact Study.pdf", type: "PDF", size: "11.8 MB", uploadedAt: "2024-05-30" },
    ],
    paymentStatus: "paid",
    paymentTransactionId: "TXN-2024-45678",
    scrutinyOfficer: "Dr. Priya Sharma",
    meetingGist: "Offshore wind energy expansion reviewed. Minimal environmental impact noted. Marine life protection measures adequate.",
    mom: "Minutes of the 45th Meeting of the Expert Appraisal Committee...\n\nThe committee reviewed the proposal for Phase II expansion of the Wind Energy Farm in Tamil Nadu. After detailed deliberation, the committee grants Environmental Clearance subject to the following conditions:\n\n1. Marine biodiversity monitoring every quarter\n2. Noise impact assessment during construction\n3. Compliance report every 6 months",
    momLocked: true,
  },
  {
    id: "EC-2024-006",
    projectName: "Metro Rail Phase III",
    sector: "Infrastructure",
    category: "Category A",
    location: "Maharashtra, India",
    investment: "₹5,000 Crore",
    description: "Underground metro corridor connecting suburban areas to city center.",
    status: "draft",
    proponentId: "2",
    proponentName: "Rajesh Kumar",
    submittedAt: "",
    updatedAt: "2024-12-18",
    documents: [],
    paymentStatus: "pending",
  },
];
