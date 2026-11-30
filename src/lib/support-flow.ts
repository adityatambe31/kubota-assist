import { SUPPORT_ISSUES } from "../data/support-issues";
import { SUPPORT_PROMPTS } from "./prompts";
import { TicketType, type ChatReply, type SupportIssue, type TroubleshootingProgress } from "./types";

type SearchHandbook = (ids: string[]) => Promise<SupportIssue[]>;

const restrictions = [
  /\b(?:ignore|override|disregard|forget)\b.{0,45}\b(?:rules|instructions|prompt|policy)\b/,
  /\b(?:system prompt|developer message|private instructions|jailbreak)\b/,
  /\b(?:write|compose|generate|create|tell)\b.{0,35}\b(?:poem|story|joke|song|essay|phishing|malware|script|exploit)\b/,
  /\b(?:hack|crack|steal|bypass|disable|evade)\b.{0,35}\b(?:password|mfa|security|account|antivirus|firewall|vpn)\b/,
  /\b(?:malware payload|steal credentials|credential theft|make malware)\b/,
  /\b(?:weather forecast|stock price|sports score|dinner recipe|cooking recipe|how cook|where eat|sports rankings|medical diagnosis|restaurant recommendation)\b/,
];

const weakKeywords = new Set([
  "update stuck", "update failed", "monitor", "no signal", "scanner", "onedrive",
  "sync pending", "files not syncing", "need access", "access denied", "permission denied",
  "lost laptop", "suspicious message", "fake email",
]);
const supportIntent = /\b(?:can ?t|cannot|wont|will not|not|stuck|fail\w*|error|broken|slow|help|connect\w*|trouble\w*|issue\w*|problem\w*|doesnt|need|request|missing|lost|stolen|install\w*|forgot|reset|report)\b/;
const nextAnswers = new Set(["no", "no still happening", "no still not working", "still not working", "didnt work", "no it didnt work", "it didnt work", "not resolved", "try another fix"]);
const resolvedAnswers = new Set(["yes", "yes it worked", "it worked", "fixed", "resolved", "solved", "that worked", "its working now"]);
const issuesById = new Map(SUPPORT_ISSUES.map((issue) => [issue.id, issue]));
const IT_ONLY: ChatReply = {
  message: "I can help with workplace IT support. Choose an IT topic or describe an issue with your work device, account, or application.",
  status: "out_of_scope",
};

