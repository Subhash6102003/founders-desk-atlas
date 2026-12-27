import type { LanguageBook } from '../../types/languageBook';

export const BACKEND_MOBILE_BOOKS: Record<string, LanguageBook> = {
  go: {
    langId: 'go',
    name: 'Go',
    tagline: 'Cloud-Native Simplicity — Fast Static Binaries, Goroutines, Channels & Interfaces',
    motto: 'Do not communicate by sharing memory; share memory by communicating.',
    year: 2009,
    paradigm: 'Concurrent · Procedural + Composition · Structural Interfaces',
    typing: 'Static, Strong, Inferred (`:=`)',
    fileExt: '.go',
    compileRunCmd: 'go run main.go',
    originStory: 'Built at Google (Griesemer, Pike, Thompson) when C++ builds took 45 minutes and multicore cloud services needed simple, readable concurrency. Powers Docker, Kubernetes, Prometheus, Terraform, and high-throughput APIs.',
    executionSummary: 'Compiles rapidly straight into one tiny self-contained static native binary (~10 MB) carrying a fast concurrent low-latency GC and M:N Goroutine scheduler.',
    asciiPipeline: `[main.go] --(go build)--> [Single Static Native Binary + Runtime Scheduler + GC]`,
    topicMapAscii: `GO MAP: [:= & Zero Values] -> [Relational Ops] -> [if / switch (no break)] -> [ONLY for Loop!]
  -> [Slices vs Maps] -> [Multiple Return Errors] -> [Structs + Implicit Interfaces]
  -> [Goroutines + Channels + select] -> [net/http & context.Context]`,
    chapters: [
      {
        id: 'go-basics',
        title: '1. Zero Values, `:=`, Relational Ops & Go’s ONLY Loop (`for`)',
        badge: 'Basics',
        summary: 'Go deleted `while` and `do-while` on purpose — one `for` syntax handles every loop cleanly.',
        explanation: ['Every declared variable gets a safe zero value (`0`, `""`, `false`, `nil`).', 'Unused variables and unused imports fail compilation — keeping codebases lean.'],
        code: `package main
import "fmt"

func main() {
    nums := []int{14, 28, 42}
    sum := 0
    for _, n := range nums {           // for-each loop
        if n >= 20 && n != 99 { sum += n }
    }
    i := 1
    for i < 8 { i *= 2 }               // while-style using for!
    fmt.Println("sum=", sum, "pow2=", i)
}`,
        output: `sum= 70 pow2= 8`,
      },
      {
        id: 'go-interfaces-errors',
        title: '2. Structs, Implicit Interfaces (Polymorphism) & Explicit Errors',
        badge: 'Design',
        summary: 'No `implements` keyword — any type with the matching method satisfies the interface automatically!',
        explanation: ['Errors are ordinary returned values (`if err != nil`), never hidden invisible stack throws.'],
        code: `package main
import ("errors"; "fmt")

type Payer interface { Pay(paise int64) error }
type Upi struct{}
func (Upi) Pay(p int64) error {
    if p <= 0 { return errors.New("amount must be > 0") }
    fmt.Println("UPI OK:", p)
    return nil
}

func main() {
    var p Payer = Upi{}
    if err := p.Pay(199900); err != nil { fmt.Println("ERR:", err) }
}`,
        output: `UPI OK: 199900`,
      },
      {
        id: 'go-concurrency',
        title: '3. Goroutines & Typed Channels',
        badge: 'Concurrency',
        summary: 'Launch 100,000 lightweight ~2 KB tasks effortlessly across all CPU cores.',
        explanation: ['Prefix any call with `go` to run concurrently; synchronize results cleanly over channels (`ch <- v` / `<-ch`). Always pass `context.Context` for timeouts/cancellation!'],
        code: `package main
import "fmt"

func main() {
    ch := make(chan string, 2)
    go func() { ch <- "Redis HIT" }()
    go func() { ch <- "Metrics OK" }()
    fmt.Println(<-ch, "|", <-ch)
}`,
        output: `Redis HIT | Metrics OK`,
      },
    ],
    interviewQuestions: [
      { q: 'Why does Go prefer implicit interfaces?', a: 'Decouples producer from consumer — you can define a small 1-method interface right where you need it without modifying third-party packages.' },
      { q: 'Common goroutine leak cause?', a: 'Blocking forever on a channel read/write with no `select` + `ctx.Done()` cancellation or unclosed channel.' },
    ],
    miniProject: {
      title: 'Minimal Production HTTP Endpoint with Health Check',
      goal: 'Serve JSON routes cleanly with zero external frameworks using Go 1.22+ `net/http`.',
      steps: ['Register pattern `"GET /health"`.', 'Set `Content-Type: application/json`.', 'Bind and handle graceful shutdown.'],
      code: `package main
import ("fmt"; "net/http")
func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        fmt.Fprint(w, \`{"status":"ok"}\`)
    })
    fmt.Println("Ready on :8080")
    // http.ListenAndServe(":8080", mux)
}`,
    },
    aiPrompt: 'Build an idiomatic Go 1.23 HTTP service using `net/http`, `context.Context`, wrapped `%w` errors, interfaces, and graceful shutdown for [feature].',
  },

  csharp: {
    langId: 'csharp',
    name: 'C#',
    tagline: 'Modern .NET Powerhouse — LINQ, Async/Await, Records, Span<T> & Unity Games',
    motto: 'Enterprise ergonomics fused with high-speed JIT & AOT compilation.',
    year: 2000,
    paradigm: 'Object-Oriented · Functional · Generic',
    typing: 'Static, Strong, Nullable-aware',
    fileExt: '.cs',
    compileRunCmd: 'dotnet run',
    originStory: 'Created by Anders Hejlsberg (who later created TypeScript!). Powers ASP.NET Core high-speed APIs, Unity game engines, desktop apps, and Azure cloud systems.',
    executionSummary: 'Compiles C# → Common Intermediate Language (CIL) executed & JIT-compiled by the cross-platform .NET CLR (Windows, Linux, macOS).',
    asciiPipeline: `[App.cs] --(Roslyn csc)--> [CIL .dll] --(.NET CLR JIT + GC)--> [Native CPU]`,
    topicMapAscii: `C# MAP: [Types/var/Nullable?] -> [Ops & Pattern Matching] -> [Loops] -> [Classes/Records/Interfaces] -> [LINQ] -> [async/await Task]`,
    chapters: [
      {
        id: 'cs-core',
        title: '1. Records, Loops, Relational Patterns & LINQ',
        badge: 'Core',
        summary: 'Clean modern C# 12 reads cleanly while delivering top-tier API throughput.',
        explanation: ['Relational pattern matching (`>= 90 => "A"`) and LINQ (`Where`/`Select`/`Sum`) cut boilerplate drastically.'],
        code: `using System;
using System.Linq;

record Seat(string User, int Paise, bool Paid);

var seats = new[] { new Seat("A", 199900, true), new Seat("B", 199900, false) };
var rev = seats.Where(s => s.Paid).Sum(s => s.Paise);
string band = rev switch { >= 100000 => "STRONG", _ => "EARLY" };
Console.WriteLine($"Revenue={rev} ({band})");`,
        output: `Revenue=199900 (STRONG)`,
      },
    ],
    interviewQuestions: [{ q: 'Value type (`struct`) vs Reference type (`class`) in C#?', a: '`struct` stores inline (stack/array — zero GC per element); `class` allocates on managed Heap behind a reference.' }],
    miniProject: {
      title: 'Minimal ASP.NET Core JSON API',
      goal: 'Ship a typed endpoint in 5 lines.',
      steps: ['Create `WebApplication.CreateBuilder()`.', 'Map GET route returning record JSON.'],
      code: `// dotnet new webapi -minimal
// app.MapGet("/health", () => new { ok = true });`,
    },
    aiPrompt: 'Write modern C# 12 / .NET 8 using records, nullable reference types, LINQ, and `CancellationToken` async patterns for [task].',
  },

  kotlin: {
    langId: 'kotlin',
    name: 'Kotlin',
    tagline: 'Null-Safe Android, Jetpack Compose & Modern JVM Backend Language',
    motto: 'Concise, safe, 100% interoperable with Java.',
    year: 2011,
    paradigm: 'OOP · Functional · Coroutine Async',
    typing: 'Static, Strong, Null-Safe (`String` vs `String?`)',
    fileExt: '.kt',
    compileRunCmd: 'kotlinc App.kt -include-runtime -d App.jar && java -jar App.jar',
    originStory: 'Built by JetBrains to fix Java verbosity and `NullPointerException` ("billion-dollar mistake"). Now Google’s preferred language for Android & Jetpack Compose.',
    executionSummary: 'Compiles directly to JVM `.class` bytecode (or JS / Native / KMP multiplatform) reusing Java’s entire library ecosystem.',
    asciiPipeline: `[App.kt] --(kotlinc)--> [.class Bytecode] --> [JVM / Android ART Runtime]`,
    topicMapAscii: `KOTLIN MAP: [val/var & Null Safety ?.] -> [when Expression] -> [for 1..5] -> [data/sealed class] -> [Coroutines suspend]`,
    chapters: [
      {
        id: 'kt-null-oop',
        title: '1. Null Safety, `data class`, `when`, Loops & Sealed Hierarchies',
        badge: 'Core',
        summary: 'Compile-time separation of `String` vs `String?` eliminates 90% of runtime crashes.',
        explanation: ['`val` is immutable; `var` is mutable. `sealed interface` guarantees exhaustive `when` checks for UI states (Loading / Success / Error).'],
        code: `data class User(val name: String, val streak: Int)

fun badge(u: User?): String {
    val s = u?.streak ?: 0
    return when {
        s >= 30 -> "LEGEND"
        s >= 7  -> "CONSISTENT"
        else    -> "STARTER"
    }
}

fun main() {
    for (i in 1..3) println("Day $i -> \${badge(User("Aarav", i * 10))}")
}`,
        output: `Day 1 -> CONSISTENT\nDay 2 -> CONSISTENT\nDay 3 -> LEGEND`,
      },
    ],
    interviewQuestions: [{ q: 'Difference between `val` and `const val`?', a: '`val` is runtime read-only; `const val` is a compile-time constant primitive/String inlined directly.' }],
    miniProject: {
      title: 'Android UI State Machine with `sealed interface`',
      goal: 'Model Loading/Empty/Error/Success cleanly with zero impossible states.',
      steps: ['Define `sealed interface UiState`.', 'Handle every branch in Compose `when`.'],
      code: `sealed interface UiState {
    data object Loading : UiState
    data class Ready(val items: List<String>) : UiState
    data class Error(val msg: String) : UiState
}`,
    },
    aiPrompt: 'Write idiomatic Kotlin with null-safety, `data class`, `sealed interface`, coroutines/Flow, and Jetpack Compose state hoisting for [feature].',
  },

  swift: {
    langId: 'swift',
    name: 'Swift',
    tagline: 'Safe, Fast Apple Ecosystem Language — Optionals, Value Structs, ARC & SwiftUI',
    motto: 'Performance of C with modern memory safety.',
    year: 2014,
    paradigm: 'Protocol-Oriented · Value-First · OOP · Concurrent',
    typing: 'Static, Strong, Optional-Safe',
    fileExt: '.swift',
    compileRunCmd: 'swift App.swift',
    originStory: 'Created by Apple to modernize Objective-C with memory safety, value semantics (`struct`), protocols, and crisp syntax. Powers iOS, macOS, watchOS, and SwiftUI.',
    executionSummary: 'Compiles via LLVM directly to native ARM64/x86-64 machine code using **Automatic Reference Counting (ARC)** — zero GC pause spikes!',
    asciiPipeline: `[App.swift] --(swiftc + ARC inserts retain/release)--> [LLVM Opt] --> [Native ARM64 App]`,
    topicMapAscii: `SWIFT MAP: [let/var & Optionals ?!] -> [guard let] -> [switch / for-in] -> [struct vs class] -> [Protocol] -> [async/await Actor]`,
    chapters: [
      {
        id: 'swift-core',
        title: '1. Value `struct` vs. Reference `class`, `guard let` & Protocols',
        badge: 'Core',
        summary: 'Prefer `struct` by default for thread-safe predictable copying; use `class` only for shared identity.',
        explanation: ['`ARC` frees class objects instantly when retain count hits 0; avoid retain cycles using `[weak self]` inside escaping closures.'],
        code: `struct Lesson { let title: String; var done: Bool }

func status(_ item: Lesson?) -> String {
    guard let l = item else { return "Missing" }
    return l.done ? "\\(l.title): DONE" : "\\(l.title): OPEN"
}

let items = [Lesson(title: "Arrays", done: true), Lesson(title: "Graphs", done: false)]
for l in items { print(status(l)) }`,
        output: `Arrays: DONE\nGraphs: OPEN`,
      },
    ],
    interviewQuestions: [{ q: 'ARC retain cycle in Swift?', a: 'Object A holds strong ref to B while B holds strong ref to A — neither drops to 0. Fix with `weak` or `unowned`.' }],
    miniProject: {
      title: 'Protocol-Driven Pricing Strategy',
      goal: 'Swap free vs cohort discounts without subclassing.',
      steps: ['Declare `protocol Discount`.', 'Conform `struct` types.'],
      code: `protocol Discount { func apply(_ paise: Int) -> Int }
struct FlatOff: Discount { let off: Int; func apply(_ p: Int) -> Int { max(0, p - off) } }`,
    },
    aiPrompt: 'Write Swift 6 + SwiftUI MVVM using value `struct`s, `guard let`, protocols, and `async/await` with zero force-unwraps (`!`) for [feature].',
  },

  dart: {
    langId: 'dart',
    name: 'Dart',
    tagline: 'Flutter’s Engine — Hot Reload JIT in Dev, Blazing Native AOT in Production',
    motto: 'Client-optimized for smooth 60–120fps apps on iOS, Android, Web & Desktop.',
    year: 2011,
    paradigm: 'Object-Oriented · Sound Null Safety · Async Isolates',
    typing: 'Static, Strong, Sound Null-Safe',
    fileExt: '.dart',
    compileRunCmd: 'dart run main.dart',
    originStory: 'Created at Google and skyrocketed alongside **Flutter**, compiling one codebase into native ARM64 apps painting every pixel consistently via Skia/Impeller.',
    executionSummary: 'JIT VM gives sub-second Hot Reload while coding; AOT compiler ships native machine code to App Store / Play Store.',
    asciiPipeline: `Dev:  [.dart] -> [JIT VM] -> Sub-second Hot Reload!\nProd: [.dart] -> [AOT Native ARM64] -> 60/120fps Impeller UI`,
    topicMapAscii: `DART MAP: [final/const] -> [Null Safety ?/??] -> [Loops/Collections] -> [Class/Mixin] -> [Future/Stream async]`,
    chapters: [
      {
        id: 'dart-core',
        title: '1. Null Safety, Classes, Collection `if`/`for` & Futures',
        badge: 'Core',
        summary: 'Clean C/Java-familiar syntax tailored specifically for declarative UI widget trees.',
        explanation: ['`const` creates compile-time canonical instances so Flutter skips unnecessary widget rebuilds!'],
        code: `class Topic {
  final String name;
  final bool done;
  const Topic(this.name, {this.done = false});
}

void main() {
  final list = [const Topic('DSA', done: true), const Topic('K8s')];
  final pending = [for (final t in list) if (!t.done) t.name];
  print('Pending: $pending');
}`,
        output: `Pending: [K8s]`,
      },
    ],
    interviewQuestions: [{ q: 'Why does Flutter have both Widget, Element, and Render trees?', a: 'Widgets are cheap immutable configs; Elements manage state/identity; RenderObjects compute layout & paint.' }],
    miniProject: {
      title: 'Async Retry Helper',
      goal: 'Fetch API cleanly with `Future` + exponential backoff.',
      steps: ['Accept async callback.', 'Catch transient error and delay before retry.'],
      code: `Future<T> withRetry<T>(Future<T> Function() fn) async {
  try { return await fn(); } catch (_) { return await fn(); }
}`,
    },
    aiPrompt: 'Write Dart 3 with sound null safety, sealed classes, `const` constructors, and clean Flutter widget composition for [feature].',
  },

  scala: {
    langId: 'scala',
    name: 'Scala',
    tagline: 'JVM Fusion of Full OOP + Pure Functional Programming (Powers Apache Spark & Kafka)',
    motto: 'Scalable language where every value is an object and every function is a value.',
    year: 2004,
    paradigm: 'Functional + Object-Oriented',
    typing: 'Static, Strong, Type-Inferred',
    fileExt: '.scala',
    compileRunCmd: 'scala run Main.scala',
    originStory: 'Created by Martin Odersky to unify OOP & FP on the JVM. Backbone of Apache Spark big-data pipelines and distributed systems.',
    executionSummary: 'Compiles `.scala` → JVM `.class` bytecode (or Scala.js / Scala Native).',
    asciiPipeline: `[Main.scala] --(scalac)--> [.class Bytecode] --> [JVM / Spark Cluster]`,
    topicMapAscii: `SCALA MAP: [val/var] -> [case class & enum] -> [pattern match] -> [for-comprehensions] -> [traits/Implicits/Given]`,
    chapters: [
      {
        id: 'scala-core',
        title: '1. Case Classes, Pattern Matching & Immutable Collections',
        badge: 'Core',
        summary: 'Data transforms stay immutable, concise, and mathematically safe under Spark parallelism.',
        explanation: ['Prefer `val` and immutable `List`/`Map` pipelines over mutable loops.'],
        code: `case class Order(id: String, paise: Int, paid: Boolean)

@main def run(): Unit =
  val orders = List(Order("1", 199900, true), Order("2", 50000, false))
  val total = orders.filter(_.paid).map(_.paise).sum
  println(s"Total paise: $total")`,
        output: `Total paise: 199900`,
      },
    ],
    interviewQuestions: [{ q: 'Why does Spark favor immutable transformations?', a: 'Enables safe retry/recompute of lost partitions across distributed worker nodes without side-effect corruption.' }],
    miniProject: {
      title: 'Word Count Pipeline',
      goal: 'Express Spark-style groupBy map-reduce cleanly in 3 lines.',
      steps: ['Split tokens.', 'Group by identity and count values.'],
      code: `val words = List("go", "scala", "go")
println(words.groupBy(identity).view.mapValues(_.size).toMap)`,
    },
    aiPrompt: 'Write clean Scala 3 using `case class`, `enum`, immutable pipelines, and explicit error types for [task].',
  },

  elixir: {
    langId: 'elixir',
    name: 'Elixir',
    tagline: 'Fault-Tolerant Millions-of-Sockets Concurrency on Erlang’s BEAM VM (Phoenix)',
    motto: 'Let it crash — Supervisors restart broken processes cleanly in microseconds.',
    year: 2011,
    paradigm: 'Functional · Actor Model · Immutable',
    typing: 'Dynamic, Strong',
    fileExt: '.ex / .exs',
    compileRunCmd: 'elixir app.exs',
    originStory: 'Created by José Valim bringing Ruby-like developer joy onto Erlang’s battle-tested telecom BEAM VM. Powers Discord-scale real-time chat & Phoenix LiveView.',
    executionSummary: 'Compiles to `.beam` bytecode executing isolated lightweight Actor processes (~2 KB each, own tiny GC, zero shared state!).',
    asciiPipeline: `[app.ex] -> [BEAM .beam] -> [Supervision Tree -> Isolated Actor Mailboxes (no shared lock!)]`,
    topicMapAscii: `ELIXIR MAP: [Immutability & Pattern Match =] -> [Pipe Operator |>] -> [Recursion (no for loop!)] -> [GenServer & Supervisor]`,
    chapters: [
      {
        id: 'elixir-pipe',
        title: '1. Pattern Matching, Pipe Operator (`|>`) & Immutability',
        badge: 'Core',
        summary: 'Data flows visibly top-to-bottom like a Unix shell pipeline.',
        explanation: ['There are no mutable `for` loops; transform lists recursively or via `Enum.map/filter/reduce`.'],
        code: `result =
  [14, 28, 42, 56]
  |> Enum.filter(&(&1 >= 28))
  |> Enum.sum()

IO.puts("Sum = #{result}")`,
        output: `Sum = 126`,
      },
    ],
    interviewQuestions: [{ q: 'Why do Elixir processes avoid mutexes?', a: 'Zero shared memory! Each process communicates strictly via immutable async message passing.' }],
    miniProject: {
      title: 'Token Counter Pipeline',
      goal: 'Count occurrences with `Enum.frequencies()`.',
      steps: ['Split text.', 'Pipe straight into `Enum.frequencies()`.'],
      code: `"beam elixir go beam" |> String.split() |> Enum.frequencies() |> IO.inspect()`,
    },
    aiPrompt: 'Write idiomatic Elixir using pattern matching, pipe `|>`, `with` blocks, and OTP Supervisor/GenServer boundaries for [feature].',
  },

  solidity: {
    langId: 'solidity',
    name: 'Solidity',
    tagline: 'Immutable Smart Contracts on the Ethereum Virtual Machine (EVM)',
    motto: 'Every storage write costs real gas — security bugs are irreversible on-chain.',
    year: 2014,
    paradigm: 'Contract-Oriented · Deterministic',
    typing: 'Static, Strong (`uint256`, `address`)',
    fileExt: '.sol',
    compileRunCmd: 'forge test',
    originStory: 'Designed for writing deterministic smart contracts deployed onto Ethereum and L2 rollups where code cannot simply be patched after launch.',
    executionSummary: 'Compiles `.sol` → EVM bytecode + ABI JSON executed redundantly across thousands of blockchain validator nodes with metered gas.',
    asciiPipeline: `[Vault.sol] --(solc)--> [EVM Bytecode + ABI] --> [On-chain Consensus Execution (Gas Metered!)]`,
    topicMapAscii: `SOL MAP: [uint256 / mapping / address] -> [require/revert] -> [storage vs memory vs calldata] -> [Checks-Effects-Interactions]`,
    chapters: [
      {
        id: 'sol-security',
        title: '1. State Mappings, `require` Guards & Reentrancy Safety',
        badge: 'Security',
        summary: 'Always update state BEFORE external calls (Checks-Effects-Interactions!).',
        explanation: ['Floating-point numbers do NOT exist in Solidity — all ETH/tokens use integer base units (1 ETH = 10^18 wei).'],
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Vault {
    mapping(address => uint256) public balances;

    function deposit() external payable { balances[msg.sender] += msg.value; }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient"); // 1. Check
        balances[msg.sender] -= amount;                          // 2. Effect BEFORE call!
        (bool ok, ) = msg.sender.call{value: amount}("");        // 3. Interact
        require(ok, "Transfer failed");
    }
}`,
        pitfalls: ['Sending ETH before subtracting balance allows classic recursive reentrancy drains!'],
      },
    ],
    interviewQuestions: [{ q: '`calldata` vs `memory` vs `storage`?', a: '`storage` persists on-chain (very expensive gas); `memory` is temporary mutable RAM; `calldata` is cheapest read-only tx input.' }],
    miniProject: {
      title: 'Minimal Ownable Counter',
      goal: 'Restrict state change to deployer address.',
      steps: ['Save `owner = msg.sender` in constructor.', 'Guard mutation with `require(msg.sender == owner)`.'],
      code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
contract Counter {
    address public immutable owner = msg.sender;
    uint256 public count;
    function inc() external { require(msg.sender == owner, "No"); count += 1; }
}`,
    },
    aiPrompt: 'Write audited-style Solidity ^0.8.24 following Checks-Effects-Interactions, custom errors, immutable/calldata gas savings, and Foundry fuzz tests for [contract].',
  },

  php: {
    langId: 'php',
    name: 'PHP (Modern PHP 8 / Laravel)',
    tagline: 'Pragmatic Web Powerhouse — Powers ~75% of Websites & Rapid Laravel SaaS',
    motto: 'Built for the web from day one — zero ceremony from idea to live revenue.',
    year: 1995,
    paradigm: 'OOP · Imperative · Typed Modern Web (PHP 8.3)',
    typing: 'Gradual / Strict (`declare(strict_types=1);`)',
    fileExt: '.php',
    compileRunCmd: 'php app.php',
    originStory: 'Started as Rasmus Lerdorf’s Personal Home Page CGI helpers in 1995. Modern PHP 8.3 + Laravel completely shed old PHP 4 spaghetti reputation, delivering typed classes, JIT, enums, queues, auth, and billing out of the box.',
    executionSummary: 'PHP-FPM parses/compiles scripts once into cached OPcache opcodes (+ optional JIT) handling isolated HTTP requests cleanly.',
    asciiPipeline: `[HTTP Req] -> [Nginx] -> [PHP-FPM + OPcache Bytecode] -> [HTML / JSON Response]`,
    topicMapAscii: `PHP 8 MAP: [strict_types=1] -> [=== vs ==] -> [match / foreach] -> [Classes / readonly / Enum] -> [PDO Prepared SQL] -> [Laravel MVC]`,
    chapters: [
      {
        id: 'php8-core',
        title: '1. Modern Typed PHP 8 (`strict_types`, `match`, `foreach`, Classes)',
        badge: 'Core',
        summary: 'Always use `===` (strict) and PDO prepared statements — never string-concat SQL!',
        explanation: ['Constructor property promotion removes Java-style boilerplate completely.'],
        code: `<?php
declare(strict_types=1);

class Seat {
    public function __construct(public readonly string $user, public int $paise) {}
}

$seats = [new Seat("Aarav", 199900), new Seat("Meera", 199900)];
$total = 0;
foreach ($seats as $s) {
    if ($s->paise > 0) $total += $s->paise;
}
echo match(true) { $total >= 300000 => "Cohort Ready: $total\\n", default => "Growing\\n" };`,
        output: `Cohort Ready: 399800`,
        pitfalls: ['Never write `"SELECT * FROM u WHERE id=" . $_GET["id"]` — instant SQL Injection! Always bind `?` placeholders.'],
      },
    ],
    interviewQuestions: [{ q: 'Why always use `===` instead of `==` in PHP?', a: '`==` silently coerces `"0" == false` and loose numeric strings; `===` checks both value and type.' }],
    miniProject: {
      title: 'Safe Parameterized PDO Lookup',
      goal: 'Query users with zero SQLi surface.',
      steps: ['Prepare SQL with `:email`.', 'Execute bound array parameters.'],
      code: `$stmt = $pdo->prepare('SELECT id, name FROM users WHERE email = :email');
$stmt->execute(['email' => $inputEmail]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);`,
    },
    aiPrompt: 'Write modern PHP 8.3 / Laravel 11 code with `strict_types=1`, FormRequest validation, Eloquent/parameterized queries, and Pest tests for [feature].',
  },
};
