import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, SVGProps } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Cpu,
  Database,
  FileCode2,
  FileSearch,
  FolderTree,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  Layers,
  Lock,
  Network,
  Pause,
  Play,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
  Webhook,
  Workflow,
  XCircle,
} from 'lucide-react';
import GlassStageCard from './GlassStageCard';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

// ───── Verified Simple Icons SVG Marks for Authentic Brand Representation ─────
const SimpleGitHubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const SimpleGitHubActionsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="18" cy="6" r="2.5" />
    <circle cx="12" cy="18" r="2.5" />
    <path d="M8.5 6h7M7.3 8.2l3.4 7.5M16.7 8.2l-3.4 7.5" />
  </svg>
);

const SimplePostgresIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
    <path d="M4.5 5.5V12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
    <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
  </svg>
);

const WORKFLOW_CSS = `
.rwf-wrap {
  position: relative;
  width: 100%;
}

.rwf-header {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .rwf-header {
    flex-direction: row;
    align-items: flex-end;
  }
}

.rwf-header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.rwf-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 2.75rem;
  padding: 0 1.15rem;
  border-radius: 9999px;
  border: 1px solid #d9d6d0;
  background: rgba(255, 255, 255, 0.82);
  color: #171717;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 200ms ease, background-color 200ms ease, color 200ms ease;
}

.rwf-action-btn:hover {
  border-color: #ff7a2f;
  background: #ffffff;
}

.rwf-action-btn--active {
  border-color: #ff7a2f;
  background: rgba(255, 122, 47, 0.1);
  color: #ff7a2f;
}

/* ── 5-Node Connected Rail ── */
.rwf-rail-container {
  position: relative;
  margin-top: 2.5rem;
}

.rwf-track-line {
  display: none;
}

@media (min-width: 1024px) {
  .rwf-track-line {
    display: block;
    position: absolute;
    top: 2.5rem;
    left: 10%;
    right: 10%;
    height: 2px;
    background: #dedad2;
    z-index: 0;
    overflow: hidden;
    border-radius: 9999px;
  }
}

.rwf-track-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff9a5c 0%, #ff7a2f 100%);
  transform-origin: left center;
}

.rwf-nodes-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.65rem;
}

@media (min-width: 640px) {
  .rwf-nodes-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .rwf-nodes-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.85rem;
  }
}

.rwf-node {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.85rem;
  padding: 0.9rem 1rem;
  border-radius: 1rem;
  border: 1px solid rgba(23, 23, 23, 0.08);
  background: rgba(255, 255, 255, 0.78);
  text-align: left;
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 1px 2px rgba(60, 50, 40, 0.03);
  transition:
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 240ms ease,
    background-color 240ms ease,
    box-shadow 240ms ease;
}

@media (min-width: 1024px) {
  .rwf-node {
    flex-direction: column;
    align-items: flex-start;
    padding: 1.05rem 1.1rem;
    gap: 0.75rem;
  }
}

.rwf-node:hover {
  transform: translateY(-3px);
  border-color: rgba(255, 122, 47, 0.45);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 12px 26px -16px rgba(90, 78, 62, 0.25);
}

.rwf-node:focus-visible {
  outline: 2px solid #ff7a2f;
  outline-offset: 2px;
}

.rwf-node--active {
  border-color: #ff7a2f;
  background: #ffffff;
  box-shadow:
    0 1px 2px rgba(60, 50, 40, 0.04),
    0 18px 36px -18px rgba(255, 122, 47, 0.32);
}

.rwf-node--main {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 247, 241, 0.92) 100%);
}

.rwf-node-top {
  display: flex;
  width: auto;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

@media (min-width: 1024px) {
  .rwf-node-top {
    width: 100%;
  }
}

.rwf-node-icon {
  display: grid;
  place-items: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 0.7rem;
  border: 1px solid #e5e1d8;
  background: #faf9f5;
  color: #6e6a64;
  flex-shrink: 0;
  transition: all 240ms ease;
}

.rwf-node:hover .rwf-node-icon {
  border-color: rgba(255, 122, 47, 0.4);
  color: #ff7a2f;
  transform: scale(1.04);
}

.rwf-node--active .rwf-node-icon {
  border-color: #ff7a2f;
  background: #ff7a2f;
  color: #ffffff;
  box-shadow: 0 6px 16px -4px rgba(255, 122, 47, 0.48);
}

.rwf-node-passed .rwf-node-icon {
  border-color: rgba(23, 23, 23, 0.14);
  background: #f4f2ec;
  color: #171717;
}

.rwf-node-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

/* ── Active Stage Showcase Grid (Inside GlassStageCard) ── */
.rwf-panel-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
}

@media (min-width: 1024px) {
  .rwf-panel-grid {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
    gap: 2.75rem;
  }
}

/* Refined Capability Badges (No Decorative Orange Dots) */
.rwf-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid #dedad2;
  background: #f8f7f3;
  color: #262522;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.2;
  transition: border-color 200ms ease, background-color 200ms ease, transform 200ms ease;
}

.rwf-badge:hover {
  border-color: rgba(255, 122, 47, 0.45);
  background: #ffffff;
  transform: translateY(-1px);
}

.rwf-badge-icon {
  color: #6e6a64;
  flex-shrink: 0;
  transition: color 200ms ease;
}

.rwf-badge:hover .rwf-badge-icon {
  color: #ff7a2f;
}

.rwf-stage-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.78rem;
  border-radius: 9999px;
  border: 1px solid rgba(23, 23, 23, 0.1);
  background: #f8f7f3;
  color: #171717;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.rwf-stage-pill--main {
  border-color: rgba(255, 122, 47, 0.35);
  background: rgba(255, 122, 47, 0.1);
  color: #d95b20;
}

.rwf-visual-box {
  position: relative;
  border-radius: 1.1rem;
  border: 1px solid #e4e0d8;
  background: #faf9f5;
  padding: 1.25rem;
  min-height: 268px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  box-shadow:
    inset 0 1px 0 #ffffff,
    0 2px 10px -6px rgba(60, 50, 40, 0.08);
}

@media (min-width: 640px) {
  .rwf-visual-box {
    padding: 1.5rem 1.65rem;
    min-height: 284px;
  }
}

.rwf-visual-box--main {
  border-color: rgba(255, 122, 47, 0.32);
}

.rwf-controls-bar {
  margin-top: 1.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(23, 23, 23, 0.07);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.rwf-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 2.6rem;
  padding: 0 1rem;
  border-radius: 0.7rem;
  border: 1px solid rgba(23, 23, 23, 0.1);
  background: #ffffff;
  color: #171717;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 200ms ease;
}

.rwf-nav-btn:hover {
  border-color: #ff7a2f;
  color: #ff7a2f;
}

.rwf-nav-btn--primary {
  background: #ff7a2f;
  border-color: #ff7a2f;
  color: #ffffff;
}

.rwf-nav-btn--primary:hover {
  background: #e5671f;
  border-color: #e5671f;
  color: #ffffff;
}

.rwf-inner-card {
  border-radius: 0.8rem;
  border: 1px solid #e5e2da;
  background: #ffffff;
  padding: 0.85rem 1rem;
  box-shadow: 0 1px 4px -2px rgba(60, 50, 40, 0.06);
}

.rwf-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
}

/* Semantic Status Pills */
.rwf-status-fail {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid rgba(185, 28, 28, 0.22);
  background: rgba(220, 38, 38, 0.07);
  color: #b91c1c;
  font-size: 11px;
  font-weight: 600;
}

.rwf-status-ok {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid rgba(21, 128, 61, 0.22);
  background: rgba(22, 163, 74, 0.08);
  color: #15803d;
  font-size: 11px;
  font-weight: 600;
}

.rwf-status-neutral {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid #dedad2;
  background: #f4f2ec;
  color: #57534e;
  font-size: 11px;
  font-weight: 600;
}

.rwf-status-active {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 122, 47, 0.32);
  background: rgba(255, 122, 47, 0.1);
  color: #c2410c;
  font-size: 11px;
  font-weight: 600;
}
`;

