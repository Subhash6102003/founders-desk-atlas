import type { LanguageBook } from '../../types/languageBook';

export const FUNCTIONAL_HISTORIC_BOOKS: Record<string, LanguageBook> = {
  erlang: {
    langId: 'erlang', name: 'Erlang', tagline: 'Telecom 99.9999999% Uptime — BEAM Actor Model & OTP Supervisors',
    motto: 'Let it crash and restart cleanly.', year: 1986, paradigm: 'Functional · Actor Concurrency', typing: 'Dynamic, Strong',
    fileExt: '.erl', compileRunCmd: 'erlc app.erl && erl -noshell -s app main -s init stop',
    originStory: 'Built at Ericsson for phone switches that literally cannot drop calls during upgrades. Powers WhatsApp, RabbitMQ, and Elixir.',
    executionSummary: 'Compiles to `.beam` bytecode with preemptive lightweight processes & hot code swapping.',
    asciiPipeline: `[app.erl] -> [BEAM VM] -> [Isolated Actors + OTP Supervision Tree]`,
    topicMapAscii: `ERLANG MAP: [Single-Assign Vars] -> [Pattern Match] -> [Tail Recursion] -> [spawn / receive] -> [OTP]`,
    chapters: [{ id: 'erl-1', title: '1. Immutable Variables, Pattern Matching & Recursion', badge: 'Core',
      summary: 'Variables start Uppercase and bind ONCE; loops are tail-recursive functions.',
      explanation: ['Atoms like `ok` and `error` tag tuples `{ok, Value}` cleanly everywhere.'],
      code: `-module(sumdemo).
-export([sum/1]).
sum([]) -> 0;
sum([H|T]) -> H + sum(T).`, output: `sumdemo:sum([10, 20, 30]) -> 60` }],
    interviewQuestions: [{ q: 'Why does BEAM handle millions of sockets smoothly?', a: 'Preemptive reductions scheduling + tiny ~2 KB isolated stacks + per-process GC prevent any single job from freezing the node.' }],
    miniProject: { title: 'Factorial Recursion', goal: 'Match base case `0`.', steps: ['Clause for `0`.', 'Recursive clause for `N`.'], code: `fact(0) -> 1; fact(N) when N > 0 -> N * fact(N - 1).` },
    aiPrompt: 'Write idiomatic Erlang OTP `gen_server` with explicit tagged `{ok, _}/{error, _}` tuples and supervisor restart strategy.',
  },

  haskell: {
    langId: 'haskell', name: 'Haskell', tagline: 'Pure Lazy Functional Programming — Hindley-Milner Types & Monads',
    motto: 'Avoid success at all costs — push pure type theory to the limit.', year: 1990, paradigm: 'Pure Functional · Lazy Evaluation', typing: 'Static, Strong, Inferred (HM)',
    fileExt: '.hs', compileRunCmd: 'runghc app.hs',
    originStory: 'Standardized pure functional research language; directly inspired Rust traits, Scala, Swift, React ideas, and TypeScript generics.',
    executionSummary: 'Lazy thunks evaluate ONLY when forced; GHC compiles via Core IR straight to fast native binaries.',
    asciiPipeline: `[app.hs] -> [Type Inference + Core IR] -> [GHC Native + Lazy RTS]`,
    topicMapAscii: `HASKELL MAP: [Pure Functions] -> [Algebraic Data Types] -> [Typeclasses] -> [Functor/Applicative/Monad (IO)]`,
    chapters: [{ id: 'hs-1', title: '1. Pure Functions, Infinite Lazy Lists & Pattern Matching', badge: 'FP',
      summary: 'Side effects (DB/I/O) are isolated strictly inside the `IO` type.',
      explanation: ['Lazy evaluation lets you write `take 5 [1..]` on an infinite list without hanging!'],
      code: `doubleEvens :: [Int] -> [Int]
doubleEvens xs = [x * 2 | x <- xs, even x]

main :: IO ()
main = print (doubleEvens [1..6])`, output: `[4,8,12]` }],
    interviewQuestions: [{ q: 'What is a Monad simply?', a: 'A context wrapper (`Maybe`, `Either`, `IO`) supporting chained sequencing (`>>=`) so errors or effects propagate cleanly without nesting.' }],
    miniProject: { title: 'Safe Division with `Maybe`', goal: 'Eliminate divide-by-zero crashes at type level.', steps: ['Return `Nothing` when denominator is 0.'], code: `safeDiv :: Double -> Double -> Maybe Double\nsafeDiv _ 0 = Nothing\nsafeDiv a b = Just (a / b)` },
    aiPrompt: 'Write clean Haskell using ADTs, total pattern matching (zero partial `head`), explicit `Either`/`Maybe`, and pure core + thin `IO` shell.',
  },

  ocaml: {
    langId: 'ocaml', name: 'OCaml', tagline: 'Pragmatic Fast ML — Powers Jane Street Trading, Hack, Flow & Early Rust Compiler',
    motto: 'Expressive algebraic types + blazing native compilation + tiny predictable GC.', year: 1996, paradigm: 'Functional + Imperative + Module System', typing: 'Static, Strong, Inferred',
    fileExt: '.ml', compileRunCmd: 'ocaml app.ml',
    originStory: 'Industrial descendant of ML with fast compilation and pragmatic escape hatches. Rust’s very first compiler was written in OCaml!',
    executionSummary: 'Compiles via `ocamlopt` straight to compact native code or bytecode.',
    asciiPipeline: `[app.ml] --(ocamlopt)--> [Native Binary / OCaml 5 Effect Handlers]`,
    topicMapAscii: `OCAML MAP: [let Bindings] -> [Variants & Records] -> [Exhaustive match] -> [Modules & Functors]`,
    chapters: [{ id: 'oc-1', title: '1. Algebraic Variants & Exhaustive Pattern Matching', badge: 'Types',
      summary: 'Make illegal states unrepresentable with zero runtime overhead.',
      explanation: ['Compiler warns immediately whenever a new variant case is forgotten anywhere in your codebase.'],
      code: `type result = Ok of int | Err of string
let show = function Ok n -> string_of_int n | Err m -> "ERR: " ^ m
let () = print_endline (show (Ok 42))`, output: `42` }],
    interviewQuestions: [{ q: 'Why did Jane Street choose OCaml?', a: 'Strong type safety prevents million-dollar trading bugs while delivering near-C latency and rapid developer iteration.' }],
    miniProject: { title: 'Pipeline Sum', goal: 'Use `|>` pipe cleanly.', steps: ['Filter then fold left.'], code: `let total = [10; 20; 30] |> List.filter (fun x -> x >= 20) |> List.fold_left (+) 0` },
    aiPrompt: 'Write idiomatic OCaml 5 using variant types, exhaustive `match`, `Result`, and crisp `.mli` module signatures.',
  },

  lisp: {
    langId: 'lisp', name: 'Lisp / Scheme / Clojure', tagline: 'Homoiconic S-Expressions — Code IS Data (Macros & First-Class Functions)',
    motto: 'Parentheses are the raw AST — invent new language syntax cleanly via macros.', year: 1958, paradigm: 'Functional · Homoiconic · Macro-Extensible', typing: 'Dynamic, Strong',
    fileExt: '.lisp / .clj', compileRunCmd: 'clj -M app.clj',
    originStory: 'Second-oldest high-level language (John McCarthy, 1958). Invented Garbage Collection, recursion, REPL-driven dev, and `if/else`! Modern Clojure brings immutable Lisp onto the JVM.',
    executionSummary: 'Reader turns `(op arg1 arg2)` lists directly into AST forms compiled on the fly inside a live REPL.',
    asciiPipeline: `"(+ 1 (* 2 3))" -> [READER] -> [List AST] -> [MACRO EXPAND] -> [EVAL / JVM Bytecode]`,
    topicMapAscii: `LISP MAP: [Prefix Notation (+ a b)] -> [Lists & quote] -> [lambda / defn] -> [defmacro Code-as-Data]`,
    chapters: [{ id: 'lisp-1', title: '1. Prefix S-Expressions, `map`/`reduce` & Functions', badge: 'Core',
      summary: 'Zero operator precedence memorization — `(+ 2 (* 3 4))` IS the AST tree!',
      explanation: ['Everything sits in `(operator arg1 arg2)` prefix form.'],
      code: `;; Clojure / Lisp concept
(def nums [14 28 42])
(->> nums
     (filter #(>= % 20))
     (reduce +))   ; => 70`, output: `70` }],
    interviewQuestions: [{ q: 'What is homoiconicity?', a: 'Code uses the exact same list data structure the language manipulates — making compile-time macros extraordinarily clean.' }],
    miniProject: { title: 'Custom Prefix Calc', goal: 'Evaluate nested arithmetic cleanly.', steps: ['Put operator first in each parens.'], code: `(* (+ 2 3) (- 10 4))  ; => 30` },
    aiPrompt: 'Write idiomatic Clojure using immutable maps/vectors, threading macros `->`/`->>`, and pure core functions.',
  },

  smalltalk: {
    langId: 'smalltalk', name: 'Smalltalk', tagline: 'Originator of Pure OOP, Live GUIs, Windows, Icons & MVC',
    motto: 'Everything is an object; all computation is message passing.', year: 1972, paradigm: 'Pure Object-Oriented · Live Image', typing: 'Dynamic',
    fileExt: '.st', compileRunCmd: 'Pharo / Squeak Live Image',
    originStory: 'Alan Kay’s Xerox PARC team invented the overlapping GUI, mouse-driven IDE, MVC architecture, and OOP itself — inspiring Java, Ruby, Python, and Objective-C.',
    executionSummary: 'Code edits live inside a persistent object VM image with instant debugging.',
    asciiPipeline: `[Object Receiver] <--(message send)-- [Caller]  (Even if/else is a message to true/false!)`,
    topicMapAscii: `SMALLTALK MAP: [Objects] -> [Unary/Binary/Keyword Messages] -> [Blocks []] -> [Live MVC Image]`,
    chapters: [{ id: 'st-1', title: '1. Pure Message Passing (Even `ifTrue:` Is a Message!)', badge: 'OOP Origin',
      summary: 'No control-flow keywords — booleans receive closures as arguments.',
      explanation: ['Read `3 + 4` as sending message `+` with argument `4` to object `3`.'],
      code: `| total |
total := 0.
#(14 28 42) do: [:n | (n >= 20) ifTrue: [total := total + n]].
total "=> 70"`, output: `70` }],
    interviewQuestions: [{ q: 'How did Alan Kay originally define OOP?', a: 'Messaging, local retention/protection of state, and extreme late binding — closer to cells or microservices than giant Java class trees.' }],
    miniProject: { title: 'Live Collection Filter', goal: 'Use `select:`.', steps: ['Pass predicate block `[:x | x > 10]`.'], code: `#(5 15 25) select: [:x | x > 10].` },
    aiPrompt: 'Explain classic Smalltalk/Pharo message syntax and show idiomatic collection blocks.',
  },

  perl: {
    langId: 'perl', name: 'Perl', tagline: 'The Original Text, Regex & Unix Sysadmin Duct Tape',
    motto: 'There’s more than one way to do it (TIMTOWTDI).', year: 1987, paradigm: 'Text Processing · Imperative · Regex-First', typing: 'Dynamic',
    fileExt: '.pl', compileRunCmd: 'perl app.pl',
    originStory: 'Larry Wall built Perl to unify `awk`, `sed`, and shell reporting. PCRE (Perl-Compatible Regex) became the regex standard in almost every language today.',
    executionSummary: 'Compiled to internal bytecode ops by `perl` interpreter.',
    asciiPipeline: `[text stream] -> [perl PCRE Engine + Hash] -> [Transformed Report]`,
    topicMapAscii: `PERL MAP: [$scalar @array %hash] -> [Regex =~ s///] -> [strict & warnings]`,
    chapters: [{ id: 'pl-1', title: '1. Sigils (`$`, `@`, `%`), Strict Mode & Regex', badge: 'Text',
      summary: 'Always begin Perl scripts with `use strict; use warnings;`.',
      explanation: ['Sigils immediately show container shape: `$` single item, `@` array, `%` hash map.'],
      code: `use strict; use warnings;
my @nums = (10, 20, 30);
my $sum = 0;
$sum += $_ for grep { $_ >= 20 } @nums;
print "sum=$sum\\n";`, output: `sum=50` }],
    interviewQuestions: [{ q: 'What legacy did Perl leave everywhere?', a: 'PCRE regular expressions, CPAN package repository design, and early dynamic CGI web apps.' }],
    miniProject: { title: 'One-Line Log Substitution', goal: 'Mask emails quickly.', steps: ['Run `perl -pe`.'], code: `s/secret=\\S+/secret=REDACTED/g;` },
    aiPrompt: 'Write clean maintainable Perl 5 with `use strict; use warnings;`, lexical `my`, and readable `/x` regex.',
  },

  fortran: {
    langId: 'fortran', name: 'Fortran', tagline: 'The First High-Level Language (1957) — Still Fastest for Weather, Physics & Supercomputers',
    motto: 'Formula Translation: clean array math built directly for vector CPU/HPC speeds.', year: 1957, paradigm: 'Procedural · Array-Numerical HPC', typing: 'Static, Strong (`implicit none`)',
    fileExt: '.f90', compileRunCmd: 'gfortran app.f90 -O3 -o app && ./app',
    originStory: 'John Backus’s IBM team proved compilers could rival hand-coded assembly. Still powers climate models, NASA orbital physics, and BLAS linear algebra.',
    executionSummary: 'No pointer aliasing by default lets compilers auto-vectorize loops into SIMD super aggressively.',
    asciiPipeline: `[sim.f90] --(gfortran -O3 SIMD Vectorize)--> [Supercomputer Native Binary]`,
    topicMapAscii: `FORTRAN MAP: [implicit none] -> [Column-Major Arrays] -> [do Loops] -> [Whole-Array Ops & OpenMP]`,
    chapters: [{ id: 'f90-1', title: '1. `implicit none`, Array Expressions & `do` Loops', badge: 'HPC',
      summary: 'Fortran arrays are **column-major** and 1-indexed.',
      explanation: ['Whole-array math (`c = a + b`) runs cleanly without boilerplate index loops.'],
      code: `program demo
  implicit none
  integer :: i, s
  s = 0
  do i = 1, 5
    s = s + i
  end do
  print *, 'sum=', s
end program demo`, output: `sum= 15` }],
    interviewQuestions: [{ q: 'Why does Fortran still rival C++ on numeric benchmarks?', a: 'Strict non-aliasing rules allow aggressive SIMD vectorization without defensive reload barriers.' }],
    miniProject: { title: 'Vector Dot Product', goal: 'Use intrinsic `dot_product`.', steps: ['Declare 2 real arrays.'], code: `real :: a(3) = [1.,2.,3.], b(3) = [4.,5.,6.]\nprint *, dot_product(a, b)` },
    aiPrompt: 'Write modern Fortran 2018 with `implicit none`, pure procedures, and contiguous column-major loops.',
  },

  cobol: {
    langId: 'cobol', name: 'COBOL', tagline: 'Fixed-Decimal Banking Backbone — Still Processing Trillions in Daily Clearing',
    motto: 'Exact base-10 decimal business ledgers designed to read like English sentences.', year: 1959, paradigm: 'Procedural · Business Record Processing', typing: 'Static Fixed-Point Decimal (`PIC`)',
    fileExt: '.cbl', compileRunCmd: 'cobc -x ledger.cbl && ./ledger',
    originStory: 'Shaped by Grace Hopper’s work on English-like business languages. Runs ATMs, payroll, airline reservations, and core banking clearing worldwide.',
    executionSummary: 'Compiles straight to mainframe/Linux binaries with native hardware BCD (Binary-Coded Decimal) — ZERO floating-point money drift!',
    asciiPipeline: `[ledger.cbl] --(cobc / IBM Enterprise COBOL)--> [BCD Fixed-Decimal Batch Binary]`,
    topicMapAscii: `COBOL MAP: [IDENTIFICATION / DATA / PROCEDURE DIVISIONS] -> [PIC 9(7)V99] -> [PERFORM Loops]`,
    chapters: [{ id: 'cob-1', title: '1. Divisions & Exact Decimal `PIC` Fields', badge: 'Finance',
      summary: '`PIC 9(5)V99` enforces exact pennies/paise inside hardware — impossible to hit `0.1+0.2` float bugs!',
      explanation: ['Every COBOL program splits cleanly into metadata, record layout (`DATA DIVISION`), and logic (`PROCEDURE DIVISION`).'],
      code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. LEDGER.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-BAL PIC 9(6)V99 VALUE 1999.00.
       PROCEDURE DIVISION.
           DISPLAY "BALANCE: " WS-BAL.
           STOP RUN.`, output: `BALANCE: 001999.00` }],
    interviewQuestions: [{ q: 'Why haven’t banks rewritten all COBOL yet?', a: 'Exact BCD decimal math, proven mainframe throughput, astronomical migration risk, and 40+ years of embedded regulatory edge cases.' }],
    miniProject: { title: 'Add Two Exact Currency Fields', goal: 'Zero float drift.', steps: ['Use `ADD A TO B`.'], code: `ADD 500.25 TO WS-BAL.` },
    aiPrompt: 'Explain this COBOL `DATA DIVISION` `PIC` layout and convert safely using integer minor units or `BigDecimal`.',
  },

  prolog: {
    langId: 'prolog', name: 'Prolog', tagline: 'Logic Programming — Declare Facts & Rules, Let Backtracking Search Solutions',
    motto: 'State WHAT is true; the inference engine finds answers by unification.', year: 1972, paradigm: 'Logic · Declarative · Backtracking', typing: 'Untyped Terms',
    fileExt: '.pl', compileRunCmd: 'swipl -s rules.pl',
    originStory: 'Pioneered symbolic AI, expert systems, constraint solvers, and theorem provers.',
    executionSummary: 'Matches query goals against facts/rules via unification & depth-first backtracking.',
    asciiPipeline: `[Facts + Rules] + [Query ?- ] -> [Unification + Backtracking Search] -> [Bindings]`,
    topicMapAscii: `PROLOG MAP: [Facts] -> [Rules :-] -> [Unification] -> [Backtracking ;] -> [Constraint Solving]`,
    chapters: [{ id: 'pro-1', title: '1. Facts, Rules (`:-`) & Logical Queries', badge: 'Logic',
      summary: 'No `for` loop — ask the engine to derive every matching chain automatically!',
      explanation: ['Uppercase identifiers (`X`, `Y`) are logic variables; lowercase (`asha`) are atoms.'],
      code: `parent(asha, ravi).
parent(ravi, diya).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
% Query: ?- grandparent(asha, Who).
% Answer: Who = diya`, output: `Who = diya` }],
    interviewQuestions: [{ q: 'What is unification?', a: 'Two-way pattern matching that finds variable substitutions making two logical terms identical.' }],
    miniProject: { title: 'Dependency Reachability Rule', goal: 'Recursive graph path check.', steps: ['Base edge rule + recursive rule.'], code: `needs(A, B) :- dep(A, B).\nneeds(A, C) :- dep(A, B), needs(B, C).` },
    aiPrompt: 'Write SWI-Prolog rules using clean base cases and CLP(FD) constraints where numeric solving applies.',
  },

  'objective-c': {
    langId: 'objective-c', name: 'Objective-C', tagline: 'C + Smalltalk Message Passing — Original Foundation of macOS & iOS',
    motto: 'Strict superset of C with dynamic `[receiver message:arg]` runtime dispatch.', year: 1984, paradigm: 'OOP · Message Passing · C Superset', typing: 'Static C + Dynamic `id` Messaging',
    fileExt: '.h / .m', compileRunCmd: 'clang -framework Foundation app.m -o app',
    originStory: 'Powered NeXTSTEP (Steve Jobs’s company) and subsequently Apple’s macOS/iOS SDKs before Swift arrived in 2014.',
    executionSummary: 'Messages lower to `objc_msgSend()` runtime lookups managed via Automatic Reference Counting (ARC).',
    asciiPipeline: `[[obj method:arg]] -> [objc_msgSend Runtime Lookup + ARC] -> [Native ARM64]`,
    topicMapAscii: `OBJ-C MAP: [@interface / @implementation] -> [[obj msg:arg]] -> [nil Safe No-Op!] -> [ARC]`,
    chapters: [{ id: 'objc-1', title: '1. Bracket Message Sends & Nil-Messaging', badge: 'Apple',
      summary: 'Sending a message to `nil` safely returns `0`/`nil` instead of crashing!',
      explanation: ['Understanding Objective-C helps read legacy iOS SDK headers and React Native native modules.'],
      code: `#import <Foundation/Foundation.h>
int main(void) {
    NSString *name = @"Builder";
    NSLog(@"Welcome %@", [name uppercaseString]);
    return 0;
}`, output: `Welcome BUILDER` }],
    interviewQuestions: [{ q: 'Swift vs. Objective-C dispatch?', a: 'Obj-C uses dynamic `objc_msgSend` lookup everywhere; Swift defaults to faster static/vtable dispatch.' }],
    miniProject: { title: 'Array Iteration', goal: 'Use fast enumeration `for..in`.', steps: ['Declare `NSArray *`.'], code: `for (NSString *s in @[@"iOS", @"macOS"]) { NSLog(@"%@", s); }` },
    aiPrompt: 'Explain this Objective-C `.h/.m` bridge module and migrate cleanly to Swift 6 where appropriate.',
  },

  ml: {
    langId: 'ml', name: 'ML (Meta Language)', tagline: 'Inventor of Hindley-Milner Type Inference, Algebraic Types & Pattern Matching',
    motto: 'Well-typed programs cannot go wrong (Robin Milner, 1973).', year: 1973, paradigm: 'Functional · Strong Type Theory', typing: 'Static, Strong, Full Inference',
    fileExt: '.sml', compileRunCmd: 'sml app.sml',
    originStory: 'Built for theorem provers; birthed Standard ML, OCaml, F#, Haskell, Elm, and Rust’s enum/match heritage.',
    executionSummary: 'Infers exact principal types statically without verbose type annotations.',
    asciiPipeline: `[app.sml] -> [Algorithm W Type Inference] -> [Type-Safe Execution]`,
    topicMapAscii: `ML MAP: [val / fun] -> [datatype Algebraic Sums] -> [Exhaustive case] -> [Higher-Order map/fold]`,
    chapters: [{ id: 'ml-1', title: '1. Datatypes & Recursive Functions', badge: 'Heritage',
      summary: 'Modern TypeScript discriminated unions and Rust `enum`s trace directly back here!',
      explanation: ['Pattern matching checks every branch mathematically.'],
      code: `fun fact 0 = 1
  | fact n = n * fact (n - 1);
val ans = fact 5; (* 120 *)`, output: `val ans = 120 : int` }],
    interviewQuestions: [{ q: 'Why was Hindley-Milner revolutionary?', a: 'Gave full static type safety WITHOUT forcing programmers to write type annotations on every single variable.' }],
    miniProject: { title: 'Recursive List Length', goal: 'Match empty vs cons `x::xs`.', steps: ['Base `[] => 0`, step `1 + len xs`.'], code: `fun len [] = 0 | len (_::xs) = 1 + len xs;` },
    aiPrompt: 'Show equivalent Standard ML, OCaml, and Rust code illustrating algebraic data types and Hindley-Milner inference.',
  },

  scheme: {
    langId: 'scheme', name: 'Scheme', tagline: 'Minimalist Lisp — Lexical Scope, Proper Tail Calls & SICP Teaching Classic',
    motto: 'Programming languages should be designed by removing weaknesses, not piling features.', year: 1975, paradigm: 'Functional · Minimal Lisp', typing: 'Dynamic, Strong',
    fileExt: '.scm', compileRunCmd: 'racket app.scm',
    originStory: 'Created by Steele & Sussman at MIT; starred in the legendary *Structure and Interpretation of Computer Programs* (SICP).',
    executionSummary: 'Guarantees **Proper Tail-Call Optimization (TCO)** — recursive loops run forever in O(1) stack space!',
    asciiPipeline: `[app.scm] -> [Tail-Call Optimizer (O(1) stack loops!)] -> [Chez / Racket Native]`,
    topicMapAscii: `SCHEME MAP: [define / lambda] -> [Lexical Closures] -> [Tail Recursion] -> [Continuations]`,
    chapters: [{ id: 'scm-1', title: '1. Tail Recursion & Lexical Closures (Zero Stack Growth!)', badge: 'SICP',
      summary: 'Scheme proves a minimal core (just `lambda` + lists + TCO) can build any language feature.',
      explanation: ['When the recursive call is the very last operation, Scheme reuses the current stack frame!'],
      code: `(define (sum-iter nums acc)
  (if (null? nums)
      acc
      (sum-iter (cdr nums) (+ acc (car nums)))))
(display (sum-iter '(14 28 42) 0))`, output: `84` }],
    interviewQuestions: [{ q: 'Why does Tail-Call Optimization matter?', a: 'Turns recursion into exact constant-stack loops so `n = 10,000,000` never triggers `StackOverflowError`.' }],
    miniProject: { title: 'Closure Adder', goal: 'Return a specialized lambda.', steps: ['Outer takes `k`, inner adds `x + k`.'], code: `(define (make-adder k) (lambda (x) (+ x k)))` },
    aiPrompt: 'Write clean tail-recursive Scheme (R7RS/Racket) with helper accumulators and zero mutation.',
  },
};
