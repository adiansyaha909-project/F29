export const history=[62000,61500,67000,65500,72000,70500,80500,77500,91500,85000,90000,97000,91500,105000,102000,114280,118000,116000,125000,121000,128450.8];
export const periods=['1W','1M','3M','1Y','ALL'] as const;
export type Period=typeof periods[number];
export const transactions=[{name:'Coffee shop',category:'Food & drink',amount:-6.5,date:'Dec 08'},{name:'Monthly salary',category:'Income',amount:8240,date:'Dec 07'},{name:'Supermarket',category:'Groceries',amount:-124.8,date:'Dec 06'},{name:'Investment transfer',category:'Investments',amount:-500,date:'Dec 05'}];
export const format=(n:number,currency:string,decimals=0)=>new Intl.NumberFormat('en-US',{style:'currency',currency,minimumFractionDigits:decimals,maximumFractionDigits:decimals}).format(n*(currency==='IDR'?16000:1));