const test=require("node:test");const assert=require("node:assert");
const {marginPercent,quoteStatus,invoiceTTC,toUSD,remainingUSD}=require("../lib/finance");
test("marge 28% approuvee auto",()=>{assert.strictEqual(Math.round(marginPercent(1000,720)),28);assert.strictEqual(quoteStatus(28),"APPROUVE");});
test("marge faible en attente",()=>{assert.strictEqual(quoteStatus(10),"EN_ATTENTE_APPROBATION");});
test("devis a perte en attente CEO",()=>{assert.ok(marginPercent(1000,1220)<0);assert.strictEqual(quoteStatus(-22),"EN_ATTENTE_APPROBATION");});
test("TVA 16% TTC",()=>{assert.strictEqual(invoiceTTC(1000,16),1160);});
test("TVA 8/5/1/0",()=>{assert.strictEqual(invoiceTTC(1000,8),1080);assert.strictEqual(invoiceTTC(1000,5),1050);assert.strictEqual(invoiceTTC(1000,1),1010);assert.strictEqual(invoiceTTC(1000,0),1000);});
test("CDF vers USD taux 2800",()=>{assert.strictEqual(toUSD(3248000,"CDF",2800),1160);assert.strictEqual(toUSD(1160,"USD",2800),1160);});
test("reste a payer",()=>{assert.strictEqual(remainingUSD(1160,1160),0);assert.strictEqual(remainingUSD(1160,600),560);});
