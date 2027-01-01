import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  CornerDownLeft,
  Maximize2,
  Minimize2,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { copyText } from '../lib/clipboard';
import type { TerminalCommandOutput } from '../types';
import { Reveal, SectionLabel } from './PrintKit';

const INITIAL_OUTPUT: TerminalCommandOutput[] = [
  {
    command: 'motd',
    output: [
      'LEO LABS / FIELD TERMINAL',
      'leolabs.com.et / static guest page / no fake uptime',
      'Type "help" or tap a command chip below.',
    ],
    type: 'banner',
  },
];

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'contact',
  'curl status',
  'cat resume',
  'sudo hire-me',
  'clear',
  'whoami',
  'uptime',
  'date',
];

const QUICK_COMMANDS = [
  { label: 'help', cmd: 'help' },
  { label: 'projects', cmd: 'projects' },
  { label: 'curl status', cmd: 'curl status' },
  { label: 'skills', cmd: 'skills' },
  { label: 'cat resume', cmd: 'cat resume' },
  { label: 'contact', cmd: 'contact' },
  { label: 'clear', cmd: 'clear' },
];

function endpointFor(project: (typeof PROJECTS)[number]) {
  if (project.hasDownloadRelease && project.releaseUrl) {
    return `https://leolabs.com.et${project.releaseUrl}`;
  }
  return project.liveDemoUrl;
}

