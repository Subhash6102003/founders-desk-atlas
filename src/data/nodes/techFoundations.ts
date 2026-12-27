import type { AtlasNode } from '../../types/atlas';

export const TECH_FOUNDATIONS_NODES: AtlasNode[] = [
  {
    id: 'school-cs-dsa',
    schoolId: 'cs-dsa',
    parentId: null,
    title: 'CS Foundations, Languages & DSA',
    shortTitle: 'CS & DSA',
    tier: 'school',
    summary:
      'The bedrock of every software product: how silicon executes code, how RAM stores data types, why every programming language exists, and how data structures + all 16 algorithmic patterns turn brute force into instant software.',
    whyItExists:
      'AI can generate syntax in seconds, yet it still cannot intuit cache misses, floating-point money bugs, pointer aliasing, or O(n²) blowups in production unless the builder directs it with clear fundamentals.',
    beforeItBroke:
      'Coding strictly by copying snippets or blind prompting produces apps that work for 10 test rows and crash or corrupt data under real traffic.',
    explorerNote:
      'Think of this school as physics for software: once you see how boxes sit inside RAM, frameworks stop feeling like magic.',
    engineerNote:
      'Focus on memory layout, mechanical sympathy (L1/L2/L3 cache lines are 64 bytes), asymptotic bounds, and amortized vs. worst-case guarantees.',
    estMinutes: 120,
    tags: ['computer-science', 'dsa', 'languages', 'memory'],
    children: ['cs-hardware-os', 'cs-datatypes-pillar', 'cs-languages-pillar', 'dsa-pillar'],
    prerequisites: [],
    relatedIds: ['school-apps-dbms', 'school-sysdesign', 'sys-scaling'],
    vizId: 'memory-ds',
    resources: [
      { title: 'cppreference Language & Memory Docs', url: 'https://en.cppreference.com/', kind: 'Docs' },
      { title: 'The Rust Programming Language Book', url: 'https://doc.rust-lang.org/book/', kind: 'Guide' },
    ],
    courseSlot: {
      label: 'CS & DSA Visual Mastery Track',
      status: 'demand-triggered',
      summary: 'Video walkthroughs of memory diagrams, C++/Java/Rust diffs, and all 16 problem-solving patterns.',
    },
  },
  // Pillar 1: Hardware, Memory & OS
  {
    id: 'cs-hardware-os',
    schoolId: 'cs-dsa',
    parentId: 'school-cs-dsa',
    title: 'How Computers, Memory & OS Work',
    shortTitle: 'Hardware & OS',
    tier: 'pillar',
    summary: 'From binary voltages and CPU cache lines to Stack vs. Heap allocation, processes, threads, and scheduling.',
    whyItExists:
      'Every higher-level latency number, OOM crash, race condition, and container limit traces directly back to CPU cycles, memory hierarchy, and OS scheduling.',
    beforeItBroke:
      'Treating RAM as an infinitely fast flat dictionary causes hidden pointer chasing, false sharing, and GC pauses.',
    explorerNote:
      'Your CPU is like a chef: registers are the pan, L1 cache is the cutting board, RAM is the fridge, and disk is the grocery store across town.',
    engineerNote:
      'Approximate latencies: L1 ~1 ns, L2 ~4 ns, RAM ~100 ns, NVMe ~100 µs, network DC ~0.5 ms, cross-region ~100 ms.',
    estMinutes: 45,
    tags: ['cpu', 'ram', 'os', 'cache'],
    children: ['cs-stack-vs-heap', 'cs-cache-locality', 'cs-process-thread', 'cs-git-github', 'cs-compilers-ast'],
    prerequisites: [],
    relatedIds: ['sys-kubernetes', 'lang-runtime-compare'],
    resources: [
      { title: 'Linux Kernel Documentation', url: 'https://docs.kernel.org/', kind: 'Docs' },
    ],
  },
  {
    id: 'cs-stack-vs-heap',
    schoolId: 'cs-dsa',
    parentId: 'cs-hardware-os',
    title: 'Stack vs. Heap Memory',
    shortTitle: 'Stack vs. Heap',
    tier: 'endpoint',
    summary: 'Why fixed-size local scopes live on a blistering LIFO stack while dynamic, long-lived objects live on the heap.',
    whyItExists:
      'Functions need automatic, zero-fragmentation scratch memory (Stack), while data whose size or lifetime outlives a function call needs flexible dynamic allocation (Heap).',
    beforeItBroke:
      'Pure stack frames cannot return variable-sized arrays or share mutable state across threads; pure heap allocation leaks memory or triggers GC pauses.',
    explorerNote:
      'Stack is a neat pile of cafeteria trays managed automatically. Heap is a warehouse where you reserve a pallet and must remember (or hire a collector) to free it.',
    engineerNote:
      'Stack allocation is a single SP register bump; heap allocation traverses free lists/arenas, requires thread synchronization or tcmalloc/jemalloc caches, and risks fragmentation.',
    complexity: 'Stack O(1) · Heap ~O(1) amortized',
    tags: ['memory', 'stack', 'heap', 'pointers'],
    children: [],
    prerequisites: [],
    relatedIds: ['dsa-array', 'dsa-linked-list', 'lang-runtime-compare'],
    vizId: 'memory-ds',
    comparison: {
      leftLabel: 'Stack',
      rightLabel: 'Heap',
      rows: [
        { dimension: 'Allocation speed', left: 'Single pointer bump (ns)', right: 'Allocator search + metadata' },
        { dimension: 'Lifetime', left: 'Automatic on scope exit', right: 'Manual free / RAII / GC' },
        { dimension: 'Size limit', left: 'Small fixed (1–8 MB/thread)', right: 'Large (up to available RAM)' },
        { dimension: 'Thread safety', left: 'Private per thread', right: 'Shared; needs sync/ownership' },
        { dimension: 'Failure mode', left: 'Stack overflow (deep recursion)', right: 'OOM, leaks, fragmentation' },
      ],
    },
    codeSample: {
      language: 'rust',
      label: 'Stack integer vs. Heap Box / Vec',
      snippet: `fn main() {\n  let x: i32 = 42;             // lives on the stack (4 bytes)\n  let boxed = Box::new(99);    // pointer on stack -> 99 on heap\n  let list = vec![10, 20, 30]; // (ptr, len, cap) on stack -> buffer on heap\n  println!("{x} {boxed} {}", list.len());\n} // RAII drops heap buffers automatically at scope exit`,
    },
    resources: [
      { title: 'Rust Book: The Stack and the Heap', url: 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html', kind: 'Guide' },
    ],
  },
  {
    id: 'cs-cache-locality',
    schoolId: 'cs-dsa',
    parentId: 'cs-hardware-os',
    title: 'CPU Cache Lines & Spatial Locality',
    shortTitle: 'Cache Locality',
    tier: 'endpoint',
    summary: 'Why iterating a contiguous array destroys a linked list in real wall-clock time even though both are O(n).',
    whyItExists:
      'CPUs fetch 64-byte cache lines, not single bytes. Reading element 0 automatically pulls elements 1–15 into ultra-fast L1 cache.',
    beforeItBroke:
      'Big-O hides constant factors: an O(n) pointer-chasing walk stalls the CPU ~100× per hop waiting on main RAM.',
    explorerNote:
      'Reading a book page by page beats sprinting across a library after a sticky note on every single sentence.',
    engineerNote:
      'Hardware prefetchers predict linear stride patterns. Struct-of-Arrays (SoA) layouts maximize SIMD throughput and reduce cache pollution.',
    complexity: 'L1 hit ~1 ns vs. RAM miss ~100 ns',
    tags: ['cache', 'performance', 'memory'],
    children: [],
    prerequisites: ['cs-stack-vs-heap'],
    relatedIds: ['dsa-array', 'dsa-linked-list'],
    vizId: 'memory-ds',
    resources: [
      { title: 'Gallery of Processor Cache Effects', url: 'https://en.cppreference.com/w/cpp/thread/hardware_destructive_interference_size', kind: 'Spec' },
    ],
  },
  {
    id: 'cs-process-thread',
    schoolId: 'cs-dsa',
    parentId: 'cs-hardware-os',
    title: 'Processes, Threads, Goroutines & Async',
    shortTitle: 'Concurrency',
    tier: 'endpoint',
    summary: 'Isolation vs. sharing: OS processes, kernel threads, green threads/goroutines, and single-thread event loops.',
    whyItExists:
      'Programs must wait on slow networks and disks without freezing the entire machine or wasting CPU cores.',
    beforeItBroke:
      'One thread per client wastes ~1–8 MB of stack RAM and triggers expensive OS context switches at thousands of connections.',
    explorerNote:
      'Processes are separate kitchens. Threads are multiple chefs sharing one kitchen. An event loop is one hyper-organized chef moving on while the oven bakes.',
    engineerNote:
      'Event loops (Node.js/Nginx) excel at I/O-bound concurrency; Go M:N schedulers and Rust Tokio multiplex millions of lightweight tasks across CPU cores.',
    tags: ['concurrency', 'threads', 'async', 'os'],
    children: [],
    prerequisites: [],
    relatedIds: ['lang-go', 'lang-runtime-compare', 'web-node-express'],
    vizId: 'runtime-compare',
    resources: [
      { title: 'Go Memory Model & Concurrency', url: 'https://go.dev/doc/effective_go', kind: 'Guide' },
    ],
  },

  // Pillar 2: Data Types
  {
    id: 'cs-datatypes-pillar',
    schoolId: 'cs-dsa',
    parentId: 'school-cs-dsa',
    title: 'Data Types & Selection Matrix',
    shortTitle: 'Data Types',
    tier: 'pillar',
    summary: 'Primitives (int, uint, float, decimal, bool, UTF-8) through composite structures — and exact rules for choosing each.',
    whyItExists:
      'Computers only store raw 0s and 1s. Data types give those bits meaning, enforce invariants, size memory cleanly, and prevent silent corruption like floating-point money rounding bugs.',
    beforeItBroke:
      'Using untyped strings or IEEE-754 floats for currency, dates, or IDs creates silent precision errors, SQL mismatches, and massive memory waste.',
    explorerNote:
      'Choosing a data type is like choosing containers: liquids go in bottles, coins in jars, documents in labeled folders.',
    engineerNote:
      'Always store money as integer minor units (paise/cents) or exact DECIMAL(p,s), timestamps as UTC epoch/ISO-8601, and IDs as UUIDv7 or 64-bit Snowflake/BIGINT.',
    tags: ['datatypes', 'primitives', 'memory', 'precision'],
    children: ['cs-primitives-vs-money', 'cs-utf8-strings', 'cs-ieee754-bits'],
    prerequisites: ['cs-hardware-os'],
    relatedIds: ['dsa-pillar', 'dbms-pillar'],
    vizId: 'data-types',
    resources: [
      { title: 'MDN JavaScript Data Types', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures', kind: 'Docs' },
      { title: 'PostgreSQL Data Types', url: 'https://www.postgresql.org/docs/current/datatype.html', kind: 'Docs' },
    ],
  },
  {
    id: 'cs-primitives-vs-money',
    schoolId: 'cs-dsa',
    parentId: 'cs-datatypes-pillar',
    title: 'Integers, Floats & Exact Decimal Money',
    shortTitle: 'Numeric Precision',
    tier: 'endpoint',
    summary: 'Why 0.1 + 0.2 equals 0.30000000000000004 in binary floating point — and how production billing systems fix it.',
    whyItExists:
      'IEEE-754 floats represent fractions in base-2, which cannot express base-10 0.1 cleanly — making floats fast for graphics/ML, yet dangerous for invoices and ledgers.',
    beforeItBroke:
      'Billing engines using float/double accumulate penny drift across tax, discounts, and refunds until ledgers fail reconciliation.',
    explorerNote:
      'Just as 1/3 is 0.3333... forever in base-10, 1/10 repeats forever in binary (base-2). Store ₹19.99 as integer 1999 paise instead.',
    engineerNote:
      'Use int64 minor units or fixed-scale NUMERIC/Decimal. Reserve float32/bf16 for tensors, physics, and lossy telemetry; handle integer overflow with checked arithmetic.',
    tags: ['float', 'decimal', 'money', 'bugs'],
    children: [],
    prerequisites: [],
    relatedIds: ['fin-accounting', 'dbms-acid-node'],
    vizId: 'data-types',
    codeSample: {
      language: 'typescript',
      label: 'Unsafe float vs. safe integer minor units',
      snippet: `// Float trap\nconsole.log(0.1 + 0.2 === 0.3); // false (0.30000000000000004)\n\n// Safe ledger arithmetic (store cents / paise as integers)\nconst itemA = 10; // $0.10\nconst itemB = 20; // $0.20\nconst totalCents = itemA + itemB; // 30 -> exact $0.30`,
    },
    resources: [
      { title: 'IEEE 754 Floating-Point Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number', kind: 'Docs' },
    ],
  },
  {
    id: 'cs-utf8-strings',
    schoolId: 'cs-dsa',
    parentId: 'cs-datatypes-pillar',
    title: 'UTF-8, Runes & String Encoding',
    shortTitle: 'UTF-8 & Strings',
    tier: 'endpoint',
    summary: 'Bytes vs. code points vs. grapheme clusters — why indexing strings by byte breaks emojis and Indic/CJK scripts.',
    whyItExists:
      'ASCII only covered 128 English symbols. UTF-8 backward-compatibly encodes every world script in 1–4 bytes per code point.',
    beforeItBroke:
      'Fixed 1-byte slicing splits multi-byte characters into mojibake and breaks length limits across Hindi, Arabic, Japanese, and emoji.',
    explorerNote:
      'A single family emoji can actually be 7 code points glued together — one visible letter is not always one byte.',
    engineerNote:
      'Use UTF-8 for wire/storage, normalize comparisons (NFC), and use Intl.Segmenter / grapheme libraries for cursor movement or truncation.',
    tags: ['utf8', 'strings', 'unicode'],
    children: [],
    prerequisites: [],
    relatedIds: ['lang-rust', 'ai-tokenization'],
    resources: [
      { title: 'RFC 3629: UTF-8 Specification', url: 'https://www.rfc-editor.org/rfc/rfc3629', kind: 'Spec' },
    ],
  },

  // Pillar 3: Languages
  {
    id: 'cs-languages-pillar',
    schoolId: 'cs-dsa',
    parentId: 'school-cs-dsa',
    title: 'Programming Languages & Runtime Models',
    shortTitle: 'Languages',
    tier: 'pillar',
    summary: 'C, C++, Rust, Java, Go, Python, JS/TS, PHP, Kotlin, Swift, Dart, and 30+ worldwide languages compared by runtime trade-off.',
    whyItExists:
      'No single language optimizes simultaneously for raw metal speed, zero-pause memory safety, instant dev velocity, and universal browser execution.',
    beforeItBroke:
      'Writing UI scripts in C was slow and error-prone; running high-frequency engines in interpreted Python blew up latency and CPU cost.',
    explorerNote:
      'Languages are tools in a workshop: scalpel (C/Rust), hydraulic press (C++), Swiss Army truck (Java/Go), power drill (Python/JS).',
    engineerNote:
      'Judge languages by execution tier (native AOT / JIT VM / bytecode interpreter), memory reclamation (manual / RAII / borrow checker / GC), and concurrency scheduler.',
    tags: ['languages', 'java', 'cpp', 'rust', 'go', 'python'],
    children: ['lang-runtime-compare', 'cs-java-oop-blueprint', 'lang-cpp', 'lang-java', 'lang-rust', 'lang-go', 'lang-c'],
    prerequisites: ['cs-hardware-os'],
    relatedIds: ['school-apps-dbms', 'ai-ml-pillar'],
    vizId: 'runtime-compare',
    resources: [
      { title: 'Go Official Documentation', url: 'https://go.dev/doc/', kind: 'Docs' },
      { title: 'Oracle Java SE Documentation', url: 'https://docs.oracle.com/en/java/', kind: 'Docs' },
    ],
  },
  {
    id: 'lang-runtime-compare',
    schoolId: 'cs-dsa',
    parentId: 'cs-languages-pillar',
    title: 'Java vs. C++ vs. Rust vs. Go Runtime Diff',
    shortTitle: 'Runtime Comparator',
    tier: 'topic',
    summary: 'Side-by-side anatomy of compilation, memory management, garbage collection pauses, pointers, and concurrency.',
    whyItExists:
      'Understanding the runtime explains *why* Java dominates banking backends, C++ powers game engines & CUDA kernels, Rust replaces C in infra, and Go runs Kubernetes.',
    beforeItBroke:
      'Picking a language purely by hype creates massive hiring friction, tail-latency spikes, or years of avoidable memory bugs.',
    explorerNote:
      'Compare how each cleans up trash: C++ makes you throw it out carefully, Rust checks your trash rules before building, Java/Go hire a cleaning crew.',
    engineerNote:
      'Compare JVM G1/ZGC tail pauses + JIT warmup vs. C++ zero-overhead RAII/move semantics vs. Rust affine ownership vs. Go low-latency concurrent GC + goroutines.',
    tags: ['java', 'cpp', 'rust', 'go', 'comparison'],
    children: [],
    prerequisites: ['cs-stack-vs-heap'],
    relatedIds: ['sys-kubernetes', 'lang-cpp', 'lang-java', 'lang-rust', 'lang-go'],
    vizId: 'runtime-compare',
    comparison: {
      leftLabel: 'Java (JVM)',
      rightLabel: 'C++ (Native)',
      rows: [
        { dimension: 'Compilation', left: 'Bytecode → JIT at runtime', right: 'Direct AOT native machine code' },
        { dimension: 'Memory model', left: 'Tracing GC (G1 / ZGC)', right: 'Manual / RAII smart pointers' },
        { dimension: 'Raw pointers', left: 'No arbitrary pointer arithmetic', right: 'Direct pointers & object layout' },
        { dimension: 'Startup / RAM', left: 'Slower warmup, higher heap', right: 'Instant start, minimal RSS' },
        { dimension: 'Best fit', left: 'Enterprise APIs, Kafka, Spark', right: 'Engines, HFT, compilers, AI kernels' },
      ],
    },
    prompt: {
      title: 'Architecture-Informed Language Choice Prompt',
      badPrompt: 'Should I use Java or C++ for my backend?',
      goodPrompt:
        'Act as a principal systems engineer. Compare Java 21 (Virtual Threads + ZGC) vs C++20 for a [workload: e.g., order-matching engine at 50k msg/s]. Break down: p99 latency under GC, memory footprint, developer velocity, team hiring, and unsafe-bug blast radius. End with a clear recommendation and 1 fallback option.',
      whyItWorks: [
        'Pins the exact runtime versions instead of stale textbook trivia.',
        'Forces p99 tail-latency and team economics instead of toy benchmarks.',
        'Requests a crisp decision + fallback, avoiding wishy-washy prose.',
      ],
    },
    resources: [
      { title: 'cppreference C++ Documentation', url: 'https://en.cppreference.com/w/cpp', kind: 'Docs' },
      { title: 'Java Virtual Machine Specification', url: 'https://docs.oracle.com/javase/specs/', kind: 'Spec' },
    ],
  },
  {
    id: 'lang-c',
    schoolId: 'cs-dsa',
    parentId: 'cs-languages-pillar',
    title: 'C — Portable Assembly & OS Bedrock',
    shortTitle: 'C',
    tier: 'endpoint',
    summary: 'Manual memory, direct pointers, zero runtime overhead — why Linux, Git, SQLite, and Python’s interpreter are written in C.',
    whyItExists:
      'Before C (1972), operating systems were rewritten from scratch in machine-specific assembly for every CPU.',
    beforeItBroke:
      'Assembly was unreadable and locked to one chip; early high-level languages hid memory layout needed for kernels.',
    explorerNote:
      'C gives you direct steering over the engine with no seatbelt — unmatched clarity into what the computer actually does.',
    engineerNote:
      'Master pointer arithmetic, struct padding/alignment, undefined behavior (UB), malloc/free ownership, and ABI stability.',
    tags: ['c', 'systems', 'pointers', 'os'],
    children: [],
    prerequisites: ['cs-stack-vs-heap'],
    relatedIds: ['lang-cpp', 'lang-rust'],
    resources: [{ title: 'C Reference (cppreference)', url: 'https://en.cppreference.com/w/c', kind: 'Docs' }],
  },
  {
    id: 'lang-cpp',
    schoolId: 'cs-dsa',
    parentId: 'cs-languages-pillar',
    title: 'C++ — Zero-Cost Abstractions & Raw Speed',
    shortTitle: 'C++',
    tier: 'endpoint',
    summary: 'Templates, RAII, deterministic destructors, SIMD, and direct memory control powering games, browsers, and AI kernels.',
    whyItExists:
      'Systems grew too complex for raw C yet still could not pay garbage-collector or VM overhead.',
    beforeItBroke:
      'Large C codebases leaked invariants and duplicated type-specific containers via error-prone void* macros.',
    explorerNote:
      'C++ lets you build ergonomic abstractions that vanish completely at compile time so you pay only for what you use.',
    engineerNote:
      'Prefer modern C++20/23: smart pointers (unique_ptr), spans, ranges, constexpr, and RAII over raw new/delete.',
    tags: ['cpp', 'systems', 'raii', 'performance'],
    children: [],
    prerequisites: ['lang-c'],
    relatedIds: ['lang-java', 'lang-rust', 'dsa-pillar'],
    codeSample: {
      language: 'cpp',
      label: 'RAII unique_ptr — automatic deterministic cleanup',
      snippet: `#include <memory>\n#include <vector>\n\nstd::vector<int> buildContiguous() {\n  auto buf = std::make_unique<int[]>(4);\n  buf[0] = 10; buf[1] = 20;\n  return {buf[0], buf[1]}; // buf freed deterministically on scope exit\n}`,
    },
    resources: [{ title: 'C++ Core Guidelines', url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines', kind: 'Guide' }],
  },
  {
    id: 'lang-java',
    schoolId: 'cs-dsa',
    parentId: 'cs-languages-pillar',
    title: 'Java — Portable JVM Ecosystem',
    shortTitle: 'Java',
    tier: 'endpoint',
    summary: 'Write once run anywhere via JVM bytecode, strong typing, mature GC, virtual threads, and massive enterprise tooling.',
    whyItExists:
      'C++ memory corruption and platform recompilation slowed down large multi-team business software.',
    beforeItBroke:
      'Enterprise backends suffered segfaults, buffer overflows, and fragile cross-OS build toolchains.',
    explorerNote:
      'Java trades manual metal tuning for safety, predictability, and battle-tested libraries built over 30 years.',
    engineerNote:
      'Modern Java 21 brings records, sealed classes, pattern matching, ZGC sub-ms pauses, and lightweight Virtual Threads (Project Loom).',
    tags: ['java', 'jvm', 'backend', 'enterprise'],
    children: [],
    prerequisites: ['cs-stack-vs-heap'],
    relatedIds: ['lang-cpp', 'lang-runtime-compare'],
    resources: [{ title: 'Java 21 API Docs', url: 'https://docs.oracle.com/en/java/javase/21/docs/api/', kind: 'Docs' }],
  },
  {
    id: 'lang-rust',
    schoolId: 'cs-dsa',
    parentId: 'cs-languages-pillar',
    title: 'Rust — Memory Safety Without Garbage Collection',
    shortTitle: 'Rust',
    tier: 'endpoint',
    summary: 'Ownership, borrowing, and lifetimes eliminate data races and use-after-free bugs strictly at compile time.',
    whyItExists:
      'Roughly 70% of severe security vulnerabilities in legacy C/C++ codebases stem from memory-safety errors.',
    beforeItBroke:
      'Teams had to pick between fast-but-unsafe (C/C++) or safe-but-GC-paused (Java/Go).',
    explorerNote:
      'Think of the borrow checker as a strict co-pilot: only one writer OR many readers can hold the same data at a time.',
    engineerNote:
      'Dominates modern infra (Firecracker, Polars, Ruff, Tauri, WASM, Solana) where predictable low memory and safety intersect.',
    tags: ['rust', 'ownership', 'systems', 'wasm'],
    children: [],
    prerequisites: ['cs-stack-vs-heap'],
    relatedIds: ['lang-c', 'lang-cpp', 'desktop-tauri'],
    resources: [{ title: 'The Rust Book', url: 'https://doc.rust-lang.org/book/', kind: 'Guide' }],
  },
  {
    id: 'lang-go',
    schoolId: 'cs-dsa',
    parentId: 'cs-languages-pillar',
    title: 'Go — Simplicity & Cloud Concurrency',
    shortTitle: 'Go',
    tier: 'endpoint',
    summary: 'Fast compilation, static single binaries, goroutines, and channels powering Docker, Kubernetes, Terraform, and cloud APIs.',
    whyItExists:
      'Google engineers needed C-like deployment speed and concurrency without C++ compile times or complex language rules.',
    beforeItBroke:
      'Large microservices slowed down under heavy VMs, long builds, and hard-to-read multi-threaded callback code.',
    explorerNote:
      'Go intentionally omits clever features so a team of 50 engineers can read each other’s code on day one.',
    engineerNote:
      'Goroutines start at ~2 KB stack and multiplex across OS threads; pair with context.Context cancellation and explicit error wrapping.',
    tags: ['go', 'golang', 'cloud', 'kubernetes'],
    children: [],
    prerequisites: ['cs-process-thread'],
    relatedIds: ['sys-kubernetes', 'sys-docker'],
    codeSample: {
      language: 'go',
      label: 'Bounded worker goroutine with context & channel',
      snippet: `package main\nimport "fmt"\n\nfunc main() {\n  jobs := make(chan int, 3)\n  for i := 1; i <= 3; i++ { jobs <- i }\n  close(jobs)\n  for j := range jobs {\n    fmt.Printf("processed job %d\\n", j)\n  }\n}`,
    },
    resources: [{ title: 'A Tour of Go', url: 'https://go.dev/tour/', kind: 'Guide' }],
  },

  // Pillar 4: DSA (Deep Recursive Tree!)
  {
    id: 'dsa-pillar',
    schoolId: 'cs-dsa',
    parentId: 'school-cs-dsa',
    title: 'Data Structures & Algorithms (Complete)',
    shortTitle: 'DSA & Patterns',
    tier: 'pillar',
    summary: 'Every structure from Arrays → Linked Lists → Stacks → Queues → Hash Maps → Trees → Heaps → Graphs, plus all 16 problem-solving patterns.',
    whyItExists:
      'Every data structure is a deliberate trade-off between lookup speed, insertion speed, memory layout, and ordering.',
    beforeItBroke:
      'Putting everything in one list turns search, scheduling, autocomplete, and routing into unusable O(n²) slogs.',
    explorerNote:
      'Don’t memorize 500 LeetCode answers — learn WHY each structure exists and recognize the 16 repeating patterns.',
    engineerNote:
      'Always evaluate both asymptotic complexity (Big-O) AND hardware realities (cache friendliness, allocator overhead, disk page reads).',
    estMinutes: 180,
    tags: ['dsa', 'algorithms', 'patterns', 'big-o'],
    children: ['dsa-linear', 'dsa-associative', 'dsa-trees-heaps', 'dsa-graphs', 'dsa-patterns-topic'],
    prerequisites: ['cs-hardware-os', 'cs-datatypes-pillar'],
    relatedIds: ['dbms-indexing', 'sys-caching'],
    vizId: 'memory-ds',
    resources: [
      { title: 'Big-O & Standard Library Notes (cppreference)', url: 'https://en.cppreference.com/w/cpp/container', kind: 'Docs' },
    ],
  },
  {
    id: 'dsa-linear',
    schoolId: 'cs-dsa',
    parentId: 'dsa-pillar',
    title: 'Linear Structures: Arrays → Linked Lists → Stacks → Queues',
    shortTitle: 'Linear DS',
    tier: 'topic',
    summary: 'The exact evolution from contiguous RAM blocks to pointer-linked nodes and restricted LIFO/FIFO discipline.',
    whyItExists:
      'Each linear structure relaxes or tightens one rule of the Array to solve a specific physical constraint in RAM or execution flow.',
    beforeItBroke:
      'Fixed contiguous arrays cannot grow cheaply or insert in the middle without shifting thousands of elements.',
    explorerNote:
      'Walk this group in exact order: Array → Dynamic Array → Linked List → Stack → Queue.',
    engineerNote:
      'In modern CPUs, dynamic arrays (Vec/ArrayList) frequently beat linked lists even for moderate inserts due to prefetching and fewer allocations.',
    tags: ['arrays', 'linked-list', 'stack', 'queue'],
    children: ['dsa-array', 'dsa-linked-list', 'dsa-stack', 'dsa-queue'],
    prerequisites: ['cs-stack-vs-heap'],
    relatedIds: ['cs-cache-locality'],
    vizId: 'memory-ds',
    resources: [],
  },
  {
    id: 'dsa-array',
    schoolId: 'cs-dsa',
    parentId: 'dsa-linear',
    title: 'Arrays & Dynamic Arrays (Contiguous RAM)',
    shortTitle: 'Arrays',
    tier: 'endpoint',
    status: 'Draft',
    summary: 'Same-sized slots laid back-to-back in memory giving instant O(1) index math: address = base + (index × elementSize).',
    whyItExists:
      'Hardware needs instant random access without searching. Contiguous layout enables direct arithmetic address jumps and blazing L1 cache locality.',
    beforeItBroke:
      'Separate scattered variables could not be indexed by a loop variable or iterated efficiently.',
    explorerNote:
      'Imagine numbered lockers bolted side-by-side on one wall: if you know locker #0, you instantly jump to locker #42 in one step.',
    engineerNote:
      'Growth policy differs by language & runtime (all keep amortized O(1) append with occasional O(n) copy spikes): OpenJDK ArrayList uses 1.5x (old + old/2; Javadoc leaves exact policy unspecified); Go slices grow ~2x when small and taper toward 1.25x when large; C++ std::vector standard only requires exponential growth (MSVC uses 1.5x, libstdc++/libc++ typically 2x); JS engine factors are implementation-defined (UNVERIFIED across engines). Middle insert/delete is O(n) shift.',
    complexity: 'Access O(1) · Append O(1)* · Mid-Insert O(n)',
    tags: ['array', 'contiguous', 'ram', 'cache'],
    children: [],
    prerequisites: ['cs-stack-vs-heap'],
    relatedIds: ['dsa-linked-list', 'cs-cache-locality'],
    vizId: 'memory-ds',
    comparison: {
      leftLabel: 'Array / Dynamic Array',
      rightLabel: 'Linked List',
      rows: [
        { dimension: 'RAM layout', left: 'Contiguous block', right: 'Scattered heap nodes + pointers' },
        { dimension: 'Index lookup [i]', left: 'O(1) direct math', right: 'O(n) pointer hopping' },
        { dimension: 'Head insert/delete', left: 'O(n) element shift', right: 'O(1) pointer rewire' },
        { dimension: 'Memory overhead', left: '0 bytes/node (+ unused cap)', right: '8–16 bytes pointer(s) per node' },
        { dimension: 'CPU cache locality', left: 'Excellent (64B prefetch)', right: 'Poor (cache misses each hop)' },
      ],
    },
    resources: [
      { title: 'Java SE 21 Spec — Chapter 10: Arrays', url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html', kind: 'Spec' },
      { title: 'Dev.java — Creating Arrays', url: 'https://dev.java/learn/language-basics/arrays/', kind: 'Guide' },
      { title: 'JDK 21 Javadoc — ArrayList', url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html', kind: 'Docs' },
      { title: 'PostgreSQL Docs — Arrays', url: 'https://www.postgresql.org/docs/current/arrays.html', kind: 'Docs' },
    ],
  },
  {
    id: 'dsa-linked-list',
    schoolId: 'cs-dsa',
    parentId: 'dsa-linear',
    title: 'Linked Lists (Non-Contiguous Pointer Chains)',
    shortTitle: 'Linked List',
    tier: 'endpoint',
    summary: 'Heap nodes holding value + next/prev memory addresses — no contiguous block required, instant O(1) splicing at a known pointer.',
    whyItExists:
      'Arrays fail when RAM cannot spare one huge contiguous block or when frequent splicing at head/known nodes cannot afford O(n) shifting.',
    beforeItBroke:
      'Inserting at index 0 of a 1,000,000-item array forces 1,000,000 memory copies; resizing requires allocating a fresh contiguous block.',
    explorerNote:
      'Think of a treasure hunt: each box can sit anywhere in the warehouse because it holds a sticky note pointing to the exact address of the next box. (Note: typed languages still store the same payload type per node unless wrapped in a union/variant.)',
    engineerNote:
      'Singly = 1 next pointer; Doubly = prev + next enabling O(1) removal given node handle (essential for LRU Cache = HashMap + Doubly Linked List). Avoid for pure sequential scans.',
    complexity: 'Access O(n) · Known-node Splice O(1)',
    tags: ['linked-list', 'pointers', 'lru-cache'],
    children: [],
    prerequisites: ['dsa-array'],
    relatedIds: ['dsa-array', 'dsa-hashmap'],
    vizId: 'memory-ds',
    codeSample: {
      language: 'cpp',
      label: 'Singly linked list node structure',
      snippet: `struct Node {\n  int value;       // payload (e.g., 4 bytes)\n  Node* next;      // 8-byte memory address to next node\n};\n// Inserting at head requires zero shifting:\nvoid pushFront(Node*& head, int v) {\n  head = new Node{v, head};\n}`,
    },
    resources: [],
  },
  {
    id: 'dsa-stack',
    schoolId: 'cs-dsa',
    parentId: 'dsa-linear',
    title: 'Stacks (LIFO Discipline)',
    shortTitle: 'Stack',
    tier: 'endpoint',
    summary: 'Last-In, First-Out structure powering function call frames, undo/redo history, syntax parsing, and DFS traversal.',
    whyItExists:
      'Nested work (calling A → B → C, matching brackets, backtracking) must unwind in the exact reverse order it opened.',
    beforeItBroke:
      'Allowing arbitrary mid-array mutations breaks undo correctness and nested state restoration.',
    explorerNote:
      'Like a stack of plates: the last plate placed on top is always the first one you lift off.',
    engineerNote:
      'Backed by a contiguous array or linked list. Monotonic stacks solve "next greater element", histogram area, and sliding-window max in strict O(n).',
    complexity: 'Push/Pop/Peek O(1)',
    tags: ['stack', 'lifo', 'monotonic-stack', 'dfs'],
    children: [],
    prerequisites: ['dsa-array'],
    relatedIds: ['cs-stack-vs-heap', 'dsa-patterns-topic'],
    vizId: 'memory-ds',
    resources: [],
  },
  {
    id: 'dsa-queue',
    schoolId: 'cs-dsa',
    parentId: 'dsa-linear',
    title: 'Queues, Deques & Circular Buffers (FIFO)',
    shortTitle: 'Queue',
    tier: 'endpoint',
    summary: 'First-In, First-Out fairness powering BFS, rate limiters, OS job schedulers, and async message buffers.',
    whyItExists:
      'Requests must be processed in arrival order so earlier jobs don’t starve behind newer ones.',
    beforeItBroke:
      'Using a plain array and popping index 0 costs O(n) shift per dequeue; a circular ring buffer fixes it back to O(1).',
    explorerNote:
      'A coffee shop line: first person in is first person served — fair and predictable.',
    engineerNote:
      'Implement bounded ring buffers with head/tail modulo indices for zero-allocation queues in audio, networking, and lock-free pipelines.',
    complexity: 'Enqueue/Dequeue O(1)',
    tags: ['queue', 'fifo', 'bfs', 'ring-buffer'],
    children: [],
    prerequisites: ['dsa-array'],
    relatedIds: ['sys-queues', 'dsa-graphs'],
    vizId: 'memory-ds',
    resources: [],
  },
  {
    id: 'dsa-associative',
    schoolId: 'cs-dsa',
    parentId: 'dsa-pillar',
    title: 'Hash Maps, Hash Sets & Probabilistic Filters',
    shortTitle: 'Hash Maps',
    tier: 'topic',
    summary: 'Turning arbitrary keys into instant O(1) array bucket indices via hashing — plus Bloom filters for tiny-RAM checks.',
    whyItExists:
      'Finding a user by email inside 10M array entries costs O(n). A hash function computes the bucket index directly.',
    beforeItBroke:
      'Linear scans stall login/lookup paths; binary search requires keeping keys sorted (O(n) insert).',
    explorerNote:
      'A coat-check ticket machine: hand in "Alice", it mathematically calculates "Hook #17" without reading every tag.',
    engineerNote:
      'Handle collisions via separate chaining or open addressing (Robin Hood / SwissTable). Resize when load factor exceeds ~0.75. Guard against hash-flooding DoS using randomized SipHash.',
    complexity: 'Avg O(1) · Worst O(n) on collision',
    tags: ['hashmap', 'hashing', 'bloom-filter', 'lookup'],
    children: ['dsa-hashmap', 'dsa-bloom-filter'],
    prerequisites: ['dsa-array'],
    relatedIds: ['sys-caching', 'dbms-indexing'],
    vizId: 'memory-ds',
    resources: [],
  },
  {
    id: 'dsa-hashmap',
    schoolId: 'cs-dsa',
    parentId: 'dsa-associative',
    title: 'Hash Table Collisions, Load Factor & Rehash',
    shortTitle: 'Hash Internals',
    tier: 'endpoint',
    summary: 'How keys map to buckets, why collisions happen (Pigeonhole Principle), and how tables stay O(1) while growing.',
    whyItExists:
      'Infinite keys must squeeze into finite array slots, so two keys will eventually land on the same index.',
    beforeItBroke:
      'Overwriting colliding buckets loses data; never resizing degrades O(1) lookup silently into O(n) lists.',
    explorerNote:
      'When more than ~3/4 of the coat hooks fill up, double the wall size and hang every coat in its fresh spot.',
    engineerNote:
      'SwissTable (Go/Rust/Abseil) uses SIMD metadata bytes to probe 16 slots at once with far better cache locality than linked chaining.',
    tags: ['hashmap', 'collisions', 'swisstable'],
    children: [],
    prerequisites: [],
    relatedIds: ['dsa-linked-list', 'sys-consistent-hashing'],
    vizId: 'memory-ds',
    resources: [],
  },
  {
    id: 'dsa-bloom-filter',
    schoolId: 'cs-dsa',
    parentId: 'dsa-associative',
    title: 'Bloom Filters (Probabilistic Set)',
    shortTitle: 'Bloom Filter',
    tier: 'endpoint',
    summary: 'Bit array + k hashes that proves "DEFINITELY NOT present" in bytes — saving massive disk/DB lookups.',
    whyItExists:
      'Checking 1 billion URLs or SSTable keys in RAM with a HashSet takes gigabytes; a Bloom filter fits in megabytes.',
    beforeItBroke:
      'Disk-backed databases wasted I/O probing files for keys that didn’t even exist.',
    explorerNote:
      'Zero false negatives, tiny tunable false positives — if it says "not here", skip the expensive trip completely.',
    engineerNote:
      'Used inside RocksDB, Cassandra, Chrome Safe Browsing, and CDN caches to skip cold misses.',
    complexity: 'O(k) time · ~10 bits/key for 1% FP',
    tags: ['bloom-filter', 'probabilistic', 'dbms'],
    children: [],
    prerequisites: ['dsa-hashmap'],
    relatedIds: ['dbms-pillar', 'sys-caching'],
    resources: [],
  },
  {
    id: 'dsa-trees-heaps',
    schoolId: 'cs-dsa',
    parentId: 'dsa-pillar',
    title: 'Trees, BST, B+ Trees, Tries & Binary Heaps',
    shortTitle: 'Trees & Heaps',
    tier: 'topic',
    summary: 'Hierarchical structures powering sorted lookups, autocomplete, priority schedulers, and every disk database index.',
    whyItExists:
      'Hash maps cannot answer range queries ("price between 100 and 500") or return items in sorted/priority order.',
    beforeItBroke:
      'Unbalanced binary trees degenerate into O(n) linked lists; binary trees waste disk seeks compared to wide B+ Trees.',
    explorerNote:
      'Trees turn searching 1,000,000 items into ~20 yes/no decisions instead of a million checks.',
    engineerNote:
      'Know the triad: Red-Black/AVL (RAM sorted maps), B+ Tree (high fan-out disk pages for SQL), Binary Heap (array-backed O(log n) priority queue).',
    tags: ['trees', 'bst', 'btree', 'heap', 'trie'],
    children: ['dsa-heap', 'dsa-btree', 'dsa-trie'],
    prerequisites: ['dsa-array'],
    relatedIds: ['dbms-indexing', 'sys-kubernetes'],
    vizId: 'heap-btree',
    resources: [],
  },
  {
    id: 'dsa-heap',
    schoolId: 'cs-dsa',
    parentId: 'dsa-trees-heaps',
    title: 'Binary Heaps & Priority Queues',
    shortTitle: 'Heaps',
    tier: 'endpoint',
    summary: 'A complete binary tree stored flat inside a contiguous array (left = 2i+1, right = 2i+2) keeping the min or max at index 0.',
    whyItExists:
      'Schedulers, Dijkstra, Top-K rankings, and median streams constantly need the single smallest/largest element without sorting everything.',
    beforeItBroke:
      'Re-sorting on every insert costs O(n log n); scanning an unsorted list costs O(n) per extraction.',
    explorerNote:
      'A company org chart where every manager simply outranks their direct reports — the CEO (min or max) is always instantly reachable at index 0.',
    engineerNote:
      'No child pointers needed! Building a heap from n items via Floyd bottom-up heapify takes O(n), not O(n log n).',
    complexity: 'Peek O(1) · Push/Pop O(log n) · Build O(n)',
    tags: ['heap', 'priority-queue', 'top-k'],
    children: [],
    prerequisites: ['dsa-array'],
    relatedIds: ['dsa-graphs', 'sys-kubernetes'],
    vizId: 'heap-btree',
    resources: [],
  },
  {
    id: 'dsa-btree',
    schoolId: 'cs-dsa',
    parentId: 'dsa-trees-heaps',
    title: 'B-Trees & B+ Trees (Why Databases Use Them)',
    shortTitle: 'B+ Trees',
    tier: 'endpoint',
    summary: 'Wide, balanced multi-way trees aligned to 4–16 KB disk pages so billions of rows sit only 3–4 hops deep.',
    whyItExists:
      'Binary trees make ~30 random disk hops for 1B rows; B+ Trees pack hundreds of keys per node and link leaves for fast range scans.',
    beforeItBroke:
      'Deep binary pointers thrashed SSD/HDD read latency and destroyed BETWEEN / ORDER BY query speed.',
    explorerNote:
      'Like a library floor directory → aisle sign → shelf label → linked books: 3 glances reach any book in millions.',
    engineerNote:
      'PostgreSQL and MySQL InnoDB store internal routing keys separately and keep ordered leaf pages doubly linked for sequential range scans.',
    complexity: 'Point & Range Lookup O(log_B n) ~3–4 I/Os',
    tags: ['btree', 'dbms', 'index', 'disk'],
    children: [],
    prerequisites: ['dsa-array'],
    relatedIds: ['dbms-indexing', 'dbms-acid-node'],
    vizId: 'heap-btree',
    resources: [
      { title: 'PostgreSQL B-Tree Index Internals', url: 'https://www.postgresql.org/docs/current/btree.html', kind: 'Docs' },
    ],
  },
  {
    id: 'dsa-trie',
    schoolId: 'cs-dsa',
    parentId: 'dsa-trees-heaps',
    title: 'Tries (Prefix Trees)',
    shortTitle: 'Tries',
    tier: 'endpoint',
    summary: 'Character-by-character branching trees for instant prefix autocomplete, IP routing, and spell checking.',
    whyItExists:
      'Hash maps only match exact full words; finding every word starting with "foun" requires scanning every key.',
    beforeItBroke:
      'SQL LIKE "%prefix%" or full-dictionary scans lag live search-as-you-type UIs.',
    explorerNote:
      'Words sharing a beginning share the same trunk branch — "found", "founder", and "foundation" diverge only at their differing letters.',
    engineerNote:
      'Compress single-child chains into Radix/Patricia trees to cut memory dramatically (used in Go HTTP routers and longest-prefix IP matching).',
    complexity: 'Lookup O(L) where L = word length',
    tags: ['trie', 'autocomplete', 'prefix'],
    children: [],
    prerequisites: [],
    relatedIds: ['dbms-pillar'],
    resources: [],
  },
  {
    id: 'dsa-graphs',
    schoolId: 'cs-dsa',
    parentId: 'dsa-pillar',
    title: 'Graphs, DAGs, Shortest Paths & Union-Find',
    shortTitle: 'Graphs',
    tier: 'topic',
    summary: 'Vertices + edges modeling maps, social networks, build dependencies, compiler schedules, and this very Atlas.',
    whyItExists:
      'Real relationships have cycles, multiple parents, and weighted hops that strict trees cannot express.',
    beforeItBroke:
      'Duplicating shared nodes inside trees explodes data size and breaks shortest-path or cycle detection.',
    explorerNote:
      'Cities connected by flights of different prices: BFS finds fewest stops; Dijkstra finds cheapest ticket; Topological Sort orders prerequisites.',
    engineerNote:
      'Use Adjacency Lists for sparse graphs (V+E) vs. Matrices for dense graphs (V²). Kahn’s algorithm detects cycles in build/program-dependency DAGs.',
    complexity: 'BFS/DFS O(V+E) · Dijkstra O((V+E) log V)',
    tags: ['graphs', 'dag', 'dijkstra', 'union-find'],
    children: ['dsa-union-find'],
    prerequisites: ['dsa-queue', 'dsa-heap'],
    relatedIds: ['pm-critical-path'],
    vizId: 'dsa-patterns',
    resources: [],
  },
  {
    id: 'dsa-union-find',
    schoolId: 'cs-dsa',
    parentId: 'dsa-graphs',
    title: 'Union-Find (Disjoint Set Union)',
    shortTitle: 'Union-Find',
    tier: 'endpoint',
    summary: 'Tracks dynamically connected components in near-constant O(α(n)) time using path compression and union by rank.',
    whyItExists:
      'Re-running BFS/DFS after every new edge to check "are A and B already connected?" is painfully slow.',
    beforeItBroke:
      'Dynamic network connectivity and Kruskal’s MST bogged down under repeated traversals.',
    explorerNote:
      'Every team picks a captain; merging teams links one captain under another, and asking "same team?" checks both captains.',
    engineerNote:
      'Inverse Ackermann α(n) ≤ 4 for every practical input size in the universe.',
    complexity: 'O(α(n)) amortized ≈ O(1)',
    tags: ['union-find', 'dsu', 'mst'],
    children: [],
    prerequisites: [],
    relatedIds: ['dsa-graphs'],
    resources: [],
  },
  {
    id: 'dsa-patterns-topic',
    schoolId: 'cs-dsa',
    parentId: 'dsa-pillar',
    title: 'All 16 DSA Problem-Solving Patterns',
    shortTitle: '16 DSA Patterns',
    tier: 'endpoint',
    summary: 'Stop memorizing solutions. Recognize the repeating structural trigger (Two Pointers, Sliding Window, Monotonic Stack, DP…) and deploy the right template.',
    whyItExists:
      'Thousands of coding problems compress into ~16 reusable algorithmic invariants.',
    beforeItBroke:
      'Practicing random questions without grouping patterns makes every new question feel brand new under interview pressure.',
    explorerNote:
      'See "contiguous subarray"? Try Sliding Window. See "sorted pair"? Try Two Pointers. See "overlapping choices"? Try Dynamic Programming.',
    engineerNote:
      'Explore all 16 pattern cards, triggers, templates, and pitfalls inside the interactive stepper below.',
    tags: ['patterns', 'sliding-window', 'two-pointers', 'dp'],
    children: [],
    prerequisites: ['dsa-linear', 'dsa-trees-heaps', 'dsa-graphs'],
    relatedIds: ['dsa-pillar'],
    vizId: 'dsa-patterns',
    prompt: {
      title: 'Pattern-Recognition Coaching Prompt',
      badPrompt: 'Solve LeetCode 76 for me.',
      goodPrompt:
        'Do NOT give me full code first. Given problem "[paste prompt]": (1) identify which of the 16 DSA patterns fits and the exact wording trigger, (2) state the brute-force complexity vs target complexity, (3) explain the loop invariant in 2 sentences, (4) show a dry-run table on a 6-element input, then give clean [Go/C++/Java/Python] code.',
      whyItWorks: [
        'Prevents passive answer copying and builds genuine trigger recognition.',
        'Forces explicit invariant + dry-run table before syntax.',
      ],
    },
    resources: [],
  },
];
