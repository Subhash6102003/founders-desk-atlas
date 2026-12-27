import type { LanguageBook } from '../../types/languageBook';

export const SYSTEMS_BOOKS: Record<string, LanguageBook> = {
  c: {
    langId: 'c',
    name: 'C',
    tagline: 'Portable Assembly — Pointers, Stack vs Heap, Manual Memory, Structs & OS Kernels',
    motto: 'Trust the programmer; keep the language small and close to hardware.',
    year: 1972,
    paradigm: 'Procedural · Imperative · Low-Level Systems',
    typing: 'Static, Weak (implicit numeric conversions)',
    fileExt: '.c / .h',
    compileRunCmd: 'gcc -std=c11 -Wall -Wextra -O2 app.c -o app && ./app',
    originStory:
      'Created by Dennis Ritchie at Bell Labs to rewrite Unix without locking the OS to a single CPU’s assembly dialect. Almost every OS kernel (Linux, Windows NT, macOS XNU), database engine (PostgreSQL, SQLite), Git, and Python runtime (CPython) is written in C.',
    executionSummary:
      'Source `.c` passes through the Preprocessor (`#include`, `#define`), Compiler (C → Assembly), Assembler (→ `.o` object code), and Linker (`ld` links libc → native binary). Zero VM, zero Garbage Collector, zero runtime surprises.',
    asciiPipeline: `[app.c] --(cpp Preprocessor)--> [expanded.i] --(cc1 Compiler)--> [app.s ASM]
                                                                    |
[./app ELF/PE Binary] <--(ld Linker + libc)-- [app.o Obj] <--(as)---+`,
    topicMapAscii: `C FULL MAP: [Types/Sizes] -> [Relational/Bitwise Ops] -> [if/switch] -> [Loops]
  -> [Functions & Pass-by-Pointer] -> [Arrays Decay & Strings '\\0']
  -> [Pointers & Arithmetic] -> [malloc/calloc/free Heap] -> [struct / union]
  -> [Function Pointers (Manual Polymorphism)] -> [Undefined Behavior Traps]`,
    chapters: [
      {
        id: 'basics-types',
        title: '1. Program Anatomy, Primitive Types & `sizeof`',
        badge: 'Basics',
        summary: 'Explicit fixed-width integers (`stdint.h`) eliminate platform-dependent surprises.',
        explanation: [
          'C guarantees minimum sizes, not exact sizes for `int` / `long`. Always include `<stdint.h>` (`int32_t`, `uint64_t`, `size_t`) for portable systems code.',
          'Strings do NOT exist as a built-in type — they are `char` arrays terminated by a hidden null byte `\\0`.',
        ],
        code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    int32_t count = 42;
    size_t sz = sizeof(count);           // bytes on this CPU
    char label[] = "desk";               // actually 5 bytes: 'd','e','s','k','\\0'
    printf("%s count=%d (%zu bytes)\\n", label, count, sz);
    return 0;                            // 0 tells OS process succeeded
}`,
        output: `desk count=42 (4 bytes)`,
        pitfalls: ['Reading uninitialized stack variable `int x;` is Undefined Behavior (garbage bytes).', 'Forgetting room for trailing `\\0` causes buffer overflow!'],
      },
      {
        id: 'ops-loops',
        title: '2. Relational, Logical, Bitwise Operators, Statements & Loops',
        badge: 'Control',
        summary: 'In C, `0` is false and ANY non-zero integer is true — `=` inside `if()` is a famous trap!',
        explanation: [
          'Relational ops (`== != < > <= >=`) evaluate to integer `1` (true) or `0` (false). Logical `&&` and `||` short-circuit cleanly.',
          'Loops (`for`, `while`, `do-while`) map directly to tight CPU `cmp` + conditional jump instructions with zero overhead.',
        ],
        code: `#include <stdio.h>

int main(void) {
    int a = 10, b = 3;
    printf("div=%d rem=%d eq=%d\\n", a / b, a % b, (a == b));
    if (a > 5 && b != 0) {
        for (int i = 0; i < 4; i++) {
            if (i == 2) continue;
            printf("%d ", i);
        }
    }
    int n = 8;
    while (n > 1) { n >>= 1; }           // bitwise right shift == divide by 2
    printf("-> shifted=%d\\n", n);
    return 0;
}`,
        output: `div=3 rem=1 eq=0
0 1 3 -> shifted=1`,
        pitfalls: ['Writing `if (x = 5)` assigns 5 (truthy!) instead of comparing `x == 5`! Compile with `-Wall -Werror`.', 'Signed integer overflow is Undefined Behavior in C — optimizer can silently delete checks!'],
      },
      {
        id: 'pointers-heap',
        title: '3. Pointers, Pointer Arithmetic & Manual Heap (`malloc` / `free`)',
        badge: 'Memory',
        summary: 'Every byte in RAM has an address; pointers let C jump directly across memory.',
        explanation: [
          '`&x` takes the memory address of `x`; `*p` dereferences (reads/writes) the value stored at that address.',
          'Adding `1` to `int *p` jumps forward by `sizeof(int)` (4 bytes), NOT 1 byte! Array indexing `a[i]` is literally sugar for `*(a + i)`.',
        ],
        asciiDiagram: `int x = 10 @0x7FF0      int *p = &x @0x7FE8
  [ 10 ] <----------------- [ 0x7FF0 ]
*p = 25 writes directly into 0x7FF0!`,
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = malloc(4 * sizeof(int));
    if (!arr) return 1;                  // ALWAYS check NULL!
    for (int i = 0; i < 4; i++) arr[i] = (i + 1) * 10;
    printf("arr[2]=%d ptr=%d\\n", arr[2], *(arr + 2));
    free(arr);                           // release heap memory
    arr = NULL;                          // guard dangling pointer
    return 0;
}`,
        output: `arr[2]=30 ptr=30`,
      },
      {
        id: 'structs-oop',
        title: '4. Structs, Unions & Manual Polymorphism via Function Pointers',
        badge: 'Abstraction',
        summary: 'C has no `class`, yet the Linux kernel implements full OOP/vtables with structs + function pointers.',
        explanation: ['Group related fields inside `struct`; share identical bytes inside `union`; attach behavior callbacks using function pointers for OS drivers and virtual filesystems.'],
        code: `#include <stdio.h>

typedef struct {
    const char *name;
    int (*pay)(int paise);               // function pointer = manual method!
} Gateway;

int upi_pay(int p) { printf("UPI: %d\\n", p); return 0; }

int main(void) {
    Gateway gw = { .name = "UPI", .pay = upi_pay };
    gw.pay(199900);
    return 0;
}`,
        output: `UPI: 199900`,
      },
    ],
    interviewQuestions: [
      { q: 'Stack vs. Heap in C?', a: 'Stack stores fixed local frames automatically (freed on return). Heap (`malloc`/`calloc`) persists across calls until you call `free()` — forgetting leaks memory.' },
      { q: 'What causes a Segmentation Fault (SIGSEGV)?', a: 'Dereferencing NULL, freed/dangling pointers, out-of-bounds memory, or writing to read-only string literal segments.' },
      { q: 'Difference between `malloc` and `calloc`?', a: '`malloc(n)` returns uninitialized garbage bytes; `calloc(count, size)` zero-initializes memory and guards multiplication overflow.' },
    ],
    miniProject: {
      title: 'Safe Dynamic Int Vector (Grow-by-2×)',
      goal: 'Implement the exact engine behind C++ `std::vector` and Java `ArrayList` in raw C.',
      steps: ['Track `len`, `cap`, and heap `int *data`.', 'Double capacity via `realloc` into a temp pointer (never overwrite original on failure!).', 'Always provide a `vec_free()` destructor.'],
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int *data; size_t len, cap; } Vec;

int vec_push(Vec *v, int val) {
    if (v->len == v->cap) {
        size_t ncap = v->cap ? v->cap * 2 : 4;
        int *tmp = realloc(v->data, ncap * sizeof(int));
        if (!tmp) return -1;
        v->data = tmp; v->cap = ncap;
    }
    v->data[v->len++] = val;
    return 0;
}

int main(void) {
    Vec v = {0};
    for (int i = 0; i < 5; i++) vec_push(&v, i * 10);
    printf("len=%zu cap=%zu last=%d\\n", v.len, v.cap, v.data[v.len - 1]);
    free(v.data);
    return 0;
}`,
    },
    aiPrompt: 'Write strict C11 with `<stdint.h>`, NULL checks, bounds checks, `-Wall -Wextra -Werror`, zero UB, and explicit cleanup for [task].',
  },

  cpp: {
    langId: 'cpp',
    name: 'C++',
    tagline: 'Zero-Cost Abstractions — RAII, Classes/Vtables, Templates, STL & Move Semantics',
    motto: 'You don’t pay for what you don’t use.',
    year: 1985,
    paradigm: 'Multi-Paradigm (OOP · Generic · Systems · Functional)',
    typing: 'Static, Strong (modern C++20/23)',
    fileExt: '.cpp / .hpp',
    compileRunCmd: 'g++ -std=c++20 -Wall -Wextra -O2 app.cpp -o app && ./app',
    originStory:
      'Built by Bjarne Stroustrup ("C with Classes") to marry C’s raw silicon speed with OOP, generic templates, and deterministic destructors (RAII). Powers Chrome/V8, Unreal Engine, PyTorch/CUDA kernels, trading engines, and competitive programming.',
    executionSummary: 'Compiles AOT via GCC/Clang/MSVC straight to optimized native machine code with monomorphized templates (zero runtime generic boxing!).',
    asciiPipeline: `[app.cpp] --(Template Instantiation + Opt)--> [LLVM IR / GIMPLE] --> [Native x86/ARM Binary]`,
    topicMapAscii: `C++20 MAP: [Types/auto/const] -> [Relational/Spaceship <=>] -> [if/switch/loops]
  -> [References vs Pointers] -> [RAII & Smart Ptrs] -> [OOP Classes & virtual vtable]
  -> [Move Semantics &&] -> [STL: vector / unordered_map / span] -> [Templates & Concepts]`,
    chapters: [
      {
        id: 'modern-basics',
        title: '1. Modern C++20 Basics, Types, Relational Ops & Range Loops',
        badge: 'Basics',
        summary: 'Use `auto`, `std::string`, `const`, range-for, and `<=>` three-way comparison.',
        explanation: [
          'C++ adds **references (`T&`)** — non-null aliases safer than raw pointers — and `std::vector` / `std::string` that automatically free their heap memory.',
          'Range-based `for (const auto& x : items)` iterates cleanly with zero copies and zero index bugs.',
        ],
        code: `#include <iostream>
#include <vector>
#include <string>

int main() {
    std::vector<int> scores{14, 28, 42, 56};
    int sum = 0;
    for (int s : scores) {
        if (s >= 28 && s != 42) sum += s;
    }
    std::cout << "Filtered sum = " << sum << "\\n";
}`,
        output: `Filtered sum = 84`,
      },
      {
        id: 'raii-smart-ptr',
        title: '2. RAII & Smart Pointers (Stop Writing Raw `new`/`delete`!)',
        badge: 'Memory',
        summary: 'Tie every heap buffer, file, or mutex lock to a stack object destructor so leaks become impossible.',
        explanation: ['When a `std::unique_ptr` leaves scope (even via exception!), its destructor frees the heap object automatically — deterministic with zero GC pause!'],
        code: `#include <iostream>
#include <memory>

struct Session {
    int id;
    Session(int i) : id(i) { std::cout << "Open " << id << "\\n"; }
    ~Session() { std::cout << "Auto-Close " << id << "\\n"; }
};

int main() {
    auto s = std::make_unique<Session>(42);
    return 0; // destructor runs automatically here!
}`,
        output: `Open 42\nAuto-Close 42`,
      },
      {
        id: 'templates-stl',
        title: '3. Generic Templates & STL Data Structures',
        badge: 'STL / DSA',
        summary: 'Write one algorithm that compiles into specialized native instructions for every type.',
        explanation: ['Prefer `std::vector` (contiguous cache-friendly RAM) and `std::unordered_map` (O(1) hash lookup) or `std::map` (ordered Red-Black Tree O(log n)).'],
        code: `#include <iostream>
#include <unordered_map>
#include <string>

template <typename T>
T max_of(T a, T b) { return (a > b) ? a : b; }

int main() {
    std::unordered_map<std::string, int> counts{{"cpp", 99}, {"go", 88}};
    std::cout << max_of(10, 25) << " / cpp=" << counts["cpp"] << "\\n";
}`,
        output: `25 / cpp=99`,
      },
    ],
    oopDeepDive: [
      {
        concept: 'Encapsulation + RAII',
        tagline: 'Constructors establish invariants; destructors clean resources',
        analogy: 'Locking a door inside a scope ensures it unlocks even if someone trips and exits early.',
        keyRule: 'Follow the Rule of Zero: compose `std::string`, `std::vector`, `std::unique_ptr` instead of manual destructors.',
        code: `class Counter {
    int val_{0};
public:
    void inc() { ++val_; }
    int value() const { return val_; }
};`,
      },
      {
        concept: 'Runtime Polymorphism (virtual + vtable)',
        tagline: 'Dynamic dispatch via hidden pointer to per-class function table',
        analogy: 'Calling `shape->area()` jumps straight to Circle or Rect code through a 1-hop vtable.',
        keyRule: 'ALWAYS declare `virtual ~Base() = default;` on polymorphic base classes so deleting via base pointer never leaks!',
        code: `struct Shape {
    virtual double area() const = 0;
    virtual ~Shape() = default;
};
struct Square : Shape {
    double s;
    explicit Square(double s) : s(s) {}
    double area() const override { return s * s; }
};`,
      },
    ],
    interviewQuestions: [
      { q: 'What is RAII?', a: 'Resource Acquisition Is Initialization: acquire memory/files/locks in constructor, release deterministically in destructor on scope exit.' },
      { q: 'Pointer vs. Reference in C++?', a: 'References must bind on creation, cannot be null or rebound. Pointers can be null and reassigned.' },
      { q: 'Why mark polymorphic destructors `virtual`?', a: 'Without `virtual`, deleting a derived object through a `Base*` runs only `~Base()` — leaking derived resources (UB).' },
    ],
    miniProject: {
      title: 'Fast LRU Cache Skeleton (HashMap + Doubly Linked List)',
      goal: 'O(1) get & put using `std::list` + `std::unordered_map`.',
      steps: ['Store `(key, val)` nodes inside `std::list`.', 'Map `key -> list::iterator` inside `unordered_map`.', 'Splice accessed node to front in O(1); evict `back()` when full.'],
      code: `#include <iostream>
#include <list>
#include <unordered_map>

class LRU {
    size_t cap_;
    std::list<std::pair<int,int>> items_;
    std::unordered_map<int, decltype(items_)::iterator> idx_;
public:
    explicit LRU(size_t c) : cap_(c) {}
    int get(int k) {
        auto it = idx_.find(k);
        if (it == idx_.end()) return -1;
        items_.splice(items_.begin(), items_, it->second);
        return it->second->second;
    }
    void put(int k, int v) {
        if (auto it = idx_.find(k); it != idx_.end()) {
            it->second->second = v;
            items_.splice(items_.begin(), items_, it->second);
            return;
        }
        if (items_.size() == cap_) { idx_.erase(items_.back().first); items_.pop_back(); }
        items_.emplace_front(k, v);
        idx_[k] = items_.begin();
    }
};

int main() { LRU c(2); c.put(1,10); c.put(2,20); c.get(1); c.put(3,30); std::cout << c.get(2) << "," << c.get(1) << "\\n"; }`,
    },
    aiPrompt: 'Write idiomatic C++20 using RAII, `std::unique_ptr`, `std::span`, `const`, range-for, and zero raw `new`/`delete` for [task].',
  },

  rust: {
    langId: 'rust',
    name: 'Rust',
    tagline: 'Memory Safety & Fearless Concurrency Without a Garbage Collector',
    motto: 'If it compiles cleanly, entire classes of crashes & data races are impossible.',
    year: 2015,
    paradigm: 'Systems · Functional · Trait-Based (No Inheritance)',
    typing: 'Static, Strong, Inferred',
    fileExt: '.rs',
    compileRunCmd: 'cargo new app && cargo run',
    originStory:
      'Born at Mozilla to eliminate C++ memory vulnerabilities (70% of major browser security bugs!). Rust replaces Garbage Collection with compile-time Ownership, Borrowing, and Lifetimes — zero runtime cost.',
    executionSummary: 'Source `.rs` → HIR/MIR (Borrow Checker proves memory safety!) → LLVM IR → optimized native binary with Cargo managing deps/tests/docs.',
    asciiPipeline: `[main.rs] -> [HIR Type Check] -> [MIR Borrow Checker!] -> [LLVM Opt] -> [Fast Native Binary]
                                   (Proves 0 UAF / 0 Races!)`,
    topicMapAscii: `RUST MAP: [let vs mut] -> [Types & Overflow] -> [if/match Expressions] -> [loop/while/for]
  -> [Ownership & Move] -> [Borrowing &T / &mut T] -> [struct / enum / Option / Result]
  -> [Traits (Polymorphism)] -> [Iterators & Closures] -> [Send/Sync Concurrency]`,
    chapters: [
      {
        id: 'basics-immutable',
        title: '1. Variables (`let` Immutable Default), Expressions & `match`',
        badge: 'Basics',
        summary: 'Everything in Rust is an expression returning a value, and `match` forces exhaustive handling.',
        explanation: ['Bindings are **immutable by default** (`let x = 5;`); opt into mutation explicitly with `let mut`.', 'No `null` exists! Missing values use `Option<T>` (`Some(v)` / `None`), forcing safe handling at compile time.'],
        code: `fn main() {
    let x: i32 = 10;                 // immutable
    let mut sum = 0;                 // explicit mutability
    for i in 1..=5 {                 // inclusive range loop
        if i != 3 { sum += i; }
    }
    let grade = match sum {
        12 => "PERFECT",
        0..=11 => "LOW",
        _ => "HIGH",
    };
    println!("x={x}, sum={sum}, grade={grade}");
}`,
        output: `x=10, sum=12, grade=PERFECT`,
      },
      {
        id: 'ownership-borrowing',
        title: '2. Ownership, Move Semantics & The Borrow Checker',
        badge: 'Core Secret',
        summary: 'One owner per heap value; many `&T` readers OR one `&mut T` writer — never both at once.',
        explanation: ['Assigning a heap `String` moves ownership (invalidating the old variable so double-free is impossible). Pass `&s` to borrow cleanly without copying or losing ownership.'],
        code: `fn greet(name: &str) {             // borrows read-only
    println!("Welcome, {name}!");
}

fn main() {
    let user = String::from("Priya");
    greet(&user);                    // borrowed, NOT moved!
    println!("Still own: {user}");   // compiles cleanly!
}`,
        output: `Welcome, Priya!\nStill own: Priya`,
        pitfalls: ['Returning a reference to a local variable created inside a function fails borrow check (prevents dangling pointers!).', 'Spamming `.clone()` everywhere hides ownership design — model lifetimes/slices cleanly.'],
      },
      {
        id: 'traits-result',
        title: '3. Traits (Polymorphism), Enums & `Result<T, E>` Errors',
        badge: 'Safety',
        summary: 'Explicit errors with `?` propagation replace invisible exceptions.',
        explanation: ['No class inheritance — compose shared behavior using `trait` + `impl Trait for Struct` (zero-cost static dispatch or `dyn Trait` dynamic dispatch).'],
        code: `trait Chargeable { fn charge(&self, paise: u64); }
struct Upi;
impl Chargeable for Upi {
    fn charge(&self, p: u64) { println!("UPI charged {p} paise"); }
}

fn parse_amount(raw: &str) -> Result<u64, String> {
    let n: u64 = raw.parse().map_err(|_| "Invalid integer".to_string())?;
    if n == 0 { return Err("Must be > 0".into()); }
    Ok(n)
}

fn main() {
    let amt = parse_amount("199900").unwrap_or(0);
    Upi.charge(amt);
}`,
        output: `UPI charged 199900 paise`,
      },
    ],
    interviewQuestions: [
      { q: 'How does Rust achieve memory safety without GC?', a: 'Affine ownership rules ensure every heap allocation has one owner freed deterministically via `Drop` at scope exit, while the Borrow Checker rejects aliasing mutable references at compile time.' },
      { q: 'Difference between `String` and `&str`?', a: '`String` is an owned, growable heap UTF-8 buffer. `&str` is a borrowed read-only slice pointing to UTF-8 bytes.' },
    ],
    miniProject: {
      title: 'Word Frequency CLI using HashMap & Entry API',
      goal: 'Count words cleanly without unsafe pointers or null checks.',
      steps: ['Iterate `.split_whitespace()`.', 'Use `map.entry(word).and_modify(|c| *c += 1).or_insert(1)`.'],
      code: `use std::collections::HashMap;
fn main() {
    let text = "rust go rust zig rust go";
    let mut freq: HashMap<&str, usize> = HashMap::new();
    for w in text.split_whitespace() {
        *freq.entry(w).or_insert(0) += 1;
    }
    println!("{freq:?}");
}`,
    },
    aiPrompt: 'Write idiomatic safe Rust (edition 2021) using `Result`, `?`, slices `&str`, iterators, zero `unwrap()` in prod, and minimal cloning for [task].',
  },

  zig: {
    langId: 'zig',
    name: 'Zig',
    tagline: 'Simple Modern C Replacement — Zero Hidden Allocations & `comptime` Power',
    motto: 'No hidden control flow, no hidden memory allocations.',
    year: 2016,
    paradigm: 'Systems · Imperative · Comptime Metaprogramming',
    typing: 'Static, Strong',
    fileExt: '.zig',
    compileRunCmd: 'zig run app.zig',
    originStory: 'Designed by Andrew Kelley to fix C’s rough edges (build system, undefined behavior, headers, macros) while staying brutally transparent.',
    executionSummary: 'Zig compiles natively (also acts as a drop-in cross-compiling C/C++ toolchain!) using LLVM/self-hosted backends.',
    asciiPipeline: `[app.zig] --(comptime eval + Safety Checks)--> [Native Binary / C Cross-Compile]`,
    topicMapAscii: `ZIG MAP: [const/var] -> [Explicit Allocator] -> [Error Unions !T] -> [defer/errdefer] -> [comptime] -> [C Interop]`,
    chapters: [
      {
        id: 'zig-core',
        title: '1. Explicit Allocators, Error Unions (`!`), `defer` & Loops',
        badge: 'Core',
        summary: 'Functions that allocate heap memory explicitly take an `Allocator` parameter — zero surprises!',
        explanation: ['`defer` runs on EVERY exit path; `errdefer` runs ONLY when returning an error (perfect rollback cleanup!).', '`comptime` executes regular Zig code during compilation, replacing fragile C preprocessor macros and C++ templates.'],
        code: `const std = @import("std");

fn divide(a: i32, b: i32) !i32 {
    if (b == 0) return error.DivisionByZero;
    return @divTrunc(a, b);
}

pub fn main() !void {
    const nums = [_]i32{ 10, 20, 30 };
    var sum: i32 = 0;
    for (nums) |n| {
        if (n >= 20) sum += n;
    }
    const q = try divide(sum, 2);
    std.debug.print("sum={d}, half={d}\\n", .{ sum, q });
}`,
        output: `sum=50, half=25`,
      },
    ],
    interviewQuestions: [
      { q: 'Why pass allocators explicitly in Zig?', a: 'Makes every heap allocation visible in the signature — essential for kernels, games, embedded, and leak testing.' },
    ],
    miniProject: {
      title: 'Safe Arena Cleanup with `errdefer`',
      goal: 'Guarantee partial initialization never leaks memory.',
      steps: ['Create allocator/arena.', 'Attach `defer arena.deinit()`.', 'Iterate and return structured result.'],
      code: `const std = @import("std");
pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const list = try std.ArrayList(i32).initCapacity(gpa.allocator(), 4);
    var m = list;
    defer m.deinit(gpa.allocator());
    try m.append(gpa.allocator(), 99);
    std.debug.print("item={d}\\n", .{m.items[0]});
}`,
    },
    aiPrompt: 'Write clean Zig passing explicit `std.mem.Allocator` with `defer`/`errdefer` cleanup for [task].',
  },

  assembly: {
    langId: 'assembly',
    name: 'Assembly (x86-64 / ARM64)',
    tagline: 'Direct Human-Readable CPU Instructions, Registers, Flags & Calling Conventions',
    motto: 'Every high-level loop, object, and async call compiles down to THIS.',
    year: 1949,
    paradigm: 'Machine-Level Imperative',
    typing: 'Untyped bytes / word sizes',
    fileExt: '.s / .asm',
    compileRunCmd: 'nasm -f elf64 app.asm && ld app.o -o app && ./app',
    originStory: 'Born right after raw binary switches so humans could write `mov` and `add` instead of hexadecimal opcodes. Essential for reading Compiler Explorer output, debugging crashes, SIMD kernels, and bootloaders.',
    executionSummary: '1:1 Assembler maps each mnemonic directly into binary machine instructions fetched, decoded, and executed inside the CPU pipeline.',
    asciiPipeline: `[app.asm] --(as / nasm)--> [Machine Bytes: 48 89 D8 ...] --> [CPU Fetch -> Decode -> ALU -> Retire]`,
    topicMapAscii: `ASM MAP: [Registers rax..rsp] -> [ALU add/sub/imul] -> [Flags ZF/CF/SF] -> [cmp + jmp Loops] -> [Stack Frame & ABI] -> [syscall]`,
    chapters: [
      {
        id: 'regs-loops',
        title: '1. Registers, Relational Comparisons (`cmp`) & Loops',
        badge: 'Hardware',
        summary: 'How `if (a < b)` and `for` loops actually execute inside silicon.',
        explanation: ['CPU has zero `if` or `for` keywords! `cmp rax, rbx` subtracts internally and sets flags (`ZF`, `SF`, `CF`); conditional jumps (`je`, `jl`, `jg`, `jne`) branch the Instruction Pointer (`rip`).'],
        code: `; x86-64 AT&T/Intel conceptual sum 1..5 in rax
    xor   rax, rax      ; sum = 0 (fast zeroing idiom)
    mov   rcx, 5        ; loop counter = 5
loop_start:
    add   rax, rcx      ; sum += counter
    dec   rcx           ; counter--
    jnz   loop_start    ; jump if Zero Flag (ZF) == 0
; Result: rax == 15!`,
        output: `rax = 15 (stored directly in 64-bit CPU register!)`,
      },
    ],
    interviewQuestions: [
      { q: 'Why `xor rax, rax` instead of `mov rax, 0`?', a: 'Shorter instruction encoding (fewer I-cache bytes) and CPUs break false register dependencies cleanly.' },
    ],
    miniProject: {
      title: 'Read Any Compiled Function via Godbolt',
      goal: 'Trace a simple C/Rust loop side-by-side against its x86-64 output.',
      steps: ['Open `sum(int n)` with `-O0` vs `-O2`.', 'Notice `-O2` replaces O(n) loop with closed-form `n*(n+1)/2`!'],
      code: `; SysV AMD64 ABI args: rdi, rsi, rdx, rcx, r8, r9 | Return: rax
sum_pair:
    lea eax, [rdi + rsi]   ; computes a + b in 1 cycle without touching flags!
    ret`,
    },
    aiPrompt: 'Explain this x86-64 disassembly line by line, naming SysV ABI registers, stack frame layout, flags, and branch behavior.',
  },
};