export interface CapabilityBadge {
  label: string;
  icon: typeof Webhook;
}

export interface WorkflowStage {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  description: string;
  badges: [CapabilityBadge, CapabilityBadge, CapabilityBadge];
  icon: typeof Webhook;
  isMain?: boolean;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'events',
    number: '01',
    title: 'GitHub CI/CD Events',
    shortLabel: 'Failure detected',
    description:
      'GitHub sends a verified workflow failure event. AutoRemed retrieves failed-job logs and starts the remediation process.',
    badges: [
      { label: 'HMAC-SHA256 Webhook', icon: ShieldCheck },
      { label: 'Actions Job Logs', icon: Terminal },
      { label: 'Branch Loop Guard', icon: GitBranch },
    ],
    icon: Webhook,
  },
  {
    id: 'intelligence',
    number: '02',
    title: 'Repository Intelligence',
    shortLabel: 'Relevant context found',
    description:
      'The Repository Structure Index identifies relevant files, symbols, and imports, while pgvector retrieves similar previously solved failures.',
    badges: [
      { label: 'Deterministic RSI', icon: FileSearch },
      { label: '1-Hop Import Graph', icon: Network },
      { label: 'pgvector Episodic Memory', icon: Database },
    ],
    icon: Database,
  },
  {
    id: 'engine',
    number: '03',
    title: 'AI Remediation Engine',
    shortLabel: 'Root cause identified',
    description:
      'DeepSeek and LangGraph analyze the failure using targeted repository context and generate a candidate repair.',
    badges: [
      { label: 'DeepSeek Reasoning', icon: Cpu },
      { label: 'LangGraph State Machine', icon: Workflow },
      { label: 'Bounded Context Loop', icon: Layers },
    ],
    icon: Cpu,
    isMain: true,
  },
  {
    id: 'safety',
    number: '04',
    title: 'Safety-Gated Repair',
    shortLabel: 'Patch checked',
    description:
      'The candidate repair passes through sensitive-path protections and constrained patch validation before proceeding.',
    badges: [
      { label: 'Sensitive-Path Gate', icon: Lock },
      { label: '3-Tier Patch Validation', icon: FileCode2 },
      { label: 'Post-Fix Guardrail', icon: ShieldAlert },
    ],
    icon: ShieldCheck,
  },
  {
    id: 'control',
    number: '05',
    title: 'Fix PR & Human Control',
    shortLabel: 'Ready for review',
    description:
      'AutoRemed opens a GitHub fix pull request and provides live monitoring, with optional human approval workflows.',
    badges: [
      { label: 'GitHub MCP PR', icon: GitPullRequest },
      { label: 'Live SSE Stream', icon: Radio },
      { label: 'Optional Human Approval', icon: UserCheck },
    ],
    icon: GitPullRequest,
  },
];

