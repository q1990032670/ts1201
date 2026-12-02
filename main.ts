import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P=s=>{
let t=[],m,i=0;
R.lastIndex=0;
while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3]]:m[4]?[3,m[4]]:[4,m[5]]);
const o=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const cc=s=>[s.charCodeAt(0)-64,+s.replace(/\D/g,'')];
const pr=()=>{
const x=t[i++];
if(x[0]==0)return x;
if(x[0]==2){const q=x[1].match(/[A-Z]\$?\d+/g),a=cc(q[0]),b=q[1]?cc(q[1]):a;return q[1]?[2,a[0],a[1],b[0],b[1]]:[1,a[0],a[1]]}
if(x[0]==3){
if(o('(')){i++;const g=[];if(!o(')')){g.push(cm());while(o(',')){i++;g.push(cm())}}i++;return[7,x[1],g]}
return x[1]=='TRUE'||x[1]=='FALSE'?[0,x[1]=='TRUE']:[3,x[1]]}
const e=cm();i++;return e};
const un=()=>o('-')||o('+')?[4,t[i++][1],un()]:pr();
const pc=()=>{let a=un();while(o('%')){i++;a=[6,'/',a,[0,100]]}return a};
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const pe=d=>{let a=d==5?pc():pe(d+1);while(d<5&&LV[d].some(o)){const p=t[i++][1];a=[6,p,a,pe(d+1)]}return a};
const cm=()=>pe(0);
return cm()};
const W=text=>{
const M=[];
for(const l of text.trim().split('\n')){
const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1);
if(s[0]=='=')M[r*32+c]={a:P(s.slice(1)),c,r,f};
else M[r*32+c]={v:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,c,r}}
const F=M.filter(x=>x&&'a'in x);
const[V,D,J,K,U,G,Z]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(e=>({e}));
const X=v=>v!==null&&typeof v=='object'&&'e'in v;
const fin=x=>isFinite(x)?x:U;
const TN=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/;
const cv=(v,k)=>{
if(X(v))return v;
if(k==0){
if(typeof v=='number')return v;
if(v===null)return 0;
if(typeof v=='boolean')return v?1:0;
const m=TN.exec(v);
return m===null?V:m[2]=='%'?+m[1]/100:+m[1]}
if(k==1){
if(typeof v=='string')return v;
if(v===null)return '';
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return v===0?'0':String(+v.toPrecision(15))}
if(typeof v=='boolean')return v;
if(v===null)return false;
if(typeof v=='number')return v!==0;
return v=='TRUE'?true:v=='FALSE'?false:V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const ord=(a,b)=>{
a=z(a,b);b=z(b,a);
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
a=+a;b=+b;
return a<b?-1:a>b?1:0};
const gv=(c,r)=>{
const x=M[r*32+c];
if(!x)return null;
if(!('a'in x))return x.v;
if(x.s)return G;
if(x.v!==undefined)return x.v;
x.s=1;x.v=ev(x.a);x.s=0;
if(x.v===null)x.v=0;
return x.v};
const rc=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const nums=a=>{
const o=[];
for(const n of a){
const q=rc(n);
if(q){for(const v of cs(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}
else{const v=cv(ev(n),0);if(X(v))return v;o.push(v)}}
return o};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||X(x)||rk(x)!=rk(v))continue;
const o=ord(x,v);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break}
return f};
const wh=v=>X(v)?v:Math.trunc(v);
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
const EP=-2209161600000;
const part=(a,k)=>{
if(!ct(a,1,1))return V;
let n=cv(ev(a[0]),0);
if(X(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return U;
const t=new Date(EP+n*864e5);
return k==0?t.getUTCFullYear():k==1?t.getUTCMonth()+1:t.getUTCDate()};
const vq=a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return K;const q=rc(a[1]);if(!q)return V;return[v,q]};
const side=(a,l)=>{
if(!ct(a,1,2))return V;
const t=cv(ev(a[0]),1);
if(X(t))return t;
const n=a.length==2?wh(cv(ev(a[1]),0)):1;
if(X(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n==0?'':t.slice(-n)};
const ex=(a,h)=>{const x=nums(a);if(X(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const H={
SUM:a=>{const x=nums(a);return X(x)?x:fin(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nums(a);if(X(x))return x;return x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){n+=cs(q).filter(v=>typeof v=='number').length;continue}const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!X(cv(v,0)))?1:0}return n},
IF:a=>{if(!ct(a,2,3))return V;const c=cv(ev(a[0]),2);if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{
if(!ct(a,3,4))return V;
const w=vq(a);
if(X(w))return w;
const v=w[0],q=w[1];
const c=wh(cv(ev(a[2]),0));
if(X(c))return c;
const p=a.length==4?cv(ev(a[3]),2):true;
if(X(p))return p;
if(c<1)return V;
if(c>q[2]-q[0]+1)return J;
const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);
return k<0?K:gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{
if(!ct(a,2,3))return V;
const q=rc(a[0]);
if(!q)return V;
let r=wh(cv(ev(a[1]),0));
if(X(r))return r;
let c=1;
if(a.length==3){c=wh(cv(ev(a[2]),0));if(X(c))return c}
else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return J;
return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{
if(!ct(a,2,3))return V;
const w=vq(a);
if(X(w))return w;
const v=w[0],q=w[1];
let t=1;
if(a.length==3){t=wh(cv(ev(a[2]),0));if(X(t))return t;t=Math.sign(t)}
if(q[1]!=q[3]&&q[0]!=q[2])return K;
const k=lk(v,cs(q),t);
return k<0?K:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cs(q):[ev(n)]){const t=cv(v,1);if(X(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(!ct(a,1,1))return V;const t=cv(ev(a[0]),1);return X(t)?t:t.length},
DATE:a=>{
if(!ct(a,3,3))return V;
const p=[];
for(const n of a){const x=wh(cv(ev(n),0));if(X(x))return x;p.push(x)}
const y=p[0],m=p[1],d=p[2];
if(y<1900||y>9999)return U;
const s=(Date.UTC(y,m-1,d)-EP)/864e5;
return s<61||s>2958465?U:s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
const bn=(o,a,b)=>{
if(o=='&'){const s=cv(a,1);if(X(s))return s;const t=cv(b,1);return X(t)?t:s+t}
if(o>='0'&&o<'^'){
if(X(a))return a;
if(X(b))return b;
const r=ord(a,b);
return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=cv(a,0);
if(X(x))return x;
const y=cv(b,0);
if(X(y))return y;
if(o=='+'||o=='-'||o=='*')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?D:fin(x/y);
if(x==0&&y==0)return U;
if(x==0&&y<0)return D;
const p=Math.pow(x,y);
return Number.isNaN(p)?U:fin(p)};
const ev=n=>{
switch(n[0]){
case 0:return n[1];
case 1:return gv(n[1],n[2]);
case 2:return V;
case 3:return Z;
case 4:return n[1]=='+'?ev(n[2]):bn('-',0,ev(n[2]));
case 7:{const f=H[n[1]];return f?f(n[2]):Z}
default:return bn(n[1],ev(n[2]),ev(n[3]))}};
const fv=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v==0?0:v);
return F.map(x=>x.f+'\t'+fv(gv(x.c,x.r))+'\n').join('')};
for(const id of f.readdirSync(I)){
f.mkdirSync(O+'/'+id,{recursive:true});
f.writeFileSync(O+'/'+id+'/values.txt',W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
