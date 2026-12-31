import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content.js";

// Modal that previews the resume PDF, with a Download button, before anyone downloads it.
export default function ResumeViewer({ open, onClose }) {
  const dialogRef = useRef(null);
  const [status, setStatus] = useState("checking"); // checking | ready | missing

  // Open and close the native <dialog> (gives focus trapping and Esc to close for free).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Only show the PDF if the file really exists. A dev or static host can answer a missing file with
  // the home page, so check the content type too.
  useEffect(() => {
    if (!open || !profile.resume) return;
    let cancelled = false;
    setStatus("checking");
    fetch(profile.resume, { method: "HEAD" })
      .then((r) => {
        const isPdf = (r.headers.get("content-type") || "").includes("pdf");
        if (!cancelled) setStatus(r.ok && isPdf ? "ready" : "missing");
      })
      .catch(() => !cancelled && setStatus("missing"));
    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!profile.resume) return null;

  const button =
    "rounded-lg px-3.5 py-2 text-sm font-semibold shadow-sm";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-title"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      className="m-auto h-[90vh] w-[min(960px,94vw)] overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/60"
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-4 py-3">
          <h2 id="resume-title" className="mr-auto text-base font-semibold text-ink">
            Resume · {profile.name}
          </h2>
          {status === "ready" && (
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-accent underline underline-offset-4"
            >
              Open in new tab ↗
            </a>
          )}
          {status === "ready" && (
            <a
              href={profile.resume}
              download
              className={`${button} bg-accent text-white hover:bg-sky-800`}
            >
              Download PDF ↓
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className={`${button} bg-white text-ink ring-1 ring-line hover:ring-slate-300`}
          >
            Close
          </button>
        </div>

        <div className="relative flex-1 bg-slate-100">
          {status === "ready" && (
            <iframe
              title="Resume preview"
              src={`${profile.resume}#navpanes=0&view=FitH`}
              className="h-full w-full border-0"
            />
          )}
          {status === "checking" && (
            <p className="p-8 text-center text-muted">Loading resume…</p>
          )}
          {status === "missing" && (
            <div className="p-8 text-center text-muted">
              <p className="text-lg font-semibold text-ink">Resume coming soon</p>
              <p className="mt-2">
                The PDF isn't uploaded yet. In the meantime, reach out at{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  {profile.email}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
