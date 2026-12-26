import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const sandbox = { window: {} };
vm.createContext(sandbox);

for (const rel of [
  'data/chapters-1-5.js',
  'data/chapters-6-10.js',
  'data/short-answers.js',
  'data/case-studies.js',
  'diagrams.js'
]) {
  const code = fs.readFileSync(path.join(dir, rel), 'utf8');
  vm.runInContext(code, sandbox, { filename: rel });
}

const bank = sandbox.window.SE_BANK;
const diagrams = sandbox.window.SE_DIAGRAMS;

// 1. Structural assertions
assert.equal(bank.chapters.length, 10, 'Expected 10 chapters');
assert.equal(bank.objective.length, 197, 'Expected 197 objective questions');
assert.equal(bank.shortAnswers.length, 16, 'Expected 16 short answers');
assert.equal(bank.cases.featured.tables.length, 8, 'Expected 8 schema tables in featured case');
assert.equal(bank.cases.practice.length, 4, 'Expected 4 practice modeling cases');

// 2. Per-chapter count & uniqueness assertions
const expectedPerChapter = { 1: 20, 2: 17, 3: 20, 4: 20, 5: 20, 6: 20, 7: 20, 8: 20, 9: 20, 10: 20 };
const seenIds = new Set();
const typeCounts = { fill: 0, single: 0, multi: 0 };

for (const q of bank.objective) {
  assert.ok(!seenIds.has(q.id), `Duplicate ID: ${q.id}`);
  seenIds.add(q.id);
  typeCounts[q.type] += 1;

  if (q.type === 'fill') {
    const blankSlots = (q.prompt.match(/____/g) || []).length;
    assert.equal(q.blanks.length, blankSlots, `Blank count mismatch in ${q.id}`);
    for (const b of q.blanks) {
      assert.ok(b.answer && b.accept && b.accept.length >= 1, `Missing blank answer in ${q.id}`);
    }
  } else {
    assert.equal(q.options.length, 4, `Expected 4 options in ${q.id}`);
    assert.equal(q.options.map((o) => o.key).join(','), 'A,B,C,D', `Option keys mismatch in ${q.id}`);
    assert.ok(q.answer.length >= (q.type === 'multi' ? 2 : 1), `Invalid answer length in ${q.id}`);
    for (const k of q.answer) {
      assert.ok(['A', 'B', 'C', 'D'].includes(k), `Invalid answer key ${k} in ${q.id}`);
    }
  }
}

assert.deepEqual(typeCounts, { fill: 49, single: 99, multi: 49 }, 'Type count mismatch');

for (let ch = 1; ch <= 10; ch++) {
  const count = bank.objective.filter((q) => q.chapter === ch).length;
  assert.equal(count, expectedPerChapter[ch], `Chapter ${ch} count mismatch`);
}

// 3. Exact reference answer-key verification against PDF pages 20-22
const officialKeys = {
  1: { single: 'B,B,D,D,B,D,D,A,B,B', multi: 'ABCD,ABC,ABC,ABC,ABCD' },
  2: { single: 'B,C,B,A,A,A,B,B,C', multi: 'ABC,ABCD,ABC,ABC' },
  3: { single: 'B,B,B,B,D,B,D,A,D,B', multi: 'BCD,ABC,ABC,ABC,ABC' },
  4: { single: 'B,B,B,B,A,B,C,B,B,B', multi: 'ABC,ABC,ABCD,ABCD,ABC' },
  5: { single: 'B,A,B,A,D,B,B,B,B,B', multi: 'ABCD,ABCD,ABCD,ABCD,AB' },
  6: { single: 'B,B,A,B,A,B,B,C,D,A', multi: 'ABCD,ABCD,AB,ABCD,ABC' },
  7: { single: 'C,D,B,B,A,B,B,B,B,C', multi: 'ABCD,AB,ABCD,ABCD,ABCD' },
  8: { single: 'B,D,B,B,A,B,B,B,C,B', multi: 'ABCD,ABCD,ABC,ABC,ABC' },
  9: { single: 'C,D,B,A,B,B,D,B,A,B', multi: 'ABCD,ABCD,ABCD,ABCD,ABC' },
  10: { single: 'A,B,C,B,D,B,A,B,D,B', multi: 'ABD,ABCD,ABCD,ABC,ABC' }
};

for (let ch = 1; ch <= 10; ch++) {
  const singles = bank.objective.filter((q) => q.chapter === ch && q.type === 'single').map((q) => q.answer.join('')).join(',');
  const multis = bank.objective.filter((q) => q.chapter === ch && q.type === 'multi').map((q) => q.answer.join('')).join(',');
  assert.equal(singles, officialKeys[ch].single, `Ch ${ch} single keys mismatch`);
  assert.equal(multis, officialKeys[ch].multi, `Ch ${ch} multi keys mismatch`);
}

// 4. SVG Diagram smoke checks
assert.ok(diagrams.usecase().includes('<svg'), 'Usecase SVG missing');
assert.ok(diagrams.swimlane().includes('<svg'), 'Swimlane SVG missing');
assert.ok(diagrams.dfd(0).includes('<svg') && diagrams.dfd(1).includes('<svg') && diagrams.dfd(2).includes('<svg'), 'DFD SVG missing');
assert.ok(diagrams.er().includes('<svg'), 'ER SVG missing');
assert.ok(diagrams.hipo().includes('<svg'), 'HIPO SVG missing');

// 5. Short-answer cloze coverage check (every question must match at least 2 keywords in lead+text)
for (const sa of bank.shortAnswers) {
  const full = sa.blocks.map((b) => `${b.lead} ${b.text}`).join(' ');
  const matched = sa.keywords.filter((kw) => full.includes(kw));
  assert.ok(matched.length >= 2, `Short answer ${sa.id} matched too few cloze keywords (${matched.length})`);
}

console.log('PASS: All 197 objective questions, 10-chapter answer keys, 16 short answers (with cloze coverage), 5 cases, and 6 SVG diagrams verified.');
