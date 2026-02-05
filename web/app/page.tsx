"use client";

import { useConversation } from "@elevenlabs/react";
import { useEffect, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

type LogEntry = {
  ts: string;
  label: string;
  payload?: unknown;
};

export default function HomePage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);

  const conversation = useConversation({
    onConnect: () => setStatus("connected"),
    onDisconnect: () => setStatus("disconnected"),
    onError: (err) => {
      setError(String(err));
      setStatus("error");
    },
    onMessage: (message) => {
      setLogs((prev) => [
        { ts: new Date().toISOString(), label: "message", payload: message },
        ...prev
      ]);
    }
  });

  useEffect(() => {
    return () => {
      if (conversation?.endSession) {
        conversation.endSession();
      }
    };
  }, [conversation]);

  const startSession = async () => {
    setError(null);

    // Request mic permission before starting session
    await navigator.mediaDevices.getUserMedia({ audio: true });

    const res = await fetch(`${API_BASE_URL}/api/elevenlabs/signed-url`);
    if (!res.ok) {
      throw new Error(await res.text());
    }

    const data = await res.json();
    const signedUrl = data.signed_url || data.signedUrl || data.url;
    const convId = data.conversation_id || null;

    if (!signedUrl) {
      throw new Error("No signed URL returned from API");
    }

    // If your SDK expects `url` instead of `signedUrl`, swap the key below.
    const session = await conversation.startSession({
      signedUrl,
      connectionType: "websocket",
      userId: "web-user"
    } as any);

    setConversationId(session?.conversationId || convId);
    setStatus("listening");
  };

  const endSession = async () => {
    await conversation.endSession();
    setStatus("ended");
  };

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">
          Voice Career Agent (ElevenLabs + GPT-4o)
        </h1>
        <p className="mt-2 text-slate-600">
          Private agent demo with signed URL auth.
        </p>

        <div className="mt-6 flex gap-3">
          <button
            onClick={startSession}
            className="rounded-md bg-slate-900 px-4 py-2 text-white"
          >
            Start Session
          </button>
          <button
            onClick={endSession}
            className="rounded-md border border-slate-300 px-4 py-2"
          >
            End Session
          </button>
        </div>

        <div className="mt-4 text-sm text-slate-700">
          <div>Status: {status}</div>
          <div>Conversation ID: {conversationId || "(not set)"}</div>
          {error && <div className="text-red-600">Error: {error}</div>}
        </div>

        <div className="mt-6 rounded-md border border-slate-200 bg-white p-4">
          <div className="text-sm font-medium text-slate-700">Event Log</div>
          <div className="mt-3 space-y-2 text-xs text-slate-600">
            {logs.length === 0 ? (
              <div>No events yet.</div>
            ) : (
              logs.map((log, idx) => (
                <pre
                  key={idx}
                  className="whitespace-pre-wrap rounded bg-slate-50 p-2"
                >
                  [{log.ts}] {log.label} {log.payload ? JSON.stringify(log.payload, null, 2) : ""}
                </pre>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
