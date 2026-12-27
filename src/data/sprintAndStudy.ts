export interface SprintDay {
  id: string;
  day: number;
  week: 1 | 2 | 3 | 4;
  topic: string;
  problems: string;
  deliverable: string;
}

export const SPRINT_DAYS: SprintDay[] = [
  { id: 'd01', day: 1, week: 1, topic: 'Array Basics + Two Pointers', problems: 'LC #167, #125, #344', deliverable: 'TwoPointerSolution Java class' },
  { id: 'd02', day: 2, week: 1, topic: 'Sliding Window', problems: 'LC #121, #53 (Kadane), #239', deliverable: 'Complexity + edge-case notes' },
  { id: 'd03', day: 3, week: 1, topic: 'Prefix / Cumulative Sums', problems: 'LC #1480, #560, #523', deliverable: 'Subarray sum map template' },
  { id: 'd04', day: 4, week: 1, topic: 'Strings & StringBuilder', problems: 'LC #242, #49, #3', deliverable: 'Anagram + frequency template' },
  { id: 'd05', day: 5, week: 1, topic: 'Week 1 Mock & Review', problems: 'Re-solve 3 unseen mediums', deliverable: '"Array Techniques I Know" doc' },
  { id: 'd06', day: 6, week: 2, topic: 'Linked Lists + Dummy Head', problems: 'LC #876, #206, #141', deliverable: 'Iterative reverse + cycle check' },
  { id: 'd07', day: 7, week: 2, topic: 'Fast & Slow Pointers', problems: 'LC #19, #160, #143', deliverable: 'Two-speed pointer invariant' },
  { id: 'd08', day: 8, week: 2, topic: 'Stacks & Queues', problems: 'LC #20, #155, #739', deliverable: 'ArrayDeque vs Stack note' },
  { id: 'd09', day: 9, week: 2, topic: 'Monotonic Stack Patterns', problems: 'LC #150, #496, #42 (20m cap)', deliverable: 'Next-greater-element template' },
  { id: 'd10', day: 10, week: 2, topic: 'Week 2 Mock & Review', problems: 'Re-solve 2 LL + 2 stack', deliverable: 'When to use LL vs Array sheet' },
  { id: 'd11', day: 11, week: 3, topic: 'Trees — DFS Recursion', problems: 'LC #94, #104, #226', deliverable: 'Base-case + return template' },
  { id: 'd12', day: 12, week: 3, topic: 'Trees — Common Patterns', problems: 'LC #235, #112, #102', deliverable: 'BFS level-order queue snapshot' },
  { id: 'd13', day: 13, week: 3, topic: 'Binary Search Trees (BST)', problems: 'LC #98, #700, #230', deliverable: 'Inorder sorted validation note' },
  { id: 'd14', day: 14, week: 3, topic: 'Graphs — BFS Grid', problems: 'LC #200, #102, #286', deliverable: 'dr/dc grid visited template' },
  { id: 'd15', day: 15, week: 3, topic: 'Graphs — DFS & Cycles', problems: 'Course Schedule I/II + clone', deliverable: '3-color cycle detection' },
  { id: 'd16', day: 16, week: 3, topic: 'Week 3 Review (~40% weight)', problems: 'Re-solve 4 tree/graph mediums', deliverable: 'Tree vs Graph cheat sheet' },
  { id: 'd17', day: 17, week: 4, topic: 'Sorting & Binary Search', problems: 'LC #704, #215, #88', deliverable: 'Merge/Quick/Heap tradeoffs' },
  { id: 'd18', day: 18, week: 4, topic: 'DP Intro (Memoization)', problems: 'LC #70, #198, #322', deliverable: 'State + recurrence checklist' },
  { id: 'd19', day: 19, week: 4, topic: 'Weak Area Drill', problems: '5 weak + 1h strong drill', deliverable: 'Error log updated' },
  { id: 'd20', day: 20, week: 4, topic: 'Mock Interview #1', problems: '45m solve + 15m explain + 10m opt', deliverable: 'Written feedback self-audit' },
  { id: 'd21', day: 21, week: 4, topic: 'System Design + Behavioral', problems: 'Parking Lot / Rate Limiter / LRU', deliverable: '3 STAR behavioral stories' },
  { id: 'd22', day: 22, week: 4, topic: 'Mock Interview #2 + Polish', problems: 'Timed medium on doc/paper', deliverable: 'Clarifying-question script' },
  { id: 'd23', day: 23, week: 4, topic: 'Resume & Target List', problems: '2 easy (<8m) + 1 med (<15m)', deliverable: '10 target companies list' },
  { id: 'd24', day: 24, week: 4, topic: 'Mock Interview #3', problems: 'Full 60-min simulation', deliverable: 'Clean code checklist pass' },
  { id: 'd25', day: 25, week: 4, topic: 'Mock Interview #4', problems: 'System Design + DSA hybrid', deliverable: 'Story timing <2 min each' },
  { id: 'd26', day: 26, week: 4, topic: 'Final Weak Area Drill', problems: 'Re-solve flagged failures', deliverable: 'Zero-peek confirmation' },
  { id: 'd27', day: 27, week: 4, topic: 'Cheat Sheet Lock-In', problems: 'Review all 16 pattern triggers', deliverable: '4 final 1-page sheets' },
  { id: 'd28', day: 28, week: 4, topic: 'Rest & Apply Day', problems: 'Apply to 5–10 target roles', deliverable: 'Applications sent + rest' },
];

