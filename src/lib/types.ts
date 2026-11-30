export interface ITIssue {
  id: string;
  title: string;
  description: string;
  solution: string[];
  keywords: string[];
  category: TicketType;
  createdAt: Date;
}

export enum TicketType {
  LOGIN_ISSUES = "Login / Password Reset Issues",
  HARDWARE_SOFTWARE = "New Laptop / Hardware / Software Requests",
  VPN_ACCESS = "VPN / Remote Access Issues",
  APPLICATION = "Application Issues",
  EMAIL = "Email / Outlook Problems",
  PRINTER = "Printer / Peripheral Issues",
  TEAMS = "Microsoft Teams / Phone Issues",
  SYSTEM = "Windows Updates / System Performance",
  NETWORK = "Wi-Fi / Network / Shared Drives",
  SECURITY = "Security / Suspicious Activity",
}

export interface TroubleshootingProgress {
  issueId: string;
  step: number;
}

export interface HandbookApproach {
  title: string;
  solution: string[];
  check: string;
}

export interface SupportIssue {
  id: string;
  title: string;
  category: TicketType;
  keywords: string[];
  approaches: HandbookApproach[];
}

export interface ChatReply {
  message: string;
  solutions?: HandbookEntry[];
  options?: string[];
  suggestTicket?: boolean;
  followUp?: string;
  progress?: TroubleshootingProgress;
  status?: "resolved" | "escalate" | "out_of_scope";
  source?: "mongodb" | "bundled";
  ticketSubject?: string;
}

export interface ChatMessage {
  role: "bot" | "user";
  content: string;
  solutions?: ITIssue[];
  ticketSuggestion?: TicketSuggestion;
}

export interface TicketSuggestion {
  suggestTicket: boolean;
  ticketType?: TicketType;
  ticketDescription?: string;
}

export interface HandbookEntry {
  title: string;
  solution: string[];
  category?: string;
}
