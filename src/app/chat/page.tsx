import Link from "next/link";
import { SupportChat } from "@/components/SupportChat";

export default function ChatPage() {
  return (
    <main className="flex h-dvh min-h-0 flex-col bg-gray-50">
      <header className="bg-orange-600 p-4 text-white">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3">
          <h1 className="text-lg font-semibold">IT Support Assistant</h1>
          <nav className="flex gap-4 text-sm">
            <Link className="hover:underline" href="/">Home</Link>
            <Link className="hover:underline" href="/ticket">Support ticket</Link>
          </nav>
        </div>
      </header>
      <SupportChat />
    </main>
  );
}
