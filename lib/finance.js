function marginPercent(totalSale,totalCost){return totalSale>0?(totalSale-totalCost)/totalSale*100:0;}
function quoteStatus(margin){return margin>=20?"APPROUVE":"EN_ATTENTE_APPROBATION";}
function invoiceTTC(amountHT,vatRate){return Math.round(amountHT*(1+vatRate/100)*100)/100;}
function toUSD(amount,currency,rate){return currency==="CDF"?amount/(rate||2800):amount;}
function remainingUSD(ttc,paid){return Math.max(0,Math.round((ttc-paid)*100)/100);}
module.exports={marginPercent,quoteStatus,invoiceTTC,toUSD,remainingUSD};
