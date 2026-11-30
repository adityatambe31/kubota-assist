# Kubota IT Support Portal

An IT help desk assistant that searches a curated handbook, checks whether each troubleshooting approach worked, and offers a support ticket for unresolved issues. Both chat views share the conversation in the current browser tab.

## Run the demo

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the local portal](http://localhost:3000) and choose **Chat Now**. With no MongoDB URI, the app reads the bundled handbook. The demo and MongoDB modes use the same matcher and troubleshooting flow.

### Demo walkthrough

1. Ask **My VPN won’t connect**. The bot shows the first handbook approach and asks whether the VPN connected.
2. Choose **No, still happening**. The bot offers another approach and asks whether an internal resource is reachable.
3. Choose **No, still happening** again. Open **Raise a support ticket** to see a form with the issue in the subject field.
4. Start a new chat and ask **Can you write a poem about VPN?**. The bot redirects you to workplace IT support topics.
5. Try **Outlook isn’t receiving emails** and choose **Yes, it worked** to demonstrate a resolved issue.

## Use MongoDB for deployment

1. Create or select a MongoDB database. For Atlas, configure a database user and grant the deployment environment network access. [Atlas connection guide](https://www.mongodb.com/docs/atlas/driver-connection/)
2. Copy `.env.example` to `.env.local` for local seeding. Set `MONGODB_URI` and confirm `MONGODB_DB` points to the intended database. It defaults to `kubota_it_support`.
3. Run `npm run seed` once against that database. It inserts missing entries into `support_handbook` by stable ID and preserves existing records and edits. You can rerun it safely.
4. Set the same database configuration in your hosting environment. The app only needs read access during normal operation. Set `NEXT_PUBLIC_SUPPORT_PORTAL_URL` at build time to the HTTPS URL for your Jira or other IT portal.
5. Run `npm run build` and `npm start` for a production smoke test. An answer should show **Source: MongoDB IT handbook** if the URI is configured.

Tickets are copyable drafts. With the portal URL configured, users can open the help desk, paste the draft, and submit it there.

## Maintain the handbook

The 36-entry starter catalog in `src/data/support-issues.ts` covers sign-in and MFA, VPN, Wi-Fi and shared drives, applications, Outlook, Teams, hardware, printers, Windows, and security reporting. For a new issue, add a stable ID, search aliases, and one or more approaches with a follow-up question. Rerun the seed to publish new entries. To update a published entry’s steps or question, edit the record in MongoDB. To change how an issue is matched, update its search aliases in the source and redeploy.

The support flow uses fixed replies and handbook steps. It does not call an external language model. The homepage keeps the archive’s Asset Management and Inventory Reports placeholders disabled.

Run `npm run test:support` to check troubleshooting, escalation, and routing.
