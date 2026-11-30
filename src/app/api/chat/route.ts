import { NextResponse } from "next/server";
import { SUPPORT_ISSUES } from "@/data/support-issues";
import { findHandbookIssues } from "@/lib/mongodb";
import { readProgress, replyToSupportRequest } from "@/lib/support-flow";
import type { ChatReply } from "@/lib/types";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 2000) {
    return NextResponse.json(
      { message: "Enter an issue description of up to 2,000 characters." },
      { status: 400 }
    );
  }

  const useMongo = Boolean(process.env.MONGODB_URI);
  try {
    return NextResponse.json(
      await replyToSupportRequest(
        message,
        readProgress(body.progress),
        useMongo
          ? findHandbookIssues
          : async (ids) => SUPPORT_ISSUES.filter(({ id }) => ids.includes(id)),
        useMongo ? "mongodb" : "bundled"
      )
    );
  } catch {
    console.error("IT handbook lookup failed.");
    return NextResponse.json<ChatReply>(
      { message: "The IT handbook is temporarily unavailable. Try again or raise a support ticket.", suggestTicket: true },
      { status: 503 }
    );
  }
}
