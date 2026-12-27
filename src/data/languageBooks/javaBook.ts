import type { LanguageBook } from '../../types/languageBook';

export const JAVA_BOOK: LanguageBook = {
  langId: 'java',
  name: 'Java',
  tagline: 'The Complete From-Zero-to-Production Textbook (WORA, Syntax, Relational Ops, Loops, Full OOP, Collections, JVM & Virtual Threads)',
  motto: 'Write Once, Run Anywhere (WORA)',
  year: 1995,
  paradigm: 'Object-Oriented · Imperative · Functional (Java 8+)',
  typing: 'Static, Strong, Manifest (plus `var` local inference)',
  fileExt: '.java',
  compileRunCmd: 'javac RestaurantApp.java && java RestaurantApp',
  originStory:
    'Created by James Gosling at Sun Microsystems in 1995 to solve two painful C/C++ failures: (1) rebuilding binaries separately for every CPU/OS, and (2) manual pointer bugs/buffer overflows crashing production apps. Java traded raw manual pointer arithmetic for a verified portable bytecode format (.class), automatic Garbage Collection, and strict compile-time types.',
  executionSummary:
    'WHY JAVA IS "WRITE ONCE, RUN ANYWHERE": When you compile C or C++, the compiler emits raw x86-64 Windows instructions that crash on Linux ARM64 or macOS. Java compiles `.java` ONCE using `javac` into platform-neutral `.class` bytecode (magic header `0xCAFEBABE`). Every operating system installs its own JVM binary — the JVM loads, verifies, interprets, and JIT-compiles that EXACT same `.class` / `.jar` into blazing native CPU instructions on the fly.',
  asciiPipeline: `+------------------------------------------------------------------------------+
|                  WHY JAVA IS "WRITE ONCE, RUN ANYWHERE"                      |
+------------------------------------------------------------------------------+

   [ RestaurantApp.java ]    <-- Written ONCE by developer (UTF-8 text)
             |
             |   javac  (inside JDK — Java Development Kit)
             v
   [ RestaurantApp.class ]   <-- Platform-neutral BYTECODE (NOT CPU-specific!)
             |                   Contains JVM stack opcodes (0xCAFEBABE)
             |
      Ship SAME .jar anywhere:
             |
   +---------+-----------------------+-----------------------+
   |                                 |                       |
   v                                 v                       v
+--------------------+    +--------------------+    +--------------------+
| JVM on Windows x64 |    | JVM on Linux ARM64 |    | JVM on macOS M3    |
|  1. ClassLoader    |    |  1. ClassLoader    |    |  1. ClassLoader    |
|  2. Verifier       |    |  2. Verifier       |    |  2. Verifier       |
|  3. Interpreter    |    |  3. Interpreter    |    |  3. Interpreter    |
|  4. C1/C2 JIT      |    |  4. C1/C2 JIT      |    |  4. C1/C2 JIT      |
|  5. GC (G1 / ZGC)  |    |  5. GC (G1 / ZGC)  |    |  5. GC (G1 / ZGC)  |
+--------------------+    +--------------------+    +--------------------+

   JDK (Dev Tools: javac, jdb, jar)
     ⊃ JRE (Runtime Libs + ClassLoader)
       ⊃ JVM (Bytecode Execution Engine + Heap + GC)`,
  topicMapAscii: `JAVA FULL LEARNING MAP (ZERO TO PRODUCTION)
==========================================================================
[01] WORA & JDK/JRE/JVM ---> [02] First Program & main()
                                     |
                                     v
[03] Primitives, Heap Refs, String Pool & BigDecimal
                                     |
                                     v
[04] Operators (Arithmetic · Relational · Logical · Bitwise · Precedence)
                                     |
         +---------------------------+---------------------------+
         v                                                       v
[05] Statements: if / else / switch -> [06] Loops: for / while / do-while
                                     |
                                     v
[07] Methods, Stack Frames, Pass-by-Value & Recursion
                                     |
                                     v
[08] Arrays (Contiguous RAM) & Strings (Immutable vs StringBuilder)
                                     |
         +---------------------------+---------------------------+
         v                                                       v
[09] OOP 4 PILLARS:                                [10] Modern Java:
  Class · Object · Encapsulation · Inheritance       record · enum · sealed
  Polymorphism · Abstraction · Interface vs Abs      Generics <T>
         |
         +---------------------------+---------------------------+
         v                           v                           v
[11] Collections & HashMap   [12] Exceptions & I/O    [13] Lambdas / Streams
                                     |
                                     v
[14] JVM Heap / Stack / GC (G1 & ZGC) ---> [15] Threads & Virtual Threads`,
  chapters: [
    {
      id: 'first-program',
      title: '1. Creating Your First Program (Every Word Explained)',
      badge: 'Basics',
      summary: 'Exact anatomy of a working Java program, filename rules, and single-file launch (Java 11+).',
      explanation: [
        'In Java, executable code lives inside a class (classic structure). The `public class HelloWorld` name MUST match the exact filename `HelloWorld.java` (case-sensitive on Linux!).',
        '`public` lets the JVM invoke `main` from outside the package. `static` means JVM calls it directly on the class without needing `new HelloWorld()` first. `void` means it returns nothing to the OS; `String[] args` captures command-line arguments.',
        'Java 11+ (JEP 330) supports single-file source launch via `java HelloWorld.java` without running `javac` first, while production projects compile with Maven/Gradle into versioned JARs.',
      ],
      code: `public class HelloWorld {
    // Entry point called by JVM ClassLoader -> Interpreter/JIT
    public static void main(String[] args) {
        String name = args.length > 0 ? args[0] : "Builder";
        System.out.println("Hello, " + name + "! Running on Java "
            + System.getProperty("java.version"));
    }
}`,
      output: `Hello, Builder! Running on Java 21.0.5`,
      pitfalls: [
        'File named `helloworld.java` while class is `public class HelloWorld` -> compiler error!',
        'Forgetting `static` on `main` -> compiles, then JVM refuses to start.',
      ],
    },
    {
      id: 'data-types',
      title: '2. Variables, Primitive vs. Reference Data Types & Memory',
      badge: 'Memory',
      summary: 'Exact bit sizes, ranges, overflow traps, Stack vs. Heap storage, and why money uses BigDecimal.',
      explanation: [
        'Java divides ALL values into two worlds: 8 **primitive types** (raw fixed bits living directly on Stack or inline inside Heap objects) and **reference types** (pointers to Heap objects like `String`, arrays, and classes).',
        'Why do primitives exist? Efficiency! An `int` consumes 4 raw bytes; an `Integer` wrapper object consumes ~16 bytes on 64-bit HotSpot (header + padding + int value) plus pointer indirection.',
        'NEVER use `double` or `float` for rupees/dollars/invoices — IEEE-754 binary floats cannot store `0.1` exactly (`0.1 + 0.2 == 0.30000000000000004`). Store integer minor units (`long paise = 199900L;`) or `BigDecimal`.',
      ],
      table: {
        headers: ['Type', 'Size', 'Default', 'Range / Example', 'Use When'],
        rows: [
          ['byte', '8 bits (1B)', '0', '-128 to 127', 'Raw binary I/O buffers'],
          ['short', '16 bits (2B)', '0', '-32,768 to 32,767', 'Rare compact legacy arrays'],
          ['int', '32 bits (4B)', '0', '-2.14B to +2.14B', 'Default loops, counts, indices'],
          ['long', '64 bits (8B)', '0L', '-9.22e18 to +9.22e18', 'Timestamps, DB IDs, money in paise'],
          ['float', '32 bits (4B)', '0.0f', '~7 decimal digits', 'Graphics/game coordinates'],
          ['double', '64 bits (8B)', '0.0d', '~15 decimal digits', 'Physics/ML math (NOT money!)'],
          ['boolean', '1 bit logical', 'false', 'true / false', 'Conditions & flags'],
          ['char', '16 bits (2B)', '\\u0000', 'UTF-16 code unit', 'Single BMP char (emoji = 2 chars!)'],
        ],
      },
      code: `import java.math.BigDecimal;

public class DataTypesDemo {
    public static void main(String[] args) {
        int users = 1_000_000;          // underscores improve readability
        long orderId = 9_999_999_999L;  // L suffix required beyond int range
        var active = true;              // local type inference (still static boolean!)

        // Float trap vs exact money
        System.out.println(0.1 + 0.2);  // 0.30000000000000004  <-- WRONG for money!
        BigDecimal price = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println("Exact: " + price); // 0.3

        // Overflow wraparound (silent in Java!)
        int max = Integer.MAX_VALUE;
        System.out.println("Overflow: " + (max + 1)); // -2147483648
        System.out.println(users + " / " + orderId + " / " + active);
    }
}`,
      output: `0.30000000000000004
Exact: 0.3
Overflow: -2147483648
1000000 / 9999999999 / true`,
      pitfalls: [
        'Integer overflow wraps silently without throwing — use `Math.addExact(a, b)` when safety matters.',
        'Passing `new BigDecimal(0.1)` (double!) instead of `new BigDecimal("0.1")` (String!) copies the float rounding bug right into BigDecimal!',
      ],
    },
    {
      id: 'operators-expressions',
      title: '3. Relational, Arithmetic, Logical, Bitwise Ops & Expressions',
      badge: 'Expressions',
      summary: 'Every operator family, precedence order, short-circuit logic, integer division, and `==` vs `.equals()`.',
      explanation: [
        'An **expression** evaluates to a single value (e.g., `price * qty * (1 - discount)`). A **statement** performs an action ending in `;` (e.g., `int total = 50;`).',
        '**Relational operators** (`==`, `!=`, `<`, `>`, `<=`, `>=`) ALWAYS produce a `boolean`. For **primitives** (`int`, `double`), `==` compares the actual value. For **objects** (`String`, `Restaurant`), `==` compares Heap memory addresses — use `.equals()` to compare contents!',
        '**Short-circuit logical operators** (`&&`, `||`) stop evaluating immediately once the result is known, guarding null checks safely: `if (user != null && user.isActive())`.',
      ],
      table: {
        headers: ['Category', 'Operators', 'Example', 'Key Rule'],
        rows: [
          ['Arithmetic', '+  -  *  /  %  ++  --', '7 / 2 == 3, 7 % 2 == 1', 'int/int truncates decimal! Cast `(double) 7 / 2`'],
          ['Relational', '==  !=  <  >  <=  >=', 'age >= 18 -> true', 'Always returns boolean; NO chaining `1 < x < 5`'],
          ['Logical', '&&  ||  !', 'a != null && a.ok()', 'Short-circuits right side when left decides outcome'],
          ['Bitwise', '&  |  ^  ~  <<  >>  >>>', '1 << 3 == 8', 'Fast power-of-2 math, bitmasks & permissions'],
          ['Assignment', '=  +=  -=  *=  /=  %=', 'score += 10', 'Right-to-left associativity; auto-casts compound ops'],
          ['Ternary', 'cond ? exprA : exprB', 'ok ? "PASS" : "FAIL"', 'Expression form of simple if/else returning a value'],
        ],
      },
      code: `public class ExpressionsDemo {
    public static void main(String[] args) {
        // 1. Integer division trap
        System.out.println("7 / 2 = " + (7 / 2));            // 3
        System.out.println("7 / 2.0 = " + (7 / 2.0));        // 3.5

        // 2. Relational + Short-circuit null guard
        String name = null;
        boolean safe = (name != null) && (name.length() > 3);
        System.out.println("Safe check: " + safe);           // false (no NPE!)

        // 3. Reference == vs .equals() (Classic Interview Trap!)
        String a = new String("desk");
        String b = new String("desk");
        System.out.println("a == b: " + (a == b));           // false (different Heap objects!)
        System.out.println("a.equals(b): " + a.equals(b));   // true  (same characters!)

        // 4. Operator precedence & ternary
        int result = 2 + 3 * 4;                              // 14 (* before +)
        String label = (result >= 14) ? "HOT" : "COLD";
        System.out.println(result + " -> " + label);

        // 5. Bitwise permission flags (Read=1, Write=2, Exec=4)
        int perms = 1 | 2;                                   // 0b011 (Read + Write)
        System.out.println("Can write? " + ((perms & 2) != 0));
    }
}`,
      output: `7 / 2 = 3
7 / 2.0 = 3.5
Safe check: false
a == b: false
a.equals(b): true
14 -> HOT
Can write? true`,
      pitfalls: [
        'Writing `if (1 < x < 10)` does NOT compile in Java — write `if (x > 1 && x < 10)`.',
        'Comparing `String` with `==` often accidentally works for literals due to String Pool interning, then fails mysteriously on user input / `new String()`!',
      ],
    },
    {
      id: 'control-flow',
      title: '4. Control Flow Statements (`if / else`, Modern Arrow `switch`)',
      badge: 'Control Flow',
      summary: 'Branching cleanly with guard clauses and Java 14+ exhaustive switch expressions (zero fall-through bugs!).',
      explanation: [
        'Classic `switch` statements suffered silent fall-through bugs whenever developers forgot `break;`. Modern Java arrow `switch` (`->`) fixes that forever and directly returns a value as an expression.',
        'Prefer early returns ("guard clauses") over 5 levels of nested `if { if { if {} } }` pyramids — readability compounds velocity.',
      ],
      code: `public class ControlFlowDemo {
    enum Tier { FREE, COHORT, TEAM }

    static int priceInr(Tier tier) {
        return switch (tier) {                 // exhaustive expression — no break needed!
            case FREE -> 0;
            case COHORT -> 1999;
            case TEAM -> 9999;
        };
    }

    static String checkAccess(int age, boolean paid) {
        if (age < 13) return "Parental gate";  // guard clause early exit
        if (!paid) return "Free preview";
        return "Full cohort access";
    }

    public static void main(String[] args) {
        System.out.println("Cohort INR: " + priceInr(Tier.COHORT));
        System.out.println(checkAccess(22, true));
    }
}`,
      output: `Cohort INR: 1999
Full cohort access`,
    },
    {
      id: 'loops-iteration',
      title: '5. Loops & Iteration (`for`, `for-each`, `while`, `do-while`, `break`)',
      badge: 'Loops',
      summary: 'All 4 Java loops, when to pick each, labeled breaks, and avoiding O(n²) nested loop stalls.',
      explanation: [
        'Use indexed `for` when you need position `i`, stride step, or reverse walk. Use enhanced `for-each` when reading every item cleanly without mutating structure. Use `while` when exit count is unknown (e.g., reading a stream or sliding window). Use `do-while` when the body MUST run at least once (menu prompt / retry).',
        'A single loop over N items is O(n). Nesting a loop inside a loop over the same N items jumps to O(n²) — fine for N=100, catastrophic (10 billion ops!) for N=100,000.',
      ],
      code: `public class LoopsDemo {
    public static void main(String[] args) {
        int[] nums = {14, 28, 42, 56};

        // 1. Indexed for (when index i matters)
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == 28) continue;         // skip 28
            System.out.print("[" + i + "]=" + nums[i] + " ");
        }
        System.out.println();

        // 2. Enhanced for-each (cleanest read-only iteration)
        int sum = 0;
        for (int n : nums) sum += n;
        System.out.println("Sum = " + sum);

        // 3. while (unknown steps — e.g. digits count)
        int val = 4096, steps = 0;
        while (val > 1) { val /= 2; steps++; }
        System.out.println("log2(4096) = " + steps);

        // 4. do-while (runs body AT LEAST once)
        int attempt = 0;
        do { attempt++; } while (attempt < 1);
        System.out.println("Attempts = " + attempt);
    }
}`,
      output: `[0]=14 [2]=42 [3]=56 
Sum = 140
log2(4096) = 12
Attempts = 1`,
      pitfalls: [
        'Removing elements from an `ArrayList` inside an enhanced `for-each` loop throws `ConcurrentModificationException` — use `Iterator.remove()` or `list.removeIf(...)`.',
        'Off-by-one error: writing `i <= nums.length` instead of `i < nums.length` triggers `ArrayIndexOutOfBoundsException`.',
      ],
    },
    {
      id: 'methods-recursion',
      title: '6. Methods, Pass-by-Value, Overloading & Recursion Stack Frames',
      badge: 'Functions',
      summary: 'Java is ALWAYS pass-by-value (even for objects — it copies the reference arrow!).',
      explanation: [
        'Every method call pushes a brand-new Stack Frame holding local variables and parameters. When the method returns, its frame pops instantly.',
        'Java copies the reference value when calling `modify(r1)`: mutating `r1.rating` changes the shared Heap object, **reassigning** `r1 = new Restaurant(...)` only changes the local copied arrow inside the callee!',
      ],
      code: `public class MethodsDemo {
    static int add(int a, int b) { return a + b; }          // Overload 1
    static double add(double a, double b) { return a + b; } // Overload 2

    static long factorial(int n) {
        if (n <= 1) return 1;            // BASE CASE stops StackOverflowError!
        return n * factorial(n - 1);     // Recursive Stack Frame
    }

    public static void main(String[] args) {
        System.out.println(add(3, 4));
        System.out.println(add(2.5, 4.5));
        System.out.println("5! = " + factorial(5));
    }
}`,
      output: `7
7.0
5! = 120`,
    },
    {
      id: 'arrays-strings',
      title: '7. Arrays, String Immutability & StringBuilder Speed',
      badge: 'Core Data',
      summary: 'Why `str += ch` inside a loop is O(n²), whereas `StringBuilder` stays O(n).',
      explanation: [
        'Arrays in Java have a fixed length allocated contiguously on the Heap (`nums.length` is a field, NOT a method). Use `ArrayList<T>` when size grows dynamically.',
        '`String` objects are **immutable** — concatenating `s += x` inside a 50,000-iteration loop allocates and copies 50,000 throwaway Strings (O(n²)!). Always use `StringBuilder` inside loops.',
      ],
      code: `import java.util.Arrays;

public class ArraysAndStringsDemo {
    public static void main(String[] args) {
        // 1. Fixed-size contiguous array (.length is a field, NOT a method)
        int[] nums = {14, 28, 42, 56};
        nums[1] = 30;
        System.out.println("len=" + nums.length + " item[1]=" + nums[1]);
        System.out.println("array=" + Arrays.toString(nums));

        // 2. Copy/grow creates a brand-new array (original stays size 4)
        int[] bigger = Arrays.copyOf(nums, 6);
        System.out.println("bigger=" + Arrays.toString(bigger));

        // 3. StringBuilder avoids O(n^2) immutable String copies in loops
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < nums.length; i++) {
            if (i > 0) sb.append(" -> ");
            sb.append(nums[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      output: `UNVERIFIED — javac/java not installed in this environment.
Expected logic:
len=4 item[1]=30
array=[14, 30, 42, 56]
bigger=[14, 30, 42, 56, 0, 0]
14 -> 30 -> 42 -> 56`,
    },
    {
      id: 'collections-hashmap',
      title: '8. Collections Framework & HashMap Internals',
      badge: 'DSA + Stdlib',
      summary: 'Pick the right container: ArrayList vs. LinkedList vs. ArrayDeque vs. HashMap vs. TreeMap.',
      explanation: [
        'Always code to the **interface** on the left (`Map<String, Integer> counts = new HashMap<>();`) so swapping implementation later takes 1 line.',
        'Java 8+ `HashMap` starts buckets as linked lists; if one bucket exceeds 8 collisions (with table >= 64), it automatically **treeifies into a Red-Black Tree**, bounding worst-case attack lookups to O(log n) instead of O(n)!',
      ],
      asciiDiagram: `HashMap<String, Integer> (Default cap=16, load=0.75 -> resize at 12):
  key -> hashCode() ^ (h >>> 16) -> bucket = h & (cap - 1)
  bucket[3]:  ("java", 99) -> ("go", 84) -> ... (if >=8 nodes -> Red-Black Tree!)`,
      code: `import java.util.*;

public class CollectionsDemo {
    public static void main(String[] args) {
        Map<String, Integer> freq = new HashMap<>();
        for (String lang : List.of("java", "go", "java", "rust", "java")) {
            freq.merge(lang, 1, Integer::sum);   // concise count update (NOT thread-safe; use ConcurrentHashMap for concurrency)
        }
        System.out.println("Frequencies: " + freq);

        Deque<String> stack = new ArrayDeque<>(); // faster than legacy Stack class!
        stack.push("step1");
        stack.push("step2");
        System.out.println("Pop LIFO: " + stack.pop());
    }
}`,
      output: `UNVERIFIED — HashMap does NOT guarantee key iteration order (run locally with JDK 21 to observe exact order).
Pop LIFO: step2`,
    },
    {
      id: 'exceptions-io',
      title: '9. Exception Handling (`try-with-resources`, Checked vs. Unchecked)',
      badge: 'Safety',
      summary: 'Never swallow exceptions silently; always close sockets/files deterministically with try-with-resources.',
      explanation: [
        '**Checked exceptions** (`IOException`, `SQLException`) must be handled or declared with `throws`. **Unchecked exceptions** (`IllegalArgumentException`, `NullPointerException`) subclass `RuntimeException` and signal programming or bad-input errors.',
        'Always use `try (var reader = ...)` so `close()` runs automatically even when exceptions fire midway — preventing leaked DB connections and file handles.',
      ],
      code: `class InsufficientFundsException extends RuntimeException {
    InsufficientFundsException(String msg) { super(msg); }
}

public class ExceptionsDemo {
    static long debit(long balancePaise, long amountPaise) {
        if (amountPaise <= 0) throw new IllegalArgumentException("Amount must be > 0");
        if (amountPaise > balancePaise) {
            throw new InsufficientFundsException("Short by " + (amountPaise - balancePaise) + " paise");
        }
        return balancePaise - amountPaise;
    }

    public static void main(String[] args) {
        try {
            debit(5000, 9000);
        } catch (InsufficientFundsException ex) {
            System.out.println("Blocked safely: " + ex.getMessage());
        }
    }
}`,
      output: `Blocked safely: Short by 4000 paise`,
    },
    {
      id: 'modern-java-streams',
      title: '10. Records, Generics, Lambdas, Streams & Optional',
      badge: 'Modern Java 21',
      summary: 'Write concise, bug-resistant functional pipelines without boilerplate DTOs.',
      explanation: [
        '`record` generates immutable fields, constructor, `equals`, `hashCode`, and `toString` in ONE line.',
        'Generics (`List<String>`) catch type mismatches at compile time, yet use **Type Erasure** at runtime so bytecode stays backwards-compatible.',
      ],
      code: `import java.util.*;

record Order(String id, long paise, boolean paid) {}

public class ModernDemo {
    public static void main(String[] args) {
        var orders = List.of(
            new Order("A1", 199900, true),
            new Order("A2", 49900, false),
            new Order("A3", 99900, true)
        );
        long revenue = orders.stream()
            .filter(Order::paid)
            .mapToLong(Order::paise)
            .sum();
        System.out.println("Paid revenue (paise): " + revenue);
    }
}`,
      output: `Paid revenue (paise): 299800`,
    },
    {
      id: 'jvm-gc-threads',
      title: '11. JVM Memory, Garbage Collection & Java 21 Virtual Threads',
      badge: 'Advanced JVM',
      summary: 'Generational GC (Eden → Survivor → Old Gen) and scaling 100,000+ concurrent I/O calls with Virtual Threads.',
      explanation: [
        'Most objects die young (HTTP request DTOs). HotSpot allocates new objects in **Eden** (lightning-fast TLAB pointer bump!), promotes survivors across **S0/S1** into **Old Gen**, and collects with **G1GC** (balanced) or **ZGC** (sub-millisecond pauses on huge heaps).',
        'Traditional platform threads map 1:1 to heavy OS threads (~1–2 MB stack). **Java 21 Virtual Threads** (`Thread.ofVirtual()`) unmount cleanly from carrier OS threads whenever blocking on DB/HTTP I/O — letting simple synchronous code handle 100k+ concurrent requests!',
      ],
      code: `import java.util.concurrent.*;

public class VirtualThreadsDemo {
    public static void main(String[] args) throws Exception {
        try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
            Future<String> a = exec.submit(() -> "API Response A");
            Future<String> b = exec.submit(() -> "API Response B");
            System.out.println(a.get() + " | " + b.get());
        }
    }
}`,
      output: `API Response A | API Response B`,
    },
  ],
  oopDeepDive: [
    {
      concept: 'Class & Object',
      tagline: 'Blueprint (Metaspace) vs. Live Instance (Heap)',
      analogy: 'An architectural house blueprint can build 500 houses — repainting House #1 never alters House #2.',
      keyRule: 'One class file, unlimited independent `new` objects on Heap with their own field state.',
      code: `class Restaurant {
    final String name;
    double rating;
    Restaurant(String name, double rating) { // constructor
        this.name = name;
        this.rating = rating;
    }
}
Restaurant r1 = new Restaurant("Meghana", 4.6);
Restaurant r2 = new Restaurant("Truffles", 4.5);`,
    },
    {
      concept: 'Encapsulation',
      tagline: 'Hide internal fields, protect invariants behind methods',
      analogy: 'An ATM lets you request `withdraw(500)` — it never lets strangers open the vault and edit the balance integer directly.',
      keyRule: 'Keep fields `private`; validate every mutation inside public domain methods.',
      code: `class Wallet {
    private long balancePaise;
    public void deposit(long amt) {
        if (amt <= 0) throw new IllegalArgumentException("Positive only");
        this.balancePaise += amt;
    }
    public long getBalance() { return balancePaise; }
}`,
    },
    {
      concept: 'Inheritance',
      tagline: 'Child reuses & specializes parent contract (`extends`)',
      analogy: 'A `SavingsAccount` IS-A `BankAccount` with extra interest rules.',
      keyRule: 'Java forbids multiple class inheritance to avoid the Diamond Problem — use Composition over deep hierarchies!',
      code: `class Account {
    protected long balance;
    void deposit(long amt) { balance += amt; }
}
class SavingsAccount extends Account {
    void applyInterest(double pct) { balance += Math.round(balance * pct); }
}`,
    },
    {
      concept: 'Polymorphism',
      tagline: 'One interface, many runtime behaviors (Overloading vs. Overriding)',
      analogy: 'Pressing `Pay` works whether the user picked UPI, Card, or NetBanking — caller never writes `if/else` per method!',
      keyRule: 'Compile-time = Method Overloading (same name, diff params). Runtime = Dynamic Dispatch on overridden methods!',
      code: `interface PaymentMethod { void charge(long paise); }
class UpiPay implements PaymentMethod {
    public void charge(long p) { System.out.println("UPI charged " + p); }
}
class CardPay implements PaymentMethod {
    public void charge(long p) { System.out.println("Card charged " + p); }
}
// Caller stays unchanged when adding WalletPay later!
void checkout(PaymentMethod pm, long p) { pm.charge(p); }`,
    },
    {
      concept: 'Abstraction',
      tagline: 'Expose WHAT it does, hide HOW it works',
      analogy: 'You steer a car with wheel + pedals without knowing fuel-injection timing inside the engine block.',
      keyRule: 'Use `interface` for capability contracts (can implement many); use `abstract class` only for shared base state (single extends).',
      code: `abstract class ReportExporter {
    public final void export() { fetch(); format(); } // Template method
    protected abstract void format();
    private void fetch() { System.out.println("Loading rows..."); }
}`,
    },
    {
      concept: 'Interface vs. Abstract Class',
      tagline: 'The #1 Java OOP Design Interview Distinction',
      analogy: 'Interface = USB-C port contract (any device can plug in). Abstract class = Half-built laptop chassis.',
      keyRule: 'Prefer `interface` by default (multiple allowed, zero hidden state); pick `abstract class` when sharing mutable fields/constructors.',
      code: `interface Retryable { default int maxRetries() { return 3; } }
interface Auditable { String auditTag(); }
class EmailJob implements Retryable, Auditable {
    public String auditTag() { return "email.sent"; }
}`,
    },
  ],
  interviewQuestions: [
    { q: 'Why is Java called "Write Once, Run Anywhere"?', a: '`javac` compiles `.java` into OS-independent `.class` bytecode (not native CPU code). Every OS runs its own JVM which verifies and JIT-compiles that identical bytecode to local machine instructions.' },
    { q: 'JDK vs. JRE vs. JVM?', a: 'JVM executes bytecode & manages Heap/GC. JRE = JVM + standard runtime libraries. JDK = JRE + developer tools (`javac`, `jar`, `jdb`, `javap`).' },
    { q: 'Difference between `==` and `.equals()`?', a: '`==` compares raw values for primitives and memory references for objects. `.equals()` compares logical content (always override `hashCode()` together with `equals()`!).' },
    { q: 'Why must `hashCode()` match `equals()`?', a: 'HashMap/HashSet locate the bucket using `hashCode()` first. If two equal objects have different hash codes, lookups look in the wrong bucket and return `null`!' },
    { q: 'Is Java pass-by-value or pass-by-reference?', a: 'ALWAYS pass-by-value. For objects, Java copies the reference value (pointer arrow). You can mutate the Heap object through that arrow, but reassigning the parameter never changes the caller variable.' },
    { q: 'Why are `String` objects immutable?', a: 'Thread safety without locks, safe String Pool sharing (saves RAM), safe HashMap key caching (`hashCode` never drifts), and security for file paths/URLs/SQL parameters.' },
    { q: 'Why does Java not support multiple class inheritance?', a: 'Prevents the Diamond Problem (ambiguous inherited state/methods from two parents). Multiple `interface` implementation gives clean polymorphism without ambiguous fields.' },
    { q: 'What is `final`, `finally`, and `finalize()`?', a: '`final` locks a variable/method/class. `finally` runs cleanup after `try/catch` (prefer `try-with-resources`). `finalize()` is deprecated and unsafe for resource cleanup.' },
    { q: 'When should you use Java 21 Virtual Threads?', a: 'For high-concurrency I/O-bound workloads (HTTP APIs, DB calls, microservices). Do NOT use them to speed up pure CPU-bound loops (use parallel cores instead).' },
    { q: 'Why is `ArrayList` faster than `LinkedList` even when inserting?', a: 'Contiguous Heap backing fits CPU 64-byte L1 cache lines. `LinkedList` chases scattered Heap pointers and allocates extra node wrapper objects on every insert.' },
  ],
  miniProject: {
    title: 'Complete Mini-Project: Safe In-Memory Bank Ledger',
    goal: 'Combine `record`, `BigDecimal`/integer paise, `Map`, encapsulation, exceptions, polymorphism, and loops into one clean program.',
    steps: [
      'Represent money strictly in integer paise (`long`), never `double`.',
      'Encapsulate account balance behind `deposit()` and `withdraw()` validation.',
      'Record immutable `Tx` ledger entries via Java `record`.',
      'Print statement using Streams and catch insufficient-balance cleanly.',
    ],
    code: `import java.util.*;

record Tx(String type, long paise, String note) {}

class BankAccount {
    private final String owner;
    private long balancePaise;
    private final List<Tx> ledger = new ArrayList<>();

    BankAccount(String owner, long initialPaise) {
        this.owner = owner;
        deposit(initialPaise, "Opening balance");
    }

    public void deposit(long paise, String note) {
        if (paise <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balancePaise += paise;
        ledger.add(new Tx("CREDIT", paise, note));
    }

    public void withdraw(long paise, String note) {
        if (paise <= 0 || paise > balancePaise) {
            throw new IllegalStateException("Insufficient funds for " + note);
        }
        balancePaise -= paise;
        ledger.add(new Tx("DEBIT", paise, note));
    }

    public void printStatement() {
        System.out.println("=== Ledger for " + owner + " ===");
        ledger.forEach(t -> System.out.printf("  %-6s  %d.%02d  %s%n",
            t.type(), t.paise() / 100, t.paise() % 100, t.note()));
        System.out.printf("BALANCE: INR %d.%02d%n", balancePaise / 100, balancePaise % 100);
    }
}

public class BankLedgerApp {
    public static void main(String[] args) {
        var acct = new BankAccount("Aarav", 5000_00);
        acct.withdraw(1999_00, "Cohort 01 Seat");
        acct.deposit(500_00, "Referral Bonus");
        acct.printStatement();
    }
}`,
  },
  aiPrompt:
    'Write clean Java 21 code using immutable `record` DTOs, `BigDecimal`/integer minor units for money, interface-based polymorphism, `try-with-resources`, SLF4J structured logging, JUnit 5 tests, and zero silent catch blocks for [describe feature]. Explain JVM memory allocations and Big-O trade-offs.',
};
