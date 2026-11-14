"use client";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Meeting, Message, Thread, safeUrl } from "@/lib/studio";
export default function Conversation({
  thread,
  userId,
  owner = false,
}: {
  thread: Thread;
  userId: string;
  owner?: boolean;
}) {
  const sb = createClient();
  const [messages, setMessages] = useState<Message[]>([]),
    [meetings, setMeetings] = useState<Meeting[]>([]),
    [body, setBody] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [creating, setCreating] = useState(false),
    [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    const [m, v] = await Promise.all([
      sb
        .from("crm_messages")
        .select("*")
        .eq("thread_id", thread.id)
        .order("created_at")
        .limit(500),
      sb
        .from("crm_meetings")
        .select("*")
        .eq("thread_id", thread.id)
        .order("starts_at"),
    ]);
    if (m.error || v.error)
      setError(m.error?.message || v.error?.message || "Unable to load");
    else {
      setMessages((m.data || []) as Message[]);
      setMeetings((v.data || []) as Meeting[]);
    }
    setLoading(false);
  }, [sb, thread.id]);
  useEffect(() => {
    setMessages([]);
    setMeetings([]);
    setError("");
    setLoading(true);
    void load();
    const timer = setInterval(() => void load(), 5000);
    return () => clearInterval(timer);
  }, [load]);
  return (
    <div className="conversation">
      <header>
        <div>
          <div className="eyebrow">CUSTOMER ROOM</div>
          <h2>{owner ? thread.customer_name : "Your private conversation"}</h2>
        </div>
        <span className="studio-pill">Updates every 5 seconds</span>
      </header>
      {error && (
        <p role="alert" className="studio-error">
          {error}
        </p>
      )}
      <div className="message-list" role="log" aria-live="polite">
        {loading ? (
          <p>Loading conversation…</p>
        ) : messages.length === 0 ? (
          <div className="empty-state">
            <span>✉</span>
            <h3>Start the conversation</h3>
            <p>
              Messages here are visible only to this customer and the website
              owner.
            </p>
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`chat-bubble ${m.sender_id === userId ? "mine" : ""}`}
            >
              <small>
                {m.sender_id === userId
                  ? "You"
                  : owner
                    ? thread.customer_name
                    : "Website team"}
              </small>
              <p>{m.body}</p>
              <time>{new Date(m.created_at).toLocaleString()}</time>
            </div>
          ))
        )}
      </div>
      <form
        className="chat-compose"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!body.trim()) return;
          setBusy(true);
          setError("");
          try {
            const { error } = await sb
              .from("crm_messages")
              .insert({
                thread_id: thread.id,
                sender_id: userId,
                body: body.trim(),
              });
            if (error) throw error;
            setBody("");
            await load();
          } catch (e) {
            setError((e as { message: string }).message || "Message not sent");
          } finally {
            setBusy(false);
          }
        }}
      >
        <textarea
          aria-label="Message"
          placeholder="Write a message…"
          maxLength={4000}
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button className="studio-primary" disabled={busy || !body.trim()}>
          {busy ? "Sending…" : "Send ↗"}
        </button>
      </form>
      <div className="meeting-heading">
        <h3>Meetings</h3>
        {owner && (
          <button
            className="studio-outline"
            onClick={() => setCreating(!creating)}
          >
            + Schedule meeting
          </button>
        )}
      </div>
      {creating && (
        <form
          className="meeting-form"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const d = new FormData(form);
            const link = String(d.get("url"));
            if (!safeUrl(link).startsWith("https://")) {
              setError("Use a valid HTTPS meeting link.");
              return;
            }
            const starts = new Date(String(d.get("starts")));
            if (!Number.isFinite(starts.getTime()) || starts <= new Date()) {
              setError("Choose a future meeting time.");
              return;
            }
            setBusy(true);
            try {
              const { error } = await sb
                .from("crm_meetings")
                .insert({
                  thread_id: thread.id,
                  title: String(d.get("title")),
                  starts_at: starts.toISOString(),
                  duration_minutes: Number(d.get("duration")),
                  join_url: link,
                  notes: String(d.get("notes")),
                });
              if (error) throw error;
              setCreating(false);
              setError("");
              await load();
            } catch (e) {
              setError((e as { message: string }).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <label>
            Meeting title
            <input
              name="title"
              maxLength={150}
              required
              placeholder="Discuss your project"
            />
          </label>
          <div className="studio-two">
            <label>
              Start (your local time)
              <input type="datetime-local" name="starts" required />
            </label>
            <label>
              Duration (minutes)
              <input
                type="number"
                name="duration"
                min={5}
                max={480}
                defaultValue={30}
                required
              />
            </label>
          </div>
          <label>
            Joining link
            <input
              name="url"
              type="url"
              placeholder="https://meet.google.com/…"
              required
            />
          </label>
          <p className="muted">
            Create a room in{" "}
            <a
              href="https://meet.google.com/new"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Meet ↗
            </a>{" "}
            or your preferred meeting service, then paste its link. The customer
            sees the invitation here; no email is sent.
          </p>
          <label>
            Notes
            <textarea name="notes" maxLength={2000} />
          </label>
          <button className="studio-primary" disabled={busy}>
            Save invitation
          </button>
        </form>
      )}
      {meetings.length === 0 && (
        <p className="muted">No meetings scheduled yet.</p>
      )}
      {meetings.map((m) => (
        <div key={m.id} className="meeting-card">
          <div>
            <span className="studio-pill">{m.status}</span>
            <h4>{m.title}</h4>
            <p>
              {new Date(m.starts_at).toLocaleString()} · {m.duration_minutes}{" "}
              min
            </p>
            <small>{Intl.DateTimeFormat().resolvedOptions().timeZone}</small>
            {m.notes && <p>{m.notes}</p>}
          </div>
          <div>
            {m.status === "Scheduled" && (
              <a
                className="studio-primary"
                href={safeUrl(m.join_url)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join meeting ↗
              </a>
            )}
            {owner && m.status === "Scheduled" && (
              <button
                className="studio-text"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  const { error } = await sb
                    .from("crm_meetings")
                    .update({ status: "Cancelled" })
                    .eq("id", m.id);
                  if (error) setError(error.message);
                  else await load();
                  setBusy(false);
                }}
              >
                Cancel meeting
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
