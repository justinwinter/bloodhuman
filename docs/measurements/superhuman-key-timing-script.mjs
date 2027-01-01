const port=process.argv[2];
const list=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
async function conn(url){const ws=new WebSocket(url);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});let id=0;const p=new Map();ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&p.has(d.id)){p.get(d.id)(d);p.delete(d.id)}};return {ws,send:(method,params={})=>new Promise(r=>{const i=++id;p.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})}}
const ev=async(c,e)=>{const r=await c.send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});return r.result?.result?.value};
let best=null;
for(const t of list.filter(x=>x.type==='page')){const c=await conn(t.webSocketDebuggerUrl);const v=await ev(c,'[innerWidth,document.querySelectorAll("*").length,document.hasFocus()]');console.log('page',JSON.stringify(v));if(v&&v[0]>900&&(!best||v[1]>best.n))best={t,n:v[1]};c.ws.close();}
if(!best){console.log('no main page');process.exit(1)}
const c=await conn(best.t.webSocketDebuggerUrl);
const fps=await ev(c,`new Promise(r=>{let n=0,s=performance.now();function f(){n++;if(performance.now()-s<1000)requestAnimationFrame(f);else r(n)}requestAnimationFrame(f)})`);
console.log('rAF per second',fps);
await ev(c,`(()=>{const M=window.__m={p:[],ev:[]};let cur=null,cm=0;
new MutationObserver(r=>{cm+=r.length}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,characterData:true});
addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;cur={k:e.key,t0:e.timeStamp,cm0:cm};M.p.push(cur);},true);
addEventListener('keydown',e=>{const c=cur;if(!c||c.t0!==e.timeStamp)return;queueMicrotask(()=>{c.h=performance.now()-c.t0;requestAnimationFrame(()=>{const ch=new MessageChannel();ch.port1.onmessage=()=>{c.d=performance.now()-c.t0;c.mut=cm-c.cm0};ch.port2.postMessage(0)})});setTimeout(()=>{c.mut=cm-c.cm0},400)},false);
new PerformanceObserver(l=>{for(const x of l.getEntries())if(x.name==='keydown')M.ev.push([x.duration,x.processingStart,x.processingEnd,x.startTime])}).observe({type:'event',durationThreshold:16,buffered:false});return 1})()`);
const keys=[...Array(20).fill('ArrowDown'),...Array(20).fill('ArrowUp')];
const vk={ArrowDown:40,ArrowUp:38};
for(const k of keys){for(const type of ['keyDown','keyUp'])await c.send('Input.dispatchKeyEvent',{type,key:k,code:k,windowsVirtualKeyCode:vk[k],nativeVirtualKeyCode:vk[k]});await new Promise(r=>setTimeout(r,500))}
await new Promise(r=>setTimeout(r,800));
const out=await ev(c,`JSON.stringify({p:window.__m.p.map(x=>[x.h,x.d,x.mut]),ev:window.__m.ev})`);
const M=JSON.parse(out);
const st=a=>{a=a.filter(x=>typeof x==='number').sort((x,y)=>x-y);if(!a.length)return 'n=0';const q=p=>a[Math.min(a.length-1,Math.floor(p*a.length))];return `n=${a.length} median ${q(.5).toFixed(1)} p95 ${q(.95).toFixed(1)} worst ${a[a.length-1].toFixed(1)} ms`};
const P=M.p.slice(3);
console.log('presses seen',M.p.length,'(skipped first 3)');
console.log('handlers done:',st(P.map(x=>x[0])));
console.log('after drawing:',st(P.map(x=>x[1])));
console.log('mutations per press: min',Math.min(...P.map(x=>x[2]??0)),'median',P.map(x=>x[2]??0).sort((a,b)=>a-b)[P.length>>1],'max',Math.max(...P.map(x=>x[2]??0)),'zero-mutation presses',P.filter(x=>!x[2]).length);
console.log('Event Timing (>=16 ms only): recorded',M.ev.length,'of',M.p.length,'presses;',M.ev.length?st(M.ev.map(x=>x[0])):'all presses under 16 ms');
process.exit(0);
