import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  FolderGit2,
  GitBranch,
  GitPullRequest,
  Lock,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  Sparkles,
  Webhook,
} from 'lucide-react';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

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
    0 18px 36px -18px rgba(255, 122, 47, 0.35);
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
}

.rwf-node--active .rwf-node-icon {
  border-color: #ff7a2f;
  background: #ff7a2f;
  color: #ffffff;
  box-shadow: 0 6px 16px -4px rgba(255, 122, 47, 0.5);
}

.rwf-node-passed .rwf-node-icon {
  border-color: rgba(255, 122, 47, 0.35);
  background: rgba(255, 122, 47, 0.08);
  color: #ff7a2f;
}

.rwf-node-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

/* ── Active Stage Showcase Panel ── */
.rwf-panel {
  margin-top: 1.5rem;
  border-radius: 1.35rem;
  border: 1px solid rgba(23, 23, 23, 0.08);
  background: rgba(255, 255, 255, 0.86);
  padding: 1.5rem;
  box-shadow:
    0 1px 2px rgba(60, 50, 40, 0.04),
    0 22px 48px -24px rgba(90, 78, 62, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

@media (min-width: 768px) {
  .rwf-panel {
    padding: 2.25rem;
  }
}

@media (min-width: 1280px) {
  .rwf-panel {
    padding: 2.5rem 2.75rem;
  }
}

.rwf-panel--main {
  border-color: rgba(255, 122, 47, 0.38);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 248, 243, 0.92) 100%);
}

.rwf-panel-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
}

@media (min-width: 1024px) {
  .rwf-panel-grid {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    gap: 2.75rem;
  }
}

.rwf-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.8rem;
  border-radius: 9999px;
  border: 1px solid #e2dfd7;
  background: #f8f7f3;
  color: #4a4742;
  font-size: 12.5px;
  font-weight: 500;
}

.rwf-visual-box {
  position: relative;
  border-radius: 1.1rem;
  border: 1px solid #e5e2da;
  background: #faf9f5;
  padding: 1.25rem;
  min-height: 250px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  box-shadow: inset 0 1px 0 #ffffff;
}

@media (min-width: 640px) {
  .rwf-visual-box {
    padding: 1.5rem 1.75rem;
    min-height: 270px;
  }
}

.rwf-visual-box--main {
  border-color: rgba(255, 122, 47, 0.35);
  background:
    radial-gradient(ellipse 75% 70% at 80% 20%, rgba(255, 122, 47, 0.1) 0%, transparent 70%),
    #faf9f5;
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
  border: 1px solid #e6e3dc;
  background: #ffffff;
  padding: 0.85rem 1rem;
  box-shadow: 0 2px 8px -4px rgba(60, 50, 40, 0.08);
}