export const TARGET_COMPANIES = [
  'Flipkart', 'Amazon India', 'Microsoft India', 'Swiggy', 'OYO', 'Juspay',
];

export interface JavaDsaRow {
  topic: string;
  definition: string;
  timeComplexity: string;
  ops: string;
  applications: string;
  javaImpl: string;
}

export const JAVA_DSA_22_TABLE: JavaDsaRow[] = [
  { topic: 'Arrays', definition: 'Contiguous fixed-size memory slots', timeComplexity: 'Get O(1) · Shift O(n)', ops: 'index[], Arrays.sort()', applications: 'Matrices, buffers, two pointers', javaImpl: 'int[], java.util.Arrays' },
  { topic: 'ArrayList', definition: 'Resizable array implementing List', timeComplexity: 'Get O(1) · Add O(1)*', ops: 'add(), get(), set(), remove()', applications: 'Default dynamic lists', javaImpl: 'java.util.ArrayList' },
  { topic: 'Linked Lists', definition: 'Non-contiguous node + pointer chain', timeComplexity: 'Walk O(n) · Splice O(1)', ops: 'addFirst(), removeFirst()', applications: 'LRU caches, reversal, cycle', javaImpl: 'java.util.LinkedList / Node' },
  { topic: 'Hash Tables / Maps', definition: 'Key-to-bucket index hashing', timeComplexity: 'Avg O(1)', ops: 'put(), get(), getOrDefault()', applications: 'Counting, dedupe, caching', javaImpl: 'java.util.HashMap' },
  { topic: 'Stacks', definition: 'LIFO disciplined top-only access', timeComplexity: 'Push/Pop O(1)', ops: 'push(), pop(), peek()', applications: 'Brackets, undo, monotonic stack', javaImpl: 'Deque / ArrayDeque' },
  { topic: 'Queues', definition: 'FIFO arrival-order access', timeComplexity: 'Enq/Deq O(1)', ops: 'offer(), poll(), peek()', applications: 'BFS, task pipelines, buffering', javaImpl: 'Queue / ArrayDeque' },
  { topic: 'Heaps / Priority Queues', definition: 'Array-backed min/max complete tree', timeComplexity: 'Peek O(1) · Push/Pop O(log n)', ops: 'offer(), poll(), peek()', applications: 'Top-K, Dijkstra, two heaps', javaImpl: 'java.util.PriorityQueue' },
  { topic: 'Graphs', definition: 'Vertices + directed/undirected edges', timeComplexity: 'BFS/DFS O(V+E)', ops: 'addEdge(), neighbors()', applications: 'Maps, dependencies, DAGs', javaImpl: 'List<List<Integer>> / Map' },
  { topic: 'Binary Search', definition: 'Halves sorted/monotonic space', timeComplexity: 'O(log n)', ops: 'mid = lo + (hi - lo) / 2', applications: 'Search on answer, rotated', javaImpl: 'Arrays.binarySearch()' },
  { topic: 'Binary Search Tree', definition: 'Ordered left < root < right tree', timeComplexity: 'Avg O(log n)', ops: 'insert(), search(), inorder()', applications: 'Range queries, LCA, k-th small', javaImpl: 'TreeMap / TreeSet' },
  { topic: 'Sorting', definition: 'Arranges elements deterministically', timeComplexity: 'O(n log n)', ops: 'sort(a, comparator)', applications: 'Intervals, greedy, dedupe', javaImpl: 'Arrays.sort / TimSort' },
  { topic: 'Dynamic Programming', definition: 'Caches overlapping subproblems', timeComplexity: 'States × Transition', ops: 'memo[] or dp[] table', applications: 'Knapsack, coins, LIS, grids', javaImpl: 'int[] / HashMap memo' },
  { topic: 'Strings', definition: 'Immutable char sequence + String Pool', timeComplexity: 'Concat loop O(n²)*', ops: 'charAt(), StringBuilder.append()', applications: 'Anagrams, palindromes, sliding', javaImpl: 'String / StringBuilder' },
  { topic: 'TreeSet', definition: 'Unique sorted Red-Black tree set', timeComplexity: 'O(log n)', ops: 'ceiling(), floor(), add()', applications: 'Calendar conflicts, ranges', javaImpl: 'java.util.TreeSet' },
  { topic: 'TreeMap', definition: 'Sorted key-value Red-Black map', timeComplexity: 'O(log n)', ops: 'subMap(), lowerKey()', applications: 'Time-series buckets, intervals', javaImpl: 'java.util.TreeMap' },
  { topic: 'Recursion & Backtrack', definition: 'Base case + recurse + undo state', timeComplexity: 'O(2ⁿ) / O(n!)', ops: 'choose → explore → unchoose', applications: 'Subsets, permutations, N-Queens', javaImpl: 'Call stack + List path' },
  { topic: 'HashSet', definition: 'Unique unordered hash set', timeComplexity: 'Avg O(1)', ops: 'add(), contains()', applications: 'Visited sets, duplicates', javaImpl: 'java.util.HashSet' },
  { topic: 'Generics', definition: 'Compile-time type parameters', timeComplexity: 'Zero runtime cost (erased)', ops: '<T>, <? extends T>', applications: 'Type-safe reusable containers', javaImpl: 'List<T>, Comparator<T>' },
  { topic: 'Trie (Prefix Tree)', definition: 'Character-branching prefix tree', timeComplexity: 'O(L) word length', ops: 'insert(), startsWith()', applications: 'Autocomplete, word search', javaImpl: 'Node[26] / Map<Char, Node>' },
  { topic: 'Cyclic Sort', definition: 'Swaps values 1..n to home indices', timeComplexity: 'O(n) · O(1) space', ops: 'swap(a, i, a[i]-1)', applications: 'Missing/duplicate in 1..n', javaImpl: 'In-place int[] loop' },
  { topic: 'Wrapper Classes', definition: 'Object boxes for primitives', timeComplexity: 'Boxing adds heap cost', ops: 'Integer.valueOf(), parseInt()', applications: 'Collections, nullable values', javaImpl: 'Integer, Long, Double' },
  { topic: 'Enums', definition: 'Type-safe fixed constant sets', timeComplexity: 'EnumMap/Set O(1) array', ops: 'values(), switch exhaustive', applications: 'States, order lifecycles', javaImpl: 'enum / EnumSet / EnumMap' },
];

