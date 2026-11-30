import { TicketType } from "./types";

export const SUPPORT_PROMPTS = [
  { icon: "🔑", title: TicketType.LOGIN_ISSUES, keywords: ["login", "log in", "sign in", "work account", "password", "mfa", "authenticator"] },
  { icon: "💻", title: TicketType.HARDWARE_SOFTWARE, keywords: ["laptop", "hardware", "software", "monitor", "dock", "keyboard", "mouse", "usb", "accessories", "projector"] },
  { icon: "🌐", title: TicketType.VPN_ACCESS, keywords: ["vpn", "remote access"] },
  { icon: "📂", title: TicketType.APPLICATION, keywords: ["application", "work app", "as400", "dealerlink", "ibm notes", "onedrive", "sharepoint", "office", "microsoft 365"] },
  { icon: "📧", title: TicketType.EMAIL, keywords: ["outlook", "email", "mailbox", "calendar", "webmail"] },
  { icon: "🖨️", title: TicketType.PRINTER, keywords: ["printer", "print queue", "scanner", "printing"] },
  { icon: "📞", title: TicketType.TEAMS, keywords: ["microsoft teams", "teams", "meeting", "headset", "webcam"] },
  { icon: "🔄", title: TicketType.SYSTEM, keywords: ["windows", "computer", "pc", "disk space", "task manager"] },
  { icon: "📶", title: TicketType.NETWORK, keywords: ["wifi", "wi fi", "internet", "network", "shared drive", "ethernet", "dns"] },
  { icon: "🛡️", title: TicketType.SECURITY, keywords: ["phishing", "suspicious", "stolen device", "sign in alert", "security incident"] },
];