.rwf-code-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
}
`;

export interface WorkflowStage {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  description: string;
  tags: [string, string, string];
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
    tags: ['HMAC-SHA256 Webhook', 'Actions Job Logs', 'Branch Loop Guard'],
    icon: Webhook,
  },
  {
    id: 'intelligence',
    number: '02',
    title: 'Repository Intelligence',
    shortLabel: 'Relevant context found',
    description:
      'The Repository Structure Index identifies relevant files, symbols, and imports, while pgvector retrieves similar previously solved failures.',
    tags: ['Deterministic RSI', '1-Hop Import Graph', 'pgvector Episodic Memory'],
    icon: Database,
  },
  {
    id: 'engine',
    number: '03',
    title: 'AI Remediation Engine',
    shortLabel: 'Root cause identified',
    description:
      'DeepSeek and LangGraph analyze the failure using targeted repository context and generate a candidate repair.',
    tags: ['DeepSeek Reasoning', 'LangGraph State Machine', 'Bounded Context Loop'],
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
    tags: ['Sensitive-Path Gate', '3-Tier Patch Validation', 'Post-Fix Guardrail'],
    icon: ShieldCheck,
  },
  {
    id: 'control',
    number: '05',
    title: 'Fix PR & Human Control',
    shortLabel: 'Ready for review',
    description:
      'AutoRemed opens a GitHub fix pull request and provides live monitoring, with optional human approval workflows.',
    tags: ['GitHub MCP PR', 'Live SSE Stream', 'Optional Human Approval'],
    icon: GitPullRequest,
  },
];

// ───── Contextual Microvisuals for Each Stage ─────

const Stage01Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <div className="rwf-inner-card">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GitBranch className="size-4 text-[#6E6A64]" />
          <span className="text-[13px] font-semibold text-[#171717]">
            workflow_run · ci-pipeline.yml
          </span>
        </div>
        <motion.span
          initial={reduce ? false : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-red-600"
        >
          <AlertCircle className="size-3.5" />
          conclusion: failure
        </motion.span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-[#E8E5DE] bg-[#FAF9F5] px-2.5 py-2">
          <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#171717]">
            <CheckCircle2 className="size-3.5 text-emerald-600" />
            checkout
          </div>
          <p className="mt-0.5 text-[10.5px] text-[#6E6A64]">Completed</p>
        </div>

        <div className="rounded-lg border border-red-500/30 bg-red-500/[0.04] px-2.5 py-2">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-red-600">
            <span className="size-2 rounded-full bg-red-500" />
            unit-tests
          </div>
          <p className="mt-0.5 text-[10.5px] text-red-600/80">Exit code 1</p>
        </div>

        <div className="rounded-lg border border-[#FF7A2F]/35 bg-[#FF7A2F]/[0.06] px-2.5 py-2">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#FF7A2F]">
            <Webhook className="size-3.5" />
            webhook
          </div>
          <p className="mt-0.5 text-[10.5px] text-[#6E6A64]">HMAC verified</p>
        </div>
      </div>
    </div>

    <motion.div
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.35 }}
      className="rwf-inner-card rwf-code-pill text-[#4A4742]"
    >
      <div className="flex items-center justify-between text-[11px] text-[#6E6A64]">
        <span>Extracted Job Log Tail</span>
        <span className="text-[#FF7A2F]">X-Hub-Signature-256 ✓</span>
      </div>
      <p className="mt-1.5 truncate text-[#171717]">
        <span className="text-red-600">E</span> TypeError: parse_payload() missing required arg &apos;schema_version&apos;
      </p>
    </motion.div>
  </div>
);

const Stage02Visual = ({ reduce }: { reduce: boolean }) => {
  const files = [
    { path: 'src/api/webhook_handler.py', role: 'Changed · 4 symbols', selected: true, delay: 0.05 },
    { path: 'src/validators/schema.py', role: '1-Hop Importer · RSI', selected: true, delay: 0.15 },
    { path: 'infra/terraform/main.tf', role: 'Sensitive · Excluded', selected: false, delay: 0.22 },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="rwf-inner-card">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[12.5px] font-semibold text-[#171717]">
            <FolderGit2 className="size-4 text-[#FF7A2F]" />
            Targeted RSI Context Selection
          </span>
          <span className="rounded-full bg-[#FF7A2F]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF7A2F]">
            2 of 184 files fetched
          </span>
        </div>

        <div className="mt-2.5 flex flex-col gap-1.5">
          {files.map((f) => (
            <motion.div
              key={f.path}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: f.delay, duration: 0.3 }}
              className={cn(
                'flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[12px]',
                f.selected
                  ? 'border-[#FF7A2F]/35 bg-[#FF7A2F]/[0.05] text-[#171717]'
                  : 'border-[#E8E5DE] bg-[#FAF9F5] text-[#6E6A64] opacity-65'
              )}
            >
              <span className="rwf-code-pill truncate font-medium">{f.path}</span>
              <span
                className={cn(
                  'ml-2 shrink-0 text-[11px] font-medium',
                  f.selected ? 'text-[#FF7A2F]' : 'text-[#6E6A64]'
                )}
              >
                {f.role}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.35 }}
        className="rwf-inner-card flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-[#FF7A2F]/12 text-[#FF7A2F]">
            <Database className="size-4" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold text-[#171717]">
              pgvector Episodic Memory Recall
            </p>
            <p className="text-[11.5px] text-[#6E6A64]">
              1024D HNSW cosine search matched prior merged signature fix
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-md border border-[#E5E2DA] bg-[#FAF9F5] px-2 py-1 text-[11px] font-semibold text-[#171717]">
          RAG Context
        </span>
      </motion.div>
    </div>
  );
};

const Stage03Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <div className="rwf-inner-card border-[#FF7A2F]/40">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-[12.5px] font-semibold text-[#171717]">
          <Sparkles className="size-4 text-[#FF7A2F]" />
          LangGraph × DeepSeek Remediation Trace
        </span>
        <span className="rounded-full bg-[#FF7A2F] px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wider text-white uppercase">
          Main Layer
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { node: 'rsi_context', state: 'Resolved' },
          { node: 'request_context', state: 'Sufficient' },
          { node: 'generate_fix', state: 'Synthesizing' },
        ].map((step, idx) => (
          <motion.div
            key={step.node}
            initial={reduce ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
            className={cn(
              'rounded-lg border px-2.5 py-2',
              idx === 2
                ? 'border-[#FF7A2F] bg-[#FF7A2F]/[0.08]'
                : 'border-[#E8E5DE] bg-[#FAF9F5]'
            )}
          >
            <p className="rwf-code-pill truncate text-[11px] font-semibold text-[#171717]">
              {step.node}
            </p>
            <p
              className={cn(
                'mt-0.5 text-[10.5px] font-medium',
                idx === 2 ? 'text-[#FF7A2F]' : 'text-[#6E6A64]'
              )}
            >
              {step.state}
            </p>
          </motion.div>
        ))}
      </div>
    </div>

    <motion.div
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.35 }}
      className="rwf-inner-card rwf-code-pill"
    >
      <p className="text-[11px] font-semibold text-[#FF7A2F]">
        Root Cause Diagnosis
      </p>
      <p className="mt-1 text-[12px] leading-relaxed text-[#171717]">
        Call site in <code className="rounded bg-[#F3F1EC] px-1">webhook_handler.py</code> omits default{' '}
        <code className="rounded bg-[#F3F1EC] px-1">schema_version=&quot;v2&quot;</code> added in{' '}
        <code className="rounded bg-[#F3F1EC] px-1">schema.py</code>.
      </p>
    </motion.div>
  </div>
);

const Stage04Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <div className="rwf-inner-card rwf-code-pill">
      <div className="flex items-center justify-between text-[11px] text-[#6E6A64]">
        <span className="flex items-center gap-1.5 font-semibold text-[#171717]">
          <FileCode2 className="size-3.5 text-[#FF7A2F]" />
          src/api/webhook_handler.py
        </span>
        <span>3-Tier Patch Match</span>
      </div>
      <div className="mt-2 rounded-md border border-[#E8E5DE] bg-[#FAF9F5] p-2 text-[11.5px]">
        <p className="text-red-600/90">- result = parse_payload(event_body)</p>
        <p className="mt-0.5 font-medium text-emerald-700">
          + result = parse_payload(event_body, schema_version=&quot;v2&quot;)
        </p>
      </div>
    </div>

    <div className="rwf-inner-card flex flex-col gap-2">
      {[
        { label: 'Pre-fetch & post-fix sensitive path filter (secrets / infra)', icon: Lock },
        { label: 'Constrained search-and-replace diff verification', icon: ShieldCheck },
      ].map(({ label, icon: Icon }, i) => (
        <motion.div
          key={label}
          initial={reduce ? false : { opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 + i * 0.1, duration: 0.3 }}
          className="flex items-center justify-between text-[12px]"
        >
          <span className="flex items-center gap-2 text-[#171717]">
            <Icon className="size-3.5 text-[#FF7A2F]" />
            {label}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700">
            <Check className="size-3" />
            Checked
          </span>
        </motion.div>
      ))}
    </div>
  </div>
);

const Stage05Visual = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rwf-inner-card"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-[#FF7A2F]/12 text-[#FF7A2F]">
            <GitPullRequest className="size-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-[#171717]">
              fix: pass schema_version to parse_payload
            </p>
            <p className="rwf-code-pill text-[11px] text-[#6E6A64]">
              devops-agent/fix-main → main
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#FF7A2F]/35 bg-[#FF7A2F]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF7A2F]">
          PR Opened
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE9E2] pt-2.5 text-[11.5px]">
        <span className="flex items-center gap-1.5 text-[#6E6A64]">
          <Radio className="size-3.5 text-[#FF7A2F]" />
          SSE Live Monitor streamed
        </span>
        <span className="rounded-md bg-[#FAF9F5] px-2 py-0.5 font-medium text-[#171717]">
          Awaiting review / optional approval
        </span>
      </div>
    </motion.div>

    <div className="rwf-inner-card flex items-center justify-between text-[12px] text-[#6E6A64]">
      <span>On human merge → distilled into pgvector episodic memory</span>
      <span className="font-semibold text-[#171717]">Loop complete</span>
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
                      <span className="rounded-full bg-[#FF7A2F]/12 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#FF7A2F] uppercase">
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
                      'mt-0.5 flex items-center gap-1.5 text-[12px] font-medium',
                      isActive ? 'text-[#FF7A2F]' : 'text-[#6E6A64]'
                    )}
                  >
                    <span
                      className={cn(
                        'inline-block size-1.5 rounded-full',
                        isActive
                          ? 'bg-[#FF7A2F]'
                          : isPassed
                            ? 'bg-[#FF7A2F]/55'
                            : 'bg-[#C9C5BC]'
                      )}
                    />
                    <span className="truncate">{stage.shortLabel}</span>
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Single Dynamic Stage Detail Panel */}
      <div
        role="tabpanel"
        id={`rwf-stage-panel-${currentStage.id}`}
        aria-labelledby={`rwf-stage-tab-${currentStage.id}`}
        className={cn('rwf-panel', currentStage.isMain && 'rwf-panel--main')}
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
            {/* Left: Concise Stage Narrative & 3 Capability Labels */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/12 px-3 py-1 text-[11.5px] font-semibold tracking-[0.1em] text-[#FF7A2F] uppercase">
                  Stage {currentStage.number} · {currentStage.shortLabel}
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
                {currentStage.tags.map((tag) => (
                  <span key={tag} className="rwf-tag">
                    <span className="size-1.5 rounded-full bg-[#FF7A2F]" aria-hidden />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Contextual Animated Microvisual */}
            <div
              className={cn(
                'rwf-visual-box',
                currentStage.isMain && 'rwf-visual-box--main'
              )}
              aria-label={`${currentStage.title} illustration`}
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
              Click any node or use ← → arrow keys to inspect each stage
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
      </div>
    </div>
  );
}
