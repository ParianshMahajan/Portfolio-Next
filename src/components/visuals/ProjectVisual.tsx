"use client";

import { Frame, Panel, Line, Tag, Caption } from "./primitives";
import { cn } from "@/lib/utils";

/**
 * Per-project artwork.
 *
 * Every project with no public screenshot gets a composition drawn from what it
 * actually does: an OAuth consent screen for the SSO service, a satellite
 * deviation map for the construction monitor, a mail queue for the mail worker.
 * Nothing is procedurally generated and nothing repeats, because a shared motif
 * across twenty projects reads as filler.
 */
export function ProjectVisual({ id, className }: { id: string; className?: string }) {
  const Art = ART[id];
  const content = Art ? <Art /> : (
    <Frame>
      <Panel title={id}>
        <Line w={70} />
      </Panel>
    </Frame>
  );
  // Scale comes in as a `--art-scale` utility class so it can differ per
  // breakpoint. A single desktop value overflowed the frame on phones.
  return <div className={cn("h-full w-full", className)}>{content}</div>;
}

export const hasVisual = (id: string) => Boolean(ART[id]);

const ART: Record<string, () => React.ReactElement> = {
  /* ── Greenfield AWS migration: the network topology it was built on ─────── */
  "naws-migration": () => (
    <Frame grid={26}>
      <svg viewBox="0 0 320 190" className="w-full max-w-[26rem]">
        <text x="14" y="16" className="u-mono" fill="#62656d" fontSize="7" fontFamily="monospace">VPC 10.0.0.0/16</text>
        <rect x="10" y="22" width="300" height="156" rx="6" fill="none" stroke="rgba(242,240,236,0.16)" strokeDasharray="4 3" />
        <rect x="118" y="34" width="84" height="18" rx="4" fill="none" stroke="#FF4D1F" />
        <text x="160" y="46" fill="#FF4D1F" fontSize="7.5" fontFamily="monospace" textAnchor="middle">NLB</text>
        {[0, 1, 2].map((i) => {
          const x = 34 + i * 98;
          return (
            <g key={i}>
              <line x1="160" y1="52" x2={x + 32} y2="78" stroke="rgba(242,240,236,0.2)" strokeWidth="0.7" />
              <rect x={x} y="78" width="64" height="86" rx="4" fill="rgba(242,240,236,0.03)" stroke="rgba(242,240,236,0.14)" />
              <text x={x + 32} y="92" fill="#62656d" fontSize="6.5" fontFamily="monospace" textAnchor="middle">{`AZ ${String.fromCharCode(97 + i)}`}</text>
              <rect x={x + 10} y="100" width="44" height="14" rx="2.5" fill="none" stroke="rgba(242,240,236,0.22)" />
              <text x={x + 32} y="110" fill="rgba(242,240,236,0.55)" fontSize="6" fontFamily="monospace" textAnchor="middle">ECS task</text>
              <rect x={x + 10} y="120" width="44" height="14" rx="2.5" fill="none" stroke="rgba(242,240,236,0.12)" />
              <text x={x + 32} y="130" fill="#62656d" fontSize="5.5" fontFamily="monospace" textAnchor="middle">endpoint</text>
              <text x={x + 32} y="150" fill="#62656d" fontSize="5.5" fontFamily="monospace" textAnchor="middle">private</text>
            </g>
          );
        })}
        <text x="300" y="174" fill="#62656d" fontSize="6" fontFamily="monospace" textAnchor="end">no NAT · no IGW</text>
      </svg>
      <Caption>network topology</Caption>
    </Frame>
  ),

  /* ── PlotPatrol: approved footprint vs what was actually built ─────────── */
  plotpatrol: () => (
    <Frame grid={22} glow={false}>
      <svg viewBox="0 0 320 190" className="w-full max-w-[26rem]">
        <rect x="0" y="0" width="320" height="190" fill="rgba(255,77,31,0.03)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1="0" y1={i * 30} x2="320" y2={i * 30} stroke="rgba(242,240,236,0.05)" strokeWidth="0.6" />
        ))}
        <path d="M62 46 L182 40 L192 118 L70 126 Z" fill="none" stroke="rgba(242,240,236,0.4)" strokeDasharray="5 4" />
        <text x="62" y="38" fill="rgba(242,240,236,0.45)" fontSize="6.5" fontFamily="monospace">APPROVED PLAN</text>
        <path d="M62 46 L232 38 L246 132 L70 126 Z" fill="rgba(255,77,31,0.12)" stroke="#FF4D1F" strokeWidth="1.2" />
        <path d="M192 42 L232 38 L246 132 L194 118 Z" fill="rgba(255,77,31,0.3)" stroke="#FF4D1F" strokeWidth="0.8" />
        <rect x="196" y="52" width="66" height="16" rx="3" fill="#FF4D1F" />
        <text x="229" y="63" fill="#08090b" fontSize="7" fontFamily="monospace" textAnchor="middle">DEVIATION</text>
        <text x="196" y="150" fill="#FF4D1F" fontSize="6.5" fontFamily="monospace">+ 214 m² unapproved</text>
        <circle cx="52" cy="164" r="3" fill="#FF4D1F" />
        <text x="62" y="167" fill="#62656d" fontSize="6" fontFamily="monospace">SENTINEL-2 · SSIM DIFF · RESNET50</text>
      </svg>
      <Caption>deviation map</Caption>
    </Frame>
  ),

  /* ── Budbak: buckets on the left, scoped context injected on the right ── */
  budbak: () => (
    <Frame>
      <Panel title="budbak" className="max-w-[27rem]">
        <div className="flex gap-2.5">
          <div className="w-[38%] space-y-1.5">
            <span className="u-mono block text-[7px] text-dim">BUCKETS</span>
            {["cdk-infra", "payments", "onboarding"].map((b, i) => (
              <div
                key={b}
                className={`flex items-center justify-between rounded border px-1.5 py-1 ${i === 1 ? "border-signal/60 bg-signal/10" : "border-edge"}`}
              >
                <span className="u-mono text-[7px] text-ash">{b}</span>
                {i === 1 ? <span className="h-1 w-1 rounded-full bg-signal" /> : null}
              </div>
            ))}
          </div>
          <div className="flex-1 space-y-1.5">
            <span className="u-mono block text-[7px] text-dim">ASSISTANT</span>
            <div className="space-y-1.5 rounded border border-edge p-1.5">
              <Line w={88} />
              <Line w={62} />
              <div className="flex items-center gap-1 pt-0.5">
                <Tag active>+ payments</Tag>
                <span className="u-mono text-[6.5px] text-dim">1.2k tok</span>
              </div>
              <Line w={74} />
              <Line w={40} tone="bone" />
            </div>
          </div>
        </div>
      </Panel>
      <Caption>selective injection</Caption>
    </Frame>
  ),

  /* ── Saturnalia platform: one payment settling four things at once ─────── */
  "saturnalia-platform": () => (
    <Frame>
      <svg viewBox="0 0 320 180" className="w-full max-w-[25rem]">
        <rect x="108" y="12" width="104" height="26" rx="5" fill="none" stroke="#FF4D1F" />
        <text x="160" y="24" fill="#FF4D1F" fontSize="7.5" fontFamily="monospace" textAnchor="middle">ONE PAYMENT</text>
        <text x="160" y="33" fill="#62656d" fontSize="6" fontFamily="monospace" textAnchor="middle">idempotency key</text>
        {["registration", "accommodation", "food pass", "merch order"].map((label, i) => {
          const y = 66 + i * 27;
          return (
            <g key={label}>
              <path d={`M160 38 C160 ${52 + i * 3} 72 ${y - 12} 72 ${y}`} fill="none" stroke="rgba(242,240,236,0.18)" strokeWidth="0.7" />
              <rect x="72" y={y - 9} width="176" height="18" rx="3.5" fill="rgba(242,240,236,0.03)" stroke="rgba(242,240,236,0.14)" />
              <text x="82" y={y + 3} fill="rgba(242,240,236,0.62)" fontSize="7" fontFamily="monospace">{label}</text>
              <text x="238" y={y + 3} fill="#FF4D1F" fontSize="6.5" fontFamily="monospace" textAnchor="end">settled</text>
            </g>
          );
        })}
      </svg>
      <Caption>webhook reconciliation</Caption>
    </Frame>
  ),

  /* ── Saturnalia admin: the ops table people actually work in ───────────── */
  "saturnalia-admin": () => (
    <Frame>
      <Panel title="admin console" className="max-w-[27rem]">
        <div className="mb-2 flex items-center gap-1">
          <Tag active>Registrations</Tag>
          <Tag>Merch</Tag>
          <Tag>Coupons</Tag>
          <Tag>Venues</Tag>
        </div>
        <div className="overflow-hidden rounded border border-edge">
          {[
            ["TEAM-0142", "paid", true],
            ["TEAM-0143", "pending", false],
            ["TEAM-0144", "paid", true],
            ["TEAM-0145", "paid", true],
          ].map(([id, status, ok], i) => (
            <div key={i} className="flex items-center justify-between border-b border-edge/60 px-2 py-1.5 last:border-0">
              <span className="u-mono text-[7px] text-ash">{id as string}</span>
              <span className="flex items-center gap-1">
                <span className={`h-1 w-1 rounded-full ${ok ? "bg-signal" : "bg-bone/25"}`} />
                <span className="u-mono text-[6.5px] text-dim">{status as string}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="u-mono text-[6.5px] text-dim">20 routes</span>
          <Tag>Export CSV</Tag>
        </div>
      </Panel>
      <Caption>operations back office</Caption>
    </Frame>
  ),

  /* ── CCS Auth: the consent screen itself ───────────────────────────────── */
  "ccs-auth": () => (
    <Frame>
      <div className="w-full max-w-[17rem] rounded-lg border border-edge bg-void p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-bone text-[9px] font-bold text-void">G</span>
          <span className="u-mono text-[8px] text-dim">sign in with google</span>
        </div>
        <p className="mt-3 text-[11px] leading-snug text-bone">
          <span className="text-signal">merch.ccstiet.com</span> wants access to your society account
        </p>
        <ul className="mt-3 space-y-1.5">
          {["profile", "email", "society role"].map((scope) => (
            <li key={scope} className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-signal" />
              <span className="u-mono text-[7px] text-ash">{scope}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-1.5">
          <span className="u-mono flex-1 rounded bg-signal px-2 py-1.5 text-center text-[7.5px] text-void">Allow</span>
          <span className="u-mono flex-1 rounded border border-edge px-2 py-1.5 text-center text-[7.5px] text-dim">Deny</span>
        </div>
        <span className="u-mono mt-3 block text-[6.5px] text-dim">whitelisted redirect · per-client jwt</span>
      </div>
      <Caption>authorization code exchange</Caption>
    </Frame>
  ),

  /* ── Mirage: a phone held up, AR pin over the campus ───────────────────── */
  mirage: () => (
    <Frame glow={false}>
      <div className="relative h-[10.5rem] w-[6.2rem] overflow-hidden rounded-[14px] border border-edge bg-[#0b0d10] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,77,31,0.16),transparent_55%)]" />
        <svg viewBox="0 0 100 170" className="absolute inset-0 h-full w-full">
          <path d="M0 128 L26 106 L48 122 L74 92 L100 112 L100 170 L0 170 Z" fill="rgba(242,240,236,0.06)" />
          <path d="M0 128 L26 106 L48 122 L74 92 L100 112" fill="none" stroke="rgba(242,240,236,0.2)" strokeWidth="0.8" />
          <circle cx="58" cy="62" r="16" fill="none" stroke="#FF4D1F" strokeWidth="0.8" opacity="0.5" />
          <circle cx="58" cy="62" r="8" fill="none" stroke="#FF4D1F" strokeWidth="1" />
          <path d="M58 50 L58 74 M46 62 L70 62" stroke="#FF4D1F" strokeWidth="0.8" />
          <circle cx="58" cy="62" r="2.5" fill="#FF4D1F" />
        </svg>
        <span className="u-mono absolute top-3 left-3 text-[6px] text-bone/70">30.3564 N</span>
        <span className="u-mono absolute top-3 right-3 text-[6px] text-bone/70">76.3647 E</span>
        <div className="absolute inset-x-3 bottom-3 rounded border border-signal/40 bg-void/70 px-2 py-1.5 backdrop-blur">
          <span className="u-mono block text-[6.5px] text-signal">CLUE 04 UNLOCKED</span>
          <span className="u-mono block text-[6px] text-dim">12 m away</span>
        </div>
      </div>
      <Caption>geolocated AR view</Caption>
    </Frame>
  ),

  /* ── Syrinx: the loader that was the actual engineering ────────────────── */
  syrinx: () => (
    <Frame>
      <div className="w-full max-w-[22rem]">
        <div className="flex items-end justify-between">
          <span className="u-display text-[2.6rem] leading-none text-bone">68</span>
          <span className="u-mono pb-1.5 text-[7px] text-dim">%</span>
        </div>
        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-edge">
          <span className="block h-full w-[68%] bg-signal" />
        </div>
        <div className="mt-3 space-y-1">
          {[
            ["godot runtime", "ready"],
            ["cross-origin headers", "ready"],
            ["level pack 24 MB", "streaming"],
          ].map(([k, v], i) => (
            <div key={k} className="flex items-center justify-between border-b border-edge/60 pb-1">
              <span className="u-mono text-[7px] text-dim">{k}</span>
              <span className={`u-mono text-[7px] ${i === 2 ? "text-signal" : "text-ash"}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <Caption>wasm engine loader</Caption>
    </Frame>
  ),

  /* ── HackTU: the registration curve into event day ─────────────────────── */
  hacktu: () => (
    <Frame>
      <svg viewBox="0 0 320 170" className="w-full max-w-[26rem]">
        <text x="12" y="16" fill="#62656d" fontSize="6.5" fontFamily="monospace">REGISTRATIONS</text>
        <text x="308" y="16" fill="#FF4D1F" fontSize="9" fontFamily="monospace" textAnchor="end">5,000+</text>
        <path
          d="M14 140 C60 138 78 130 102 118 C132 102 148 86 176 62 C202 40 236 28 306 22"
          fill="none"
          stroke="#FF4D1F"
          strokeWidth="1.6"
        />
        <path
          d="M14 140 C60 138 78 130 102 118 C132 102 148 86 176 62 C202 40 236 28 306 22 L306 152 L14 152 Z"
          fill="url(#hacktuFill)"
        />
        <defs>
          <linearGradient id="hacktuFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF4D1F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FF4D1F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="14" y1="152" x2="306" y2="152" stroke="rgba(242,240,236,0.14)" strokeWidth="0.7" />
        {["28 colleges", "3,500 participants", "MLH"].map((t, i) => (
          <text key={t} x={16 + i * 104} y="166" fill="#62656d" fontSize="6" fontFamily="monospace">{t}</text>
        ))}
        <circle cx="306" cy="22" r="3" fill="#FF4D1F" />
      </svg>
      <Caption>registration curve</Caption>
    </Frame>
  ),

  /* ── Helix: registration to check-in, one backend ──────────────────────── */
  "helix-backend": () => (
    <Frame>
      <svg viewBox="0 0 320 160" className="w-full max-w-[25rem]">
        {["register", "validate", "shortlist", "mail", "check-in"].map((step, i) => {
          const x = 12 + i * 61;
          const active = i === 4;
          return (
            <g key={step}>
              <rect x={x} y="58" width="52" height="30" rx="4" fill={active ? "rgba(255,77,31,0.12)" : "rgba(242,240,236,0.03)"} stroke={active ? "#FF4D1F" : "rgba(242,240,236,0.16)"} />
              <text x={x + 26} y="76" fill={active ? "#FF4D1F" : "rgba(242,240,236,0.6)"} fontSize="6.5" fontFamily="monospace" textAnchor="middle">{step}</text>
              {i < 4 ? <path d={`M${x + 52} 73 L${x + 60} 73`} stroke="rgba(242,240,236,0.25)" strokeWidth="0.8" /> : null}
            </g>
          );
        })}
        <rect x="256" y="100" width="52" height="40" rx="3" fill="none" stroke="rgba(242,240,236,0.2)" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect key={`${r}-${c}`} x={262 + c * 11} y={106 + r * 9} width="7" height="6" fill={(r + c) % 3 === 0 ? "#FF4D1F" : "rgba(242,240,236,0.3)"} />
          )),
        )}
        <text x="12" y="132" fill="#62656d" fontSize="6.5" fontFamily="monospace">15 mail templates · throttled delivery</text>
        <text x="12" y="146" fill="#62656d" fontSize="6.5" fontFamily="monospace">4 events on one stack</text>
      </svg>
      <Caption>event pipeline</Caption>
    </Frame>
  ),

  /* ── Sat Mailer: a queue draining, with backoff on failure ─────────────── */
  "sat-mailer": () => (
    <Frame>
      <div className="w-full max-w-[24rem]">
        <div className="flex items-center justify-between">
          <span className="u-mono text-[7px] text-dim">FIRESTORE QUEUE</span>
          <span className="u-mono text-[7px] text-signal">draining</span>
        </div>
        <div className="mt-2 space-y-1">
          {[
            ["msg_8841", "sent", "signal"],
            ["msg_8842", "sent", "signal"],
            ["msg_8843", "retry 2 · 4s", "warn"],
            ["msg_8844", "pending", "dim"],
            ["msg_8845", "pending", "dim"],
          ].map(([id, state, tone]) => (
            <div key={id as string} className="flex items-center justify-between rounded border border-edge px-2 py-1">
              <span className="u-mono text-[7px] text-ash">{id as string}</span>
              <span
                className={`u-mono text-[6.5px] ${tone === "signal" ? "text-signal" : tone === "warn" ? "text-bone/70" : "text-dim"}`}
              >
                {state as string}
              </span>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 200 26" className="mt-3 w-full">
          <path d="M2 22 L28 22 L28 16 L60 16 L60 8 L108 8 L108 3 L198 3" fill="none" stroke="#FF4D1F" strokeWidth="1" strokeDasharray="3 2" />
          <text x="2" y="12" fill="#62656d" fontSize="6" fontFamily="monospace">capped backoff</text>
        </svg>
      </div>
      <Caption>unattended worker</Caption>
    </Frame>
  ),

  /* ── Codeboard: the standings it rebuilds every two minutes ────────────── */
  codeboard: () => (
    <Frame>
      <Panel title="codeboard" className="max-w-[23rem]">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="u-mono text-[7px] text-dim">RANK</span>
          <span className="u-mono text-[7px] text-signal">rebuilt 12s ago</span>
        </div>
        {[
          ["01", "solved 812", "+2"],
          ["02", "solved 774", "-1"],
          ["03", "solved 750", "+4"],
          ["04", "solved 698", "0"],
        ].map(([rank, solved, delta], i) => (
          <div
            key={rank as string}
            className={`flex items-center justify-between border-b border-edge/60 py-1.5 last:border-0 ${i === 2 ? "text-bone" : "text-ash"}`}
          >
            <span className="flex items-center gap-2">
              <span className={`u-mono text-[7px] ${i === 2 ? "text-signal" : "text-dim"}`}>{rank as string}</span>
              <span className="h-3 w-3 rounded-full bg-bone/10" />
              <span className="u-mono text-[7px]">{solved as string}</span>
            </span>
            <span className={`u-mono text-[6.5px] ${(delta as string).startsWith("+") ? "text-signal" : "text-dim"}`}>{delta as string}</span>
          </div>
        ))}
      </Panel>
      <Caption>celery beat, every 2 min</Caption>
    </Frame>
  ),

  /* ── CCS Exam: the proctoring surface, not the questions ───────────────── */
  "ccs-exam": () => (
    <Frame>
      <div className="flex w-full max-w-[25rem] gap-2">
        <div className="flex-1 space-y-1.5 rounded-lg border border-edge bg-void p-2.5">
          <div className="flex items-center justify-between">
            <span className="u-mono text-[7px] text-dim">Q 14 / 40</span>
            <span className="u-mono text-[7px] text-signal">08:12</span>
          </div>
          <Line w={92} />
          <Line w={66} />
          <div className="space-y-1 pt-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`rounded border px-1.5 py-1 ${i === 1 ? "border-signal/50" : "border-edge"}`}>
                <Line w={i === 1 ? 55 : 40} tone={i === 1 ? "bone" : "dim"} />
              </div>
            ))}
          </div>
        </div>
        <div className="w-[34%] space-y-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded border border-signal/40 bg-[#0b0d10]">
            <span className="absolute top-1 left-1 flex items-center gap-1">
              <span className="h-1 w-1 animate-pulse rounded-full bg-signal" />
              <span className="u-mono text-[5.5px] text-signal">REC</span>
            </span>
            <svg viewBox="0 0 60 45" className="h-full w-full">
              <circle cx="30" cy="20" r="9" fill="none" stroke="rgba(242,240,236,0.25)" />
              <path d="M14 45 C16 32 44 32 46 45" fill="none" stroke="rgba(242,240,236,0.25)" />
              <rect x="17" y="9" width="26" height="24" fill="none" stroke="#FF4D1F" strokeWidth="0.6" strokeDasharray="2 2" />
            </svg>
          </div>
          <div className="rounded border border-edge p-1.5">
            <span className="u-mono block text-[6px] text-dim">TAB SWITCHES</span>
            <div className="mt-1 flex gap-1">
              <span className="h-1.5 w-4 rounded-full bg-signal" />
              <span className="h-1.5 w-4 rounded-full bg-signal" />
              <span className="h-1.5 w-4 rounded-full bg-bone/12" />
            </div>
          </div>
        </div>
      </div>
      <Caption>proctoring surface</Caption>
    </Frame>
  ),

  /* ── Paper Checker: a scanned sheet, marked per question ───────────────── */
  "paper-checker": () => (
    <Frame glow={false}>
      <div className="relative w-full max-w-[15rem] rotate-[-2deg] rounded-sm bg-[#e9e6df] p-3 shadow-[0_26px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between border-b border-black/10 pb-1.5">
          <span className="u-mono text-[6.5px] text-black/45">ANSWER SHEET</span>
          <span className="u-mono text-[6.5px] text-black/45">ROLL 21042</span>
        </div>
        {[
          ["Q1", "4 / 4", true],
          ["Q2", "2 / 4", false],
          ["Q3", "5 / 5", true],
          ["Q4", "3 / 6", false],
        ].map(([q, mark, ok]) => (
          <div key={q as string} className="flex items-start gap-2 border-b border-black/5 py-1.5">
            <span className="u-mono pt-0.5 text-[6.5px] text-black/40">{q as string}</span>
            <span className="flex-1 space-y-1">
              <span className="block h-[3px] w-[88%] rounded-full bg-black/15" />
              <span className="block h-[3px] w-[62%] rounded-full bg-black/12" />
            </span>
            <span
              className={`u-mono rounded px-1 py-0.5 text-[6px] ${ok ? "bg-[#FF4D1F] text-white" : "border border-[#FF4D1F]/60 text-[#FF4D1F]"}`}
            >
              {mark as string}
            </span>
          </div>
        ))}
        <span className="u-mono mt-2 block text-right text-[6.5px] text-black/45">TOTAL 14 / 19</span>
      </div>
      <Caption>question-wise evaluation</Caption>
    </Frame>
  ),

  /* ── ZoneX: the venue being laid out ───────────────────────────────────── */
  zonex: () => (
    <Frame grid={18}>
      <div className="flex w-full max-w-[26rem] gap-2">
        <div className="w-[24%] space-y-1 rounded border border-edge bg-void p-2">
          <span className="u-mono block text-[6px] text-dim">ELEMENTS</span>
          {["stage", "zone", "gate", "facility"].map((el, i) => (
            <div key={el} className={`rounded px-1.5 py-1 ${i === 1 ? "bg-signal/15 text-signal" : "text-dim"}`}>
              <span className="u-mono text-[6.5px]">{el}</span>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 200 130" className="flex-1 rounded border border-edge bg-void">
          <rect x="26" y="10" width="148" height="24" rx="3" fill="rgba(255,77,31,0.16)" stroke="#FF4D1F" strokeWidth="0.8" />
          <text x="100" y="25" fill="#FF4D1F" fontSize="7" fontFamily="monospace" textAnchor="middle">MAIN STAGE</text>
          <rect x="18" y="44" width="78" height="46" rx="3" fill="none" stroke="rgba(242,240,236,0.28)" strokeDasharray="3 2" />
          <text x="57" y="70" fill="rgba(242,240,236,0.45)" fontSize="6.5" fontFamily="monospace" textAnchor="middle">ZONE A</text>
          <rect x="104" y="44" width="78" height="46" rx="3" fill="none" stroke="rgba(242,240,236,0.28)" strokeDasharray="3 2" />
          <text x="143" y="70" fill="rgba(242,240,236,0.45)" fontSize="6.5" fontFamily="monospace" textAnchor="middle">ZONE B</text>
          <rect x="18" y="100" width="26" height="14" rx="2" fill="none" stroke="#FF4D1F" strokeWidth="0.8" />
          <text x="31" y="110" fill="#FF4D1F" fontSize="5.5" fontFamily="monospace" textAnchor="middle">GATE</text>
          <rect x="156" y="100" width="26" height="14" rx="2" fill="none" stroke="rgba(242,240,236,0.28)" />
          <circle cx="104" cy="44" r="2.4" fill="#FF4D1F" />
          <circle cx="182" cy="90" r="2.4" fill="#FF4D1F" />
        </svg>
      </div>
      <Caption>top-down venue editor</Caption>
    </Frame>
  ),

  /* ── CCS Merch: catalogue into a QR pickup ─────────────────────────────── */
  "ccs-merch": () => (
    <Frame>
      <div className="flex w-full max-w-[25rem] items-end gap-2.5">
        <div className="grid flex-1 grid-cols-3 gap-1.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={`overflow-hidden rounded border ${i === 1 ? "border-signal/50" : "border-edge"}`}>
              <div className={`aspect-square ${i === 1 ? "bg-signal/12" : "bg-bone/[0.04]"}`} />
              <div className="space-y-0.5 p-1">
                <Line w={70} tone={i === 1 ? "bone" : "dim"} />
                <Line w={40} />
              </div>
            </div>
          ))}
        </div>
        <div className="w-[36%] rounded-lg border border-edge bg-void p-2.5">
          <span className="u-mono block text-[6.5px] text-dim">PICKUP</span>
          <svg viewBox="0 0 40 40" className="mt-1.5 w-full">
            {[0, 1, 2, 3, 4, 5, 6].map((r) =>
              [0, 1, 2, 3, 4, 5, 6].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 5.7}
                  y={r * 5.7}
                  width="4.6"
                  height="4.6"
                  fill={(r * 7 + c * 3) % 4 === 0 || (r + c) % 5 === 0 ? "#F2F0EC" : "transparent"}
                />
              )),
            )}
          </svg>
          <span className="u-mono mt-1.5 block text-[6px] text-signal">ORDER #0412</span>
        </div>
      </div>
      <Caption>storefront to fulfilment</Caption>
    </Frame>
  ),

  /* ── Saturnalia QR: the wristband itself ───────────────────────────────── */
  "saturnalia-qr": () => (
    <Frame glow={false}>
      <div className="relative w-full max-w-[22rem]">
        <div className="flex items-center gap-3 rounded-full border border-signal/40 bg-[linear-gradient(90deg,rgba(255,77,31,0.18),rgba(255,77,31,0.04))] px-3 py-3">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded bg-bone p-1">
            <svg viewBox="0 0 40 40" className="h-full w-full">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((r) =>
                [0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 5}
                    y={r * 5}
                    width="4.2"
                    height="4.2"
                    fill={(r * 5 + c * 7) % 3 === 0 || (r < 2 && c < 2) || (r > 5 && c < 2) ? "#08090b" : "transparent"}
                  />
                )),
              )}
              <rect x="15" y="15" width="10" height="10" fill="#FF4D1F" />
            </svg>
          </div>
          <div>
            <span className="u-mono block text-[7px] text-dim">SATURNALIA 2025</span>
            <span className="u-display block text-lg leading-tight text-bone">EXCLUSIVE</span>
            <span className="u-mono block text-[6.5px] text-signal">multi-day · 3 scans left</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="u-mono text-[6.5px] text-dim">120 multi-day</span>
          <span className="u-mono text-[6.5px] text-dim">480 single-use</span>
          <span className="u-mono text-[6.5px] text-signal">600 minted</span>
        </div>
      </div>
      <Caption>wristband passes</Caption>
    </Frame>
  ),

  /* ── CCS PMS: commit activity, the thing it made visible ───────────────── */
  "ccs-pms": () => (
    <Frame>
      <Panel title="project management" className="max-w-[25rem]">
        <div className="mb-2 flex items-center justify-between">
          <span className="u-mono text-[7px] text-dim">COMMIT ACTIVITY</span>
          <span className="u-mono text-[7px] text-signal">4 projects</span>
        </div>
        <div className="flex h-14 items-end gap-[3px]">
          {[24, 40, 18, 62, 34, 76, 52, 88, 44, 66, 30, 58, 82, 46, 70, 36, 92, 50].map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${i === 16 ? "bg-signal" : "bg-bone/15"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-2.5 space-y-1">
          {["assign reviewer", "merge auth patch", "close sprint"].map((task, i) => (
            <div key={task} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-sm border ${i === 0 ? "border-signal bg-signal/25" : "border-edge"}`} />
              <span className="u-mono text-[7px] text-ash">{task}</span>
            </div>
          ))}
        </div>
      </Panel>
      <Caption>github-linked contributions</Caption>
    </Frame>
  ),
};
