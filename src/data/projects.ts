import type { Project } from '../types';

/**
 * PRODUCTION PROJECTS CONFIGURATION FOR LEO (leolabs.com.et)
 * -------------------------------------------------------------
 * Real, currently-running or recently-shipped systems.
 * Add more entries below as projects ship.
 */
export const PROJECTS: Project[] = [
  {
    id: 'beatveil',
    title: 'BeatVeil',
    tagline: 'Quiet ad muting for Android music apps — local-only with no internet permission.',
    category: 'mobile',
    categoryLabel: 'Android App',
    description:
      'BeatVeil watches supported Android music apps, detects ads from Android media-session metadata, and temporarily mutes media volume until the ad ends. BeatVeil 1.0.6 refines the Home layout with a calm sage green palette, improves Spotify playback resume after restarts, disables Skip ads with a reconnect reminder if Shizuku stops or the phone restarts, and simplifies Setup for notification and battery access. It runs fully on-device with no internet permission, no ads, and no tracking. A built-in Test Lab checks detection, pause restore, casting guard, and Silence between songs timing.',
    problemSolved:
      'Loud ads interrupt listening on Android music apps. BeatVeil mutes them locally and restores volume automatically without modifying the music app, requiring a login, or sending data over the network.',
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Android MediaSession',
      'NotificationListenerService',
      'Shizuku (optional)',
      'Gradle',
      'Android 10+',
      'MIT'
    ],
    subdomain: 'io.github.lenchobel.beatveil',
    liveDemoUrl: '/downloads/beatveil-1.0.6.apk',
    githubUrl: 'https://github.com/lenchobel/QuietBeatWorking',
    hasDownloadRelease: true,
    releaseUrl: '/downloads/beatveil-1.0.6.apk',
    releaseVersion: 'v1.0.6',
    downloadStats: {
      repo: 'lenchobel/QuietBeatWorking',
      tag: 'v1.0.6'
    },
    image: '/projects/beatveil/banner.png',
    screenshots: [
      {
        src: '/projects/beatveil/screens/home.webp',
        alt: 'BeatVeil home screen showing quiet control and playback status',
        caption: 'Home'
      },
      {
        src: '/projects/beatveil/screens/apps.webp',
        alt: 'BeatVeil Apps screen listing watched music apps and app rules',
        caption: 'Apps'
      },
      {
        src: '/projects/beatveil/screens/settings.webp',
        alt: 'BeatVeil Settings screen showing the Muting section and Silence between songs timing controls',
        caption: 'Settings'
      },
      {
        src: '/projects/beatveil/screens/setup.webp',
        alt: 'BeatVeil Setup screen showing the setup checklist and optional Shizuku skip steps',
        caption: 'Setup'
      }
    ],
    featured: true,
    status: 'stable',
    metrics: [
      { label: 'Network', value: '0 permissions', detail: 'No internet access' },
      { label: 'Tests', value: '79/79', detail: 'Unit tests passing' },
      { label: 'Support', value: 'Android 10+', detail: 'API 29–36 · v1.0.6' }
    ],
    architectureDetails: {
      overview:
        'Native Android app built with Kotlin and Jetpack Compose. A NotificationListenerService observes media sessions from enabled apps, AdDetector evaluates metadata in pure Kotlin, and MuteEngine lowers media volume until the ad ends or playback pauses. Optional skip mode uses Spotify\'s own media controls, with Shizuku as a backup for harder ads.',
      flow: [
        {
          title: 'Observe media sessions',
          description: 'NotificationListenerService reads metadata and playback state from enabled music apps.',
          tech: 'Android MediaSession'
        },
        {
          title: 'Detect ad signals',
          description: 'AdDetector checks the standard ad flag, known ad ID prefixes, and title/artist rules.',
          tech: 'Kotlin core + app profiles'
        },
        {
          title: 'Mute and restore',
          description: 'MuteEngine mutes media volume, holds through pauses, and restores the previous level when safe.',
          tech: 'AudioManager + HoldPolicy'
        },
        {
          title: 'Verify locally',
          description: 'Built-in Test Lab simulates flagged ads, title matches, casting, and lookalike songs.',
          tech: 'MediaSession LabPlayer'
        }
      ],
      concurrencyModel:
        'Single-process Android app. Media-session callbacks and scheduled checks run on the main thread through HandlerScheduler. Settings, ad stats, skip stats, and debug logs stay in local SharedPreferences and DataStore.',
      throughputBenchmark:
        '74 unit tests pass. Verified on a Samsung SM-M236L (Android 14) for mute/restore, pause handling, cast guard, Silence between songs timing, lookalike-song false-positive guard, setup states, skip setup gating, the SKIP READY header, and counter reset. Release APK is signed and tested against the same app package.'
    }
  },
  {
    id: 'regulatordigest2',
    title: 'RegDigest',
    tagline: 'Regulatory intelligence for Ethiopian businesses — search, monitor, and ask the regulator.',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    description:
      'A full-stack regulatory intelligence platform that scrapes Ethiopian regulations, indexes them with hybrid (vector + full-text + trigram) search, and delivers personalized alerts plus AI-powered Q&A with conversation memory over Web, Telegram Mini App, and email.',
    problemSolved:
      'Operators and legal/compliance teams in Ethiopia were tracking regulator updates across scattered portals, RSS feeds, and PDFs. RegDigest collapses this into a single searchable corpus with scheduled alerts, AI Q&A, and multi-channel delivery.',
    techStack: [
      'Python',
      'FastAPI',
      'Supabase',
      'PostgreSQL',
      'pgvector',
      'Groq LPU',
      'Hugging Face Embeddings',
      'Telegram Bot API',
      'Resend',
      'Chapa',
      'Docker',
      'Render',
      'Vite',
      'React',
      'TypeScript',
      'Sentry'
    ],
    subdomain: 'regdigest.et',
    liveDemoUrl: 'https://regdigest.et',
    githubUrl: 'https://github.com/lenchobel/RegulatorDigest2',
    hasDownloadRelease: false,
    featured: true,
    status: 'production',
    metrics: [
      { label: 'Embeddings', value: '768-dim', detail: 'intfloat/multilingual-e5-base via HF' },
      { label: 'Search', value: 'Hybrid', detail: 'Vector + full-text + trigram fuzzy' },
      { label: 'LLM', value: 'Groq', detail: 'Gemini + OpenRouter fallbacks' },
      { label: 'Alert Loop', value: '5 min', detail: 'Schedule-based scheduler service' }
    ],
    architectureDetails: {
      overview:
        'FastAPI backend (multi-worker) + a singleton scheduler service orchestrated via docker-compose. Supabase Postgres hosts both relational data and pgvector (HNSW) for hybrid search. A React 19 + Vite frontend serves the web app; the same backend powers the Telegram Mini App, email, and an AI Q&A endpoint with conversation memory.',
      flow: [
        { title: 'Ingestion', description: 'Scraper pulls regulator sources; raw text cleaned and chunked.', tech: 'backend/scraper + backend/ingestion' },
        { title: 'Embedding & Index', description: '768-dim SentenceTransformer embeddings stored in pgvector (HNSW) with full-text and trigram indexes.', tech: 'Hugging Face + pgvector + Postgres FTS' },
        { title: 'AI Q&A', description: 'Hybrid retrieval feeds chunks to Groq (primary) with Gemini + OpenRouter fallbacks; answers retain conversation memory.', tech: 'Groq + fallback LLM chain' },
        { title: 'Alerts', description: 'Scheduler evaluates user-defined filters every 5 minutes and queues notifications.', tech: 'backend/scheduler + backend/alerts' },
        { title: 'Delivery', description: 'Pushes results to web app, Telegram Mini App, and email (Resend). Payments via Chapa.', tech: 'Telegram + Resend + Chapa' }
      ],
      concurrencyModel:
        'Multi-worker FastAPI behind Uvicorn for the API; a separate scheduler container runs as a singleton. Docker Compose orchestrates local dev; Render hosts the production deployment.',
      throughputBenchmark:
        'Sub-second p95 hybrid retrieval against the production corpus; alert evaluation loop completes in <60s for the current rule set on a single scheduler instance.'
    }
  },
  {
    id: 'xampiest',
    title: 'Xampiest',
    tagline: 'Lightweight front-end experience deployed on Vercel.',
    category: 'web',
    categoryLabel: 'Web Apps',
    description:
      'A small, focused web app deployed at xampiest.vercel.app. Built with modern JavaScript tooling and shipped directly through Vercel preview deployments.',
    problemSolved:
      'A clean, fast, no-bloat front-end demonstration of rapid Vercel-based iteration for small product ideas.',
    techStack: ['TypeScript', 'React', 'Vite', 'Vercel'],
    subdomain: 'xampiest.vercel.app',
    liveDemoUrl: 'https://xampiest.vercel.app',
    githubUrl: 'https://github.com/lenchobel/Xampiest',
    hasDownloadRelease: false,
    featured: false,
    status: 'stable',
    metrics: [
      { label: 'Hosting', value: 'Vercel Edge', detail: 'Auto preview per push' },
      { label: 'Stack', value: 'TS + React', detail: 'Vite-powered build' }
    ],
    architectureDetails: {
      overview: 'Pure front-end deployed on Vercel. Static build served from the edge with branch previews.',
      flow: [
        { title: 'Source', description: 'TypeScript + React source.', tech: 'TS' },
        { title: 'Build', description: 'Vite production bundle.', tech: 'Vite' },
        { title: 'Deploy', description: 'Pushed to Vercel on every commit.', tech: 'Vercel' }
      ],
      concurrencyModel: 'Static SPA — no server runtime.',
      throughputBenchmark: 'Static assets served from Vercel edge cache; no server runtime to warm.'
    }
  },
  {
    id: 'whywrong',
    title: 'whywrong',
    tagline: 'Quick diagnostic script for puzzling failures.',
    category: 'cli',
    categoryLabel: 'CLI & Tools',
    description:
      'A small JavaScript utility I built while debugging a particularly stubborn failure mode. Lives as a single self-contained script.',
    problemSolved:
      'When something fails and the stack trace lies, you want a fast "why is this wrong" probe — not a 200-line debug session.',
    techStack: ['Node.js', 'JavaScript'],
    subdomain: 'github.com/lenchobel/whywrong',
    liveDemoUrl: 'https://github.com/lenchobel/whywrong',
    githubUrl: 'https://github.com/lenchobel/whywrong',
    hasDownloadRelease: false,
    featured: false,
    status: 'beta',
    metrics: [
      { label: 'Runtime', value: 'Node.js', detail: 'No external dependencies' },
      { label: 'Footprint', value: 'Single file', detail: 'No external dependencies' }
    ],
    architectureDetails: {
      overview: 'A self-contained Node.js script that probes the failing condition and prints a structured diagnostic.',
      flow: [
        { title: 'Input', description: 'Accepts a target identifier or path.', tech: 'Node.js' },
        { title: 'Probe', description: 'Runs a series of structured checks.', tech: 'JavaScript' },
        { title: 'Report', description: 'Prints a colorized diagnostic.', tech: 'ANSI' }
      ],
      concurrencyModel: 'Single-threaded CLI execution.',
      throughputBenchmark: 'Single self-contained Node.js script; no build step or server required.'
    }
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'web', label: 'Web Apps' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'cli', label: 'CLI & Tools' }
] as const;