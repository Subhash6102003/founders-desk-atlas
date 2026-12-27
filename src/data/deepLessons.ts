import type { DeepLesson } from '../types/atlas';

export const DEEP_LESSONS: Record<string, DeepLesson> = {
  'dsa-array': {
    walkthrough: [
      { title: '1. Reserve one contiguous slab', detail: 'When you ask for `int a[5]`, the OS/allocator grants 20 back-to-back bytes (e.g., `0x1000..0x1013`). No gaps, no metadata pointers between items.', visualCue: 'RAM: [14][28][42][56][70]' },
      { title: '2. Direct O(1) index jump', detail: 'To read `a[3]`, the CPU computes `base + 3 × sizeof(int)` = `0x1000 + 12 = 0x100C`. It never walks indices 0, 1, or 2.', visualCue: 'Single ADD + MUL instruction' },
      { title: '3. Free 64-byte cache-line ride', detail: 'Reading `a[0]` pulls ~16 contiguous 32-bit integers into L1 cache (~1 ns). Subsequent sequential reads are nearly instantaneous.', visualCue: 'L1 hit ~1 ns vs RAM ~100 ns' },
      { title: '4. Dynamic growth amortizes append cost', detail: 'When a `Vec`/`ArrayList` runs full, it allocates a larger contiguous block (e.g., ~1.5× in OpenJDK `ArrayList`, ~2× in many `std::vector` builds), copies elements once, and reclaims/GCs the old block — keeping average append O(1).', visualCue: 'OpenJDK ArrayList: ~1.5× growth' },
    ],
    realWorldCase: {
      system: 'NumPy, PyTorch Tensors & Game Engine ECS',
      howItUsesIt: 'Contiguous flat arrays allow CPU SIMD/AVX instructions and GPU warps to multiply thousands of floats per clock cycle without chasing a single pointer.',
    },
    misconceptions: [
      'Dynamic array append is NOT worst-case O(1) on every single call — a resize call copies O(n) elements; it is O(1) amortized across many pushes.',
      'Deleting from the middle of a huge unsorted array does NOT require O(n) shifting if order does not matter — swap with the last element and pop in O(1)!',
    ],
    multiLangCode: [
      { language: 'C++20', label: 'std::vector', snippet: `std::vector<int> a = {14, 28, 42, 56};\na.push_back(70);        // O(1) amortized\nint x = a[3];           // O(1): base + 3*4\n// Swap-remove unordered middle element in O(1):\na[1] = a.back(); a.pop_back();` },
      { language: 'Java 21', label: 'ArrayList', snippet: `var a = new ArrayList<>(List.of(14, 28, 42, 56));\na.add(70);              // OpenJDK grows ~1.5x when full (exact factor unspecified)\nint x = a.get(3);       // O(1) random access\na.add(0, 7);            // O(n): System.arraycopy shifts right` },
      { language: 'Rust', label: 'Vec<i32>', snippet: `let mut a = vec![14, 28, 42, 56];\na.push(70);             // (ptr, len, cap) on stack -> buf on heap\nlet x = a[3];           // bounds-checked O(1)\na.swap_remove(1);       // O(1) unordered delete` },
      { language: 'Go', label: 'Slice', snippet: `a := []int{14, 28, 42, 56}\na = append(a, 70)       // reallocates when len == cap\nx := a[3]               // O(1)\nfmt.Println(x, len(a), cap(a))` },
    ],
    qa: [
      { question: 'Why is array indexing 0-based instead of 1-based?', answer: 'Because the CPU calculates `base + (offset × elementSize)`. At the very first element the offset from `base` is literally 0 bytes — saving an extra subtraction on every lookup.' },
      { question: 'When does a dynamic array lose to a linked list?', answer: 'Only when you already hold a direct pointer/iterator to a middle node and splice frequently (e.g., LRU cache eviction) OR cannot afford a single contiguous allocation spike.' },
    ],
  },
  'dsa-linked-list': {
    walkthrough: [
      { title: '1. Wrap payload with a pointer address', detail: 'Each node allocates independently on the heap holding `{ value, nextPtr }` (8 bytes on 64-bit CPUs for a pointer).', visualCue: '0x1004: [14 | →0x1028]' },
      { title: '2. Zero shifting on head splice', detail: 'To insert at the front, allocate 1 node, set `newNode.next = head`, and update `head = newNode`. Even with 10M items, only 2 pointer writes occur.', visualCue: 'O(1) pointer rewire' },
      { title: '3. Traverse linearly for index lookup', detail: 'Because nodes are scattered across RAM, reaching position `i` forces dereferencing `next` pointers one hop at a time — stalling the CPU on cache misses.', visualCue: 'RAM miss ~100 ns × hops' },
      { title: '4. Doubly linked enables O(1) arbitrary removal', detail: 'Adding a `prev` pointer lets you unlink ANY node in O(1) if a Hash Map already hands you its pointer (`prev.next = next; next.prev = prev`).', visualCue: 'HashMap + DLL = LRU Cache' },
    ],
    realWorldCase: {
      system: 'Linux Kernel Intrusive Lists & Redis LRU Eviction',
      howItUsesIt: 'Operating systems track runnable tasks, open sockets, and LRU cache recency lists where pointers must stay valid across inserts and removals without copying buffers.',
    },
    misconceptions: [
      'Myth: "Linked lists are faster for middle insertion." False unless you ALREADY hold the node pointer! Finding the middle costs O(n) pointer-chasing first.',
      'Myth: "Linked lists always save memory." Often false: a 4-byte `int` inside a doubly-linked node burns 16 bytes of pointers (4×–6× overhead including allocator alignment).',
    ],
    multiLangCode: [
      { language: 'C++20', label: 'Node + Head Splice', snippet: `struct Node { int val; Node* next; };\nvoid pushFront(Node*& head, int v) {\n  head = new Node{v, head}; // O(1), zero shift\n}` },
      { language: 'Go', label: 'Reverse In-Place', snippet: `func reverse(head *Node) *Node {\n  var prev *Node\n  for curr := head; curr != nil; {\n    next := curr.Next\n    curr.Next = prev\n    prev, curr = curr, next\n  }\n  return prev\n}` },
      { language: 'Python', label: 'Fast/Slow Cycle Detect', snippet: `def has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow, fast = slow.next, fast.next.next\n        if slow is fast:\n            return True\n    return False` },
      { language: 'Java 21', label: 'LinkedList / LRU Note', snippet: `// Prefer ArrayDeque for stack/queue in Java!\n// Use LinkedHashMap(cap, 0.75f, true) for O(1) LRU:\nvar lru = new LinkedHashMap<String, Integer>(16, 0.75f, true);` },
    ],
    qa: [
      { question: 'Does a linked list hold different data types than an array?', answer: 'In statically typed languages (C/C++/Java/Rust), a standard linked list still holds one uniform node type unless wrapped in a tagged union/variant/trait object. Its defining difference is non-contiguous heap memory linked by addresses.' },
      { question: 'Why is Floyd’s tortoise-and-hare guaranteed to meet in a cycle?', answer: 'Once both enter a cycle of length C, the fast pointer closes the gap to the slow pointer by exactly 1 step per iteration — so it cannot hop over without landing squarely on it.' },
    ],
  },
  'dsa-hashmap': {
    walkthrough: [
      { title: '1. Allocate a bucket array', detail: 'Underneath every Hash Map sits a plain contiguous array of size M (usually a power of 2 for cheap bitwise masking).', visualCue: 'buckets[0..M-1]' },
      { title: '2. Hash the key into an integer', detail: 'A deterministic hash function spreads keys uniformly across 64 bits so similar keys ("user1", "user2") land far apart.', visualCue: 'h("alice") → 0x9F2A...' },
      { title: '3. Resolve inevitable collisions', detail: 'Two distinct keys eventually hit the same bucket. Resolve via Chaining (list per bucket) or Open Addressing (probe next slot — SwissTable uses SIMD).', visualCue: 'index = hash & (M - 1)' },
      { title: '4. Rehash before load factor clogs', detail: 'When `size / M > 0.75`, allocate a 2× bucket array and re-insert every entry so average probe chains stay near length 1.', visualCue: 'O(1) avg maintained' },
    ],
    realWorldCase: {
      system: 'Go Map, Rust HashMap (SwissTable) & Redis Dict',
      howItUsesIt: 'Modern maps pack 16 tiny 1-byte hash fingerprints into a metadata word and compare all 16 slots in a single CPU SIMD instruction.',
    },
    misconceptions: [
      'Hash Map lookup is NOT worst-case O(1) — adversarial hash collisions can degrade naive maps to O(n), which is why production runtimes seed hashes randomly (SipHash).',
      'Iterating a Hash Map gives unpredictable order (Go intentionally randomizes map iteration so developers never depend on bucket order!).',
    ],
    multiLangCode: [
      { language: 'Go', label: 'Map Lookup Idiom', snippet: `counts := make(map[string]int)\nfor _, word := range words {\n  counts[word]++\n}\nif v, ok := counts["k8s"]; ok {\n  fmt.Println("found:", v)\n}` },
      { language: 'Rust', label: 'Entry API', snippet: `use std::collections::HashMap;\nlet mut counts = HashMap::new();\nfor w in words {\n  *counts.entry(w).or_insert(0) += 1;\n}` },
      { language: 'TypeScript', label: 'Map vs Object', snippet: `// Prefer Map for dynamic user keys (avoids __proto__ traps!)\nconst cache = new Map<string, number>();\ncache.set(userKey, 42);\nconst val = cache.get(userKey);` },
    ],
    qa: [
      { question: 'Why should JS/TS devs prefer `Map` over `{}` for untrusted keys?', answer: 'Plain objects inherit `constructor`, `toString`, and `__proto__` from `Object.prototype` — risking subtle bugs or prototype-pollution issues when keys come from user input.' },
    ],
  },
  'sys-kubernetes': {
    walkthrough: [
      { title: '1. Declare desired state (not steps)', detail: 'You submit a YAML Deployment saying `replicas: 4, image: api:v2`. You never SSH into servers to run `docker run`.', visualCue: 'kubectl apply → apiserver' },
      { title: '2. Persist truth in Raft-backed etcd', detail: '`kube-apiserver` validates auth/RBAC and writes the desired state into `etcd`, keeping strict leader-quorum consistency.', visualCue: 'Desired = 4 Pods' },
      { title: '3. Scheduler assigns healthy nodes', detail: '`kube-scheduler` watches unscheduled Pods, filters nodes with enough CPU/RAM/affinity, scores candidates, and binds each Pod.', visualCue: 'Node-1, Node-2, Node-3' },
      { title: '4. Continuous reconciliation loop', detail: 'Every node’s `kubelet` runs containers and reports probes. If Node-1 dies or CPU hits 70%, Controllers reschedule Pods or HPA adds replicas automatically.', visualCue: 'Actual → Desired nonstop' },
    ],
    realWorldCase: {
      system: 'Kubernetes Core (Written in Go) + Cloud GPU Fleets',
      howItUsesIt: 'Teams run stateless web fleets, canary rollouts, background jobs, and GPU inference pods declaratively with uniform RBAC, secrets, and autoscaling.',
    },
    misconceptions: [
      'Kubernetes is NOT a PaaS like Vercel or Render — it is a cluster substrate; you still own networking, ingress TLS, upgrades, backups, and security policies.',
      'Running K8s for a 1-person CRUD MVP slows shipping 5× and wastes money compared to a managed PaaS or single hardened VPS + Docker Compose.',
    ],
    multiLangCode: [
      { language: 'YAML', label: 'Hardened Deployment', snippet: `apiVersion: apps/v1\nkind: Deployment\nmetadata: { name: billing-api }\nspec:\n  replicas: 3\n  template:\n    spec:\n      securityContext: { runAsNonRoot: true, runAsUser: 10001 }\n      containers:\n        - name: api\n          image: ghcr.io/org/billing:v1.4.2\n          resources:\n            requests: { cpu: "200m", memory: "256Mi" }\n            limits:   { memory: "512Mi" }` },
      { language: 'CLI', label: 'Essential Debug Commands', snippet: `kubectl get pods -o wide\nkubectl describe pod billing-api-xyz   # check Events!\nkubectl logs billing-api-xyz --previous\nkubectl top pods                     # live CPU/RAM vs requests` },
    ],
    qa: [
      { question: 'What is the difference between readinessProbe and livenessProbe?', answer: 'Readiness removes a Pod from Service traffic temporarily (e.g. warming cache or DB blip). Liveness restarts the container completely — misconfiguring liveness against a slow DB causes cascading restart storms!' },
      { question: 'Why does a Pod exit with code 137?', answer: 'Exit 137 = SIGKILL (128 + 9). Almost always `OOMKilled` because container memory usage exceeded its cgroup `limits.memory`.' },
    ],
  },
  'ai-attention-node': {
    walkthrough: [
      { title: '1. Tokenize & embed text into vectors', detail: 'Subword BPE splits text into integer IDs; an embedding table maps each ID to a high-dimensional meaning vector plus positional info.', visualCue: '"it" → [0.14, -0.82, ...]' },
      { title: '2. Project Query, Key, and Value', detail: 'Learned weight matrices transform every token into a Question (Q), a Label/Index (K), and Payload Content (V).', visualCue: 'Q = x·Wq · K = x·Wk · V = x·Wv' },
      { title: '3. Compute pairwise relevance scores', detail: 'Dot product `Q · Kᵀ` measures how strongly each word cares about every other word; dividing by `√d_k` keeps softmax gradients stable.', visualCue: 'softmax(QKᵀ / √dₖ)' },
      { title: '4. Mix contextual Value vectors', detail: 'Multiplying probabilities by `V` dynamically blends `"app"` traits straight into `"it"` — resolving ambiguity in parallel on GPUs.', visualCue: 'Multi-head parallel blend' },
    ],
    realWorldCase: {
      system: 'GPT / Gemini / Claude / Llama Decoder-Only Transformers',
      howItUsesIt: 'Causal masking prevents tokens from peeking forward; KV-caching stores past Keys & Values so generating token N+1 avoids recomputing tokens 1..N.',
    },
    misconceptions: [
      'Self-attention alone does NOT contain memory of exact private business facts — you must supply them in context via RAG/tools.',
      'Doubling context length multiplies raw prefill attention compute 4× (O(L²)), explaining why huge prompts raise latency and cost rapidly.',
    ],
    multiLangCode: [
      { language: 'Python', label: 'PyTorch Scaled Dot-Product', snippet: `import torch, torch.nn.functional as F\ndef attention(Q, K, V, mask=None):\n    scores = (Q @ K.transpose(-2, -1)) / (Q.size(-1) ** 0.5)\n    if mask is not None:\n        scores = scores.masked_fill(mask == 0, float('-inf'))\n    return F.softmax(scores, dim=-1) @ V` },
    ],
    qa: [
      { question: 'Why divide by √d_k before softmax?', answer: 'When vector dimension d_k grows large, dot products grow large in magnitude, pushing softmax into flat extreme tails (~0 or ~1) where gradients vanish during training.' },
    ],
  },
  'strategy-unit-econ': {
    walkthrough: [
      { title: '1. Gross Margin first (never top-line LTV)', detail: 'Subtract direct delivery costs (cloud, AI tokens, payment fees, support). An 80% gross margin product earns $0.80 profit per $1 before fixed overhead.', visualCue: 'GM = (Rev − COGS) / Rev' },
      { title: '2. Compute honest LTV', detail: 'Divide monthly gross profit per customer by monthly churn rate. At $30/mo, 80% margin, 4% churn: `LTV = $24 / 0.04 = $600`.', visualCue: 'LTV = GM$/mo ÷ churn' },
      { title: '3. Check CAC payback window', detail: 'How many months of gross profit pay back acquisition cost? Under 12 months keeps cash compounding safely.', visualCue: 'Payback = CAC ÷ GM$/mo' },
      { title: '4. Demand skin in the game', detail: 'Charging even a fair entry fee filters window-shoppers, lowers support noise, funds quality, and validates real demand early.', visualCue: 'Target LTV:CAC ≥ 3:1' },
    ],
    realWorldCase: {
      system: 'Bootstrapped & SaaS Growth Benchmarks',
      howItUsesIt: 'Healthy businesses track cohort-level NRR (Net Revenue Retention >100%) so expansions outpace cancellations every quarter.',
    },
    misconceptions: [
      'A high LTV:CAC of 6:1 computed off top-line revenue (ignoring 40% AI inference COGS!) can actually lose money.',
      'Lowering prices rarely fixes weak positioning — it attracts higher-churn buyers and destroys margin needed to acquire better customers.',
    ],
    multiLangCode: [
      { language: 'SQL', label: 'Cohort Retention Skeleton', snippet: `SELECT\n  cohort_month,\n  months_since_signup,\n  COUNT(DISTINCT user_id) AS active_users\nFROM user_activity_cohorts\nGROUP BY 1, 2\nORDER BY 1, 2;` },
    ],
    qa: [
      { question: 'Why is churn more dangerous than slow signups?', answer: 'Churn compounds against your entire base every single month. Cutting monthly churn from 8% to 4% literally doubles customer lifetime value without spending one extra cent on ads.' },
    ],
  },
  'pm-raid-node': {
    walkthrough: [
      { title: '1. Separate future threats from live fires', detail: 'A Risk *might* happen ("KYC delayed"). An Issue *already* happened ("staging checkout broken"). Mixing them hides real blockers.', visualCue: 'R ≠ I' },
      { title: '2. Surface hidden Assumptions explicitly', detail: 'Every launch relies on unverified beliefs ("students will finish 2 labs"). Attach a fast test date to verify before committing budget.', visualCue: 'Test assumptions early' },
      { title: '3. Map cross-team Dependencies on a DAG', detail: 'Record exact upstream→downstream handoffs and slack. Protect the longest zero-slack Critical Path chain ruthlessly.', visualCue: 'Slip on Critical = Launch Slip' },
      { title: '4. Report by exception weekly', detail: 'Status meetings skip reciting green tasks and spend 80% of time resolving amber/red items with Owner + Due Date + Concrete Mitigation.', visualCue: 'Owner + Date + Mitigation' },
    ],
    realWorldCase: {
      system: 'Hardware/Cloud Launch Programs & Stripe API Releases',
      howItUsesIt: 'Cross-functional releases synchronize Engineering, Security, Legal, Billing, Docs, and Marketing through shared cutover gates and rollback triggers.',
    },
    misconceptions: [
      'Program management is NOT bureaucracy or status-sheet spam — done well, it prevents 2-week fire drills and gives builders uninterrupted focus time.',
    ],
    multiLangCode: [],
    qa: [
      { question: 'When does a Risk become an Issue?', answer: 'The exact day its trigger fires or probability reaches 100%. Immediately promote it from Risk mitigation to active Issue resolution with daily check-ins.' },
    ],
  },
};