export function TerminalWidget() {
  const [history, setHistory] =
    useState<TerminalCommandOutput[]>(INITIAL_OUTPUT);
  const [inputVal, setInputVal] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop =
        terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    let outputResult: string | string[] = '';
    let outputType: TerminalCommandOutput['type'] = 'text';

    if (lower === 'help') {
      outputResult = [
        'Available commands:',
        '  help           - Show this list',
        '  about          - Short profile and what I build',
        '  projects       - Apps and their real links',
        '  skills         - Tools I reach for',
        '  curl status    - Endpoint map (no fake health check)',
        '  cat resume     - Condensed background',
        '  contact        - Email and profiles',
        '  sudo hire-me   - Start a conversation',
        '  uptime         - Honest answer: static page',
        '  whoami         - Guest session label',
        '  date           - Current UTC time',
        '  clear          - Clear the screen',
      ];
    } else if (lower === 'about') {
      outputResult = [
        'LEO / Software maker and systems engineer',
        '---------------------------------------------',
        '- Based in Addis Ababa, Ethiopia (UTC+3)',
        '- Site: https://leolabs.com.et',
        '- Focus: Android utilities, async FastAPI backends,',
        '  pgvector retrieval, Telegram delivery tools.',
        '- Rule: useful first, no dark patterns.',
      ];
    } else if (lower === 'projects') {
      outputResult = [
        'PROJECTS ON FILE:',
        '---------------------------------------------',
        ...PROJECTS.map(
          (project) =>
            `- ${project.title} / ${project.status} / ${endpointFor(project)}`,
        ),
        '',
        'Use "curl status" for the plain endpoint list.',
      ];
      outputType = 'table';
    } else if (lower === 'skills') {
      outputResult = [
        'TOOLS ON THE BENCH:',
        '  Backend:    Python / FastAPI / Node.js / Go / PostgreSQL',
        '  Retrieval:  pgvector / Supabase / Hugging Face / Groq',
        '  Delivery:   Telegram Bot API / Resend / Docker / Vercel / Render',
        '  Client:     TypeScript / React / Vite',
        '  Watch:      Sentry / PostHog / Git / CI',
      ];
    } else if (lower === 'curl status' || lower === 'curl') {
      outputResult = [
        'ENDPOINT MAP:',
        '---------------------------------------------',
        ...PROJECTS.map(
          (project) => `  ${project.title.padEnd(12)} ${endpointFor(project)}`,
        ),
        '',
        'No server-side probe is run from this static page.',
        'Open a link to check it yourself.',
      ];
      outputType = 'success';
    } else if (lower === 'cat resume') {
      outputResult = [
        'BACKGROUND: Leo (leolabs.com.et)',
        '=============================================',
        'Role: Software maker / backend engineer',
        'Location: Addis Ababa, Ethiopia (UTC+3)',
        'Work: Remote worldwide / async',
        '',
        'SELECTED WORK:',
        '- BeatVeil: local-only Android ad muter with no internet permission.',
        '- RegDigest: search, alerts, and Q&A for Ethiopian regulations.',
        '- Xampiest: lightweight React + Vite front end on Vercel.',
        '- whywrong: small Node.js diagnostic helper for puzzling failures.',
        '',
        'CORE PRACTICE:',
        '- Async FastAPI services and Telegram delivery bots.',
        '- PostgreSQL + pgvector retrieval and hybrid search.',
        '- Clean static front ends with TypeScript and React.',
      ];
    } else if (
      lower === 'sudo hire-me' ||
      lower === 'hire-me' ||
      lower === 'hire'
    ) {
      outputResult = [
        'OPEN FOR:',
        '---------------------------------------------',
        '- Backend engineering roles and project contracts',
        '- Android / local-first utility work',
        '- Search, retrieval, and Telegram bot builds',
        '',
        'Email: leobell444@gmail.com',
        'Use the contact section or send a mail draft there.',
      ];
      outputType = 'success';
    } else if (lower === 'contact') {
      outputResult = [
        'CONTACT:',
        '  Email:   leobell444@gmail.com',
        '  Site:    https://leolabs.com.et',
        '  GitHub:  https://github.com/lenchobel',
        '  LinkedIn: https://www.linkedin.com/in/lencho-belay-a47a70402',
      ];
    } else if (lower === 'whoami') {
      outputResult = 'visitor@leolabs / guest session / read-only';
    } else if (lower === 'uptime') {
      outputResult =
        'Static portfolio page. No live uptime counter is connected here.';
    } else if (lower === 'date') {
      outputResult = new Date().toUTCString();
    } else {
      outputResult = [
        `command not found: "${cmd}".`,
        'Type "help" to see available commands or tap a command chip below.',
      ];
      outputType = 'error';
    }

    setHistory((prev) => [
      ...prev,
      { command: cmd, output: outputResult, type: outputType },
    ]);
    setInputVal('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      executeCommand(inputVal);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInputVal(commandHistory[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[nextIndex]);
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (!inputVal.trim()) return;
      const match = AVAILABLE_COMMANDS.find((command) =>
        command.toLowerCase().startsWith(inputVal.toLowerCase().trim()),
      );
      if (match) setInputVal(match);
    }
  };

  const copyTerminalHistory = async () => {
    const text = history
      .map((item) => {
        const out = Array.isArray(item.output)
          ? item.output.join('\n')
          : item.output;
        return `$ ${item.command}\n${out}`;
      })
      .join('\n\n');
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="terminal"
      className="scroll-mt-20 border-b-2 border-ink bg-paper-deep py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <SectionLabel index="03" label="Guest terminal" />
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.92] tracking-[-0.035em]">
                Ask the machine.
                <br />
                <span className="text-cobalt">It answers honestly.</span>
              </h2>
            </div>
            <p className="max-w-sm border-l-2 border-ink pl-4 text-base leading-relaxed text-ink-soft sm:text-lg lg:mb-1.5">
              A small browser shell for the site. It shows real links and
              project notes. It does not pretend to probe servers.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mx-auto max-w-4xl">
            <div
              className={`on-dark overflow-hidden border-2 border-ink bg-ink text-paper shadow-[7px_7px_0_0_#E5432A] transition-[min-height] duration-300 sm:shadow-[9px_9px_0_0_#E5432A] ${
                isExpanded ? 'min-h-[520px]' : 'min-h-[380px]'
              }`}
            >
              <div className="flex select-none flex-wrap items-center justify-between gap-2 border-b-2 border-paper/20 px-3 py-2.5 sm:px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full border border-paper/40 bg-vermilion" />
                    <span className="h-2.5 w-2.5 rounded-full border border-paper/40 bg-mustard" />
                    <span className="h-2.5 w-2.5 rounded-full border border-paper/40 bg-cobalt" />
                  </span>
                  <span className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-paper/80">
                    <TerminalIcon
                      className="h-3.5 w-3.5 shrink-0 text-mustard"
                      aria-hidden="true"
                    />
                    <span className="truncate">leo@leolabs:~</span>
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={copyTerminalHistory}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-paper/25 transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
                    title="Copy terminal session"
                    aria-label="Copy terminal session"
                  >
                    {copied ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExpanded((value) => !value)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-paper/25 transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
                    title={isExpanded ? 'Collapse terminal' : 'Expand terminal'}
                    aria-label={isExpanded ? 'Collapse terminal' : 'Expand terminal'}
                  >
                    {isExpanded ? (
                      <Minimize2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div
                ref={terminalBodyRef}
                onClick={() => inputRef.current?.focus()}
                className={`cursor-text space-y-3 overflow-y-auto overflow-x-hidden px-3.5 py-4 sm:px-5 ${
                  isExpanded
                    ? 'max-h-[440px] sm:max-h-[520px]'
                    : 'max-h-[300px] sm:max-h-[380px]'
                }`}
              >
                {history.map((item, index) => (
                  <div key={index} className="min-w-0 space-y-1">
                    {item.command !== 'motd' && (
                      <div className="flex flex-wrap items-center gap-1.5 break-all font-mono text-[11px] text-paper/60 sm:text-xs">
                        <span className="select-none font-semibold text-mustard">
                          leo@leolabs:~$
                        </span>
                        <span className="font-medium text-paper">
                          {item.command}
                        </span>
                      </div>
                    )}

                    <div
                      className={`whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed sm:text-[13px] ${
                        item.type === 'banner'
                          ? 'border-l-2 border-mustard py-1 pl-2.5 text-paper/90'
                          : item.type === 'success'
                            ? 'text-mustard'
                            : item.type === 'error'
                              ? 'text-[#ff9d8a]'
                              : 'text-paper/90'
                      }`}
                    >
                      {Array.isArray(item.output)
                        ? item.output.join('\n')
                        : item.output}
                    </div>
                  </div>
                ))}

                <div className="flex min-w-0 items-center gap-2 border-t border-dashed border-paper/20 pt-3">
                  <span className="shrink-0 select-none font-mono text-[13px] font-semibold text-mustard">
                    $
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputVal}
                    onChange={(event) => setInputVal(event.target.value)}
                    onKeyDown={handleKeyDown}
                    className="min-h-11 min-w-0 flex-1 bg-transparent font-mono text-base text-paper caret-mustard placeholder:text-paper/45 focus:outline-none sm:text-[13px]"
                    placeholder="Type a command (try 'help')..."
                    aria-label="Terminal command input"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                  />
                  <button
                    type="button"
                    onClick={() => executeCommand(inputVal)}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-paper/30 transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
                    aria-label="Run command"
                  >
                    <CornerDownLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="border-t-2 border-paper/20 px-3.5 py-3 sm:px-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 select-none font-mono text-[10px] uppercase tracking-[0.12em] text-paper/50">
                    Quick run:
                  </span>
                  {QUICK_COMMANDS.map((button) => (
                    <button
                      key={button.cmd}
                      type="button"
                      onClick={() => executeCommand(button.cmd)}
                      className="inline-flex min-h-[44px] items-center rounded-full border-2 border-paper/35 px-3 font-mono text-[11px] text-paper transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
                    >
                      {button.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
