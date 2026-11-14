"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Block, Publication, Site, safeUrl } from "@/lib/studio";

function Media({ block }: { block: Block }) {
  const [url, setUrl] = useState(safeUrl(block.url));
  useEffect(() => {
    let active = true;
    setUrl(safeUrl(block.url));
    if (block.asset) {
      createClient()
        .storage.from("crm-media")
        .createSignedUrl(block.asset, 3600)
        .then(({ data }) => {
          if (active) setUrl(data?.signedUrl || "");
        });
    }
    return () => {
      active = false;
    };
  }, [block.asset, block.url]);
  if (!url)
    return (
      <div className="asset-empty">
        {block.asset
          ? "Media unavailable. Check upload permissions."
          : "Add an upload or media URL in the editor."}
      </div>
    );
  if (block.kind === "image")
    return (
      <img src={url} alt={block.text || block.title} className="site-image" />
    );
  if (block.kind === "video")
    return (
      <video controls preload="metadata" src={url} className="site-image">
        Your browser does not support this video.
      </video>
    );
  return (
    <a
      className="site-button"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      Download {block.filename || block.title || "document"} ↗
    </a>
  );
}
function Enquiry({ siteId, preview }: { siteId: string; preview: boolean }) {
  const [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <form
      className="site-enquiry"
      onSubmit={async (e) => {
        e.preventDefault();
        if (preview) {
          setMessage(
            "Preview only. Publish your website to receive enquiries.",
          );
          return;
        }
        const form = e.currentTarget;
        const data = new FormData(form);
        if (data.get("website")) return;
        setBusy(true);
        try {
          const { error } = await createClient().rpc("crm_site_enquiry", {
            p_site: siteId,
            p_name: data.get("name"),
            p_email: data.get("email"),
            p_phone: data.get("phone"),
            p_consent: data.get("consent") === "on",
          });
          if (error) throw error;
          form.reset();
          setMessage("Thank you! Your enquiry has been received.");
        } catch (err) {
          setMessage(
            err instanceof Error
              ? err.message
              : (err as { message?: string }).message ||
                  "Unable to save. Please try again.",
          );
        } finally {
          setBusy(false);
        }
      }}
    >
      <label>
        Your name
        <input name="name" required maxLength={150} />
      </label>
      <div className="site-two">
        <label>
          Email
          <input name="email" type="email" maxLength={254} />
        </label>
        <label>
          Phone / WhatsApp
          <input name="phone" type="tel" maxLength={25} />
        </label>
      </div>
      <p>Provide an email or phone number so we can respond.</p>
      <label style={{ display: "none" }}>
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="check-row">
        <input type="checkbox" name="consent" required />I am 18 or older and
        agree to be contacted about this enquiry and related offers. I can
        withdraw consent by replying to a follow-up.
      </label>
      <button className="site-button" disabled={busy}>
        {busy ? "Sending…" : "Send enquiry ↗"}
      </button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
function Prompt({ block }: { block: Block }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="prompt-tile">
      <div className="eyebrow">READY TO ADAPT</div>
      <h2>{block.title}</h2>
      <p>{block.text}</p>
      <button
        className="site-button secondary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(block.text);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? "Copied ✓" : "Copy prompt ↗"}
      </button>
    </div>
  );
}
export default function SiteCanvas({
  site,
  preview = false,
}: {
  site: Site | Publication;
  preview?: boolean;
}) {
  return (
    <div
      className="site-canvas"
      style={
        {
          "--site-accent": site.accent,
          fontFamily:
            site.font === "serif" ? "Georgia, serif" : "Arial, sans-serif",
        } as React.CSSProperties
      }
    >
      <nav className="site-nav">
        <strong>{site.title}</strong>
        <a href="#site-content">Explore ↓</a>
        {!preview && (
          <Link href={`/portal/${site.slug}`}>Chat & meetings ↗</Link>
        )}
      </nav>
      <div id="site-content">
        {site.blocks.map((b) => (
          <section key={b.id} className={`site-block site-${b.kind}`}>
            {b.kind === "hero" ? (
              <>
                <div className="eyebrow">
                  {site.tagline || "A LITTLE INSPIRATION, EVERY DAY"}
                </div>
                <h1>{b.title}</h1>
                <p>{b.text}</p>
                <a className="site-button" href="#site-bottom">
                  Start a conversation ↗
                </a>
                <div className="hero-decoration" aria-hidden="true">
                  ✳
                </div>
              </>
            ) : b.kind === "prompt" ? (
              <Prompt block={b} />
            ) : b.kind === "enquiry" ? (
              <>
                <h2>{b.title}</h2>
                <p>{b.text}</p>
                <Enquiry siteId={site.id} preview={preview} />
              </>
            ) : b.kind === "button" ? (
              <a
                className="site-button"
                href={safeUrl(b.url) || undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                {b.title || "Learn more"} ↗
              </a>
            ) : (
              <>
                <h2>{b.title}</h2>
                {b.kind !== "image" && b.text && <p>{b.text}</p>}
                {["image", "video", "document"].includes(b.kind) && (
                  <Media block={b} />
                )}
              </>
            )}
          </section>
        ))}
      </div>
      <footer id="site-bottom">
        <strong>{site.title}</strong>
        <span>Built with KamaKshiCRM Studio</span>
        {!preview && (
          <Link href={`/portal/${site.slug}`}>Contact the team ↗</Link>
        )}
      </footer>
    </div>
  );
}
