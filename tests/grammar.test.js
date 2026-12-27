import { test } from 'node:test'
import assert from 'node:assert/strict'
import { topics, units, question, grade, schedule, size, day } from '../src/grammar.js'

test('All units, topics and answer keys', () => {
  assert.equal(units.length,16)
  assert.equal(topics.length,62)
  const distribution=[0,0,0]
  for (const t of topics) {
    const questions=Array.from({length:size(t)},(_,i)=>question(t,i))
    assert.ok(questions.length>=20)
    assert.equal(new Set(questions.map(q=>q.en)).size,questions.length,t.title)
    for(const q of questions){
      assert.ok(q.tr && q.en && q.prompt && q.key)
      assert.ok(!q.en.includes('@'))
      assert.ok(grade(q,q.key.toUpperCase()+'.'), q.key)
      if(q.options.length){
        assert.equal(q.options.filter(o=>grade(q,o)).length,1)
        distribution[q.options.indexOf(q.key)]++
      }
    }
  }
  assert.ok(Math.max(...distribution)-Math.min(...distribution)<=3)
})
test('Accept contractions and alternatives',()=>{
  assert.ok(grade({key:"isn't"},"IS NOT!"))
  assert.ok(grade({key:'swimming',alt:['to swim']},'to swim'))
  assert.ok(!grade({key:'is'},'are'))
})
test('Review intervals and reset',()=>{
  let time=Date.now()
  let plan=schedule(null,false,time)
  for(const days of [1,3,7,14,30]){
    const expected=new Date(time)
    expected.setDate(expected.getDate()+days)
    assert.equal(day(plan.due),day(+expected))
    assert.deepEqual(schedule(plan,true,time+1),plan)
    time=plan.due
    plan=schedule(plan,true,time)
  }
  assert.equal(schedule(plan,false,time).step,0)
})
