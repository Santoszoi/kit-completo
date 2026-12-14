import test from 'node:test';import assert from 'node:assert/strict';import {sample,plan,parseTarget,reserve} from '../src/stock.ts';
test('reserved labels and whole kits limit availability',()=>{const p=plan(sample,12);assert.equal(p.capacity,9);assert.deepEqual(p.rows.map(r=>r.missing),[0,5,0]);assert.equal(p.ready,false)});
test('nine kits fit without consuming existing reservations',()=>{const s=reserve(sample,9);assert.equal(s[1].reserved,28);assert.equal(sample[1].reserved,10);assert.equal(s[1].onHand,29);assert.equal(plan(s,1).capacity,0)});
test('repeated allocations use remaining free stock',()=>{const s=reserve(reserve(sample,4),5);assert.throws(()=>reserve(s,1),RangeError)});
test('failed reservation cannot change input',()=>{const before=structuredClone(sample);assert.throws(()=>reserve(sample,10),RangeError);assert.deepEqual(sample,before)});
test('bad source quantities are rejected',()=>{for(const patch of [{perKit:0},{reserved:15},{reserved:-1},{onHand:1.5}])assert.throws(()=>plan([{...sample[0],...patch}],1),RangeError)});
test('quantity boundaries and malformed input',()=>{for(const raw of ['0','1000','1.2','1e2','','-1'])assert.equal(parseTarget(raw),null);assert.equal(parseTarget('999'),999);assert.equal(parseTarget(' 1 '),1)});