export const STUDY_QUIZ = [
  { q: 'Feature selection vs. feature extraction?', a: 'Selection keeps a subset of original columns (e.g., drop noisy cols). Extraction creates brand-new transformed dimensions (e.g., PCA, TF-IDF).' },
  { q: 'Explain MCAR, MAR, and MNAR missing data.', a: 'MCAR = completely random; MAR = depends on observed columns; MNAR = depends on the missing value itself (e.g., high earners hiding salary).' },
  { q: 'Why does the Central Limit Theorem (CLT) matter?', a: 'For large enough samples, sample means approach a normal distribution regardless of population shape — enabling confidence intervals and hypothesis tests.' },
  { q: 'Skewness vs. Kurtosis?', a: 'Skewness measures asymmetry (tail lean); Kurtosis measures tail heaviness / extreme outlier propensity.' },
  { q: 'Bagging vs. Boosting?', a: 'Bagging trains trees in parallel to cut variance (Random Forest). Boosting trains sequentially correcting prior residuals to cut bias (XGBoost/LightGBM).' },
  { q: 'DBSCAN vs. K-Means clustering?', a: 'K-Means requires preset K and assumes spherical clusters. DBSCAN groups by density, discovers arbitrary shapes, and isolates noise/outliers automatically.' },
  { q: 'Android Explicit Intent vs. Implicit Intent?', a: 'Explicit targets an exact internal Activity class. Implicit declares an action (e.g., VIEW URL / share) letting Android resolve a matching app.' },
  { q: 'Why does Accuracy mislead on imbalanced data?', a: 'With 99% non-fraud, predicting "not fraud" always hits 99% accuracy yet catches 0% of fraud. Track Precision, Recall, F1, and PR-AUC instead.' },
  { q: 'Which models require feature scaling vs. which do not?', a: 'Distance/gradient models (KNN, SVM, PCA, Neural Nets, Logistic Reg) need scaling. Tree models (Decision Tree, RF, XGBoost) split thresholds and do not.' },
  { q: 'Python List vs. Tuple?', a: 'List is mutable (dynamic edits); Tuple is immutable, slightly lighter, and hashable when holding hashable elements (usable as dict keys).' },
];

