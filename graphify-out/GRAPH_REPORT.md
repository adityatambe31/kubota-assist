# Graph Report - kubota-assist  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 267 nodes · 476 edges · 20 communities (13 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Troubleshooting flow, handbook and tests
- Ticket drafting and shared UI
- Portal pages and chat widget
- TypeScript configuration
- Development dependencies
- shadcn component configuration
- Application dependencies
- Root layout and global styles
- Dependabot configuration
- Chat session and API types
- Legacy handbook search
- MongoDB configuration and seed utilities
- npm scripts
- Mongoose and scroll-area dependencies
- Class name utility
- Popover dependency
- Tailwind class merging
- PostCSS configuration

## God Nodes (most connected - your core abstractions)
1. `cn()` - 28 edges
2. `compilerOptions` - 19 edges
3. `TicketType` - 17 edges
4. `TicketPortal()` - 16 edges
5. `react` - 13 edges
6. `replyToSupportRequest()` - 11 edges
7. `Button()` - 11 edges
8. `next` - 11 edges
9. `SupportChat()` - 10 edges
10. `ChatBot()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `seedDatabase()` --calls--> `closeHandbookConnection()`  [EXTRACTED]
  scripts/seed-data.ts → src/lib/mongodb.ts
- `seedDatabase()` --calls--> `getHandbookCollection()`  [EXTRACTED]
  scripts/seed-data.ts → src/lib/mongodb.ts
- `start()` --calls--> `replyToSupportRequest()`  [EXTRACTED]
  scripts/test-support-flow.ts → src/lib/support-flow.ts
- `SupportChat()` --requests API--> `POST()`  [INFERRED]
  src/components/SupportChat.tsx → src/app/api/chat/route.ts
- `SupportChat()` --hands off to ticket form--> `TicketPortal()`  [INFERRED]
  src/components/SupportChat.tsx → src/app/ticket/page.tsx

## Import Cycles
- None detected.

## Communities (20 total, 7 thin omitted)

### Community 0 - "Troubleshooting flow, handbook and tests"
Cohesion: 0.06
Nodes (47): seedDatabase(), lookup(), start(), POST(), SAMPLE_ISSUES, SUPPORT_ISSUES, ITIssue, ITIssueSchema (+39 more)

### Community 1 - "Ticket drafting and shared UI"
Cohesion: 0.16
Nodes (24): react, categories, TicketPortal(), Card(), CardAction(), CardContent(), CardDescription(), CardFooter() (+16 more)

### Community 2 - "Portal pages and chat widget"
Cohesion: 0.19
Nodes (15): nextConfig, lucide-react@^0.542.0, lucide-react, next, ChatPage(), Home(), ChatBot(), Header() (+7 more)

### Community 3 - "TypeScript configuration"
Cohesion: 0.09
Nodes (23): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+15 more)

### Community 4 - "Development dependencies"
Cohesion: 0.13
Nodes (20): devDependencies, tailwindcss@^4, @tailwindcss/postcss@^4, ts-node@^10.9.2, tw-animate-css@^1.3.8, @types/node@^20, @types/react@^19, @types/react-dom@^19 (+12 more)

### Community 5 - "shadcn component configuration"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 6 - "Application dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority@^0.7.1, framer-motion@^12.23.12, mime@^4.1.0, next@^15.5.29, @radix-ui/react-select@^2.2.6, @radix-ui/react-slot@^1.2.3, react@19.1 (+11 more)

### Community 8 - "Dependabot configuration"
Cohesion: 0.14
Nodes (13): prefix, dependency-name, versions, interval, updates, commit-message, directory, ignore (+5 more)

### Community 9 - "Chat session and API types"
Cohesion: 0.27
Nodes (8): zustand@^5.0.8, zustand, ChatMessage, ChatState, storage, ChatState, useChatStore, ChatReply

### Community 10 - "Legacy handbook search"
Cohesion: 0.25
Nodes (5): @google/genai@^1.19.0, @google/genai, ai, HandbookEntry, modelConfig

### Community 11 - "MongoDB configuration and seed utilities"
Cohesion: 0.33
Nodes (4): dotenv@^17.2.2, mongodb@^6.19.0, dotenv, mongodb

### Community 12 - "npm scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, seed, start, test:support

### Community 13 - "Mongoose and scroll-area dependencies"
Cohesion: 0.33
Nodes (4): mongoose@^8.18.1, @radix-ui/react-scroll-area@^1.2.10, mongoose, @radix-ui/react-scroll-area

## Knowledge Gaps
- **10 isolated node(s):** `APPLICATION`, `EMAIL`, `HARDWARE_SOFTWARE`, `LOGIN_ISSUES`, `NETWORK` (+5 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 105 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Portal pages and chat widget` to `Troubleshooting flow, handbook and tests`, `Ticket drafting and shared UI`, `Development dependencies`, `Application dependencies`, `Root layout and global styles`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **What connects `APPLICATION`, `EMAIL`, `HARDWARE_SOFTWARE` to the rest of the system?**
  _10 weakly-connected nodes found - possible missing edges._
- **Should `Troubleshooting flow, handbook and tests` be split into smaller, more focused modules?**
  _Cohesion score 0.05683563748079877 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Ticket drafting and shared UI` to `Portal pages and chat widget`, `Development dependencies`, `Application dependencies`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `TypeScript configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `Development dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `shadcn component configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._