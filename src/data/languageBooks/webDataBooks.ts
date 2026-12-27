import type { LanguageBook } from '../../types/languageBook';

export const WEB_DATA_BOOKS: Record<string, LanguageBook> = {
  python: {
    langId: 'python',
    name: 'Python',
    tagline: 'Readable General-Purpose & AI Flagship — Bytecode, GIL, Comprehensions, OOP & asyncio',
    motto: 'Readability counts; executable pseudocode backed by C/CUDA speed.',
    year: 1991,
    paradigm: 'Multi-Paradigm (OOP · Procedural · Functional)',
    typing: 'Dynamic, Strong (plus optional `mypy` Type Hints)',
    fileExt: '.py',
    compileRunCmd: 'python3 app.py',
    originStory: 'Created by Guido van Rossum for clarity over cryptic punctuation. Today it powers almost the entire AI/ML/DL ecosystem (PyTorch, NumPy, FastAPI) by gluing friendly Python syntax onto blazing C/C++/CUDA tensor kernels.',
    executionSummary: 'CPython compiles `.py` into cached `.pyc` bytecode executed by a stack-based VM. Classic GIL limits parallel CPU threads; heavy AI math releases the GIL inside C/CUDA extensions (or uses multiprocessing / Python 3.13t free-threading).',
    asciiPipeline: `[app.py] --(CPython Compiler)--> [__pycache__/*.pyc Bytecode] --> [PVM Eval Loop + GIL]
                                                                    \\-> [C / CUDA Kernels (NumPy / PyTorch)]`,
    topicMapAscii: `PYTHON MAP: [Indentation & Dynamic Types] -> [Relational & Chained 1<x<5!] -> [if/elif/else & match]
  -> [for/while + Comprehensions] -> [Functions / *args / Closures / Decorators]
  -> [list / tuple / dict / set] -> [OOP Classes, __init__, dunders] -> [Exceptions & with] -> [asyncio & Type Hints]`,
    chapters: [
      {
        id: 'py-basics',
        title: '1. Types, Chained Relational Ops & Pythonic Loops',
        badge: 'Basics',
        summary: 'Python allows clean math-style chaining `1 <= x <= 10` and concise list comprehensions.',
        explanation: ['Indentation defines scope (4 spaces, never mix tabs). `None` is Python’s null; compare with `is None`, never `== None`!'],
        code: `scores = [14, 28, 42, 56]
hot = [s for s in scores if 20 <= s <= 50]  # chained relational + comprehension!
for idx, val in enumerate(hot, start=1):
    print(f"{idx}. score={val}")
print("Arbitrary big int:", 2 ** 100)      # Python ints NEVER overflow!`,
        output: `1. score=28\n2. score=42\nArbitrary big int: 1267650600228229401496703205376`,
      },
      {
        id: 'py-functions-oop',
        title: '2. Functions, Mutable Default Trap, Classes & `@dataclass`',
        badge: 'OOP & Traps',
        summary: 'The #1 Python bug: `def add(item, box=[])` shares ONE list across EVERY call!',
        explanation: ['Default parameter values evaluate ONCE at function definition time. Always default to `None` and allocate `[]` inside the body.', 'Use `@dataclass` to skip repetitive `__init__` / `__repr__` / `__eq__` boilerplate.'],
        code: `from dataclasses import dataclass

def add_safe(item: str, box: list[str] | None = None) -> list[str]:
    if box is None:
        box = []                           # fresh list per call!
    box.append(item)
    return box

@dataclass
class Course:
    name: str
    lessons: int

print(add_safe("DSA"), add_safe("K8s"))
print(Course("Founder's Desk", 129))`,
        output: `['DSA'] ['K8s']\nCourse(name="Founder's Desk", lessons=129)`,
        pitfalls: ['`is` checks memory identity; `==` checks equality. Never write `if a == None` — write `if a is None`.'],
      },
    ],
    interviewQuestions: [
      { q: 'What is the GIL in Python?', a: 'Global Interpreter Lock ensures only one thread executes Python bytecode at a time in classic CPython, making threads great for I/O wait (APIs/files) while CPU-bound math uses C extensions or `multiprocessing`.' },
      { q: '`list` vs `tuple` vs `set` vs `dict`?', a: '`list`: ordered mutable dynamic array. `tuple`: immutable record (hashable!). `set`: O(1) unique membership hash table. `dict`: O(1) insertion-ordered key→value hash table.' },
    ],
    miniProject: {
      title: 'Log Analyzer with Counter & Generator',
      goal: 'Stream large logs lazily with O(1) memory overhead.',
      steps: ['Yield lines via generator (`yield`).', 'Aggregate counts with `collections.Counter`.'],
      code: `from collections import Counter
lines = ["INFO ok", "ERROR db", "INFO hit", "ERROR db"]
counts = Counter(line.split()[0] for line in lines)
print(dict(counts))`,
    },
    aiPrompt: 'Write Python 3.12 with full type hints, `dataclass` / Pydantic validation, `pathlib`, zero mutable default args, and `pytest` tests for [task].',
  },

  javascript: {
    langId: 'javascript',
    name: 'JavaScript',
    tagline: 'The Language of the Web — V8 JIT, Closures, Prototypes, Promises & Event Loop',
    motto: 'Runs in every browser on Earth AND on servers via Node.js / Deno / Bun.',
    year: 1995,
    paradigm: 'Event-Driven · Multi-Paradigm (FP + Prototype OOP)',
    typing: 'Dynamic, Weak (use TypeScript in teams!)',
    fileExt: '.js / .mjs',
    compileRunCmd: 'node app.js',
    originStory: 'Prototyped in 10 days by Brendan Eich for Netscape. Despite quirks (`typeof null === "object"`, `==` coercion), modern ES2024 + V8 JIT made JavaScript the universal UI & full-stack runtime.',
    executionSummary: 'Single Call Stack executes JS synchronously while C++ Web APIs/libuv handle timers & network off-thread, feeding Microtask Queue (Promises) BEFORE Macrotask Queue (`setTimeout`).',
    asciiPipeline: `[app.js] -> [V8 Ignition Bytecode] -> [TurboFan JIT] -> [Call Stack]\n  Off-thread Web APIs -> [Microtask Queue (Promise)] -> [Macrotask Queue] -> Paint`,
    topicMapAscii: `JS MAP: [const/let (never var)] -> [=== vs ==] -> [if/switch/loops/for..of]
  -> [Functions & Closures] -> [Arrays .map/.filter/.reduce] -> [Objects/Prototypes/class]
  -> [this Binding] -> [Event Loop · Promises · async/await]`,
    chapters: [
      {
        id: 'js-core',
        title: '1. `const`/`let`, Strict Equality (`===`), Loops & Closures',
        badge: 'Core',
        summary: 'Always use `const` by default and `===` forever — avoid `==` coercion landmines.',
        explanation: ['A **closure** lets an inner function remember outer variables even after the outer function returned — the backbone of React hooks, debouncing, and private state!'],
        code: `function makeCounter(start = 0) {
  let count = start;                  // remembered privately by closure!
  return () => ++count;
}
const next = makeCounter(10);
console.log(next(), next());          // 11 12
console.log(0 === false, 0 == false); // false true (use ===!)
for (const n of [1, 2, 3]) {
  if (n % 2 === 1) console.log("odd:", n);
}`,
        output: `11 12\nfalse true\nodd: 1\nodd: 3`,
      },
      {
        id: 'js-eventloop',
        title: '2. Microtask vs. Macrotask & `async/await`',
        badge: 'Async',
        summary: 'Why `Promise.resolve().then(...)` ALWAYS runs before `setTimeout(..., 0)`.',
        explanation: ['Event loop drains the ENTIRE microtask queue before picking the next timer/I/O macrotask.'],
        code: `console.log("1. sync start");
setTimeout(() => console.log("4. macrotask timeout"), 0);
Promise.resolve().then(() => console.log("3. microtask promise"));
console.log("2. sync end");`,
        output: `1. sync start\n2. sync end\n3. microtask promise\n4. macrotask timeout`,
      },
    ],
    interviewQuestions: [
      { q: 'Why avoid `var`?', a: '`var` is function-scoped and hoisted as `undefined`, leaking out of `if`/`for` blocks. `let`/`const` are block-scoped with Temporal Dead Zone safety.' },
      { q: 'Difference between `Promise.all` and `Promise.allSettled`?', a: '`Promise.all` rejects immediately if any one fails; `allSettled` waits for all and returns status per promise.' },
    ],
    miniProject: {
      title: 'Debounce Helper Using Closure + Timer',
      goal: 'Avoid firing 20 API calls while a user types a search query.',
      steps: ['Hold `let timer` inside outer closure.', 'Clear previous timer on each keypress.'],
      code: `export function debounce(fn, ms = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}`,
    },
    aiPrompt: 'Write strict ES2024 JavaScript with `const`, `===`, `AbortController` fetch timeouts, explicit error handling, and zero mutating side effects for [feature].',
  },

  typescript: {
    langId: 'typescript',
    name: 'TypeScript',
    tagline: 'Structural Type Safety for JavaScript — Catch Bugs Before Code Ships',
    motto: 'JavaScript that scales safely across teams, refactors, and AI codegen.',
    year: 2012,
    paradigm: 'Typed Multi-Paradigm (Structural Types)',
    typing: 'Static (erased at runtime!), Structural',
    fileExt: '.ts / .tsx',
    compileRunCmd: 'tsc --noEmit && node dist/app.js',
    originStory: 'Created by Anders Hejlsberg at Microsoft to catch typos, null crashes, and broken API contracts across large JS apps before users ever see them.',
    executionSummary: 'TypeScript performs compile-time checking, then **erases ALL types completely** to emit plain JS! Always validate external API JSON at runtime (e.g. Zod).',
    asciiPipeline: `[app.ts] --(tsc Type Check + Erase Types)--> [app.js] --> [Browser / Node V8]`,
    topicMapAscii: `TS MAP: [Primitives & Unions] -> [Discriminated Unions] -> [Narrowing] -> [Generics <T>] -> [Utility Types Partial/Pick/Record] -> [Runtime Zod Validation]`,
    chapters: [
      {
        id: 'ts-unions',
        title: '1. Discriminated Unions, Exhaustiveness & Generics',
        badge: 'Types',
        summary: 'Make impossible UI states unrepresentable at compile time.',
        explanation: ['TypeScript uses **structural typing** ("duck typing"): if an object matches `{ id: string }`, it satisfies the interface regardless of class name!'],
        code: `type LoadState<T> =
  | { kind: 'loading' }
  | { kind: 'ok'; data: T }
  | { kind: 'error'; msg: string };

function render<T>(s: LoadState<T>): string {
  switch (s.kind) {
    case 'loading': return 'Skeleton...';
    case 'ok':      return JSON.stringify(s.data);
    case 'error':   return 'ERR: ' + s.msg;
  }
}
console.log(render({ kind: 'ok', data: { nodes: 129 } }));`,
        output: `{"nodes":129}`,
        pitfalls: ['`as MyType` silences the compiler without checking runtime bytes — avoid `any` and unsafe casts!'],
      },
    ],
    interviewQuestions: [{ q: 'Does TypeScript exist at runtime?', a: 'No — types are erased during compilation. Validate untrusted network/form payloads explicitly at runtime.' }],
    miniProject: {
      title: 'Type-Safe Lookup Helper',
      goal: 'Guarantee safe dictionary reads with `Record<K, V>`.',
      steps: ['Define literal union keys.', 'Map values strictly.'],
      code: `type Role = 'admin' | 'member';
const LIMITS: Record<Role, number> = { admin: 1000, member: 100 };`,
    },
    aiPrompt: 'Write strict TypeScript (`strict: true`, zero `any`, discriminated unions, explicit error paths, runtime input checks) for [task].',
  },

  sql: {
    langId: 'sql',
    name: 'SQL',
    tagline: 'Declarative Relational Engine — Exact Execution Order, Joins, Windows, Indexes & ACID',
    motto: 'Tell the database WHAT you want; the Cost-Based Planner decides HOW to fetch it.',
    year: 1974,
    paradigm: 'Declarative Set-Based Relational',
    typing: 'Static Schema (`INT`, `TEXT`, `NUMERIC`, `TIMESTAMPTZ`)',
    fileExt: '.sql',
    compileRunCmd: 'psql "$DATABASE_URL" -f query.sql',
    originStory: 'Grounded in Edgar Codd’s relational algebra. SQL outlived 50 frameworks because declarative math + B+ Trees + ACID transactions scale cleanly across decades.',
    executionSummary: 'Logical order is NOT written order! `FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`.',
    asciiPipeline: `SQL String -> [Parser AST] -> [Cost-Based Planner (Seq vs Index)] -> [Executor] -> [Buffer Pool RAM / SSD]`,
    topicMapAscii: `SQL MAP: [DDL Schema & Keys] -> [CRUD & Parameterized $1] -> [INNER/LEFT Joins] -> [GROUP BY & HAVING] -> [CTEs & Window Functions] -> [B+ Tree EXPLAIN & ACID]`,
    chapters: [
      {
        id: 'sql-exec-order',
        title: '1. Execution Order, Joins, CTEs & Window Functions',
        badge: 'Core',
        summary: 'Why you cannot reference a `SELECT` alias inside `WHERE`, and how window functions beat self-joins.',
        explanation: ['Always parameterize user values (`$1`) to eliminate SQL Injection permanently.'],
        code: `WITH paid AS (
  SELECT user_id, amount_paise,
         SUM(amount_paise) OVER (PARTITION BY user_id) AS user_ltv
  FROM orders
  WHERE status = 'paid'
)
SELECT user_id, COUNT(*) AS orders_cnt, MAX(user_ltv) AS ltv_paise
FROM paid
GROUP BY user_id
HAVING COUNT(*) >= 1
ORDER BY ltv_paise DESC
LIMIT 10;`,
      },
    ],
    interviewQuestions: [
      { q: '`WHERE` vs `HAVING`?', a: '`WHERE` filters individual rows BEFORE grouping; `HAVING` filters aggregated groups AFTER `GROUP BY`.' },
      { q: 'Why does an index slow down writes slightly?', a: 'Every `INSERT`/`UPDATE`/`DELETE` must maintain both the heap table AND every B+ Tree index structure.' },
    ],
    miniProject: {
      title: 'Inspect Query Plan with `EXPLAIN ANALYZE`',
      goal: 'Eliminate accidental Sequential Scans on large tables.',
      steps: ['Run `EXPLAIN (ANALYZE, BUFFERS) SELECT ...`.', 'Add targeted B+ Tree index on filter/join column.'],
      code: `CREATE INDEX CONCURRENTLY idx_orders_user_status ON orders (user_id, status);`,
    },
    aiPrompt: 'Write PostgreSQL SQL with exact column types (`BIGINT` minor units, `TIMESTAMPTZ`), foreign keys, targeted composite indexes, and parameterized `$1` queries for [schema].',
  },

  ruby: {
    langId: 'ruby',
    name: 'Ruby',
    tagline: 'Developer Happiness & Convention Over Configuration (Ruby on Rails)',
    motto: 'Everything is an object — code designed to read like English.',
    year: 1995,
    paradigm: 'Pure Object-Oriented · Dynamic',
    typing: 'Dynamic, Strong',
    fileExt: '.rb',
    compileRunCmd: 'ruby app.rb',
    originStory: 'Created by Matz in Japan; exploded worldwide with **Ruby on Rails** (Basecamp, Shopify, GitHub).',
    executionSummary: 'YARV bytecode VM (+ modern YJIT optimizing JIT compiler) executes scripts cleanly.',
    asciiPipeline: `[app.rb] -> [YARV Bytecode] -> [YJIT Native Hot Paths]`,
    topicMapAscii: `RUBY MAP: [Objects & Symbols] -> [Blocks / Enumerable] -> [Classes / Modules Mixins] -> [Rails MVC]`,
    chapters: [{
      id: 'rb-core', title: '1. Pure Objects, Blocks & `Enumerable` Pipelines', badge: 'Core',
      summary: 'Even integers carry methods (`3.times { ... }`).',
      explanation: ['Idiomatic Ruby replaces C-style `for` loops with `.each`, `.select`, `.map`, and `.sum`.'],
      code: `scores = [14, 28, 42]
puts "sum=#{scores.select { |n| n >= 20 }.sum}"
3.times { |i| puts "step #{i + 1}" }`,
      output: `sum=70\nstep 1\nstep 2\nstep 3`,
    }],
    interviewQuestions: [{ q: 'String vs Symbol (`:paid`) in Ruby?', a: 'Symbols are immutable interned identifiers ideal for hash keys & statuses; Strings are mutable text.' }],
    miniProject: { title: 'Clean Frequency Counter', goal: 'Use `tally`.', steps: ['Split words.', 'Call `.tally`.'], code: `p "rails ruby rails".split.tally` },
    aiPrompt: 'Write idiomatic Ruby 3.3 / Rails 8 using immutable symbols, ActiveRecord eager loading (avoid N+1), and RSpec tests for [feature].',
  },

  r: {
    langId: 'r',
    name: 'R',
    tagline: 'Statistical Computing, Econometrics, ggplot2 & Bioinformatics Standard',
    motto: 'Built by statisticians for data frames, vectors, and hypothesis testing.',
    year: 1993,
    paradigm: 'Vectorized · Functional · Statistical',
    typing: 'Dynamic',
    fileExt: '.R',
    compileRunCmd: 'Rscript analysis.R',
    originStory: 'Successor to Bell Labs’ S language. Beloved across academia, pharma trials, biostats, and quantitative research.',
    executionSummary: 'Interpreted bytecode VM delegating heavy matrix/vector math to BLAS/LAPACK C & Fortran routines.',
    asciiPipeline: `[analysis.R] -> [R VM] -> [Vectorized C / Fortran BLAS Stats] -> [ggplot2 Plots]`,
    topicMapAscii: `R MAP: [1-Indexed Vectors!] -> [data.frame / tibble] -> [dplyr |> Pipes] -> [lm() & ggplot2]`,
    chapters: [{
      id: 'r-core', title: '1. 1-Indexed Vectors, `<-` Assignment & Pipes (`|>`)', badge: 'Stats',
      summary: 'Operations broadcast cleanly across whole columns without manual loops!',
      explanation: ['Watch out: R array indexing starts at **1**, not 0!'],
      code: `x <- c(10, 20, 30, 40)
hot <- x[x >= 20]
cat("mean=", mean(hot), "first=", hot[1], "\\n")`,
      output: `mean= 30 first= 20`,
    }],
    interviewQuestions: [{ q: 'Why vectorize in R instead of writing `for` loops?', a: 'Vectorized calls execute inside compiled C/Fortran loops, often 50×–200× faster than R-level interpreter iterations.' }],
    miniProject: { title: 'Quick Linear Regression', goal: 'Fit `y ~ x` with `lm()`.', steps: ['Create vectors.', 'Inspect `summary(lm(y ~ x))`.'], code: `x <- 1:5; y <- c(2,4,5,4,5); print(coef(lm(y ~ x)))` },
    aiPrompt: 'Write reproducible R using `tidyverse` (`dplyr`, `ggplot2`), native `|>` pipe, and explicit NA handling for [analysis].',
  },

  julia: {
    langId: 'julia',
    name: 'Julia',
    tagline: 'Python Readability at C/Fortran Scientific Speed (Multiple Dispatch + LLVM JIT)',
    motto: 'Walks like Python, runs like C — solves the two-language problem.',
    year: 2012,
    paradigm: 'Multiple Dispatch · Scientific · Array-First',
    typing: 'Dynamic with Optional Type Annotations & JIT Specialization',
    fileExt: '.jl',
    compileRunCmd: 'julia app.jl',
    originStory: 'Designed at MIT so scientists stop prototyping in slow Python/MATLAB and rewriting everything in C++.',
    executionSummary: 'Specializes every function on argument types via LLVM JIT on first call.',
    asciiPipeline: `[app.jl] -> [Type Inference + Multiple Dispatch] -> [LLVM JIT Native]`,
    topicMapAscii: `JULIA MAP: [1-Indexed Arrays] -> [Multiple Dispatch f(x::Int, y::Float64)] -> [Broadcast .+] -> [DifferentialEquations.jl]`,
    chapters: [{
      id: 'jl-core', title: '1. Multiple Dispatch & Dot Broadcasting', badge: 'Core',
      summary: 'Functions specialize automatically on ALL argument types together.',
      explanation: ['Adding a dot (`f.(arr)`) fuses element-wise loops directly in machine code without allocating temp arrays!'],
      code: `combine(a::Int, b::Int) = a + b
combine(a::String, b::String) = "$a -> $b"
println(combine(3, 4), " | ", combine("JIT", "Fast"))
println([1, 2, 3] .^ 2)`,
      output: `7 | JIT -> Fast\n[1, 4, 9]`,
    }],
    interviewQuestions: [{ q: 'What is Julia’s Time-to-First-Plot tradeoff?', a: 'LLVM compilation happens on first invocation (cold latency), then subsequent numerical loops run at near-C speed.' }],
    miniProject: { title: 'Fused Vector Norm', goal: 'Compute Euclidean norm cleanly.', steps: ['Square broadcast.', 'Sum and take `sqrt`.'], code: `v = [3.0, 4.0]; println(sqrt(sum(v .^ 2)))` },
    aiPrompt: 'Write type-stable Julia with multiple dispatch, fused broadcasting `.`, and zero global untyped hot loops for [model].',
  },

  lua: {
    langId: 'lua',
    name: 'Lua',
    tagline: 'Featherweight Embeddable Scripting Engine (Redis, Nginx, Roblox, Neovim)',
    motto: 'One unified data structure — the Table — powers arrays, maps, and objects.',
    year: 1993,
    paradigm: 'Embeddable · Multi-Paradigm (Tables + Metatables)',
    typing: 'Dynamic',
    fileExt: '.lua',
    compileRunCmd: 'lua app.lua',
    originStory: 'Built in Brazil (PUC-Rio); tiny C core (<300 KB) embedded everywhere from Redis atomic scripts to Roblox games and Neovim configs.',
    executionSummary: 'Compiles rapidly to register-based bytecode (LuaJIT rivals C speed!).',
    asciiPipeline: `[script.lua] -> [Tiny Embeddable Lua/LuaJIT VM inside C Host (Redis/Nginx/Game)]`,
    topicMapAscii: `LUA MAP: [local Vars] -> [1-Indexed Tables {}] -> [Metatables OOP] -> [Coroutines & Redis EVAL]`,
    chapters: [{
      id: 'lua-core', title: '1. `local` Scope, 1-Indexed Tables & Loops', badge: 'Core',
      summary: 'Always prefix variables with `local` — omitting it silently leaks globals!',
      explanation: ['`~=` means not-equal in Lua (NOT `!=`!). Tables serve as both arrays and hash maps.'],
      code: `local nums = {10, 20, 30}
local sum = 0
for i = 1, #nums do
  if nums[i] ~= 20 then sum = sum + nums[i] end
end
print("sum=" .. sum)`,
      output: `sum=40`,
    }],
    interviewQuestions: [{ q: 'Why does Redis embed Lua?', a: 'Executes compound check-and-update logic (like token-bucket rate limiting) atomically on the server in one round-trip.' }],
    miniProject: { title: 'Atomic Counter Script Concept', goal: 'Increment + set TTL atomically.', steps: ['Call `INCR`.', 'If 1, call `EXPIRE`.'], code: `local c = 1; if c == 1 then print("Set TTL 60s") end` },
    aiPrompt: 'Write minimal Lua using strictly `local` variables, zero global leaks, and clear `KEYS`/`ARGV` handling for Redis or Neovim.',
  },

  bash: {
    langId: 'bash',
    name: 'Bash / POSIX Shell',
    tagline: 'DevOps Glue — Pipes, Streams (`stdin`/`stdout`/`stderr`), Exit Codes & Automation',
    motto: 'Compose tiny single-purpose Unix tools into lethal automation pipelines.',
    year: 1989,
    paradigm: 'Command-Pipeline Scripting',
    typing: 'Untyped Text Streams',
    fileExt: '.sh',
    compileRunCmd: 'bash -euo pipefail script.sh',
    originStory: 'Successor to the 1979 Bourne shell (`sh`). Every Dockerfile, CI/CD job, SSH recovery, and Linux cron relies on shell fluency.',
    executionSummary: 'Interprets line-by-line, spawning OS child processes wired via file descriptors `0` (stdin), `1` (stdout), `2` (stderr).',
    asciiPipeline: `stdin(0) -> [cmd1] --pipe stdout(1)--> [cmd2] -> output   (errors -> stderr(2))`,
    topicMapAscii: `BASH MAP: [set -euo pipefail] -> [Quote "$VAR"] -> [if [[ ... ]]] -> [for/while read] -> [Pipes | grep/awk/jq]`,
    chapters: [{
      id: 'bash-safe', title: '1. Safe Header, Quoting & Conditional Loops', badge: 'Safety',
      summary: 'Always start prod scripts with `set -euo pipefail` and ALWAYS double-quote `"$var"`!',
      explanation: ['`-e` exits on error, `-u` errors on unset variable, `-o pipefail` catches broken middle pipes!'],
      code: `#!/usr/bin/env bash
set -euo pipefail

items=("api" "redis" "postgres")
for svc in "\${items[@]}"; do
  if [[ "$svc" != "legacy" ]]; then
    printf "check: %s\\n" "$svc"
  fi
done`,
      output: `check: api\ncheck: redis\ncheck: postgres`,
      pitfalls: ['Unquoted `$file` explodes on filenames containing spaces!'],
    }],
    interviewQuestions: [{ q: 'What does `2>&1` mean?', a: 'Redirects stderr (fd 2) into wherever stdout (fd 1) currently points so both streams capture together.' }],
    miniProject: { title: 'Disk & Error Check Guard', goal: 'Fail fast if required env var missing.', steps: ['Use `${VAR:?msg}` expansion.'], code: `NAME="\${APP_ENV:-dev}"; echo "Running env=$NAME"` },
    aiPrompt: 'Write POSIX-clean safe Bash with `set -euo pipefail`, double-quoted variables, `mktemp` cleanup trap, and `shellcheck` compliance.',
  },

  matlab: {
    langId: 'matlab',
    name: 'MATLAB',
    tagline: 'Matrix-First Engineering — Signal Processing, Control Systems & Robotics Simulink',
    motto: 'Everything is a 2D matrix; linear algebra reads straight off the textbook.',
    year: 1984,
    paradigm: 'Matrix-Oriented · Numerical Engineering',
    typing: 'Dynamic (double-precision matrices default)',
    fileExt: '.m',
    compileRunCmd: 'matlab -batch "run(\'script.m\')"',
    originStory: 'Built by Cleve Moler so engineering students could solve linear systems effortlessly without writing verbose Fortran.',
    executionSummary: 'JIT-accelerated array engine backed by LAPACK/MKL native libraries.',
    asciiPipeline: `[script.m] -> [Matrix JIT + LAPACK / Simulink] -> [Control/DSP Plots]`,
    topicMapAscii: `MATLAB MAP: [1-Indexed Matrices] -> [Element-wise .* ./] -> [A \\ b Solve] -> [Control/FFT Toolboxes]`,
    chapters: [{
      id: 'mat-core', title: '1. Matrix Solve (`\\`) vs. Element-Wise (`.*`)', badge: 'Math',
      summary: 'A dot changes matrix multiply (`*`) into element-wise multiply (`.*`)!',
      explanation: ['Use `A \\ b` (Gaussian elimination) rather than slow numerically unstable `inv(A) * b`.'],
      code: `A = [2 1; 1 3];
b = [5; 5];
x = A \\ b;      % solves linear system cleanly -> [2; 1]
disp(x');`,
      output: `     2     1`,
    }],
    interviewQuestions: [{ q: 'Why `A \\ b` instead of `inv(A) * b`?', a: 'Faster and vastly more numerically accurate for ill-conditioned matrices.' }],
    miniProject: { title: 'Simple Moving Average Filter', goal: 'Smooth noisy sensor data.', steps: ['Use `movmean(signal, 3)`.'], code: `s = [1, 5, 2, 8, 3]; disp(movmean(s, 3));` },
    aiPrompt: 'Write clean vectorized MATLAB using `A \\ b`, explicit dot-operators `.*`, and preallocated arrays (avoid growing arrays in loops).',
  },
};