export const ESSAY_TOPICS = [
  { title: '1. The EDA-to-Preprocessing Pipeline', focus: 'Data audit → missingness strategy → outlier winsorizing → encoding → scaling inside Pipeline (never before split).' },
  { title: '2. Regularization (Ridge L2, Lasso L1, Elastic Net)', focus: 'L2 shrinks coefficients smoothly for multicollinearity; L1 drives weak weights to exact zero for feature selection.' },
  { title: '3. Data Leakage & Prevention', focus: 'Computing scalers, imputers, or target encoders on the full dataset leaks test signals into training — always fit strictly on train folds.' },
  { title: '4. Dimensionality Reduction (PCA vs. t-SNE vs. UMAP)', focus: 'PCA is linear variance-maximizing (good for features). t-SNE & UMAP are non-linear local neighborhood projections for visualization.' },
  { title: '5. Android Architecture (MVC → MVP → MVVM)', focus: 'Moving state into lifecycle-aware ViewModel + StateFlow/LiveData eliminates Activity memory leaks and rotation crashes.' },
];

export const GLOSSARY_TERMS: { term: string; def: string }[] = [
  { term: 'A/B Testing', def: 'Randomized controlled comparison of two variants to isolate causal metric lift.' },
  { term: 'ANOVA', def: 'Analysis of Variance testing whether group means differ significantly across 3+ groups.' },
  { term: 'Bagging', def: 'Bootstrap aggregating parallel learners (e.g., Random Forest) to reduce variance.' },
  { term: 'Bias-Variance Tradeoff', def: 'Underfitting (high bias) vs. overfitting (high variance) balance controlling generalization error.' },
  { term: 'Categorical Variable', def: 'Discrete label column (nominal like city, or ordinal like low/med/high).' },
  { term: 'Coefficient of Variation', def: 'Std deviation ÷ mean — compares relative spread across different units.' },
  { term: 'Concept Drift', def: 'When the statistical relationship between inputs and target shifts over time in production.' },
  { term: 'Confusion Matrix', def: '2×2 grid of TP, FP, FN, TN powering precision, recall, and specificity.' },
  { term: 'Correlation', def: 'Linear/monotonic co-movement strength between variables (does not prove causation!).' },
  { term: 'Data Leakage', def: 'Unintended inclusion of future/test information inside training causing fake high scores.' },
  { term: 'Dendrogram', def: 'Tree diagram showing hierarchical clustering merges at varying distances.' },
  { term: 'Dummy Variable Trap', def: 'Perfect multicollinearity from keeping all K one-hot columns alongside an intercept.' },
  { term: 'Elbow Method', def: 'Plotting inertia vs. K to pick cluster count where marginal gain bends sharply.' },
  { term: 'F1-Score', def: 'Harmonic mean of Precision and Recall for imbalanced classification.' },
  { term: 'Feature Engineering', def: 'Transforming raw signals into domain-informative numeric inputs that lift model quality.' },
  { term: 'Gini Impurity', def: 'Decision-tree split criterion measuring how often a random label would be misclassified.' },
  { term: 'Heteroscedasticity', def: 'Non-constant residual error variance across predictor values in regression.' },
  { term: 'Hyperparameters', def: 'External knobs tuned before/during training (learning rate, depth, K).' },
  { term: 'IQR (Interquartile Range)', def: 'Q3 − Q1 spread used to spot robust outliers without extreme skew distortion.' },
  { term: 'KDE', def: 'Kernel Density Estimate smoothing a histogram into a continuous probability curve.' },
  { term: 'Log Transformation', def: 'Compressing heavy right-skewed values (income, clicks) toward symmetry.' },
  { term: 'Multicollinearity', def: 'High correlation between predictor variables inflating coefficient variance.' },
  { term: 'Normalization', def: 'Rescaling numeric values into a fixed range (commonly [0, 1]).' },
  { term: 'One-Hot Encoding', def: 'Binary indicator columns representing unordered categorical classes.' },
  { term: 'p-value', def: 'Probability of seeing data at least this extreme if the null hypothesis were true.' },
  { term: 'PCA', def: 'Principal Component Analysis projecting correlated features onto orthogonal max-variance axes.' },
  { term: 'Precision', def: 'TP ÷ (TP + FP) — of items predicted positive, how many actually were?' },
  { term: 'Recall (Sensitivity)', def: 'TP ÷ (TP + FN) — of real positives, how many did the model catch?' },
  { term: 'RFM Analysis', def: 'Recency, Frequency, Monetary scoring to segment loyal vs. churning customers.' },
  { term: 'ROC-AUC', def: 'Ranking quality area across all thresholds measuring TPR vs. FPR trade-off.' },
  { term: 'Silhouette Score', def: 'Cluster separation quality from -1 (wrong) to +1 (well-separated).' },
  { term: 'SMOTE', def: 'Synthetic Minority Oversampling Technique generating interpolated minority examples.' },
  { term: 'Standardization (Z-score)', def: 'Centering mean to 0 and std deviation to 1: (x − μ) / σ.' },
  { term: 'Target Encoding', def: 'Replacing categories with smoothed target means (must fit strictly inside CV folds!).' },
  { term: 'TF-IDF', def: 'Term Frequency × Inverse Document Frequency weighting distinctive keywords over stopwords.' },
  { term: 'Underfitting', def: 'Model too simple to capture signal, performing poorly on both train and test sets.' },
  { term: 'VIF', def: 'Variance Inflation Factor quantifying multicollinearity severity (>5–10 signals trouble).' },
  { term: 'Winsorization', def: 'Capping extreme tail outliers at chosen percentiles instead of deleting rows.' },
];