// ───── Stage 01 Microvisual: GitHub Actions Event → Webhook → Agent Trigger ─────
const Stage01Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    {/* Top Pipeline Topology SVG + Nodes */}
    <div className="rwf-inner-card">
      <div className="flex items-center justify-between gap-2 border-b border-[#ECE9E2] pb-2.5">
        <div className="flex items-center gap-2">
          <SimpleGitHubIcon className="size-4 text-[#171717]" />
          <span className="rwf-code text-[12.5px] font-semibold text-[#171717]">
            workflow_run · ci.yml
          </span>
        </div>
        <span className="rwf-status-fail">
          <XCircle className="size-3.5" strokeWidth={2} />
          conclusion: failure
        </span>
      </div>

      {/* Connected 3-Node SVG Schematic: Failed Job -> Webhook Delivery -> Agent Trigger */}
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
        <div className="rounded-lg border border-red-700/20 bg-red-600/[0.04] p-2.5">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-red-700">
            <SimpleGitHubActionsIcon className="size-3.5 shrink-0" />
            <span className="truncate">pytest-job</span>
          </div>
          <p className="mt-0.5 text-[10.5px] text-[#6E6A64]">Failed step log</p>
        </div>

        {/* Animated SVG Connector 1 */}
        <svg width="28" height="16" viewBox="0 0 28 16" fill="none" aria-hidden="true" className="shrink-0">
          <line x1="2" y1="8" x2="24" y2="8" stroke="#D6D2C9" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M21 4.5L25 8L21 11.5" stroke="#78716C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {!reduce && (
            <motion.circle
              r="2.5"
              cy="8"
              fill="#FF7A2F"
              initial={{ cx: 4 }}
              animate={{ cx: [4, 23] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>

        <div className="rounded-lg border border-[#E5E2DA] bg-[#FAF9F5] p-2.5">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#171717]">
            <Webhook className="size-3.5 shrink-0 text-[#57534E]" strokeWidth={1.8} />
            <span className="truncate">Webhook</span>
          </div>
          <p className="mt-0.5 text-[10.5px] text-emerald-700">HMAC-SHA256</p>
        </div>

        {/* Animated SVG Connector 2 */}
        <svg width="28" height="16" viewBox="0 0 28 16" fill="none" aria-hidden="true" className="shrink-0">
          <line x1="2" y1="8" x2="24" y2="8" stroke="#D6D2C9" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M21 4.5L25 8L21 11.5" stroke="#FF7A2F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {!reduce && (
            <motion.circle
              r="2.5"
              cy="8"
              fill="#FF7A2F"
              initial={{ cx: 4 }}
              animate={{ cx: [4, 23] }}
              transition={{ duration: 1.6, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>

        <div className="rounded-lg border border-[#FF7A2F]/35 bg-[#FF7A2F]/[0.07] p-2.5">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#171717]">
            <Workflow className="size-3.5 shrink-0 text-[#FF7A2F]" strokeWidth={1.8} />
            <span className="truncate">parse_event</span>
          </div>
          <p className="mt-0.5 text-[10.5px] text-[#C2410C]">Agent queued</p>
        </div>
      </div>
    </div>

    {/* Extracted Log Snippet */}
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12, duration: 0.3 }}
      className="rwf-inner-card rwf-code"
    >
      <div className="flex items-center justify-between text-[11px] text-[#6E6A64]">
        <span className="flex items-center gap-1.5 font-medium text-[#171717]">
          <Terminal className="size-3.5 text-[#6E6A64]" />
          GET /actions/jobs/&#123;job_id&#125;/logs
        </span>
        <span className="rwf-status-ok">
          <Check className="size-3" />
          Signature verified
        </span>
      </div>
      <p className="mt-2 truncate rounded bg-[#FAF9F5] px-2.5 py-1.5 text-[11.5px] text-[#171717]">
        <span className="font-semibold text-red-700">TypeError:</span> parse_payload() missing required keyword-only arg &apos;schema_version&apos;
      </p>
    </motion.div>
  </div>
);

// ───── Stage 02 Microvisual: Repository Structure Tree + pgvector Retrieval ─────
const Stage02Visual = ({ reduce }: { reduce: boolean }) => {
  const treeRows = [
    { branch: '├──', path: 'src/api/webhook_handler.py', meta: 'Changed · 4 symbols', targeted: true, gated: false, delay: 0.05 },
    { branch: '├──', path: 'src/validators/schema.py', meta: '1-Hop Importer', targeted: true, gated: false, delay: 0.13 },
    { branch: '├──', path: 'src/utils/formatting.py', meta: 'Unrelated · Skipped', targeted: false, gated: false, delay: 0.18 },
    { branch: '└──', path: 'infra/terraform/main.tf', meta: 'Sensitive · Gated', targeted: false, gated: true, delay: 0.23 },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="rwf-inner-card">
        <div className="flex items-center justify-between gap-2 border-b border-[#ECE9E2] pb-2">
          <span className="flex items-center gap-2 text-[12.5px] font-semibold text-[#171717]">
            <FolderTree className="size-4 text-[#171717]" strokeWidth={1.75} />
            Repository Structure Index (RSI)
          </span>
          <span className="rwf-status-neutral">
            Targeted context only
          </span>
        </div>

        <div className="rwf-code mt-2.5 flex flex-col gap-1.5">
          {treeRows.map((row) => (
            <motion.div
              key={row.path}
              initial={reduce ? false : { opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: row.delay, duration: 0.28 }}
              className={cn(
                'flex items-center justify-between rounded-md border px-2.5 py-1.5 text-[11.5px]',
                row.targeted
                  ? 'border-[#FF7A2F]/40 bg-[#FF7A2F]/[0.06] text-[#171717]'
                  : 'border-[#ECE9E2] bg-[#FAF9F5] text-[#6E6A64] opacity-70'
              )}
            >
              <span className="flex min-w-0 items-center gap-1.5 truncate">
                <span className="text-[#A8A29E] select-none">{row.branch}</span>
                <span className="truncate font-medium">{row.path}</span>
              </span>
              <span
                className={cn(
                  'ml-2 shrink-0 text-[10.5px] font-semibold',
                  row.targeted
                    ? 'text-[#C2410C]'
                    : row.gated
                      ? 'text-red-700'
                      : 'text-[#78716C]'
                )}
              >
                {row.meta}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* PostgreSQL + pgvector Memory Retrieval Strip */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22, duration: 0.3 }}
        className="rwf-inner-card flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#E5E2DA] bg-[#FAF9F5] text-[#171717]">
            <SimplePostgresIcon className="size-4" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold text-[#171717]">
              pgvector Episodic Memory (1024D HNSW)
            </p>
            <p className="text-[11px] text-[#6E6A64]">
              Cosine similarity query retrieves prior merged fix signatures
            </p>
          </div>
        </div>
        <span className="rwf-status-active shrink-0">
          Few-Shot RAG
        </span>
      </motion.div>
    </div>
  );
};

// ───── Stage 03 Microvisual: DeepSeek × LangGraph Root-Cause Diagnosis Pipeline ─────
const Stage03Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    {/* LangGraph State Pipeline */}
    <div className="rwf-inner-card">
      <div className="flex items-center justify-between gap-2 border-b border-[#ECE9E2] pb-2">
        <span className="flex items-center gap-2 text-[12.5px] font-semibold text-[#171717]">
          <Workflow className="size-4 text-[#FF7A2F]" strokeWidth={1.8} />
          LangGraph State Machine · DeepSeek Diagnosis
        </span>
        <span className="rwf-status-active">
          Primary AI Layer
        </span>
      </div>

      <div className="mt-2.5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
        <div className="rounded-lg border border-[#E5E2DA] bg-[#FAF9F5] px-2.5 py-2">
          <p className="rwf-code truncate text-[11px] font-semibold text-[#171717]">
            rsi_context
          </p>
          <p className="mt-0.5 text-[10px] text-emerald-700">Symbols mapped</p>
        </div>

        <ChevronRight className="size-3.5 text-[#A8A29E]" />

        <div className="rounded-lg border border-[#E5E2DA] bg-[#FAF9F5] px-2.5 py-2">
          <p className="rwf-code truncate text-[11px] font-semibold text-[#171717]">
            request_context
          </p>
          <p className="mt-0.5 text-[10px] text-[#6E6A64]">1-hop verified</p>
        </div>

        <ChevronRight className="size-3.5 text-[#FF7A2F]" />

        <div className="rounded-lg border border-[#FF7A2F] bg-[#FF7A2F]/[0.08] px-2.5 py-2">
          <p className="rwf-code truncate text-[11px] font-semibold text-[#171717]">
            generate_fix
          </p>
          <p className="mt-0.5 text-[10px] font-semibold text-[#C2410C]">Patch synthesis</p>
        </div>
      </div>
    </div>

    {/* Structured Root-Cause Analysis Card */}
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.14, duration: 0.3 }}
      className="rwf-inner-card rwf-code grid grid-cols-1 gap-2.5 sm:grid-cols-2"
    >
      <div className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F5] p-2.5">
        <p className="text-[10.5px] font-semibold tracking-wider text-[#6E6A64] uppercase">
          Root Cause Identified
        </p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-[#171717]">
          <span className="font-semibold">schema.py:18</span> updated{' '}
          <span className="underline decoration-[#FF7A2F]">parse_payload()</span> signature; caller in{' '}
          <span className="font-semibold">webhook_handler.py:42</span> was not updated.
        </p>
      </div>

      <div className="rounded-lg border border-[#FF7A2F]/30 bg-[#FF7A2F]/[0.05] p-2.5">
        <p className="text-[10.5px] font-semibold tracking-wider text-[#C2410C] uppercase">
          Candidate Repair Plan
        </p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-[#171717]">
          Emit targeted search-and-replace block passing{' '}
          <span className="font-semibold">schema_version=&quot;v2&quot;</span> at line 42.
        </p>
      </div>
    </motion.div>
  </div>
);

// ───── Stage 04 Microvisual: Code Diff & Dual Sensitivity Gate Verification ─────
const Stage04Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    {/* Professional Unified Code Diff */}
    <div className="rwf-inner-card rwf-code">
      <div className="flex items-center justify-between border-b border-[#ECE9E2] pb-2 text-[11.5px]">
        <span className="flex items-center gap-1.5 font-semibold text-[#171717]">
          <FileCode2 className="size-3.5 text-[#57534E]" />
          src/api/webhook_handler.py
        </span>
        <span className="rwf-status-neutral">
          apply_fix · 3-tier matcher
        </span>
      </div>

      <div className="mt-2 overflow-hidden rounded-md border border-[#E5E2DA] bg-[#FAF9F5] text-[11.5px]">
        <div className="flex border-b border-[#ECE9E2] px-2.5 py-1 text-[#78716C]">
          <span className="w-7 select-none opacity-60">41</span>
          <span>def handle_event(event_body: dict) -&gt; Response:</span>
        </div>
        <div className="flex bg-red-600/[0.07] px-2.5 py-1 text-red-800">
          <span className="w-7 select-none opacity-60">42</span>
          <span className="truncate">-   parsed = parse_payload(event_body)</span>
        </div>
        <div className="flex bg-emerald-600/[0.09] px-2.5 py-1 font-medium text-emerald-900">
          <span className="w-7 select-none opacity-60">42</span>
          <span className="truncate">+   parsed = parse_payload(event_body, schema_version=&quot;v2&quot;)</span>
        </div>
      </div>
    </div>

    {/* Safety Checkpoints */}
    <div className="rwf-inner-card grid grid-cols-1 gap-2 sm:grid-cols-2">
      {[
        {
          title: 'Sensitive-Path Protection',
          detail: 'Secrets, auth & infra paths excluded',
          icon: Lock,
        },
        {
          title: 'Post-Fix Guardrail',
          detail: 'Validated against rsi_sensitivity table',
          icon: ShieldCheck,
        },
      ].map(({ title, detail, icon: Icon }, i) => (
        <motion.div
          key={title}
          initial={reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.08, duration: 0.28 }}
          className="flex items-start justify-between gap-2 rounded-lg border border-[#ECE9E2] bg-[#FAF9F5] p-2.5"
        >
          <div className="flex items-start gap-2">
            <Icon className="mt-0.5 size-3.5 shrink-0 text-[#171717]" strokeWidth={1.8} />
            <div>
              <p className="text-[11.5px] font-semibold text-[#171717]">{title}</p>
              <p className="text-[10.5px] text-[#6E6A64]">{detail}</p>
            </div>
          </div>
          <span className="rwf-status-ok shrink-0">
            <Check className="size-3" />
            Pass
          </span>
        </motion.div>
      ))}
    </div>
  </div>
);

