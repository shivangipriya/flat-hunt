import {test} from 'node:test';import assert from 'node:assert/strict';
import {moneyText,validateDraft,emptyDraft} from '../src/model';
const d=(o:Record<string,string>)=>({...emptyDraft(),name:'Test flat',...o});
test('pasted rupee amounts are read as plain numbers',()=>{
 assert.equal(moneyText('₹15,000'),'15000');assert.equal(moneyText('Rs. 1,50,000'),'150000');assert.equal(moneyText('INR 40,000'),'40000');
 assert.equal(moneyText('23000'),'23000');assert.equal(moneyText(' 0 '),'0');assert.equal(moneyText('12,500.50'),'12500.50');
});
test('odd commas and units are not guessed',()=>{
 assert.equal(moneyText('1,5,0'),'1,5,0');assert.equal(moneyText('15k'),'15k');assert.equal(moneyText('1,00'),'1,00');
 assert.ok(validateDraft(d({depositRs:'15k'})).errors.depositRs);assert.ok(validateDraft(d({rent:'1,5,0'})).errors.rent);
});
test('rupee fields save formatted input and keep zero',()=>{
 const r=validateDraft(d({rent:'₹23,000',maintenance:'Rs 2,000',depositRs:'₹1,00,000'}));assert.equal(r.place?.rent,23000);assert.equal(r.place?.maintenance,2000);assert.equal(r.place?.depositRs,100000);
 const z=validateDraft(d({rent:'0',depositRs:'0'}));assert.equal(z.place?.rent,0);assert.equal(z.place?.depositRs,0);
});
test('months and rupees together are still refused by validation',()=>{
 assert.ok(validateDraft(d({deposit:'3',depositRs:'15000'})).errors.depositRs);
});
import {sym as _sym} from '../src/model.ts';
test('sym strips a leading currency symbol only',()=>{assert.equal(_sym('₹40,000'),'40,000');assert.equal(_sym('Rs. 2,000'),'2,000');assert.equal(_sym('rs'),'');assert.equal(_sym('4rs'),'4rs');});
