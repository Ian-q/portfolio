"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { siteData as D } from "@/lib/site-data";
import { ProjectPreview, ProjectRecord, ProjectRow } from "./site-projects";

/** The status word the top bar shows for each section, title-card style. */
const SECTION: Record<string, { jp: string; word: string }> = {
  about: { jp: "概要", word: "Overview" },
  publications: { jp: "論文", word: "Papers" },
  patents: { jp: "特許", word: "Patents" },
  projects: { jp: "作品", word: "Projects" },
  experience: { jp: "経歴", word: "History" },
  education: { jp: "学歴", word: "Education" },
  contact: { jp: "連絡", word: "Contact" },
};

const keyOf = (id: string) => D.nav.findIndex((n) => n.id === id) + 1;

function TopBar({ active }: { active: string }) {
  const s = SECTION[active];
  return (
    <header className="tui-top">
      <a className="tui-top__name" href="#about">
        {D.name}
      </a>
      <div className="tui-top__role">
        <span>{D.role}</span>
        <span>{D.company}</span>
      </div>
      <div className="tui-top__status" aria-hidden="true">
        <span className="tui-top__jp" lang="ja">
          {s.jp}
        </span>
        <span className="tui-top__word">{s.word}</span>
      </div>
    </header>
  );
}

function KeyBar({ active }: { active: string }) {
  return (
    <nav className="tui-keys" aria-label="Sections">
      <div className="tui-keys__nav">
        {D.nav.map((n, i) => (
          <a
            key={n.id}
            href={"#" + n.id}
            className={"tui-keys__item" + (active === n.id ? " tui-keys__item--on" : "")}
            aria-current={active === n.id ? "location" : undefined}
          >
            <kbd>{i + 1}</kbd>
            {n.label}
          </a>
        ))}
      </div>
      <div className="tui-keys__hints" aria-hidden="true">
        <span>
          <kbd>J</kbd>
          <kbd>K</kbd> Select project
        </span>
        <span>
          <kbd>⏎</kbd> Open
        </span>
      </div>
    </nav>
  );
}

function Section({
  id,
  title,
  sub,
  count,
  children,
}: {
  id: string;
  title: string;
  sub?: string;
  count: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="tui-sec" aria-labelledby={id + "-h"}>
      <div className="tui-sec__head">
        <kbd className="tui-sec__key" aria-hidden="true">
          {keyOf(id)}
        </kbd>
        <h2 id={id + "-h"} className="tui-sec__h">
          {title}
        </h2>
        <span className="tui-sec__jp" lang="ja" aria-hidden="true">
          {SECTION[id].jp}
        </span>
        <span className="tui-sec__rule" aria-hidden="true" />
        <span className="tui-sec__count">{count}</span>
      </div>
      {sub && <p className="tui-sec__sub">{sub}</p>}
      {children}
    </section>
  );
}

