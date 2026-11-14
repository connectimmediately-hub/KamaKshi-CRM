export type Block = {
  id: string;
  kind:
    | "hero"
    | "text"
    | "prompt"
    | "image"
    | "video"
    | "document"
    | "button"
    | "enquiry";
  title: string;
  text: string;
  url: string;
  asset?: string;
  filename?: string;
};
export type Site = {
  id: string;
  owner_id: string;
  slug: string;
  title: string;
  tagline: string;
  accent: string;
  font: string;
  blocks: Block[];
  updated_at: string;
};
export type Publication = Omit<Site, "owner_id" | "updated_at"> & {
  published_at: string;
};
export type Thread = {
  id: string;
  site_id: string;
  customer_id: string;
  customer_name: string;
  created_at: string;
};
export type Message = {
  id: string;
  thread_id: string;
  sender_id: string;
  body: string;
  created_at: string;
};
export type Meeting = {
  id: string;
  thread_id: string;
  title: string;
  starts_at: string;
  duration_minutes: number;
  join_url: string;
  notes: string;
  status: string;
};
export function safeUrl(value: string) {
  try {
    const u = new URL(value);
    return ["https:", "http:"].includes(u.protocol) ? u.href : "";
  } catch {
    return "";
  }
}
export function newBlock(kind: Block["kind"]): Block {
  return {
    id: crypto.randomUUID(),
    kind,
    title:
      kind === "hero"
        ? "Turn a good idea into a great result"
        : kind === "prompt"
          ? "Your next useful prompt"
          : kind === "enquiry"
            ? "Let’s talk"
            : `New ${kind}`,
    text:
      kind === "prompt"
        ? "Write a clear prompt here. Add context, your goal, and the output you want."
        : "",
    url: "",
  };
}
export function template(): Block[] {
  return [
    {
      ...newBlock("hero"),
      title: "Better prompts. Clearer insights.",
      text: "Practical prompts, thoughtful guides, and ideas you can put to work.",
    },
    {
      ...newBlock("text"),
      title: "Make room for your next idea",
      text: "Explore a growing collection of prompts and insights. Start with a useful question, adapt it to your work, and share what you discover.",
    },
    {
      ...newBlock("prompt"),
      title: "Turn a complex topic into a learning plan",
      text: "Act as a patient tutor. Help me learn [topic] for [goal]. Ask about my experience, then create a seven-day plan with one practical exercise per day.",
    },
    {
      ...newBlock("enquiry"),
      title: "Have a question or a project in mind?",
      text: "Leave your details or open the customer room to chat and arrange a meeting.",
    },
  ];
}
export const fileTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "video/mp4",
  "video/webm",
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain",
];