export const VIDEO_COURSES = [
  { title: 'Best DSA Course (Java) — Kunal Kushwaha', tags: ['DSA', 'Java', 'FAANG'], summary: 'Free online DSA + interview track from basics through recursion, data structures, algorithms, and complexity.' },
  { title: 'Complete DBMS in 1 Video — Love Babbar', tags: ['DBMS', 'SQL', 'ACID'], summary: '16–18 hr single-shot placement marathon covering ER modeling, normalization, SQL (~3 hrs), indexing, transactions, NoSQL, and replication.' },
  { title: "Don't Watch My A2Z DSA Course — Striver", tags: ['A2Z', 'Practice'], summary: '455 modules across 18–19 topics emphasizing hands-on coding, revision notes, and active solving over passive watching.' },
  { title: 'Python DSA Course 2026 [Hindi] — Code & Debug', tags: ['Python', 'DSA'], summary: 'Covers heaps, stacks, DP, graphs, and binary trees across Easy/Medium/Hard problems with complexity docs.' },
  { title: 'Generative AI Full Course (Gemini/OpenAI/LangChain/Pinecone)', tags: ['GenAI', 'RAG', 'Vector DB'], summary: 'Transformers, APIs, prompt templates, token limits, Llama/Falcon, Hugging Face, Pinecone/Chroma, and AWS deployment.' },
  { title: 'Sigma Web Dev #1 — CodeWithHarry', tags: ['HTML/CSS/JS', 'Web'], summary: 'VS Code setup, client-browser-server flow, and frontend anatomy (HTML skeleton, CSS styling, JS behavior).' },
  { title: 'Learn RAG From Scratch — Lance Martin (LangChain)', tags: ['RAG', 'Routing', 'RAPTOR'], summary: 'Indexing, retrieval, query translation, semantic routing, hierarchical RAPTOR trees, and self-reflective state machines.' },
  { title: 'Reverse Proxy vs. Load Balancer vs. API Gateway', tags: ['SysDesign', 'Edge'], summary: 'Clear architectural breakdown separating edge TLS/cache, load balancing health checks, and gateway auth/rate-limiting.' },
  { title: 'SQL Complete Course in 3 Hours (MySQL) — Apna College', tags: ['SQL', 'MySQL'], summary: 'DDL/DQL, constraints, aggregates, filtering, subqueries, joins, schema alterations, and views.' },
  { title: 'Stanford CME296: Diffusion & Large Vision Models (Spring 2026)', tags: ['Diffusion', 'DiT', 'Vision'], summary: 'Score-based diffusion, Flow Matching, VAEs, Diffusion Transformers (DiT), ELO/FID evals, video & text diffusion.' },
  { title: 'System Design One Shot — Telusko', tags: ['SysDesign', 'Scaling'], summary: 'Scaling 10 → 10M users across LB, caching, message queues, replication, partitioning, and consistency trade-offs.' },
];
