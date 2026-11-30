# Kubota Assist code map

Open `graph.html` in a browser. The interactive map works offline. Search for a symbol or choose a community, then select a node to see its source and neighbors.

- Search for `SupportChat()` to see how the shared chat component requests the chat API and links to the ticket form.
- Search for `replyToSupportRequest()` to explore topic matching, follow-up questions, and escalation.
- Search for `findHandbookIssues()` and `seedDatabase()` to trace MongoDB retrieval and seeding. The 36-entry starter catalog is in `src/data/support-issues.ts`.

[Graphify](https://github.com/Graphify-Labs/graphify) 0.9.123 parsed the source and configuration locally. Four route connections were added from source and marked `INFERRED`. See `GRAPH_REPORT.md` for the summary and `graph.json` for the machine-readable graph.
