function V(t){const[e,n]=(t||new Date().toISOString().slice(0,7)).split("-").map(Number);return{start:new Date(Date.UTC(e,n-1,1)),end:new Date(Date.UTC(e,n,1))}}function j(t){let e=0,n=0;const r={};for(const i of t)i.category!=="Transfers"&&(i.amount>=0?e+=i.amount:(n+=-i.amount,r[i.category]=(r[i.category]||0)+-i.amount));const a=i=>Math.round(i*100)/100,s=Object.entries(r).map(([i,o])=>({category:i,total:a(o)})).sort((i,o)=>o.total-i.total);return{income:a(e),spending:a(n),net:a(e-n),categories:s}}function Q(t,e){const n=Object.fromEntries(e.map(r=>[r.category,r.total]));return t.map(r=>{const a=n[r.category]||0,s=r.monthlyLimit>0?a/r.monthlyLimit:0;let i="ok";return s>=1?i="over":s>=r.alertAt&&(i="warning"),{id:String(r._id),category:r.category,monthlyLimit:r.monthlyLimit,alertAt:r.alertAt,spent:Math.round(a*100)/100,percent:Math.round(s*1e3)/10,level:i}})}var p={monthRange:V,summarize:j,budgetStatus:Q};const g=t=>Math.round(t*100)/100;function _(t,e){let n=null;for(const r of t.balances||[])r.date<=e&&(!n||r.date>=n.date)&&(n=r);return n}function $(t,e){let n=0,r=0;for(const a of t){const s=_(a,e);s&&(a.type==="liability"?r+=s.amount:n+=s.amount)}return{assets:g(n),liabilities:g(r),netWorth:g(n-r)}}function k(t){const[e,n]=t.split("-").map(Number);return new Date(Date.UTC(e,n,0)).toISOString().slice(0,10)}function X(t){const[e,n]=t.split("-").map(Number);return new Date(Date.UTC(e,n,1)).toISOString().slice(0,7)}function q(t,e){const n=t.flatMap(s=>(s.balances||[]).map(i=>i.date)).sort();if(!n.length)return[];const r=[],a=e.slice(0,7);for(let s=n[0].slice(0,7);s<=a;s=X(s)){const i=s===a?e:k(s);r.push({month:s,...$(t,i)})}return r}function ee(t,e=new Date().toISOString().slice(0,10)){const n=t.map(i=>{const o=_(i,e);return{id:String(i._id??i.id),name:i.name,type:i.type,kind:i.kind,balance:o?o.amount:0,asOf:o?o.date:null,history:[...i.balances||[]].sort((c,l)=>c.date.localeCompare(l.date))}});n.sort((i,o)=>i.type===o.type?o.balance-i.balance:i.type==="asset"?-1:1);const r=$(t,e),a=q(t,e),s=a.length>1?a[a.length-2].netWorth:null;return{asOf:e,...r,changeFromLastMonth:s===null?null:g(r.netWorth-s),accounts:n,history:a}}function te(t,e,n){return[...(t||[]).filter(a=>a.date!==e),{date:e,amount:g(n)}].sort((a,s)=>a.date.localeCompare(s.date))}var U={netWorthReport:ee,upsertBalance:te,lastDayOfMonth:k};function ne(t,e){const n=[],r=t.categories[0];r&&n.push({title:`Top category: ${r.category}`,detail:`You spent $${r.total.toFixed(2)} on ${r.category} this month.`});for(const a of e.filter(s=>s.level!=="ok"))n.push({title:`${a.category} budget ${a.level==="over"?"exceeded":"almost used"}`,detail:`$${a.spent.toFixed(2)} of $${a.monthlyLimit.toFixed(2)} (${a.percent}%).`});return n.push({title:"Net for the month",detail:`Income $${t.income.toFixed(2)}, spending $${t.spending.toFixed(2)}, net $${t.net.toFixed(2)}.`}),{headline:"Your month at a glance",insights:n,source:"rules"}}var re={fallbackInsights:ne};const ae=""+new URL("model-DkqfMpsc.json",import.meta.url).href;class R extends Error{}function oe(t,e=0){const n=Math.abs(t).toFixed(e+60),r=n.slice(n.length-60);if(/^50*$/.test(r)){const a=n.slice(0,n.length-60).replace(/\.$/,""),s=Number(a[a.length-1])%2===0?Number(a):Number(a)+10**-e;return Math.sign(t)*Number(s.toFixed(e))}return Number(t.toFixed(e))}const se=/^[+-]?(\d+(_\d+)*(\.(\d+(_\d+)*)?)?|\.\d+(_\d+)*)([eE][+-]?\d+(_\d+)*)?$/;function ie(t){const e=t.trim();if(!se.test(e))throw new Error(`could not convert string to float: '${t}'`);return Number(e.replace(/_/g,""))}function w(t){let e=t.trim().replace(/\$/g,"").replace(/,/g,"");if(e.startsWith("(")&&e.endsWith(")")&&(e="-"+e.slice(1,-1)),e==="")throw new Error("empty amount");return oe(ie(e),2)}const m=(t,e=2)=>String(t).padStart(e,"0");function H(t,e,n){return e<1||e>12||n<1?!1:n<=new Date(Date.UTC(t,e,0)).getUTCDate()}function N(t){const e=t.trim();let n=e.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(n&&H(+n[3],+n[1],+n[2]))return`${n[3]}-${m(+n[1])}-${m(+n[2])}`;if(n=e.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/),n){const r=+n[3],a=r<69?2e3+r:1900+r;if(H(a,+n[1],+n[2]))return`${a}-${m(+n[1])}-${m(+n[2])}`}if(n=e.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/),n&&H(+n[1],+n[2],+n[3]))return`${n[1]}-${m(+n[2])}-${m(+n[3])}`;throw new Error(`unrecognized date: '${e}'`)}function ce(t){const e=[];let n=[],r="",a=!1,s=!1,i=0;const o=()=>{n.push(r),r="",s=!1},c=()=>{o(),e.push(n),n=[]};for(;i<t.length;){const l=t[i];if(a){if(l==='"'){if(t[i+1]==='"'){r+='"',i+=2;continue}a=!1}else r+=l;i++;continue}if(l==='"'&&r===""&&!s){a=!0,s=!0,i++;continue}if(l===","){o(),i++;continue}if(l==="\r"||l===`
`){c(),l==="\r"&&t[i+1]===`
`&&i++,i++;continue}r+=l,i++}return(r!==""||n.length||s)&&c(),e}const D=t=>ce(t).filter(e=>e.some(n=>n.trim()));function K(t,e){for(let n=0;n<t.length;n++){const r=new Set(t[n].map(a=>a.trim().toLowerCase()));if(e.every(a=>r.has(a)))return n}return null}function Z(t,e){const n=t[e].map(r=>r.trim().toLowerCase());return t.slice(e+1).map(r=>{const a={};return n.forEach((s,i)=>{a[s]=i<r.length?r[i]:""}),a})}const G=(t,e)=>Object.hasOwn(t,e)?t[e]:"";function L(t,e,n,r,a){return s=>{const i=D(s),o=K(i,t);if(o===null)throw new R(`not a ${a} export`);return Z(i,o).filter(c=>G(c,"amount").trim()).map(c=>({date:N(c[e]),description:c[n].trim(),amount:w(c.amount),bank:r}))}}function le(t){const e=D(t),n=K(e,["date","description","amount","running bal."]);if(n===null)throw new R("not a Bank of America checking export");const r=[];for(const a of Z(e,n))!G(a,"amount").trim()||a.description.toLowerCase().includes("beginning balance")||r.push({date:N(a.date),description:a.description.trim(),amount:w(a.amount),bank:"bofa"});return r}function Se(t){const e=D(t);if(!e.length||e[0].length<5)throw new R("not a Wells Fargo export");return e.map(n=>{let r,a;try{r=N(n[0]),a=w(n[1])}catch{throw new R("not a Wells Fargo export")}return{date:r,description:n[4].trim(),amount:a,bank:"wellsfargo"}})}const b={chase_checking:L(["posting date","description","amount"],"posting date","description","chase","Chase checking"),chase_credit:L(["transaction date","post date","description","amount"],"transaction date","description","chase","Chase credit card"),bofa_checking:le,bofa_credit:L(["posted date","payee","amount"],"posted date","payee","bofa","Bank of America credit card"),wellsfargo:Se};function Ae(t){const e=t.slice(0,4e3).toLowerCase();if(e.includes("transaction date")&&e.includes("post date"))return"chase_credit";if(e.includes("posting date")&&e.includes("details"))return"chase_checking";if(e.includes("running bal."))return"bofa_checking";if(e.includes("posted date")&&e.includes("payee"))return"bofa_credit";const n=D(t.slice(0,2e3));if(n.length&&n[0].length===5)try{return N(n[0][0]),"wellsfargo"}catch{}throw new R("Could not recognize this CSV. Supported: Chase, Bank of America, Wells Fargo.")}function v(t,e=null){if(t=t.replace(/^\uFEFF+/,""),e=e||Ae(t),!Object.hasOwn(b,e))throw new R(`unsupported format '${e}'`);return[e,b[e](t)]}const ue=.4,Te=["Income","Transfers"],Ee=[["Transfers",["zelle","venmo","cash app","paypal transfer","online transfer","transfer to","transfer from"]],["Income",["payroll","direct dep","dir dep","salary","paycheck","interest earned","refund"]],["Rent & Housing",["rent","apartment","property mgmt","landlord","mortgage"]],["Utilities",["pg&e","pge","comcast","xfinity","at&t","verizon","t-mobile","water","electric","utility"]],["Groceries",["safeway","trader joe","whole foods","costco","walmart","target","kroger","sprouts","grocery","lucky","smart & final"]],["Dining",["mcdonald","chipotle","starbucks","doordash","uber eats","grubhub","taco bell","in-n-out","subway","panda express","pizza","cafe","coffee","restaurant","boba"]],["Transportation",["uber","lyft","chevron","shell","arco","76 ","exxon","valero","clipper","bart","parking","dmv"]],["Shopping",["amazon","amzn","best buy","nike","apple.com","ebay","etsy","shein","macy"]],["Subscriptions",["netflix","spotify","hulu","disney+","youtube premium","apple music","icloud","chatgpt","adobe","prime video"]],["Education",["ucsc","university","tuition","textbook","chegg","coursera","bookstore"]],["Health",["cvs","walgreens","pharmacy","kaiser","dental","clinic","gym","24 hour fitness","planet fitness"]],["Entertainment",["steam","playstation","xbox","ticketmaster","amc","cinema","concert"]],["Fees",["fee","overdraft","interest charge","late charge"]]],de=t=>" "+t.toLowerCase().replace(/[^a-z0-9&+.\- ]+/g," ")+" ";function Ce(t,e){const n=de(t);for(const[r,a]of Ee)if(a.some(s=>n.includes(" "+s))){if(r==="Income"&&e<0)continue;return r}return null}function fe(t,e,n){const r=new Map,a=(s,i=1)=>r.set(s,(r.get(s)||0)+i);for(const s of e.toLowerCase().match(/[a-z]+/g)||[]){if(s.length<2)continue;a("w:"+s);const i=`^${s}$`;for(const o of t.ngrams)for(let c=0;c+o<=i.length;c++)a("c:"+i.slice(c,c+o))}return a(n>0?"s:in":"s:out",t.sign_weight),r}function Re(t,e,n){const r=[...t.log_prior];for(const[o,c]of fe(t,e,n)){const l=t.log_lik[o];if(l)for(let A=0;A<l.length;A++)r[A]+=c*l[A]}const a=Math.max(...r),s=r.map(o=>Math.exp(o-a)),i=s.reduce((o,c)=>o+c,0);return Object.fromEntries(t.classes.map((o,c)=>[o,s[c]/i]))}function me(t,e,n,r=null){let a=Re(t,e,n);if(r){a=Object.fromEntries(Object.entries(a).filter(([o])=>r.includes(o)));const i=Object.values(a).reduce((o,c)=>o+c,0);a=Object.fromEntries(Object.entries(a).map(([o,c])=>[o,c/i]))}let s=null;for(const[i,o]of Object.entries(a))(s===null||o>a[s])&&(s=i);return[s,a[s]]}function Oe(t,e,n){const r=Ce(t,e);if(r)return[r,"rules"];if(n){const[a,s]=me(n,t,e,e>0?Te:null);if(s>=ue)return[a,"model"]}return[e>0?"Income":"Other","default"]}function J(t,e){return t.map(n=>{const[r,a]=Oe(n.description,n.amount,e);return{...n,category:r,category_source:a}})}const Ie=`Details,Posting Date,Description,Amount,Type,Balance,Check or Slip #\r
CREDIT,12/15/2026,UCSC PAYROLL DIR DEP,757.29,ACH_CREDIT,2429.72,\r
CREDIT,12/12/2026,HANDSHAKE AI PAYMENT,241.99,ACH_CREDIT,1672.43,\r
DEBIT,12/10/2026,Zelle payment to Sam,-25.00,QUICKPAY_DEBIT,1430.44,\r
DEBIT,12/09/2026,ONLINE TRANSFER TO SAV ...4821,-100.00,ACCT_XFER,1455.44,\r
DEBIT,12/08/2026,CHASE CREDIT CRD AUTOPAY,-889.38,ACH_DEBIT,1555.44,\r
DEBIT,12/06/2026,PG&E WEB ONLINE,-50.34,ACH_DEBIT,2444.82,\r
DEBIT,12/02/2026,RENT PAYMENT - SEABRIGHT APTS,-725.00,ACH_DEBIT,2495.16,\r
CREDIT,12/01/2026,UCSC PAYROLL DIR DEP,735.51,ACH_CREDIT,3220.16,\r
CREDIT,11/15/2026,UCSC PAYROLL DIR DEP,756.10,ACH_CREDIT,2484.65,\r
CREDIT,11/12/2026,HANDSHAKE AI PAYMENT,299.31,ACH_CREDIT,1728.55,\r
DEBIT,11/10/2026,Zelle payment to Sam,-20.00,QUICKPAY_DEBIT,1429.24,\r
DEBIT,11/09/2026,ONLINE TRANSFER TO SAV ...4821,-100.00,ACCT_XFER,1449.24,\r
DEBIT,11/08/2026,CHASE CREDIT CRD AUTOPAY,-886.59,ACH_DEBIT,1549.24,\r
DEBIT,11/06/2026,PG&E WEB ONLINE,-52.25,ACH_DEBIT,2435.83,\r
DEBIT,11/02/2026,RENT PAYMENT - SEABRIGHT APTS,-725.00,ACH_DEBIT,2488.08,\r
CREDIT,11/01/2026,UCSC PAYROLL DIR DEP,712.03,ACH_CREDIT,3213.08,\r
CREDIT,10/15/2026,UCSC PAYROLL DIR DEP,691.16,ACH_CREDIT,2501.05,\r
CREDIT,10/12/2026,HANDSHAKE AI PAYMENT,221.23,ACH_CREDIT,1809.89,\r
DEBIT,10/10/2026,Zelle payment to Sam,-25.00,QUICKPAY_DEBIT,1588.66,\r
DEBIT,10/09/2026,ONLINE TRANSFER TO SAV ...4821,-100.00,ACCT_XFER,1613.66,\r
DEBIT,10/08/2026,CHASE CREDIT CRD AUTOPAY,-1014.48,ACH_DEBIT,1713.66,\r
DEBIT,10/06/2026,PG&E WEB ONLINE,-50.99,ACH_DEBIT,2728.14,\r
DEBIT,10/02/2026,RENT PAYMENT - SEABRIGHT APTS,-725.00,ACH_DEBIT,2779.13,\r
CREDIT,10/01/2026,UCSC PAYROLL DIR DEP,705.98,ACH_CREDIT,3504.13,\r
CREDIT,09/15/2026,UCSC PAYROLL DIR DEP,737.86,ACH_CREDIT,2798.15,\r
CREDIT,09/12/2026,HANDSHAKE AI PAYMENT,362.38,ACH_CREDIT,2060.29,\r
DEBIT,09/10/2026,Zelle payment to Sam,-25.00,QUICKPAY_DEBIT,1697.91,\r
DEBIT,09/09/2026,ONLINE TRANSFER TO SAV ...4821,-100.00,ACCT_XFER,1722.91,\r
DEBIT,09/06/2026,PG&E WEB ONLINE,-47.52,ACH_DEBIT,1822.91,\r
DEBIT,09/02/2026,RENT PAYMENT - SEABRIGHT APTS,-725.00,ACH_DEBIT,1870.43,\r
CREDIT,09/01/2026,UCSC PAYROLL DIR DEP,755.43,ACH_CREDIT,2595.43,\r
`,ge=`Transaction Date,Post Date,Description,Category,Type,Amount,Memo\r
12/18/2026,12/19/2026,TARGET 00012345,,Sale,-58.06,\r
12/18/2026,12/19/2026,STARBUCKS STORE 556,,Sale,-7.31,\r
12/15/2026,12/16/2026,STARBUCKS STORE 556,,Sale,-7.43,\r
12/14/2026,12/15/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-22.71,\r
12/14/2026,12/15/2026,BOBA GUYS SAN JOSE,,Sale,-8.94,\r
12/14/2026,12/15/2026,AMAZON MKTPL*AB12,,Sale,-33.68,\r
12/12/2026,12/13/2026,UBER   *TRIP,,Sale,-10.09,\r
12/12/2026,12/13/2026,STEAM GAMES,,Sale,-15.38,\r
12/12/2026,12/13/2026,STARBUCKS STORE 556,,Sale,-6.26,\r
12/12/2026,12/13/2026,NOB HILL FOODS #602 SAN JOSE CA,,Sale,-45.28,\r
12/12/2026,12/13/2026,MINT MOBILE,,Sale,-15.00,\r
12/11/2026,12/12/2026,DOORDASH*CHICK-FIL-A,,Sale,-26.51,\r
12/11/2026,12/12/2026,CHEVRON 0091234,,Sale,-40.79,\r
12/10/2026,12/11/2026,STARBUCKS STORE 556,,Sale,-5.49,\r
12/10/2026,12/11/2026,ORANGETHEORY FITNESS #88,,Sale,-59.00,\r
12/09/2026,12/10/2026,UBER   *TRIP,,Sale,-16.39,\r
12/09/2026,12/10/2026,TST* PHO HA NOI SAN JOSE,,Sale,-15.49,\r
12/09/2026,12/10/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-50.01,\r
12/09/2026,12/10/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-55.16,\r
12/09/2026,12/10/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-16.05,\r
12/09/2026,12/10/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-19.34,\r
12/09/2026,12/10/2026,CHIPOTLE 2231,,Sale,-13.94,\r
12/08/2026,12/09/2026,CVS/PHARMACY #9442,,Sale,-21.17,\r
12/07/2026,12/08/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-29.94,\r
12/07/2026,12/08/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-50.64,\r
12/04/2026,12/05/2026,STARBUCKS STORE 556,,Sale,-5.94,\r
12/04/2026,12/05/2026,NETFLIX.COM,,Sale,-15.49,\r
12/04/2026,12/05/2026,CHIPOTLE 2231,,Sale,-13.53,\r
12/04/2026,12/05/2026,BOBA GUYS SAN JOSE,,Sale,-8.06,\r
12/04/2026,12/05/2026,AMAZON MKTPL*AB12,,Sale,-32.19,\r
12/03/2026,12/04/2026,CHIPOTLE 2231,,Sale,-12.46,\r
12/02/2026,12/03/2026,SPOTIFY USA,,Sale,-11.99,\r
12/02/2026,12/03/2026,DOORDASH*CHICK-FIL-A,,Sale,-30.95,\r
12/01/2026,12/02/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-17.29,\r
12/01/2026,12/02/2026,LEETCODE PREMIUM,,Sale,-35.00,\r
12/01/2026,12/02/2026,CHEVRON 0091234,,Sale,-40.63,\r
11/30/2026,12/01/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-49.63,\r
11/29/2026,11/30/2026,BOBA GUYS SAN JOSE,,Sale,-7.55,\r
11/28/2026,11/29/2026,STEAM GAMES,,Sale,-21.76,\r
11/28/2026,11/29/2026,NETFLIX.COM,,Sale,-15.49,\r
11/26/2026,11/27/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-33.85,\r
11/26/2026,11/27/2026,CHIPOTLE 2231,,Sale,-11.85,\r
11/25/2026,11/26/2026,STARBUCKS STORE 556,,Sale,-7.56,\r
11/25/2026,11/26/2026,AMAZON MKTPL*AB12,,Sale,-67.42,\r
11/23/2026,11/24/2026,TST* PHO HA NOI SAN JOSE,,Sale,-13.42,\r
11/22/2026,11/23/2026,NOB HILL FOODS #602 SAN JOSE CA,,Sale,-30.63,\r
11/22/2026,11/23/2026,DOORDASH*CHICK-FIL-A,,Sale,-30.29,\r
11/18/2026,11/19/2026,UBER   *TRIP,,Sale,-16.87,\r
11/18/2026,11/19/2026,STARBUCKS STORE 556,,Sale,-8.72,\r
11/17/2026,11/18/2026,SPOTIFY USA,,Sale,-11.99,\r
11/16/2026,11/17/2026,TARGET 00012345,,Sale,-35.01,\r
11/15/2026,11/16/2026,CHIPOTLE 2231,,Sale,-13.86,\r
11/14/2026,11/15/2026,ORANGETHEORY FITNESS #88,,Sale,-59.00,\r
11/14/2026,11/15/2026,AMAZON MKTPL*AB12,,Return,24.99,\r
11/13/2026,11/14/2026,UBER   *TRIP,,Sale,-14.18,\r
11/13/2026,11/14/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-64.95,\r
11/11/2026,11/12/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-17.67,\r
11/10/2026,11/11/2026,CHEVRON 0091234,,Sale,-38.74,\r
11/10/2026,11/11/2026,AMAZON MKTPL*AB12,,Sale,-43.80,\r
11/07/2026,11/08/2026,STARBUCKS STORE 556,,Sale,-7.59,\r
11/07/2026,11/08/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-17.47,\r
11/06/2026,11/07/2026,STARBUCKS STORE 556,,Sale,-5.18,\r
11/06/2026,11/07/2026,CVS/PHARMACY #9442,,Sale,-13.98,\r
11/06/2026,11/07/2026,CHEVRON 0091234,,Sale,-40.27,\r
11/05/2026,11/06/2026,DOORDASH*CHICK-FIL-A,,Sale,-27.04,\r
11/05/2026,11/06/2026,BOBA GUYS SAN JOSE,,Sale,-6.48,\r
11/04/2026,11/05/2026,CHIPOTLE 2231,,Sale,-13.49,\r
11/03/2026,11/04/2026,MINT MOBILE,,Sale,-15.00,\r
11/02/2026,11/03/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-62.52,\r
11/02/2026,11/03/2026,STARBUCKS STORE 556,,Sale,-6.81,\r
11/01/2026,11/02/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-68.15,\r
11/01/2026,11/02/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-16.15,\r
10/31/2026,11/01/2026,STARBUCKS STORE 556,,Sale,-6.70,\r
10/30/2026,10/31/2026,TST* PHO HA NOI SAN JOSE,,Sale,-17.87,\r
10/30/2026,10/31/2026,STARBUCKS STORE 556,,Sale,-8.86,\r
10/30/2026,10/31/2026,BOBA GUYS SAN JOSE,,Sale,-6.04,\r
10/29/2026,10/30/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-43.09,\r
10/29/2026,10/30/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-41.88,\r
10/28/2026,10/29/2026,SPOTIFY USA,,Sale,-11.99,\r
10/27/2026,10/28/2026,UBER   *TRIP,,Sale,-10.58,\r
10/26/2026,10/27/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-54.11,\r
10/25/2026,10/26/2026,CHIPOTLE 2231,,Sale,-15.13,\r
10/24/2026,10/25/2026,STARBUCKS STORE 556,,Sale,-6.92,\r
10/23/2026,10/24/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-46.55,\r
10/23/2026,10/24/2026,STARBUCKS STORE 556,,Sale,-8.14,\r
10/22/2026,10/23/2026,AMAZON MKTPL*AB12,,Sale,-63.52,\r
10/19/2026,10/20/2026,UBER   *TRIP,,Sale,-19.39,\r
10/19/2026,10/20/2026,TARGET 00012345,,Sale,-40.84,\r
10/18/2026,10/19/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-19.31,\r
10/17/2026,10/18/2026,STARBUCKS STORE 556,,Sale,-6.04,\r
10/17/2026,10/18/2026,ORANGETHEORY FITNESS #88,,Sale,-59.00,\r
10/17/2026,10/18/2026,NOB HILL FOODS #602 SAN JOSE CA,,Sale,-52.44,\r
10/16/2026,10/17/2026,CHIPOTLE 2231,,Sale,-13.33,\r
10/14/2026,10/15/2026,BOBA GUYS SAN JOSE,,Sale,-6.44,\r
10/12/2026,10/13/2026,DOORDASH*CHICK-FIL-A,,Sale,-19.35,\r
10/12/2026,10/13/2026,AMAZON MKTPL*AB12,,Sale,-22.52,\r
10/10/2026,10/11/2026,CVS/PHARMACY #9442,,Sale,-16.63,\r
10/09/2026,10/10/2026,DOORDASH*CHICK-FIL-A,,Sale,-30.65,\r
10/08/2026,10/09/2026,CHEVRON 0091234,,Sale,-37.42,\r
10/07/2026,10/08/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-38.25,\r
10/07/2026,10/08/2026,CHIPOTLE 2231,,Sale,-12.30,\r
10/06/2026,10/07/2026,STEAM GAMES,,Sale,-28.38,\r
10/05/2026,10/06/2026,NETFLIX.COM,,Sale,-15.49,\r
10/05/2026,10/06/2026,MINT MOBILE,,Sale,-15.00,\r
10/02/2026,10/03/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-20.65,\r
10/02/2026,10/03/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-21.74,\r
10/02/2026,10/03/2026,CHEVRON 0091234,,Sale,-50.04,\r
09/30/2026,10/01/2026,TST* PHO HA NOI SAN JOSE,,Sale,-15.14,\r
09/30/2026,10/01/2026,AMAZON MKTPL*AB12,,Sale,-78.79,\r
09/29/2026,09/30/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-52.05,\r
09/29/2026,09/30/2026,BOBA GUYS SAN JOSE,,Sale,-7.76,\r
09/28/2026,09/29/2026,DOORDASH*CHICK-FIL-A,,Sale,-27.95,\r
09/27/2026,09/28/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-47.87,\r
09/26/2026,09/27/2026,UBER   *TRIP,,Sale,-23.25,\r
09/26/2026,09/27/2026,SAFEWAY #1711 SANTA CRUZ CA,,Sale,-40.77,\r
09/25/2026,09/26/2026,NOB HILL FOODS #602 SAN JOSE CA,,Sale,-47.06,\r
09/24/2026,09/25/2026,STARBUCKS STORE 556,,Sale,-7.05,\r
09/23/2026,09/24/2026,SPOTIFY USA,,Sale,-11.99,\r
09/23/2026,09/24/2026,NETFLIX.COM,,Sale,-15.49,\r
09/22/2026,09/23/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-17.92,\r
09/21/2026,09/22/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-63.70,\r
09/19/2026,09/20/2026,DOORDASH*CHICK-FIL-A,,Sale,-22.33,\r
09/17/2026,09/18/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-67.81,\r
09/17/2026,09/18/2026,CHEVRON 0091234,,Sale,-40.17,\r
09/17/2026,09/18/2026,AMAZON MKTPL*AB12,,Sale,-47.22,\r
09/16/2026,09/17/2026,STEAM GAMES,,Sale,-22.86,\r
09/16/2026,09/17/2026,MINT MOBILE,,Sale,-15.00,\r
09/16/2026,09/17/2026,CHEVRON 0091234,,Sale,-42.96,\r
09/14/2026,09/15/2026,BOBA GUYS SAN JOSE,,Sale,-6.27,\r
09/11/2026,09/12/2026,SQ *HABIBI GRILL SANTA CRUZ CA,,Sale,-15.68,\r
09/10/2026,09/11/2026,STARBUCKS STORE 556,,Sale,-6.15,\r
09/09/2026,09/10/2026,CVS/PHARMACY #9442,,Sale,-17.52,\r
09/08/2026,09/09/2026,TARGET 00012345,,Sale,-49.46,\r
09/05/2026,09/06/2026,STARBUCKS STORE 556,,Sale,-8.51,\r
09/04/2026,09/05/2026,UBER   *TRIP,,Sale,-17.08,\r
09/04/2026,09/05/2026,TRADER JOE'S #123 SANTA CRUZ CA,,Sale,-64.79,\r
09/04/2026,09/05/2026,ORANGETHEORY FITNESS #88,,Sale,-59.00,\r
09/04/2026,09/05/2026,CHIPOTLE 2231,,Sale,-12.44,\r
09/04/2026,09/05/2026,CHIPOTLE 2231,,Sale,-13.25,\r
09/03/2026,09/04/2026,STARBUCKS STORE 556,,Sale,-7.23,\r
09/03/2026,09/04/2026,STARBUCKS STORE 556,,Sale,-7.89,\r
09/01/2026,09/02/2026,CHIPOTLE 2231,,Sale,-14.07,\r
10/08/2026,10/08/2026,AUTOMATIC PAYMENT - THANK,,Payment,1014.48,\r
11/08/2026,11/08/2026,AUTOMATIC PAYMENT - THANK,,Payment,886.59,\r
12/08/2026,12/08/2026,AUTOMATIC PAYMENT - THANK,,Payment,889.38,\r
`,P="ledgermind-demo-v1",O=()=>new Date().toISOString().slice(0,10),I=t=>Math.round(t*100)/100;let M=null;async function x(){return M??(M=await fetch(ae).then(t=>t.json())),M}let S=null;function E(){try{localStorage.setItem(P,JSON.stringify(S))}catch{}}function pe(){try{return JSON.parse(localStorage.getItem(P))}catch{return null}}const d=()=>String(S.nextId++);function W(t,e){let n=0;for(const r of e){const a=`${r.date}|${r.description}|${r.amount}|${r.bank}`;S.transactions.some(s=>s.fingerprint===a)||(S.transactions.push({id:d(),date:r.date,description:r.description,amount:r.amount,category:r.category,categorySource:r.category_source,bank:r.bank,fingerprint:a,format:t}),n++)}return{format:t,parsed:e.length,added:n,duplicates:e.length-n}}async function he(){S={transactions:[],budgets:[],accounts:[],nextId:1};const t=await x();for(const c of[Ie,ge]){const[l,A]=v(c);W(l,J(A,t))}for(const[c,l]of[["Dining",150],["Groceries",300],["Shopping",120],["Subscriptions",40]])S.budgets.push({id:d(),category:c,monthlyLimit:l,alertAt:.8});const e=[...new Set(S.transactions.map(c=>c.date.slice(0,7)))].sort(),n={id:d(),name:"Chase Total Checking",type:"asset",kind:"checking",balances:[]},r={id:d(),name:"Chase Savings",type:"asset",kind:"savings",balances:[]},a={id:d(),name:"Roth IRA",type:"asset",kind:"investment",balances:[]},s={id:d(),name:"Chase Freedom card",type:"liability",kind:"credit_card",balances:[]};let i=1840,o=500;e.forEach((c,l)=>{const A=c===O().slice(0,7)?O():U.lastDayOfMonth(c),C=S.transactions.filter(u=>u.date.slice(0,7)===c);i+=C.filter(F).reduce((u,B)=>u+B.amount,0),o+=100;const f=-C.filter(u=>!F(u)&&u.description!=="AUTOMATIC PAYMENT - THANK").reduce((u,B)=>u+B.amount,0);n.balances.push({date:A,amount:I(i)}),r.balances.push({date:A,amount:I(o)}),a.balances.push({date:A,amount:I(1200+150*l+[0,-40,65,110][l%4])}),s.balances.push({date:A,amount:I(f)})}),S.accounts.push(n,r,a,s),E()}const F=t=>t.format==="chase_checking";async function z(){S||(S=pe(),(!S||!Array.isArray(S.transactions))&&await he())}async function Be(){S=null;try{localStorage.removeItem(P)}catch{}await z()}class T extends Error{constructor(e,n){super(n),this.status=e}}const h=t=>{const{start:e,end:n}=p.monthRange(t),r=e.toISOString().slice(0,10),a=n.toISOString().slice(0,10);return s=>s.date>=r&&s.date<a},Ne=t=>t.map(e=>({...e,_id:e.id})),y=t=>p.budgetStatus(S.budgets.map(e=>({...e,_id:e.id})).sort((e,n)=>e.category.localeCompare(n.category)),p.summarize(S.transactions.filter(h(t))).categories),Y=t=>({id:t.id,date:t.date,description:t.description,amount:t.amount,category:t.category,categorySource:t.categorySource,bank:t.bank});async function De(t,e,n,r,a){const s=n.get("month")||O().slice(0,7);let i;if(e==="/auth/me")return{user:{id:"demo",name:"Demo student",email:"demo@ledgermind.app"}};if(e==="/transactions/upload"&&t==="POST"){const o=a==null?void 0:a.get("file");if(!o)throw new T(400,'Attach a CSV file in the "file" field');if(o.size>5*1024*1024)throw new T(413,"File too large (max 5 MB)");const c=await o.arrayBuffer();let l;try{l=new TextDecoder("utf-8",{fatal:!0}).decode(c).replace(/^\uFEFF/,"")}catch{l=new TextDecoder("latin1").decode(c)}let A,C;try{[A,C]=v(l,a.get("format")||null)}catch(u){throw new T(422,u instanceof R?u.message:`Could not read a row: ${u.message}`)}const f=W(A,J(C,await x()));return E(),f}if(e==="/transactions/summary")return{month:s,...p.summarize(Ne(S.transactions.filter(h(s))))};if(e==="/transactions/months")return{months:[...new Set(S.transactions.map(o=>o.date.slice(0,7)))].sort().reverse()};if(e==="/transactions"&&t==="GET"){let o=S.transactions;return n.get("month")&&(o=o.filter(h(n.get("month")))),n.get("category")&&(o=o.filter(c=>c.category===n.get("category"))),{transactions:[...o].sort((c,l)=>l.date.localeCompare(c.date)||Number(l.id)-Number(c.id)).slice(0,1e3).map(Y)}}if(i=e.match(/^\/transactions\/([^/]+)$/)){const o=S.transactions.find(c=>c.id===i[1]);if(!o)throw new T(404,"Transaction not found");if(t==="PATCH"){if(!(r!=null&&r.category))throw new T(400,"category is required");return Object.assign(o,{category:r.category,categorySource:"user"}),E(),{transaction:Y(o)}}if(t==="DELETE")return S.transactions=S.transactions.filter(c=>c!==o),E(),null}if(e==="/budgets"&&t==="GET")return{month:s,budgets:y(s)};if(e==="/budgets"&&t==="PUT"){const{category:o,monthlyLimit:c}=r||{};if(!o||!(Number(c)>=0))throw new T(400,"category and a non-negative monthlyLimit are required");let l=S.budgets.find(A=>A.category===o);return l||S.budgets.push(l={id:d(),category:o,alertAt:.8}),l.monthlyLimit=Number(c),E(),{budget:l}}if((i=e.match(/^\/budgets\/([^/]+)$/))&&t==="DELETE")return S.budgets=S.budgets.filter(o=>o.id!==i[1]),E(),null;if(e==="/budgets/alerts")return{month:s,alerts:y(s).filter(o=>o.level!=="ok").map(o=>({...o,message:o.level==="over"?`You're over your ${o.category} budget: $${o.spent.toFixed(2)} of $${o.monthlyLimit.toFixed(2)}.`:`You've used ${o.percent}% of your ${o.category} budget.`}))};if(e==="/insights"){const o=p.summarize(S.transactions.filter(h(s)));return o.categories.length?{month:s,...re.fallbackInsights(o,y(s))}:{month:s,headline:"No spending yet",insights:[{title:"Upload a statement",detail:"Upload a CSV from Chase, Bank of America or Wells Fargo to get insights."}],source:"rules"}}if(e==="/networth"&&t==="GET")return U.netWorthReport(S.accounts,O());if(e==="/networth/accounts"&&t==="POST"){const{name:o,type:c,kind:l}=r||{},A=Number(r==null?void 0:r.balance),C=(r==null?void 0:r.date)||O();if(!o||!["asset","liability"].includes(c))throw new T(400,'name and type ("asset" or "liability") are required');if(!Number.isFinite(A)||A<0)throw new T(400,"balance must be a number of 0 or more");const f={id:d(),name:o,type:c,kind:l||"other",balances:[{date:C,amount:I(A)}]};return S.accounts.push(f),E(),{account:{id:f.id,name:o,type:c,kind:f.kind}}}if((i=e.match(/^\/networth\/accounts\/([^/]+)\/balances$/))&&t==="POST"){const o=S.accounts.find(l=>l.id===i[1]);if(!o)throw new T(404,"Account not found");const c=Number(r==null?void 0:r.amount);if(!Number.isFinite(c)||c<0)throw new T(400,"balance must be a number of 0 or more");return o.balances=U.upsertBalance(o.balances,r.date||O(),c),E(),{ok:!0}}if((i=e.match(/^\/networth\/accounts\/([^/]+)$/))&&t==="DELETE")return S.accounts=S.accounts.filter(o=>o.id!==i[1]),E(),null;throw new T(404,"Not found")}async function He(t,{method:e="GET",body:n,form:r}={}){await z();const a=new URL(t,"http://demo");try{return await De(e,a.pathname,a.searchParams,n,r)}catch(s){throw s instanceof T?new Error(s.message):s}}export{He as demoApi,Be as resetDemo};
