"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./paper.module.css";
import { monthIndex, roles, TIMELINE_MONTHS, type Role } from "./paper-data";

const WIDTH = 880;
const PX = WIDTH / TIMELINE_MONTHS;
const AXIS_Y = 172;
const TICKS = ["Sep 24", "Mar 25", "Sep 25", "Mar 26", "Sep 26", "Mar 27"];
const TIP_WIDTH = 290;

type Tip = { role: Role; x: number; y: number };

export default function CareerTimeline() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [tip, setTip] = useState<Tip | null>(null);
  // Computed on the client only, so server and client HTML match.
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    const m = monthIndex(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`) + now.getDate() / 31;
    if (m >= 0 && m <= TIMELINE_MONTHS) setToday(m * PX);

    const frame = frameRef.current;
    if (!frame) return;
    // Bars grow in once the figure is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const showTip = (role: Role) => (e: MouseEvent) => {
    const box = frameRef.current?.getBoundingClientRect();
    if (!box) return;
    setTip({ role, x: Math.min(e.clientX - box.left + 14, box.width - TIP_WIDTH), y: e.clientY - box.top + 14 });
  };

  return (
    <div className={styles.timeline} ref={frameRef}>
      <svg
        className={styles.timelineSvg}
        viewBox={`0 0 ${WIDTH} 200`}
        role="img"
        aria-label="Timeline of roles from September 2024 to February 2027"
      >
        <line x1="0" y1={AXIS_Y} x2={WIDTH} y2={AXIS_Y} stroke="currentColor" />
        {TICKS.map((label, i) => {
          const x = i * 6 * PX;
          return (
            <g key={label} className={styles.tick}>
              <line x1={x} x2={x} y1={AXIS_Y - 4} y2={AXIS_Y + 4} stroke="currentColor" />
              <text x={Math.min(x, WIDTH - 34)} y="192">
                {label}
              </text>
            </g>
          );
        })}

        {roles.map((role, i) => {
          const x = monthIndex(role.start) * PX;
          const w = (monthIndex(role.end) - monthIndex(role.start) + 1) * PX - 4;
          const y = 14 + role.lane * 50;
          return (
            <g
              key={role.label}
              className={styles.bar}
              onMouseMove={showTip(role)}
              onMouseLeave={() => setTip(null)}
              style={{ "--delay": `${i * 160}ms` } as React.CSSProperties}
            >
              <rect
                x={x}
                y={y}
                height="34"
                width={drawn ? w : 0}
                className={role.current ? styles.barCurrent : styles.barPast}
              />
              <text x={x + 10} y={y + 22} className={styles.barLabel} opacity={drawn ? 1 : 0}>
                {role.label}
              </text>
              <title>{`${role.label}, ${role.org}`}</title>
            </g>
          );
        })}

        {today !== null && (
          <g className={styles.today}>
            <line x1={today} x2={today} y1="2" y2={AXIS_Y} strokeDasharray="3 3" />
            <text x={today - 6} y="10" textAnchor="end">
              TODAY
            </text>
          </g>
        )}
      </svg>

      <div
        className={`${styles.tip} ${tip ? styles.tipOn : ""}`}
        style={tip ? { left: tip.x, top: tip.y } : undefined}
        aria-hidden
      >
        {tip && (
          <>
            <b>{tip.role.label}</b> · {tip.role.org}
            <br />
            {formatPeriod(tip.role)}
            <br />
            {tip.role.note}
          </>
        )}
      </div>
    </div>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatPeriod(role: Role) {
  const fmt = (ym: string) => {
    const [y, m] = ym.split("-").map(Number);
    return `${MONTHS[m - 1]} ${y}`;
  };
  return `${fmt(role.start)} - ${fmt(role.end)}`;
}
