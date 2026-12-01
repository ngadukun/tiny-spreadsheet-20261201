import fs from'node:fs';
const E=e=>({e}),Y=E('#VALUE!'),NA=E('#N/A'),RE=E('#REF!'),NM=E('#NUM!'),DV=E('#DIV/0!'),TH=e=>{throw e},U=Math.trunc,D0=Date.UTC(1899,11,30),
NS=s=>{s=s.trim();let d=1,n;if(s.endsWith('%')){d=100;s=s.slice(0,-1)}n=Number(s);return s&&n==n?n/d:TH(Y)},
N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:typeof v=='string'?NS(v):TH(Y),
T=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='number'?String(+v.toPrecision(15)):TH(Y),
B=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?false:typeof v=='string'?(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:TH(Y):TH(Y),
Z=v=>typeof v=='number'?0:typeof v=='string'?'':false,
CK=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0],
C=(a,b)=>{if(a==null)a=Z(b);if(b==null)b=Z(a);a=CK(a);b=CK(b);return a[0]-b[0]||(a[1]<b[1]?-1:a[1]>b[1]?1:0)},
RG=(a,b)=>{let p=a.charCodeAt(0),q=b.charCodeAt(0),u=+a.slice(1),v=+b.slice(1),c=Math.min(p,q),d=Math.max(p,q),e=Math.min(u,v),f=Math.max(u,v),o=[];for(let r=e;r<=f;r++)for(let j=c;j<=d;j++)o.push(String.fromCharCode(j)+r);return{r:o,w:d-c+1,h:f-e+1}},
RF=n=>{let o=[];if(!Array.isArray(n))return o;if(n[0]=='R')return[n[1]];if(n[0]=='G')return RG(n[1],n[2]).r;for(let i=1;i<n.length;i++)o.push(...RF(n[i]));return o},
K=s=>{let t=[],m,x=/\s+|(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?\w\$?\d+)|(\w+)|(<=|>=|<>|.)/g;while(m=x.exec(s)){if(m[1])t.push([0,+m[1]]);else if(m[0][0]=='"')t.push([1,m[2].replace(/""/g,'"')]);else if(m[3])t.push([2,m[3].replace(/\$/g,'').toUpperCase()]);else if(m[4])t.push([3,m[4].toUpperCase()]);else if(m[5])t.push(m[5])}return t},
P=t=>{let p=0;const k=()=>t[p],n=()=>t[p++],
BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
ex=m=>{let l=un();for(;;){let o=k();if(o=='%'){n();l=['%',l];continue}let b=BP[o];if(!(b>=m))return l;n();l=[o,l,ex(b+1)]}},
un=()=>{let z=k();if(z=='-'||z=='+'){n();let v=un();return z=='-'?['N',v]:v}return pr()},
pr=()=>{let z=n();if(z=='('){let v=ex(0);n();return v}if(!Array.isArray(z))return['E','#NAME?'];if(z[0]<2)return z[0]?['s',z[1]]:['n',z[1]];if(z[0]==2){if(k()==':'){n();let q=n();return['G',z[1],q[1]]}return['R',z[1]]}if(k()=='('){n();let A=[];while(k()!=')'){A.push(ex(0));if(k()==',')n()}n();return['F',z[1],...A]}if(z[1]=='TRUE'||z[1]=='FALSE')return['b',z[1]=='TRUE'];return['E','#NAME?']};
return ex(0)};
function WB(L){
L.pop();let M={},F=[];
for(let l of L){let[r,x]=l.split('\t');
if(x[0]=='='){M[r]=P(K(x.slice(1)));F.push(r)}else M[r]=x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x}
let CY={},V={};
for(let r of F){let s={[r]:1},q=[r];while(q.length){let x=q.pop();for(let y of RF(M[x]).filter(z=>Array.isArray(M[z]))){if(y==r){CY[r]=1;q=[];break}if(!s[y]){s[y]=1;q.push(y)}}}}
const CV=r=>{let v=V[r];if(v!==undefined)return v&&v.e?TH(v):v;let c=M[r];if(c===undefined)return null;if(!Array.isArray(c))return c;if(CY[r])throw V[r]=E('#CIRC!');try{v=EV(c)}catch(e){throw V[r]=e}if(v&&v.r)throw V[r]=Y;V[r]=v;return v},
IR=n=>n[0]=='R'||n[0]=='G',
CL=n=>n[0]=='R'?[n[1]]:EV(n).r,
R2=n=>n[0]=='R'?{r:[n[1]],w:1,h:1}:EV(n),
LK=(v,s,t,w)=>{let l=-1;for(let i=0;i*w<s.length;i++){let c;try{c=CV(s[i*w])}catch(e){continue}if(c==null||typeof c!=typeof v)continue;let d=C(c,v);if(t==0){if(!d)return i}else{if(t==1?d>0:d<0)break;l=i}}return t==0?-1:l},
FN=(f,A)=>{const AC=(n,m)=>{if(A.length<n||A.length>(m||99))TH(Y)};
if('SUM AVERAGE MIN MAX'.includes(f)){AC(1);let s=0,c=0,mn=1/0,mx=-1/0;const AD=v=>{if(typeof v=='number'){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v}};
for(let a of A){if(IR(a)){for(let r of CL(a))AD(CV(r))}else AD(N(EV(a)))}
if(f=='SUM'){if(!isFinite(s))TH(NM);return s}
if(f=='AVERAGE'){if(!c)TH(DV);if(!isFinite(s))TH(NM);return s/c}
return c?f=='MIN'?mn:mx:0}
if(f=='COUNT'){AC(1);let c=0;
for(let a of A){if(IR(a)){for(let r of CL(a)){let v=null;try{v=CV(r)}catch(e){}if(typeof v=='number')c++}}else{let v=null;try{v=EV(a)}catch(e){}if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string')try{N(v);c++}catch(e){}}}
return c}
if(f=='IF'){AC(2,3);return EV(B(EV(A[0]))?A[1]:A[2]||['b',false])}
if(f=='VLOOKUP'){AC(3,4);let v=EV(A[0]);if(v==null)TH(NA);if(!IR(A[1]))TH(Y);let t=R2(A[1]),c=U(N(EV(A[2]))),p=A[3]?B(EV(A[3])):true;if(c<1)TH(Y);if(c>t.w)TH(RE);let i=LK(v,t.r,p?1:0,t.w);if(i<0)TH(NA);return CV(t.r[i*t.w+c-1])}
if(f=='INDEX'){AC(2,3);if(!IR(A[0]))TH(Y);let t=R2(A[0]),r,c;if(A.length==2){if(t.h==1&&t.w>1){r=1;c=EV(A[1])}else{r=EV(A[1]);c=1}}else{r=EV(A[1]);c=EV(A[2])}r=U(N(r));c=U(N(c));if(r<1||c<1)TH(Y);if(r>t.h||c>t.w)TH(RE);return CV(t.r[(r-1)*t.w+c-1])}
if(f=='MATCH'){AC(2,3);let v=EV(A[0]);if(v==null)TH(NA);if(!IR(A[1]))TH(Y);let t=R2(A[1]),y=1;if(A[2])y=Math.sign(U(N(EV(A[2]))));if(t.h>1&&t.w>1)TH(NA);let i=LK(v,t.r,y,1);if(i<0)TH(NA);return i+1}
if(f=='CONCAT'){AC(1);let o='';for(let a of A){if(IR(a)){for(let r of CL(a))o+=T(CV(r))}else o+=T(EV(a))}return o}
if(f=='LEFT'||f=='RIGHT'){AC(1,2);let s=T(EV(A[0])),n=1;if(A[1])n=U(N(EV(A[1])));if(n<0)TH(Y);return f=='LEFT'?s.slice(0,n):n?s.slice(-n):''}
if(f=='LEN'){AC(1,1);return T(EV(A[0])).length}
if(f=='DATE'){AC(3,3);let y=U(N(EV(A[0]))),m=U(N(EV(A[1]))),d=U(N(EV(A[2])));if(y<1900||y>9999)TH(NM);let s=Math.round((Date.UTC(y,m-1,d)-D0)/864e5);if(!isFinite(s)||s<61||s>2958465)TH(NM);return s}
if('YEAR MONTH DAY'.includes(f)){AC(1,1);let s=Math.floor(N(EV(A[0])));if(s<61||s>2958465)TH(NM);let d=new Date(D0+s*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
TH(E('#NAME?'))},
EV=n=>{
switch(n[0]){
case 'n':case 's':case 'b':return n[1];
case 'E':TH(E(n[1]));
case 'R':return CV(n[1]);
case 'G':return RG(n[1],n[2]);
case 'N':return -N(EV(n[1]));
case '%':return N(EV(n[1]))/100;
case '&':return T(EV(n[1]))+T(EV(n[2]));
case '=':case '<>':case '<':case '>':case '<=':case '>=':{let a=EV(n[1]),b=EV(n[2]);if(a&&a.r||b&&b.r)TH(Y);let d=C(a,b),o=n[0];return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
case 'F':return FN(n[1],n.slice(2));
default:{let a=N(EV(n[1])),b=N(EV(n[2])),o=n[0],r;if(o=='+')r=a+b;else if(o=='-')r=a-b;else if(o=='*')r=a*b;else if(o=='/'){if(b==0)TH(DV);r=a/b}else{if(a==0&&b==0)TH(NM);if(a==0&&b<0)TH(DV);r=Math.pow(a,b);if(isNaN(r))TH(NM)}if(!isFinite(r))TH(NM);return r}}};
return F.map(r=>{let v;try{v=CV(r)}catch(e){v=e}return r+'\t'+(v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e)+'\n'}).join('')}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(let id of fs.readdirSync(I).sort()){let L=fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n');fs.mkdirSync(`${O}/${id}`,{recursive:true});fs.writeFileSync(`${O}/${id}/values.txt`,WB(L))}
