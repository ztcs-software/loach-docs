window.LOACH_SEARCH_INDEX = [
  {
    "title": "Introduction",
    "url": "index.html",
    "heading": "Introduction",
    "anchor": "",
    "body": "A native, local-first AI workspace for desktops. Run local LLMs with Ollama, or connect any OpenAI-compatible endpoint side-by-side - with a focused UX, native apps for Windows, Linux and macOS, and powerful features out of the box."
  },
  {
    "title": "Introduction",
    "url": "index.html",
    "heading": "What is Loach?",
    "anchor": "what-is-loach",
    "body": "Loach is an all-in-one desktop AI workspace built around a single idea: talking to an LLM should feel effortless. Simple from the first click and ready to grow with you as your needs do. It talks to a local Ollama server and accepts any OpenAI-compatible endpoint as a provider - including llama.cpp, LM Studio, vLLM…"
  },
  {
    "title": "Introduction",
    "url": "index.html",
    "heading": "Highlights",
    "anchor": "highlights",
    "body": "Two providers, side-by-side Switch between a local Ollama server and any OpenAI-compatible endpoint right from the chat header - and start Ollama from Loach when it isn't running. Agents Save a setup for a kind of work - instructions, a model, the tools it may use - and pick it for a chat by typing @. Code Reviewer…"
  },
  {
    "title": "Introduction",
    "url": "index.html",
    "heading": "Where to next?",
    "anchor": "next",
    "body": "Installation - pre-built packages for Windows, Linux & macOS, or build from source. Quick start - your first chat with a local model in two minutes. Core concepts - providers, chats, Spaces, the Library, Snippets, parameters, agents and tools. Features - the full feature reference. FAQ - the questions people ask…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Installation",
    "anchor": "",
    "body": "Loach ships as a native desktop app for Windows, Linux and macOS. Install from a pre-built package, or build from source."
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "System requirements",
    "anchor": "requirements",
    "body": "Platform Supported Packages Windows Windows 10 or 11, 64-bit (x86_64) .exe (NSIS installer) Linux x86_64 with glibc 2.35 or newer - Ubuntu 22.04, Debian 12 or later .deb, .rpm and .AppImage macOS macOS 11 (Big Sur) or later with Safari 16.4 or later, Apple Silicon only .dmg Loach itself is light. What your machine…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Install from a pre-built package",
    "anchor": "prebuilt",
    "body": "With every stable release the project publishes ready-to-install packages for each supported operating system. Head over to the GitHub releases page and download the file that matches your platform. Download the latest release → Each file carries the version in its name. For Loach 1.8.0 the release lists: Platform…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Windows",
    "anchor": "windows",
    "body": "Loach needs Windows 10 or 11, 64-bit (x86_64). Download Loach_*_x64-setup.exe from the latest release. Run it. The installer isn’t code-signed, so Windows SmartScreen may stop it with a “Windows protected your PC” warning: click More info, then Run anyway. Follow the installer’s prompts. It installs for your user…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Linux",
    "anchor": "linux",
    "body": "From the folder you downloaded the package to, pick the format for your distribution: # Debian / Ubuntu sudo apt install ./Loach_*_amd64.deb # Fedora / RHEL sudo dnf install ./Loach-*.x86_64.rpm # openSUSE sudo zypper install ./Loach-*.x86_64.rpm # Any distro chmod +x Loach_*_amd64.AppImage ./Loach_*_amd64.AppImage…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "macOS",
    "anchor": "macos",
    "body": "Download Loach_*_aarch64.dmg from the latest release. Open it and drag Loach into Applications. On first launch macOS will block the app with a “Loach is damaged and can’t be opened” or “Apple cannot verify…” warning, because the build is not Apple-notarized. Bypass it once and the app runs normally (see below). For…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Build from source",
    "anchor": "source",
    "body": "If you want the bleeding edge or you're contributing patches, build from the repository."
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Prerequisites",
    "anchor": "prerequisites",
    "body": "Node.js 22.13+ (or 24 / 26+) and npm - the locked pdfjs-dist 6 needs 22.13, and Vitest 5 runs only on Node 22, 24 and 26+. Rust 1.90+ via rustup - the dependency tree's minimum; CI builds on 1.90.0. Platform build tooling - see the official Tauri prerequisites guide. Windows: Microsoft Visual Studio Build Tools…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Clone and install",
    "anchor": "clone",
    "body": "git clone https://github.com/ztcs-software/loach.git cd loach npm install"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Run in development",
    "anchor": "dev",
    "body": "npm run tauri dev The Vite dev server runs on http://localhost:1420 and the Tauri shell embeds it."
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Build production installers",
    "anchor": "prod",
    "body": "npm run tauri -- build --no-sign --no-sign skips the signed updater artifacts, which need the release signing key (TAURI_SIGNING_PRIVATE_KEY ). Without the flag and the key, the build fails after bundling. Outputs land in src-tauri/target/release/bundle/: Windows: .exe (NSIS) Linux: .deb, .rpm and .AppImage macOS…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Linux build in Docker",
    "anchor": "docker",
    "body": "The repository’s Dockerfile builds the Linux .deb and .AppImage on Ubuntu 22.04 with the same Node.js and Rust versions CI uses, so the result runs on the oldest supported distributions. It only builds Loach; install the output on a Linux host. docker build -t loach-build. docker run --rm -v \"$PWD/dist-linux:/out\"…"
  },
  {
    "title": "Installation",
    "url": "pages/installation.html",
    "heading": "Updates",
    "anchor": "updates",
    "body": "We regularly update Loach to deliver new features, bug fixes, security improvements, and performance gains. Every install format updates from inside the app: check manually in Settings → Updates, or switch on the opt-in auto-check and Loach tells you once per launch when a new version is out. Nothing downloads until…"
  },
  {
    "title": "Quick start",
    "url": "pages/getting-started.html",
    "heading": "Quick start",
    "anchor": "",
    "body": "Loach has no built-in models. The very first thing to do is choose a provider: a local Ollama server, or any OpenAI-compatible HTTP endpoint."
  },
  {
    "title": "Quick start",
    "url": "pages/getting-started.html",
    "heading": "First launch",
    "anchor": "first-launch",
    "body": "The first time you open Loach, a short setup wizard does most of this page for you: it finds your Ollama server (and can start it), recommends and pulls a model sized for your machine, or verifies an OpenAI-compatible endpoint, then asks for your defaults, tools and custom instructions. Every step except the provider…"
  },
  {
    "title": "Quick start",
    "url": "pages/getting-started.html",
    "heading": "Using with Ollama (local, recommended)",
    "anchor": "ollama",
    "body": "Install Ollama and start the server, then pull at least one model: ollama serve ollama pull gemma4:e4b # or any other tag Loach probes http://localhost:11434 on launch. Pulled models appear in the chat header dropdown automatically. The Models page, opened from the sidebar, also lets you pull new tags and customize…"
  },
  {
    "title": "Quick start",
    "url": "pages/getting-started.html",
    "heading": "Using with an OpenAI-compatible endpoint",
    "anchor": "openai",
    "body": "Open Settings → Providers, paste your API key (stored safely in your OS credential manager), and point the base URL to a compatible endpoint. Local servers such as LM Studio, vLLM or llama.cpp usually need no key at all. The menu next to the base URL field fills in the common ones: Provider Base URL OpenAI…"
  },
  {
    "title": "Quick start",
    "url": "pages/getting-started.html",
    "heading": "Your first chat",
    "anchor": "first-chat",
    "body": "Open Loach. The sidebar lists your chats; the main area is the composer. Open the model dropdown in the chat header. It lists the models of both providers, grouped under Ollama and API. Pick a model. Type a prompt and press Enter. That's it. Tokens stream in, generation stats appear under each model turn, and you can…"
  },
  {
    "title": "Quick start",
    "url": "pages/getting-started.html",
    "heading": "Next steps",
    "anchor": "next-steps",
    "body": "Read Core concepts to understand chats, Spaces, the Library, Snippets, parameters, agents and tools. Skim Features to see what else is available - built-in tools, MCP servers, web fetch, code canvas, LaTeX math and more. Pick an agent for a chat - type @ in the message box, or use + → Agent - and make your own on the…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Core concepts",
    "anchor": "",
    "body": "A short tour of the building blocks of Loach. Read this once and the rest of the docs will make a lot more sense."
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Local-first",
    "anchor": "local-first",
    "body": "Loach is a desktop app, not a web service. There is no account, no telemetry, no required network access. Your chats and content live in a local SQLite file in your app data folder. The OpenAI-compatible API key and the app-lock credentials are kept in your operating system’s credential manager, not in plain text on…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Providers",
    "anchor": "providers",
    "body": "A provider is where Loach sends a request when you submit a prompt. Loach supports two kinds: Ollama - a local Ollama server running on your machine (or elsewhere on your network). OpenAI-compatible - any HTTP endpoint speaking the OpenAI Chat Completions protocol: OpenAI itself, llama.cpp, LM Studio, vLLM, LiteLLM…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Chats",
    "anchor": "chats",
    "body": "A chat is a single conversation. Chats appear in the sidebar and are persisted locally. Each chat remembers: The provider and model used. Its parameter overrides (see below) and its own instructions. The agent it runs as, if you picked one, and the skills loaded into it. Its messages, with their attachments and tool…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Spaces",
    "anchor": "spaces",
    "body": "A Space groups chats that share context - instructions, reference sources and memory. Use a Space when several chats orbit the same topic: a codebase, a research question, an ongoing piece of writing. A Space’s default model is the starting point of every new chat created inside it, and each chat can still switch it.…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Library",
    "anchor": "library",
    "body": "The Library keeps the reference material you want models to use, saved once: texts you write or paste, files (PDF, Word, text and code, images) and links to web pages, which Loach fetches once and keeps as a snapshot. Group items into datasets to attach a whole set in one go. Open it from the sidebar. Attach items to…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Memory",
    "anchor": "memory",
    "body": "Loach can remember lasting facts about you. While memory is on, after each reply it asks the same model, in a second, hidden request, to save new facts and to update or drop ones that no longer hold; every change shows a toast with Undo. There are two lists: Space memory - one per Space, on by default for a new…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Snippets",
    "anchor": "snippets",
    "body": "A Snippet is a saved, reusable prompt. Optionally pin a model to it, then click Run to open a fresh chat pre-filled with the prompt and ready to send. {{PLACEHOLDER}} variables fill in from saved values, and anything left blank is asked for when you run it. Snippets are great for: Frequently used templates…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Per-chat parameters",
    "anchor": "parameters",
    "body": "Every chat has a parameters panel where you can override sampling and runtime settings without touching the model itself. Its Simple view holds the everyday controls; Advanced adds the sampling and repetition knobs. The most useful ones: Parameter What it does Temperature Randomness. Lower = more deterministic. Top-K…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Agents and tones",
    "anchor": "agents-tones",
    "body": "An agent is a saved setup for a kind of work: instructions, and optionally a model and its settings, the tools it may use, how many tool rounds a reply may take, a tone, starter prompts, Library sources, a folder and whether memory is used. Five come built in - Code Reviewer, Writing Editor, Brainstorm Partner…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Sub-agents",
    "anchor": "sub-agents",
    "body": "Switch on Sub-agent for one of your agents and a chat’s model can hand it a self-contained task - exploring a folder, or reading a lot to answer one question. The sub-agent works in a fresh conversation, on the chat’s model, and only its answer comes back, so what it read along the way doesn’t fill the chat’s context…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Custom instructions",
    "anchor": "custom-instructions",
    "body": "Free-text instructions that go into the system prompt. You can set them at three levels, but only one applies to a given chat - the first of these that is set: Space - the Space’s instructions, for every chat in that Space. Chat - the chat’s own Additional instructions, in the parameters panel or with /instructions.…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Context",
    "anchor": "context",
    "body": "The “context” is what Loach sends to the model on each turn: the system prompt, the message history with the tool calls and results of earlier replies, any sources the chat uses, and the definitions of the tools on offer. A context usage bar just below the message box shows how full the model’s window is. You can…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Slash commands",
    "anchor": "slash-commands",
    "body": "Type / at the start of the composer to open a command palette: /fork, /regenerate, /compact, /model, /agent, /snippet, /remember and more. Tab completes, Enter runs, and destructive commands ask first. /help lists them all. See Slash commands. Two more lists open as you type in the message box: @ picks an agent, and…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Tools and MCP",
    "anchor": "tools",
    "body": "Models that support tool calls can use tools mid-answer; each call shows up in the reply. Tools come from these places: Built-in tools - calculator, date/time, hashing, JSON, unit conversion, text diff, PDF generation and more. They run locally with no network access, and each is off until you switch it on in…"
  },
  {
    "title": "Core concepts",
    "url": "pages/concepts.html",
    "heading": "Private Chat",
    "anchor": "private-chat",
    "body": "Private Chat is an off-the-record overlay for conversations that should leave no trace. Open it from the ghost icon in the title bar or with /private. Nothing is saved: the transcript lives in memory and is wiped when you close the overlay with the × in its header, or when Loach locks. It talks to Ollama only, and…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Providers",
    "anchor": "",
    "body": "Loach doesn’t ship with built-in models. It connects to a provider you choose - local or remote. Both kinds are available side-by-side; switch from the chat header."
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Ollama (local)",
    "anchor": "ollama",
    "body": "Ollama is the easiest way to run open-weight models on your machine. Loach probes the Ollama base URL (http://localhost:11434 by default) as soon as it starts; any models you’ve pulled appear in the chat-header model picker without a refresh."
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Setup",
    "anchor": "ollama-setup",
    "body": "Install Ollama from ollama.com/download. Start the server: ollama serve (or just open the Ollama app - it runs in the background). Loach can also start it for you - see below. Pull at least one model: ollama pull gemma4:e4b. If you skip this, the onboarding wizard recommends one sized to your machine. Open Loach. The…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "The Models library",
    "anchor": "ollama-library",
    "body": "The Models page, opened from the sidebar, is a full UI on top of the Ollama HTTP API. From there you can: Pull new tags by name. Duplicate a model under a new tag. Customize an existing model - system prompt, prompt template, parameters - and save the result as a new model. Delete models you no longer need. See Local…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Starting Ollama from Loach",
    "anchor": "ollama-start",
    "body": "You don’t have to run ollama serve yourself. When nothing is answering, the model picker in the chat header lists Ollama as Not running and offers a Start Ollama button that launches the server and swaps in the model list once it responds. Settings → Providers → Auto-launch Ollama does the same thing every time Loach…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Pointing at a remote Ollama",
    "anchor": "ollama-remote",
    "body": "If Ollama is running on another machine on your network, change the Ollama base URL in Settings → Providers. The field saves when you pause typing, click away or close Settings; see below for what it refuses. Make sure the remote server is reachable from your machine and listening on a routable interface…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "OpenAI-compatible endpoints",
    "anchor": "openai",
    "body": "Anything that speaks the OpenAI Chat Completions protocol works - the real OpenAI API, llama.cpp’s llama-server, LM Studio, vLLM, LiteLLM, OpenRouter, Groq and other proxies. Configure it in Settings → Providers: Set the API base URL, or pick one from the presets dropdown at the end of the field. It’s saved when you…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Common base URLs",
    "anchor": "endpoints",
    "body": "Provider Base URL OpenAI https://api.openai.com/v1 (default) vLLM http://localhost:8000/v1 LM Studio http://localhost:1234/v1 LiteLLM http://localhost:4000 llama.cpp llama-server http://localhost:9931/v1 Groq https://api.groq.com/openai/v1 OpenRouter https://openrouter.ai/api/v1 Together https://api.together.xyz/v1…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Reasoning models",
    "anchor": "reasoning-models",
    "body": "OpenAI’s reasoning models (the o-series and GPT-5) turn down some of the fields Loach sends, such as max_tokens or temperature. When a server answers 400 naming one of those fields, Loach adjusts the request and sends it again - max_tokens becomes max_completion_tokens, and the other fields are dropped - so these…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Context window",
    "anchor": "openai-context",
    "body": "An OpenAI-compatible server decides the context window itself, so Loach never sends one. But Loach still needs a figure for three things of its own: the context bar, how much of your Library sources fits, and how much of a reply’s earlier tool results it keeps while a long tool task runs (see Tool use ). It assumes…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Embedding models for the Library",
    "anchor": "embeddings",
    "body": "The Library searches big sources by keyword out of the box. To search them by meaning as well, set an embedding model in Settings → Library. It runs on either provider: on Ollama (Loach suggests models such as embeddinggemma and offers to download one), or on your OpenAI-compatible endpoint (text-embedding-3-small…"
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Default model",
    "anchor": "default-model",
    "body": "Settings → General → Default model picks the model new chats open with: whichever you used most recently, the last model you used on a given provider, or one specific model. You can still change the model per chat from the header. See Default model selector."
  },
  {
    "title": "Providers",
    "url": "pages/providers.html",
    "heading": "Preloading and context length",
    "anchor": "preload",
    "body": "Two settings worth knowing about for local providers: Model preloading - Preload on startup, under the default-model picker, warms your default Ollama model into VRAM at launch so the first message streams faster. With or without it, Loach starts loading a chat’s Ollama model as you begin typing. Default context…"
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Features",
    "anchor": "",
    "body": "A reference for the features Loach ships with today. It runs from everyday chat to agents, sub-agents, skills and longer tool tasks. Pick a category below, or open any feature for the full description."
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Chat experience",
    "anchor": "chat-experience",
    "body": "Provider selection Switch between Ollama local models and any OpenAI-compatible endpoint (OpenAI, llama.cpp, LM Studio, vLLM, Groq, OpenRouter…) directly from the chat header - and start Ollama from Loach when it isn’t running, on demand or automatically at launch. Local model management Pull, copy, customize and…"
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Organization",
    "anchor": "organization",
    "body": "Spaces Group chats around a project, with shared instructions, reference sources - uploads or Library items - memory, a default model and a default agent. Every chat inside the Space inherits the context. Memory Space memory and opt-in Global memories note lasting facts about you after each reply, update or drop ones…"
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Input & output",
    "anchor": "input-output",
    "body": "Attachments Drag and drop images, text and code, PDFs and DOCX files (up to 20 MB each) into the composer. Loach extracts the text and inlines it into the request; images go to vision-capable models, scaled down to 1024 px on their longest side by default. Attachment previews Click an attachment to open the right…"
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Advanced",
    "anchor": "advanced",
    "body": "Tool use How tools run inside a reply: up to 10 rounds with the model (an agent can set 1 to 50), a pause with Continue when they run out, a plan checklist pinned above the message box, tool results that carry over to your next messages, and approval cards before anything risky runs. MCP support Register Model…"
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Security & data",
    "anchor": "security-data",
    "body": "App lock Optional PIN, password or PIN + password gate at launch, with opt-in auto-lock after inactivity or on minimize and a lock-now shortcut. Credentials are hashed with Argon2id and stored in the OS credential manager. The lock guards Loach’s window; it doesn’t encrypt the database file. Data management Back up…"
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Appearance & updates",
    "anchor": "appearance",
    "body": "Themes Two themes - Aurora (glassy, gradient) and Solid (flat) - each in Dark and Light, or following your system. Three font sizes scale text across the app. OTA updates Get new features, fixes and security patches directly from the app on every install format - Windows, AppImage, .deb / .rpm and macOS - with an…"
  },
  {
    "title": "Features",
    "url": "pages/features.html",
    "heading": "Reference",
    "anchor": "reference",
    "body": "Onboarding wizard The six-step first-launch wizard: welcome, provider, defaults, tools, custom instructions and a final screen. Sizes its model recommendation to your GPU (or RAM), and re-runs after a factory reset. Keyboard shortcuts Search, new chat, find, attach, delete chat, sidebar and panel toggles, lock-now…"
  },
  {
    "title": "Provider selection",
    "url": "pages/features/provider-selection.html",
    "heading": "Provider selection",
    "anchor": "",
    "body": "Loach is a chat client, not a model. Out of the box it speaks two protocols: Ollama for local models running on your machine, and any OpenAI-compatible endpoint for hosted or self-hosted services. You can keep both wired up at once and switch between them at will."
  },
  {
    "title": "Provider selection",
    "url": "pages/features/provider-selection.html",
    "heading": "Local: Ollama",
    "anchor": "local-ollama",
    "body": "The default backend. Loach talks to an ollama serve process over HTTP and probes it as soon as the app starts, so the models you’ve pulled are in the model picker without a refresh. The picker checks again whenever you change a base URL or key, and has its own refresh button. If Ollama is not running, the picker…"
  },
  {
    "title": "Provider selection",
    "url": "pages/features/provider-selection.html",
    "heading": "Starting Ollama from Loach",
    "anchor": "start-ollama",
    "body": "You do not have to run ollama serve by hand: Start Ollama - when the daemon is not answering, the model picker in the chat header shows a Start Ollama button. It finds the ollama program (on your PATH or in Ollama’s default install location), starts it on the host and port of your base URL (port 80 or 443 when the…"
  },
  {
    "title": "Provider selection",
    "url": "pages/features/provider-selection.html",
    "heading": "Cloud or self-hosted: OpenAI-compatible",
    "anchor": "cloud-openai",
    "body": "Any endpoint that implements the OpenAI /chat/completions API works. That includes the real OpenAI API, plus vLLM, LM Studio, LiteLLM, OpenRouter, Groq and other proxies. Set the API base URL and OpenAI API key in Settings → Providers; the key is optional for local servers such as llama.cpp, LM Studio and vLLM. Both…"
  },
  {
    "title": "Provider selection",
    "url": "pages/features/provider-selection.html",
    "heading": "Test connection",
    "anchor": "test-connection",
    "body": "Each provider section exposes a one-click probe so you can verify a base URL (and API key) before opening a chat: Ollama - queries /api/tags and reports Connected with the number of models available, or Connection failed with the error. OpenAI-compatible - calls the endpoint’s /models listing with the stored key and…"
  },
  {
    "title": "Provider selection",
    "url": "pages/features/provider-selection.html",
    "heading": "The model picker",
    "anchor": "model-picker",
    "body": "Every chat has a model dropdown in its header, labelled with the current model and provider. It lists both providers’ catalogs grouped by provider: Ollama, with a green tick when it’s running or an amber warning when it isn’t, and API, which lists every model the endpoint returns (or Not connected when there is no…"
  },
  {
    "title": "Provider selection",
    "url": "pages/features/provider-selection.html",
    "heading": "When a request fails",
    "anchor": "request-errors",
    "body": "A failed reply ends with a one-line warning that names the provider and base URL, then says what went wrong in plain words - for example “Ollama (http://localhost:11434) - could not reach the endpoint. Is it running and the URL correct?” The common cases: Out of memory - “ran out of memory loading or running the…"
  },
  {
    "title": "Local model management",
    "url": "pages/features/model-management.html",
    "heading": "Local model management",
    "anchor": "",
    "body": "The Models page, opened from the sidebar, is a full management surface for the local Ollama catalog, plus a read-only listing of the catalog reachable through your OpenAI-compatible endpoint."
  },
  {
    "title": "Local model management",
    "url": "pages/features/model-management.html",
    "heading": "The library",
    "anchor": "library",
    "body": "Every installed Ollama model gets a tile showing its name, family and on-disk size. Click a tile to open it in the Models editor, or use New chat on the tile to start a chat in that model. The page header, laid out like the Spaces, Snippets and Library pages, and each tile’s ⋯ menu offer: Pull model - type a tag…"
  },
  {
    "title": "Local model management",
    "url": "pages/features/model-management.html",
    "heading": "Bare names and :latest",
    "anchor": "latest-tag",
    "body": "Ollama lists a model you pulled as llama3.2 under its full tag, llama3.2:latest. Loach treats the two spellings as one model everywhere: a pull or a duplicate under either name is the same model, a default typed without a tag is unpinned when you delete the tagged model, and a chat stores the full tag, so it finds…"
  },
  {
    "title": "Local model management",
    "url": "pages/features/model-management.html",
    "heading": "The Models editor",
    "anchor": "editor",
    "body": "Opening a model loads its configuration from Ollama into a form. The header shows the tag with a row of chips under it - family, parameter count, quantization, format and size on disk - next to a New chat button and a ⋯ menu that holds Delete model; the Models › tag breadcrumb above it takes you back. You can…"
  },
  {
    "title": "Local model management",
    "url": "pages/features/model-management.html",
    "heading": "Parameters",
    "anchor": "editor-parameters",
    "body": "Each parameter is a row with its name, its Modelfile key, a line saying what it does and a value field. A value becomes a PARAMETER line in the Modelfile; an empty field, shown as Inherited, keeps the base model’s value, and the ✕ beside a value clears it back to that. The rows are grouped into Sampling, Length…"
  },
  {
    "title": "Local model management",
    "url": "pages/features/model-management.html",
    "heading": "Stop sequences",
    "anchor": "stop-sequences",
    "body": "The reply ends when the model writes one of these. Type one into the field under Stop sequences and press Enter or Add; each is a chip you can remove, and each becomes a PARAMETER stop line. Newlines, tabs, carriage returns and backslashes show as \\n, \\t, \\r and \\\\, and you type them the same way, so the common…"
  },
  {
    "title": "Local model management",
    "url": "pages/features/model-management.html",
    "heading": "Modelfile safety",
    "anchor": "modelfile-safety",
    "body": "Save as new model refuses to compile a Modelfile that would smuggle in extra directives via a malicious base tag, system block or template block. The base tag may use letters, digits,., _ and - in any number of / -separated segments, plus one optional :tag, after an optional host:port/ for a private registry - so…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Per-chat parameters",
    "anchor": "",
    "body": "Every chat has a slide-out Parameters panel on the right of the window. It exposes the knobs the provider offers and remembers per-chat overrides so you can dial each conversation independently."
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Simple and Advanced modes",
    "anchor": "simple-advanced",
    "body": "The panel has two views: Simple - the Thinking toggle, Context Length, image scaling, tone and the per-chat Additional instructions box. Deliberately terse so the common knobs are reachable without scrolling. Advanced - adds Temperature, Top-P, Top-K, Min-P, Max Tokens, Repeat Penalty, Frequency and Presence Penalty…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "How the values cascade",
    "anchor": "cascade",
    "body": "What a chat actually sends to the model is a merge of several layers. From broadest to narrowest, with later layers winning: App defaults - a universal fallback: temperature 0.7, top-p 0.95, top-k 40, min-p 0.05, max tokens 4096, repeat penalty 1.1, no frequency or presence penalty, and a random seed. The context…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Settings reference",
    "anchor": "settings-reference",
    "body": "A short description of every knob the panel exposes, grouped the way the panel groups them. Anything tagged Ignored by OpenAI providers is sent to Ollama only - OpenAI-compatible endpoints decide that knob server-side, and the panel dims it on those chats. Temperature, Top-P, Max Tokens, both penalties and Seed are…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Thinking",
    "anchor": "ref-thinking",
    "body": "Thinking - lets the model reason step-by-step before replying. Adds latency on long answers but often improves quality on complex prompts. Only takes effect on models that advertise thinking capability; ignored by OpenAI providers. See Thinking toggle."
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Sampling",
    "anchor": "ref-sampling",
    "body": "Temperature 0–1 - controls randomness. Lower stays focused and predictable; higher gets more creative and varied. Capped at 1 because output usually breaks down beyond that. A Modelfile can still set more - the readout then shows the real value, such as 1.2, with the slider at its end. Top-P 0–1 - nucleus sampling.…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Length",
    "anchor": "ref-length",
    "body": "Context Length (num_ctx) - how much conversation history the model can see at once. Larger windows remember more but use more VRAM. Snaps to power-of-two stops (4K → 1M); a Modelfile value off the stops, such as 2048, still reads as is. An Ollama chat that hasn’t set its own uses the model’s Modelfile value, or else…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Repetition",
    "anchor": "ref-repetition",
    "body": "Repeat Penalty 0.8–2.0 - penalizes tokens the model has just used, discouraging loops. 1.0 is off; much above 1.3 starts to sound robotic. Ignored by OpenAI providers. Frequency Penalty −2 to 2 - pushes down tokens in proportion to how often they’ve already appeared in this reply. Negative values encourage repetition…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Performance",
    "anchor": "ref-performance",
    "body": "GPU Layers (num_gpu) - how many model layers to offload to the GPU. Blank = the model’s default when its Modelfile sets one, otherwise Ollama auto-detects; 0 = CPU only; a positive whole number = explicit layer count (useful when a model almost fits but its KV cache spills off the GPU). The clear button next to the…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Reproducibility",
    "anchor": "ref-reproducibility",
    "body": "Seed - a fixed integer makes the model’s output reproducible for the same input. Leave empty for a fresh random seed each run. The dice button generates a random seed in place, and the clear button goes back to random. Only whole numbers are accepted, below 2 53 either way; anything else reverts to the seed in effect."
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Images",
    "anchor": "ref-images",
    "body": "Image scaling - how images are scaled down before they reach the model in this chat: Default follows the chat’s Space, or else the app setting (Settings → Features → Image scaling; Library images check Settings → Library first); Scale down caps the longest side in pixels or shrinks to a percentage; Original sends…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Prompt layering",
    "anchor": "ref-prompt-layering",
    "body": "Tone - style modifier appended after the system prompt. When not set per chat, it falls back to the tone of the chat’s agent, if that sets one, and then to the global default (Settings → General ). The row highlights the tone in effect. See Tones. Additional instructions (this chat) - free-form instructions for this…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Thinking toggle",
    "anchor": "thinking",
    "body": "The Thinking row is always shown, but it only switches on for Ollama models whose capabilities include thinking. On other models it is disabled with This model doesn’t support a thinking step; on OpenAI-compatible chats it is disabled and reads off. It sets the think parameter on the chat request, which Loach sends…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Default context length",
    "anchor": "default-context-length",
    "body": "Settings → Features → Default context length sets the context window an Ollama chat gets when nothing more specific sets one. Pick 4K, 8K, 16K, 32K, 64K or 128K; it starts at 16K (16,384 tokens), and the onboarding wizard offers the same choice. A bigger window remembers more of the conversation but uses more VRAM…"
  },
  {
    "title": "Per-chat parameters",
    "url": "pages/features/parameters.html",
    "heading": "Per-chat instructions",
    "anchor": "system-prompt",
    "body": "The Additional instructions (this chat) box at the bottom of the panel holds instructions for this chat only; it saves when you click away. They replace your global custom instructions for this chat. A new chat starts with a copy of the global instructions in this box, so editing the global ones later only reaches…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Agents and tones",
    "anchor": "",
    "body": "An agent is a saved setup for a kind of work: instructions, optionally a model and its settings, the tools it may use and how many tool rounds a reply gets, plus a tone, starter prompts, a memory switch, a folder and Library sources. Pick one for a chat and the chat works that way until you pick another. A tone is a…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "The Agents & Skills page",
    "anchor": "agents-page",
    "body": "Agents live on the Agents & Skills page: the robot icon in the sidebar, between Snippets and Models. The page has two tabs, Agents and Skills (see Agent Skills ), and reopens on the one you used last. The Agents tab lists Your agents, sorted by name, then the five Built-in ones, with Import and New agent in the page…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Built-in agents",
    "anchor": "built-in",
    "body": "Five agents come with Loach. They are the former personas: a fixed set of instructions each, picked like any other agent. Code Reviewer - bug hunts, security checks, blunt PR feedback. Writing Editor - tightens prose and emails without flattening voice. Brainstorm Partner - diverges first, converges later, pushes…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Making and editing agents",
    "anchor": "create",
    "body": "Click New agent - or Create your first agent while you have none - to open the editor, a dialog with five pages listed down its left side. Only the name is required; everything else has a default that leaves the chat as it is. Click one of your agents’ cards to edit it in the same dialog."
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "General",
    "anchor": "editor-general",
    "body": "Icon and Name - click the icon to pick one of 21. The name can be up to 80 characters and doesn’t have to be unique. Description - one line of up to 200 characters on what the agent is for. It shows on the card and in the + menu, and it is what other chats’ models are told about a sub-agent. Sub-agent - off by…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Instructions",
    "anchor": "editor-instructions",
    "body": "The instructions box - what the agent is for and how it works, up to 50,000 characters. The text is sent ahead of your own instructions with every message, and template variables such as {{USER_NAME}} and {{CURRENT_DATE}} work in it. Tone - Chat’s tone (the default) sets none; pick one of the nine tones and the…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Model",
    "anchor": "editor-model",
    "body": "The model picker starts on Chat’s model, which leaves each chat on the model it has. Pick a model from either provider and a chat switches to it when it picks the agent. Under it, Model settings holds four number fields - leave one empty to keep the chat’s own value - followed by a Thinking choice. Setting Accepts…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Tools",
    "anchor": "editor-tools",
    "body": "Two choices decide what the agent may use: All tools (the default) is everything the chat would get anyway, and Only selected is just the ones you tick. With Only selected a list of groups appears, each with a Select all link that turns into Clear; nothing ticked means no tools at all. Built-in tools - the built-in…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Knowledge",
    "anchor": "editor-knowledge",
    "body": "Library sources - Add from Library links datasets, texts, files and links from your Library. Every chat with the agent draws on them, beside the chat’s own sources and its Space’s. A saved link has a switch, so you can turn a source off without removing it. Folder - Choose… picks a folder in the system dialog, with…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Saving",
    "anchor": "saving",
    "body": "Nothing is stored until you press Create agent (Save for an existing agent), the folder and Library sources included - so a new agent can have both from the start. The bottom bar shows Unsaved changes while there are any. If a value is out of range, the save stops, the editor jumps to the page with the problem and…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Duplicating and deleting",
    "anchor": "duplicate-delete",
    "body": "Duplicate - opens the new-agent editor with every field copied and the name Name (copy). The copy also starts with the Library sources that are switched on for the original, listed on the Knowledge page so you can take some off first. The folder isn’t copied. Nothing exists until you press Create agent. Delete - asks…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Picking an agent for a chat",
    "anchor": "pick",
    "body": "There are four ways to run a chat as an agent: The + menu - click + next to the message box and open Agent, the last entry, which shows the current agent’s name. Its submenu lists No agent, Your agents and the Built-in ones, each with its description and a check mark on the current one, and ends with Manage agents……"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "The agent chip",
    "anchor": "agent-chip",
    "body": "The chat’s agent shows as an accent-tinted chip above the message box, first in the row: after it come the tone chip, the chips of any skills the agent preloads or the chat has loaded, any Library source chips and, past a divider, attachments. Hover the chip for the agent’s description; click its × to go back to no…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "A Space’s default agent",
    "anchor": "space-default",
    "body": "A Space can name the agent its new chats start as: open the Space’s Settings tab and choose one under Default agent. The message box on the Space’s page then already shows that agent’s chip. Pick another agent, or No agent, before your first message to start that one chat differently. Chats that already exist, and…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Starter prompts",
    "anchor": "starter-prompts",
    "body": "An empty chat that runs as one of your agents with starter prompts shows them as the pills under the message box, in place of the usual new-chat pills. Click one to put its text in the message box; it isn’t sent until you send it. Built-in agents have no starter prompts, so they keep the usual pills."
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "What an agent sets and what wins",
    "anchor": "what-applies",
    "body": "Some of an agent is read fresh with every message, and some is copied onto the chat at the moment you pick it. The difference decides what you can still change in the chat and what an edit to the agent reaches. Part What happens in the chat Instructions Sent first with every message, ahead of your own instructions.…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "When edits reach existing chats",
    "anchor": "edits-reach",
    "body": "From the next message - instructions, tone, the memory switch, Library sources, the tool list, preloaded skills and the round limit. Every chat using the agent follows an edit to these with its next message. Only when picked again - the model and the model settings. Chats that already run as the agent stay as they…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Import and export",
    "anchor": "import-export",
    "body": "Export in the … menu of one of your agents saves it as a Markdown file named after the agent: a --- header with its settings, then its instructions. --- name: \"Code Reader\" description: \"Finds where things are in a project folder\" icon: search model: \"ollama/qwen3:8b\" tools: builtin:list_directory…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Claude Code agent files",
    "anchor": "claude-code-files",
    "body": "Agent files written for Claude Code import too, as far as Loach has the same things: Name, description and instructions - come across as they are. Tools - Claude Code’s tool names are mapped to the file tools: Read to read_file, Grep to search_files, Glob to find_files, LS to list_directory, Write to write_file, and…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Backups",
    "anchor": "backups",
    "body": "A full backup includes your agents and their Library links, and chats and Spaces keep their agent through a restore. An agent’s folder is left out, as a chat’s is: a path means nothing on another machine. Because backups now hold agents, Loach 1.7 and older refuse to restore one made by 1.8 or later."
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Tones (style)",
    "anchor": "tones",
    "body": "A tone is appended after the agent’s instructions and yours, biasing the delivery without changing the role. Default - the model’s natural voice, no override. Direct - leads with the point; drops hedges and preamble. Detailed - thorough coverage with caveats and reasoning. Casual - plain English, conversational.…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "How they stack",
    "anchor": "how-they-stack",
    "body": "At send time the system prompt is assembled in this order: Folder note and project instructions - when the chat has a working folder and its agent allows a file tool. Loaded skills - the instructions of the skills loaded in the chat, the agent’s preloaded ones included. The agent’s instructions - the role. Your…"
  },
  {
    "title": "Agents and tones",
    "url": "pages/features/agents.html",
    "heading": "Private Chat",
    "anchor": "private-chat",
    "body": "Private Chat has no agents: no Agent menu, no @ list, no slash commands, no tools and no sub-agents, and your own agents can’t be used there. Its panel still has a Persona row of pills instead - None and the same five roles as the built-in agents - next to a Tone row with the nine tones. It layers them the same way…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Sub-agents",
    "anchor": "",
    "body": "A sub-agent is one of your agents that a chat’s model can hand a self-contained task to. It works on the task in a fresh conversation of its own, with its own instructions and tools, and only its final answer comes back - so the files and search results it went through never fill the chat’s context window."
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "What they are for",
    "anchor": "why",
    "body": "Exploring a folder, searching, or reading a lot to answer one question fills a context window with material the model needs only long enough to reach the answer. A small local model runs out of room fast. Hand that reading to a sub-agent and the chat’s model gets back a few paragraphs - the findings, file paths or…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Turning sub-agents on",
    "anchor": "enable",
    "body": "Two switches have to be on, and one of them already is: Settings → Tools → Sub-agents - the app-wide switch, on by default. It is the last row of the Tools tab: “Lets the model hand a task to one of your agents with Sub-agent on. Only its answer comes back, saving context.” Sub-agent, per agent - off by default. Open…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Who may hand tasks to whom",
    "anchor": "allow-lists",
    "body": "A chat with no agent, or a built-in one - may hand tasks to every agent that has Sub-agent on. A chat running as one of your agents - the same, if that agent’s tools are set to All tools. If they are set to Only selected, only the agents ticked under Sub-agents on its Tools page. Never itself - a chat’s own agent is…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "When the model is offered it",
    "anchor": "when-offered",
    "body": "The model can only delegate in a reply where all of this holds: the Sub-agents switch is on; there is at least one sub-agent the chat may hand tasks to; the chat has at least one other tool for that reply - a built-in tool, the file tools, an MCP tool or skills - or its agent ticks a sub-agent in its tool list. So…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "How a hand-off works",
    "anchor": "how-it-works",
    "body": "The model calls a built-in tool named delegate with two things: the sub-agent’s name and the task. The sub-agent can’t see the chat, so the task has to carry everything it needs - what to find out or do, any paths or names, and what to put in the answer. The call itself never asks for approval. The sub-agent then…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "What the sub-agent gets, and doesn’t",
    "anchor": "what-it-gets",
    "body": "Part For a hand-off Instructions Its own agent’s instructions, with template variables filled in and the date line when that is on. Loach adds a note that it is working for another assistant, which sees only its final reply, so it should answer completely and not ask questions back. The conversation None of it. It…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Following its work",
    "anchor": "live-cards",
    "body": "While it works - the reply’s tool line reads Working with agent … and, while collapsed, shows the last two lines of what the sub-agent is writing or thinking. The delegate card - expand the tool-call block and the hand-off is a card titled delegate → agent. Open it for its arguments (the agent and the task), a…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Approvals",
    "anchor": "approvals",
    "body": "A sub-agent’s tool calls ask for approval exactly as the chat’s own do, and the card names the agent: “Allow the agent agent to …?” for a file change or a script, or “Allow server to run tool for the agent agent?” for an MCP tool. The buttons are the usual ones. It runs in the same chat, so an Allow tool for this…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Handing off a task yourself: /delegate",
    "anchor": "delegate-command",
    "body": "You don’t have to wait for the model to decide. Type /delegate <agent> <task> and the task is sent as your message, handed to that sub-agent first, and the chat’s model then reads the sub-agent’s answer and replies with it. /delegate Code Reader: find where login is handled and list the files involved The name comes…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Rounds and other limits",
    "anchor": "limits",
    "body": "A sub-agent’s rounds come out of the reply’s own tool rounds - 10 by default, or the Max tool rounds of the chat’s agent. The reply keeps one round back to answer with, and the sub-agent gets at most its own agent’s Max tool rounds of the rest. Reply’s limit When it delegates Sub-agent’s own limit Rounds the…"
  },
  {
    "title": "Sub-agents",
    "url": "pages/features/sub-agents.html",
    "heading": "Providers and Private Chat",
    "anchor": "providers-private-chat",
    "body": "Sub-agents work the same with Ollama and with an OpenAI-compatible server. Private Chat never has them: it has no tools, no agents and no slash commands."
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "Custom instructions",
    "anchor": "",
    "body": "Custom instructions are the system prompt Loach sends with your messages. You can write them globally, for a single chat or for a whole Space - but they don’t merge: exactly one set applies to a chat, so it’s worth knowing which one wins."
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "Where to set them",
    "anchor": "where-to-set",
    "body": "Global - Settings → General → Custom instructions, also offered by setup’s Add custom instructions step. Each new chat starts with a copy of them. Per-chat - the Additional instructions (this chat) field in the chat’s Parameters panel, saved when you click away. Or type /instructions <text>; a bare /instructions…"
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "Precedence",
    "anchor": "precedence",
    "body": "Loach picks one set of instructions per chat, in this order: The Space’s instructions, if the chat is in a Space that has any. They replace both the global and the chat’s own instructions. Otherwise the chat’s own instructions, if its field isn’t empty. Otherwise your global custom instructions. Because a new chat…"
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "What else goes into the system prompt",
    "anchor": "other-layers",
    "body": "The winning instructions are the core of the system prompt, but not all of it. Around them, Loach adds: Agent and tone - when the chat runs as an agent, the agent’s instructions go in front of yours. The tone goes last: the chat’s own, else its agent’s, else your default. See what an agent sets and Tones. Folder note…"
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "Compaction summaries",
    "anchor": "compaction-summaries",
    "body": "When you compact a chat, Loach stores the summary at the top of the chat’s own instructions field, between [Loach: earlier conversation summary] and [End of Loach summary] markers. It doesn’t count as your instructions: it goes in front of whichever instructions win, so a compacted chat with no instructions of its…"
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "Project instructions (LOACHFILE.md)",
    "anchor": "loachfile",
    "body": "When a chat works in a folder (with Settings → Tools → Workspace files on), a LOACHFILE.md at the folder’s root is added to every message: how to run the tests, what not to touch, house style. A folder without one uses the CLAUDE.md or AGENTS.md it may already keep for another coding agent, unless you switch Use…"
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "Template variables",
    "anchor": "template-variables",
    "body": "Global instructions, Space instructions, per-chat instructions and an agent’s instructions can use these placeholders; Loach substitutes them each time it sends a message. Snippet bodies can use them too - there they’re filled in when the snippet runs. Placeholders typed into an ordinary message, or inside a source…"
  },
  {
    "title": "Custom instructions",
    "url": "pages/features/custom-instructions.html",
    "heading": "Examples",
    "anchor": "examples",
    "body": "“Always reply in Polish unless I write to you in English.” “You are a senior product manager. Push back on vague requirements and ask clarifying questions before answering.” “When writing code, prefer Python 3.12 with type hints and f-strings. Skip explanatory comments unless asked.” “Cite a source for every factual…"
  },
  {
    "title": "Generation stats",
    "url": "pages/features/generation-stats.html",
    "heading": "Generation stats",
    "anchor": "",
    "body": "Every finished assistant reply shows a small metrics chip under the bubble, next to its … menu. It gives you a quick read on how the model performed without leaving the conversation."
  },
  {
    "title": "Generation stats",
    "url": "pages/features/generation-stats.html",
    "heading": "What you see",
    "anchor": "what-you-see",
    "body": "The chip reads like ⏱ 42.3 tok/s · 512 tok · 12.10s: Tokens per second - how fast the reply was generated. Useful for comparing models on your hardware at a glance. Tokens - the completion tokens of this reply; the prompt isn’t counted. When the model used tools, every round of the reply is added up, along with what…"
  },
  {
    "title": "Generation stats",
    "url": "pages/features/generation-stats.html",
    "heading": "Where the numbers come from",
    "anchor": "when-its-missing",
    "body": "Ollama - reports the token count itself, and the rate uses Ollama’s own generation time, so model loading and prompt processing don’t drag it down. OpenAI-compatible - the count comes from the endpoint’s usage report when it sends one; it follows the reply’s last chunk, and Loach reads on for it (up to 2 seconds on a…"
  },
  {
    "title": "Generation stats",
    "url": "pages/features/generation-stats.html",
    "heading": "Stopped and failed replies",
    "anchor": "cancelled-replies",
    "body": "The numbers arrive only when a reply completes. A reply you stop, one that Respond now pre-empts, and one that ends in an error - including one the server cuts off mid-reply - keep their partial text but get no chip. See Concurrency & queue for details on how partial output is preserved. A reply that ran into a limit…"
  },
  {
    "title": "Generation stats",
    "url": "pages/features/generation-stats.html",
    "heading": "Totals for a chat",
    "anchor": "stats-command",
    "body": "Type /stats in the composer for a summary of the open chat: the message count (user and assistant), the assistant tokens across every reply that has a chip, the average tokens per second, the last reply’s numbers, and the model and provider. The average divides the total tokens by the total elapsed time, so on Ollama…"
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "Markdown rendering",
    "anchor": "",
    "body": "Every assistant turn is rendered as GitHub-flavoured Markdown as the response streams. You see formatted output the moment the tokens arrive, not after the model finishes."
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "What works out of the box",
    "anchor": "what-works",
    "body": "Headings, lists, blockquotes - standard CommonMark. Tables - GitHub-style pipe tables with alignment. Task lists - items written as - [] and - [x] render as read-only checkboxes. Strikethrough and autolinks - ~~text~~ is struck through, and bare URLs become links. Footnotes - reference markers in the text, with the…"
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "Copying and selecting",
    "anchor": "copy-and-select",
    "body": "Right-click any message bubble for a quick menu: Copy - the text you have selected inside that bubble, or the whole message when nothing is selected - and Select all, which highlights just the body text and leaves the metrics line and toggles out of the selection. Each bubble also has a … menu below it for the…"
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "Your own messages",
    "anchor": "long-prompts",
    "body": "Your own messages are not rendered as Markdown: they show exactly as you typed them, line breaks included. Bubbles that paste in dozens of lines clamp to the first ten lines with a Show more toggle (and Show less to fold them again), so the assistant’s reply does not get pushed off-screen by your own input."
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "Regenerate the last reply",
    "anchor": "regenerate",
    "body": "The last assistant message in a chat carries a Regenerate action, and the /regenerate slash command does the same. Triggering it re-sends the preceding user turn - images included - and streams a fresh answer in place of the old one. The old reply stays until the new one starts, so a regenerate you cancel while it…"
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "Thinking traces",
    "anchor": "thinking-traces",
    "body": "For reasoning-capable models, the chain-of-thought stream is rendered into a separate block above the answer, collapsed under a Thinking header (Thinking… while it streams). Expand it to audit how the model got there, and fold it away again when you only care about the final answer. Below it, a reply that drew on…"
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "Tool-call blocks",
    "anchor": "tool-calls",
    "body": "When the model calls tools - a built-in tool, a file tool in the chat’s working folder, a script, a skill or one served by an MCP server - the calls collapse into a single header above the answer, styled like the thinking block: “Called tool tool” for one call, “Called N tools” for more, “Calling tool tool…” or…"
  },
  {
    "title": "Markdown rendering",
    "url": "pages/features/markdown.html",
    "heading": "Notes at the end of a reply",
    "anchor": "reply-notes",
    "body": "When a reply ends for a reason other than the model finishing, Loach says so in an italic ⚠ line under whatever text arrived. These lines are for you: they stay in the transcript but are left out of what goes back to the model with your next message. An error - the provider failed or dropped the connection. See…"
  },
  {
    "title": "LaTeX math",
    "url": "pages/features/math.html",
    "heading": "LaTeX math",
    "anchor": "",
    "body": "Formulas in assistant replies are typeset with KaTeX - no setting to hunt for. Display and inline delimiters, ```math fences and the loose TeX symbols models sprinkle into prose all render as you would expect, while a $ that means money stays money."
  },
  {
    "title": "LaTeX math",
    "url": "pages/features/math.html",
    "heading": "What renders",
    "anchor": "delimiters",
    "body": "Display math - $$…$$ and \\[…\\]. One written on a single line is promoted to a centred display block when it sits on that line alone; in the middle of a sentence it renders inline. Inline math - \\(…\\) and $…$ (subject to the currency rule below). Math fences - a fenced code block tagged math renders as a display block…"
  },
  {
    "title": "LaTeX math",
    "url": "pages/features/math.html",
    "heading": "Currency-safe $…$",
    "anchor": "currency",
    "body": "$ doubles as a currency sign, so a single-dollar span only typesets when it actually reads as math: the content must hug both delimiters, stay on one line and run no longer than 200 characters, not follow a word character and not be chased by a digit. In practice: Stays prose - “it costs $5 and $10”, “between…"
  },
  {
    "title": "LaTeX math",
    "url": "pages/features/math.html",
    "heading": "Bundled, lazy and offline",
    "anchor": "offline",
    "body": "KaTeX ships inside the installer like the rest of the app - the script, its stylesheet and its fonts. Nothing is fetched over the network; the window’s content-security policy would block it if anything tried. What is deferred is only when the engine is read from disk and parsed: it loads the first time a reply in…"
  },
  {
    "title": "Code blocks & canvas",
    "url": "pages/features/code-canvas.html",
    "heading": "Code blocks & canvas",
    "anchor": "",
    "body": "Every fenced code block in an assistant reply is syntax-highlighted, line-numbered and comes with a small toolbar. For longer snippets, its Open button pops the block into the code canvas - a wider, easier-to-read panel alongside the conversation - where HTML can also be previewed as a page."
  },
  {
    "title": "Code blocks & canvas",
    "url": "pages/features/code-canvas.html",
    "heading": "Inline actions",
    "anchor": "inline-actions",
    "body": "Each code block has a header showing its language (or text when the model didn’t tag one) and three buttons, four on an HTML block: Preview - HTML blocks only: open the canvas on the rendered page (the tooltip reads Preview in canvas ). See HTML preview. Open - pop the block out into the canvas panel (the tooltip…"
  },
  {
    "title": "Code blocks & canvas",
    "url": "pages/features/code-canvas.html",
    "heading": "The canvas panel",
    "anchor": "canvas-panel",
    "body": "The canvas opens in the right-hand slot of the window and holds one snippet at a time - opening another block replaces it. It shows: Header - a close button, the title (Code Canvas, Text canvas for plain text, or the file name when opened from an attachment) and a badge with the language. VS Code - write the snippet…"
  },
  {
    "title": "Code blocks & canvas",
    "url": "pages/features/code-canvas.html",
    "heading": "HTML preview",
    "anchor": "html-preview",
    "body": "An HTML code block (tagged html or htm) has a Preview button that opens the canvas straight on the rendered page. An .html or .htm attachment opens in the canvas too, on its code. Either way, a Code / Preview switch under the canvas header flips between the source and the page. Scripts start off - a preview first…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Slash commands",
    "anchor": "",
    "body": "Type / as the first character in the composer to open the command palette - a floating list that filters as you type. It is the fastest way to run chat actions, switch model or agent, load a skill, manage memory, fetch a URL and more without lifting your hands off the keyboard."
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "The command palette",
    "anchor": "palette",
    "body": "The palette opens when the composer text starts with / and narrows to the commands whose names begin with what you type - /re leaves /rename, /regenerate and /remember. Text that goes on with a space or a second slash, such as // note or / aside, doesn’t open it and is sent as an ordinary message. Each row shows the…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Where the results appear",
    "anchor": "results",
    "body": "A command that does something confirms with a short toast (Renamed chat, Switched model ). One that fails says why in a Command failed toast - for example No active chat. Start one with /new first. when a command needs an open chat and none is open - and stays in the composer so you can fix it and run it again.…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "The commands",
    "anchor": "commands",
    "body": "Commands are grouped the way /help lists them. <arg> is required, [arg] optional; a command shown without an argument takes none and refuses one rather than dropping it (/regenerate doesn’t take arguments. ). Most act on the chat that is open. On a Space’s page the composer starts a new chat, so there is no chat to…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Chat",
    "anchor": "cmd-chat",
    "body": "Command What it does /new Start a new chat. Typed on a Space’s page, it creates the chat in that Space, opens it and takes along any Library sources you picked in that page’s composer. A chat you’ve just started from a Space’s page counts too, until you open another chat or page. Anywhere else the new chat is outside…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Model & agent",
    "anchor": "cmd-model-agent",
    "body": "Command What it does /model [name] Switch the current chat’s model. An exact model id or display name wins; otherwise every model whose id or name contains what you typed matches, and several matches are listed so you can be more specific. When Ollama and an OpenAI-compatible server both have a model with the same…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Listings",
    "anchor": "cmd-listings",
    "body": "Command What it lists /list models Every model from both providers, with its provider. /list agents The built-in agents, then your own with the model each one sets, and what each does. /list spaces Your Spaces. The one whose page is open - or whose page you started the current chat from - is marked active. /list…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Prompts",
    "anchor": "cmd-prompts",
    "body": "Command What it does /instructions <text> Set the current chat’s own instructions - the Additional instructions in the parameters panel. Line breaks are kept. /instructions clear Clear them. /instructions On its own, show the chat’s current instructions. A compaction summary stored with them is kept whichever form…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Memory & Spaces",
    "anchor": "cmd-memory-spaces",
    "body": "The memory commands work on one list: on a Space’s page, that Space’s; in a chat that belongs to a Space, that Space’s; anywhere else, your global memories. See Spaces and Memory. Command What it does /remember <fact> Save a fact to that list. Refused when the Space’s memory is switched off - or, outside a Space…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Tools & web",
    "anchor": "cmd-tools-web",
    "body": "Command What it does /tools List the tools exposed by your enabled MCP servers, server by server; a server that can’t be reached shows its error. Built-in tools aren’t listed. /web-fetch on|off Turn Web fetch on or off for every chat - the same switch as in Settings → Tools. /fetch <url> Fetch one page now and show…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "App",
    "anchor": "cmd-app",
    "body": "Command What it does /settings [tab] Open Settings, optionally on a tab: general, providers, features, tools, library, appearance, mcp, archive, data, security, updates or about. /theme light|dark|system Set the Color mode in Settings → Appearance. The repaint is the confirmation. /lock Lock Loach now, like Ctrl +…"
  },
  {
    "title": "Slash commands",
    "url": "pages/features/slash-commands.html",
    "heading": "Recent commands",
    "anchor": "recent",
    "body": "Above those groups sits a Recent group: up to four of the commands you ran last that match what you’ve typed, hoisted out of their normal groups. Loach keeps the last six command names in its settings rather than per session, so the group is useful on the first / after a restart instead of only once you have already…"
  },
  {
    "title": "Context & compaction",
    "url": "pages/features/context-compaction.html",
    "heading": "Context & compaction",
    "anchor": "",
    "body": "A slim context-usage bar sits just below the message box and shows how much of the model’s context window the chat is using. When a conversation grows long, Compact context frees space without throwing away your scrollback."
  },
  {
    "title": "Context & compaction",
    "url": "pages/features/context-compaction.html",
    "heading": "The context-usage bar",
    "anchor": "usage-bar",
    "body": "The bar appears once a chat has messages. It reports used / total tokens and a percentage, and turns amber from 70% and red from 90%. Click it for a popover that breaks the estimate down: System prompt - the instructions the chat sends: its Space’s instructions in a Space, otherwise this chat’s own (or your global…"
  },
  {
    "title": "Context & compaction",
    "url": "pages/features/context-compaction.html",
    "heading": "When the window fills up",
    "anchor": "cut-off",
    "body": "The prompt and the reply share the window. If they fill it while the model is still answering, the reply stops and ends with an italic line: ⚠ Cut off: the context window is full. That is a different limit from Max Tokens, which caps the reply alone and ends it with ⚠ Cut off at the Max Tokens limit - raising Max…"
  },
  {
    "title": "Context & compaction",
    "url": "pages/features/context-compaction.html",
    "heading": "Compact context",
    "anchor": "compact",
    "body": "Press Compact context in the bar’s popover, or use the /compact slash command. Loach asks the chat’s own model to summarise the older turns as short bullet points - your goals, decisions, key facts and open threads - and keeps that summary with the chat’s instructions. The four most recent messages stay as they are…"
  },
  {
    "title": "Context & compaction",
    "url": "pages/features/context-compaction.html",
    "heading": "When you can compact",
    "anchor": "when-available",
    "body": "The popover button - enabled once the chat has at least six messages that haven’t been compacted yet and at least a quarter of the window is in use. /compact - only needs the six messages. Not while a reply is running - the summary is written by the model, so compaction is refused while a reply is streaming, waiting…"
  },
  {
    "title": "Context & compaction",
    "url": "pages/features/context-compaction.html",
    "heading": "Where the summary lives",
    "anchor": "summary-and-instructions",
    "body": "The summary is stored with the chat’s own instructions, so you can read - and edit - it in the Additional instructions box of the parameters panel, between the [Loach: earlier conversation summary] and [End of Loach summary] markers. It doesn’t count as an instruction, though: it rides along with whichever…"
  },
  {
    "title": "Pinned responses",
    "url": "pages/features/pinned-responses.html",
    "heading": "Pinned responses",
    "anchor": "",
    "body": "Long chats bury good answers. Pin any assistant reply and it lands in a Pinned bar under the chat header, one click away no matter how far the conversation has scrolled on."
  },
  {
    "title": "Pinned responses",
    "url": "pages/features/pinned-responses.html",
    "heading": "Pinning a reply",
    "anchor": "pinning",
    "body": "Open the … menu below any assistant message and pick Pin this response. A pin is a bookmark, not an edit - the message still reaches the model exactly like every other turn. Unpin this response lives in the same menu, and the bar disappears with the last pin. Replies imported with Hide from transcript can’t be…"
  },
  {
    "title": "Pinned responses",
    "url": "pages/features/pinned-responses.html",
    "heading": "The Pinned bar",
    "anchor": "pinned-bar",
    "body": "One chip per pin - each pinned reply shows as a one-line chip under the chat header, in conversation order; with many pins the row scrolls sideways. Click a chip to scroll that response back into view; the bubble flashes so you can spot it. Readable previews - chip text is the response with its markdown stripped, so…"
  },
  {
    "title": "Pinned responses",
    "url": "pages/features/pinned-responses.html",
    "heading": "Where pins live",
    "anchor": "persistence",
    "body": "Pins are stored with the chat, so they survive restarts and travel in data backups. Forking a chat copies the pins on the replies the fork includes. Regenerate replaces the last reply with a new one, and a pin on that reply moves to the new one. Pinning a chat (from the sidebar row, the chat header menu, or the /pin…"
  },
  {
    "title": "Concurrency & queue",
    "url": "pages/features/concurrency.html",
    "heading": "Concurrency & queue",
    "anchor": "",
    "body": "Only one model generation runs at a time across all of your chats. Everything else waits in a FIFO queue - and you can always jump the line when you need to."
  },
  {
    "title": "Concurrency & queue",
    "url": "pages/features/concurrency.html",
    "heading": "One generation at a time",
    "anchor": "one-at-a-time",
    "body": "Local models are heavy on hardware: most of the time only one prompt can stream at once without thrashing VRAM or pinning the CPU. Loach enforces this at the application level, regardless of which chats or providers are involved. The benefit is predictable performance - no two chats fighting for the same GPU - and a…"
  },
  {
    "title": "Concurrency & queue",
    "url": "pages/features/concurrency.html",
    "heading": "The queue",
    "anchor": "the-queue",
    "body": "Send a prompt while another chat is busy and your request is parked. The chat’s row in the sidebar shows a spinner so you can see at a glance which chats are waiting, and the chat itself shows a Waiting for other chats to finish… card under your message. The queue is strictly first-in, first-out - earlier requests…"
  },
  {
    "title": "Concurrency & queue",
    "url": "pages/features/concurrency.html",
    "heading": "Respond now",
    "anchor": "respond-now",
    "body": "The waiting card in a queued chat has two buttons: Respond now - stops whatever generation is currently running (keeping its partial output, see below), moves this chat to the front of the queue and starts it immediately. Cancel - takes this prompt out of the queue. Your message stays in the transcript, and no reply…"
  },
  {
    "title": "Concurrency & queue",
    "url": "pages/features/concurrency.html",
    "heading": "Replies waiting for your approval",
    "anchor": "tool-approvals",
    "body": "When a reply pauses on a tool approval card - an MCP tool call, a script the model wants to run, or a change to a file in the chat’s folder - it keeps its turn, so other chats queue behind it until you answer - or until the card times out unanswered after 10 minutes. If the card is in a chat you aren’t looking at…"
  },
  {
    "title": "Concurrency & queue",
    "url": "pages/features/concurrency.html",
    "heading": "While Private Chat is open",
    "anchor": "private-chat",
    "body": "Opening Private Chat stops any regular reply that is streaming and holds the queue: nothing waiting in your regular chats starts until you close the overlay (or Loach locks, which ends the Private Chat session), and then the queue picks up where it left off."
  },
  {
    "title": "Concurrency & queue",
    "url": "pages/features/concurrency.html",
    "heading": "Cancelling and errors",
    "anchor": "cancel-and-error",
    "body": "Whether you stop a stream yourself (the send button becomes a stop button while streaming, or type /stop) or Respond now pre-empts it, whatever was written so far stays in the transcript. If the provider fails or drops the connection mid-reply, the partial output is kept too, and an italic ⚠ error line is added at…"
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "Private Chat",
    "anchor": "",
    "body": "An ephemeral chat surface for conversations that should leave no trace. Nothing is written to disk, nothing is remembered between sessions, and the transcript is wiped the moment the overlay closes or Loach locks. Open it from the ghost icon in the title bar."
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "Nothing is persisted",
    "anchor": "nothing-persisted",
    "body": "Unlike regular chats, Private Chat does not create a chat row, message rows, metrics, or an attachment store. The transcript lives entirely in memory. The moment you close the overlay - or Loach locks - everything is gone, including the picked model, persona, tone, per-chat instructions, and parameters-panel state.…"
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "Ollama only",
    "anchor": "ollama-only",
    "body": "The model picker inside Private Chat only lists Ollama models, and starts on the Ollama model of your most recently active chat (or the first model in the list that can chat - embedding models are passed over). Ollama’s cloud models - tags ending in :cloud or -cloud, which Ollama runs on ollama.com - are left out.…"
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "No tools",
    "anchor": "mcp-blocked",
    "body": "The model inside Private Chat gets no tools at all. Servers configured in Settings → MCP are not exposed: a tool call could side-channel the conversation out to a third party - that defeats the point. The built-in tools are left out too, even those you have switched on, because the overlay has nowhere to show a tool…"
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "Opening and closing",
    "anchor": "opening-and-closing",
    "body": "Open Private Chat from the ghost icon in the title bar, or with the /private slash command. It opens as a dark-only overlay above whatever you were doing, with the cursor in its composer. The overlay can only be dismissed by the explicit X in its header - clicking outside, pressing Esc, or otherwise stray-clicking…"
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "Attaching files",
    "anchor": "attachments",
    "body": "Attach files with the + button in the composer. The same 20 MB per-file cap and handling apply as in a regular chat (see Attachments ): text is added to your message, and images go to the model, sized by the app-wide Image scaling setting in Settings → Features - Private Chat has no setting of its own. The + button…"
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "Shaping layers",
    "anchor": "shaping-layers",
    "body": "Private Chat shapes the prompt with a persona, a tone and your own instructions - a smaller set than a regular chat has. Agents can’t be picked here: there is no Agent menu, @ list or /agent. Set the layers in the parameters panel (the sliders icon in the header); the active persona and tone show as chips above the…"
  },
  {
    "title": "Private Chat",
    "url": "pages/features/private-chat.html",
    "heading": "Parameters panel",
    "anchor": "parameters",
    "body": "A trimmed-down version of the regular parameters panel: Thinking (for models that support it), Context Length and a reset button, with no Advanced view. A note at the top says whether you are on the app defaults, the model’s Modelfile defaults or your own changes. The request carries exactly what the panel shows…"
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "Spaces",
    "anchor": "",
    "body": "A Space is a long-lived workspace built around a project: a codebase, a research question, an ongoing piece of writing. It bundles instructions, reference sources, a memory, a default model and a default agent. Every chat in a Space - started there or moved in later - inherits that context automatically."
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "What a Space holds",
    "anchor": "what-a-space-holds",
    "body": "Instructions - a system prompt for every chat in the Space. When set, it replaces both your global custom instructions and the chat’s own instructions. Reference sources - files uploaded to the Space, plus texts, files, links and datasets linked from your Library. Every chat in the Space can use them: the model gets…"
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "Creating and editing",
    "anchor": "lifecycle",
    "body": "Open the Spaces tab in the sidebar and click New Space. Give it a Name (up to 60 characters) and an optional Description, then Create - Loach opens the new Space. Enter in the name creates it, and so does Ctrl + Enter in the description; closing the dialog with something typed asks before discarding it. The Spaces…"
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "The Settings tab",
    "anchor": "settings",
    "body": "Default model - the model new chats in the Space start with. Pick Default model at the top of the list to use your default model from Settings → General. Switching model inside a chat still wins. Default agent - the agent new chats in the Space start as: a built-in one or one of yours, or No agent. The chat gets the…"
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "Moving chats in and out",
    "anchor": "moving-chats",
    "body": "A chat can join a Space after it started: pick Move to Space in its … menu - in the sidebar, the chat header or a Space’s Chats tab - and choose a Space (the current one has a check mark). Remove from Space, at the bottom of the same submenu, takes it out. From its next message the chat uses its new Space’s…"
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "Deleting a Space",
    "anchor": "deleting",
    "body": "Pick Delete Space from the … menu next to its title (or Delete in its tile’s menu on the Spaces page). The Space’s instructions, memories and uploaded files are deleted for good. Library sources stay in your Library, and its chats are kept: they leave the Space and carry on as regular chats."
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "Reference sources",
    "anchor": "sources",
    "body": "The Sources tab holds two kinds of reference material, listed together: Uploads - files you add with Upload. They belong to the Space: they’re stored only there and deleted with it. Library sources - datasets, texts, files and links added with From Library. They stay in your Library, so an edit there reaches the…"
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "How sources reach the model",
    "anchor": "source-mode",
    "body": "The Space’s Settings tab sets how its chats use the sources: Auto - the full text while the sources fit in half the context window, the most relevant excerpts once they don’t. Full text - always the whole text, cut short with a note if it can’t fit. Excerpts - always search the sources and give the model only the…"
  },
  {
    "title": "Spaces",
    "url": "pages/features/spaces.html",
    "heading": "Space memory",
    "anchor": "memory",
    "body": "Each Space has its own memory, on by default for a new Space. After every finished reply in the Space, Loach asks the chat’s model to pick out lasting facts about you, saves them, and adds them to the system prompt of every chat in the Space as a --- Space memory --- list. A toast with an Undo button announces every…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "Memory",
    "anchor": "",
    "body": "Loach can remember lasting facts about you - your role, the projects you work on, how you like answers - and bring them into later chats. There are two kinds: Space memory, kept separately for each Space, and global memories, which follow you into every chat. Facts stay in Loach’s local database, and you can review…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "Space memory and global memories",
    "anchor": "two-kinds",
    "body": "Space memory Global memories Switched on with The Memory switch on the Space’s Settings tab - on for every new Space Settings → Features → Global memories, or the Pick your defaults step of setup - off by default Learns from Chats inside that Space Chats outside any Space Sent with Chats inside that Space Every chat…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "How facts are captured",
    "anchor": "how-facts-are-captured",
    "body": "After each finished reply, Loach makes a second, hidden call to the same provider and model you’re chatting with and asks it to pick out durable facts about you - things that would still be true, and worth knowing, in an unrelated chat a month from now. On Ollama the call uses the chat’s own context length and GPU…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "Facts that change",
    "anchor": "facts-that-change",
    "body": "The extractor sees the facts it saved before, so when a turn shows one has changed - you moved city, reversed a preference, renamed a project - it rewrites that fact instead of adding a second one that contradicts it, and it removes a fact that no longer holds and has no replacement. Facts you added yourself, in the…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "Undo on every change",
    "anchor": "undo",
    "body": "Every change the extractor makes shows a toast with the fact and an Undo button, for about seven seconds: Saved to memory - a new fact. Undo deletes it. Updated memory - a rewritten fact. Undo restores the previous wording. Removed memory - a retired fact. Undo puts it back where it was, with its original date.…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "The memory editor",
    "anchor": "editor",
    "body": "A Space’s Memory tab and the Global memories dialog (Settings → Features → Manage global memories, which shows the count in brackets) use the same editor: Add a memory - type a fact and press Enter or click Add. Unavailable while that memory is switched off. Edit - click a fact’s text. Enter or clicking away saves…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "Saving a fact yourself: /remember",
    "anchor": "remember",
    "body": "Type /remember <fact> in the composer to save a fact directly. On a Space’s page, or in a chat inside a Space, it goes to that Space’s memory; anywhere else it goes to global memories. It follows the same switches: if that Space’s memory is off, or global memories are off, Loach tells you so - and where to turn it on…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "What the model sees",
    "anchor": "what-the-model-sees",
    "body": "Facts go into the system prompt of each message as short bulleted lists: a --- Global memory --- block and, in a Space, a --- Space memory --- block, after your instructions and any full-text sources. Each list sends the newest facts that fit within 60 facts and about 6,000 characters (roughly 1,500 tokens), so a…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "Agents and memory",
    "anchor": "agents",
    "body": "Each of your agents has a Memory switch, on the Knowledge page of its editor (Agents & Skills → Agents ). It’s on by default, and the built-in agents always have it on. Switch it off for an agent that should work without knowing you - a translator or a proofreader, say - and the chats that run as it: Get no memories…"
  },
  {
    "title": "Memory",
    "url": "pages/features/memory.html",
    "heading": "Privacy",
    "anchor": "privacy",
    "body": "Stored locally - facts live in Loach’s local database. They’re included in a backup export and removed by Settings → Data → Erase… (Remove my data or Factory reset ); see Data management. Deleting a Space deletes its memory. Cloud providers - with an OpenAI-compatible provider, the extraction call (your message, the…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Library",
    "anchor": "",
    "body": "The Library keeps the texts, files and links you give your models in one place - saved once, used in any chat, Space or agent. Sources are linked, not copied: edit an item in the Library and every chat, Space and agent using it gets the new version with its next message."
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "What it holds",
    "anchor": "what-it-holds",
    "body": "Texts - notes, specs or guidelines you write or paste with New text. Markdown works, and you can edit a text at any time. The title takes up to 120 characters; Ctrl + Enter in the text saves, and closing the editor with unsaved changes asks before discarding them. Files - Upload files, or drop them anywhere on the…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Datasets",
    "anchor": "datasets",
    "body": "A dataset is a named group of texts, files and links - “Thesis research”, say - so a whole set attaches to a chat or Space in one click. Create one with New dataset (a name of up to 80 characters and an optional description), or from a selection of items. Its card shows the mix (“3 texts · 2 files · 1 link”), the…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Managing items",
    "anchor": "managing-items",
    "body": "Preview - click an item to see its full text (or image), when it was added or fetched, its estimated tokens and the datasets it’s in. Rename it in place with the pencil next to the title: Enter saves, Esc cancels. The preview’s footer adds the item to a dataset, deletes it, and offers Edit for a text or Refresh for a…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Saving from elsewhere",
    "anchor": "save-to-library",
    "body": "A reply - Save to Library in a reply’s … menu saves it as a text, titled from its first line. Your attachments - Save attachments to Library (Save attachment to Library for one) in the … menu of a message you sent saves each readable file as a Library file. A Space upload - Save to Library in the upload’s … menu on…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Using sources in a chat",
    "anchor": "using-sources",
    "body": "+ → Add from Library - opens the Add from Library picker, with the same four tabs and a search box. Tick datasets and items, then Add to chat. The footer estimates the tokens and says how they’ll reach the model: Fits in full, Will be searched or Will be cut short (see How sources reach the model ). Sources the chat…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "In a Space",
    "anchor": "in-a-space",
    "body": "On a Space’s Sources tab, From Library links datasets and items to the Space, next to the files uploaded to it. Every chat in the Space can use them, and each source has a switch to keep it in the Space without using it. Library sources don’t count toward the Space’s 200 MB upload limit, and deleting the Space leaves…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "In an agent",
    "anchor": "in-an-agent",
    "body": "An agent you made can bring sources of its own. On the Knowledge page of its editor (Agents & Skills → Agents ), Library sources has an Add from Library button that links datasets and items to the agent; each one has a button to remove it and, once the agent is saved, a switch to keep it linked without using it.…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "How sources reach the model",
    "anchor": "source-modes",
    "body": "Once a chat has sources, a Sources chip next to them sets how the chat uses them: Auto (the default) - the full text while all the sources fit in half the context window, the most relevant excerpts once they don’t. The chip shows which of the two Auto is using right now. Full text - always the whole text. If it can’t…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Which sources a reply used",
    "anchor": "sources-chip",
    "body": "Every reply that drew on sources carries a chip above it - Read 3 sources in full, Used 6 excerpts from 3 sources or Searched 3 sources; nothing matched. Expand it to see which sources the model got (click a Library one to preview it) and, for excerpts, the passages themselves. Warnings show there too: sources cut…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Search by keyword and by meaning",
    "anchor": "search",
    "body": "Every text source - Library items and a Space’s uploaded files alike - is split into passages of about 1,200 characters and indexed for keyword search as soon as it’s added. No setup, no network. Accents are folded, so gesla finds gęślą. Chinese, Japanese and Thai text isn’t split into words, though, so keyword…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Images",
    "anchor": "images",
    "body": "Library images are scaled down before they’re sent to a model, so a full-size photo doesn’t cost thousands of image tokens. Settings → Library → Images sets how, for chats and Spaces that don’t set their own: Default follows the app’s setting in Settings → Features (longest side up to 1,024 px unless you change it)…"
  },
  {
    "title": "Library",
    "url": "pages/features/library.html",
    "heading": "Where your sources go",
    "anchor": "privacy",
    "body": "The Library lives in Loach’s local database and works offline - fetching a link and a remote embedding model are the only parts that need the network. With an Ollama embedding model, indexing and search stay on your machine (or the Ollama server you’ve set). With an API embedding model, the text of your sources - and…"
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "Snippets",
    "anchor": "",
    "body": "A Snippet is a saved prompt with an optional pinned provider and model. Snippets live in their own sidebar tab and exist for the kind of prompt you reach for over and over - “summarise this in three bullets”, “review this diff for security issues”, “translate to formal Polish”."
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "Creating",
    "anchor": "creating",
    "body": "Open the Snippets tab in the sidebar and click New snippet. Fill in a Title (up to 80 characters) and the Prompt, then Create. Optionally pick a model in the Model field so Run always starts a chat there; picking Default model at the top of the same list removes the pin. Pinning is a nice fit for prompts that…"
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "Running",
    "anchor": "running",
    "body": "Hit Run on a Snippet to open a fresh chat (outside any Space, with the pinned model if there is one) and put the prompt in the composer. You can edit it before sending - Snippets are a starting point, not a one-shot button. Run in Space in a tile’s … menu does the same in a new chat inside the Space you pick, so it…"
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "Save a prompt you already sent",
    "anchor": "bookmark-replies",
    "body": "Each message you sent has a … menu just below it (hover the message, or Tab to it). Pick Save as Snippet and Loach opens the editor with that text filled in, ready for a title. The action is on your own messages only - not on assistant replies, and not in the right-click menu."
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "The Snippets page",
    "anchor": "library",
    "body": "At the top of the page sit two buttons - New-chat pills and New snippet - and, under the description, the Variables panel. Below them, a count says how many snippets you have, above a tile grid with the most recently created or edited first. Each tile shows the start of the prompt, the pinned model (or Default model)…"
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "New-chat pills",
    "anchor": "new-chat-pills",
    "body": "A new, empty chat shows four pills under the message box. Out of the box they are suggestions - starter prompts such as Explain a concept, Draft an email, Debug an error or Weigh pros and cons. Loach has five sets of four, each with one pill for learning, one for writing, one for code and one for thinking, and it…"
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "Snippet variables",
    "anchor": "variables",
    "body": "Snippet bodies can contain {{PLACEHOLDER}} variables that get filled in when the snippet runs. A placeholder name is uppercase letters, digits and underscores inside double braces; anything else in braces, such as {{name}}, is left as typed. Static variables - reusable values you define once in the Variables panel…"
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "Defining static variables",
    "anchor": "static-variables",
    "body": "In the Variables panel, click New and fill in a Key, a Value and an optional Description, then Create (Save when editing); Enter in any field does the same. Closing the dialog with unsaved changes asks first. Keys are converted to uppercase as you type; they can use letters, digits and underscores, can’t start with a…"
  },
  {
    "title": "Snippets",
    "url": "pages/features/snippets.html",
    "heading": "Filling in placeholders",
    "anchor": "fill-in",
    "body": "When a snippet still has placeholders after the static pass, the Fill in snippet variables dialog lists one field per placeholder, in the order they appear. Every field needs a value. Enter moves to the next field and, on the last one, runs the snippet - as does Run snippet. Cancel runs nothing: no chat is created…"
  },
  {
    "title": "Chat folders & labels",
    "url": "pages/features/folders-labels.html",
    "heading": "Chat folders & labels",
    "anchor": "",
    "body": "Two lightweight ways to keep a busy sidebar readable without the ceremony of a Space: folders group related chats under a name, and colour labels tag a chat with a dot that follows it everywhere it is listed."
  },
  {
    "title": "Chat folders & labels",
    "url": "pages/features/folders-labels.html",
    "heading": "How the sidebar is organised",
    "anchor": "sidebar-groups",
    "body": "Chats are grouped by recency - Pinned, Today, Yesterday, This week, Older chats - with a Folders section between Pinned and the date groups whenever a folder exists. As you scroll, the heading of the group at the top of the list stays in view, so you can always tell which group the rows under it belong to. Each row…"
  },
  {
    "title": "Chat folders & labels",
    "url": "pages/features/folders-labels.html",
    "heading": "Folders",
    "anchor": "folders",
    "body": "Drag one chat row onto another. Loach asks for a folder name and files both chats into it; if the chat you drop onto is already in a folder, the dragged chat simply joins that folder. Or skip the dragging: Move to folder in a chat’s row menu lists every folder, with a check mark on the one the chat is in, followed by…"
  },
  {
    "title": "Chat folders & labels",
    "url": "pages/features/folders-labels.html",
    "heading": "Colour labels",
    "anchor": "labels",
    "body": "Tag any chat Red, Amber, Green, Blue, Purple or Pink from the Label submenu of any chat menu - the sidebar row, the chat header or the Space view. The colour renders as a dot at the start of the row in the sidebar and in the Space view. No label clears it. You can also type /label <colour> - red, amber, green, blue…"
  },
  {
    "title": "Chat folders & labels",
    "url": "pages/features/folders-labels.html",
    "heading": "The sidebar on narrow windows",
    "anchor": "auto-collapse",
    "body": "Below 1080 px the sidebar gets out of the way on its own: opening a right-hand panel (the code canvas or the parameters panel) folds it to its icon rail so the transcript keeps a usable width, and restores it when the right slot empties again. A manual toggle (Ctrl + Shift + S, or the sidebar button in the title bar)…"
  },
  {
    "title": "Chat archive",
    "url": "pages/features/chat-archive.html",
    "heading": "Chat archive",
    "anchor": "",
    "body": "Some chats you want to keep but stop seeing every day. The archive moves them out of the sidebar without deleting anything, and you can pull them back at any time."
  },
  {
    "title": "Chat archive",
    "url": "pages/features/chat-archive.html",
    "heading": "Archiving a chat",
    "anchor": "archiving",
    "body": "Open the per-row menu in the sidebar (or right-click the row) and pick Move to archive. The same option lives in the chat’s header menu and in a Space’s chat list, and the /archive slash command does the same. The chat disappears from the main list immediately. Archiving also unpins the chat, stops a reply it is…"
  },
  {
    "title": "Chat archive",
    "url": "pages/features/chat-archive.html",
    "heading": "The archive view",
    "anchor": "archive-view",
    "body": "The archive lives at Settings → Archive. A quiet Archived row with a count also appears at the bottom of the sidebar whenever archived chats exist, and opens that tab, so nothing looks gone for good. The list shows the most recently archived chats first, each with the date it was archived and a Space tag for chats…"
  },
  {
    "title": "Search",
    "url": "pages/features/search.html",
    "heading": "Search",
    "anchor": "",
    "body": "Loach has two complementary search surfaces: a global palette for jumping anywhere in the app - including inside message content - and a browser-style finder for the chat you are currently looking at."
  },
  {
    "title": "Search",
    "url": "pages/features/search.html",
    "heading": "The global palette",
    "anchor": "palette",
    "body": "Press Ctrl + K (or click the search pill in the title bar) to open the palette. It cross-searches: Chats - by title. Messages - the content of your transcripts (see below). Spaces - by name and description. Snippets - by title and body. Library - datasets by name and description; texts, files and links by title, the…"
  },
  {
    "title": "Search",
    "url": "pages/features/search.html",
    "heading": "Message search",
    "anchor": "messages",
    "body": "Message search looks inside transcripts, not just titles. Hits carry a MESSAGE badge, the chat’s title and a one-line excerpt that opens just before the match, newest first. They sort below title matches - a chat whose title matches is the stronger signal - but transcript hits keep a reserved block at the bottom of…"
  },
  {
    "title": "Search",
    "url": "pages/features/search.html",
    "heading": "Scoping with in:",
    "anchor": "scoping",
    "body": "A dropdown beside the input narrows the search to one kind: everywhere (the default), chats, messages, spaces, snippets or library. It works by writing an in:<scope> token into the query itself - the token is the scope, so you can type in:messages borrow by hand, or notes in:spaces with the token last, and the…"
  },
  {
    "title": "Search",
    "url": "pages/features/search.html",
    "heading": "Find within a chat",
    "anchor": "in-chat",
    "body": "Press Ctrl + F in a chat, pick Search in chat from the chat header’s … menu, or type /find (/find <text> fills in the search) to open the Find in this chat… bar at the top right. It works like browser find: type to search (case-insensitive), every occurrence is highlighted inline, and the current match is scrolled…"
  },
  {
    "title": "Import and export context",
    "url": "pages/features/import-export.html",
    "heading": "Import and export context",
    "anchor": "",
    "body": "Chats are not locked into Loach. You can copy a conversation out as Markdown, paste context into any chat, and fork a chat to branch it. For a full backup of everything, see Data management."
  },
  {
    "title": "Import and export context",
    "url": "pages/features/import-export.html",
    "heading": "Export context",
    "anchor": "export",
    "body": "From the chat header’s … menu, pick Export context (or type /export ). A dialog shows the conversation as Markdown - the chat’s title, provider and model, its own instructions, then a ## You, ## Assistant or ## System section per message - with a Copy button. Nothing is written to disk: paste it into a notes app, a…"
  },
  {
    "title": "Import and export context",
    "url": "pages/features/import-export.html",
    "heading": "Import context",
    "anchor": "import",
    "body": "From the same menu, pick Import context (or type /import) and paste exported Markdown, JSON or just plain text. Loach detects the format as you paste and shows how many messages it will add before you click Import: Markdown - ## You, ## Assistant and ## System sections, the shape Export context produces. Anything…"
  },
  {
    "title": "Import and export context",
    "url": "pages/features/import-export.html",
    "heading": "Fork a chat",
    "anchor": "fork",
    "body": "Fork this chat clones a conversation into a brand-new chat - same title, model, agent, Space, sidebar folder, working folder, instructions and parameters, plus its Library sources, how those sources reach the model, the skills loaded in it and its image scaling - so you can branch a tangent without disturbing the…"
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "Attachments",
    "anchor": "",
    "body": "Drop files onto the window, paste them, or pick them from the + menu next to the message box. Loach reads each file on your machine and adds its contents to your message - there is no separate upload step, and nothing leaves your machine unless you are using a cloud provider."
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "Adding files",
    "anchor": "adding-files",
    "body": "+ menu - Attach files opens the native file picker; pick as many files as you like. Ctrl + U opens the same picker. Drag and drop - drop files anywhere in the window while a message box is on screen. The box reads Drop files here to attach while you drag. Drops are refused while a dialog such as Settings is open over…"
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "Supported file types",
    "anchor": "supported-types",
    "body": "Loach sorts every file into one of four kinds: Images - PNG, JPEG, WEBP and GIF. Sent to the model as images alongside your text, so they need a vision-capable model. Large images are scaled down on the way out. Text and code - about seventy recognised extensions (Python, TypeScript, Rust, Go, JSON, YAML, Markdown…"
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "How attachments enter the prompt",
    "anchor": "how-it-works",
    "body": "When you send, your typed prompt comes first, followed by one block per text file or document, in the order you added them. Each block opens with a header naming the file (“Attached file”, “Attached PDF” or “Attached Word document”), so the model knows what it is looking at, and a line telling it that the contents…"
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "Image scaling",
    "anchor": "image-scaling",
    "body": "Before an image goes to a model, Loach scales it down: a full-size photo costs thousands of image tokens, and many local models read it worse, not better. Out of the box the longest side is capped at 1,024 px. Scaling happens each time a message is sent, so the image stored with your chat stays the original - that is…"
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "Caps and truncation",
    "anchor": "caps-and-truncation",
    "body": "To keep the prompt manageable, Loach applies three limits: 20 MB per file - a bigger file is refused, with “name is larger than 20 MB.” under the message box. 200,000 characters per file - a longer text file, PDF or DOCX keeps only its first 200,000 characters. Its chip in the message box gets an amber truncated…"
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "Files Loach cannot decode",
    "anchor": "unknown-formats",
    "body": "Legacy .doc files, archives, binaries, unsupported image formats and anything else Loach does not parse still attach. The file is kept with the message and the model is told its name, but none of its content. The model can still acknowledge that “you attached report.zip” and ask for a usable version, and you can open…"
  },
  {
    "title": "Attachments",
    "url": "pages/features/attachments.html",
    "heading": "Previews",
    "anchor": "previews",
    "body": "Click a chip - in the message box or on a sent message - to preview it without leaving the chat. This covers files you attached, images returned by MCP tools and PDFs produced by the built-in pdf tool alike. When you reopen a chat, its attachments load as their messages come into view, so a thumbnail can stay grey…"
  },
  {
    "title": "Voice dictation",
    "url": "pages/features/voice-dictation.html",
    "heading": "Voice dictation",
    "anchor": "",
    "body": "A mic button in the composer turns speech into text in real time. It uses the speech recognition built into the system web view (the Web Speech API), so there is no extra model to install - but it also means the platform itself decides what happens to the audio."
  },
  {
    "title": "Voice dictation",
    "url": "pages/features/voice-dictation.html",
    "heading": "How it works",
    "anchor": "how-it-works",
    "body": "Click the mic (Voice dictation) next to the send button to start. While it listens, the button turns red and pulses. Whatever is already in the message box stays, and what you say is appended after it: interim guesses appear as you speak and settle into final text as the engine commits each phrase. Click the mic…"
  },
  {
    "title": "Voice dictation",
    "url": "pages/features/voice-dictation.html",
    "heading": "When dictation fails",
    "anchor": "errors",
    "body": "Problems show as a short line under the message box: “Microphone access was blocked. Allow it in your OS sound settings to dictate.” - the microphone permission was denied, or the platform’s speech service refused the request. Check that apps are allowed to use the microphone in your OS privacy settings. “Dictation…"
  },
  {
    "title": "Voice dictation",
    "url": "pages/features/voice-dictation.html",
    "heading": "Where it shows up",
    "anchor": "availability",
    "body": "The mic button only appears when the system web view exposes the Web Speech API. Where it doesn’t, the button is hidden rather than showing a button that does nothing. In practice: Windows - WebView2 exposes the API, so the button shows. Linux - usually hidden: most WebKitGTK builds don’t provide the API. macOS…"
  },
  {
    "title": "Read aloud",
    "url": "pages/features/read-aloud.html",
    "heading": "Read aloud",
    "anchor": "",
    "body": "Read aloud in an assistant reply’s … menu speaks the reply with your system’s own voices. There is nothing to set up and no model involved: Loach hands the text to the speech engine your system already has."
  },
  {
    "title": "Read aloud",
    "url": "pages/features/read-aloud.html",
    "heading": "Reading a reply",
    "anchor": "use",
    "body": "Open the … menu below an assistant reply and pick Read aloud. While the reply is being read, the menu button shows a pulsing speaker and the item reads Stop reading. One reply at a time - starting another reply stops the one being read. Finished replies only - the item is greyed out while that reply is still…"
  },
  {
    "title": "Read aloud",
    "url": "pages/features/read-aloud.html",
    "heading": "What is read, and what is skipped",
    "anchor": "what-is-read",
    "body": "Loach reads the answer the way you would read it out, not the Markdown behind it. The thinking trace and tool-call blocks above the answer aren’t part of it. Read - paragraphs, headings, list items and quotes, with a pause between them, and tables row by row. Inline code and inline formulas are read as their text. A…"
  },
  {
    "title": "Read aloud",
    "url": "pages/features/read-aloud.html",
    "heading": "Voices and where it works",
    "anchor": "voices",
    "body": "Read aloud uses the speech engine and voices of your operating system, through the web view Loach runs in. Loach has no voice, speed or language setting of its own: it reads with your system’s default voice, whatever language the reply is in. To change the voice or its speed, use your system’s text-to-speech…"
  },
  {
    "title": "Web fetch",
    "url": "pages/features/web-fetch.html",
    "heading": "Web fetch",
    "anchor": "",
    "body": "Drop an http:// or https:// URL into a prompt and Loach downloads the page, strips the markup to readable text and appends it to your message as a fenced block. The model sees the contents of the page alongside your question, no separate browser extension needed."
  },
  {
    "title": "Web fetch",
    "url": "pages/features/web-fetch.html",
    "heading": "Off by default",
    "anchor": "opt-in",
    "body": "Loach is offline-first, and web fetch reaches out to the network on your behalf, so it ships off. Turn it on in Settings → Tools when you want it - or type /web-fetch on (and /web-fetch off) in the composer - or leave it off if you would rather everything stay strictly local. The onboarding wizard ’s Tools step…"
  },
  {
    "title": "Web fetch",
    "url": "pages/features/web-fetch.html",
    "heading": "How it works",
    "anchor": "how-it-works",
    "body": "When you send a message, Loach scans the text you typed for URLs. Only those are fetched: the model can’t ask Loach to fetch a page on its own. Since it isn’t a tool the model calls, web fetch works with any model, and an agent’s tool list doesn’t affect it. Punctuation right after a link, such as a full stop or the…"
  },
  {
    "title": "Web fetch",
    "url": "pages/features/web-fetch.html",
    "heading": "Limits",
    "anchor": "limits",
    "body": "Up to 5 URLs per message - duplicates are collapsed, anything beyond the cap is skipped. 30 s per URL in total, DNS lookups and redirects included, with a 10 s connect timeout. 5 MB download cap per URL - a larger page is cut at the cap and marked truncated. ~12,000 characters of extracted text per URL - the leading…"
  },
  {
    "title": "Web fetch",
    "url": "pages/features/web-fetch.html",
    "heading": "Safety guards",
    "anchor": "safety",
    "body": "Schemes - only http and https. Private-IP guard - localhost and any URL whose resolved address (IPv4 or IPv6) is on loopback, a private network range, link-local, carrier-grade NAT (100.64.0.0/10, which Tailscale uses), IPv6 unique-local (fc00::/7) or site-local, a 6to4 or Teredo tunnel address, an IPv6 address that…"
  },
  {
    "title": "Web fetch",
    "url": "pages/features/web-fetch.html",
    "heading": "Shown on the reply",
    "anchor": "on-the-reply",
    "body": "Each URL Loach fetched for a turn appears as a web_fetch entry in the collapsible tool-call block above the assistant’s answer, so you can see exactly which pages fed into it. Expand an entry to see the page title and size, the final URL after redirects, whether Loach truncated it - or, for a failed fetch, the…"
  },
  {
    "title": "Share a message",
    "url": "pages/features/share-message.html",
    "heading": "Share a message",
    "anchor": "",
    "body": "Share in any message’s … menu - your prompts and the model’s replies alike - opens a dialog with two tabs: the message as text, or the message drawn as a chat-bubble image. Loach uploads nothing itself: sharing hands text to your browser or leaves an image on your clipboard. On a reply that is still streaming, Share…"
  },
  {
    "title": "Share a message",
    "url": "pages/features/share-message.html",
    "heading": "As text",
    "anchor": "as-text",
    "body": "The message as written, markdown and all. Copy puts it on the clipboard, or hand it to Facebook, X, Reddit or LinkedIn: Loach opens that network’s composer in your browser with the text pre-filled, trimmed to the length each one accepts (about 270 characters on X). Copy always takes the full text. When a message is…"
  },
  {
    "title": "Share a message",
    "url": "pages/features/share-message.html",
    "heading": "As image",
    "anchor": "as-image",
    "body": "The same message drawn as a chat-bubble PNG that follows your current light or dark theme, captioned Prompt or AI Response and footed with “Shared from Loach”. The text is drawn as written - markdown isn’t rendered - and a long message is cut off after 48 lines. Copy puts the image on the clipboard; Save writes the…"
  },
  {
    "title": "Temporal awareness",
    "url": "pages/features/temporal-awareness.html",
    "heading": "Temporal awareness",
    "anchor": "",
    "body": "Out of the box, most models don’t know what day it is. Temporal awareness fixes that by prepending a one-line date, weekday and timezone note to every system prompt - only when the prompt doesn’t already pull those values in itself."
  },
  {
    "title": "Temporal awareness",
    "url": "pages/features/temporal-awareness.html",
    "heading": "Enabling",
    "anchor": "enabling",
    "body": "Temporal awareness is on by default, and setup’s Pick your defaults step offers it too. Switch it with Settings → Features → Temporal awareness. The change applies to every chat, new or existing, from its next message. Below the switch, an expandable “Template variables” cheat sheet lists the five {{CURRENT_*}}…"
  },
  {
    "title": "Temporal awareness",
    "url": "pages/features/temporal-awareness.html",
    "heading": "How it decides to fire",
    "anchor": "how-it-fires",
    "body": "Before each message, Loach checks your instructions - global, Space or per-chat - and the instructions of the chat’s agent, if it has one, for the {{CURRENT_*}} placeholders. Memories and sources are left alone: a placeholder inside one of them is sent as plain text and doesn’t count. The placeholders are…"
  },
  {
    "title": "Temporal awareness",
    "url": "pages/features/temporal-awareness.html",
    "heading": "Why the time isn’t included",
    "anchor": "no-time",
    "body": "The automatic line carries the date, weekday and timezone, but not the time of day. It sits near the very start of the system prompt, and Ollama reuses the start of a prompt it has already processed to answer follow-ups faster. A clock that changed every minute would break that on almost every message and force the…"
  },
  {
    "title": "Temporal awareness",
    "url": "pages/features/temporal-awareness.html",
    "heading": "Why it matters",
    "anchor": "why",
    "body": "Many factual queries depend on “today”: meeting scheduling, deadlines, age calculations, news cut-offs. Without temporal awareness the model relies on whatever date it was trained around, which is almost certainly wrong by the time you are talking to it. Tip If you only want the date in some chats (or formatted…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Tool use",
    "anchor": "",
    "body": "Tools let the model do things mid-reply instead of guessing: calculate, work in a folder, call an MCP server, run a script, load a skill or hand a task to another agent. This page covers what they all share - how a reply with tools runs, how long it may go on, what it remembers afterwards, and when it stops to ask you."
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "The tools at a glance",
    "anchor": "the-tools",
    "body": "Every kind of tool has its own page. This table says where each is switched on and whether it asks before it runs. Tools Switched on in Asks first Built-in tools - calculator, date & time, count, hash, UUID, Base64, JSON, unit conversion, text diff, sort, IP / CIDR, PDF Settings → Tools, one switch each, all off by…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Settings → Tools, in order",
    "anchor": "settings-tools",
    "body": "The tab lists its switches in this order: Web fetch The twelve utilities: Calculator, Date & time, Count, Hash, UUID, Base64, JSON, Unit conversion, Text diff, Sort, IP / CIDR and PDF Workspace files, with Use CLAUDE.md or AGENTS.md indented beneath it (see project instructions) Run scripts Plan checklist Sub-agents…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Which models can use tools",
    "anchor": "models",
    "body": "Tool use works the same with both providers, Ollama and an OpenAI-compatible server. Loach doesn’t check what a model can do: it sends the tools that are switched on to whichever model the chat uses, and the model decides when to call one. The model has to support tool calling - many local models do, but not all.…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Tool calls in the transcript",
    "anchor": "in-the-transcript",
    "body": "A reply that uses tools shows them in a collapsible block above its text. While it works the block reads “Calling calculate tool…” or “Calling tools…”, then “Called calculate tool” or “Called N tools”; it reads “Waiting for your approval…” while a card is waiting for you, and “Working with agent …” while a sub-agent…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Tool rounds, pausing and Continue",
    "anchor": "rounds",
    "body": "A reply with tools goes back and forth: the model asks for a tool, Loach runs it and sends the result back, and the model carries on until it answers. Each request to the model is one round. 10 rounds per reply by default - enough for a real chain of steps, and short enough that a model stuck in a loop can’t run…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "When a reply runs out of rounds",
    "anchor": "continue",
    "body": "A reply that uses up its rounds pauses rather than failing. It ends like any other reply and keeps everything: its text, its tool calls and their results. Under the text it says Paused at this chat’s limit of tool rounds - press Continue to let it carry on (an agent can raise the limit), and a Continue button appears…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "The plan checklist",
    "anchor": "plan",
    "body": "For a task of several steps, the model can write its steps down and tick them off as it goes. Loach shows that plan as a card pinned above the message box, so you can see where the task stands, and a small local model is less likely to lose its thread across many rounds. It is on by default; the switch is Settings →…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Tool results carry over",
    "anchor": "carry-over",
    "body": "A reply’s tool calls and their results go back to the model with your later messages. A follow-up question can build on what a tool returned instead of running the same tool again or guessing, and Continue can resume a paused task. The four latest replies that used tools - those send their calls back; older ones send…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Staying inside the context window",
    "anchor": "trimming",
    "body": "Every round sends the whole conversation again, tool results included, so a long task grows with each one. Before each round Loach estimates the size of the request and compares it with the chat’s context length, less room for the reply (Max Tokens, at most half the window; a quarter of it when unset) and for the…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Which context length counts",
    "anchor": "context-length",
    "body": "Ollama - the chat’s Context Length: its own setting, else its Space’s, else the model’s, else the default context length from Settings. This is the window the model really runs with. OpenAI-compatible servers - Loach can’t read the window such a server uses, so it assumes 32K (32,768 tokens) unless you set Context…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Approvals",
    "anchor": "approvals",
    "body": "Some calls change things outside the chat, so they stop and ask first. The reply waits while an approval card sits above the tool-call block. MCP tool calls - each one asks, unless you turned off Ask before each tool call for that server or always allowed the tool. See MCP → Approvals. File changes - write_file…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "The approval card",
    "anchor": "approval-card",
    "body": "The card is amber, or red for a deletion, and asks a plain question with the details beneath it: An MCP tool - Allow server to run tool?, with the arguments as JSON. A file change - Allow the model to write path? (or edit, move, delete), with the new contents, a diff, the move or a deletion warning. A script - Allow…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "Hidden characters are shown",
    "anchor": "hidden-characters",
    "body": "Text can carry characters that display as nothing or reorder what is around them: zero-width spaces and joiners, text-direction marks, control characters and the like. On every approval card, and in the tool-call block afterwards, each one is drawn as a small amber tag such as U+202E, so what you approve reads the…"
  },
  {
    "title": "Tool use",
    "url": "pages/features/tool-use.html",
    "heading": "What always asks",
    "anchor": "always-asks",
    "body": "A standing answer never covers these; each call gets its own card: Scripts - a standing yes would cover any script with any arguments, so there is none. Anything git runs - a change inside a .git, .husky or .githooks folder, to a .pre-commit-config.yaml or a lefthook configuration, in the folder the repository names…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "MCP support",
    "anchor": "",
    "body": "Loach speaks the Model Context Protocol (MCP) over two transports: Streamable HTTP for hosted servers and gateways, and local process (stdio) for the many servers published as a command to run. Add servers in Settings → MCP and their tools become available to the model during a chat - and by default, every call waits…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "What is MCP?",
    "anchor": "what-is-mcp",
    "body": "MCP is an open protocol that lets models call structured tools served by a separate process. Where Web fetch just hands the model a page of text, an MCP server can expose typed tools (“list files in this repo”, “search this database”, “send this email”) that the model calls with arguments and gets typed results back.…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "Adding a server",
    "anchor": "registering",
    "body": "Open Settings → MCP and click Add server. Every server has: Display name - the label shown in menus and in the approval card. One line, at most 100 characters. Transport - Streamable HTTP or Local process (stdio); the fields below it change to match. Ask before each tool call - the per-call approval switch, on by…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "Streamable HTTP",
    "anchor": "http",
    "body": "URL - the server’s http(s)://… endpoint, where requests are POSTed. localhost and private LAN addresses are accepted, since self-hosted servers commonly live there; only link-local (cloud-metadata) addresses are refused. The legacy two-endpoint SSE transport is not supported. Headers - optional, one Name: value per…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "Local process (stdio)",
    "anchor": "stdio",
    "body": "Command - a program on your PATH (npx, uvx, node) or a full path to one. Arguments - one per line, with no shell quoting: each line is passed as one argument, spaces included; only the ends of a line are trimmed. Servers take secrets here too - a database URL with its password, an --api-key - so the field has the…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "Consent before a program runs",
    "anchor": "consent",
    "body": "A stdio server runs a program on your computer with your permissions, so Loach asks first in a native system dialog, “Run MCP server …?”. It appears when you test a stdio server, save a new one switched on, change the command, arguments or environment of an enabled one, or turn a disabled one on. Saving a server…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "Approving tool calls",
    "anchor": "approvals",
    "body": "With Ask before each tool call on, every call from that server pauses the reply and shows a card - “Allow server to run tool ?” - with the arguments the model wants to pass, and three answers. Characters in the arguments that would display as nothing or reorder the text around them - zero-width spaces, text-direction…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "In a chat",
    "anchor": "in-chat",
    "body": "The calls render in the collapsible “Called N tools” block above the answer - expand it to inspect each call’s name, arguments and result. The same block also covers built-in tools. When a tool returns an image, Loach shows it as an inline attachment on the reply rather than dropping it; the model itself is only told…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "Safety guards",
    "anchor": "safety",
    "body": "HTTP - URLs are validated and the resolved addresses pinned for the connection, header names and values are checked for disallowed characters and size, responses are capped at 4 MiB and each request has a 30-second timeout, so a hung or hostile server can’t freeze the chat or exhaust the app. Loach connects directly…"
  },
  {
    "title": "MCP support",
    "url": "pages/features/mcp.html",
    "heading": "Backups and imports",
    "anchor": "backups",
    "body": "Headers and environment variables hold API keys, so they are left out of backups. Arguments are exported as typed, except credentials, which read REDACTED: In URLs - a password or a bare token before the host (postgresql://user:…@host, https://ghp_…@github.com) and a query value whose name marks a secret (?api_key=……"
  },
  {
    "title": "Built-in tools",
    "url": "pages/features/built-in-tools.html",
    "heading": "Built-in tools",
    "anchor": "",
    "body": "A set of small, local utilities the model can call mid-answer, through the same tool loop as MCP tools. They run inside Loach on your machine - no network, and nothing that touches your files. The same Settings tab also switches on the tools that do more - the file tools, scripts, the plan checklist and sub-agents…"
  },
  {
    "title": "Built-in tools",
    "url": "pages/features/built-in-tools.html",
    "heading": "How they work",
    "anchor": "how-it-works",
    "body": "Each tool has its own switch in Settings → Tools. The twelve utilities, Workspace files and Run scripts are off by default - turn on only what you want a given model to reach for. Plan checklist and Sub-agents are on, but they are only offered beside other tools (sub-agents also when the chat’s own agent ticks one in…"
  },
  {
    "title": "Built-in tools",
    "url": "pages/features/built-in-tools.html",
    "heading": "The tools",
    "anchor": "the-tools",
    "body": "Each entry gives the switch’s name in Settings → Tools, then the tool name the model sees. Calculator (calculate) - evaluate arithmetic, trigonometry (in radians), functions such as sqrt, ln, log10 and round, and the constants pi and e. Operators group the way programming languages do (100 / 5 * 2 is 40, 2^3^2 is…"
  },
  {
    "title": "Built-in tools",
    "url": "pages/features/built-in-tools.html",
    "heading": "The other switches on the tab",
    "anchor": "more-tools",
    "body": "Four more switches follow the utilities in Settings → Tools. They do more than compute an answer, so each is covered on its own page. Workspace files - one switch for eight file tools (list_directory, read_file, write_file and the rest) that let the model work in a folder you pick for a chat, and nowhere outside it.…"
  },
  {
    "title": "Built-in tools",
    "url": "pages/features/built-in-tools.html",
    "heading": "PDF generation",
    "anchor": "pdf",
    "body": "The pdf tool turns a structured spec - headings, paragraphs, bulleted and numbered lists, simple tables of up to 16 columns, horizontal rules and page breaks - into a real A4 PDF. The result lands in the chat as a previewable, savable attachment, so you can ask the model to draft a document and pull it straight out.…"
  },
  {
    "title": "Built-in tools",
    "url": "pages/features/built-in-tools.html",
    "heading": "Limits",
    "anchor": "limits",
    "body": "20 seconds per call - a built-in tool that runs longer is stopped and the model is told to try smaller input. The file tools that change files are the exception: they always run to the end. 32 KB back to the model - a longer result is cut, with a note telling the model so. The chat keeps, and the tool-call block…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Work in folders",
    "anchor": "",
    "body": "Give a chat a folder and the model can work in it the way a coding assistant does - list, find, read and search the files, and, once you approve each change, write, edit, move and delete them. The file tools stay inside that folder and have no shell; running code is a separate, opt-in feature, Run scripts, that asks…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Adding a folder",
    "anchor": "adding-a-folder",
    "body": "Click the + button next to the message box and choose Work in directory, then pick a folder in the system dialog. The same menu’s Attach files is something else: it attaches file contents to one message (see Attachments ), while a directory gives the model tools over a folder for the rest of the chat. Start the chat…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "The “Working in” notice",
    "anchor": "working-in",
    "body": "For the rest of the chat, the message box reads Working in folder just above where you type, with the full path in its tooltip. Click the folder’s name to open it in your file manager, or remove it with the × beside it; the + menu now offers Change directory. While a reply is running in the chat, the folder can’t be…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "What the model can do",
    "anchor": "the-tools",
    "body": "Eight tools appear in the model’s catalogue only while the chat has a folder; without one, the model never sees them. All paths are relative to the folder. list_directory - a tree of a directory, two levels deep by default and at most eight. Dependency and build directories (node_modules, target, dist, .git, .venv…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Approving changes",
    "anchor": "approvals",
    "body": "Listing, finding, reading and searching never ask. The four tools that change files - write_file, edit_file, move_file and delete_file - pause the reply and ask first, unless you’ve allowed that tool for the chat. The card asks “Allow the model to …?” - or “Allow the name agent to …?” when a sub-agent wants the…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "How far “for this chat” reaches",
    "anchor": "allow-for-this-chat",
    "body": "The answer is kept in memory, never saved, and is tied to the folder it was given for. It ends when you change or remove the chat’s folder, delete the chat, switch Workspace files off, import or erase data, or quit Loach. It covers only Loach’s own tool - never an MCP server’s tool of the same name - and it never…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Staying inside the folder",
    "anchor": "sandbox",
    "body": "Relative paths only - absolute paths and .. are refused up front. Links are checked - every path is resolved through symbolic links and checked against the folder again before it is used, so a link pointing elsewhere is refused. So is a link whose target doesn’t exist, since writing through it would create that…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Line endings and encodings",
    "anchor": "file-formats",
    "body": "Line endings are preserved: editing or overwriting a CRLF file keeps it CRLF. So is the text encoding. Files that aren’t UTF-8 - Windows-1250 or another legacy code page, or UTF-16 with a byte-order mark (what PowerShell 5.1 writes by default) - are read, searched and edited in their own encoding and written back in…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Project instructions (LOACHFILE.md)",
    "anchor": "loachfile",
    "body": "If the folder has a LOACHFILE.md at its root, its contents are added to the system prompt on every turn: the project’s own notes on how to work in it, such as how to run the tests, what not to touch and the house style. It is the same idea as the CLAUDE.md or AGENTS.md other coding assistants read, and a folder…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Using a CLAUDE.md or AGENTS.md",
    "anchor": "other-agents-files",
    "body": "A project that already keeps a CLAUDE.md or an AGENTS.md for another coding assistant doesn’t need a third copy. When the folder has no LOACHFILE.md, Loach sends one of those as the project instructions instead, under the same rules as above. Precedence - Loach looks at the folder’s root for LOACHFILE.md, then…"
  },
  {
    "title": "Work in folders",
    "url": "pages/features/work-in-folders.html",
    "heading": "Privacy and Private Chat",
    "anchor": "privacy",
    "body": "The tools run inside Loach, but what they read becomes part of the conversation: with a cloud provider, those file contents are sent to it like any other message - and again with your later messages, since tool results carry over. The same goes for whatever a script prints. The model is also told the folder’s full…"
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "Run scripts",
    "anchor": "",
    "body": "With Run scripts on, the model can run code on your computer: a script it writes on the spot, or a script file from the chat’s working folder. It uses the Python, bash, Node.js or PowerShell you already have installed, and every run shows you the code and the exact command, then waits for your answer."
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "Turning it on",
    "anchor": "enable",
    "body": "Open Settings → Tools and switch on Run scripts. It is off by default. The onboarding Tools step has a Run scripts row as well; the All OFF / Recommended / All ON presets there leave it alone. Every regular chat - while the switch is on, the model is offered one more tool, run_script, in every chat. No folder is…"
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "What the model can run",
    "anchor": "what-runs",
    "body": "Code it writes - in Python, bash, Node.js or PowerShell, up to 1 MB. Loach saves it to a temporary file, runs it, and deletes the file when the run ends, however it ends. A script file from the working folder - a .py, .sh, .js, .mjs, .cjs or .ps1 file, named by its path inside the folder. This needs a working folder…"
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "The approval card",
    "anchor": "approval",
    "body": "Every run asks. The reply waits on a card that reads Allow the model to run python code? for code the model wrote, or Allow the model to run scripts/build.py? for a script file, and shows: The code - what the model wrote, headed Code with its line count, or the contents of the script file, headed Script file. A long…"
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "Which program runs it",
    "anchor": "interpreters",
    "body": "Loach bundles no interpreter. It picks the program from the language, or from the script file’s extension, and that program has to be installed and on your PATH. Script Windows macOS and Linux Python (.py) python python3 bash (.sh) bash - Git Bash or another bash.exe, never WSL’s bash Node.js (.js, .mjs, .cjs) node…"
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "The run and its limits",
    "anchor": "limits",
    "body": "Working directory - the chat’s working folder when it has one and Workspace files is on, so relative paths point there. Otherwise a temporary folder that is deleted when the run ends, taking any files the script wrote there with it - the model is told to print what you need instead. Project imports work - code the…"
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "Safety and privacy",
    "anchor": "safety",
    "body": "No sandbox - the working folder’s sandbox only decides which script file may be named. A running script can read, change or delete anything your account can, use the network and start other programs. The card is the check - it shows the code and the command as Loach will run them. A web page, a project’s instructions…"
  },
  {
    "title": "Run scripts",
    "url": "pages/features/run-scripts.html",
    "heading": "When a run fails",
    "anchor": "errors",
    "body": "A failed run shows as a red entry in the reply’s tool-call block; open it to read the reason. The common ones: “Couldn’t start python: it isn’t installed, or isn’t on PATH.” - install the program or fix PATH, then restart Loach. “Couldn’t start bash: the only one here is WSL’s …” - install Git for Windows, or put…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Agent Skills",
    "anchor": "",
    "body": "A skill is a folder that teaches the model one kind of task: instructions in a SKILL.md, plus any reference files, templates and scripts they point to. Loach reads the open Agent Skills format, so a skill written for another agent works here unchanged. The model loads the skill that fits your request, or you load one…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "What a skill is",
    "anchor": "what-is-a-skill",
    "body": "A skill’s folder holds a SKILL.md that starts with a short header - a name and a description between two --- lines - followed by the instructions in Markdown: --- name: release-notes description: Writes release notes from a list of merged changes. Use when the user asks for a changelog. --- # Release notes 1. Group…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Turning skills on",
    "anchor": "enable",
    "body": "Open Agents & Skills in the sidebar and choose the Skills tab. The card at the top has two switches, both off by default: Use skills - The model loads one when your request fits, or type /skill. While it is off, no skill is offered or sent, whatever the switches below say. Let skills run scripts - indented beneath…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Installing and removing skills",
    "anchor": "install",
    "body": "The Skills tab has two buttons in the page header: Import skill - pick a skill’s folder in the system dialog and Loach copies it into its own skills folder, under the skill’s name. A skill is installed from a folder; there is no install from a zip file or a URL, so unpack or clone it first. Open folder - opens…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "The Installed list",
    "anchor": "skill-cards",
    "body": "Under Installed, each skill has a card: Name and source - the skill’s name (hover it for the folder’s path) and a badge saying where it was found: Loach for Loach’s own skills folder, ~/.agents for the shared one. Its own switch - a new skill starts on. A skill you switch off is dimmed and isn’t offered to the model.…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "What a skill has to get right",
    "anchor": "rules",
    "body": "Problem Result SKILL.md doesn’t start with a --- header, or the header is never closed Not loaded No description Not loaded - the model couldn’t tell when to use it A name with anything but lowercase letters, digits and hyphens (or a name Windows reserves, such as con or nul) Not loaded SKILL.md larger than 256 KB…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Where skills live, and the shared folder",
    "anchor": "shared-folder",
    "body": "Loach reads skills from two folders: Loach’s own - a skills folder inside Loach’s app data folder, next to loach.db. Imports go here, and Open folder opens it. The shared folder, ~/.agents/skills - a .agents/skills folder in your home directory that other agents which follow the format read too. A skill installed…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Using a skill in a chat",
    "anchor": "use",
    "body": "The model loads it - when your request matches a skill’s description, the model loads that skill and follows its instructions. Loading shows up as a tool call (activate_skill) in the reply and never asks for approval. So does reading one of the skill’s other files (read_skill_file ), which reaches nothing outside the…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Skill chips",
    "anchor": "chips",
    "body": "Each skill loaded in a chat shows as a chip above the message box, with a puzzle-piece icon and the skill’s name. Its × removes the skill from the chat, from your next message on. Chips show only while Use skills is on and the skill is still installed and enabled: switch a skill off and it stops being sent, but Loach…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Skills and agents",
    "anchor": "agents",
    "body": "Preloaded skills - one of your agents can preload up to 10 skills (Preloaded skills in its editor). Their instructions go with every message of its chats without the model asking, and their chips have no ×: only the agent’s editor takes them away. /skill marks them loaded by its agent. An agent’s tool list narrows…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Skill scripts",
    "anchor": "scripts",
    "body": "Many skills ship scripts their instructions tell the model to run. Loach runs them only when Let skills run scripts is on - Every run asks first. Scripts run as you - allow only skills you trust. While it is off, the model is told that running scripts is switched off and to carry on without them where it can. Only…"
  },
  {
    "title": "Agent Skills",
    "url": "pages/features/skills.html",
    "heading": "Limits",
    "anchor": "limits",
    "body": "SKILL.md - at most 256 KB. Up to 28 KB of its instructions are sent; past that the model is told to read the rest from the file. Description - cut at 1,024 characters. Files - up to 50 of a skill’s other files, down to three levels inside its folder, are listed for the model; it reads each like a working-folder file…"
  },
  {
    "title": "Default model selector",
    "url": "pages/features/default-model.html",
    "heading": "Default model selector",
    "anchor": "",
    "body": "When you start a fresh chat, which model should it open with? Settings → General → Default model answers that question. Three modes, picked according to how predictable you want new chats to feel."
  },
  {
    "title": "Default model selector",
    "url": "pages/features/default-model.html",
    "heading": "The three modes",
    "anchor": "modes",
    "body": "Use most recent (default) - pick up wherever you left off. New chats open in the last model you chose: one you switched a chat to from its model dropdown or with /model, one you started a chat on with New chat on the Models page, the pinned model of a Snippet you ran, or the one you chose during setup. A model a chat…"
  },
  {
    "title": "Default model selector",
    "url": "pages/features/default-model.html",
    "heading": "What can override it",
    "anchor": "overrides",
    "body": "The global default is the last word for plain new chats. But: A chat that starts with an agent uses the agent’s model when the agent has one, ahead of a Space’s. Picking an agent for an existing chat switches it to that model too. Chats started inside a Space use the Space’s own model when one is set - the Default…"
  },
  {
    "title": "Model preloading",
    "url": "pages/features/model-preloading.html",
    "heading": "Model preloading",
    "anchor": "",
    "body": "When Preload on startup is on, Loach sends an empty chat to your default model as the app launches - warming it into VRAM so the first real prompt of the session streams without the usual cold-start pause. Separately, and with no setting to turn on, Loach starts loading a chat’s model as you type."
  },
  {
    "title": "Model preloading",
    "url": "pages/features/model-preloading.html",
    "heading": "Enabling",
    "anchor": "enabling",
    "body": "Turn on Preload on startup in Settings → General, right under the Default model picker. It is off by default, and it is Ollama-only - hosted providers do not have a meaningful concept of warm vs cold from your side. While the default resolves to an OpenAI-compatible model (or to no model yet), the switch is greyed…"
  },
  {
    "title": "Model preloading",
    "url": "pages/features/model-preloading.html",
    "heading": "The trade-off",
    "anchor": "trade-off",
    "body": "Preloading pins VRAM at launch even if you only opened Loach to re-read an old conversation. That is why it ships off: many users only want VRAM consumed when they are about to actually chat. Turn it on if you launch Loach with intent - you know the first thing you do is going to be a fresh prompt."
  },
  {
    "title": "Model preloading",
    "url": "pages/features/model-preloading.html",
    "heading": "Which model gets warmed",
    "anchor": "how-it-resolves",
    "body": "Preload resolves through the same logic as Default model: If you pinned a specific model, that one. If you pinned to a provider, the model of your most recently active chat on that provider whose model is still installed. Otherwise, your most recent (provider, model) pair. Only an Ollama result is warmed - if the…"
  },
  {
    "title": "Model preloading",
    "url": "pages/features/model-preloading.html",
    "heading": "When it runs",
    "anchor": "when-it-runs",
    "body": "At launch - warming starts while the window is still loading, and is repeated once your settings and chats have loaded; the second request costs nothing when the model is already in memory. The early start only happens when the Ollama base URL is this computer or a private network address (localhost, 192.168.x.x…"
  },
  {
    "title": "Model preloading",
    "url": "pages/features/model-preloading.html",
    "heading": "Warming as you type",
    "anchor": "warm-on-typing",
    "body": "Whether or not Preload on startup is on, Loach starts loading a chat’s Ollama model the moment you begin typing in its message box, so the load overlaps your typing instead of holding up the reply. There is no switch for it. Matches the chat - the model is loaded with that chat’s own context length and GPU layers, so…"
  },
  {
    "title": "Model preloading",
    "url": "pages/features/model-preloading.html",
    "heading": "Keeping it loaded",
    "anchor": "keep-alive",
    "body": "Preloading only helps the first prompt. Whether the model stays resident afterwards is Ollama’s keep-alive: Settings → Features → Keep model loaded sets it to 5 min, 30 min, 1 hour or Always. Loach sends that value with every request - the preload and the typing warm-up included, so the warmed model doesn’t drop out…"
  },
  {
    "title": "App lock",
    "url": "pages/features/app-lock.html",
    "heading": "App lock",
    "anchor": "",
    "body": "App lock is an optional credential gate that runs before any chat data loads, with opt-in triggers that re-engage it mid-session. It guards Loach’s window, not the files on disk. Configure it in Settings → Security."
  },
  {
    "title": "App lock",
    "url": "pages/features/app-lock.html",
    "heading": "PIN, password, or both",
    "anchor": "modes",
    "body": "Click Set up app lock and pick a Lock method: PIN - 4, 6 or 8 digits. Quick to type on a numeric pad. Password - at least 8 characters. PIN + password - both required. The PIN is asked first because it is faster to type. You type each new credential twice, then click Enable lock. An optional Hint of up to 120…"
  },
  {
    "title": "App lock",
    "url": "pages/features/app-lock.html",
    "heading": "How credentials are stored",
    "anchor": "storage",
    "body": "Loach never writes the PIN or password to disk in plaintext, and never stores them in the SQLite database. The lock blob - Argon2id hashes with a random salt, plus your hint - lives in the OS credential manager. On Windows that is Credential Manager; on Linux it is the Secret Service via your desktop’s keyring; on…"
  },
  {
    "title": "App lock",
    "url": "pages/features/app-lock.html",
    "heading": "The lock screen",
    "anchor": "lock-screen",
    "body": "On launch, the Loach is locked screen fills the window, and your chats aren’t loaded until you authenticate. The title bar’s window controls keep working, but search, the sidebar toggle and the Private Chat button are hidden. When both a PIN and a password are required, the PIN field comes first and focus jumps to…"
  },
  {
    "title": "App lock",
    "url": "pages/features/app-lock.html",
    "heading": "Rate limiting",
    "anchor": "rate-limit",
    "body": "After 5 consecutive wrong attempts, every credential check is refused for a cool-off window that starts at 30 seconds and doubles with each further failure (60 s, 2 min, …), capped at 2 hours. The lock screen shows Too many failed attempts. Try again in N seconds. The counter is shared, so wrong credentials in a…"
  },
  {
    "title": "App lock",
    "url": "pages/features/app-lock.html",
    "heading": "Auto-lock",
    "anchor": "auto-lock",
    "body": "On its own the lock only gates launch: clear the lock screen once and you stay unlocked until you quit. That stops someone starting Loach while you’re away, but not the more common risk - walking away with Loach already open. Two opt-in triggers close that gap, both in the Auto-lock card that appears in Settings →…"
  },
  {
    "title": "App lock",
    "url": "pages/features/app-lock.html",
    "heading": "Re-authentication for destructive actions",
    "anchor": "reauth",
    "body": "Even after you unlock the app, changing or removing the lock and the destructive Data management actions (Import data, Remove my data and Factory reset) ask for your current credentials again. They are checked in the backend before anything happens, so a compromised interface cannot silently disable the gate or…"
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "Data management",
    "anchor": "",
    "body": "Settings → Data is where backups, restores and cleanups live. Loach stores everything local-first, so you are the one who decides where your data goes - and you can take it with you."
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "Storage breakdown",
    "anchor": "storage",
    "body": "A read-only breakdown sits above the controls, so “how big is this?” is answered before you reach for a destructive one: Database - total bytes on disk (the SQLite file plus its write-ahead log and shared-memory files) and its path, itemised into Chats (message text, with message and chat counts), Attachments…"
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "Export data",
    "anchor": "export",
    "body": "Export data writes a single JSON backup - loach-export-YYYY-MM-DD.json by default - with every chat (archived ones included), message, folder, Space with its sources and memories, global memory, agent, Snippet, snippet variable and saved fill-in, MCP server and setting, plus your Library - texts, files, links and…"
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "Import data",
    "anchor": "import",
    "body": "Import data restores a file made by Export data. It replaces everything in the database - chats, Spaces, your Library (texts, files, links and datasets), memories, Snippets, agents, MCP servers and settings - so Loach first shows an Import data confirmation, asks there for your current credentials if app lock is on…"
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "Archive all chats",
    "anchor": "archive-all",
    "body": "Moves every live chat to the archive after a confirmation, unpinning them on the way. Replies still running in those chats are stopped, and the chat on screen is closed. Nothing is deleted - unarchive any of them later from Settings → Archive."
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "Remove my data",
    "anchor": "wipe",
    "body": "In the Erase & Reset card, click Erase… and pick Remove my data. It deletes all chats and folders (with the record of which skills each chat had loaded), Spaces (with their sources and memories), your whole Library (texts, files, links and datasets, with its search index), global memories, Snippets, snippet variables…"
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "Factory reset",
    "anchor": "factory-reset",
    "body": "The other option in the same dialog: everything Remove my data deletes, plus all settings, plus the OpenAI-compatible API key and the app lock from the credential store, plus what this device remembers outside the database - the saved layout and each model’s Thinking default. Loach reloads straight into onboarding…"
  },
  {
    "title": "Data management",
    "url": "pages/features/data-management.html",
    "heading": "What an erase or import does around the edges",
    "anchor": "compaction",
    "body": "Remove my data, Factory reset and Import data all work the same way around the data they replace: Running replies stop first - once your credentials (and, for an import, the file) have passed, every reply still streaming and any memory extraction in progress is stopped, so nothing is written into the emptied or…"
  },
  {
    "title": "Themes",
    "url": "pages/features/themes.html",
    "heading": "Themes",
    "anchor": "",
    "body": "Loach ships two themes, three colour modes and three font sizes, all in Settings → Appearance. Everything updates instantly - no reload - and your choice is remembered across launches. Out of the box you get Aurora in dark mode at the Normal font size."
  },
  {
    "title": "Themes",
    "url": "pages/features/themes.html",
    "heading": "Themes",
    "anchor": "themes",
    "body": "Each Theme tile shows a miniature of the app in your current colour mode. Solid - calm flat background, azure accent. The pick if you want minimal visual noise. Aurora - the default: a soft, blurred mesh gradient under translucent glass panels, with a warm orange accent. The right pick if you like a bit more…"
  },
  {
    "title": "Themes",
    "url": "pages/features/themes.html",
    "heading": "Colour modes",
    "anchor": "colour-modes",
    "body": "Independent of the theme, Color mode offers: Light - links and accent text are darkened and muted text is strengthened in this mode, so both stay readable on Aurora’s gradient too. System - follows your OS preference and switches automatically when you do. Dark - the default. You can also switch from the message box…"
  },
  {
    "title": "Themes",
    "url": "pages/features/themes.html",
    "heading": "Font size",
    "anchor": "font-size",
    "body": "Pick Small, Normal or Large; each option previews itself with an “Aa” at the size it gives. The choice scales one type scale that all of Loach’s text sits on - replies, the sidebar, the title bar, Settings, onboarding - so headings, body copy and chrome stay in proportion; only those previews keep a fixed size.…"
  },
  {
    "title": "Themes",
    "url": "pages/features/themes.html",
    "heading": "Reduced motion",
    "anchor": "reduced-motion",
    "body": "If your OS is set to reduce motion, Loach follows it: spinners, pulses, the drop-zone glow and the open and close transitions of menus and dialogs stop animating, and smooth scrolling becomes an instant jump."
  },
  {
    "title": "Themes",
    "url": "pages/features/themes.html",
    "heading": "Window chrome",
    "anchor": "window-chrome",
    "body": "On Windows and Linux, Loach uses a borderless window. Its own title bar carries the sidebar toggle, the search box, the Private Chat button and Loach’s own window controls (minimise, maximise, close) on the right, so you do not lose any controls by going borderless. On macOS the same bar keeps the system’s own close…"
  },
  {
    "title": "OTA updates",
    "url": "pages/features/ota-updates.html",
    "heading": "OTA updates",
    "anchor": "",
    "body": "Loach has a built-in updater so you do not have to keep an eye on the releases page. New features, performance work and security patches arrive directly from the app on every install format Loach ships - with an optional check at launch that tells you when a new version is out."
  },
  {
    "title": "OTA updates",
    "url": "pages/features/ota-updates.html",
    "heading": "By install format",
    "anchor": "install-formats",
    "body": "Windows (NSIS) - the updater downloads the signed installer and runs it in passive mode (a progress window, no questions), then Loach restarts. No re-download from a browser needed. Linux AppImage - same flow. The updater replaces the AppImage on disk. Linux .deb / .rpm - the signed package is downloaded and handed…"
  },
  {
    "title": "OTA updates",
    "url": "pages/features/ota-updates.html",
    "heading": "Checking and installing",
    "anchor": "checking",
    "body": "Settings → Updates shows your current version and a Check for updates button, which works whether or not the auto-check is on: Up to date: You’re on the latest version., with a Check again button. A newer release: the new and current version numbers, that release’s notes under Release notes, and Install update /…"
  },
  {
    "title": "OTA updates",
    "url": "pages/features/ota-updates.html",
    "heading": "Auto-check for updates",
    "anchor": "auto-check",
    "body": "Off by default. Switch on Auto-check for updates in Settings → Updates and Loach asks the release server once per launch whether a newer version exists - locking and unlocking Loach doesn’t check again; the switch takes effect from the next launch. If a newer version exists, an Update available dialog opens with the…"
  },
  {
    "title": "OTA updates",
    "url": "pages/features/ota-updates.html",
    "heading": "Release notes",
    "anchor": "release-notes",
    "body": "Every release ships with a markdown notes file that populates the GitHub release body and, under Release notes, the in-app Updates panel and the Update available dialog when an upgrade is available. Skim it before clicking install if you want to know what is changing."
  },
  {
    "title": "OTA updates",
    "url": "pages/features/ota-updates.html",
    "heading": "Signing",
    "anchor": "signing",
    "body": "Update bundles are cryptographically signed. The updater verifies the signature against a key bundled with the app before replacing any binary on disk, so a man-in-the-middle on the download channel cannot swap in a tampered build. This Ed25519 signature check is what guards in-app updates on every platform. It is…"
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "Onboarding wizard",
    "anchor": "",
    "body": "A six-step wizard runs on first launch and after a factory reset. Each step saves its own choices before moving on, so closing the wizard part-way still leaves the app in a consistent state - you can finish setting things up from Settings later."
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "The steps",
    "anchor": "steps",
    "body": "1. Welcome - Welcome to Loach with a Get started button, plus Restore from backup for anyone arriving from another install with a full export in hand. Restoring replaces the app’s data with the backup’s and reloads Loach, which then skips the rest of the wizard. 2. Pick a provider - the only required step. Choose…"
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "Recommended defaults",
    "anchor": "recommended-defaults",
    "body": "Global memories - off. When on, every reply triggers a second, hidden call to the chat’s model that notes lasting facts about you, and those facts go with every chat - local or cloud provider alike. Private Chat never uses memory. See Memory. Temporal awareness - on. Every chat gets the current date, weekday and…"
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "Choosing a model",
    "anchor": "model-recommendation",
    "body": "When Ollama is running but has no models, the provider step reads your machine’s capacity and leads with a single Recommended for this machine card - the largest catalog entry that runs comfortably and fits your free disk space - with a Pull this one button, instead of asking a newcomer to pick blind from a dozen…"
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "Connecting an OpenAI-compatible endpoint",
    "anchor": "openai-path",
    "body": "The OpenAI API path asks for a Base URL (defaults to https://api.openai.com/v1; change it for vLLM, LM Studio, LiteLLM or any OpenAI-compatible proxy) and an API key. The key is optional: local servers such as LM Studio usually need none, so leave it blank. Verify & save first lists the endpoint’s models with the key…"
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "Downloads that outlive the wizard",
    "anchor": "downloads",
    "body": "Starting a pull pins that model as your default and unlocks Continue right away, so you can finish setup while it downloads. A progress strip pinned to the bottom of every remaining step shows each pull, with a stop button per download - Ollama keeps the layers it already fetched, so a re-pull resumes from them.…"
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "When Ollama is not reachable",
    "anchor": "ollama-not-running",
    "body": "The provider step shows Ollama isn’t reachable with three buttons: Start Ollama, Download Ollama (opens ollama.com) and Change URL, for an Ollama on another port or machine. It offers to start Ollama before suggesting a download, since “installed but not running” and “not installed” look identical from a failed probe…"
  },
  {
    "title": "Onboarding wizard",
    "url": "pages/features/onboarding.html",
    "heading": "Dismissing and resuming",
    "anchor": "dismissing",
    "body": "Press Esc or click × on any step to close the wizard. On Welcome and Pick a provider it asks first - Skip setup? with Keep configuring and Skip anyway - because the app needs a provider before you can chat; you can set one up later in Settings → Providers. Steps you have completed stay saved, but the step you close…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "Keyboard shortcuts",
    "anchor": "",
    "body": "Loach is keyboard-friendly. Press Ctrl + / to open an in-app cheat sheet of the nine app-wide shortcuts below; the dialog and the handler read the same table, so the keys listed there are the keys the app actually listens for. The composer, palette and finder keys further down aren’t in it. On macOS, ⌘ stands in for…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "Navigation",
    "anchor": "navigation",
    "body": "Ctrl + K - open the search palette across chats, messages, Spaces, Snippets and the Library. Ctrl + N - start a new chat outside any Space."
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "Chat",
    "anchor": "chat",
    "body": "Ctrl + F - find within the current chat transcript, with browser-style match highlighting and a match counter. Does nothing unless a chat with at least one message is on screen. Ctrl + U - attach files to the current chat (opens the file picker). Ctrl + Shift + Backspace (or Delete) - delete the current chat, after a…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "Layout",
    "anchor": "layout",
    "body": "Ctrl + Shift + S - show or hide the left sidebar. Ctrl + Shift + P - show or hide the parameters panel beside an open chat. It does nothing on other pages, where the panel can’t show."
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "Security",
    "anchor": "security",
    "body": "Ctrl + Shift + L - lock Loach now, when an app lock is configured. It works in Private Chat, during onboarding and with a dialog open too."
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "Help",
    "anchor": "help",
    "body": "Ctrl + / - open the keyboard-shortcuts cheat sheet; Esc closes it. On layouts where / itself needs Shift (Shift + 7 on German and Nordic keyboards), hold Ctrl with that combination."
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "In the composer",
    "anchor": "composer",
    "body": "Enter - send the message, or run the typed slash command. An Enter that confirms a candidate in an input method (Chinese, Japanese or Korean typing) never sends. Shift + Enter - insert a newline without sending. Use this for multi-paragraph prompts. / - typed as the first character, opens the slash-command palette.…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "In the slash-command palette",
    "anchor": "slash-palette",
    "body": "↑ / ↓ - move through the filtered command list. The selection wraps around at either end. Tab - complete the highlighted command. After /model, /agent, /space or /snippet and a space, the palette lists your models, agents, Spaces or Snippets by name, matching anywhere in the name. Enter - run a fully-typed command…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "In the # Library list",
    "anchor": "library-picker",
    "body": "Tab - attach the highlighted item or dataset. The # text you typed is removed, and a chip above the message box shows what was added. ↑ / ↓ - move through the matches. The selection wraps around at either end. Enter - attach the highlighted entry, but only once you’ve moved with the arrow keys; otherwise Enter sends…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "In the @ agent list",
    "anchor": "agent-picker",
    "body": "Tab - pick the highlighted agent. The @ text you typed is removed, and the agent’s chip appears above the message box. ↑ / ↓ - move through the matches. The selection wraps around at either end. Enter - pick the highlighted agent, but only once you’ve moved with the arrow keys; otherwise Enter sends the message, so…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "In the search palette",
    "anchor": "search-palette",
    "body": "↑ / ↓ - move between results. Enter - open the highlighted result. A chat opens the conversation; a message opens its chat and jumps to that turn; a Space opens its detail view; a Snippet starts a fresh chat with the snippet’s prompt primed in the composer, once any fill-in blanks are filled (cancel them and no chat…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "In the in-chat finder",
    "anchor": "in-chat-find",
    "body": "Enter or ↓ - jump to the next match. Shift + Enter or ↑ - jump to the previous match. Both directions wrap around. Esc - close the finder and clear the highlights."
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "In fields and dialogs",
    "anchor": "fields-dialogs",
    "body": "Enter - save a rename (a chat in the sidebar, the chat header or a Space’s chat list); Esc cancels it. Enter - in the memory editor, add or save a fact (Shift + Enter for a newline while editing); Esc cancels an edit. Enter - in a Snippet’s fill-in dialog, move to the next blank; on the last one, put the filled-in…"
  },
  {
    "title": "Keyboard shortcuts",
    "url": "pages/features/keyboard.html",
    "heading": "Where shortcuts do not apply",
    "anchor": "system",
    "body": "The app lock screen blocks every shortcut and the search palette, and so does the moment at launch while Loach checks whether a lock is set. While the onboarding wizard or Private Chat owns the window, or a dialog is open - Settings, a confirmation, the search palette itself - the app-wide shortcuts and the search…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "Storage & privacy",
    "anchor": "",
    "body": "Loach is local-first. Your content lives on your machine, and nothing goes over the network unless you set up something that needs it - a remote provider, web fetch, a Library link, an MCP server, a script you let the model run, the update check. Here’s exactly what is stored, where, and what leaves your machine and…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "Where things live",
    "anchor": "where",
    "body": "What Where Chats and messages (with their tool calls and results), folders, labels, pinned responses, Spaces with their sources and memories, the Library (texts, files, links and datasets) and its search index, global memories, agents, which skills each chat has loaded, Snippets with their variables and saved…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "Offline by default",
    "anchor": "offline",
    "body": "With a local Ollama, Loach launches and works completely offline. All of these need no network access: The Models library Spaces, Snippets and memory The Library and its search - by keyword, and by meaning with an embedding model on your Ollama Search across chats, messages, Spaces, Snippets and the Library The…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "No telemetry",
    "anchor": "no-telemetry",
    "body": "Loach does not phone home. There is no account, no usage tracking, no analytics, no crash reporting service. The app window itself can’t reach the internet: its content security policy allows no remote scripts, images or connections, and no inline scripts or eval, so every request goes through Loach’s backend - and…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "What goes over the network, and when",
    "anchor": "network",
    "body": "Destination When Your Ollama base URL (http:// localhost:11434 by default) At launch, to see whether Ollama is running and list its models; then for every chat, model preload and Models-tab action - and, when the Library’s embedding model runs on Ollama, to embed your sources in the background and every message that…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "What a remote provider receives",
    "anchor": "remote-providers",
    "body": "A chat on a remote endpoint sends that provider everything the model needs for the turn: The system prompt - the instructions that apply (the Space’s, the chat’s or your Custom instructions), the instructions of the chat’s agent and the tone, the instructions of every skill loaded in the chat, the date, weekday and…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "Secrets handling",
    "anchor": "secrets",
    "body": "The API key and the app-lock credentials are stored in your operating system’s credential manager via the keyring crate, under the service name dev.loach.app: On Windows - the Credential Manager. On Linux - the Secret Service (GNOME Keyring / KWallet / equivalent). One has to be running and unlocked, or the key won’t…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "Files and programs",
    "anchor": "files-programs",
    "body": "File access goes through Loach’s backend. Saving an export or an attachment, importing a backup and picking a working folder all use native dialogs, and the backend does the reading and writing, so the app window can’t read or overwrite a file you didn’t pick. Working folders are sandboxed. The model reaches only the…"
  },
  {
    "title": "Storage & privacy",
    "url": "pages/privacy.html",
    "heading": "Backup, restore and wipe",
    "anchor": "backup",
    "body": "From Settings → Data you can: Export data - save your full content (chats, folders, Spaces with their sources and memories, the Library, global memories, agents, Snippets and variables, MCP servers, settings) to a single JSON file, tagged loach/v3 - Loach 1.7 and older can’t restore it. The file isn’t encrypted…"
  },
  {
    "title": "Tech stack",
    "url": "pages/tech-stack.html",
    "heading": "Tech stack",
    "anchor": "",
    "body": "For the curious, here’s the stack behind Loach at a glance."
  },
  {
    "title": "Tech stack",
    "url": "pages/tech-stack.html",
    "heading": "Stack at a glance",
    "anchor": "stack",
    "body": "Layer Choice Desktop shell Tauri 2.x (Rust), currently 2.12, with tauri-plugin-single-instance so a second launch brings the running window forward Frontend React 19 + Vite 8 + TypeScript Styling Tailwind CSS 3 + shadcn/ui (Radix primitives) + tailwindcss-animate + @tailwindcss/typography Icons lucide-react State…"
  },
  {
    "title": "Tech stack",
    "url": "pages/tech-stack.html",
    "heading": "Toolchain",
    "anchor": "toolchain",
    "body": "Building from source needs Node.js 22.13+ (or 24 / 26+) and Rust 1.90+ - the minimum the dependency tree allows; CI and the Docker build pin Rust 1.90.0 and Node.js 22. Linux builds target glibc 2.35, so Ubuntu 22.04 and Debian 12 are the oldest supported distributions. See Build from source."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "FAQ",
    "anchor": "",
    "body": "Short answers to the things people ask most often."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Is Loach free?",
    "anchor": "general",
    "body": "Yes. Loach is open source under the MIT license. There are no subscriptions, paywalled features, or usage limits inside the app. If you connect to a paid endpoint (e.g. OpenAI), you pay them for tokens - Loach itself is free."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Which platforms are supported?",
    "anchor": "general",
    "body": "Native desktop apps for Windows, Linux and macOS (Apple Silicon, macOS 11 or later with Safari 16.4 or later) are published with every release. The macOS build is not Apple-notarized, so first launch needs a one-time Gatekeeper bypass - see Installation → macOS. Intel Macs are not supported."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Does Loach send my data anywhere?",
    "anchor": "general",
    "body": "No, not on its own. There is no telemetry. The only outbound requests Loach initiates are the ones you set up: generations against the remote provider you configured - including whatever goes into the prompt, such as your memories, Library sources and files the model reads from a chat’s folder - the text sent to a…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Does Loach update itself?",
    "anchor": "general",
    "body": "Only when you ask. Settings → Updates has a manual Check for updates button and an opt-in Auto-check for updates switch that looks once per launch and shows an Update available dialog with the release notes. Nothing downloads until you pick Update now (or Install update in the panel). In-app updates work on Windows…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Which Linux distributions are supported?",
    "anchor": "general",
    "body": "Builds target glibc 2.35, so Ubuntu 22.04 and Debian 12 are the oldest supported releases; anything newer works. Pick .deb, .rpm or .AppImage - all three update in-app."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Where does Loach store my chats?",
    "anchor": "general",
    "body": "In a SQLite database at <app-data-dir>/loach.db, attachments included: Windows: %APPDATA%\\dev.loach.app\\loach.db Linux: ~/.local/share/dev.loach.app/loach.db macOS: ~/Library/Application Support/dev.loach.app/loach.db"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can Loach read replies aloud?",
    "anchor": "general",
    "body": "Yes. Open the … menu under a reply and choose Read aloud; the same menu then offers Stop reading. Loach uses your system’s own voices, so there is no model to install and no voice or speed setting in the app. Code blocks and display math are skipped, and one reply is read at a time. The item is missing where the…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Does Loach come with a built-in model?",
    "anchor": "models",
    "body": "No. Loach is the workspace; the model is supplied by a provider. Install Ollama and pull a local model, or configure an OpenAI-compatible endpoint."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Which local models can I run?",
    "anchor": "models",
    "body": "Anything supported by Ollama. Popular choices include Qwen, Gemma, DeepSeek, GPT-OSS, Mistral and Llama derivatives. Use the in-app Models page to pull and manage them. If you have nothing pulled yet, the onboarding wizard recommends a model sized against your GPU’s VRAM (or system RAM when there’s no discrete GPU…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can I use both a local and a remote provider?",
    "anchor": "models",
    "body": "Yes - that’s the point. Ollama and your OpenAI-compatible endpoint live side-by-side, and you switch between them from the chat header without changing anything else."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can I connect multiple OpenAI-compatible endpoints at once?",
    "anchor": "models",
    "body": "One at a time. The base URL and API key are a single configuration in Settings → Providers. To switch from, say, Groq to OpenRouter, update the base URL and key - your existing chats are preserved."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Do OpenAI’s reasoning models work?",
    "anchor": "models",
    "body": "Yes. The o-series and GPT-5 turn down some of the fields Loach sends, such as max_tokens or temperature. Loach reads the 400 error, moves max_tokens to max_completion_tokens or drops the refused field, and sends the request again - no setup needed. Servers that stream a model’s reasoning, such as OpenRouter, vLLM or…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "I have very limited VRAM. Can I still use local models?",
    "anchor": "models",
    "body": "Yes - pick a small model or a smaller quantization (e.g. a 4-bit 3B/4B model), and lower the context length, which is what takes VRAM on top of the model itself. Default context length in Settings → Features sets what Ollama chats start with - 16K out of the box, with 8K and 4K below it - and a chat’s own Context…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can the model call tools?",
    "anchor": "tools",
    "body": "Yes, if the model supports tool calling. Loach ships built-in tools that run locally - calculator, date/time, counting, hashing, UUIDs, base64, JSON, unit conversion, text diff, sorting, IP maths and PDF generation - each opt-in from Settings → Tools. Give a chat a folder and the model also gets tools to work with…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "How long can a tool task run?",
    "anchor": "tools",
    "body": "One reply can go back to the model up to 10 times - 10 rounds - and can use tools in every round but the last, which is kept for the answer. A chat that runs as one of your agents uses that agent’s Max tool rounds instead, anywhere from 1 to 50. A reply that runs out of rounds doesn’t fail: it pauses, keeps…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can the model read or edit my files? Is it sandboxed?",
    "anchor": "tools",
    "body": "Only the files in a folder you give the chat: click + next to the message box and choose Work in directory. The model can then list, find, read and search files in that folder, and write, edit, move or delete them - but each change is shown to you first (the new contents, a line-by-line diff, from → to, or a deletion…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "What is LOACHFILE.md?",
    "anchor": "tools",
    "body": "A Markdown file at the root of a chat’s folder holding the project’s own instructions - how to run the tests, what not to touch, house style - the same idea as a CLAUDE.md or AGENTS.md, and a folder without one falls back to those. Loach adds it to the system prompt on every turn and reads it fresh each time, so an…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can Loach use my CLAUDE.md or AGENTS.md?",
    "anchor": "tools",
    "body": "Yes. When a chat’s folder has no LOACHFILE.md, Loach uses the CLAUDE.md or AGENTS.md at its root as the project instructions, so a project you also open with another coding agent doesn’t need a third copy. It looks for LOACHFILE.md, then CLAUDE.md, then AGENTS.md, and sends only the first one it can use; copies in…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Why does a tool call ask for my approval?",
    "anchor": "tools",
    "body": "So nothing runs or changes behind your back. Three kinds of calls pause the reply and show an approval card: MCP tool calls, with the server, the tool and its arguments; the file tools that change files, with the change itself; and scripts, with the code and the exact command. Answer Allow once, Always allow that…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can I run local MCP servers?",
    "anchor": "tools",
    "body": "Yes. In Settings → MCP, add a server as Local process (stdio): a command (npx, uvx, node or a full path), one argument per line, and optional NAME=value environment variables. Before a local program starts - when you test it, save it switched on, change what it runs, or turn it on - a native system dialog shows…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can the model run code? Is that safe?",
    "anchor": "tools",
    "body": "Only if you let it. Run scripts in Settings → Tools is off by default. With it on, the model can run Python, bash, Node.js or PowerShell code it writes, or a script file from the chat’s folder, using the interpreters installed on your computer - Loach bundles none. Every run pauses on an approval card that shows the…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "What is an agent, and what happened to personas?",
    "anchor": "agents",
    "body": "An agent is a saved setup for a kind of work: instructions, and optionally a model and its settings, the tools it may use, how many tool rounds a reply may take, a tone, starter prompts, Library sources, a folder and whether memory is used. Make one on the Agents & Skills page in the sidebar, then pick it for a chat…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "What is a sub-agent?",
    "anchor": "agents",
    "body": "One of your own agents with Sub-agent switched on in its editor. The chat’s model can then hand it a self-contained task, such as exploring a folder or reading a lot to answer one question. The sub-agent works in a fresh conversation, on the chat’s model and with no more tools than the chat has, and only its answer…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "What are Agent Skills?",
    "anchor": "agents",
    "body": "Folders in the open Agent Skills format - a SKILL.md with instructions, plus any reference files and scripts - that teach a model a kind of task. A skill written for another agent works in Loach unchanged. Open Agents & Skills → Skills, turn on Use skills (off by default) and use Import skill to copy a skill’s folder…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can Loach answer from my own documents?",
    "anchor": "library",
    "body": "Yes - put them in the Library. Upload files (PDF, Word, text and code, images), add links to web pages or write texts, then attach them to a chat with + → Add from Library or by typing #, or add them to a Space’s sources so every chat in it can use them. Sources that fit go to the model in full; bigger ones are…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "What are global memories, and are they on by default?",
    "anchor": "memory",
    "body": "They’re off by default. Turn on Settings → Features → Global memories (or the same switch in setup’s Pick your defaults step). After each reply in a chat outside a Space, Loach asks the chat’s own model to note lasting facts about you - updating or dropping ones that changed, with an Undo on every change - and adds…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Does Private Chat use memory or tools?",
    "anchor": "memory",
    "body": "It never reads or writes memory of either kind, and it gets no tools at all - neither built-in tools nor MCP - no skills, scripts or sub-agents, no web fetch, no Library sources and no working folder. Agents aren’t available there; its parameters panel offers the five built-in roles as Persona pills instead. Private…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Where are my API keys stored?",
    "anchor": "security",
    "body": "Your OpenAI-compatible API key lives in your operating system’s credential manager - Windows Credential Manager, the Linux Secret Service, or the macOS Keychain - and is never written to the SQLite database or to plain-text config. It’s only sent over https://, or over http:// to this computer. MCP servers are the…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "How does the app lock work?",
    "anchor": "security",
    "body": "Optional PIN (4, 6 or 8 digits), password (at least 8 characters), or both. Your credentials are hashed with Argon2id and stored in the OS credential manager (separately from API keys). The plaintext is never persisted. Configure it in Settings → Security. The lock guards Loach’s window: the database file on disk…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "I forgot my app-lock PIN. Can I reset it?",
    "anchor": "security",
    "body": "Not from inside Loach. There is no recovery path by design: the lock is an Argon2id hash in the OS credential manager that Loach cannot reverse, and Factory reset itself asks for your credentials. Try the hint you set when creating the lock. Otherwise, delete the lock’s entry from the credential store by hand…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Can Loach lock itself when I walk away?",
    "anchor": "security",
    "body": "Yes. Once an app lock is configured, Settings → Security offers Lock after inactivity (1, 5, 15 or 30 minutes) and Lock when minimized, both opt-in. Ctrl + Shift + L (⌘ + Shift + L on macOS) locks immediately from anywhere in the app, and typing /lock in the message box does the same. On macOS, closing the window…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "How do I back up my chats?",
    "anchor": "data",
    "body": "Open Settings → Data and use Export data. You’ll get a single JSON file containing chats, folders, Spaces (with their sources and memories), the Library, global memories, Snippets and snippet variables, agents, MCP servers and settings. It’s tagged loach/v3, so Loach 1.7 and older can’t restore it, while Loach 1.8…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "How do I move Loach to a new machine?",
    "anchor": "data",
    "body": "Install Loach on the new machine, then use Import data in Settings → Data - or Restore from backup on the onboarding wizard’s welcome screen - with the JSON file you exported from the old one. Importing replaces everything in the new database. Afterwards, re-enter your API key, any MCP headers and environment…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "How do I delete everything?",
    "anchor": "data",
    "body": "Settings → Data → Erase… opens Erase & Reset. Factory reset wipes the database, clears every setting, and removes the API key and the app lock from the credential store; Loach then reloads into onboarding. Remove my data is the gentler option - it drops chats, folders, Spaces, the Library, memories, Snippets, agents…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "The model dropdown is empty.",
    "anchor": "troubleshooting",
    "body": "For Ollama: make sure the server is running and at least one model is pulled. When it isn’t running, the model picker shows Not running and a Start Ollama button, and Auto-launch Ollama in Settings → Providers starts it whenever Loach opens (both work only for an Ollama on this computer). Loach probes…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Generations are very slow on my machine.",
    "anchor": "troubleshooting",
    "body": "Try a smaller model or a more aggressive quantization. Turn on Model preloading so the first request doesn’t wait on a cold start, and raise Keep model loaded in Settings → Features so it stays resident between prompts. If the model doesn’t fit in VRAM, lower the context length: replies slow down sharply once it…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "A reply ends with “Paused at this chat’s limit of tool rounds”.",
    "anchor": "troubleshooting",
    "body": "The reply used up its tool rounds - 10 unless the chat’s agent sets another number - before the task was done. Nothing is lost: press Continue under the reply and the model carries on from there, with its tool calls and results so far sent back to it. If it happens often, run the chat as one of your agents and raise…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Markdown / code blocks render badly.",
    "anchor": "troubleshooting",
    "body": "That usually means the model output isn’t well-formed Markdown. Lower the temperature, or add an explicit instruction like “Reply in valid GitHub-flavoured Markdown”. Loach uses remark-gfm + rehype-highlight under the hood, so anything valid will render."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "A formula shows as raw TeX.",
    "anchor": "troubleshooting",
    "body": "Single-dollar spans are treated as currency unless they clearly read as math, and TeX that doesn’t parse shows its own source on purpose. Ask the model for $$…$$, \\(…\\) or a ```math fence. See LaTeX math and Troubleshooting."
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "The model misses details in my image.",
    "anchor": "troubleshooting",
    "body": "Loach scales images down before sending them - by default to 1024 px on the longest side - because a full-size photo costs thousands of image tokens and many local models read it worse, not better. The stored image stays the original. For more detail, raise the limit or choose Original: for one chat in the parameters…"
  },
  {
    "title": "FAQ",
    "url": "pages/faq.html",
    "heading": "Where do I report a bug or request a feature?",
    "anchor": "troubleshooting",
    "body": "Open an issue on the GitHub repository: github.com/ztcs-software/loach/issues. Please include your OS, Loach version, and steps to reproduce."
  },
  {
    "title": "Troubleshooting",
    "url": "pages/troubleshooting.html",
    "heading": "Troubleshooting",
    "anchor": "",
    "body": "Common problems and how to fix them. Pick a category below - each entry follows the same shape: a short description of what you’re seeing, then what to do about it."
  },
  {
    "title": "Troubleshooting",
    "url": "pages/troubleshooting.html",
    "heading": "Categories",
    "anchor": "categories",
    "body": "Providers & connections Ollama not running or failing to start, OpenAI 401s and keys withheld over plain http://, a base URL that won’t save, the llama.cpp preset pointing at the wrong port, OpenAI 400s, keys that won’t save on Linux or Windows, empty model lists, API models missing from the picker. Sending &…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "Providers & connections",
    "anchor": "",
    "body": "Loach talks to providers over HTTP. When the model dropdown is empty or every request fails, the problem is almost always reachability, authentication or key storage."
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "Ollama is installed but Loach can’t see it",
    "anchor": "ollama-unreachable",
    "body": "Test connection in Settings → Providers says Connection failed, the model picker lists Ollama as Not running, or the model dropdown is empty even though ollama list works in a terminal. Make sure Ollama is running. If it’s installed on this computer, click Start Ollama in the model picker, or turn on Auto-launch…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "“Start Ollama” shows an error",
    "anchor": "start-ollama-fails",
    "body": "Clicking Start Ollama in the model picker ends in a red message under the button. “Couldn’t find the Ollama executable” - Loach looks for ollama on your PATH and in Ollama’s default install location. Install Ollama, or start it yourself with ollama serve. “… Loach can only start Ollama on this computer” - the base…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "OpenAI says “invalid key” or returns 401",
    "anchor": "openai-401",
    "body": "You added an OpenAI-compatible API key but every request fails with 401 (“API key invalid or expired”). Re-enter the key under OpenAI API key in Settings → Providers and click Save. Keys are stored in the operating system’s credential store, not on disk. Leading and trailing spaces are trimmed before saving, so a…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "A base URL won’t save",
    "anchor": "base-url-refused",
    "body": "A red line under the Ollama base URL or API base URL field says “Enter a full URL, starting with http:// or https://.” or “Use an http:// or https:// URL.”, and the old address is back when you reopen Settings. Loach checks a base URL before saving it, and keeps using the last good one while the field holds something…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "The llama.cpp preset can’t reach my server",
    "anchor": "llama-cpp-port",
    "body": "You picked llama.cpp (llama-server) from the presets dropdown and Test connection fails with a hint that it couldn’t reach the server. The preset fills in http://localhost:9931/v1. A llama-server listening on another port needs that port in the URL instead: 8080 was its default for a long time, and --port sets any…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "An OpenAI chat fails with “HTTP 400 Bad Request”",
    "anchor": "openai-400",
    "body": "A chat on an OpenAI-compatible provider fails with OpenAI HTTP 400 Bad Request followed by the server’s own error. Some models refuse request fields Loach sets on its own - OpenAI’s reasoning models (the o-series, GPT-5) reject max_tokens and any temperature but their default. When the server’s 400 names such a field…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "Key won’t save on Linux",
    "anchor": "linux-secret-service",
    "body": "Saving the key shows a Couldn’t save API key error, or when you reopen Settings the key field shows the sk-… placeholder instead of •••••••• (stored). (The field itself is always blank - a saved key is never shown back.) Loach uses the system Secret Service to store secrets. On minimal Linux installs (server-style…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "Models list shows no models",
    "anchor": "empty-model-list",
    "body": "Ollama is reachable but the list is empty. You haven’t pulled any models yet. On the Models page - Get a model under a new chat’s greeting takes you there - click Pull model, type a tag (for example llama3.1:8b ), and wait for the download to finish. The Models page refreshes on its own when the download completes…"
  },
  {
    "title": "Providers & connections",
    "url": "pages/troubleshooting/providers-connections.html",
    "heading": "The API models are missing from the picker",
    "anchor": "api-models-missing",
    "body": "The API group in the model picker says Not connected or No models, it emptied after you cleared your key, or the model you want isn’t listed. With the default OpenAI base URL, nothing is listed until a key is saved, and clearing the key empties the list on purpose - those models could only fail at send time. A base…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "Sending & receiving messages",
    "anchor": "",
    "body": "Generation runs through a single FIFO queue and Loach exposes whatever the provider reports. Most message-level oddities trace back to one of those two facts."
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "My new message is stuck on “waiting”",
    "anchor": "stuck-waiting",
    "body": "You sent a prompt in one chat but it shows a spinner without streaming anything. Loach runs one generation at a time across all chats. If another chat is busy, your message is parked in a FIFO queue, and the chat shows a Waiting for other chats to finish… card. Wait for the current generation to finish, or Click…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "The reply stopped halfway and shows an error",
    "anchor": "reply-half-error",
    "body": "A streaming reply errored, and the bubble ends with an italic error line starting with ⚠. Whatever streamed before the failure is kept - open the message’s … menu and use Copy message if you want to preserve it. To get a full answer, send the same prompt again, or click Regenerate in the same menu if it’s there (it’s…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "The reply ends with a “Cut off”, “Paused” or “Reply interrupted” line",
    "anchor": "reply-cut-off",
    "body": "A reply stops short, and its last line - in italics, after a ⚠ - says it was cut off, paused or interrupted. The line names what ended the reply, and each one has its own fix: “Cut off at the Max Tokens limit”. The reply reached the chat’s Max Tokens. Raise it in the Parameters panel’s Advanced view. On a thinking…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "The Send button is greyed out, or a message won’t send",
    "anchor": "send-disabled",
    "body": "The send button can’t be pressed, or pressing it puts your text back with a message under the box. Nothing to send. With the message box empty and no file attached, the button is grey and its tooltip reads Type a message to send. The chat is waiting in the queue. A chat holds one prompt at a time. The tooltip reads…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "I see no “thinking” trace even though the model supports reasoning",
    "anchor": "no-thinking-trace",
    "body": "A reasoning model is selected but no thinking block appears above the answer. Open the Parameters panel (Ctrl + Shift + P) and confirm the Thinking toggle is on for this chat. If it starts off in every new chat, check Settings → Features → Thinking and the model’s Allow thinking step switch on its page under Models.…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "A formula shows as raw TeX instead of rendering",
    "anchor": "raw-tex",
    "body": "The reply contains \\frac{a}{b} or similar and you see the source, not typeset math. Which case it is: Broken TeX renders as its own source on purpose, with the parse error on hover - that keeps a half-typed formula quiet while it streams rather than flashing an error. Hover it to see what KaTeX objected to. $…$…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "The metrics chip is missing or doesn’t match my provider",
    "anchor": "missing-stats",
    "body": "A reply has no tokens-per-second chip, or its token count or speed doesn’t line up with what the backend or your provider’s dashboard reports. No chip at all. The chip appears only once a reply finishes. Replies you stopped, ones cut short by Respond now, and ones that ended in an error don’t get one. A reply that…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "Compact context is greyed out or won’t run",
    "anchor": "compaction",
    "body": "The Compact context button in the context-usage popover is disabled, or compacting shows an error. Greyed out. The button needs at least six messages that haven’t been compacted yet and a quarter of the context window in use. /compact only needs the six messages. “A reply is running”. Compaction uses the model, so it…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "Replies are off-topic, repetitive, or too short",
    "anchor": "bad-output",
    "body": "The model is technically responding but the quality is poor. Open the Parameters panel. Temperature, Max Tokens and Repeat Penalty only appear in its Advanced view: Lower Temperature for more focused answers, raise it for more variety. If the answer keeps cutting off, read its last line: it says whether the reply hit…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "An HTML preview shows the page but nothing on it works",
    "anchor": "html-preview",
    "body": "In the code canvas, buttons, games or animations on a previewed page do nothing. Previews open with the page’s scripts off - markup and styles only - and the bar above the page reads Offline sandbox · scripts off. Click Run scripts to turn them on for that page; another code block, or an edit to this one, starts with…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "No “Read aloud” in a reply’s menu, or it says nothing",
    "anchor": "read-aloud",
    "body": "A reply’s … menu has no Read aloud, the item is greyed out, or nothing is heard. Missing. Read aloud uses your system’s speech engine through the app’s web view. Where the web view offers none - some Linux builds of WebKitGTK - the item is hidden. The item is also absent on your own prompts, on a reply with no text…"
  },
  {
    "title": "Sending & receiving messages",
    "url": "pages/troubleshooting/messages.html",
    "heading": "A message starting with / ran a command instead of sending",
    "anchor": "slash-text",
    "body": "You typed a message that begins with /, and a command ran - or a Command failed notice appeared - instead of the message going to the model. When the first word after the / is a slash command, Enter runs the command rather than sending. A command that fails - /new idea answers /new doesn’t take arguments. - leaves…"
  },
  {
    "title": "Performance & VRAM",
    "url": "pages/troubleshooting/performance.html",
    "heading": "Performance & VRAM",
    "anchor": "",
    "body": "When the GPU runs out of room, the UI feels heavy, or generation is slower than the hardware should manage, there are a handful of dials that almost always fix it."
  },
  {
    "title": "Performance & VRAM",
    "url": "pages/troubleshooting/performance.html",
    "heading": "Ollama crashes with “out of memory” or the model fails to load",
    "anchor": "ollama-oom",
    "body": "A pull works, but the model fails to load or the reply fails with “ran out of memory loading or running the model. Lower the context length or pick a smaller model.” Lower Context Length in the chat’s parameters panel - a smaller context window uses dramatically less VRAM. To lower it for every Ollama chat that…"
  },
  {
    "title": "Performance & VRAM",
    "url": "pages/troubleshooting/performance.html",
    "heading": "Replies got slower, or a model stopped fitting, after an update",
    "anchor": "slower-after-update",
    "body": "A model that ran well in Loach 1.6 or earlier now answers more slowly, runs partly on the CPU, or runs out of memory. Ollama chats that don’t set their own context length now get 16K where they used to get 8K, and a bigger window needs more VRAM. Once a model no longer fits on the GPU, Ollama runs part of it on the…"
  },
  {
    "title": "Performance & VRAM",
    "url": "pages/troubleshooting/performance.html",
    "heading": "Onboarding sized my machine wrong",
    "anchor": "onboarding-sizing",
    "body": "The model recommendation calls a model too big (or too small) for what your hardware actually manages, or names a constraint you don’t recognise. The card names the number it used - “Based on 8.0 GB VRAM · NVIDIA GeForce RTX 4060 · 120 GB free on disk”, or a RAM figure when there’s no usable GPU reading. Which one…"
  },
  {
    "title": "Performance & VRAM",
    "url": "pages/troubleshooting/performance.html",
    "heading": "The UI feels sluggish",
    "anchor": "sluggish-ui",
    "body": "Scrolling, typing, or window resizing is choppy. In Settings → Appearance, switch the theme from Aurora to Solid. Aurora’s heavily blurred gradient and translucent panels are heavy on weak GPUs. Long chats mount only their latest 50 messages; Show earlier messages, Search in chat or jumping to an old pinned response…"
  },
  {
    "title": "Performance & VRAM",
    "url": "pages/troubleshooting/performance.html",
    "heading": "The first reply takes forever, even on a fast model",
    "anchor": "slow-first-reply",
    "body": "Sending the first prompt of the day takes 10+ seconds before streaming starts; subsequent replies are instant. Ollama loads the model into VRAM on first use. To preload at launch, turn on Preload on startup under Settings → General → Default model (available when the default model is an Ollama model). Only that model…"
  },
  {
    "title": "Performance & VRAM",
    "url": "pages/troubleshooting/performance.html",
    "heading": "Making Ollama generate faster",
    "anchor": "ollama-faster",
    "body": "Generation is slower than you’d expect, or you want to squeeze more tokens/sec out of your hardware. These are environment variables on the Ollama server (not Loach settings) - set them where ollama serve runs, then restart it. As of Ollama 0.5+: OLLAMA_FLASH_ATTENTION=1 - enables flash attention, which lowers memory…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "Attachments",
    "anchor": "",
    "body": "Files are read when you attach them and added to your message when you send. The most common surprises are size caps, file types Loach can’t decode, and images the model doesn’t see. See Attachments for how it all works."
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "“… is larger than 20 MB” when attaching a file",
    "anchor": "file-too-large",
    "body": "The message box refuses the file with that message under the input. There’s a 20 MB cap per file, whether you drop, paste or pick it. Split large logs, or paste the relevant section as text instead."
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "“Couldn’t read …” when attaching a file",
    "anchor": "unreadable-file",
    "body": "The file doesn’t attach, and the message box shows “Couldn’t read name :” followed by a reason. Private Chat shows the same message. Loach couldn’t parse the file. The usual causes are a damaged file, a password-protected PDF or DOCX, or a file whose extension doesn’t match its contents. Remove the password or…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "The PDF came in empty or with garbled text",
    "anchor": "empty-pdf",
    "body": "The model says it can’t see the document, even though you attached a PDF. Loach extracts text from PDFs, but scanned PDFs (image pages with no text layer) have no text to extract - the model only gets a note saying so. Run the PDF through an OCR tool first, paste the relevant pages as plain text, or export the pages…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "The model can’t read my Word document",
    "anchor": "docx-rejected",
    "body": "A .doc file attached, but the model says it only knows the file’s name. Only .docx is extracted, not legacy .doc. A .doc still attaches, but as a file the model is told about by name only. Open it in Word or LibreOffice and Save As → Word Document (.docx). Archives, binaries and spreadsheets such as .xlsx attach the…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "A text file’s accented letters come through garbled",
    "anchor": "garbled-text",
    "body": "A text or code file attaches, but the model sees accented or non-Latin letters as the wrong characters or as �. Loach reads text files as UTF-8 or UTF-16, with or without a byte-order mark. A file in neither is taken to be in the legacy Windows code page of your system language: Windows-1250 for Polish, Czech…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "A long document’s chip says “truncated”",
    "anchor": "content-truncated",
    "body": "A long PDF or text file was attached, its chip carries a truncated pill, and only part of it reached the model. Per-file cap is 200,000 characters; total inlined content per message is 500,000 characters, counting your prompt and fetched pages too. Files past that per-message budget are clipped or left out without a…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "A PDF I sent shows “Preview not available”",
    "anchor": "sent-pdf-no-preview",
    "body": "Clicking a PDF chip on a sent message opens a file card instead of the pages, and Save gives you a .txt file. In a regular chat, Loach keeps a PDF’s original bytes only while it sits in the message box; the sent message stores the extracted text. Preview the PDF from its chip before you send, and keep your original…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "Dropping a file onto Private Chat does nothing",
    "anchor": "private-chat-drop",
    "body": "The cursor shows a no-entry sign and nothing attaches. Expected: dropping files is switched off while Private Chat is open, so a file can’t land in the regular chat behind it. Use the + button in Private Chat’s message box instead. Drops are refused the same way while a dialog - Settings, the snippet editor, Import…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "Images don’t seem to be working",
    "anchor": "vision-images",
    "body": "You attached a PNG/JPEG but the model can’t describe it. The model needs vision capability - check the model’s page in the Ollama library or the capabilities that ollama show <model> lists. Switch to a vision-capable model (Llava, Llama 3.2 Vision, GPT-4o, etc.) and re-send. Also check that: The image is PNG, JPEG…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "The model misses details in an image",
    "anchor": "image-detail",
    "body": "A vision model can’t read small text in a screenshot, or overlooks fine detail in a photo. Loach scales images down before it sends them - by default to at most 1024 px on the longest side, since a full-size photo costs thousands of image tokens and many local models read it no better. The original stays in your…"
  },
  {
    "title": "Attachments",
    "url": "pages/troubleshooting/attachments.html",
    "heading": "Pasting from Word or Excel gives text, not a picture",
    "anchor": "paste-office",
    "body": "You copied cells from Excel or a paragraph from Word, and the message box got the text instead of an image of it. Office apps put a picture of the selection on the clipboard next to its text. When the clipboard holds text alongside nothing but images, Loach pastes the text - what the model reads best - and ignores…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "Tools, MCP & folders",
    "anchor": "",
    "body": "Web fetch, MCP servers and working folders all have hard safety guards. Most surprises trace back to one of those guards firing - or to a prompt waiting for your answer. Sub-agents, skills and scripts have their own page: Agents, skills & scripts."
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "Pasted URL is ignored",
    "anchor": "url-ignored",
    "body": "Your prompt has a link but the model only sees the bare URL, not the page content. Web fetch is off by default. Turn it on in Settings → Tools → Web fetch, or type /web-fetch on. Only http:// and https:// URLs are fetched, and only those in the text you type - not links inside attached files or ones the model…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "“Refusing to fetch …” for localhost, 192.168.x, or my office VPN",
    "anchor": "url-blocked",
    "body": "Loach refuses to fetch an internal URL. This is intentional. The SSRF guard rejects localhost and any URL whose resolved IP lands on loopback, link-local, private RFC1918 ranges, carrier-grade NAT (100.64.0.0/10, which Tailscale uses) or IPv6 unique-local addresses (fc00::/7 ), even if the hostname looks public but…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "A URL fetch failed or came back cut short",
    "anchor": "fetch-failed",
    "body": "The model is told a URL was attempted but no content came back - the reply’s tool-call block shows a red warning - or only part of the page arrived. Expand the tool-call block on the reply and open its web_fetch entry to read the reason. A fetch fails on: The 30 s total timeout or the 10 s connect timeout, A non-2xx…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "MCP “Test connection” fails (HTTP)",
    "anchor": "mcp-test-fail",
    "body": "An HTTP MCP server is configured but the test button reports an error. Confirm the URL is the Streamable HTTP endpoint. Loach does not support the legacy two-endpoint SSE transport. If the server is distributed as a command to run (npx …, uvx … ), add it as a Local process (stdio) server instead. If the server…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "A local (stdio) MCP server won’t start",
    "anchor": "stdio-wont-start",
    "body": "Test connection on a stdio server fails, or a chat shows an error for it, with “couldn’t start”, “exited before replying”, or “did not reply … within 60s”. (Saving doesn’t start the server - it first runs when you test it, list tools with /tools, start typing in a chat’s message box, or send a message with it…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "A chat still shows a server’s old error, or misses its new tools",
    "anchor": "mcp-stale-tools",
    "body": "Test connection succeeds, but the chat keeps reporting the server as unreachable, or the model doesn’t see a tool the server just gained. Chats reuse each server’s tool list - and its last error - for about five minutes, and the first message after that still gets the old one while Loach fetches a fresh list in the…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "“Some MCP servers couldn’t be reached” above a reply",
    "anchor": "mcp-notice",
    "body": "An amber line above the reply names one or more servers, and the reply carried on without their tools. The line gives each server’s name and the cause, and the rest of your tools still work. It is kept with the reply but isn’t part of its text, so the model never sees it. A connection error (Connection refused, a DNS…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "A server imported from a backup is disabled and won’t turn on",
    "anchor": "mcp-import-disabled",
    "body": "After Settings → Data → Import data, an MCP server shows up switched off - an Imported, with changes notice lists which - and for a stdio server, flipping the switch opens a system dialog. Or a server you had set to run unasked now asks before every call. That is deliberate: a backup can’t prove you configured that…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "The reply is stuck on “Waiting for your approval…”",
    "anchor": "approval-waiting",
    "body": "The assistant bubble shows an approval card and nothing else happens. The model asked to run an MCP tool, to change a file in the chat’s working folder, or to run a script, and Loach is waiting for you - answer Allow once, Always allow (Allow … for this chat for a file change), or Deny on the card. A script’s card…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "“Paused at this chat’s limit of tool rounds”",
    "anchor": "tool-turn-limit",
    "body": "A reply ends with this note and a Continue button while the task isn’t finished. (Loach 1.7 and earlier ended such a reply with the error “Stopped after 10 tool-use turns” instead.) Each reply gets a limited number of rounds with the model - 10 unless the chat’s agent says otherwise - so a model stuck in a loop can’t…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "A follow-up runs the same tools again, or the model forgot what one returned",
    "anchor": "tool-results-forgotten",
    "body": "Later in a chat the model repeats a tool call it already made, or no longer knows what an earlier result said. Tool calls and results carry over to your later messages, but not without limit: only the four most recent replies that used tools send theirs back, the newest in more detail than the older ones, and long…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "The plan checklist doesn’t appear",
    "anchor": "plan-missing",
    "body": "The model works through a task of several steps, but no Plan card shows above the message box. Settings → Tools → Plan checklist is off. It is on by default. The chat has no other tools. The checklist is only offered beside other tools, so a chat with none never gets it - nor does Private Chat. The chat runs as an…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "“… does not support tools” after turning a tool on",
    "anchor": "tools-unsupported",
    "body": "Every message to a local model now fails with an Ollama error ending in “does not support tools”. Loach sends the tools you switched on - built-in tools, enabled MCP servers, a chat’s working folder, Run scripts, and skills once Use skills is on with at least one skill enabled - with every request outside Private…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "The model can’t use tools in Private Chat",
    "anchor": "private-chat-tools",
    "body": "A model that calls tools in regular chats says it has none in Private Chat. By design: Private Chat offers no tools at all - no MCP servers, which could carry the conversation off your machine, and no built-in tools, since the overlay has nowhere to show a call or a PDF one makes. That goes for working folders…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "A chat that runs as an agent is missing a tool",
    "anchor": "agent-tools",
    "body": "A tool that works in other chats isn’t offered in a chat that has an agent picked. An agent set to Only selected tools gets just the ones ticked in its editor (Agents & Skills → Agents ), and Settings still has the last word: a tool that is switched off stays off even when ticked. No MCP tool ticked - the chat skips…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "Can’t add a folder, or the model doesn’t use it",
    "anchor": "workspace-folder",
    "body": "Work in directory is greyed out or refuses the folder, or the model says it has no file tools. Send a message first to start this chat - you’re on a Space’s page, whose message box starts a new chat. Send the first message, then add the folder in the chat that opens. Wait for the reply to finish - the folder can’t be…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "The model can’t use a file or folder name on Windows",
    "anchor": "windows-names",
    "body": "A file tool refuses a path with “contains: ”, “ends with a dot or a space”, “is a device name Windows reserves” or “reaches … by its Windows short (8.3) name”. Those names are refused on purpose: a: names a hidden data stream, and CON, nul.txt or a trailing dot would be created as files that Explorer and most tools…"
  },
  {
    "title": "Tools, MCP & folders",
    "url": "pages/troubleshooting/web-fetch-mcp.html",
    "heading": "A file write or edit is refused",
    "anchor": "workspace-edit-refused",
    "body": "The model’s file change fails, and the tool-call entry shows why. “old_text does not appear” or “appears N times” - the snippet must match the file exactly once (or the model must ask to replace every occurrence). The model can re-read the file and try again with more context. “is stored as windows-1250, which has no…"
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "Agents, skills & scripts",
    "anchor": "",
    "body": "Agents, sub-agents, skills and scripts each have their own switch, and several only work together. Most surprises here come down to a switch that is off, a tool that isn’t ticked, or a program that isn’t installed. For a reply that stops with Continue, see the limit of tool rounds."
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "The model doesn’t delegate, or a sub-agent can’t do the task",
    "anchor": "no-delegation",
    "body": "The model never hands a task to a sub-agent, or a sub-agent answers that it couldn’t do something. If the model never delegates: Check the three conditions. The model is only offered delegation when Settings → Tools → Sub-agents is on (it is by default), one of your agents other than the chat’s own has Sub-agent…"
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "An agent’s model or settings don’t apply",
    "anchor": "agent-settings",
    "body": "You changed an agent’s model, temperature or another model setting, but a chat that uses the agent carries on as before - or a chat isn’t on the model its agent names. An agent reaches a chat in two ways, and they update differently: Copied when you pick the agent - its model and its Model settings (Temperature, Top…"
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "An agent can’t use a tool that is ticked",
    "anchor": "agent-tools",
    "body": "A tool is ticked in the agent’s editor, but the model says it doesn’t have it - or the agent lost the folder, MCP tools or skills other chats have. An agent’s tool list only narrows what a chat would get anyway; Settings has the last word. A built-in tool that is off in Settings → Tools stays off. The editor shows…"
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "An imported agent lost its tools or its model",
    "anchor": "imported-agent",
    "body": "An agent imported from a file has fewer tools than the file lists, no model, or no folder and Library sources. An import opens the agent in the editor with an amber Imported - check it before you save box listing what didn’t come across. Nothing is saved until you click Create agent, so you can fix it first. Tools…"
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "/persona no longer works",
    "anchor": "persona-command",
    "body": "Typing /persona translator sends the text to the model instead of switching persona, and the Persona pills are gone from the Parameters panel. Personas became built-in agents. /persona is no longer a command, so Loach sends it as an ordinary message. Use /agent instead - it takes the same names (/agent translator…"
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "A script won’t run",
    "anchor": "script-wont-run",
    "body": "A script the model tried to run, or a skill’s script, ends with an error instead of its output - or the model says it can’t run code at all. If the model has no way to run code, Run scripts is off in Settings → Tools (it is by default), the chat’s agent doesn’t have run_script ticked, or you are in Private Chat…"
  },
  {
    "title": "Agents, skills & scripts",
    "url": "pages/troubleshooting/agents-skills.html",
    "heading": "A skill isn’t used, or /skill refuses",
    "anchor": "skill-not-used",
    "body": "The model ignores a skill you installed, or /skill answers with an error. Switch it on. Turn on Use skills in Agents & Skills → Skills, and the skill’s own switch on its card. /skill says Skills are off. Turn them on in Agents & Skills → Skills. while the first is off, and No enabled skill matches … Type /skill to…"
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "Spaces & memory",
    "anchor": "",
    "body": "Spaces layer shared context over your chats. Memory is learned from completed replies - per Space (on by default) and globally (off until you turn it on) - and has hard caps."
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "Memories aren’t being saved",
    "anchor": "memory-not-saved",
    "body": "You expect memory to pick up facts, but nothing appears in the Space’s Memory tab or the global memories list. Memory extraction only runs after a complete assistant reply. Cancelled or errored turns are skipped, and so is a reply cut off at a limit - Max Tokens, a full context window or the limit of tool rounds. It…"
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "Memory captured something wrong or private",
    "anchor": "bad-memory",
    "body": "A bad fact landed in long-term memory. Right after it lands, click Undo on the Saved to memory toast. Later, open the Space’s Memory tab - or, for global memories, Settings → Features → Manage global memories - and click the fact’s text to edit it, or hover the row and click the trash icon to delete it. /forget…"
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "“Memory is off” when using /remember",
    "anchor": "remember-off",
    "body": "/remember answers Memory is off for “…” or Global memory is off and saves nothing. /remember follows the same switches as automatic memory. In a Space chat, turn on Memory in the Space’s Settings tab (the Change in Settings link on its Memory tab goes there). Outside a Space, turn on Settings → Features → Global…"
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "A memory is marked “not sent”",
    "anchor": "not-sent",
    "body": "The memory editor tags some older facts not sent, and the model doesn’t seem to know them. Each memory list sends only its newest facts, up to 60 facts and about 6,000 characters, so it can’t crowd a small context window. Older facts are kept but not sent. Delete facts you no longer need (or shorten long ones you…"
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "Reference sources won’t add to a Space",
    "anchor": "reference-cap",
    "body": "Adding a source to a Space fails or silently does nothing. Each upload can be at most 20 MB (… exceeds the 20 MB limit ), and a Space’s uploads at most 200 MB in total (… would exceed the 200 MB space limit; at the limit, the Sources tab reads Reached the 200 MB upload limit and Upload is disabled). Library items…"
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "New chats in a Space start as an agent, or on the wrong model",
    "anchor": "space-default-agent",
    "body": "A chat started in a Space shows an agent chip you didn’t pick, or opens on a different model than the Space’s Default model. The Space has a default agent. On the Space’s Settings tab, Default agent names the agent every new chat there starts as, and when that agent has a model of its own, it wins over the Space’s…"
  },
  {
    "title": "Spaces & memory",
    "url": "pages/troubleshooting/spaces-memory.html",
    "heading": "Space instructions seem to override my custom instructions",
    "anchor": "space-instructions",
    "body": "Your global Custom Instructions, or a chat’s own instructions, don’t appear to apply in chats inside a Space. This is by design. When a Space has its own instructions, they replace both the global ones and the chat’s own Additional instructions for chats in that Space. Either clear the Space’s instructions, or repeat…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "Library",
    "anchor": "",
    "body": "The Library gives a chat its sources in full or searches them for the relevant parts; search by meaning needs an embedding model Loach can reach. When a reply surprises you, start with the sources chip above it - it says what the model actually got."
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "Search by meaning says “Embedding paused”",
    "anchor": "embedding-paused",
    "body": "The Library header shows Embedding paused (Settings → Library reads Embedding is paused ), and replies’ sources chips say the embedding model was unavailable. Loach can’t reach the embedding model, so it searches your sources by keyword until it can - nothing is lost. Hover the header button, or open Settings →…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "The Library header says “Search settings”",
    "anchor": "search-settings",
    "body": "The button in the Library’s header reads Search settings instead of Search by meaning, and replies only get keyword matches. No embedding model is set, so your sources are searched by keyword only. That’s how the Library starts out, and where it returns after Turn off - or after you flip the Ollama / API switch in…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "Indexing never seems to finish",
    "anchor": "indexing",
    "body": "Indexing n / m stays in the Library header, or items keep their Indexing badge. Embedding runs in the background, a batch at a time, and a large Library on a CPU-only machine takes a while; keyword search works throughout. If the count stops moving, check Settings → Library: when something fails, the status turns…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "A link won’t add",
    "anchor": "link-wont-add",
    "body": "Add link stays greyed out, or fails with an error. The button stays greyed out - the address has no dot in its host, like localhost or a bare intranet name. Those aren’t accepted; copy the page’s text into a New text instead. Refusing to fetch … - links to loopback, private-network and VPN addresses are refused, the…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "The model ignored my source, or used the wrong part of it",
    "anchor": "source-ignored",
    "body": "A reply doesn’t reflect a source you attached. Expand the sources chip above the reply. It lists the sources and says whether the model read them in full or got excerpts. Excerpts - only the passages most relevant to your message were sent. Name the topic in the message, set an embedding model so sources are also…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "Keyword search finds nothing in Chinese, Japanese or Thai text",
    "anchor": "cjk-keyword-search",
    "body": "Excerpts from these sources don’t match the question - the chip shows the opening part of each source instead. These languages don’t put spaces between words, so keyword search can only match long runs of text. Set a multilingual embedding model in Settings → Library (embeddinggemma, qwen3-embedding:0.6b or bge-m3)…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "An item is marked “Truncated”",
    "anchor": "truncated",
    "body": "A Library item shows an amber Truncated badge. An item keeps up to 200,000 characters - roughly a 100-page document - and a link’s page is read up to 5 MB. The rest was cut; a text cut at 200,000 characters ends with a note telling the model it’s incomplete. Split the document and add the parts as separate items…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "A file won’t add, or a Space upload says “unreadable”",
    "anchor": "unreadable-upload",
    "body": "Adding a file to the Library fails with Couldn’t add …, or on a Space’s Sources tab an upload shows unreadable instead of a token count. not a format Loach can read - binary spreadsheets (.xlsx ), archives and legacy .doc files have no text Loach can extract. Save the file as PDF, Word (.docx) or plain text and add…"
  },
  {
    "title": "Library",
    "url": "pages/troubleshooting/library.html",
    "heading": "I can’t find a Library item",
    "anchor": "find-item",
    "body": "The Library page has no search box, and the search palette doesn’t list an item you know is there. The Library is searched from the search palette (Ctrl + K ); type in:library or pick Library in the scope dropdown to see only Library items and datasets. Items match by title, the opening of their text (about 280…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "App lock",
    "anchor": "",
    "body": "The app lock is a hard gate on Loach’s window - it doesn’t encrypt the files on disk. Forgotten credentials can’t be recovered inside the app, and several destructive commands ask for them again even after you’ve unlocked."
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "I forgot my PIN or password",
    "anchor": "forgot-pin",
    "body": "You can’t unlock the app. There is no recovery path inside the app. The lock is an Argon2id hash in your OS credential store; Loach cannot read or reverse it, and the in-app Factory reset asks for the credentials too. Your options are: Try the optional hint - click Show hint on the lock screen (it only appears if you…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "“Too many failed attempts” on the lock screen",
    "anchor": "too-many-attempts",
    "body": "After several wrong PINs, every unlock attempt is refused with Too many failed attempts. Try again in N seconds. After 5 consecutive failed attempts, Loach starts an escalating cool-down (30 s → 60 s → 2 min … up to 2 h). Wrong credentials typed into a re-authentication prompt count toward it too. Wait for the window…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "Changing or removing the lock asks for my current password",
    "anchor": "reauth-prompts",
    "body": "Even though the app is unlocked, changing the lock or running a destructive command prompts for the current credentials. This is intentional. Re-authentication is required for changing or removing the lock, Import data, Remove my data and Factory reset, so that a compromised UI process can’t quietly disable the gate.…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "“Loach can’t reach the system keyring to check the app lock”",
    "anchor": "keyring-unreachable",
    "body": "Import data, Remove my data or Factory reset is refused with this message, followed by the keyring’s own error. A lock is on record, so Loach has to check your credentials before it replaces or erases anything - and the lock’s hash lives in the OS credential store, which didn’t answer. Nothing was changed. Get the…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "Loach keeps locking itself",
    "anchor": "keeps-locking",
    "body": "The lock screen appears mid-session, not just at launch. One of the two auto-lock triggers is on. Both live in the Auto-lock card in Settings → Security, which only appears once a lock is configured: Lock after inactivity - set it to Off, or to a longer interval, if a 1- or 5-minute timeout is catching you while you…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "macOS asks for keychain access when I unlock",
    "anchor": "macos-keychain",
    "body": "Unlocking Loach brings up a macOS prompt asking to let it use its dev.loach.app keychain item - often right after an update. Loach reads the lock from the keychain when you unlock (the lock screen itself comes up without it), and macOS can ask again after an update. Enter your login password and choose Always Allow.…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "The lock fired later than the timeout I set",
    "anchor": "lock-late",
    "body": "You picked 1 minute but it took closer to 75 seconds. Expected. The idle deadline is re-checked periodically rather than driven by one long timer, so the lock lands up to 15 seconds after the interval. One long timer would run late in a background window and, after the machine sleeps, still owe its full time…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "The window preview still shows my chat after Loach locked",
    "anchor": "preview-shows-chat",
    "body": "Lock when minimized is on, but the taskbar thumbnail or the Alt + Tab preview shows the chat you had open. Loach is locked - the preview is a picture the system took as the window went away. Loach can only get its lock screen in first when the hide starts inside Loach: its own Minimize button on Windows and Linux…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "“The app lock was changed since this screen was set up”",
    "anchor": "lock-changed",
    "body": "The lock screen answers your first attempt with The app lock was changed since this screen was set up. Enter your current credentials., then asks for something different - a longer PIN, or a password as well. The lock screen is drawn from the marker file app_lock.json, and the marker didn’t match the lock actually…"
  },
  {
    "title": "App lock",
    "url": "pages/troubleshooting/app-lock.html",
    "heading": "Loach opened without asking for my PIN",
    "anchor": "no-lock-screen",
    "body": "A lock is configured, but Loach started straight into your chats. At launch Loach reads whether a lock is set from a small marker file next to its database, app_lock.json, so the lock screen comes up without waiting on the OS credential store. When that file is missing - the first launch after updating, or after it…"
  },
  {
    "title": "Models editor",
    "url": "pages/troubleshooting/models-editor.html",
    "heading": "Models editor",
    "anchor": "",
    "body": "The Models page is a UI over the Ollama HTTP API. Most issues here are validation in the editor or something on the Ollama side: an unreachable server, a stalled download, or an error Ollama returns."
  },
  {
    "title": "Models editor",
    "url": "pages/troubleshooting/models-editor.html",
    "heading": "“Save as new model” rejects my Modelfile",
    "anchor": "save-as-rejected",
    "body": "Saving a derived model fails with a validation error. The editor refuses Modelfiles that could smuggle extra directives. The Base model (FROM) tag must only contain letters, digits,., _, /, or -, plus one: before the tag (so llama3.1:8b and a Hugging Face pull such as hf.co/user/repo:Q4_K_M are fine); a private…"
  },
  {
    "title": "Models editor",
    "url": "pages/troubleshooting/models-editor.html",
    "heading": "A model pull is stuck",
    "anchor": "pull-stuck",
    "body": "The progress chip is hanging at the same percentage. Click the ✕ on the progress chip and start the pull again. Ollama keeps the layers it already fetched, so the new pull picks up from there. A pull that failed outright turns its chip red with Ollama’s error on one line; hover it to read the whole message. Confirm…"
  },
  {
    "title": "Models editor",
    "url": "pages/troubleshooting/models-editor.html",
    "heading": "A chat says its model didn’t finish downloading",
    "anchor": "download-failed",
    "body": "A banner above the message box reads “Downloading <tag> failed: …” or “Downloading <tag> was cancelled.”, and sending is refused with “<tag> didn’t finish downloading … Retry the download, or pick another model.” The chat is set to a model whose download stopped before it was complete - often the one picked during…"
  },
  {
    "title": "Models editor",
    "url": "pages/troubleshooting/models-editor.html",
    "heading": "Can’t delete a model",
    "anchor": "cant-delete",
    "body": "Delete fails with a Couldn’t delete model toast. The toast quotes Ollama’s own error - Loach never blocks a delete itself. Check that Ollama is still reachable (the chat-header model picker shows an amber warning and “Not running” when it isn’t) and that the tag matches what ollama list shows, then retry from the…"
  },
  {
    "title": "Models editor",
    "url": "pages/troubleshooting/models-editor.html",
    "heading": "My per-model Thinking preference doesn’t apply",
    "anchor": "thinking-pref-reset",
    "body": "You set Allow thinking step in the Models editor, but a chat with that model still thinks (or doesn’t) the old way. That setting is the default for chats with the model, saved on this device. A chat whose own Thinking toggle you flipped in its parameters panel keeps that choice - reset the chat’s parameters to fall…"
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "Updates",
    "anchor": "",
    "body": "Loach’s built-in updater patches every install format in place. When it doesn’t offer to, the cause is usually an old build, a development build, release timing, or the auto-check being off."
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "No “Install update” button on Linux",
    "anchor": "no-install-button-linux",
    "body": "You’re on Linux and the Updates panel only says in-app updates aren’t available for this install, with an Open releases button. All three Linux formats - AppImage, .deb and .rpm - support in-app updates, so the panel should offer one. Two things hide it: You installed v1.2.3 or earlier from a .deb or .rpm. That…"
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "The update asks for my password on Linux",
    "anchor": "linux-password-prompt",
    "body": "Installing an update on a .deb / .rpm install pops a system authentication prompt. Expected. Replacing a package-managed install means running dpkg -i / rpm -U as root, which Loach requests through pkexec (falling back to zenity or kdialog plus sudo ). Going around the package manager instead would leave its database…"
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "“You’re on the latest version” but I see a newer version on GitHub",
    "anchor": "stale-up-to-date",
    "body": "The updater says there’s nothing new even though a newer release exists. The updater only sees the newest published stable release. Drafts aren’t offered, and neither are pre-releases (versions with a suffix such as -beta-1 or -rc-1) - download those from GitHub."
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "No “Update available” notice at launch",
    "anchor": "no-launch-notice",
    "body": "A new version is out, but Loach never tells you when it starts. The launch check is off by default. Switch on Auto-check for updates in Settings → Updates. It takes effect from the next launch, not straight away. The check is deliberately quiet: there’s no notice when you’re up to date, and a check that fails…"
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "“Couldn’t check for updates”",
    "anchor": "check-failed",
    "body": "Pressing Check for updates shows Couldn’t check for updates: and a reason. The check itself failed - nothing is wrong with your install, and nothing was downloaded. Loach asks GitHub’s release server for the newest version, so the usual causes are being offline or a firewall or proxy that blocks github.com. Click Try…"
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "I can’t cancel an update that’s downloading",
    "anchor": "cant-cancel",
    "body": "The Update available dialog won’t close, or the Updates panel has no way to stop the download. By design. Once you pick Update now or Install update, the download can’t be stopped, and Loach restarts on its own when the update is installed - closing the dialog would only let the restart catch you by surprise. If…"
  },
  {
    "title": "Updates",
    "url": "pages/troubleshooting/updates.html",
    "heading": "Update download or signature fails",
    "anchor": "signature-fail",
    "body": "The update starts but errors out before installing, showing Update failed: and a reason. Click Try again - transient network failures are common. If the error mentions signature verification, the downloaded file didn’t match what the release signed - usually a corrupted or intercepted download (a proxy or antivirus…"
  },
  {
    "title": "Data, import & export",
    "url": "pages/troubleshooting/data.html",
    "heading": "Data, import & export",
    "anchor": "",
    "body": "Loach distinguishes between per-chat context exports, full backups, partial wipes and full resets. Mixing them up is the most common source of confusion."
  },
  {
    "title": "Data, import & export",
    "url": "pages/troubleshooting/data.html",
    "heading": "Import won’t accept my JSON file",
    "anchor": "import-rejected",
    "body": "“Import data” rejects the file you picked. Import data expects a full Loach backup - the JSON produced by Settings → Data → Export data. The per-chat Export context Markdown is not an import source; paste it into another chat with Import context instead. The error shows in the Import data confirmation, which stays…"
  },
  {
    "title": "Data, import & export",
    "url": "pages/troubleshooting/data.html",
    "heading": "Something is missing after restoring a backup",
    "anchor": "after-import",
    "body": "The import succeeded, but an MCP server is off, can’t authenticate or asks before every call again, a chat or an agent lost its working folder, a chat lost its skills, or the OpenAI base URL stayed as it was. Backups leave out anything secret or tied to one machine. When an import switched servers off, renamed one or…"
  },
  {
    "title": "Data, import & export",
    "url": "pages/troubleshooting/data.html",
    "heading": "“Remove my data” didn’t remove my OpenAI key",
    "anchor": "wipe-keeps-key",
    "body": "After erasing, your OpenAI-compatible API key is still configured. By design. Remove my data (under Settings → Data → Erase & Reset) removes chats (with the record of the skills loaded in them), folders, Spaces, the Library (texts, files, links and datasets), Snippets, snippet variables, agents, MCP servers and…"
  },
  {
    "title": "Data, import & export",
    "url": "pages/troubleshooting/data.html",
    "heading": "The database is still large after deleting chats",
    "anchor": "db-not-shrinking",
    "body": "The Database size in Settings → Data didn’t go down after you deleted chats, archived chats or Library items. Expected for ordinary deletes. SQLite keeps the space it frees and reuses it for new data instead of shrinking the file, so the on-disk total doesn’t drop. Only Remove my data, Factory reset and Import data…"
  },
  {
    "title": "Appearance & window",
    "url": "pages/troubleshooting/appearance.html",
    "heading": "Appearance & window",
    "anchor": "",
    "body": "Most visual oddities trace back to GPU compositing, an OS setting, or the OS owning a piece of chrome that Loach can’t restyle. See Themes for the settings themselves."
  },
  {
    "title": "Appearance & window",
    "url": "pages/troubleshooting/appearance.html",
    "heading": "Aurora theme tears or stutters",
    "anchor": "aurora-tearing",
    "body": "The background or the translucent panels flicker or drop frames while you scroll or resize. Switch to the Solid theme in Settings → Appearance. Aurora’s background is a static gradient under a large blur, and its translucent panels blur whatever is behind them - all GPU compositing that integrated GPUs and remote…"
  },
  {
    "title": "Appearance & window",
    "url": "pages/troubleshooting/appearance.html",
    "heading": "Font size change didn’t fully apply",
    "anchor": "partial-font-scale",
    "body": "Some text scaled, some didn’t. Native dialogs (file pickers, save dialogs, the prompt that confirms a local MCP server before it starts) follow the OS font scale, not Loach’s, and on macOS the window’s buttons are the system’s own. Everything Loach draws itself, the title bar and onboarding included, follows the…"
  },
  {
    "title": "Appearance & window",
    "url": "pages/troubleshooting/appearance.html",
    "heading": "Nothing animates",
    "anchor": "no-animations",
    "body": "Spinners, the “typing” dots and menu transitions sit still. Your OS is set to reduce motion, and Loach honours it. Turn animation effects back on in your OS accessibility settings if you want them."
  },
  {
    "title": "Appearance & window",
    "url": "pages/troubleshooting/appearance.html",
    "heading": "The sidebar collapsed on its own",
    "anchor": "sidebar-collapsed",
    "body": "You opened the code canvas or the parameters panel and the chat list folded down to a strip of icons. Expected on windows narrower than 1080 px: the sidebar gets out of the way so the transcript keeps a usable width, and comes back when the right-hand panel closes. Press Ctrl + Shift + S (or click the sidebar toggle)…"
  },
  {
    "title": "Search palette",
    "url": "pages/troubleshooting/search-palette.html",
    "heading": "Search palette",
    "anchor": "",
    "body": "The search shortcuts are intentionally suppressed in a few modal contexts, and message search deliberately skips a few kinds of content."
  },
  {
    "title": "Search palette",
    "url": "pages/troubleshooting/search-palette.html",
    "heading": "Ctrl+K does nothing",
    "anchor": "shortcut-dead",
    "body": "The shortcut doesn’t open the global search. The palette is suppressed while the onboarding wizard, the lock screen or Private Chat owns the window - the title-bar search pill is disabled or hidden then too - and while another dialog (Settings, a confirmation) is open. Finish onboarding, unlock the app, or close…"
  },
  {
    "title": "Search palette",
    "url": "pages/troubleshooting/search-palette.html",
    "heading": "Search doesn’t find a phrase I know I wrote",
    "anchor": "phrase-not-found",
    "body": "You remember the wording, but the palette returns nothing - or only chat titles. Message search covers live transcripts, and deliberately skips several things: Archived chats. The archive has no search of its own - unarchive the chat from Settings → Archive to bring it back into scope. Private Chat. It never writes…"
  },
  {
    "title": "Search palette",
    "url": "pages/troubleshooting/search-palette.html",
    "heading": "The Spaces or Snippets page has no search box",
    "anchor": "no-page-search",
    "body": "The Search Spaces or Search snippets box you used to filter the tiles with is gone. Since Loach 1.8 those pages show a count of their tiles instead, and the palette searches both. Press Ctrl + K and type in:spaces or in:snippets before your words, or pick the kind in the scope dropdown: Spaces match by name and…"
  },
  {
    "title": "Search palette",
    "url": "pages/troubleshooting/search-palette.html",
    "heading": "Ctrl+F does nothing",
    "anchor": "find-dead",
    "body": "The in-chat finder doesn’t open. The finder searches the open chat’s transcript, so it needs a chat with at least one message on screen - nothing happens on a new, empty chat or while the Spaces, Library, Snippets, Agents & Skills or Models view is showing. Like the palette, it’s unavailable in Private Chat, during…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "Platform",
    "anchor": "",
    "body": "A few problems are specific to a particular operating system or IT policy, or to how Loach starts."
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "Windows - “Windows protected your PC” when running the installer",
    "anchor": "windows-smartscreen",
    "body": "Running the downloaded Loach_*_x64-setup.exe brings up a Windows SmartScreen warning instead of the installer. The installer isn’t code-signed, so SmartScreen doesn’t recognise its publisher. Click More info, then Run anyway, and the installer starts. Download it only from the project’s GitHub releases page. See…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "macOS - “Loach is damaged and can’t be opened” on first launch",
    "anchor": "macos-gatekeeper",
    "body": "macOS refuses to open the app after install, showing either “Loach is damaged and can’t be opened” or “Apple cannot verify Loach is free of malware”. The macOS build is not Apple-notarized (ZTCS doesn’t subscribe to the Apple Developer Program), so Gatekeeper blocks it on first launch. Bypass it once and the app runs…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "macOS - Intel Macs",
    "anchor": "macos-intel",
    "body": "You’re on an Intel Mac and the .dmg won’t install or run. The macOS build is Apple Silicon (M-series) only, and needs macOS 11 or later. Intel Macs aren’t supported. Build from source if you need to run on Intel - see Build from source."
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "macOS - Loach doesn’t work on an older Mac",
    "anchor": "macos-safari",
    "body": "On an older Mac, Loach installs but doesn’t work properly. Besides macOS 11 or later, Loach needs Safari 16.4 or later. Its window runs on the system’s WebKit, which follows the installed Safari rather than the macOS version, and its Markdown rendering needs Safari 16.4’s JavaScript - so a Mac on an older Safari…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "macOS - closing the window doesn’t quit Loach",
    "anchor": "macos-close",
    "body": "You closed Loach’s window, but it’s still in the Dock and the menu bar. Like other Mac apps, Loach keeps running when you close its window (the red button or ⌘ + W ), and a reply in progress carries on. Click its Dock icon, or Show Loach in its menu-bar icon, to bring the window back; quit with ⌘ + Q or Quit in the…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "macOS - Ctrl shortcuts don’t work",
    "anchor": "macos-shortcuts",
    "body": "On a Mac, Ctrl + K, Ctrl + N and the other shortcuts in these docs do nothing, or move the text cursor instead. On macOS, Loach’s shortcuts use ⌘ only - press ⌘ wherever these docs say Ctrl. Ctrl is left to the text field, where macOS gives it meanings of its own: Ctrl + K deletes to the end of the line, and Ctrl + N…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "Linux - the app won’t start on an older distribution",
    "anchor": "linux-glibc",
    "body": "Launching Loach fails with an error such as version `GLIBC_2.35' not found. Loach’s Linux packages are built against glibc 2.35, so Ubuntu 22.04 and Debian 12 are the oldest supported distributions; anything with an older glibc can’t run the pre-built .deb, .rpm or .AppImage. Upgrade the distribution, or build from…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "Linux - Loach has no tray icon",
    "anchor": "linux-no-tray",
    "body": "Loach runs, but its icon never shows up in the system tray, so there is no Show Loach / Hide to tray / Quit menu. Your desktop has no working system tray - some, such as GNOME without a tray extension, don’t ship one. Loach starts without the icon rather than failing to launch, and everything else works; on Linux…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "“Loach failed to start”",
    "anchor": "startup-failed",
    "body": "Launching Loach shows a Loach failed to start dialog, and the app closes when you dismiss it. Loach couldn’t set itself up, and the dialog says why, with the underlying system error under Details: its app-data folder couldn’t be found or created, the database couldn’t be opened or updated, or its HTTP client couldn’t…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "Windows - saving a key or the app lock fails on a managed machine",
    "anchor": "windows-credman",
    "body": "Saving keys or app-lock credentials fails on a managed Windows machine with a platform or storage error. Some corporate group policies block apps from writing to Credential Manager. Loach cannot store secrets without it. Ask your IT admin to allow Credential Manager writes for the Loach process, or use a personal…"
  },
  {
    "title": "Platform",
    "url": "pages/troubleshooting/platform.html",
    "heading": "Launching Loach again doesn’t open a second window",
    "anchor": "single-instance",
    "body": "You start Loach while it’s already running, and no second window appears. Loach runs as a single instance: launching it again - from the Start menu, a desktop file or a double click - brings the running window forward instead, out of the tray too, rather than starting a second copy over the same database."
  }
]
;
