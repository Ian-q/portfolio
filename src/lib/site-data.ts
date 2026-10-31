export type Publication = {
  kind: "Conference Paper" | "Journal";
  venue: string;
  ref: string;
  year: string;
  authorship: string;
  title: string;
  summary: string;
  url: string;
};

export type Patent = {
  status: string;
  ref: string;
  year: string;
  title: string;
  summary: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  orient?: "portrait" | "landscape";
};

export type ProjectLink = {
  label: string;
  href: string;
  primary?: boolean;
};

export type ProjectGroup = "upright" | "elementrailer" | "oss" | "research";

/** A headline number shown in place of a photo when a project has none. */
export type ProjectPlate = {
  value: string;
  unit?: string;
  caption: string;
};

/** A short muted loop that plays on the card (and leads the modal). */
export type ProjectLoop = {
  src: string;
  poster: string;
  /** Letterbox (no crop) against this colour instead of filling the frame. */
  letterbox?: string;
};

export type ProjectGroupDef = {
  id: ProjectGroup;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  role: string;
  years: string;
  tag: string;
  tagCategory: string;
  group: ProjectGroup;
  feature?: boolean;
  /** Render in the dense 4-up variant. Used by the research band. */
  compact?: boolean;
  summary: string;
  long: string[];
  bullets: string[];
  images: ProjectImage[];
  videoPath?: string;
  videoPoster?: string;
  hasVideo?: boolean;
  links: ProjectLink[];
  placeholderLabel?: string;
  plate?: ProjectPlate;
  loop?: ProjectLoop;
};

export type Experience = {
  role: string;
  org: string;
  years: string;
  summary: string;
};

export type Education = {
  degree: string;
  school: string;
  location: string;
  date: string;
  specialty?: string;
  notes?: string;
};

export type NavItem = { id: string; label: string };