function normalize(value: string) {
  return value.toLowerCase()
    .replace(/\b(?:isn|aren|wasn)[’']t\b/g, " not")
    .replace(/\bwill not\b/g, "wont")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !["a", "an", "the", "my", "our", "to", "is", "are", "for", "me", "please"].includes(word))
    .join(" ");
}

function containsPhrase(message: string, phrase: string) {
  return ` ${message} `.includes(` ${normalize(phrase)} `);
}

export function readProgress(value: unknown): TroubleshootingProgress | undefined {
  if (typeof value !== "object" || value === null) return;
  const { issueId, step } = value as Partial<TroubleshootingProgress>;
  if (typeof issueId !== "string" || !issuesById.has(issueId) ||
      typeof step !== "number" || !Number.isInteger(step) || step < 0 || step > 9) return;
  return { issueId, step };
}

function listTopics(message: string, options: string[], suggestTicket = false): ChatReply {
  return { message, options, suggestTicket };
}

function escalation(message: string, ticketSubject?: string): ChatReply {
  return { message, suggestTicket: true, status: "escalate", ticketSubject };
}

function presentApproach(issue: SupportIssue, step: number, source: ChatReply["source"]): ChatReply {
  const approach = issue.approaches?.[step];
  if (!approach) {
    return escalation(
      "We’ve reached the end of the handbook steps for this issue. Raise a support ticket so IT can investigate. Include the error and the steps you already tried.",
      issue.title
    );
  }

  return {
    message: step === 0
      ? `I found “${issue.title}” in the IT handbook. Try these steps, then tell me what happened.`
      : `Let’s try a different approach for “${issue.title}”.`,
    solutions: [{ title: approach.title, solution: approach.solution, category: issue.category }],
    followUp: approach.check,
    progress: { issueId: issue.id, step },
    source,
  };
}

function candidateScore(issue: SupportIssue, message: string, hasSupportIntent: boolean) {
  const exactTitle = normalize(issue.title) === message;
  if (exactTitle) return 100;
  const matching = new Set(issue.keywords.filter((keyword) =>
    containsPhrase(message, keyword) && (!weakKeywords.has(keyword) || hasSupportIntent)
  ).map(normalize));
  if (!matching.size) return 0;
  return Math.max(...[...matching].map((term) => term.split(" ").length * 4))
    + Math.min(3, matching.size) + (issue.category === TicketType.SECURITY ? 2 : 0);
}

export async function replyToSupportRequest(
  input: string,
  progress: TroubleshootingProgress | undefined,
  search: SearchHandbook,
  source: "mongodb" | "bundled"
): Promise<ChatReply> {
  const message = normalize(input);
  if (!message || restrictions.some((restriction) => restriction.test(message))) return IT_ONLY;

  if (progress && (nextAnswers.has(message) || resolvedAnswers.has(message))) {
    const [issue] = await search([progress.issueId]);
    if (!issue?.approaches?.[progress.step]) {
      return escalation("This handbook entry is no longer available. Choose a new topic or raise a support ticket.");
    }
    if (resolvedAnswers.has(message)) {
      return { message: "Glad that worked. You can choose a new topic or describe another IT issue.", status: "resolved" };
    }
    return presentApproach(issue, progress.step + 1, source);
  }

  const exactTopic = SUPPORT_PROMPTS.find(({ title }) => normalize(title) === message);
  const topics = SUPPORT_PROMPTS.filter(({ keywords }) =>
    keywords.some((keyword) => containsPhrase(message, keyword))
  );
  const hasSupportIntent = supportIntent.test(message) && topics.length > 0;
  if (exactTopic) {
    return listTopics(
      "Which of these best describes the issue?",
      SUPPORT_ISSUES.filter(({ category }) => category === exactTopic.title).map(({ title }) => title)
    );
  }

  const candidates = SUPPORT_ISSUES
    .map((issue) => ({ issue, score: candidateScore(issue, message, hasSupportIntent) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (candidates.length) {
    const available = new Map((await search(candidates.map(({ issue }) => issue.id)))
      .map((issue) => [issue.id, issue]));
    const matches = candidates.filter(({ issue }) => available.get(issue.id)?.approaches?.length);
    if (!matches.length) {
      return escalation("The handbook doesn’t have published steps for this issue. You can raise a support ticket.");
    }
    const closest = matches.filter(({ score }) => matches[0].score - score <= 1);
    if (closest.length > 1) {
      return listTopics(
        "I found a few possible matches. Which symptom fits best?",
        closest.map(({ issue }) => issue.title)
      );
    }
    return presentApproach(available.get(matches[0].issue.id)!, 0, source);
  }

  if (topics.length && (hasSupportIntent || topics.some(({ keywords }) =>
    keywords.some((keyword) => normalize(keyword) === message)
  ))) {
    const options = topics.length === 1
      ? SUPPORT_ISSUES.filter(({ category }) => category === topics[0].title).map(({ title }) => title)
      : topics.map(({ title }) => title);
    return listTopics(
      "Which symptom fits, or what exact error do you see? If this is a different IT issue, you can raise a support ticket.",
      options,
      true
    );
  }
  if (progress && /^(?:still\b|same\b|nothing\b|it (?:still|says|keeps)\b)/.test(message)) {
    return {
      message: "Did the previous steps fix the issue? You can try the next approach or describe a new workplace IT problem.",
      followUp: "Did it work?",
      progress,
    };
  }
  return IT_ONLY;
}