// ───── Stage 05 Microvisual: GitHub Fix PR Preview & Human Review Control ─────
const Stage05Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rwf-inner-card"
    >
      <div className="flex items-start justify-between gap-2 border-b border-[#ECE9E2] pb-2.5">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border border-[#E5E2DA] bg-[#FAF9F5] text-[#171717]">
            <GitPullRequest className="size-4" strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-[#171717]">
              fix: pass schema_version to parse_payload
            </p>
            <p className="rwf-code mt-0.5 flex items-center gap-1.5 text-[11px] text-[#6E6A64]">
              <GitCommitHorizontal className="size-3.5" />
              <span>devops-agent/fix-branch</span>
              <span>→</span>
              <span>base-branch</span>
            </p>
          </div>
        </div>
        <span className="rwf-status-neutral shrink-0">
          GitHub MCP
        </span>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11.5px]">
        <div className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F5] px-2.5 py-2">
          <p className="font-semibold text-[#171717]">Review State</p>
          <p className="mt-0.5 text-[11px] text-[#6E6A64]">
            Awaiting maintainer review &amp; optional approval
          </p>
        </div>
        <div className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F5] px-2.5 py-2">
          <p className="font-semibold text-[#171717]">Live Telemetry</p>
          <p className="mt-0.5 text-[11px] text-[#6E6A64]">
            State transitions streamed via SSE to Monitor UI
          </p>
        </div>
      </div>
    </motion.div>

    <div className="rwf-inner-card flex items-center justify-between gap-3 text-[11.5px]">
      <span className="flex items-center gap-2 text-[#57534E]">
        <Database className="size-3.5 text-[#171717]" />
        <span>Merged fix PRs are distilled into pgvector episodic memory</span>
      </span>
      <span className="rwf-status-ok shrink-0">
        Closed-Loop Memory
      </span>
    </div>
  </div>
);

