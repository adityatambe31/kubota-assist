"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const categories = {
  login: "Login Issue / Password Reset",
  hardware: "New Hardware/Software Request",
  vpn: "VPN/Remote Access Issues",
  application: "Application Issues",
  email: "Email/Outlook Problems",
  printer: "Printer/Peripheral Issues",
  collaboration: "Teams / Collaboration",
  network: "Wi-Fi / Network / Shared Drives",
  security: "Security / Suspicious Activity",
  incident: "Report an Incident",
  other: "Other",
};

const configuredPortal = process.env.NEXT_PUBLIC_SUPPORT_PORTAL_URL;
const portalUrl = configuredPortal?.startsWith("https://") ? configuredPortal : undefined;

export default function TicketPortal() {
  const [category, setCategory] = useState<keyof typeof categories | "">("");
  const [subject, setSubject] = useState("");
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const issue = new URLSearchParams(window.location.search).get("issue");
    if (issue) setSubject(issue.slice(0, 160));
  }, []);

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = String(fields.get("subject") ?? "").trim();
    const description = String(fields.get("description") ?? "").trim();
    if (!category || !subject || !description) {
      setFormError("Select a category and enter a subject and description.");
      return;
    }

    setFormError("");

    setCopyStatus("");
    setDraft([
      `Subject: ${subject}`,
      `Category: ${categories[category]}`,
      `Priority: ${fields.get("priority") || "Medium"}`,
      "",
      description,
    ].join("\n"));
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Draft copied.");
    } catch {
      setCopyStatus("Select and copy the draft below.");
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-orange-600">
        {/* Top Navigation Bar */}
        <div className="container mx-auto">
          <div className="h-16 px-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image
                src="/logo.jpg"
                alt="KCL Logo"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <h1 className="text-xl font-semibold text-white">
                KCL Support Center
              </h1>
            </div>
          </div>
        </div>

        {/* Sub Header with Breadcrumb */}
        <div className="bg-orange-700/50 border-t border-orange-500/30">
          <div className="container mx-auto">
            <div className="px-4 py-3">
              <div className="flex items-center space-x-2 text-sm text-orange-100">
                <Link
                  href="/"
                  className="hover:text-white transition-colors duration-200"
                >
                  Home
                </Link>
                <ChevronRight className="h-4 w-4 text-orange-300" />
                <span className="font-medium">Prepare a Support Ticket</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Page Title Section */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Prepare a Support Ticket
          </h2>
          <p className="mt-2 text-gray-600">
            Prepare a draft to share with the IT support team.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-6">
          What can we help you with?
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Ticket Form */}
          <Card>
            <CardHeader>
              <CardTitle>Ticket details</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={prepareDraft}>
                <div className="space-y-2">
                  <label htmlFor="ticket-category" className="text-sm font-medium">Category</label>
                  <Select
                    required
                    value={category}
                    onValueChange={(value) => setCategory(value as keyof typeof categories)}
                  >
                    <SelectTrigger id="ticket-category">
                      <SelectValue placeholder="Select issue category" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(categories).map(([value, label]) => (
                        <SelectItem key={value} value={value}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="ticket-subject" className="text-sm font-medium">Subject</label>
                  <Input id="ticket-subject" name="subject" placeholder="Brief description of the issue" maxLength={160} required
                    value={subject} onChange={(event) => setSubject(event.target.value)} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="ticket-description" className="text-sm font-medium">Description</label>
                  <Textarea
                    id="ticket-description"
                    name="description"
                    placeholder="Please provide detailed information about your issue"
                    rows={5}
                    maxLength={5000}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="ticket-priority" className="text-sm font-medium">Priority</label>
                  <Select name="priority" defaultValue="Medium">
                    <SelectTrigger id="ticket-priority">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Low", "Medium", "High", "Urgent"].map((priority) => (
                        <SelectItem key={priority} value={priority}>{priority}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  Prepare draft
                </Button>
                {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}
              </form>
              {draft && (
                <section className="mt-6 space-y-3 border-t pt-5" aria-label="Ticket draft">
                  <p className="text-sm text-gray-700">
                    {portalUrl
                      ? "Copy this draft and submit it in the support portal."
                      : "Copy this draft to share with your IT support team."}
                  </p>
                  <Textarea readOnly aria-label="Prepared ticket draft" rows={7} value={draft} />
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" onClick={copyDraft}>Copy draft</Button>
                    {portalUrl && (
                      <Button asChild>
                        <a href={portalUrl} target="_blank" rel="noopener noreferrer">Open support portal</a>
                      </Button>
                    )}
                  </div>
                  <p role="status" className="text-sm text-gray-700">{copyStatus}</p>
                </section>
              )}
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-medium">Common Requests</h3>
            <div className="grid gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCategory("login")}
                className="justify-start text-left h-auto py-3"
              >
                <div>
                  <div className="font-medium">
                    Login Issue / Password Reset
                  </div>
                  <div className="text-sm text-gray-500">
                    Having trouble logging into websites or systems
                  </div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCategory("hardware")}
                className="justify-start text-left h-auto py-3"
              >
                <div>
                  <div className="font-medium">
                    Request New Hardware/Software
                  </div>
                  <div className="text-sm text-gray-500">
                    For example DL/AS400 Access, monitor, Visio, Power BI etc.
                  </div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCategory("incident")}
                className="justify-start text-left h-auto py-3"
              >
                <div>
                  <div className="font-medium">Report an Incident</div>
                  <div className="text-sm text-gray-500">
                    Let us know if something isn't working properly
                  </div>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
