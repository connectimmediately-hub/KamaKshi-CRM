"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import {
  Block,
  Site,
  Thread,
  fileTypes,
  newBlock,
  template,
} from "@/lib/studio";
import SiteCanvas from "./SiteCanvas";
import Conversation from "./Conversation";
type Asset = { name: string; path: string };
type Tab = "websites" | "media" | "inbox";
const kinds: Block["kind"][] = [
  "hero",
  "text",
  "prompt",
  "image",
  "video",
  "document",
  "button",
  "enquiry",
];
export default function Studio({
  userId,
  email,
}: {
  userId: string;
  email: string;
}) {
  const sb = createClient();
  const [tab, setTab] = useState<Tab>("websites"),
    [sites, setSites] = useState<Site[]>([]),
    [site, setSite] = useState<Site | null>(null),
    [published, setPublished] = useState<string[]>([]),
    [blockId, setBlockId] = useState(""),
    [dirty, setDirty] = useState(false),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [uploading, setUploading] = useState(false),
    [mobile, setMobile] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [showCreate, setShowCreate] = useState(false),
    [threads, setThreads] = useState<Thread[]>([]),
    [thread, setThread] = useState<Thread | null>(null),
    [assets, setAssets] = useState<Asset[]>([]);
  const reload = useCallback(async () => {
    const [s, p, t] = await Promise.all([
      sb
        .from("crm_sites")
        .select("*")
        .order("updated_at", { ascending: false }),
      sb.from("crm_publications").select("id"),
      sb
        .from("crm_threads")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (s.error || p.error || t.error)
      setError(
        s.error?.message ||
          p.error?.message ||
          t.error?.message ||
          "Unable to load Studio.",
      );
    else {
      setSites((s.data || []) as Site[]);
      setPublished((p.data || []).map((x) => x.id));
      setThreads((t.data || []) as Thread[]);
    }
    setLoading(false);
  }, [sb]);
  const loadMedia = useCallback(async () => {
    const { data, error } = await sb.storage
      .from("crm-media")
      .list(userId, {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      });
    if (error) setError(error.message);
    else
      setAssets(
        (data || [])
          .filter((a) => a.id)
          .map((a) => ({ name: a.name, path: `${userId}/${a.name}` })),
      );
  }, [sb, userId]);
  useEffect(() => {
    void reload();
  }, [reload]);
  useEffect(() => {
    if (tab === "media") void loadMedia();
    if (tab === "inbox") {
      void reload();
      const timer = setInterval(() => void reload(), 10000);
      return () => clearInterval(timer);
    }
  }, [tab, reload, loadMedia]);
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);
  function edit(change: Partial<Site>) {
    setSite((s) => (s ? { ...s, ...change } : s));
    setDirty(true);
    setNotice("");
  }
  function editBlock(change: Partial<Block>) {
    if (site)
      edit({
        blocks: site.blocks.map((b) =>
          b.id === blockId ? { ...b, ...change } : b,
        ),
      });
  }
  function leave() {
    if (dirty && !window.confirm("Discard unsaved changes?")) return false;
    setDirty(false);
    setSite(null);
    return true;
  }
  async function save() {
    if (!site) return null;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (!/^[a-z0-9][a-z0-9-]{2,59}$/.test(site.slug))
        throw Error(
          "Use a unique address with 3–60 lowercase letters, numbers, or hyphens.",
        );
      if (!site.title.trim()) throw Error("Enter a website name.");
      const { data, error } = await sb
        .from("crm_sites")
        .update({
          slug: site.slug,
          title: site.title.trim(),
          tagline: site.tagline,
          accent: site.accent,
          font: site.font,
          blocks: site.blocks,
          updated_at: new Date().toISOString(),
        })
        .eq("id", site.id)
        .select()
        .single();
      if (error) throw error;
      setSite(data as Site);
      setDirty(false);
      setNotice(
        "Draft saved. Publish when you are ready to update the live page.",
      );
      await reload();
      return data as Site;
    } catch (e) {
      setError((e as { message: string }).message || "Unable to save");
      return null;
    } finally {
      setBusy(false);
    }
  }
  async function publish() {
    if (
      !site ||
      !confirm(
        "Publish this page? All text and attached files on it will become available to anyone with its public link.",
      )
    )
      return;
    const saved = await save();
    if (!saved) return;
    setBusy(true);
    try {
      const { error } = await sb.rpc("crm_publish", { p_site: saved.id });
      if (error) throw error;
      await reload();
      setNotice("Published! Open the live website to review it.");
    } catch (e) {
      setError((e as { message: string }).message);
    } finally {
      setBusy(false);
    }
  }
  async function upload(file: File, block?: Block) {
    setError("");
    if (!fileTypes.includes(file.type)) {
      setError("Use JPG, PNG, WebP, MP4, WebM, PDF, DOCX, PPTX, XLSX, or TXT.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError(
        "Uploads are limited to 50 MB. Use a hosted MP4 URL for larger videos.",
      );
      return;
    }
    if (
      block &&
      ((block.kind === "image" && !file.type.startsWith("image/")) ||
        (block.kind === "video" && !file.type.startsWith("video/")))
    ) {
      setError(`Choose a ${block.kind} file for this block.`);
      return;
    }
    setUploading(true);
    try {
      const name = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
      const path = `${userId}/${name}`;
      const { error } = await sb.storage
        .from("crm-media")
        .upload(path, file, { contentType: file.type, upsert: false });
      if (error) throw error;
      if (block) editBlock({ asset: path, filename: file.name, url: "" });
      setNotice(
        "Uploaded. Files stay private until attached to a published page.",
      );
      await loadMedia();
    } catch (e) {
      setError((e as { message: string }).message);
    } finally {
      setUploading(false);
    }
  }
  const current = site?.blocks.find((b) => b.id === blockId);
  return (
    <div className="studio-shell">
      <aside className="studio-sidebar">
        <Link href="/dashboard" className="studio-brand">
          <span>✳</span> KamaKshi<span className="brand-light">CRM</span>
        </Link>
        <div className="sidebar-caption">YOUR WORKSPACE</div>
        <Link className="sidebar-item" href="/dashboard">
          ▦ <span>CRM dashboard</span>
        </Link>
        {(
          [
            ["websites", "◫", "Website builder"],
            ["media", "▧", "Media library"],
            ["inbox", "◌", "Chat & meetings"],
          ] as const
        ).map(([id, icon, label]) => (
          <button
            key={id}
            className={`sidebar-item ${tab === id ? "active" : ""}`}
            onClick={() => {
              if (site && !leave()) return;
              setTab(id);
              setError("");
              setNotice("");
            }}
          >
            {icon}
            <span>{label}</span>
            {id === "inbox" && threads.length > 0 && (
              <small>{threads.length}</small>
            )}
          </button>
        ))}
        <div className="sidebar-note">
          <span>✦</span>
          <h3>Your ideas, online.</h3>
          <p>
            Build a home for your content. Keep the conversation in your CRM.
          </p>
        </div>
        <div className="sidebar-profile">
          <span className="avatar">{email.slice(0, 1).toUpperCase()}</span>
          <div>
            <strong>Your workspace</strong>
            <small>{email}</small>
          </div>
        </div>
      </aside>
      <div className="studio-main">
        <header className="studio-topbar">
          <span>
            Workspace <span className="muted">/</span>{" "}
            <strong>
              {tab === "websites"
                ? "Website builder"
                : tab === "media"
                  ? "Media library"
                  : "Chat & meetings"}
            </strong>
          </span>
          <Link href="/dashboard" className="studio-text">
            Back to CRM ↗
          </Link>
        </header>
        <div className="studio-body">
          {error && (
            <div className="studio-error" role="alert">
              <strong>Something needs attention</strong>
              <p>{error}</p>
              {/does not exist|schema cache|relation/.test(error) && (
                <p>
                  Run supabase/website-builder.sql in your Supabase SQL Editor
                  first.
                </p>
              )}
            </div>
          )}
          {notice && (
            <div role="status" className="studio-notice">
              ✓ {notice}
            </div>
          )}
          {tab === "websites" && !site && (
            <>
              <div className="studio-page-title">
                <div>
                  <div className="eyebrow">CREATE · CONNECT · GROW</div>
                  <h1>A home for your ideas.</h1>
                  <p>Beautiful websites. Useful content. Real conversations.</p>
                </div>
                <button
                  className="studio-primary"
                  onClick={() => setShowCreate(true)}
                >
                  + Create website
                </button>
              </div>
              <section className="studio-welcome">
                <div>
                  <span className="studio-pill">
                    BUILT FOR YOUR NEXT CHAPTER
                  </span>
                  <h2>
                    From a blank page
                    <br />
                    to your next big thing.
                  </h2>
                  <p>
                    Start with Prompts with Insights, make it yours,
                    <br />
                    and publish directly from your CRM.
                  </p>
                  <button
                    className="studio-primary"
                    onClick={() => setShowCreate(true)}
                  >
                    Build your website ↗
                  </button>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="art-window">
                    <div>
                      ● ● ● <span>prompts & insights</span>
                    </div>
                    <h3>
                      Small prompts.
                      <br />
                      Big possibilities.
                    </h3>
                    <p>A place for ideas that move you forward.</p>
                    <span className="art-line" />
                    <span className="art-line short" />
                    <b>✳</b>
                  </div>
                  <span className="floating-tag">✦ Made by you</span>
                </div>
              </section>
              <div className="section-title">
                <h2>
                  Your websites <span>{sites.length}</span>
                </h2>
                <p>Drafts stay private until you publish.</p>
              </div>
              {loading ? (
                <p>Loading your workspace…</p>
              ) : sites.length === 0 ? (
                <div className="studio-empty">
                  <h3>Your first website starts here.</h3>
                  <p>
                    Create a site to start adding pages, prompts, and media.
                  </p>
                  <button
                    className="studio-outline"
                    onClick={() => setShowCreate(true)}
                  >
                    + Create your first website
                  </button>
                </div>
              ) : (
                <div className="website-grid">
                  {sites.map((s) => (
                    <article className="website-card" key={s.id}>
                      <div
                        className="website-thumbnail"
                        style={{ background: s.accent + "15" }}
                      >
                        <div className="mini-nav">
                          {s.title}
                          <span>↗</span>
                        </div>
                        <h3>
                          {s.blocks.find((b) => b.kind === "hero")?.title ||
                            s.title}
                        </h3>
                        <div className="mini-line" />
                        <div
                          className="mini-button"
                          style={{ background: s.accent }}
                        />
                      </div>
                      <div className="website-card-info">
                        <span
                          className={`studio-pill ${published.includes(s.id) ? "live" : ""}`}
                        >
                          {published.includes(s.id) ? "● Published" : "○ Draft"}
                        </span>
                        <h3>{s.title}</h3>
                        <p>/sites/{s.slug}</p>
                        <div className="website-card-actions">
                          <button
                            className="studio-outline"
                            onClick={() => {
                              setSite(s);
                              setBlockId(s.blocks[0]?.id || "");
                              setDirty(false);
                            }}
                          >
                            Edit website →
                          </button>
                          {published.includes(s.id) && (
                            <a
                              href={`/sites/${s.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${s.title}`}
                            >
                              ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
          {showCreate && (
            <div className="studio-modal-backdrop">
              <form
                className="studio-modal"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setBusy(true);
                  setError("");
                  const d = new FormData(e.currentTarget);
                  try {
                    const blocks =
                      d.get("template") === "prompts"
                        ? template()
                        : [
                            newBlock("hero"),
                            newBlock("text"),
                            newBlock("enquiry"),
                          ];
                    const { data, error } = await sb
                      .from("crm_sites")
                      .insert({
                        owner_id: userId,
                        title: String(d.get("title")).trim(),
                        slug: String(d.get("slug")).trim(),
                        tagline: "Ideas worth putting to work",
                        accent: "#0f766e",
                        font: "sans",
                        blocks,
                      })
                      .select()
                      .single();
                    if (error) throw error;
                    setShowCreate(false);
                    setSite(data as Site);
                    setBlockId(blocks[0].id);
                    await reload();
                  } catch (e) {
                    setError((e as { message: string }).message);
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <div className="section-title">
                  <h2>Create your website</h2>
                  <button
                    type="button"
                    className="studio-text"
                    onClick={() => setShowCreate(false)}
                  >
                    Close ✕
                  </button>
                </div>
                <label>
                  Website name
                  <input
                    name="title"
                    defaultValue="Prompts with Insights"
                    maxLength={150}
                    required
                  />
                </label>
                <label>
                  Website address
                  <input
                    name="slug"
                    placeholder="prompts-with-insights"
                    pattern="[a-z0-9][a-z0-9-]{2,59}"
                    maxLength={60}
                    required
                  />
                </label>
                <p className="muted">
                  Your site will be published at /sites/your-address. Use
                  lowercase letters, numbers, and hyphens.
                </p>
                <label>
                  Starting template
                  <select name="template">
                    <option value="prompts">Prompts with Insights</option>
                    <option value="blank">Simple business website</option>
                  </select>
                </label>
                <button className="studio-primary" disabled={busy}>
                  {busy ? "Creating…" : "Create draft ↗"}
                </button>
                {error && (
                  <p className="studio-error" role="alert">
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}
          {tab === "websites" && site && (
            <>
              <div className="editor-heading">
                <div>
                  <button className="studio-text" onClick={leave}>
                    ← All websites
                  </button>
                  <h1>{site.title}</h1>
                  <p>
                    {dirty ? "Unsaved changes" : "Draft saved"} ·{" "}
                    {published.includes(site.id)
                      ? "Live version available"
                      : "Not published yet"}
                  </p>
                </div>
                <div className="editor-actions">
                  {published.includes(site.id) && (
                    <a
                      className="studio-outline"
                      href={`/sites/${site.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live ↗
                    </a>
                  )}
                  <button
                    className="studio-outline"
                    disabled={busy || uploading}
                    onClick={() => void save()}
                  >
                    Save draft
                  </button>
                  <button
                    className="studio-primary"
                    disabled={busy || uploading}
                    onClick={() => void publish()}
                  >
                    {busy ? "Working…" : "Publish website ↗"}
                  </button>
                </div>
              </div>
              <div className="editor-layout">
                <aside className="editor-controls">
                  <fieldset disabled={busy || uploading}>
                    <h3>Website settings</h3>
                    <label>
                      Name
                      <input
                        value={site.title}
                        maxLength={150}
                        onChange={(e) => edit({ title: e.target.value })}
                      />
                    </label>
                    <label>
                      Address
                      <input
                        value={site.slug}
                        onChange={(e) => edit({ slug: e.target.value })}
                      />
                    </label>
                    <label>
                      Tagline
                      <input
                        value={site.tagline}
                        maxLength={200}
                        onChange={(e) => edit({ tagline: e.target.value })}
                      />
                    </label>
                    <div className="studio-two">
                      <label>
                        Accent colour
                        <input
                          type="color"
                          value={site.accent}
                          onChange={(e) => edit({ accent: e.target.value })}
                        />
                      </label>
                      <label>
                        Typography
                        <select
                          value={site.font}
                          onChange={(e) => edit({ font: e.target.value })}
                        >
                          <option value="sans">Modern sans</option>
                          <option value="serif">Editorial serif</option>
                        </select>
                      </label>
                    </div>
                    <div className="section-title">
                      <h3>Page sections</h3>
                      <small>{site.blocks.length}/100</small>
                    </div>
                    <div className="block-list">
                      {site.blocks.map((b, i) => (
                        <div
                          key={b.id}
                          className={`block-row ${b.id === blockId ? "selected" : ""}`}
                        >
                          <button onClick={() => setBlockId(b.id)}>
                            {String(i + 1).padStart(2, "0")}{" "}
                            <span>{b.title || b.kind}</span>
                          </button>
                          <button
                            aria-label={`Move ${b.title} up`}
                            disabled={i === 0}
                            onClick={() => {
                              const blocks = [...site.blocks];
                              [blocks[i - 1], blocks[i]] = [
                                blocks[i],
                                blocks[i - 1],
                              ];
                              edit({ blocks });
                            }}
                          >
                            ↑
                          </button>
                          <button
                            aria-label={`Move ${b.title} down`}
                            disabled={i === site.blocks.length - 1}
                            onClick={() => {
                              const blocks = [...site.blocks];
                              [blocks[i + 1], blocks[i]] = [
                                blocks[i],
                                blocks[i + 1],
                              ];
                              edit({ blocks });
                            }}
                          >
                            ↓
                          </button>
                        </div>
                      ))}
                    </div>
                    <label>
                      Add section
                      <select
                        value=""
                        disabled={site.blocks.length >= 100}
                        onChange={(e) => {
                          const b = newBlock(e.target.value as Block["kind"]);
                          edit({ blocks: [...site.blocks, b] });
                          setBlockId(b.id);
                        }}
                      >
                        <option value="" disabled>
                          + Choose a section
                        </option>
                        {kinds.map((k) => (
                          <option key={k} value={k}>
                            {k.charAt(0).toUpperCase() + k.slice(1)}
                          </option>
                        ))}
                      </select>
                    </label>
                    {current && (
                      <div className="block-settings">
                        <div className="eyebrow">
                          EDIT {current.kind.toUpperCase()}
                        </div>
                        <label>
                          Heading
                          <input
                            maxLength={200}
                            value={current.title}
                            onChange={(e) =>
                              editBlock({ title: e.target.value })
                            }
                          />
                        </label>
                        {current.kind !== "button" && (
                          <label>
                            {current.kind === "image"
                              ? "Image description (alt text)"
                              : "Content"}
                            <textarea
                              rows={5}
                              maxLength={10000}
                              value={current.text}
                              onChange={(e) =>
                                editBlock({ text: e.target.value })
                              }
                            />
                          </label>
                        )}
                        {["image", "video", "document", "button"].includes(
                          current.kind,
                        ) && (
                          <label>
                            {current.kind === "video"
                              ? "Direct MP4 / WebM URL"
                              : "Link (https://)"}
                            <input
                              value={current.url}
                              placeholder="https://…"
                              onChange={(e) =>
                                editBlock({
                                  url: e.target.value,
                                  asset: undefined,
                                  filename: undefined,
                                })
                              }
                            />
                          </label>
                        )}
                        {["image", "video", "document"].includes(
                          current.kind,
                        ) && (
                          <>
                            <label className="upload-control">
                              {uploading ? "Uploading…" : "+ Upload file"}
                              <input
                                type="file"
                                disabled={uploading}
                                accept={
                                  current.kind === "image"
                                    ? "image/png,image/jpeg,image/webp"
                                    : current.kind === "video"
                                      ? "video/mp4,video/webm"
                                      : fileTypes.join(",")
                                }
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) void upload(f, current);
                                  e.target.value = "";
                                }}
                              />
                            </label>
                            <small>
                              {current.filename ||
                                "Max 50 MB. Publishing makes attached files public."}
                            </small>
                            <button
                              className="studio-text"
                              onClick={() => void loadMedia()}
                            >
                              Load media library
                            </button>
                            {assets.length > 0 && (
                              <label>
                                Use existing upload
                                <select
                                  value={current.asset || ""}
                                  onChange={(e) =>
                                    editBlock({
                                      asset: e.target.value,
                                      url: "",
                                      filename:
                                        e.target.selectedOptions[0].text,
                                    })
                                  }
                                >
                                  <option value="">Choose a file</option>
                                  {assets.map((a) => (
                                    <option key={a.path} value={a.path}>
                                      {a.name.replace(/^[0-9a-f-]{36}-/, "")}
                                    </option>
                                  ))}
                                </select>
                              </label>
                            )}
                          </>
                        )}
                        <button
                          className="studio-danger"
                          onClick={() => {
                            edit({
                              blocks: site.blocks.filter(
                                (b) => b.id !== current.id,
                              ),
                            });
                            setBlockId("");
                          }}
                        >
                          Remove section
                        </button>
                      </div>
                    )}
                    {published.includes(site.id) && (
                      <button
                        className="studio-danger"
                        disabled={busy}
                        onClick={async () => {
                          if (
                            !confirm(
                              "Take this website offline? The draft and conversations are retained.",
                            )
                          )
                            return;
                          setBusy(true);
                          const { error } = await sb.rpc("crm_unpublish", {
                            p_site: site.id,
                          });
                          if (error) setError(error.message);
                          else {
                            setNotice("Website unpublished.");
                            await reload();
                          }
                          setBusy(false);
                        }}
                      >
                        Unpublish website
                      </button>
                    )}
                  </fieldset>
                </aside>
                <section className="editor-preview">
                  <header>
                    <span>
                      <span className="preview-dot" /> LIVE DRAFT PREVIEW
                    </span>
                    <div>
                      <button
                        aria-pressed={!mobile}
                        onClick={() => setMobile(false)}
                      >
                        Desktop
                      </button>
                      <button
                        aria-pressed={mobile}
                        onClick={() => setMobile(true)}
                      >
                        Mobile
                      </button>
                    </div>
                  </header>
                  <div className={`preview-frame ${mobile ? "mobile" : ""}`}>
                    <SiteCanvas site={site} preview />
                  </div>
                </section>
              </div>
            </>
          )}
          {tab === "media" && (
            <>
              <div className="studio-page-title">
                <div>
                  <div className="eyebrow">YOUR CONTENT TOOLKIT</div>
                  <h1>A library of possibilities.</h1>
                  <p>
                    Upload videos, images, and documents. Attach them to any
                    website.
                  </p>
                </div>
                <label className="studio-primary upload-control">
                  {uploading ? "Uploading…" : "+ Upload file"}
                  <input
                    type="file"
                    accept={fileTypes.join(",")}
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void upload(f);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <div className="studio-notice">
                Files remain private until used on a published website. Maximum
                50 MB per file. Supported: JPG, PNG, WebP, MP4, WebM, PDF, DOCX,
                PPTX, XLSX, TXT.
              </div>
              <div className="media-grid">
                {assets.map((a) => (
                  <article className="media-card" key={a.path}>
                    <div className="media-icon">
                      {/\.(mp4|webm)$/i.test(a.name)
                        ? "▷"
                        : /\.(png|jpe?g|webp)$/i.test(a.name)
                          ? "▧"
                          : "▤"}
                    </div>
                    <h3>{a.name.replace(/^[0-9a-f-]{36}-/, "")}</h3>
                    <button
                      className="studio-text"
                      onClick={async () => {
                        const { data, error } = await sb.storage
                          .from("crm-media")
                          .createSignedUrl(a.path, 300);
                        if (error) setError(error.message);
                        else if (data) {
                          const a = document.createElement("a");
                          a.href = data.signedUrl;
                          a.target = "_blank";
                          a.rel = "noopener noreferrer";
                          a.click();
                        }
                      }}
                    >
                      Open file ↗
                    </button>
                  </article>
                ))}
              </div>
              {assets.length === 0 && (
                <div className="studio-empty">
                  <h3>Your content belongs here.</h3>
                  <p>Upload your first video or document to get started.</p>
                </div>
              )}
            </>
          )}
          {tab === "inbox" && (
            <>
              <div className="studio-page-title">
                <div>
                  <div className="eyebrow">KEEP THE CONVERSATION GOING</div>
                  <h1>People, not just leads.</h1>
                  <p>
                    Private customer conversations and online meeting
                    invitations, together.
                  </p>
                </div>
              </div>
              <div className="inbox-layout">
                <aside className="thread-list">
                  <h3>
                    Conversations <span>{threads.length}</span>
                  </h3>
                  {threads.length === 0 && (
                    <p className="muted">
                      Publish a website and share its customer room link.
                      Conversations appear when a customer signs in and
                      introduces themselves.
                    </p>
                  )}
                  {threads.map((t) => (
                    <button
                      key={t.id}
                      className={thread?.id === t.id ? "selected" : ""}
                      onClick={() => setThread(t)}
                    >
                      <span className="avatar">
                        {t.customer_name.slice(0, 1).toUpperCase()}
                      </span>
                      <span>
                        <strong>{t.customer_name}</strong>
                        <small>
                          {sites.find((s) => s.id === t.site_id)?.title ||
                            "Website"}
                        </small>
                      </span>
                      <span>→</span>
                    </button>
                  ))}
                </aside>
                {thread ? (
                  <Conversation
                    key={thread.id}
                    thread={thread}
                    userId={userId}
                    owner
                  />
                ) : (
                  <div className="studio-empty">
                    <div className="empty-orbit">◌</div>
                    <h2>
                      Every connection starts
                      <br />
                      with a hello.
                    </h2>
                    <p>Select a conversation to reply or schedule a meeting.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