export type SiteData = {
  name: string;
  role: string;
  company: string;
  location: string;
  bioShort: string;
  bioLong: string[];
  stack: string;
  publications: Publication[];
  patents: Patent[];
  projectGroups: ProjectGroupDef[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  contact: {
    email: string;
    github: string;
    githubLabel: string;
    sae: string;
    ieee: string;
    elsp: string;
  };
  nav: NavItem[];
};

export const siteData: SiteData = {
  name: "Ian Adelman",
  role: "Founder & CTO",
  company: "Elementrailer Inc.",
  location: "United States",
  bioShort:
    "I build the layer where firmware, control, and learned models meet a physical machine: smart electric trailers at Elementrailer and, alongside that, early work on a wearable that sees a fall coming.",
  bioLong: [
    "Founder and CTO of Elementrailer, where I've taken a smart electric trailer from a Gen-0 prototype to a production-track vehicle control unit: the embedded systems, distributed control, and regenerative braking that let a trailer carry its own propulsion.",
    "Alongside Elementrailer, I'm developing upright: early research into predicting an older adult's fall from only the sensors a lightweight hip-and-knee exoskeleton already carries, early enough to help. It's simulation and my own recordings so far, and every result is labelled as such.",
    "Along the way I build the tools I want to exist — a language model running on a microcontroller, a local voice-control harness for the Mac, a documentation auditor for coding agents. Mechanical engineer by training (M.S., University of Washington, controls), embedded engineer by trade. I publish where the work moves the field forward, and I patent where it needs protecting.",
  ],
  stack: "C · Rust · Python · MATLAB · MuJoCo · CAN · Real-time embedded",

  publications: [
    {
      kind: "Conference Paper",
      venue: "SAE International",
      ref: "2026-01-0065",
      year: "2026",
      authorship: "Co-author",
      title:
        "Embedded Real-Time Control of a Distributed Trailer Propulsion System with Regenerative Braking for Net Neutral Load Towing",
      summary:
        "Architecture and control strategy for a distributed trailer propulsion system that uses regenerative braking to achieve net-neutral energy towing under representative duty cycles.",
      url: "https://saemobilus.sae.org/papers/embedded-real-time-control-a-distributed-trailer-propulsion-system-regenerative-braking-net-neutral-load-towing-2026-01-0065",
    },
    {
      kind: "Journal",
      venue: "Robot Learning · ELSP",
      ref: "Robot Learning · 2025",
      year: "2025",
      authorship: "Co-author",
      title:
        "Application and benefits of using unit-quaternions for mobile robot kinematics and control",
      summary:
        "Extended treatment of unit-quaternion kinematic models for differential-drive ground robots, with control-design and stability benefits over Euler-angle baselines.",
      url: "https://www.elspub.com/papers/j/1927094629142839296.html",
    },
    {
      kind: "Conference Paper",
      venue: "IEEE SoutheastCon",
      ref: "IEEE 10500133",
      year: "2024",
      authorship: "Co-author",
      title:
        "Quaternion-Based Kinematic Modeling and Control for Differential Drive Mobile Robots",
      summary:
        "Quaternion-based kinematic model and control formulation for differential-drive mobile robots, benchmarked against conventional Euler-angle approaches.",
      url: "https://ieeexplore.ieee.org/document/10500133",
    },
  ],

  // TODO: replace with real filing data when ready to publish.
  patents: [
    {
      status: "Pending",
      ref: "US 63/810,647",
      year: "2025",
      title:
        "Distributed propulsion and regenerative braking system for towable platforms",
      summary:
        "Method and apparatus for sensing tractor-state and coordinating in-trailer electric drives to deliver tractive assistance and recover braking energy on a non-instrumented tractor.",
    },
  ],

  projectGroups: [
    { id: "upright", label: "In development · upright" },
    { id: "elementrailer", label: "Elementrailer" },
    { id: "oss", label: "Open Source & Tools" },
    { id: "research", label: "Research & Coursework" },
  ],

  projects: [
    {
      id: "upright",
      title: "upright",
      role: "Founder · simulation, ML, sensing",
      years: "2026 — present",
      tag: "Wearable robotics · falls",
      tagCategory: "Robotics",
      group: "upright",
      feature: true,
      summary:
        "Predicting an older adult's fall from the sensors a hip/knee exoskeleton already carries. Early: simulation, a data pipeline and a sensor rig; no exo built yet.",
      long: [
        "Falls are the leading cause of injury death in adults over 65. The case I started with is the forward stoop: bending to pick something up, the centre of mass drifting past the toes, the heels lifting, and a pitch forward. Consumer hip exos already sell to hikers, and they already measure hip and knee angles. None of them uses those angles to see a fall coming. The rule I hold the predictor to is that it sees only what such a device has: hip and knee angles and velocities and a pelvis IMU. It never sees video or global position.",
        "The first useful result changed what the product is. I built a simulation of the stoop with older-adult strength, joint-speed and reaction limits taken from the literature, then searched for the latest moment from which any control still recovers. In simulation, a person with a realistic 150–250 ms reaction has to be warned 0.4–0.6 s before the heels lift, about 1.3–1.5 s before anything touches the floor. A 30 Nm-per-side hip/knee exo moves that deadline a median 0.05–0.1 s later, and 0.3 s at best. The plan I started with assumed the torque would do the rescuing. In this model the warning does the rescuing, and the torque helps.",
        "What exists so far: a pipeline that turns motion data and ordinary video into one clip format, with synthesized channels for what the hip/knee encoders and pelvis IMU would have read; a fall predictor small enough for a microcontroller; the stoop simulation; and firmware plus a printed carrier for a set of time-synced wearable IMU boards, which still need bench validation. Every simulation result is labelled as simulation and states the person-model and torque assumptions it depends on. No clinical claims.",
      ],
      bullets: [
        "Predictor inputs limited to device signals: hip/knee angles and velocities plus a pelvis IMU. No video, no global position",
        "SIMULATION: an older adult with a 150–250 ms reaction must be warned 0.4–0.6 s before heel lift (≈1.3–1.5 s before contact) to recover",
        "SIMULATION: a 30 Nm/side hip/knee exo adds a median 0.05–0.1 s to that window (0.3 s at best). The warning is the product; the torque helps",
        "Built: motion and video → unified clips with synthetic device-sensor channels, a microcontroller-sized predictor, the stoop model, and firmware for synced IMU boards",
        "Older-adult limits taken from the literature; each headline number reports the parameters it rests on",
        "Status: in progress. No exo built or worn yet",
      ],
      images: [],
      placeholderLabel: "in progress",
      loop: { src: "/videos/upright-loop.mp4", poster: "/images/upright-poster.jpg", letterbox: "#f6f7f3" },
      plate: { value: "0.4–0.6 s", unit: "before heel lift", caption: "SIMULATION · how early an older adult must be warned to recover from a forward stoop" },
      links: [],
    },
    {
      id: "et-prototype",
      title: "Elementrailer Prototype",
      role: "Founder, CTO · architecture, hardware, firmware",
      years: "2023 — 2024",
      tag: "Hardware platform",
      tagCategory: "Vehicle · Embedded",
      group: "elementrailer",
      feature: true,
      summary:
        "Gen-0 active electric trailer, built from scratch: drive, pack, power electronics, embedded control, and tractor sensing that needs no wiring to the tow vehicle.",
      long: [
        "Gen-0 is the prototype that took Elementrailer from paper to driving. The trailer carries its own electric propulsion, a battery pack sized for the duty cycle, and a vehicle control unit (VCU) that decides — every few milliseconds — how much tractive assistance to deliver and how much braking energy to recover.",
        "The hardest design problem was operating intelligently on a tractor we don't own. The prototype doesn't require any wiring changes to the towing vehicle — instead it derives the tractor's intent from a small set of trailer-side sensors. That's what unlocks fleet retrofit.",
        "Built with a small team across mechanical, embedded, controls, and power electronics. From CAD to commissioning in under twelve months.",
      ],
      bullets: [
        "Dual electric drive units, trailer-resident pack",
        "Embedded real-time VCU on automotive-grade microcontroller",
        "Tractor-state inference from trailer-side sensors only",
        "Functional-safety architecture (ISO 26262, ASIL-aligned)",
        "CAN-based intra-trailer data fabric",
      ],
      images: [
        { src: "/images/ET-prototype-garage.jpg", alt: "Elementrailer prototype in the garage", orient: "portrait" },
        { src: "/images/ET-prototype-precharge.jpg", alt: "Prototype on pre-charge", orient: "landscape" },
      ],
      links: [],
    },
    {
      id: "et-mvp",
      title: "Elementrailer MVP · VCU",
      role: "Embedded lead · firmware, controls",
      years: "2024 — present",
      tag: "Embedded · firmware",
      tagCategory: "Embedded",
      group: "elementrailer",
      summary:
        "Production-track vehicle control unit for the next Elementrailer: real-time firmware for traction, regen and safety, hardened on a hardware-in-the-loop bench.",
      long: [
        "The MVP VCU is the brain of the next-generation Elementrailer trailer. It runs the real-time control loops that arbitrate between traction, regen, and friction-brake demand; it manages safety state; and it speaks to the rest of the trailer over CAN.",
        "Development is on a dev bench so the firmware, fault-handling, and integration with the broader power-electronics ecosystem can be hardened before the unit moves into the vehicle. The bench includes the production hardware, instrumented power-electronics stand-ins, and a hardware-in-the-loop layer that exercises the failure modes that are hard to provoke on the road.",
      ],
      bullets: [
        "Production-track VCU hardware revision",
        "Real-time embedded firmware (C / Rust)",
        "HIL bench for fault-handling and edge cases",
        "Functional-safety lifecycle in active development",
        "CAN integration with pack, drives, and telemetry",
      ],
      images: [
        { src: "/images/ET-MVP-VCU.jpg", alt: "MVP VCU on the dev bench", orient: "landscape" },
      ],
      hasVideo: false,
      links: [],
    },
    {
      id: "teensy-tinyllm",
      title: "teensy-tinyllm",
      role: "Solo · inference engine, PSRAM driver, firmware",
      years: "2026",
      tag: "Embedded · ML",
      tagCategory: "Embedded",
      group: "oss",
      summary:
        "A 15M-parameter Llama on a Teensy 4.1 microcontroller with hand-soldered PSRAM: 2.98 tok/s measured on hardware, plus a codec that sends 70 characters in 5 bytes.",
      long: [
        "The Teensy 4.1 ships with two unpopulated footprints on its underside, wired to the processor's second QSPI controller. This project solders PSRAM to them and finds out what a 600 MHz Cortex-M7 with external RAM will actually do with a transformer. Measured on the first board: a 15M-parameter model loads from a FAT32 microSD into PSRAM and generates coherent prose at 2.98 tok/s, 309 ms to first token, reading 8.3 MB of weights per token at 25.5 MB/s effective — 81% of what the raw sequential bench reports, with the missing fifth going to the KV cache and sampler scratch sharing the same bus with random access.",
        "Every design decision follows from one measurement. Autoregressive decoding reads each weight exactly once and reuses none, so arithmetic intensity is pinned near one operation per byte: compute needs about 58 ms for a forward pass where memory needs 690 ms. Memory loses by nearly twelve times and the core sits idle roughly 92% of each token. So the levers are bits per weight and bus clock — not kernels, not overclocking. Quantization scales are interleaved into each block rather than kept in a parallel array, because two concurrent read streams defeat the prefetcher on the one access pattern this workload consists entirely of. And since the achievable bus clock is a property of your specific solder joints, the firmware sweeps and memtests it at runtime instead of hardcoding a constant.",
        "Because the whole engine was written before any hardware existed, correctness had to come from somewhere other than the board. The host suite runs 602 assertions; the full forward pass matches an independent NumPy reference to within 8e-06 worst relative error; and the DSP kernels — the one path a native host test cannot reach — are cross-compiled and executed under emulation to the identical figure, with the build grepping the disassembly to confirm the intended instruction is really in the binary. Bring-up still found five real defects that emulation could not: a reset-state bit routing a FIFO to DMA so every chip ID read returned zero, a clock table that assumed a different PLL programming than the RTOS actually uses, DMA into cacheable buffers, and an alignment bug in the arena carver.",
        "The piece I'd point at first is Semaphore, a codec that uses the model itself as the probability source for a range coder. Two devices holding the identical weights don't exchange text — only the part the model failed to predict. That turns a 70-character message into five bytes, where gzip manages 65, because a payload that short gives a classical coder no repetition to work with while a language model arrives already holding the dictionary. It runs on the board and interoperates with the host in both directions: each end produces byte-identical wire bytes for the same string, and either can be the far end of a decode.",
        "That interoperability is the hard part, not the compression. The decoder has to rebuild the encoder's probability table exactly — one bit of disagreement and the range desynchronises, losing the rest of the message. Making the forward pass bit-identical across architectures meant replacing four standard math functions that disagree in the last bit on about 1.2% of the values a forward pass touches, which at thousands of calls per token desynchronises a decoder almost immediately. The result is that a 600 MHz microcontroller running hand-written DSP kernels and a laptop running generic C99 hash their logits identically, across different operating systems, libcs, compilers, word sizes, and kernel implementations.",
      ],
      bullets: [
        "Measured on hardware: 2.98 tok/s, 309 ms to first token, 25.5 MB/s effective — 81% of the sequential PSRAM bench",
        "Engine compiles to ~10.5 KB of Cortex-M7 code with zero bytes of static RAM; freestanding C99, no malloc, no OS calls",
        "Verified before hardware existed: 602 assertions, forward pass within 8e-06 of a NumPy reference, DSP kernels run under emulation",
        "PSRAM driver sweeps and memtests its own bus clock at runtime — achievable speed is a property of the solder joints",
        "Bit-identical forward pass across architectures, achieved by replacing the four libm functions that disagree in the last bit",
        "Semaphore codes against the model's own predictions: 70 characters into 5 bytes, where gzip manages 65",
        "Board and host produce byte-identical wire bytes for the same string — either end can decode the other",
      ],
      images: [],
      placeholderLabel: "teensy 4.1",
      loop: { src: "/videos/teensy-loop.mp4", poster: "/images/teensy-poster.jpg", letterbox: "#0d0e15" },
      videoPath: "/videos/teensy-tinyllm.mp4",
      videoPoster: "/images/teensy-tinyllm-video-poster.jpg",
      plate: { value: "2.98", unit: "tok/s", caption: "15M-param Llama · 600 MHz Cortex-M7 · measured on hardware" },
      links: [
        { label: "Interactive walkthrough", href: "https://ian-q.github.io/teensy-tinyllm/", primary: true },
        { label: "github.com/Ian-q/teensy-tinyllm", href: "https://github.com/Ian-q/teensy-tinyllm" },
      ],
    },
    {
      id: "hark",
      title: "hark",
      role: "Solo · router, fine-tune, eval",
      years: "2026",
      tag: "Voice control · on-device ML",
      tagCategory: "Open Source",
      group: "oss",
      summary:
        "Hands-free voice control for the Mac, fully on-device. A small fine-tuned model picks from short lists: 90.5% exact and 3.2% wrong actions on 475 held-out commands.",
      long: [
        "The question hark tests is how far a small decision model can go when it is only ever allowed to choose from a list. A model like that cannot read an open-ended sentence and decide what to do, so the work is in the harness around it: a fast path for fixed phrases, a clause splitter for \"new tab then go to github dot com\", a two-level tree of domain and intent asked in one batch, and a fuzzy and phonetic shortlist for app and on-screen targets, so that \"grave browser\" still reaches Brave. The model is asked to break a tie only when the shortlist has no clear winner. Every list is kept short enough for the model to stay accurate.",
        "The off-the-shelf checkpoint was not usable: 42–70% on a 7-way intent test across all three base checkpoints and every prompt wording I tried, which matches its own model card. So hark ships a fine-tune trained on this Mac from about 10,000 synthetic examples generated out of a hand-built lexicon. Training and inference can't drift apart: every question string comes from one tree definition, training text goes through the router's own normaliser, and the checkpoint stores a hash of both and warns at load if either has changed.",
        "The number I watch most is the wrong-action rate rather than accuracy: the share of cases where it would have executed something it should not have, which counts acting on chatter, on background TV or on an ambiguous request as a failure. The held-out set is 475 hand-written cases, written without looking at the training generator, against a frozen snapshot of the Mac's 175 installed apps and eight real screens. Fine-tuning took exact accuracy from 50.3% to 90.5% and wrong actions from 8.6% to 3.2%, or 0.6% on ordinary single commands. The weak spot is real ambiguity: on \"open studio\" or \"click code\", where it should ask which one you meant, it usually picks one, and those 17 cases score 12%.",
        "For anything outside its vocabulary it can hand the request to a teacher: a local coding agent allowed to call only hark's own verbs, never a shell. The teacher does the task on the real screen and returns a recipe, a parameterised macro built only from hark's primitives, which is held for my approval before it becomes routable. The executor itself only has benign primitives (no file deletion, no shell), and every command runs as precondition, act, verify, fallback.",
      ],
      bullets: [
        "Fully local pipeline: Silero VAD → Parakeet ASR → wake-word gate → router → behaviour-tree executor over macOS Accessibility",
        "Fine-tuned decision model on 475 held-out cases: exact accuracy 50.3% → 90.5%, wrong-action rate 8.6% → 3.2% (0.6% on single commands)",
        "Arguments 100% correct when the intent is right; \"not a command\" recall 93.8% on chatter, TV and talk about apps",
        "Routing ~150 ms p50; in my own use, ~0.8 s p50 from the end of a sentence to a routed command",
        "Known weakness: ambiguous names (\"open studio\") should ask for clarification and usually pick instead — 12% on those 17 cases",
        "Unknown requests escalate to a teacher agent restricted to hark's own verbs; recipes it writes wait for approval before they run",
        "~25k lines of Python; 1,952 unit tests, with mic, Accessibility and model-download tests marked separately",
      ],
      images: [],
      placeholderLabel: "voice → action",
      loop: { src: "/videos/hark-loop.mp4", poster: "/images/hark-poster.jpg", letterbox: "#0E1116" },
      plate: { value: "3.2%", unit: "wrong actions", caption: "475 held-out commands · speech to action, fully on the laptop" },
      links: [],
    },
    {
      id: "bbnet",
      title: "bbnet",
      role: "Author · open source",
      years: "2026",
      tag: "Hardware tooling · EDA",
      tagCategory: "Open Source",
      group: "oss",
      summary:
        "Netlist, design-rule checks, autorouter and printable build sheet for hand-built breadboards, all derived from a YAML record of what is in each hole.",
      long: [
        "Prototype electronics spend a long time on breadboards, and nothing tracks what is actually on them. KiCad has no concept of a breadboard row or a rail strip — it assumes copper you route, not holes you jumper — and its edit-check loop is slower than moving a part at the bench. So wiring drifts from intent, and the only record of the build is the build. bbnet makes the YAML the record: one file per physical board with its parts, rails, jumpers and leads, from which the netlist is derived rather than declared, and `bbnet check` fails in CI if the design breaks a rule or the committed build sheet has drifted from the YAML.",
        "Each design rule encodes a real class of breadboard bug: two legs in one hole, a rail strip carrying two net names, an electrolytic reversed across a supply, a capacitor rated too close to its rail, a resistor bent tighter than its leads allow, a wire that lands in one hole of a half-row and then crawls across its own node to leave, an off-board lead ending under a module's body where it physically can't get out. Switches, relays and transistor channels resolve to their de-energized state, so a normally-closed switch is a piece of wire in the netlist — because on an unpowered board it is, and that keeps the derived netlist checkable against the hardware with a multimeter.",
        "The router is a two-layer negotiated-congestion router in the spirit of PCB autorouters (A* through a shared cost map; overused cells gain history cost and offenders re-route), mapped onto what a solderable breadboard can actually do: no mid-route vias, so a blocked jumper becomes an end-to-end underside run, and wires should cross rail strips rather than ride them. Parts can be stacked upward on risers, and a lifted body stops competing for surface channel. It is deterministic, so the rendered sheet is reproducible in CI.",
        "`bbnet score` prints a fingerprint of the circuit with every position stripped out alongside a ranked set of tidiness metrics. That pairing is what makes automated layout review safe: a companion Claude Code skill proposes re-layouts that must leave the fingerprint byte-identical and lower the score, as a diff for me to accept, never a silent rewrite.",
      ],
      bullets: [
        "Netlist derived from hole geometry, not declared — the YAML is the only record of the build",
        "19 design-rule checks, from hole occupancy and rail shorts to cap polarity, voltage derating and lead-under-body",
        "Two-layer negotiated-congestion autorouter that respects breadboard physics: no vias, underside runs end to end",
        "Build levels and risers: stacking parts upward frees surface channel for the router",
        "CI gate fails on a DRC error or on a build sheet that has drifted from the YAML",
        "Circuit fingerprint + layout score lets an agent tidy a layout while provably keeping the circuit",
        "~7,600 lines of Python, 407 tests; 36 merged PRs since August; AGPL-3.0",
      ],
      images: [
        { src: "/images/bbnet-build-sheet.jpg", alt: "bbnet build sheet for the synthetic demo pair: two breadboards, routed jumpers, and a wire stitched across the seam", orient: "landscape" },
      ],
      placeholderLabel: "build sheet",
      loop: { src: "/videos/bbnet-loop.mp4", poster: "/images/bbnet-poster.jpg", letterbox: "#fbfaf7" },
      links: [
        { label: "github.com/Ian-q/bbnet", href: "https://github.com/Ian-q/bbnet", primary: true },
      ],
    },
    {
      id: "carta",
      title: "Carta",
      role: "Author · open source",
      years: "2025 — present",
      tag: "Agent tooling · retrieval",
      tagCategory: "Open Source",
      group: "oss",
      summary:
        "Keeps project docs honest for coding agents: audits them for contradictions and gives agents cited, fully local recall over reference material. On PyPI as carta-cc.",
      long: [
        "Carta grew out of a specific failure mode: when agents write documentation faster than humans review it, four files end up describing the same interface four different ways, and neither the human nor the agent knows which one is right. Elementrailer's codebase sits next to hundreds of pages of hardware specs and datasheets that any honest implementation has to respect but no agent can fit in its prompt.",
        "The audit runs in two passes — a structural scanner that makes zero model calls and covers eighteen issue types (broken and one-way frontmatter links, stale review dates, orphaned docs, sidecar drift), then a semantic pass that checks changed document pairs for contradictions in configured categories: version numbers, API endpoints, config values, or domain-specific ones like pin numbers and CAN IDs. Findings carry stable IDs that survive across runs, and an issue that goes three audits unresolved escalates itself into a triage backlog.",
        "Retrieval is hybrid — dense embeddings fused with BM25 by reciprocal rank fusion, with an optional reranking stage. On a twenty-query eval over a real technical-docs corpus, hybrid lifted recall@5 from 0.550 to 0.700 against dense-only. Visually-rich PDFs go through an optional late-interaction layer that embeds each page as patch vectors, which took a datasheet eval from 0.500 to 0.857 and recovered five of six queries whose answer lives only on a diagram or a derating curve — unreachable by text search at all. These are one project's eval sets rather than a public benchmark: they show what each retrieval layer adds, not a state-of-the-art claim.",
        "Everything runs on localhost — Qdrant and Ollama, no cloud dependency. The proactive-recall hook fails open on every path and runs under a three-second budget, added after discovering that pointing the vector store at a remote host turned an instant connection refusal into an eighty-second stall on every prompt.",
      ],
      bullets: [
        "Two-pass doc audit: zero-LLM structural scanner across 18 issue types, then a semantic contradiction pass",
        "Stable finding IDs that persist across runs and auto-escalate to a triage backlog after 3 unresolved audits",
        "Hybrid retrieval (dense + BM25, RRF-fused) — recall@5 0.550 → 0.700 over dense-only on a 20-query eval",
        "Optional visual layer for datasheets — 0.500 → 0.857 recall@5, recovering diagram-only queries text search can't reach",
        "Fully local (Qdrant + Ollama); recall hook fails open under a 3s budget so a dead store degrades to silence",
        "5 Claude Code skills, 5 MCP tools, 24-subcommand CLI; ~16k lines of Python against ~1,300 tests, CI on 3.10–3.12",
      ],
      images: [
        { src: "/images/Carta-github-screenshot.png", alt: "Carta repository on GitHub", orient: "landscape" },
      ],
      loop: { src: "/videos/carta-loop.mp4", poster: "/images/carta-poster.jpg", letterbox: "#0f1117" },
      links: [
        { label: "github.com/Ian-q/Carta", href: "https://github.com/Ian-q/Carta", primary: true },
        { label: "PyPI · carta-cc", href: "https://pypi.org/project/carta-cc/" },
        { label: "Releases", href: "https://github.com/Ian-q/Carta/releases" },
      ],
    },
    {
      id: "napkin",
      title: "napkin",
      role: "Author · open source",
      years: "2026",
      tag: "Agent tooling · desktop",
      tagCategory: "Open Source",
      group: "oss",
      summary:
        "A hotkey sketchpad for showing a coding agent what you mean: circle it, press Done, paste. The agent can draw its reading back onto the same canvas.",
      long: [
        "Most of my work with coding agents is physical — an airfoil edge, a bracket, a wire on a breadboard — and \"make it a bit more rounded, here\" doesn't survive being typed. Screenshots and phone photos help, but a 12 MP photo of a whiteboard costs a vision model far more than the part that matters. napkin makes the sketch a two-second step: tap a hotkey, and any images copied since the last napkin are already laid out on an Excalidraw canvas with the pen selected in red. Crop, circle, press ⌘↵, paste.",
        "The export is deliberately small. A vision model is billed by pixels, not bytes, so the canvas is flattened, Lanczos-resampled to at most 2000 px on its long edge — never upscaled — and saved as a quality-70 JPEG, with an id stamp (`napkin nk-0042`) in its own strip under the drawing so it never covers the sketch.",
        "The stamp is the interesting part. Each export writes a sidecar recording how image pixels map back to canvas coordinates, so an agent that isn't sure what I circled can run `napkin annotate nk-0042 circle 640,420 90 \"this edge?\"` in the coordinates of the image it was shown. That re-flattens the canvas in a headless browser and returns the new image so the agent can check its aim before reopening the window for me. Agent markup is tagged and coloured separately, so `napkin clear` removes it without touching my strokes. The installer can add a short instruction to Claude Code to draw back rather than guess, and I run it that way day to day.",
        "It runs as a small server on 127.0.0.1 behind a chromeless browser window and exits on its own about 90 seconds after the last window closes. Each run generates a secret kept in an owner-only file and passed to the page in the URL fragment, off the browser's command line; every request must carry it, other origins are refused, and the CLI makes the server prove it holds the secret before trusting whatever is listening on the port. Canvases are scratch paper: a rolling buffer of 30 days or 30 canvases, with ids never reused so an old stamp can't point at a different sketch.",
      ],
      bullets: [
        "One hotkey: tap for a new canvas, hold for a searchable history; built-in macOS helper needs no Accessibility permission",
        "Images copied in Finder (HEIC off AirDrop included) or a screenshot arrive already on the canvas, gridded and selected",
        "Export capped at 2000 px with Lanczos resampling, because pixels are what a vision model charges for",
        "Two-way: the agent annotates in the pixel coordinates it saw, checks its aim on a headless re-render, then reopens the window",
        "Local only: loopback server, per-run secret, origin checks, Excalidraw fonts served locally",
        "TypeScript on bun, ~2,000 lines; 31 tests including an end-to-end render through a headless browser; four releases in under two weeks",
      ],
      images: [],
      placeholderLabel: "napkin nk-0042",
      loop: { src: "/videos/napkin-loop.mp4", poster: "/images/napkin-poster.jpg" },
      links: [
        { label: "github.com/Ian-q/napkin", href: "https://github.com/Ian-q/napkin", primary: true },
        { label: "Demo video", href: "https://github.com/Ian-q/napkin/blob/main/docs/napkin.mp4" },
      ],
    },
    {
      id: "reflex",
      title: "reflex",
      role: "Solo · design, experiments",
      years: "2026",
      tag: "ML training · fault tolerance",
      tagCategory: "Research",
      group: "oss",
      summary:
        "A per-step guard for neural-net training that skips or damps bad updates and rolls back damage: 84.3% against an 84.5% oracle, on one small benchmark.",
      long: [
        "This started as a response to a 2026 paper on reactive optimizers, where a frontier LLM agent rewrites the optimizer during training. Its decisions take about 40 seconds, it cannot roll back, and on corrupted data it lost 50 accuracy points on the first bad stretch before it wrote itself a guard that holds back high-loss batches. A guard like that runs every step and doesn't need a large model. So reflex puts a fast per-step tier in front of the update, with a slow LLM tier behind it that is only woken when needed and can only answer by writing threshold rules, never code.",
        "The obvious guard has an obvious failure: legitimate data can have high loss too. In my benchmark, classes 5–9 first appear at step 900, and at onset that benign event spikes the loss 21× the running average, more than either noise (5.7×) or random labels (14×). A loss gate blocks the new classes for good: it skipped all 2,100 remaining batches and scored 0% on those classes. The half-batch gradient agreement I expected to separate harmful from benign data didn't. What did was the cosine between the batch gradient and the gradient on a small clean held-out set, measured at onset: +0.48 for the new classes, 0.00 for noise, −0.44 for random labels.",
        "Two rules on that signal and the loss ratio cut the damage on the three corrupted stretches to 0.1–3.7 points on average over three seeds (worst single run about 10), against 54–72 for AdamW, and still learn the new classes. They make a learning-rate spike worse, though: the damage is in the step size, not the gradient, so a per-step gate freezes a damaged model in place. That is what canary-verified rollback fixes. After the damage it restores the last snapshot taken while the clean-set loss was healthy, and with it the stack reaches 84.3 ± 0.4% test accuracy against 84.5 ± 0.2% for the oracle and 73.4 ± 1.1% for AdamW.",
        "The rest is not working yet, and the write-up says so. A learned tier trained on counterfactual labels (fork the run, try each action, keep the best) beat the rules offline but not online, because it missed the first few steps of a random-label onset. The LLM tier, in one run, cut accuracy from 81.3% to 73.8%: a rule it wrote overrode the reflex that would have caught the next noise stretch. And all of this is one small benchmark: a 0.5M-parameter CNN, 3,000 steps, three seeds, with synthetic hazards that are large and sudden. Transfer to ResNet-18 and a head-to-head against the paper's method on the same stream are not started.",
      ],
      bullets: [
        "Per-step tier picks apply / skip / damp / clip before each update; rules are small JSON threshold tests, auditable and replayable",
        "Found the separating signal: gradient alignment with a clean canary set (+0.48 benign new classes, 0.00 noise, −0.44 random labels)",
        "A loss-only gate fails completely on benign high-loss data: 0% on the late classes, every batch after step 900 skipped",
        "Hand rules + canary-verified rollback: 84.3 ± 0.4% test vs 84.5 ± 0.2% oracle and 73.4 ± 1.1% AdamW (3 seeds)",
        "Negative so far: the learned tier beats the rules offline, not online; the LLM tier hurt in its first form (73.8% vs 81.3%, one run, $2.99)",
        "Scope: one small benchmark — 0.5M-parameter CNN on CIFAR-10, 3,000 steps, 3 seeds, synthetic hazards; rules written from seed 0",
      ],
      images: [
        { src: "/images/reflex-results-s1.png", alt: "Dev accuracy through the hazard benchmark, seed 1: AdamW collapses on each hazard; hand rules plus rollback track the oracle", orient: "landscape" },
      ],
      placeholderLabel: "rollback",
      loop: { src: "/videos/reflex-loop.mp4", poster: "/images/reflex-poster.jpg", letterbox: "#fcfcfb" },
      plate: { value: "84.3%", unit: "vs 84.5% oracle", caption: "Hand rules + rollback · CIFAR-10 hazard benchmark · 3 seeds" },
      links: [],
    },
    {
      id: "bracegen",
      title: "bracegen",
      role: "Solo · geometry, checks, FEA",
      years: "2026",
      tag: "Scan-to-print · computational geometry",
      tagCategory: "Open Source",
      group: "oss",
      summary:
        "Turns a 3D limb scan into a printable two-half brace, with every geometry check pass/fail. Research prototype, not a medical device; nothing printed yet.",
      long: [
        "A scan goes in and print-ready parts come out, with no hand modelling in between. Ingest cleans a noisy scan: it squares off open ends, refills ragged holes, and sanity-checks scale, because STL has no units. The pipeline finds the limb axis from PCA and cross-section centroids and trims between anatomical landmarks. It then offsets the skin into a liner layer and a shell layer, with extra relief over bony prominences. After that it cuts the shell's windows, splits both layers into halves, and adds cross-ribs held by split-prong push pins generated parametrically in FreeCAD. Each part is exported already posed for printing. Every position is relative to a landmark or the limb axis, so moving to a new scan means changing a settings file, not code.",
        "The checks encode the failures that matter for a brace: pressure on skin, and a half that won't come off. Each run measures the skin-to-liner gap by zone, liner faces folded against the skin, any volume inside the limb, wall thickness by ray casting, watertightness, and fit against the printer's build volume. A lift-off check confirms each half comes straight off the whole limb without meeting it. On a CC-BY forearm scan every gating check passes: the liner sits 0.50 mm off the skin over plain areas with a median 2.2 mm of relief over the marked bony points, nothing lies inside the limb, and the thinnest shell wall measures 2.74 mm against a 1.2 mm limit. The lift-off check also found a real limit. On this scan, no single split plane lets a brace that crosses the hand come off cleanly, so the real-scan brace is forearm-only for now.",
        "The second phase, in progress on a branch, replaces the uniform honeycomb with a shell pattern driven by load. A linear-elastic finite-element solve of the shell under bending and torsion cases, written on scikit-fem with quadratic tets and checked against an analytic cantilever tube to within 10%, sets the cell size, stretch direction and strut width at each point. The arm is modelled as elastic support rather than a clamp, because a clamp puts false stress peaks at the elbow end. Seven pattern styles read the same field and are compared side by side in about 20 s each. Strength is reported, not used as a gate. It is the same problem as fitting an exoskeleton cuff to a body.",
      ],
      bullets: [
        "Scan → two-half brace with no manual steps: ingest, limb frame, trim, liner and shell offsets, windows, split, ribs, print-posed export",
        "Geometry failures fail the run: gap, fold, interference, wall-thickness, watertightness, printer-envelope and straight-lift-off checks",
        "Real CC-BY forearm scan: all gating checks pass. Liner 0.50 mm off skin, ~2.2 mm median bony relief, min shell wall 2.74 mm (limit 1.2)",
        "Lift-off check showed a single split plane can't clear the hand on this scan, so the real-scan brace stops at the wrist",
        "Branch: load-driven pattern from a scikit-fem solve validated against a cantilever tube within 10%; seven styles in a gallery",
        "188 tests on the main pipeline. Masses are volume × density estimates, not slicer figures",
        "Prototype research only, not a medical device. Nothing printed and worn yet",
        "Forearm scan: \"3D scan sample data\" by Armando V. Razionale, University of Pisa (CC BY, doi:10.5281/zenodo.4646752)",
      ],
      images: [
        { src: "/images/bracegen-patterns.jpg", alt: "Four generated shell patterns on a real forearm scan, rendered from the pipeline output; all pass the gating checks", orient: "landscape" },
      ],
      placeholderLabel: "scan → brace",
      loop: { src: "/videos/bracegen-loop.mp4", poster: "/images/bracegen-poster.jpg", letterbox: "#f7f8fa" },
      links: [],
    },
    {
      id: "airframe-lab",
      title: "airframe-lab",
      role: "Solo · design, test methodology",
      years: "2026 — present",
      tag: "UAV · 3D printing",
      tagCategory: "Vehicle · Embedded",
      group: "oss",
      summary:
        "A design, build and test workflow for 3D-printed RC aircraft, aimed at autonomy. Early: spec and 12 test procedures written, one run; nothing flown.",
      long: [
        "The premise is that the aerodynamics of a sport trainer are commodity engineering and the interesting work is everywhere else. So the first aircraft anchors its aero on published values — a NACA 4412 wing, tail volume coefficients from the textbook, CG at 27% MAC — and spends the design effort on structure, print manufacturability, and avionics packaging instead. The airframe is a single-perimeter foamed lightweight-PLA shell over a pultruded carbon spar, and the avionics bay is specified once for the entire four-phase roadmap: one flight controller carries manual flight through waypoint missions on one firmware, then re-flashes to another for autotune and autoland, with no hardware change between phases.",
        "The methodology is the part that actually exists. Twelve numbered procedures — eight bench tests and four material coupons — gate the phases, so electronics get measured before the CAD that packages them is frozen and the slicer profile gets locked from coupon data before any flight part is printed. One of the twelve has been run: a nine-point foaming-temperature sweep that came back non-monotonic, where specific temperatures dropped out to a thin wall while their neighbours foamed correctly. Constant specimen mass ruled out under-extrusion and inspecting every exported gcode confirmed the commanded setpoints were right, which left hot-end thermal instability near the foaming threshold. The result is a tentative temperature band, explicitly not written into a profile until a single-variable confirmation print is done.",
      ],
      bullets: [
        "Meta-repo: reusable workflow — CAD conventions, airfoil library, 12 test procedures, checklists — with per-aircraft work isolated beneath it",
        "Bench-first rather than CAD-first: component performance is measured before bay geometry freezes",
        "Lightweight-PLA foaming sweep isolated non-monotonic wall thickness to hot-end thermal instability, not slicer or flow error",
        "One hardware set spans the whole autonomy roadmap — firmware re-flash between phases, no board swap",
        "Every deviation from spec logged with a date and a rationale",
        "Status: design and test methodology written, one coupon test run. Nothing printed, nothing flown.",
      ],
      images: [],
      placeholderLabel: "phase 0",
      plate: { value: "12", unit: "procedures", caption: "Bench tests and coupons gate every phase · one run so far" },
      links: [],
    },
    {
      id: "destified",
      title: "Destified",
      role: "Author · design + engineering",
      years: "2026 — present",
      tag: "Web · travel + points",
      tagCategory: "Web Product",
      group: "oss",
      summary:
        "A travel app that resolves pre-flight paperwork through a rules graph and ranks cash, points and hybrid bookings by one effective-dollar figure.",
      long: [
        "The organizer is trip planning built on a rules layer rather than a checklist. A resolver takes a permanent profile — citizenships with per-passport expiry, residence and visa status, controlled medications, IDP convention — plus per-trip context like minors or driving at the destination, and walks it through a decision graph. The graph renders with an automatic layered layout and drops off-path nodes to low opacity, so you only read the subgraph that applies to you. Trip readiness is computed over the nodes actually on your path instead of a fixed list, and every verdict carries a rule ID and a human-readable reason, so the interface can always say why it decided what it decided.",
        "The second surface is a deal optimizer for points-and-miles travel, and it deliberately does not search for flights — it is the decision layer over options you already hunted down. Every option carries one payment shape with no type discriminator, so a cash fare, an award with co-pay fees, and a cash-plus-points hybrid are the same row. The engine collapses each to one comparable number and ranks them between the journey's cheapest and most expensive. Its defining rule is a refusal to fail open: an option with points but no resolvable cents-per-point is bucketed as incomplete with a prompt to fix it, never valued at zero — because a zero-valued unknown would sort as the best deal on the board.",
        "The engineering posture is the part I'd defend. Layering is strict — a pure engine, then data access with the database handle injected and the user ID in every WHERE clause, then thin server actions that resolve the session, then server components, then client renderers. Schemas parse every input at the action boundary and ownership is re-checked server-side on every mutation. Tests run the real migration chain against an in-process Postgres, so constraint behavior is pinned by test rather than assumed. AI is confined to one narrow job: fetching structured travel-condition rows against a strict schema with a confidence level and citations, cached behind per-row-type TTLs with a stale-value fallback. It is not free-form advice, and the app defers to an embassy where a rule is unproven.",
      ],
      bullets: [
        "Rules-layer resolver: profile + trip context → path through a decision graph, every verdict carrying a rule ID and a reason",
        "Readiness computed over the nodes actually on your path, not a fixed checklist",
        "Deal engine reduces cash, points, and manual adjustments to one effective-dollar figure and ranks the journey's options",
        "Refuses to fail open — an option with points but no resolvable cents-per-point is flagged incomplete, never valued at $0",
        "Postgres via Drizzle; tests run the real migration chain against in-process PGlite so constraint behavior is pinned",
        "AI narrowed to schema-validated travel-condition lookups with confidence and citations, cached with a stale-value fallback",
      ],
      images: [],
      placeholderLabel: "destified",
      plate: { value: "$/pt", caption: "Cash, points, and adjustments reduced to one effective-dollar figure" },
      links: [
        { label: "github.com/Ian-q/Destified", href: "https://github.com/Ian-q/Destified", primary: true },
      ],
    },
    // Disclosure-limited by design. dermis/NOTICE.md bars any public disclosure
    // before a provisional patent application is filed — no method, no figures,
    // no geometry, no repo link. Expand this card only after filing.
    {
      id: "dermis",
      title: "dermis",
      role: "Principal investigator",
      years: "2025 — present",
      tag: "Applied aerodynamics · R&D",
      tagCategory: "Research",
      group: "oss",
      summary:
        "Applied aerodynamics research on drag reduction for commercial vehicles. Details withheld pending a patent filing.",
      long: [
        "An active research program on aerodynamic drag reduction for heavy commercial vehicles — the same duty cycles Elementrailer targets, approached from the aerodynamic side rather than the powertrain side.",
        "The work spans parametric geometry generation, wall-resolved CFD, manufacturability screening, and a physical validation plan, with a paper and a provisional patent application as the near-term deliverables. Substance is deliberately omitted here: the project operates under a no-disclosure constraint until that provisional is on file. Happy to talk about it under NDA.",
      ],
      bullets: [
        "Reproducible CFD and screening pipeline",
        "Physical validation planned against simulation",
        "Paper in progress",
        "Provisional patent application pending — details withheld",
      ],
      images: [],
      placeholderLabel: "under wraps",
      plate: { value: "Pending", caption: "Provisional patent filing · details withheld" },
      links: [],
    },
    {
      id: "erau-robotics",
      title: "Robotics Capstone",
      role: "Co-author · mechanical & controls",
      years: "2023 — 2024",
      tag: "Robotics · undergrad",
      tagCategory: "Robotics",
      group: "research",
      compact: true,
      summary:
        "Embry-Riddle senior capstone: a differential-drive robot whose quaternion-based kinematics and control became two co-authored papers.",
      long: [
        "My capstone at Embry-Riddle Aeronautical University. The team designed and built an autonomous differential-drive ground robot and the controls and modeling work behind it.",
        "The technical contribution we ended up publishing is a quaternion-based kinematic model and controller for differential-drive ground robots that side-steps the singularity and stability issues of Euler-angle approaches. That work landed at IEEE SoutheastCon (2024) and then in extended form in Robot Learning (ELSP, 2025).",
      ],
      bullets: [
        "Mechanical design and build of differential-drive platform",
        "Quaternion-based kinematic modeling and control",
        "Two co-authored publications (IEEE 2024 · ELSP 2025)",
        "BS Mechanical Engineering, Embry-Riddle Aeronautical University",
      ],
      images: [
        { src: "/images/ERAU-robot-01.jpg", alt: "ERAU capstone robot, view 1", orient: "landscape" },
        { src: "/images/ERAU-robot-02.jpg", alt: "ERAU capstone robot, view 2", orient: "landscape" },
      ],
      hasVideo: false,
      links: [],
    },
    {
      id: "me583-ekf",
      title: "Trailer Dynamics & EKF",
      role: "Solo · modeling, system ID, state estimation",
      years: "2025",
      tag: "Controls · estimation",
      tagCategory: "Controls",
      group: "research",
      compact: true,
      summary:
        "Grey-box trailer model from a 242 s instrumented drive, a Lyapunov stability proof of the assist law, and an EKF that estimates road grade with no grade sensor.",
      long: [
        "The trailer carries its own electric drive under a proportional load-following law — motor force tracks the filtered hitch force, so the trailer pulls its own share. The open question was whether that law, wrapped around an aggressively filtered force sensor, could destabilize. I built a two-state grey-box model from the longitudinal force balance, with the cascaded digital filter collapsed to a single first-order pole; nonlinearity enters through quadratic aero drag, motor saturation, and the feedback coupling between the filter and acceleration.",
        "Parameters came from one instrumented baseline drive — load cell, OBD-II vehicle speed, motor telemetry over CAN, and a GPS log with DEM-derived elevation as grade ground truth, synchronized and resampled to 10 Hz. Least squares on the quasi-steady subset gave a rolling-resistance coefficient of 0.011 and a drag coefficient of 0.27. The first regression returned negative resistance coefficients — the road pushing the trailer forward — which a correlation check isolated to an inverted load-cell sign convention. I report the weak fit quality rather than defend it: the test track is near-flat, and the grade force that flatness hides is a quarter of the rolling resistance the fit is trying to resolve.",
        "For stability, linearizing at cruise gives a slow inertial mode and a fast filter mode; solving the Lyapunov equation yields a positive-definite P, and the resulting function was checked against the full nonlinear dynamics on a grid spanning the operating envelope, with a deliberately destabilized controller run as a contrast case. Gain and mass sweeps left the dominant eigenvalue negative throughout. The three-state EKF then recovers road grade with no grade sensor, tracking the DEM trend across the run.",
        "The follow-on experiment — drop the load cell entirely and reconstruct hitch force from the remaining sensors — returned a clean negative on this data, and I reported it as one. The measured signal is vibration-dominated with shock spikes an order of magnitude above its standard deviation, and the only acceleration channel available is differentiated OBD speed, so the question is unanswerable from this dataset rather than answered by it. That result is what motivated building a multibody simulator where the hitch reaction is exact ground truth.",
      ],
      bullets: [
        "Two-state grey-box model identified from a 242 s instrumented drive — load cell, OBD-II, motor CAN, GPS + DEM at 10 Hz",
        "Least-squares system ID found and fixed an inverted load-cell sign convention producing impossible negative coefficients",
        "Lyapunov proof: solved AᵀP + PA = −I, then verified V̇ < 0 against the full nonlinear dynamics across the operating grid",
        "Robustness sweeps held stability across the full control-gain and trailer-mass ranges tested",
        "Three-state EKF with symbolically-derived Jacobians estimates road grade with no grade sensor",
        "Ran the sensor-free reconstruction as a falsification test and published the negative result",
      ],
      images: [
        { src: "/images/ME583-grade-estimate.png", alt: "EKF-estimated road grade with 2σ confidence band, against DEM ground truth", orient: "landscape" },
        { src: "/images/ME583-ekf-results.png", alt: "Full EKF state estimation — velocity, hitch force, and road grade", orient: "landscape" },
        { src: "/images/ME583-roa-estimation.png", alt: "Lyapunov region-of-attraction estimate", orient: "landscape" },
        { src: "/images/ME583-dynamics-comparison.png", alt: "Identified model against measured drive data", orient: "landscape" },
      ],
      links: [],
    },
    {
      id: "me406-ik",
      title: "6-DOF Arm · IK & Dynamics",
      role: "Solo · kinematics, dynamics, controls",
      years: "2023",
      tag: "Robotics · MATLAB",
      tagCategory: "Robotics",
      group: "research",
      compact: true,
      summary:
        "Closed-form IK, symbolic Lagrangian dynamics and joint-space controllers for a 6-DOF arm, written from scratch in MATLAB.",
      long: [
        "Forward kinematics are built from unit quaternions rather than a Denavit-Hartenberg table — one quaternion per joint, composed forward into the base frame and chained with constant link vectors. The inverse solution is closed-form rather than iterative: subtracting the tool offset gives the wrist center, the base rotation comes from a two-branch arctangent, rotating into the resulting plane reduces the shoulder and elbow to a two-link geometric problem with the link offset folded into an effective length, and the wrist angles fall out of the remaining transform. Four solution branches come out per pose.",
        "Trajectories are vector-valued cubic splines that interpolate position and orientation together as one block linear system, so the arm doesn't translate and rotate on separate schedules. The animation splines a seven-vector through five waypoints, renormalizes the quaternion at every sample, runs IK on all 161 of them, then picks a branch by minimizing wrapped angular distance to the previous configuration — which keeps joint motion continuous instead of snapping between elbow-up and elbow-down mid-path. All four branch distances get plotted, so the switching is auditable rather than hidden.",
        "The dynamics are derived symbolically: symbolic forward kinematics, Jacobians for link velocity and frame rate, per-link kinetic energy from mass and inertia, then the mass matrix, the Coriolis and centripetal terms, and gravity. The generated MATLAB runs to roughly a megabyte for the Coriolis vector alone. A motor model wraps the rigid body — gearmotors with their reduction, efficiency, and armature resistance, with joint friction attributed to the motors — so the plant input is six armature voltages rather than idealized joint torques, integrated with fixed-step RK4 at 1 ms. Two control structures were implemented and compared on the same task: computed torque pulls onto the commanded trajectory within about a second from rest and tracks all six joints, where PD plus gravity compensation tracks only two of them and leaves the rest essentially stationary.",
        "The robot geometry, motor, inertia table, and commanded trajectory were specified by the assignment; the derivation, plant model, integrator, controllers, and renderer are the work. The kinematics and spline code predate the final project — they're coursework from earlier in the same semester that the dynamics work was built on top of.",
      ],
      bullets: [
        "Closed-form (non-iterative) 6-DOF IK with wrist decoupling, returning all four branches per end-effector pose",
        "Position and orientation splined together as one block system; branch chosen by minimum wrapped-angle distance for continuous joint motion",
        "Symbolic Lagrangian derivation emitting mass matrix, Coriolis/centripetal vector, and gravity terms as generated MATLAB",
        "Plant modeled at the actuator — six armature voltages in, not idealized joint torques — integrated with fixed-step RK4 at 1 ms",
        "Computed-torque vs PD-plus-gravity compared on the same trajectory; computed torque tracks all six joints, PD+gravity only two",
        "STL-mesh renderer driven through persistent patch handles, supported by a hand-written library of rotation and transform primitives",
      ],
      images: [
        { src: "/images/ME406-ik-spline-01.png", alt: "Arm rendered from STL meshes following a cubic-spline path", orient: "landscape" },
        { src: "/images/ME406-computed-torque.png", alt: "Computed-torque controller tracking the commanded trajectory on all six joints", orient: "landscape" },
        { src: "/images/ME406-pd-gravity.png", alt: "PD-plus-gravity controller on the same trajectory, tracking only two joints", orient: "landscape" },
      ],
      loop: { src: "/videos/me406-loop.mp4", poster: "/images/me406-poster.jpg", letterbox: "#ffffff" },
      links: [
        { label: "github.com/Ian-q/robotics-matlab", href: "https://github.com/Ian-q/robotics-matlab", primary: true },
      ],
    },
    {
      id: "ee460-spacecraft",
      title: "Spacecraft Control Law",
      role: "Solo · control law, observer, Simulink architecture",
      years: "2024",
      tag: "Controls · Simulink",
      tagCategory: "Controls",
      group: "research",
      compact: true,
      summary:
        "Control law for a simulated spacecraft: eight on/off thrusters, nine noisy and failure-prone sensors, an observer, and a PS4 controller to fly it.",
      long: [
        "The plant is a spacecraft constrained to a plane: two translational axes and rotation, six states, three pseudo-controls. Actuation is eight thrusters, each drawing from one of four fuel tanks, so mass and moment of inertia drift over a run. The plant integrates at 1 kHz while the control law runs as a separate discrete system at 100 Hz. Sensing is nine channels — in the configuration I was assigned, position only, quantized, noisy, and subject to modeled hard failures reported through a health-monitoring bus.",
        "The controller is one Simulink subsystem of roughly 900 blocks across 56 nested subsystems. The front end averages redundant sensors per axis, masking out any channel the health monitor has flagged and renormalizing by the surviving count, then filters through two cascaded discrete low-passes designed in continuous time and converted to the control step. Because the sensor set gives position only, velocity has to be estimated — a six-state full-order Luenberger observer reconstructs the full state from the nine position measurements and keeps producing usable estimates for a while after a sensor drops out. Regulation is three independent PD loops. Commands are cubic splines rather than steps, with the coefficient solver handling all three time-boundary cases and mirrored into Simulink so a new spline is generated online whenever the operator selects a different target.",
        "Allocation rotates the inertial force command into body axes, pseudo-inverts the thruster effectiveness matrix, and saturates to the physical range — thrust cannot go negative, and the allocator has to respect that rather than assume it away. The operator flies it with a PS4 controller read through Simulink's joystick block, with real-time pacing so the mission runs at wall-clock speed and a human can actually fly it.",
        "The final report is blunt about what I got wrong, which is the part I'd still defend. Choosing PD over PID left a steady-state error that no amount of gain tuning removed, and a fixed spline duration means a two-centimetre correction costs the same time as a ten-metre transit. Both are diagnosed with the mechanism rather than hand-waved.",
      ],
      bullets: [
        "Full-order Luenberger observer recovers velocity from a position-only sensor set and degrades gracefully through sensor failures",
        "Redundant-sensor averaging with health-monitor masking — failed channels drop out and the average renormalizes by the survivors",
        "Cubic-spline trajectory generation solved online, regenerating whenever the operator selects a new target",
        "Control allocation from 3 pseudo-controls to 8 thrusters via body-axis rotation and pseudo-inverse, saturated to the physical range",
        "~900-block control law in 56 nested subsystems, running at 100 Hz against a 1 kHz plant behind a fixed interface control document",
        "PS4 controller operator interface with real-time pacing, so the mission is flown by hand at wall-clock speed",
      ],
      images: [
        { src: "/images/EE460-simulator.png", alt: "Live simulator view — spacecraft, target points, and per-sensor health with one channel failed", orient: "landscape" },
        { src: "/images/EE460-tracking-scope.png", alt: "Commanded versus actual response on all three axes across a mission", orient: "landscape" },
        { src: "/images/EE460-sensor-averaging.png", alt: "Redundant-sensor averaging with health-monitor masking, per axis", orient: "landscape" },
      ],
      links: [],
    },
    {
      id: "me571-sindy",
      title: "SINDy on a Robot Arm",
      role: "Solo · simulation, system ID, failure analysis",
      years: "2025",
      tag: "SysID · negative result",
      tagCategory: "Research",
      group: "research",
      compact: true,
      summary:
        "Tried to learn a robot arm's equations of motion from data. It failed, and the write-up traces five specific causes.",
      long: [
        "Graduate coursework in data-driven dynamical systems. The goal was sparse identification of nonlinear dynamics — recover a manipulator's equations of motion from measured trajectories rather than deriving them from Lagrangian mechanics. I built the data path end to end: a simulated seven-joint arm with six joints driven in torque control, stepped at 480 Hz and logged at 120 Hz, giving 3,600 samples of joint position, velocity, and commanded torque. Velocities and accelerations were recomputed from position by a smoothed finite difference rather than raw differencing.",
        "The identification fit a twelve-state vector against a 526-term candidate library — polynomial terms through third order plus Fourier terms — using a sparse relaxed regularized regression. The result split cleanly in half, and only one half means anything. The six position rows came back with a single unity coefficient each, which looks like a perfect recovery and is actually a tautology: the same smoothed-velocity array sits in both the state matrix and the derivative matrix, so the regression was fitting y = x. The six acceleration rows never sparsified at all — 525 of 526 candidates stayed active, with coefficients reaching 1e5 on standardized data, and forward integration of the identified model blew up the solver at t ≈ 0.01 s.",
        "The useful output was diagnosing why, and the causes are concrete rather than atmospheric. The final fit was called without the control input, so an autonomous model was asked to explain a forced response. The simulation was then seeded with an unscaled initial condition against a model fit on standardized data. The excitation was a single low-frequency sinusoid applied in phase to every joint, which is not persistently exciting and which drove four joints into their travel limits — one sits pinned against its hard stop for 94% of the run, and the resulting contact events show as acceleration spikes no polynomial-and-trigonometric basis can represent. The arm's seventh joint was left unactuated and unlogged, so a real degree of freedom acted as an unmodeled disturbance on the twelve states being fit. And 526 candidates over twelve correlated states at 3,600 samples is under seven samples per term — badly conditioned before any of the above.",
        "The same tautology also explains why the linear baseline looked so good. Its near-exact position reconstruction is a consequence of the kinematic block being exact by construction, which means it never validated the data pipeline the way I originally read it as doing. I'd rather show this one than not: an identification that fails for five findable reasons is more useful to read than one that works for reasons nobody checked.",
      ],
      bullets: [
        "Built the full data path: torque-controlled arm in simulation at 480 Hz, logged at 120 Hz, 3,600 samples of position, velocity, and commanded torque",
        "Fit 12 states against a 526-term library (polynomial through 3rd order plus Fourier) with a sparse relaxed regularized optimizer",
        "Identification failed: 525 of 526 terms stayed active on every acceleration row, and forward integration diverged at t ≈ 0.01 s",
        "Caught that the six 'perfectly recovered' rows were a tautology — the same array in both the state and derivative matrices, fitting y = x",
        "Traced five specific causes: omitted control input, unscaled initial condition, non-persistent excitation pinning joints against travel limits, an unlogged 7th DOF, and under 7 samples per candidate term",
        "Written up as a negative result with the failure modes named, rather than reporting fallback metrics computed after the fit had already thrown",
      ],
      images: [],
      placeholderLabel: "negative result",
      plate: { value: "5", unit: "causes", caption: "A failed identification, each cause traced to a line" },
      links: [
        { label: "github.com/Ian-q/me571-sindy-arm", href: "https://github.com/Ian-q/me571-sindy-arm", primary: true },
      ],
    },
  ],

  experience: [
    {
      role: "Founder & CTO",
      org: "Elementrailer Inc.",
      years: "2023 — present",
      summary:
        "Founded Elementrailer to bring smart electric trailers to commercial fleets. Lead engineering across hardware, embedded, controls, and cloud — from prototype Gen-0 unit through MVP.",
    },
    {
      role: "Founder · early research",
      org: "upright (working name)",
      years: "2026 — present",
      summary:
        "Alongside Elementrailer: fall prediction for older adults from the sensors a lightweight hip-and-knee exoskeleton already carries. Simulation, a data pipeline and a wearable sensor rig so far; no exo built or worn yet.",
    },
    {
      role: "Engineering — robotics research",
      org: "Embry-Riddle Aeronautical University",
      years: "2022 — 2024",
      summary:
        "Robotics research at ERAU, alongside the mechanical engineering degree. Co-authored two publications on quaternion-based kinematic modeling and control for differential-drive mobile robots.",
    },
  ],

  education: [
    {
      degree: "M.S. Mechanical Engineering",
      school: "University of Washington",
      location: "Seattle, WA",
      date: "Dec 2025",
      specialty: "Controls & dynamical systems",
      notes:
        "Completed coursework a quarter early while founding and running Elementrailer; commencement May 2026. Graduate work in nonlinear control, data-driven dynamical systems, and parallel computing — several final projects fed directly into Elementrailer's control and estimation stack.",
    },
    {
      degree: "B.S. Mechanical Engineering",
      school: "Embry-Riddle Aeronautical University",
      location: "Prescott, AZ",
      date: "May 2024",
      specialty: "Robotics specialization",
      notes:
        "Co-authored two publications on quaternion-based kinematic modeling and control for differential-drive mobile robots.",
    },
  ],

  contact: {
    email: "Ian@elementrailer.com",
    github: "https://github.com/Ian-q",
    githubLabel: "github.com/Ian-q",
    sae: "https://saemobilus.sae.org/papers/embedded-real-time-control-a-distributed-trailer-propulsion-system-regenerative-braking-net-neutral-load-towing-2026-01-0065",
    ieee: "https://ieeexplore.ieee.org/document/10500133",
    elsp: "https://www.elspub.com/papers/j/1927094629142839296.html",
  },

  nav: [
    { id: "about", label: "About" },
    { id: "publications", label: "Publications" },
    { id: "patents", label: "Patents" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],
};