const STAGE_VISUALS = [
  Stage01Visual,
  Stage02Visual,
  Stage03Visual,
  Stage04Visual,
  Stage05Visual,
] as const;

// ───── Main Interactive Remediation Workflow Component ─────

export interface RemediationWorkflowProps {
  onNavigateRoute: (path: string) => void;
}

export default function RemediationWorkflow({ onNavigateRoute }: RemediationWorkflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const inView = useInView(sectionRef, { once: true, margin: '-60px' });

  // Illustrative single-pass walkthrough timer (stops at stage 05 or on any user interaction)
  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => {
        if (prev >= WORKFLOW_STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPlaying]);

  const handleSelectStage = useCallback((index: number) => {
    setIsPlaying(false);
    setActiveIndex(index);
  }, []);

  const handlePrev = useCallback(() => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + WORKFLOW_STAGES.length) % WORKFLOW_STAGES.length);
  }, []);

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((playing) => {
      if (!playing && activeIndex === WORKFLOW_STAGES.length - 1) {
        setActiveIndex(0);
      }
      return !playing;
    });
  }, [activeIndex]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    },
    [handleNext, handlePrev]
  );

  const currentStage = WORKFLOW_STAGES[activeIndex];
  const ActiveVisual = STAGE_VISUALS[activeIndex];
  const progressFraction = activeIndex / (WORKFLOW_STAGES.length - 1);

  return (
    <div
      ref={sectionRef}
      className="rwf-wrap"
      onKeyDown={handleKeyDown}
    >
      <style>{WORKFLOW_CSS}</style>

      {/* Section Header */}
      <div className="rwf-header">
        <div>
          <p className="text-(color:--color-n3-accent) text-[12px] font-semibold tracking-[0.2em] uppercase">
            FIVE-LAYER REMEDIATION STACK
          </p>
          <h2
            id="n3-arch-heading"
            className="text-(color:--color-n3-ink) n3-mt-7 text-[clamp(1.85rem,1.2rem+2vw,2.75rem)] leading-[1.12] font-normal tracking-[-0.03em]"
          >
            From broken build to verified pull request.
          </h2>
        </div>

        <div className="rwf-header-actions">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={isPlaying}
            className={cn('rwf-action-btn', isPlaying && 'rwf-action-btn--active')}
          >
            {isPlaying ? (
              <>
                <Pause className="size-3.5 fill-current" aria-hidden />
                <span>Pause Walkthrough</span>
              </>
            ) : (
              <>
                <Play className="size-3.5 fill-current text-[#FF7A2F]" aria-hidden />
                <span>Play Workflow</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateRoute('/about/architecture')}
            className="rwf-action-btn"
          >
            <span>View Technical Blueprints</span>
            <ArrowUpRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* Connected 5-Stage Interactive Node Rail */}
      <div className="rwf-rail-container">
        <div className="rwf-track-line" aria-hidden="true">
          <motion.div
            className="rwf-track-fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: inView ? progressFraction : 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: 'spring', stiffness: 120, damping: 24, mass: 0.8 }
            }
          />
        </div>

        <div
          role="tablist"
          aria-label="Autonomous CI/CD remediation stages"
          className="rwf-nodes-grid"
        >
          {WORKFLOW_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeIndex;
            const isPassed = idx < activeIndex;

            return (
              <motion.button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`rwf-stage-panel-${stage.id}`}
                id={`rwf-stage-tab-${stage.id}`}
                onClick={() => handleSelectStage(idx)}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={cn(
                  'rwf-node',
                  isActive && 'rwf-node--active',
                  isPassed && 'rwf-node-passed',
                  stage.isMain && 'rwf-node--main'
                )}
              >
                <div className="rwf-node-top">
                  <span className="rwf-node-icon">
                    <Icon className="size-4" strokeWidth={1.8} aria-hidden />
                  </span>

                  <div className="rwf-node-meta">
                    {stage.isMain && (
                      <span className="rounded-full border border-[#FF7A2F]/30 bg-[#FF7A2F]/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#C2410C] uppercase">
                        AI Core
                      </span>
                    )}
                    <span
                      className={cn(
                        'text-[12px] font-semibold tabular-nums',
                        isActive ? 'text-[#FF7A2F]' : 'text-[#6E6A64]'
                      )}
                    >
                      {stage.number}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14.5px] font-semibold tracking-[-0.01em] text-[#171717]">
                    {stage.title}
                  </p>
                  <p
                    className={cn(
                      'mt-0.5 flex items-center gap-1 text-[12px] font-medium',
                      isActive ? 'text-[#C2410C]' : 'text-[#6E6A64]'
                    )}
                  >
                    {isPassed ? (
                      <Check className="size-3.5 shrink-0 text-emerald-700" strokeWidth={2.2} aria-hidden />
                    ) : (
                      <ChevronRight
                        className={cn(
                          'size-3.5 shrink-0 transition-transform',
                          isActive ? 'translate-x-0.5 text-[#FF7A2F]' : 'text-[#A8A29E]'
                        )}
                        strokeWidth={2}
                        aria-hidden
                      />
                    )}
                    <span className="truncate">{stage.shortLabel}</span>
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Single Active-Stage Information Card Wrapped in Reusable Animated Glassmorphism Card */}
      <GlassStageCard
        activeKey={currentStage.id}
        isMain={currentStage.isMain}
        id={`rwf-stage-panel-${currentStage.id}`}
        ariaLabelledBy={`rwf-stage-tab-${currentStage.id}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentStage.id}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="rwf-panel-grid"
          >
            {/* Left: Concise Stage Narrative & Contextual Icon Badges */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    'rwf-stage-pill',
                    currentStage.isMain && 'rwf-stage-pill--main'
                  )}
                >
                  <span>Stage {currentStage.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStage.shortLabel}</span>
                </span>
                {currentStage.isMain && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#FF7A2F]/35 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#171717]">
                    <Sparkles className="size-3 text-[#FF7A2F]" />
                    Primary Intelligence Layer
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-[clamp(1.45rem,1.1rem+1.1vw,2rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#171717]">
                {currentStage.title}
              </h3>

              <p className="mt-3 max-w-[46ch] text-[15.5px] leading-[1.65] text-[#5C5852] sm:text-[16.5px]">
                {currentStage.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2" aria-label="Stage capabilities">
                {currentStage.badges.map(({ label, icon: BadgeIcon }, badgeIdx) => (
                  <motion.span
                    key={label}
                    initial={reduce ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + badgeIdx * 0.05, duration: 0.24 }}
                    className="rwf-badge"
                  >
                    <BadgeIcon className="rwf-badge-icon size-3.5" strokeWidth={1.85} aria-hidden />
                    <span>{label}</span>
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Right: Contextual Technical SVG Microvisual */}
            <div
              className={cn(
                'rwf-visual-box',
                currentStage.isMain && 'rwf-visual-box--main'
              )}
              aria-label={`${currentStage.title} technical schematic`}
            >
              <ActiveVisual reduce={reduce} />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Progress & Step Controls */}
        <div className="rwf-controls-bar">
          <div className="flex items-center gap-3">
            <span className="text-[15px] font-semibold tabular-nums text-[#171717]">
              {currentStage.number}
              <span className="mx-1.5 text-[#171717]/30">/</span>
              <span className="text-[#171717]/45">05</span>
            </span>
            <span className="hidden text-[13px] text-[#6E6A64] sm:inline">
              Select any stage node or use ← → arrow keys
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous workflow stage"
              className="rwf-nav-btn"
            >
              <ArrowLeft className="size-4" strokeWidth={1.8} aria-hidden />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next workflow stage"
              className="rwf-nav-btn rwf-nav-btn--primary"
            >
              <span>Next Stage</span>
              <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
            </button>
          </div>
        </div>
      </GlassStageCard>
    </div>
  );
}
