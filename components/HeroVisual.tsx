"use client";

import { motion, useReducedMotion } from "motion/react";

// A small binary-tree / graph diagram, evoking algorithmic search —
// a restrained technical motif rather than a literal code screenshot.
const nodes = [
  { id: "root", x: 200, y: 40, label: null },
  { id: "a", x: 100, y: 150, label: null },
  { id: "b", x: 300, y: 150, label: null },
  { id: "c", x: 45, y: 260, label: null },
  { id: "d", x: 155, y: 260, label: null },
  { id: "e", x: 245, y: 260, label: null },
  { id: "f", x: 355, y: 260, label: null },
  { id: "g", x: 155, y: 370, label: "found" },
];

const edges: [string, string, boolean][] = [
  ["root", "a", true],
  ["root", "b", false],
  ["a", "c", false],
  ["a", "d", true],
  ["b", "e", false],
  ["b", "f", false],
  ["d", "g", true],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 420"
      className="h-auto w-full max-w-md"
      role="img"
      aria-label="Diagram of a search path through a binary tree, representing algorithmic problem solving"
    >
      {edges.map(([from, to, active], i) => {
        const a = byId[from];
        const b = byId[to];
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={active ? "var(--accent)" : "var(--line-strong)"}
            strokeWidth={active ? 2 : 1.5}
            strokeLinecap="round"
            initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}

      {nodes.map((n, i) => {
        const active = edges.some(([, to, act]) => act && to === n.id) || n.id === "root";
        return (
          <motion.g
            key={n.id}
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={active ? 7 : 5.5}
              fill={active ? "var(--accent)" : "var(--surface)"}
              stroke={active ? "var(--accent)" : "var(--line-strong)"}
              strokeWidth={1.5}
            />
            {n.label ? (
              <text
                x={n.x}
                y={n.y + 26}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize={11}
                letterSpacing="0.08em"
                fill="var(--subtle)"
              >
                {n.label.toUpperCase()}
              </text>
            ) : null}
          </motion.g>
        );
      })}
    </svg>
  );
}
