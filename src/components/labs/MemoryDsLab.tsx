import { useMemo, useState } from 'react';
import { Plus, Search, RotateCcw, Trash2 } from 'lucide-react';

type DsMode = 'array' | 'linked-list' | 'stack' | 'queue' | 'hashmap';

interface ListNode {
  val: number;
  slot: number;
}

const SLOTS = 16;
const BASE_ADDR = 0x1000;
const fmtAddr = (slot: number) => `0x${(BASE_ADDR + slot * 4).toString(16).toUpperCase()}`;

export function MemoryDsLab() {
  const [mode, setMode] = useState<DsMode>('array');
  const [items, setItems] = useState<number[]>([14, 28, 42, 56, 70]);
  const [listNodes, setListNodes] = useState<ListNode[]>([
    { val: 14, slot: 1 },
    { val: 28, slot: 10 },
    { val: 42, slot: 4 },
    { val: 56, slot: 14 },
  ]);
  const [activeSlots, setActiveSlots] = useState<number[]>([]);
  const [visitedSlots, setVisitedSlots] = useState<number[]>([]);
  const [inputVal, setInputVal] = useState(84);
  const [log, setLog] = useState(
    'Array elements sit side-by-side at 0x1000, 0x1004, 0x1008... — jumping to index i is 1 math instruction.'
  );
  const [ops, setOps] = useState(1);

  const hashBuckets = useMemo(() => {
    const buckets: number[][] = Array.from({ length: 8 }, () => []);
    for (const v of items) buckets[Math.abs(v) % 8].push(v);
    return buckets;
  }, [items]);

  const reset = (nextMode: DsMode) => {
    setMode(nextMode);
    setActiveSlots([]);
    setVisitedSlots([]);
    setOps(0);
    if (nextMode === 'array') {
      setItems([14, 28, 42, 56, 70]);
      setLog('Contiguous RAM: index [3] = 0x1000 + (3 × 4B) = 0x100C. Zero pointer chasing, optimal 64B cache line prefetch.');
    } else if (nextMode === 'linked-list') {
      setListNodes([
        { val: 14, slot: 1 },
        { val: 28, slot: 10 },
        { val: 42, slot: 4 },
        { val: 56, slot: 14 },
      ]);
      setLog('Non-contiguous Heap: each node lives anywhere in RAM and holds the next node’s hex address (+8B overhead/node).');
    } else if (nextMode === 'stack') {
      setItems([10, 20, 30]);
      setLog('LIFO Stack: Push & Pop touch only the top slot in O(1) — powers function call frames and undo history.');
    } else if (nextMode === 'queue') {
      setItems([101, 102, 103]);
      setLog('FIFO Queue: Enqueue at back, Dequeue from front — powers BFS traversal, print/job queues, and rate limiters.');
    } else {
      setItems([14, 22, 30, 42, 50, 77]);
      setLog('Hash Map (8 buckets, h(k) = k mod 8): notice 14, 22, 30 collide at bucket 6 and chain!');
    }
  };

  const handleInsertHead = () => {
    const v = Number.isFinite(inputVal) ? inputVal : 99;
    if (mode === 'array') {
      if (items.length >= 12) return setLog('Buffer cap reached in this demo — click Reset.');
      const next = [v, ...items];
      setItems(next);
      setVisitedSlots(items.map((_, i) => i + 1));
      setActiveSlots([0]);
      setOps(items.length + 1);
      setLog(`Array Head Insert shifted ALL ${items.length} elements right by 4 bytes! Cost: O(n) = ${items.length + 1} writes.`);
    } else if (mode === 'linked-list') {
      if (listNodes.length >= 10) return setLog('Heap demo full — delete a node or Reset.');
      const used = new Set(listNodes.map((n) => n.slot));
      const free = [7, 12, 2, 15, 0, 5, 9, 13, 3, 6, 8, 11].find((s) => !used.has(s)) ?? 0;
      const oldHead = listNodes[0]?.slot;
      setListNodes([{ val: v, slot: free }, ...listNodes]);
      setActiveSlots([free]);
      setVisitedSlots(oldHead !== undefined ? [oldHead] : []);
      setOps(1);
      setLog(`Linked List Head Insert placed ${v} at free slot ${fmtAddr(free)} and pointed next → ${oldHead !== undefined ? fmtAddr(oldHead) : 'NULL'}. Zero shifting! Cost: O(1).`);
    } else if (mode === 'stack') {
      if (items.length >= 12) return setLog('Stack demo full (would risk Stack Overflow!).');
      setItems([...items, v]);
      setActiveSlots([items.length]);
      setOps(1);
      setLog(`PUSH(${v}) bumped Stack Pointer to index ${items.length} (${fmtAddr(items.length)}). Cost: O(1).`);
    } else if (mode === 'queue') {
      if (items.length >= 12) return setLog('Queue demo full — dequeue first.');
      setItems([...items, v]);
      setActiveSlots([items.length]);
      setOps(1);
      setLog(`ENQUEUE(${v}) placed at tail index ${items.length}. Cost: O(1).`);
    } else {
      const b = Math.abs(v) % 8;
      setItems([...items, v]);
      setActiveSlots([b]);
      setOps(1);
      setLog(`PUT(${v}): h(${v}) = ${v} mod 8 = bucket ${b} (${hashBuckets[b].length > 0 ? 'collision chained!' : 'empty slot!'}). Avg O(1).`);
    }
    setInputVal((prev) => prev + 7);
  };

  const handlePopOrDelete = () => {
    if (mode === 'array') {
      if (items.length === 0) return setLog('Array is empty.');
      setItems(items.slice(1));
      setActiveSlots([0]);
      setVisitedSlots(items.slice(1).map((_, i) => i));
      setOps(items.length);
      setLog(`Array Head Delete shifted ${items.length - 1} items left to keep RAM contiguous. Cost: O(n).`);
    } else if (mode === 'linked-list') {
      if (listNodes.length === 0) return setLog('List is empty.');
      const removed = listNodes[0];
      setListNodes(listNodes.slice(1));
      setActiveSlots(listNodes[1] ? [listNodes[1].slot] : []);
      setVisitedSlots([removed.slot]);
      setOps(1);
      setLog(`Linked List Head Delete moved head ptr past ${fmtAddr(removed.slot)} and freed node. Cost: O(1).`);
    } else if (mode === 'stack') {
      if (items.length === 0) return setLog('Stack underflow — empty.');
      const popped = items[items.length - 1];
      setItems(items.slice(0, -1));
      setActiveSlots([items.length - 1]);
      setOps(1);
      setLog(`POP() returned ${popped} from the TOP. Cost: O(1).`);
    } else if (mode === 'queue') {
      if (items.length === 0) return setLog('Queue is empty.');
      const deq = items[0];
      setItems(items.slice(1));
      setActiveSlots([0]);
      setOps(1);
      setLog(`DEQUEUE() served oldest item ${deq} from FRONT (circular ring buffer keeps this O(1)).`);
    } else {
      if (items.length === 0) return setLog('Hash map empty.');
      const rem = items[items.length - 1];
      setItems(items.slice(0, -1));
      setActiveSlots([Math.abs(rem) % 8]);
      setOps(1);
      setLog(`DELETE(${rem}) removed from bucket ${Math.abs(rem) % 8}. Avg O(1).`);
    }
  };

  const handleLookupIndex3 = () => {
    if (mode === 'array') {
      if (items.length < 4) return setLog('Add at least 4 items to inspect index [3].');
      setActiveSlots([3]);
      setVisitedSlots([]);
      setOps(1);
      setLog(`O(1) Direct Jump: 0x1000 + (3 × 4B) = ${fmtAddr(3)} → value ${items[3]}! 1 CPU cache hit.`);
    } else if (mode === 'linked-list') {
      if (listNodes.length < 4) return setLog('Add at least 4 nodes to walk to position 3.');
      setVisitedSlots(listNodes.slice(0, 3).map((n) => n.slot));
      setActiveSlots([listNodes[3].slot]);
      setOps(4);
      setLog(`O(n) Pointer Chase: walked 4 scattered heap addresses (${listNodes.slice(0, 4).map((n) => fmtAddr(n.slot)).join(' → ')}) → likely 4 cache misses!`);
    } else if (mode === 'hashmap') {
      const target = items[0] ?? 22;
      const b = Math.abs(target) % 8;
      setActiveSlots([b]);
      setOps(hashBuckets[b].indexOf(target) + 1);
      setLog(`Lookup(${target}): jumped to bucket ${b}, scanned ${hashBuckets[b].indexOf(target) + 1} node(s) in chain.`);
    } else {
      setActiveSlots(mode === 'stack' ? [items.length - 1] : [0]);
      setOps(1);
      setLog(
        mode === 'stack'
          ? `PEEK top = ${items[items.length - 1] ?? 'empty'} in O(1).`
          : `PEEK front = ${items[0] ?? 'empty'} in O(1).`
      );
    }
  };

  const slotsMap = useMemo(() => {
    const m = new Map<number, { val: number; ptr?: string; label: string }>();
    if (mode === 'linked-list') {
      listNodes.forEach((n, idx) => {
        const next = listNodes[idx + 1];
        m.set(n.slot, {
          val: n.val,
          ptr: next ? fmtAddr(next.slot) : 'NULL',
          label: idx === 0 ? 'HEAD' : `#${idx}`,
        });
      });
    } else if (mode !== 'hashmap') {
      items.forEach((v, idx) => {
        m.set(idx, {
          val: v,
          label:
            mode === 'stack' && idx === items.length - 1
              ? 'TOP'
              : mode === 'queue' && idx === 0
              ? 'FRONT'
              : `[${idx}]`,
        });
      });
    }
    return m;
  }, [mode, items, listNodes]);

  const complexitySummary: Record<DsMode, { access: string; frontInsert: string; cache: string; overhead: string }> = {
    array: { access: 'O(1)', frontInsert: 'O(n) shift', cache: 'High (~64B)', overhead: '0 B/elem' },
    'linked-list': { access: 'O(n) walk', frontInsert: 'O(1) rewire', cache: 'Low (misses)', overhead: '+8B ptr/node' },
    stack: { access: 'O(1) top', frontInsert: 'O(1) push', cache: 'High', overhead: '0 B/elem' },
    queue: { access: 'O(1) front', frontInsert: 'O(1) ring', cache: 'High', overhead: 'Head/Tail idx' },
    hashmap: { access: 'O(1) avg', frontInsert: 'O(1)* put', cache: 'Medium', overhead: '~1.5× buckets' },
  };

  return (
    <section className="viz-root" aria-label="Memory and Data Structures Visualizer">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">RAM Address Lab: Why Each Structure Exists</h3>
          <p className="viz-sub">
            Compare contiguous memory vs. pointer addresses, LIFO/FIFO discipline, and hash bucket collisions live.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {(
            [
              ['array', 'Array'],
              ['linked-list', 'Linked List'],
              ['stack', 'Stack'],
              ['queue', 'Queue'],
              ['hashmap', 'Hash Map'],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" className="chip" aria-pressed={mode === id} onClick={() => reset(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="viz-body">
        <div className="stat-strip">
          <div className="stat-cell">
            <div className="stat-cell-label">Access / Peek</div>
            <div className="stat-cell-val">{complexitySummary[mode].access}</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Insert (Head/End)</div>
            <div className="stat-cell-val">{complexitySummary[mode].frontInsert}</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">CPU Cache Locality</div>
            <div className="stat-cell-val">{complexitySummary[mode].cache}</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Last Op Cost</div>
            <div className="stat-cell-val">{ops} steps</div>
          </div>
        </div>

        <div className="viz-controls">
          <input
            type="number"
            className="input"
            aria-label="Value to insert"
            value={inputVal}
            onChange={(e) => setInputVal(Number(e.target.value))}
            style={{ width: '92px', fontFamily: 'var(--font-mono)' }}
          />
          <button type="button" className="btn btn-primary btn-sm" onClick={handleInsertHead}>
            <Plus size={14} />
            {mode === 'array' || mode === 'linked-list' ? 'Insert Head' : mode === 'stack' ? 'Push' : mode === 'queue' ? 'Enqueue' : 'Put Key'}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handlePopOrDelete}>
            <Trash2 size={14} />
            {mode === 'array' || mode === 'linked-list' ? 'Delete Head' : mode === 'stack' ? 'Pop' : mode === 'queue' ? 'Dequeue' : 'Delete Last'}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleLookupIndex3}>
            <Search size={14} />
            {mode === 'array' || mode === 'linked-list' ? 'Lookup Pos #3' : 'Inspect / Peek'}
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => reset(mode)}>
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        {mode === 'hashmap' ? (
          <div className="ram-grid">
            {hashBuckets.map((bucket, idx) => (
              <div
                key={idx}
                className={`ram-cell ${activeSlots.includes(idx) ? 'active' : bucket.length ? 'occupied' : ''}`}
                style={{ textAlign: 'left', padding: '10px 8px' }}
              >
                <div className="ram-addr">bucket[{idx}]</div>
                <div style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {bucket.length === 0 ? (
                    <span className="ram-addr">— empty —</span>
                  ) : (
                    bucket.map((val, i) => (
                      <span key={`${val}-${i}`} className="tag" style={{ fontSize: '0.7rem' }}>
                        {val}
                      </span>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="ram-grid">
            {Array.from({ length: SLOTS }, (_, slot) => {
              const cell = slotsMap.get(slot);
              const cls = activeSlots.includes(slot)
                ? 'ram-cell active'
                : visitedSlots.includes(slot)
                ? 'ram-cell visited'
                : cell
                ? 'ram-cell occupied'
                : 'ram-cell';
              return (
                <div key={slot} className={cls}>
                  <div className="ram-addr">{fmtAddr(slot)}</div>
                  <div className="ram-val">{cell ? cell.val : '—'}</div>
                  <div className="ram-ptr">
                    {cell ? (cell.ptr ? `→ ${cell.ptr}` : cell.label) : 'free'}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className="panel-subtle mono" style={{ marginTop: '14px', fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
          {log}
        </p>
      </div>
    </section>
  );
}
