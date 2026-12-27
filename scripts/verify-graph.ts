import { ALL_NODES, LAB_CATALOG, LANGUAGES, NODE_MAP, SCHOOLS, FRAMEWORKS, PROMPT_RECIPES } from '../src/data/index.ts';

const errors: string[] = [];
const labIds = new Set(LAB_CATALOG.map((l) => l.id));
const schoolIds = new Set(SCHOOLS.map((s) => s.id));
const langIds = new Set(LANGUAGES.map((l) => l.id));

// 1. Unique node IDs
const seenNodes = new Set<string>();
for (const n of ALL_NODES) {
  if (seenNodes.has(n.id)) errors.push(`Duplicate node ID: ${n.id}`);
  seenNodes.add(n.id);
  if (!schoolIds.has(n.schoolId)) errors.push(`Unknown schoolId "${n.schoolId}" on node ${n.id}`);
  if (n.vizId && !labIds.has(n.vizId)) errors.push(`Unknown vizId "${n.vizId}" on node ${n.id}`);
}

// 2. School roots exist
for (const s of SCHOOLS) {
  const root = NODE_MAP.get(s.rootNodeId);
  if (!root) errors.push(`School ${s.id} missing rootNodeId ${s.rootNodeId}`);
  else if (root.parentId !== null) errors.push(`School root ${root.id} must have parentId null`);
}

// 3. Parent-child symmetry & references
for (const n of ALL_NODES) {
  if (n.parentId !== null) {
    const parent = NODE_MAP.get(n.parentId);
    if (!parent) errors.push(`Node ${n.id} references missing parentId ${n.parentId}`);
    else if (!parent.children.includes(n.id)) {
      errors.push(`Parent ${parent.id} does not list child ${n.id}`);
    }
  }
  for (const childId of n.children) {
    const child = NODE_MAP.get(childId);
    if (!child) errors.push(`Node ${n.id} lists missing child ${childId}`);
    else if (child.parentId !== n.id) {
      errors.push(`Child ${childId} parentId (${child.parentId}) != ${n.id}`);
    }
  }
  for (const rel of n.relatedIds) {
    if (!NODE_MAP.has(rel)) errors.push(`Node ${n.id} relatedIds contains missing node ${rel}`);
  }
  for (const pre of n.prerequisites) {
    if (!NODE_MAP.has(pre)) errors.push(`Node ${n.id} prerequisites contains missing node ${pre}`);
  }
  for (const r of n.resources) {
    if (!/^https:\/\//.test(r.url)) errors.push(`Node ${n.id} resource URL not HTTPS: ${r.url}`);
  }
}

// 4. Cycle detection in parent-child graph
for (const n of ALL_NODES) {
  const seen = new Set<string>();
  let curr = n;
  while (curr.parentId !== null) {
    if (seen.has(curr.id)) {
      errors.push(`Cycle detected involving node ${n.id}`);
      break;
    }
    seen.add(curr.id);
    const next = NODE_MAP.get(curr.parentId);
    if (!next) break;
    curr = next;
  }
}

// 5. Language lineage references
for (const l of LANGUAGES) {
  for (const parent of l.influencedBy) {
    if (!langIds.has(parent)) errors.push(`Language ${l.id} influencedBy missing ${parent}`);
  }
  if (l.nodeId && !NODE_MAP.has(l.nodeId)) errors.push(`Language ${l.id} nodeId missing ${l.nodeId}`);
}

// 6. Frameworks & prompts node refs
for (const fw of FRAMEWORKS) {
  if (fw.nodeId && !NODE_MAP.has(fw.nodeId)) errors.push(`Framework ${fw.id} nodeId missing ${fw.nodeId}`);
  if (!/^https:\/\//.test(fw.officialUrl)) errors.push(`Framework ${fw.id} URL not HTTPS`);
}
for (const p of PROMPT_RECIPES) {
  if (p.relatedNodeId && !NODE_MAP.has(p.relatedNodeId)) {
    errors.push(`Prompt ${p.id} relatedNodeId missing ${p.relatedNodeId}`);
  }
}

if (errors.length > 0) {
  console.error(`Graph integrity FAILED (${errors.length} issues):`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(
  `Graph integrity OK: ${SCHOOLS.length} schools, ${ALL_NODES.length} nodes, ${LAB_CATALOG.length} labs, ${LANGUAGES.length} languages, ${FRAMEWORKS.length} frameworks, ${PROMPT_RECIPES.length} prompts.`
);