function Hero() {
  const checks: { k: string; v: string; note?: string; state?: "ok" | "run" }[] = [
    { k: "Papers", v: String(D.publications.length), note: "SAE, Robot Learning, IEEE" },
    { k: "Patents", v: String(D.patents.length), note: "pending" },
    { k: "Projects", v: String(D.projects.length), note: "in four groups" },
    { k: "M.S. Mech E", v: "'26", note: "U Washington, controls" },
    { k: "Elementrailer", v: "Building", state: "run" },
    { k: "upright", v: "Early research", note: "wearable fall prediction", state: "run" },
  ];

  return (
    <header className="tui-hero" id="about">
      <div className="tui-hero__card">
        <h1 className="tui-title">
          <span className="tui-title__a">Embedded</span>
          <span className="tui-title__b">systems</span>
          <span className="tui-title__c">for moving things</span>
        </h1>
        <p className="tui-hero__lede">{D.bioShort}</p>
      </div>

      <div className="tui-hero__side">
        <div className="tui-pane">
          <div className="tui-pane__label">Startup</div>
          <ul className="tui-checks">
            {checks.map((c, i) => (
              <li
                key={c.k}
                className={"tui-check" + (c.state === "run" ? " tui-check--run" : "")}
                style={{ animationDelay: 250 + i * 170 + "ms" }}
              >
                <span className="tui-check__box" aria-hidden="true" />
                <span className="tui-check__k">{c.k}</span>
                <span className="tui-check__v">{c.v}</span>
                {c.note && <span className="tui-check__note">{c.note}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="tui-pane">
          <div className="tui-pane__label">Identity</div>
          <dl className="tui-kv">
            <div>
              <dt>Name</dt>
              <dd>{D.name}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>
                {D.role}, {D.company}
              </dd>
            </div>
            <div>
              <dt>Based</dt>
              <dd>{D.location}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{D.stack}</dd>
            </div>
            <div>
              <dt>Domain</dt>
              <dd>Embedded · controls · robotics · on-device ML</dd>
            </div>
            <div>
              <dt>Mail</dt>
              <dd>
                <a href={"mailto:" + D.contact.email}>{D.contact.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="tui-hero__bio">
        {D.bioLong.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </header>
  );
}

function Contact() {
  const rows = [
    { k: "Email", v: D.contact.email, href: "mailto:" + D.contact.email, ext: false },
    { k: "GitHub", v: D.contact.githubLabel, href: D.contact.github, ext: true },
    { k: "SAE 2026", v: "2026-01-0065", href: D.contact.sae, ext: true },
    { k: "Robot Learning 2025", v: "ELSP: quaternion kinematics", href: D.contact.elsp, ext: true },
    { k: "IEEE SoutheastCon 2024", v: "Quaternion-based kinematic modeling & control", href: D.contact.ieee, ext: true },
  ];
  return (
    <Section
      id="contact"
      title="Get in touch"
      sub="Open to technical collaboration and conversations about fall prevention, wearable robotics, embedded ML, and distributed propulsion."
      count={rows.length + " channels"}
    >
      <div className="tui-table tui-table--contact">
        {rows.map((r) => (
          <a
            key={r.k}
            className="tui-line tui-line--link"
            href={r.href}
            {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span className="tui-line__k">{r.k}</span>
            <span className="tui-line__v">{r.v}</span>
            <span className="tui-line__go">{r.ext ? "Open" : "Write"}</span>
          </a>
        ))}
      </div>
    </Section>
  );
}

export default function SitePage() {
  const [active, setActive] = useState("about");
  const [selId, setSelId] = useState(D.projects[0].id);
  const [openId, setOpenId] = useState<string | null>(null);
  const returnTo = useRef<string | null>(null);

  // The project list in the order it is drawn: band by band.
  const ordered = D.projectGroups.flatMap((g) => D.projects.filter((p) => p.group === g.id));
  const total = ordered.length;
  const numberOf = (id: string) => ordered.findIndex((p) => p.id === id) + 1;
  const sel = ordered.find((p) => p.id === selId) || ordered[0];
  const open = ordered.find((p) => p.id === openId) || null;

  const openProject = useCallback((id: string) => {
    returnTo.current = id;
    setSelId(id);
    setOpenId(id);
  }, []);

  const closeProject = useCallback(() => {
    setOpenId(null);
    const id = returnTo.current;
    if (id) requestAnimationFrame(() => document.getElementById("row-" + id)?.focus({ preventScroll: true }));
  }, []);

  const stepProject = useCallback(
    (dir: 1 | -1) => {
      setOpenId((cur) => {
        const i = ordered.findIndex((p) => p.id === cur);
        if (i < 0) return cur;
        const next = ordered[(i + dir + total) % total].id;
        returnTo.current = next;
        setSelId(next);
        return next;
      });
    },
    // `ordered` is derived from static data.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [total]
  );

  // Which section the top bar and key bar report.
  useEffect(() => {
    const ids = D.nav.map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const visible = new Set<string>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Keys: 1-7 jump to a section, J/K walk the project list, Enter opens the selected line.
  useEffect(() => {
    if (openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;

      const n = Number(e.key);
      if (n >= 1 && n <= D.nav.length) {
        document.getElementById(D.nav[n - 1].id)?.scrollIntoView();
        return;
      }
      if (e.key === "j" || e.key === "k") {
        const i = ordered.findIndex((p) => p.id === selId);
        const next = ordered[Math.max(0, Math.min(total - 1, i + (e.key === "j" ? 1 : -1)))];
        setSelId(next.id);
        const row = document.getElementById("row-" + next.id);
        row?.focus({ preventScroll: true });
        row?.scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "Enter" && (!t || t === document.body)) openProject(selId);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openId, selId, total, openProject]);

  return (
    <div className="tui-root">
      <TopBar active={active} />

      <main className="tui-main">
        <Hero />

        <Section
          id="publications"
          title="Published papers"
          sub="Peer-reviewed conference papers and journal work on distributed propulsion control, embedded real-time systems, and quaternion-based robot kinematics."
          count={D.publications.length + " items"}
        >
          <div className="tui-table">
            {D.publications.map((p, i) => (
              <article key={i} className="tui-line">
                <span className="tui-line__k">
                  {p.year}
                  <em>{p.kind === "Journal" ? "Journal" : "Conference"}</em>
                </span>
                <div className="tui-line__v">
                  <h3>{p.title}</h3>
                  <p className="tui-line__meta">
                    {p.venue} / {p.ref} / {p.authorship}
                  </p>
                  <p>{p.summary}</p>
                </div>
                <a className="tui-cmd" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={"Read: " + p.title}>
                  Read
                </a>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="patents"
          title="Patents pending"
          sub="US patent applications covering Elementrailer's core distributed-propulsion architecture and the power-routing strategies that make it practical."
          count={D.patents.length + (D.patents.length === 1 ? " item" : " items")}
        >
          <div className="tui-table">
            {D.patents.map((p, i) => (
              <article key={i} className="tui-line">
                <span className="tui-line__k">
                  {p.year}
                  <em>Filed</em>
                </span>
                <div className="tui-line__v">
                  <h3>{p.title}</h3>
                  <p className="tui-line__meta">{p.ref}</p>
                  <p>{p.summary}</p>
                </div>
                <span className="tui-hazard">{p.status}</span>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          title="Selected work"
          sub="Wearable robotics, vehicle hardware, embedded ML, and the tools I build along the way. Some are on the road, some on the bench, some in simulation and labelled that way, some coursework I still stand behind. Open any line to read the full record."
          count={total + " items"}
        >
          <div className="tui-scope">
            <div className="tui-scope__list">
              {D.projectGroups.map((g) => {
                const inBand = ordered.filter((p) => p.group === g.id);
                if (inBand.length === 0) return null;
                return (
                  <section key={g.id} className="tui-band" aria-label={g.label}>
                    <div className={"tui-band__head" + (g.id === "upright" ? " tui-band__head--dev" : "")}>
                      <h3>{g.label}</h3>
                      <span>{inBand.length}</span>
                    </div>
                    {inBand.map((p) => (
                      <ProjectRow
                        key={p.id}
                        p={p}
                        n={numberOf(p.id)}
                        selected={p.id === sel.id}
                        onSelect={setSelId}
                        onOpen={openProject}
                      />
                    ))}
                  </section>
                );
              })}
            </div>
            <ProjectPreview p={sel} n={numberOf(sel.id)} total={total} onOpen={openProject} />
          </div>
        </Section>

        <Section
          id="experience"
          title="Work history"
          sub="A compressed CV, most recent first."
          count={D.experience.length + " roles"}
        >
          <div className="tui-table">
            {D.experience.map((e, i) => (
              <article key={i} className="tui-line tui-line--two">
                <span className="tui-line__k">{e.years}</span>
                <div className="tui-line__v">
                  <h3>{e.role}</h3>
                  <p className="tui-line__meta">{e.org}</p>
                  <p>{e.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="education"
          title="Where I studied"
          sub="Mechanical engineering, undergraduate through graduate, with the robotics work that became the basis for two co-authored publications."
          count={D.education.length + " degrees"}
        >
          <div className="tui-table">
            {D.education.map((e, i) => (
              <article key={i} className="tui-line tui-line--two">
                <span className="tui-line__k">
                  {e.date}
                  <em>{e.location}</em>
                </span>
                <div className="tui-line__v">
                  <h3>{e.degree}</h3>
                  <p className="tui-line__meta">
                    {e.school}
                    {e.specialty ? " / " + e.specialty : ""}
                  </p>
                  {e.notes && <p>{e.notes}</p>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Contact />

        <footer className="tui-foot">
          <span>{D.name} / Portfolio / 2026 / v3.0.0</span>
          <span>Set in JetBrains Mono, Barlow Condensed, Noto Serif Display</span>
        </footer>
      </main>

      <KeyBar active={active} />

      {open && (
        <ProjectRecord p={open} n={numberOf(open.id)} total={total} onClose={closeProject} onStep={stepProject} />
      )}
    </div>
  );
}
