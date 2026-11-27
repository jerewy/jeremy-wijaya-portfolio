"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./paper.module.css";
import CareerTimeline from "./career-timeline";
import { citation, headlineStats, shotFocus } from "./paper-data";
import { roomProjects, skillGroups } from "../room/room-data";
import { contacts, CV_PATH } from "../xp/data";

const email = contacts.find((c) => c.label === "Email")!;
const github = contacts.find((c) => c.label === "GitHub")!;
const linkedin = contacts.find((c) => c.label === "LinkedIn")!;

const projects = roomProjects.map((p, i) => ({
  ...p,
  name: p.fileName.replace(".exe", ""),
  fig: i + 1,
}));

export default function PaperHome({ fontClass }: { fontClass: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Sections fade in, highlighter marks sweep and margin notes appear on scroll.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(styles.in);
          entry.target.querySelectorAll(`.${styles.hl}`).forEach((el, i) => {
            window.setTimeout(() => el.classList.add(styles.in), 400 + i * 350);
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const usedBy = (skill: string) => projects.filter((p) => p.tags.includes(skill));
  const activeMatches = activeSkill ? usedBy(activeSkill) : [];

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(citation(email.value, github.href));
      setToast("BibTeX copied");
    } catch {
      // Clipboard can be blocked (insecure origin, permissions); the email button still works.
      setToast("Copy blocked by the browser");
    }
    window.setTimeout(() => setToast(null), 1800);
  }

  return (
    <div className={`${styles.desk} ${fontClass}`} ref={rootRef}>
      <article className={styles.sheet}>
        <header>
          <div className={`${styles.masthead} ${styles.mono}`}>
            <span>Proceedings of Jeremy Wijaya</span>
            <span className={styles.live}>Now: Frontend Developer Intern at BCA</span>
          </div>
          <div className={`${styles.subhead} ${styles.mono}`}>
            <span>Vol. 7 · BINUS University · Intelligent Systems</span>
            <Link href="/room" className={styles.roomLink}>
              Prefer a game? Pixel room →
            </Link>
          </div>
        </header>

        <section className={`${styles.title} ${styles.reveal}`} data-reveal>
          <h1>
            I ship <em>AI</em>
            <br />
            to the web.
          </h1>
          <p className={styles.tldr}>
            <span className={styles.hl}>Full-stack developer</span> who trains the model{" "}
            <span className={styles.hl}>and</span> builds the page people use.
          </p>
          <div className={`${styles.byline} ${styles.mono}`}>Jeremy Wijaya · BINUS University · BCA</div>
          <div className={styles.actions}>
            <a className={`${styles.btn} ${styles.btnPrimary}`} href={CV_PATH} target="_blank" rel="noreferrer">
              Download CV
            </a>
            <button type="button" className={styles.btn} onClick={copyCitation}>
              Cite this developer
            </button>
            <a className={styles.btn} href={email.href}>
              Email me
            </a>
          </div>
          <div className={`${styles.note} ${styles.noteTitle}`} aria-hidden>
            open to work! ↙
          </div>
        </section>

        <section className={`${styles.stats} ${styles.reveal}`} data-reveal aria-label="Results at a glance">
          {headlineStats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statValue}>
                {s.value}
                {s.unit && <small>{s.unit}</small>}
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </section>

        <SectionHead num={1} title="Selected work" aside={`Figures 1-${projects.length}`} />
        <section
          className={`${styles.figs} ${styles.reveal} ${activeSkill ? styles.dim : ""}`}
          data-reveal
          aria-label="Projects"
        >
          {projects.map((p, i) => (
            <figure
              key={p.id}
              className={`${styles.fig} ${i === 0 ? styles.lead : ""} ${activeMatches.includes(p) ? styles.match : ""}`}
            >
              <div className={styles.shot}>
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  fill
                  sizes="(max-width: 820px) 100vw, 560px"
                  style={{ objectPosition: shotFocus[p.id] ?? "left top" }}
                />
                <span className={`${styles.badge} ${styles.mono} ${p.status === "Live" ? styles.badgeLive : styles.badgeWip}`}>
                  {p.status}
                </span>
                {p.stats[0] && (
                  <span className={styles.stamp}>
                    {p.stats[0].value}
                    <small>{p.stats[0].label}</small>
                  </span>
                )}
              </div>
              <figcaption>
                <b>
                  Fig. {p.fig}. {p.name}.
                </b>{" "}
                {p.tagline}
              </figcaption>
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={`${styles.tag} ${t === activeSkill ? styles.tagOn : ""}`}>
                    {t}
                  </span>
                ))}
              </div>
              <div className={styles.links}>
                <a href={p.liveLink} target="_blank" rel="noreferrer">
                  {p.status === "Live" ? "Live" : "Preview"} ↗
                </a>
                <a href={p.githubLink} target="_blank" rel="noreferrer">
                  Code ↗
                </a>
              </div>
            </figure>
          ))}
          <div className={`${styles.note} ${styles.noteFigs}`} aria-hidden>
            try
            <br />
            it! →
          </div>
        </section>

        <SectionHead num={2} title="Methods" aside="Table 1" />
        <section className={styles.reveal} data-reveal>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Layer</th>
                <th>Tools</th>
              </tr>
            </thead>
            <tbody>
              {skillGroups.map((group) => (
                <tr key={group.name}>
                  <td className={styles.layer}>{group.name}</td>
                  <td>
                    {group.items.map((skill) => {
                      const used = usedBy(skill).length > 0;
                      return used ? (
                        <button
                          key={skill}
                          type="button"
                          className={`${styles.skill} ${styles.skillUsed}`}
                          onMouseEnter={() => setActiveSkill(skill)}
                          onMouseLeave={() => setActiveSkill(null)}
                          onFocus={() => setActiveSkill(skill)}
                          onBlur={() => setActiveSkill(null)}
                        >
                          {skill}
                        </button>
                      ) : (
                        <span key={skill} className={styles.skill}>
                          {skill}
                        </span>
                      );
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.caption} aria-live="polite">
            <b>Table 1.</b>{" "}
            {activeSkill ? (
              <>
                <span className={`${styles.hl} ${styles.in}`}>{activeSkill}</span> was used in{" "}
                {activeMatches.map((p) => `Fig. ${p.fig} (${p.name})`).join(", ")}.
              </>
            ) : (
              "Hover a boxed tool to see which figures used it."
            )}
          </p>
        </section>

        <SectionHead num={3} title="Experience" aside="Figure 4" />
        <section className={styles.reveal} data-reveal>
          <CareerTimeline />
          <p className={styles.caption}>
            <b>Figure 4.</b> Roles over time. Hover a bar for details. Red line: today.
          </p>
        </section>

        <footer className={styles.refs}>
          <span className={styles.mono}>References</span>
          <span className={styles.links}>
            <a href={github.href} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={linkedin.href} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={email.href}>{email.value}</a>
          </span>
        </footer>
      </article>

      <div className={`${styles.toast} ${styles.mono} ${toast ? styles.toastOn : ""}`} role="status">
        {toast}
      </div>
    </div>
  );
}

function SectionHead({ num, title, aside }: { num: number; title: string; aside: string }) {
  return (
    <div className={styles.sectionHead}>
      <span className={`${styles.sectionNum} ${styles.mono}`}>§{num}</span>
      <h2>{title}</h2>
      <span className={styles.sectionRule} />
      <span className={`${styles.mono} ${styles.faint}`}>{aside}</span>
    </div>
  );
}
