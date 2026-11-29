/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/site-data";

const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * A project's visual: a muted loop, else a headline readout, else the first photo, else a
 * "no signal" slot. A readout wins over a photo so a wide chart can sit in the record's
 * gallery uncropped.
 *
 * `monitor` draws it the way the side monitor shows it: black and white with scanlines.
 * The record view shows the source colour.
 */
export function ProjectMedia({ p, monitor = false }: { p: Project; monitor?: boolean }) {
  const firstImg = p.images && p.images[0];
  let inner: React.ReactNode;

  if (p.loop) {
    inner = (
      <video
        key={p.loop.src}
        className="tui-media__fill"
        style={{ background: p.loop.letterbox || "#000" }}
        src={p.loop.src}
        poster={p.loop.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={p.title + " (short muted loop)"}
      />
    );
  } else if (p.plate) {
    inner = (
      <div
        className="tui-readout"
        aria-label={p.plate.value + (p.plate.unit ? " " + p.plate.unit : "") + ", " + p.plate.caption}
      >
        <div className="tui-readout__figure">
          <span className="tui-readout__value">{p.plate.value}</span>
          {p.plate.unit && <span className="tui-readout__unit">{p.plate.unit}</span>}
        </div>
        <div className="tui-readout__caption">{p.plate.caption}</div>
      </div>
    );
  } else if (firstImg) {
    inner = <img className="tui-media__fill tui-media__fill--cover" src={firstImg.src} alt={firstImg.alt} loading="lazy" />;
  } else {
    inner = (
      <div className="tui-nosignal">
        <span>No signal</span>
        <span>{p.placeholderLabel || p.id}</span>
      </div>
    );
  }

  const isPicture = Boolean(p.loop) || (!p.plate && Boolean(firstImg));
  return (
    <div className={"tui-media" + (monitor && isPicture ? " tui-media--monitor" : "")}>
      {inner}
    </div>
  );
}

/** One line in the project list. */
export function ProjectRow({
  p,
  n,
  selected,
  onSelect,
  onOpen,
}: {
  p: Project;
  n: number;
  selected: boolean;
  onSelect: (id: string) => void;
  onOpen: (id: string) => void;
}) {
  const thumb = p.loop?.poster || p.images?.[0]?.src;
  return (
    <button
      type="button"
      id={"row-" + p.id}
      className={"tui-row" + (selected ? " tui-row--sel" : "")}
      aria-label={"Open project: " + p.title}
      aria-current={selected ? "true" : undefined}
      onMouseEnter={() => onSelect(p.id)}
      onFocus={() => onSelect(p.id)}
      onClick={() => onOpen(p.id)}
    >
      <span className="tui-row__n">{pad2(n)}</span>
      <span className="tui-row__title">{p.title}</span>
      <span className="tui-row__cat">{p.tagCategory}</span>
      <span className="tui-row__years">{p.years}</span>
      {thumb && <img className="tui-row__thumb" src={thumb} alt="" loading="lazy" />}
      <span className="tui-row__summary">{p.summary}</span>
    </button>
  );
}

/** The side monitor: what the selected line is, at a glance. Wide screens only. */
export function ProjectPreview({
  p,
  n,
  total,
  onOpen,
}: {
  p: Project;
  n: number;
  total: number;
  onOpen: (id: string) => void;
}) {
  return (
    <aside className="tui-preview" aria-label={"Selected project: " + p.title}>
      <div className="tui-preview__bar">
        <span>
          {pad2(n)}/{pad2(total)}
        </span>
        <span>{p.tag}</span>
      </div>
      <ProjectMedia p={p} monitor />
      <div className="tui-preview__body">
        <h3 className="tui-preview__title">{p.title}</h3>
        <dl className="tui-kv tui-kv--tight">
          <div>
            <dt>Role</dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt>Years</dt>
            <dd>{p.years}</dd>
          </div>
          {p.loop && p.plate && (
            <div>
              <dt>Result</dt>
              <dd>
                <b>
                  {p.plate.value}
                  {p.plate.unit ? " " + p.plate.unit : ""}
                </b>
              </dd>
            </div>
          )}
        </dl>
        <p className="tui-preview__summary">{p.summary}</p>
        <button type="button" className="tui-cmd tui-cmd--solid" tabIndex={-1} onClick={() => onOpen(p.id)}>
          <kbd>⏎</kbd> Open record
        </button>
      </div>
    </aside>
  );
}

function RecordVideo({ src, poster }: { src: string; poster?: string }) {
  const [failed, setFailed] = useState(false);
  // A missing video file renders nothing rather than an empty slot.
  if (failed) return null;
  return (
    <video
      className="tui-record__shot"
      src={src}
      poster={poster}
      controls
      preload="metadata"
      playsInline
      onError={() => setFailed(true)}
    />
  );
}

/** The full record for one project, over the whole screen. */
export function ProjectRecord({
  p,
  n,
  total,
  onClose,
  onStep,
}: {
  p: Project;
  n: number;
  total: number;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" || e.key === "l") onStep(1);
      else if (e.key === "ArrowLeft" || e.key === "h") onStep(-1);
      else if (e.key === "Tab") {
        // Keep focus inside the record while it is open.
        const f = paneRef.current?.querySelectorAll<HTMLElement>("a[href], button, video[controls]");
        if (!f || f.length === 0) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("record-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("record-open");
    };
  }, [onClose, onStep]);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    paneRef.current?.scrollTo(0, 0);
  }, [p.id]);

  const heroIsPhoto = !p.loop && !p.plate;
  const rest = heroIsPhoto ? p.images.slice(1) : p.images;

  return (
    <div className="tui-record-backdrop" onClick={onClose}>
      <div
        ref={paneRef}
        className="tui-record"
        role="dialog"
        aria-modal="true"
        aria-labelledby={"record-" + p.id}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tui-record__bar">
          <h2 id={"record-" + p.id} className="tui-record__title">
            {p.title}
          </h2>
          <div className="tui-record__barmeta">
            <span>
              Project {pad2(n)}/{pad2(total)}
            </span>
            <span>{p.years}</span>
          </div>
          <button ref={closeRef} type="button" className="tui-record__close" onClick={onClose}>
            <kbd>Esc</kbd> Close
          </button>
        </div>

        <div className="tui-chips tui-record__chips">
          <span className="tui-chip">
            <i>Field</i>
            {p.tag}
          </span>
          <span className="tui-chip">
            <i>Role</i>
            {p.role}
          </span>
          {p.loop && p.plate && (
            <span className="tui-chip tui-chip--hot">
              <i>Result</i>
              {p.plate.value}
              {p.plate.unit ? " " + p.plate.unit : ""}
            </span>
          )}
        </div>

        <div className="tui-record__grid">
          <div className="tui-record__visual">
            <ProjectMedia p={p} />
            {p.loop && p.plate && <p className="tui-record__caption">{p.plate.caption}</p>}
            {rest.map((img, i) => (
              <img key={i} className="tui-record__shot" src={img.src} alt={img.alt} loading="lazy" />
            ))}
            {p.videoPath && <RecordVideo src={p.videoPath} poster={p.videoPoster} />}
          </div>

          <div className="tui-record__text">
            <p className="tui-record__lede">{p.summary}</p>
            {p.long.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            {p.bullets.length > 0 && (
              <section className="tui-record__block">
                <h3>What&apos;s in it</h3>
                <ul className="tui-list">
                  {p.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </section>
            )}

            {p.links.length > 0 && (
              <section className="tui-record__block">
                <h3>Links</h3>
                <div className="tui-record__links">
                  {p.links.map((l, i) => (
                    <a key={i} className="tui-cmd" href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label}
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        <div className="tui-record__keys">
          <button type="button" className="tui-cmd" onClick={() => onStep(-1)}>
            <kbd>←</kbd> Previous
          </button>
          <button type="button" className="tui-cmd" onClick={() => onStep(1)}>
            <kbd>→</kbd> Next
          </button>
        </div>
      </div>
    </div>
  );
}
