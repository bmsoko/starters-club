import { test } from 'node:test'
import assert from 'node:assert/strict'
import { load } from './helpers.mjs'

const SC = load('js/core.js', 'data/unit4.js', 'data/units456.js', 'js/pages.js')
const U = globalThis.SC_DATA.units456
const SECTIONS = ['listening', 'vocabulary', 'grammar', 'reading', 'writing']

test('units 4-6 test has every section with at least twice its count', () => {
  for (const s of SECTIONS) assert.ok(U.items[s].length >= 2 * U.counts[s], s)
})

test('units 4-6 answers are consistent', () => {
  for (const q of Object.values(U.items).flat()) {
    assert.ok(['pick', 'mcq', 'gaps', 'match', 'order', 'reading'].includes(q.type), q.type)
    if (q.type === 'pick' || q.type === 'mcq') {
      assert.ok(q.options.includes(q.answer), JSON.stringify(q))
      assert.equal(new Set(q.options).size, q.options.length, JSON.stringify(q))
    }
    if (q.type === 'order') assert.equal(q.tokens.join(' '), q.answer)
    if (q.type === 'gaps') {
      assert.ok(q.bank.length > q.sentences.length, 'bank needs distractors')
      for (const s of q.sentences) assert.ok(q.bank.includes(s.answer) && s.text.includes('___'))
    }
    if (q.type === 'reading') for (const x of q.questions) assert.ok(x.options.includes(x.answer))
    if (q.type === 'match') assert.ok(q.pairs.length >= 2)
  }
})

test('units 4-6 covers every word from the school notice', () => {
  const all = JSON.stringify(U.items)
  for (const w of ['balcony', 'basement', 'downstairs', 'floor', 'inside', 'lift', 'outside', 'roof', 'stairs', 'upstairs', 'town centre', 'village',
    'older', 'smaller', 'nicer', 'bigger', 'newer', 'oldest', 'youngest', 'shortest', 'longest', 'smallest', 'biggest',
    'mine', 'his', 'hers', 'ours', 'theirs', 'yours', 'above', 'below', 'near', 'opposite', 'sunny', 'rainbow', 'windy']) assert.ok(all.includes(w), w)
})

test('each run is a fresh random paper following the counts', () => {
  const a = SC.unitScreens('units456')
  assert.deepEqual([...new Set(a.map((x) => x.taskId))], SECTIONS)
  for (const s of SECTIONS) assert.equal(a.filter((x) => x.taskId === s).length, U.counts[s])
  const runs = new Set(Array.from({ length: 5 }, () => SC.unitScreens('units456').map((x) => x.q.prompt + (x.q.audio || '')).join('|')))
  assert.ok(runs.size > 1)
  assert.equal(SC.examTitle('U456'), U.title)
})
