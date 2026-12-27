import type { TopicSpec } from '../../types/topicTemplate';

/**
 * Phase 4 canonical 14-section Topic Template specimen: Java Arrays.
 * Status stays 'Draft' — only the owner may promote it to 'Reviewed'.
 * Code outputs are labeled UNVERIFIED because JDK is not installed locally.
 */
export const JAVA_ARRAYS_TOPIC: TopicSpec = {
  nodeId: 'dsa-array',
  whatItIs: [
    'A Java array is a fixed-length object on the Heap that stores elements of the same declared type in one contiguous block of memory.',
    'Because every slot has the exact same width, Java computes the address of any element index in constant O(1) time without scanning earlier items.',
  ],
  whyItExists:
    'Loops and algorithms need to refer to hundreds or millions of related values under one variable name and jump directly to position i in a single arithmetic step (base + i × slotWidth). Contiguous placement also lets the CPU pull neighboring elements into L1 cache together, making sequential scans dramatically faster than chasing scattered pointers.',
  whatBrokeBefore:
    'Without arrays, every value required its own separate variable name (score1, score2, score3…), which could not be indexed by a loop counter, passed cleanly as a single argument, or grown dynamically without manual boilerplate.',
  visualKind: 'array-memory',
  howItWorksInside: [
    {
      heading: '1. Reference on the Stack, data on the Heap',
      detail:
        'Declaring `int[] scores` puts only a reference variable on the current method stack frame (4 bytes with compressed OOPs on typical 64-bit HotSpot, or 8 bytes uncompressed). The actual array object — header, length field, and element slots — always lives on the Heap.',
    },
    {
      heading: '2. Zero-based offset math (O(1) lookup)',
      detail:
        'Index `0` means "0 bytes past the first element slot". To read `scores[i]`, the runtime jumps straight to `elementsStart + (i × elementBytes)` — multiplying by 4 bytes for `int[]` or 8 bytes for `long[]`/`double[]`.',
    },
    {
      heading: '3. Runtime bounds checks prevent silent corruption',
      detail:
        'Unlike C or C++, Java checks `0 <= i && i < array.length` on every access and throws `ArrayIndexOutOfBoundsException` immediately rather than reading or overwriting unrelated RAM. The JIT compiler removes redundant checks inside tight proven loops.',
    },
    {
      heading: '4. Fixed length vs. dynamic resizing (`ArrayList`)',
      detail:
        'Once created, `scores.length` is a `public final int` field that can never change (JLS §10.7). To append past capacity, `ArrayList` allocates a larger backing array, copies existing elements over (`Arrays.copyOf` / `System.arraycopy`), and lets GC reclaim the old array. OpenJDK grows by ~1.5× (`old + (old >> 1)`), though the Javadoc leaves the exact factor unspecified.',
    },
  ],
  code: {
    filename: 'JavaArraysDemo.java',
    language: 'Java (11+ single-file source launch)',
    runCommand: 'java JavaArraysDemo.java',
    outputVerified: false,
    outputStatusNote:
      'UNVERIFIED — JDK (java/javac) is not installed in this environment. Run `java JavaArraysDemo.java` locally on JDK 11+ to confirm exact output.',
    expectedOutput: `third=42
len=4
scores=[14, 30, 42, 56]
bigger=[14, 30, 42, 56, 0, 0]`,
    lines: [
      {
        line: 1,
        code: 'import java.util.Arrays;',
        explanation: 'Brings in the helper class for formatting (`toString`), copying (`copyOf`), sorting, and comparing arrays.',
      },
      {
        line: 2,
        code: '',
        explanation: 'Blank line separating imports from the class declaration.',
      },
      {
        line: 3,
        code: 'public class JavaArraysDemo {',
        explanation: 'Matches filename `JavaArraysDemo.java` so `java` / `javac` can locate the public entry class.',
      },
      {
        line: 4,
        code: '    public static void main(String[] args) {',
        explanation: 'Entry point invoked by the JVM. `args` itself is a `String[]` holding command-line inputs.',
      },
      {
        line: 5,
        code: '        int[] scores = {14, 28, 42, 56};',
        explanation: 'Allocates a 4-slot contiguous `int[]` on the Heap and stores its reference in `scores` on the Stack.',
      },
      {
        line: 6,
        code: '        int third = scores[2];',
        explanation: 'Reads offset `2` (3rd element, `42`) in O(1) after verifying `0 <= 2 < 4`.',
      },
      {
        line: 7,
        code: '        scores[1] = 30;',
        explanation: 'Overwrites slot `1` (`28` → `30`) directly in place without shifting any other element.',
      },
      {
        line: 8,
        code: '        int len = scores.length;',
        explanation: 'Reads the final `length` field (`4`). Notice: no parentheses — it is a field, not a method.',
      },
      {
        line: 9,
        code: '        int[] bigger = Arrays.copyOf(scores, 6);',
        explanation: 'Allocates a brand-new 6-slot array, copies the 4 values, and zero-fills slots `4` and `5`. `scores` stays length `4`.',
      },
      {
        line: 10,
        code: '        System.out.println("third=" + third);',
        explanation: 'Prints the single integer fetched at index `2`.',
      },
      {
        line: 11,
        code: '        System.out.println("len=" + len);',
        explanation: 'Prints the immutable capacity of the original `scores` array.',
      },
      {
        line: 12,
        code: '        System.out.println("scores=" + Arrays.toString(scores));',
        explanation: 'Formats contents legibly. Printing `scores` directly would print an unhelpful identity string like `[I@<hash>`.',
      },
      {
        line: 13,
        code: '        System.out.println("bigger=" + Arrays.toString(bigger));',
        explanation: 'Shows the copied elements plus Java’s default `0` initialization in the two new `int` slots.',
      },
      {
        line: 14,
        code: '    }',
        explanation: 'Ends `main`; local stack references `scores`, `bigger`, `third`, and `len` pop off the Stack.',
      },
      {
        line: 15,
        code: '}',
        explanation: 'Ends class definition. Unreferenced Heap arrays become eligible for Garbage Collection.',
      },
    ],
  },
  memoryAndBinary: {
    layoutNote:
      'Typical 64-bit OpenJDK HotSpot layout with compressed OOPs and compressed class pointers enabled (`-XX:+UseCompressedOops`, `-XX:ObjectAlignmentInBytes=8`). Actual byte layout is JVM-implementation-dependent (not mandated by the Java spec). Total for `int[4]`: 16 B header + 16 B payload = 32 B (already 8-byte aligned, so 0 padding bytes).',
    stackRef: 'Stack frame: `scores` → Heap ref (4 B compressed / 8 B uncompressed) pointing to Heap object base `0x1000` (simulated; header occupies `0x1000..0x100F`, payload `scores[0]` starts at `0x1010`; Section 4 simplifies the start to `0x1000`).',
    segments: [
      { label: 'Mark Word', bytesLabel: '8 B', range: 'offset 0..7', role: 'GC age, lock bits, identity hash code', accent: 'header' },
      { label: 'Klass Pointer', bytesLabel: '4 B', range: 'offset 8..11', role: 'Compressed ref to `[I` class metadata', accent: 'header' },
      { label: 'Array Length', bytesLabel: '4 B', range: 'offset 12..15', role: 'Stores `4` (read by `scores.length`)', accent: 'length' },
      { label: 'scores[0..3]', bytesLabel: '16 B', range: 'offset 16..31', role: 'Four contiguous 32-bit `int` slots (4 B each)', accent: 'payload' },
    ],
    binaryNote:
      'Logical 32-bit two’s-complement representation (MSB → LSB) for the worked input after `scores[1] = 30`. Note: x86-64 and typical ARM64 CPUs store each 4-byte `int` in little-endian byte order in physical RAM.',
    binaryRows: [
      { index: 'scores[0]', addressSim: '0x1010 (sim)', decimal: '14', hex: '0x0000000E', bits32: '00000000 00000000 00000000 00001110', note: '8 + 4 + 2' },
      { index: 'scores[1]', addressSim: '0x1014 (sim)', decimal: '30', hex: '0x0000001E', bits32: '00000000 00000000 00000000 00011110', note: 'Overwritten from 28 (0x1C)' },
      { index: 'scores[2]', addressSim: '0x1018 (sim)', decimal: '42', hex: '0x0000002A', bits32: '00000000 00000000 00000000 00101010', note: '32 + 8 + 2' },
      { index: 'scores[3]', addressSim: '0x101C (sim)', decimal: '56', hex: '0x00000038', bits32: '00000000 00000000 00000000 00111000', note: '32 + 16 + 8' },
    ],
  },
  databaseStorage: {
    summary:
      'Java arrays live in volatile RAM for fast computation. When persisting a list of scores to a relational database like PostgreSQL, you face a schema choice: store a native `INTEGER[]` array column on one row, or normalize each element into its own row in a child table. Default to a child table when items need foreign keys, per-item updates, or clean analytical joins.',
    sqlVerifiedNote: 'Illustrative SQL (not executed against a live PostgreSQL server in this environment).',
    sqlExample: `-- Option A: Normalized child table (default for most relational models)
CREATE TABLE player_scores (
  player_id BIGINT NOT NULL REFERENCES players(id),
  position  INT    NOT NULL,
  score     INT    NOT NULL,
  PRIMARY KEY (player_id, position)
);

-- Option B: PostgreSQL native array column (compact, read/written as one unit)
CREATE TABLE player_score_batches (
  player_id BIGINT    PRIMARY KEY,
  scores    INTEGER[] NOT NULL
);`,
    whenArrayColumn: [
      'Fixed-meaning small vectors always read and written together (e.g., tags, coordinates, snapshot arrays).',
      'Reducing join overhead when individual array entries never need foreign-key constraints.',
      'Querying membership using PostgreSQL GIN indexes (verify selectivity on real data).',
    ],
    whenNormalizedTable: [
      'Each score needs its own timestamp, audit metadata, or foreign key reference.',
      'Frequent single-item inserts, deletes, or `GROUP BY` / `AVG` / `MAX` SQL queries.',
      'Lists that can grow very large (updating 1 element in a huge array rewrites the row value).',
    ],
  },
  tradeOffs: [
    {
      option: 'int[] (primitive array)',
      sizeBehavior: 'Fixed at creation',
      randomAccess: 'O(1) direct math',
      memoryNote: '4 B per element (+16 B header)',
      bestWhen: 'Fixed size, tight math/DP loops, avoiding boxing overhead',
      avoidWhen: 'Size is unknown upfront or you need `List` API methods',
    },
    {
      option: 'ArrayList<Integer>',
      sizeBehavior: 'Dynamic (~1.5× OpenJDK growth)',
      randomAccess: 'O(1) via backing `Object[]`',
      memoryNote: 'Ref slot + boxed `Integer` (~16 B each on typical 64-bit HotSpot)',
      bestWhen: 'General growable lists with fast random read and tail append',
      avoidWhen: 'Massive numeric buffers where primitive boxing wastes RAM/cache',
    },
    {
      option: 'LinkedList<Integer>',
      sizeBehavior: 'Dynamic (node per element)',
      randomAccess: 'O(n) pointer hopping',
      memoryNote: 'Extra `Node` object + prev/next refs per item',
      bestWhen: 'Rare in Java — prefer `ArrayDeque` for queues/stacks',
      avoidWhen: 'Index lookups or sequential loops where cache locality wins',
    },
    {
      option: 'HashMap<K, V>',
      sizeBehavior: 'Dynamic (rehashes past load factor)',
      randomAccess: 'Avg O(1) by arbitrary key',
      memoryNote: 'Bucket array + entry nodes (higher overhead than arrays)',
      bestWhen: 'Sparse or non-integer keys (`String` email → user)',
      avoidWhen: 'Dense integer indices `0..n-1` where an array is simpler & faster',
    },
  ],
  commonMistakes: [
    {
      title: 'Off-by-one loop bound (`<=` instead of `<`)',
      wrong: 'for (int i = 0; i <= scores.length; i++)',
      fix: 'for (int i = 0; i < scores.length; i++)',
      whyItFails: 'Valid indices for length 4 are `0, 1, 2, 3`. Accessing `scores[4]` throws `ArrayIndexOutOfBoundsException` at runtime.',
    },
    {
      title: 'Using `.length()` like `String` or `.size()` like `ArrayList`',
      wrong: 'scores.length()  // or scores.size()',
      fix: 'scores.length',
      whyItFails: 'On Java arrays, `length` is a `public final int` field (compile error with parentheses). `String` uses `.length()`; collections use `.size()`.',
    },
    {
      title: 'Comparing array contents with `==` or `.equals()`',
      wrong: 'if (a == b)  // or a.equals(b)',
      fix: 'if (Arrays.equals(a, b))  // nested arrays: Arrays.deepEquals(a, b)',
      whyItFails: 'Arrays inherit `Object.equals`, which checks reference identity (same Heap address), not element values.',
    },
    {
      title: 'Thinking `Arrays.copyOf` deep-copies object elements',
      wrong: 'User[] copy = Arrays.copyOf(users, users.length); // then mutate copy[0].name',
      fix: 'Clone/copy each mutable element explicitly when independence is required',
      whyItFails: '`copyOf` makes a shallow copy: both arrays point to the exact same `User` objects on the Heap.',
    },
    {
      title: 'Calling `.add()` on `Arrays.asList(...)` or `List.of(...)`',
      wrong: 'List<Integer> xs = Arrays.asList(1, 2); xs.add(3);',
      fix: 'List<Integer> xs = new ArrayList<>(Arrays.asList(1, 2));',
      whyItFails: '`Arrays.asList` returns a fixed-size view backed by the array (`add`/`remove` throws `UnsupportedOperationException`). `List.of` is unmodifiable.',
    },
  ],
  progression: [
    {
      level: 'Basics',
      summary: 'Declare, index, iterate safely, and read bounds.',
      points: [
        'Declare & initialize: `int[] a = new int[4];` (zero-filled) vs. `int[] b = {14, 28, 42, 56};`.',
        'Enhanced `for-each` loop (`for (int s : scores)`) when you only need values; classic `for (int i = 0; i < scores.length; i++)` when you need the index or to mutate slots.',
        'Use `Arrays.toString(arr)` for 1D debugging and `Arrays.deepToString(grid)` for 2D arrays.',
        'Remember `scores.length` is fixed forever; default values are `0`, `0.0`, `false`, or `null` for references.',
      ],
    },
    {
      level: 'Intermediate',
      summary: 'Grow cleanly, avoid boxing traps, and handle 2D grids.',
      points: [
        'Use `Arrays.copyOf(arr, newLen)` or `System.arraycopy(src, srcPos, dst, dstPos, len)` for bulk copies.',
        'Prefer `ArrayList<T>` when length changes dynamically; pass initial capacity (`new ArrayList<>(expectedSize)`) when known to avoid repeated resize copies.',
        '2D arrays in Java (`int[][] matrix`) are actually arrays of array references — rows can have different lengths ("jagged arrays") and may sit in separate Heap blocks.',
        'For stack/queue operations in Java, prefer `ArrayDeque` (contiguous circular array) over legacy `Stack` or `LinkedList`.',
      ],
    },
    {
      level: 'Advanced',
      summary: 'Memory layout, CPU cache behavior, and concurrency hazards.',
      points: [
        'Boxing cost: `ArrayList<Integer>` stores an array of object references plus separate `Integer` objects on the Heap, breaking tight contiguous primitive density.',
        'Cache lines & false sharing: two threads writing neighboring array slots (e.g., `counters[0]` and `counters[1]`) inside the same 64-byte cache line bounce ownership across CPU cores.',
        'Array covariance trap: Java allows `Object[] objs = new String[3];` to compile, then throws `ArrayStoreException` at runtime if you write `objs[0] = 42;`.',
        'Row-major traversal (`for r` outer, `for c` inner) beats column-major scans on `int[][]` because each inner row `matrix[r]` is contiguous.',
      ],
    },
  ],
  practice: [
    {
      level: 'Easy',
      title: 'Running max and average without sorting',
      prompt: 'Given `int[] scores = {14, 28, 42, 56}`, write a single `O(n)` loop returning both the maximum value and exact average as a `double` (watch out for integer division!). Handle an empty array without crashing.',
      hint: 'Check `if (scores.length == 0)` first, accumulate into a `long` to avoid `int` overflow, then cast `(double) sum / scores.length`.',
    },
    {
      level: 'Medium',
      title: 'In-place reverse using Two Pointers',
      prompt: 'Reverse `int[] nums` in place with `O(1)` extra space so no second array is allocated.',
      hint: 'Keep `left = 0`, `right = nums.length - 1`; swap and move inward while `left < right`.',
    },
    {
      level: 'Hard',
      title: 'Build a minimal dynamic `IntVector`',
      prompt: 'Wrap a private `int[] data` and `int size`. Support `add(int x)`, `get(int i)` (bounds-checked), and automatic resize when full (`cap = Math.max(1, cap + (cap >> 1))`). Count total copies after inserting 1,000 items.',
      hint: 'Copy with `Arrays.copyOf(data, newCap)`. Notice why total element copies grow linearly (~3× N) instead of quadratically!',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Given `int[] a = {14, 28, 42, 56}` starting at simulated payload address `0x1010`, what address holds `a[3]`?',
      options: ['0x1013', '0x1018', '0x101C', '0x1020'],
      correctIndex: 2,
      explanation: 'Each `int` is 4 bytes. `0x1010 + (3 × 4) = 0x1010 + 12 (0x0C) = 0x101C`.',
    },
    {
      id: 'q2',
      question: 'Which expression returns the number of slots in a Java array `scores`?',
      options: ['scores.size()', 'scores.length()', 'scores.length', 'Arrays.size(scores)'],
      correctIndex: 2,
      explanation: 'Java arrays expose a `public final int length` field — no parentheses.',
    },
    {
      id: 'q3',
      question: 'Which statement about `ArrayList.add(item)` is accurate?',
      options: [
        'Every single call is worst-case O(1) with zero copying.',
        'It is amortized O(1); when backing capacity fills, a larger array is allocated and elements are copied in O(n).',
        'OpenJDK’s Javadoc guarantees exact 2× doubling on every JDK.',
        'It avoids Heap allocation by storing elements on the Stack.',
      ],
      correctIndex: 1,
      explanation: 'Resize calls perform an O(n) copy into a bigger backing array; OpenJDK uses ~1.5× growth, though the Javadoc leaves the exact factor unspecified.',
    },
    {
      id: 'q4',
      question: 'What happens if you run `int[] a = {1, 2}; int[] b = {1, 2}; boolean same = (a == b);`?',
      options: [
        '`same` is `true` because all elements match.',
        'Compile error: `==` cannot compare arrays.',
        '`same` is `false` because `a` and `b` are two distinct Heap objects.',
        'Throws `ArrayStoreException`.',
      ],
      correctIndex: 2,
      explanation: '`==` compares Heap references, not contents. Use `Arrays.equals(a, b)` for value equality.',
    },
    {
      id: 'q5',
      question: 'Why does `int[]` normally use less memory and run faster in tight loops than `ArrayList<Integer>`?',
      options: [
        '`int[]` stores raw 4-byte primitives contiguously with no per-element `Integer` wrapper object header or pointer indirection.',
        '`int[]` lives in CPU registers forever.',
        '`ArrayList<Integer>` uses a doubly linked list internally.',
        '`int[]` skips bounds checks by default in Java.',
      ],
      correctIndex: 0,
      explanation: '`ArrayList<Integer>` backs an `Object[]` of references to boxed `Integer` objects, adding wrapper memory and cache misses compared to dense `int` slots.',
    },
  ],
  prevNodeId: 'cs-java-oop-blueprint',
  nextNodeId: 'dsa-linked-list',
  sources: [
    {
      title: 'Java SE 21 Language Specification — Chapter 10: Arrays',
      url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html',
      kind: 'Spec',
      note: 'Official rules for array types, creation, access, length field, and ArrayStoreException.',
    },
    {
      title: 'Dev.java — Creating Arrays in Your Programs',
      url: 'https://dev.java/learn/language-basics/arrays/',
      kind: 'Guide',
      note: 'Official Oracle developer guide to declaring, initializing, and copying Java arrays.',
    },
    {
      title: 'Oracle JDK 21 Javadoc — java.util.ArrayList',
      url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html',
      kind: 'Docs',
      note: 'Amortized constant-time append contract; exact growth factor intentionally unspecified.',
    },
    {
      title: 'PostgreSQL Documentation — Arrays',
      url: 'https://www.postgresql.org/docs/current/arrays.html',
      kind: 'Docs',
      note: 'Official reference for native SQL array columns and querying trade-offs.',
    },
    {
      title: 'Oracle Java Tutorials — Arrays',
      url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html',
      kind: 'Guide',
      note: 'Classic language-basics walkthrough (note: older tutorial styling).',
    },
  ],
  lastReviewed: 'Not yet reviewed by owner',
};
