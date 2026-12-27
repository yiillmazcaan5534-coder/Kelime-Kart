import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards } from '../src/elatWords.js'
import { dailyList } from '../src/dailyWords.js'
import { focusList } from '../src/focus.js'
import { normal, due, empty, mark, learned, options } from '../src/elatPlan.js'

test('70 cards, 15 matches and complete examples', () => {
  const existing = new Set(
    [...dailyList.words, ...focusList.words].map((w) => normal(w.english)),
  )
  assert.equal(cards.filter((c) => existing.has(c.english)).length, 15)
  assert.equal(cards.length, 70)
  assert.equal(new Set(cards.map((c) => c.english)).size, 70)
  for (const c of cards) {
    for (const s of [
      c.type,
      c.level,
      c.ipa,
      c.turkish,
      c.pronunciation,
      c.note,
      c.related,
      c.gapTr,
      ...c.examples.flat(),
    ])
      assert.ok(s?.trim(), c.english)
    assert.ok(
      c.gap.includes('____') &&
        c.patterns.length >= 3 &&
        c.examples.length === 2,
    )
    if (/fiil/i.test(c.type)) assert.ok(c.v2 && c.v3)
    for (let seed = 0; seed < 36; seed++)
      for (const m of [0, 1, 3]) {
        const choices = options(c, m, seed)
        assert.equal(new Set(choices.map((o) => normal(o.label))).size, 4)
        assert.equal(choices.filter((o) => o.id === c.id).length, 1)
      }
  }
})
test('Different days and modes required; mistakes return tomorrow', () => {
  let db = empty
  for (const d of [0, 0, 1, 3, 7, 14, 30]) {
    db = mark(db, 0, d === 0 ? 0 : 1, true, 2, d)
    assert.equal(learned(db.words.afford), d >= 3)
    assert.equal(due(db, d).length, 0)
    assert.equal(due(db, db.words.afford.next).length, 1)
  }
  db = mark(db, 0, 1, false, 0, 31)
  assert.equal(db.words.afford.next, 32)
  assert.equal(learned(db.words.afford), false)
  assert.deepEqual(db.scores[1], [5, 6])
})
