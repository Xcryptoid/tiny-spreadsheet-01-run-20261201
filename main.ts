import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const ie=v=>typeof v==='string'&&v[0]==='#';
const fi=x=>Number.isFinite(x)?x:'#NUM!';
const fl=Math.floor,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(src){const ts=[];let m;TR.lastIndex=0;for(let p=0;p<src.length;){TR.lastIndex=p;m=TR.exec(src);if(!m)break;p=TR.lastIndex;if(m[1]!==undefined)ts.push(['l',+m[1]]);else if(m[2]!==undefined)ts.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)ts.push(['r',m[3].replaceAll('$','')]);else if(m[4]!==undefined)ts.push(['w',m[4].toUpperCase()]);else ts.push(['o',m[5]]);}
let i=0;const op=v=>ts[i]?.[0]==='o'&&ts[i][1]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]?.[0]==='o'&&ops.includes(ts[i][1])){const o=ts[i++][1];a=['b',o,a,nx()];}return a;};
const prim=()=>{const t=ts[i++];if(t[0]==='l')return t;if(t[0]==='r'){const[p,q]=t[1].split(':');const A=at(p);if(q===undefined)return['r',...A];const B=at(q);return['g',...A,...B];}if(t[0]==='w'){if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp());}}i++;return['f',t[1],a];}const w=t[1];if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['x',w];}const e=cmp();i++;return e;};
const un=()=>(op('-')||op('+')?['u',ts[i++][1],un()]:prim());
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;};
const pw=bin(pc,'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cc=bin(sm,'&'),cmp=bin(cc,['=','<>','<','>','<=','>=']);
return cmp();}
const co=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:+s!==+s?s:+s;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function run(text){const m=new Map();for(const line of text.split('\n')){if(!line)continue;const t=line.indexOf('\t'),c=line.charCodeAt(0)-64,r=+line.slice(1,t),f=line[t+1]==='=';m.set(r*32+c,{f,ast:f?parse(line.slice(t+2)):null,v:f?undefined:co(line.slice(t+1))});}
const vl=(c,r)=>{const x=m.get(r*32+c);if(x==undefined)return null;if(!x.f)return x.v;if(x.v!=undefined)return x.v;if(x.b)return'#CIRC!';x.b=1;const v=Y(x.ast);x.b=0;return x.v=v===null?0:v;};
const N=v=>typeof v==='number'?v:v===null?0:ie(v)?v:typeof v==='boolean'?(v?1:0):(q=>q==null?'#VALUE!':q[2]==='%'?+q[1]/100:+q[1])(NT.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:ie(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:'#VALUE!')(v.toUpperCase());
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
// Blank is typeless: it borrows the type of the value it meets,
// so blank = 0 is true but blank = "" is false.
const ord=(a,b)=>{a=a??0;b=b??0;const ra=R(a),rb=R(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}return Math.sign(+a-b);};
const G=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const L=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){if(m.get(r*32+c)?.b)return['#CIRC!'];o.push(vl(c,r));}return o;};
const U=args=>{const o=[];for(const a of args){const q=G(a);if(q!==null){for(const v of L(q)){if(ie(v))return v;if(typeof v==='number')o.push(v);}}else{const v=N(Y(a));if(ie(v))return v;o.push(v);}}return o;};
const ag=(a,f)=>{const x=U(a);if(ie(x))return x;let s=x.length?x[0]:0;for(let k=1;k<x.length;k++)s=f(s,x[k]);return s;};
const W=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const o=ord(l[k],v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const H=v=>ie(v)?v:Math.trunc(v);
function sd(a,left){const t=T(Y(a[0]));if(ie(t))return t;const n=a.length===2?H(N(Y(a[1]))):1;if(ie(n))return n;if(n<0)return'#VALUE!';return left?t.slice(0,n):n?t.slice(-n):'';}
function pt(a,k){let n=N(Y(a[0]));if(ie(n))return n;n=fl(n);if(n<61||n>2958465)return'#NUM!';const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
const F={SUM:a=>{const x=ag(a,(s,v)=>s+v);return ie(x)?x:fi(x);},AVERAGE:a=>{const x=U(a);if(ie(x))return x;if(!x.length)return'#DIV/0!';let s=0;for(const v of x)s+=v;return fi(s/x.length);},MIN:a=>ag(a,(s,v)=>v<s?v:s),MAX:a=>ag(a,(s,v)=>v>s?v:s),COUNT:a=>{let n=0;for(const x of a){const q=G(x);if(q!==null){for(const v of L(q))if(typeof v==='number')n++;}else{const v=Y(x);if(v!==null&&!ie(N(v)))n++;}}return n;},IF:a=>{const c=B(Y(a[0]));if(ie(c))return c;return c?Y(a[1]):a.length===3?Y(a[2]):false;},VLOOKUP:a=>{const v=Y(a[0]);if(ie(v))return v;if(v===null)return'#N/A';const q=G(a[1]),col=H(N(Y(a[2])));if(ie(col))return col;const ap=a.length===4?B(Y(a[3])):true;if(ie(ap))return ap;if(col<1)return'#VALUE!';if(col>q[3]-q[1]+1)return'#REF!';const k=W(v,L(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?'#N/A':vl(q[1]+col-1,q[2]+k);},INDEX:a=>{const q=G(a[0]);let row=H(N(Y(a[1])));if(ie(row))return row;let col=1;if(a.length===3){col=H(N(Y(a[2])));if(ie(col))return col;}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return'#VALUE!';if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return'#REF!';return vl(q[1]+col-1,q[2]+row-1);},MATCH:a=>{const v=Y(a[0]);if(ie(v))return v;if(v===null)return'#N/A';const q=G(a[1]);let t=1;if(a.length===3){t=H(N(Y(a[2])));if(ie(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return'#N/A';const k=W(v,L(q),t);return k<0?'#N/A':k+1;},CONCAT:a=>{let s='';for(const x of a){const q=G(x);for(const v of q!==null?L(q):[Y(x)]){const t=T(v);if(ie(t))return t;s+=t;}}return s;},LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:a=>{const t=T(Y(a[0]));return ie(t)?t:t.length;},DATE:a=>{const p=[];for(const x of a){const v=H(N(Y(x)));if(ie(v))return v;p.push(v);}const y=p[0],mo=p[1],d=p[2];if(y<1900||y>9999)return'#NUM!';const s=fl(Date.UTC(y,mo-1,d)/864e5)+25569;return s<61||s>2958465?'#NUM!':s;},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function Y(n){switch(n[0]){case'l':return n[1];case'r':return vl(n[1],n[2]);case'g':return'#VALUE!';case'x':return'#NAME?';case'u':{const v=Y(n[2]);if(n[1]=='+')return v;const x=N(v);return ie(x)?x:-x;}case'p':{const x=N(Y(n[1]));return ie(x)?x:x/100;}case'f':return F[n[1]]?F[n[1]](n[2]):'#NAME?';case'b':return bi(n[1],Y(n[2]),Y(n[3]));}}
const CP={'=':o=>o===0,'<>':o=>o!==0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
function bi(op,a,b){if(op=='&'){const s=T(a);if(ie(s))return s;const t=T(b);return ie(t)?t:s+t;}if(op in CP){if(ie(a))return a;if(ie(b))return b;return CP[op](ord(a,b));}const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;if(op==='+')return fi(x+y);if(op==='-')return fi(x-y);if(op==='*')return fi(x*y);if(op==='/')return y===0?'#DIV/0!':fi(x/y);if(x===0&&y===0)return'#NUM!';if(x===0&&y<0)return'#DIV/0!';const p=x**y;return p!==p?'#NUM!':fi(p);}
const fm=v=>ie(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return[...m].filter(([,x])=>x.f).map(([k])=>String.fromCharCode(64+(k&31))+(k>>5)+'\t'+fm(vl(k&31,k>>5))+'\n').join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});let out='';try{out=run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));}catch{}fs.writeFileSync(O+'/'+id+'/values.txt',out);}
