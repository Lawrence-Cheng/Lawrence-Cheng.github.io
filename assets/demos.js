/* Interactive project demos. Mount with <div data-demos></div>; theme with --d-* CSS variables. */
(function(){
const host=document.querySelector('[data-demos]');if(!host)return;
const DEMOS=[{"id": "router", "tab": "Global router", "what": "A chip has far more wires than room for them. Here each track fits one wire. The router first gives every connection its shortest path, which makes wires pile up, shown in red. Then it rips them up and reroutes them, charging more for crowded tracks each round, until nothing overlaps.", "html": "<div class=\"bench\">\n    <div class=\"stage\">\n      <canvas id=\"rt\" class=\"touch\" aria-label=\"Routing grid. Drag between two cells to add a net.\"></canvas>\n      <div class=\"key\"><span><i style=\"background:var(--d-m1)\"></i>Horizontal layer</span><span><i style=\"background:var(--d-m2)\"></i>Vertical layer</span><span><i style=\"background:var(--d-bad)\"></i>Overflow</span><span><i style=\"background:var(--d-block);height:10px;width:10px\"></i>Blockage</span></div>\n    </div>\n    <div class=\"dm-side\">\n      <p class=\"dm-h\">Try it</p>\n      <ol><li>Drag from one cell to another to add a net.</li><li>Switch to blockages and paint a wall across the wires.</li><li>Watch the red overflow fall with each iteration.</li></ol>\n      <div class=\"row\" role=\"group\" aria-label=\"Pointer mode\">\n        <button id=\"rtNet\" aria-pressed=\"true\">Add nets</button><button id=\"rtBlk\" aria-pressed=\"false\">Paint blockages</button>\n      </div>\n      <div class=\"row\"><button id=\"rtRand\">Add 8 random nets</button><button id=\"rtRe\" class=\"go\">Reroute from scratch</button><button id=\"rtClr\">Clear all</button></div>\n      <p class=\"status\" id=\"rtStatus\" aria-live=\"polite\"></p>\n      <dl class=\"stats\"><dt>Nets</dt><dd id=\"rtN\">0</dd><dt>Iteration</dt><dd id=\"rtI\">0</dd><dt>Overflow</dt><dd id=\"rtO\">0</dd><dt>Wirelength</dt><dd id=\"rtW\">0</dd><dt>Vias</dt><dd id=\"rtV\">0</dd></dl>\n      <p class=\"src\">Original: C++ negotiation-based router with A* search. <a href=\"https://github.com/Lawrence-Cheng/Global_Router\">Global_Router</a></p>\n    </div>\n  </div>"}, {"id": "sorting", "tab": "Sorting race", "what": "Four ways to put numbers in order, racing on the same input. Each one gets the same number of steps per frame, so the first to finish needed the fewest steps. Change the input order and the winner changes.", "html": "<div class=\"bench\">\n    <div class=\"stage\"><div class=\"lanes\" id=\"lanes\"></div></div>\n    <div class=\"dm-side\">\n      <p class=\"dm-h\">Try it</p>\n      <ul><li>Random input: insertion sort finishes last.</li><li>Nearly sorted input: insertion sort wins.</li></ul>\n      <label class=\"sl\">Elements <output id=\"soNo\">80</output><input type=\"range\" id=\"soN\" min=\"20\" max=\"160\" value=\"80\"></label>\n      <div class=\"row\"><select id=\"soKind\" aria-label=\"Input order\"><option value=\"random\">Random</option><option value=\"nearly\">Nearly sorted</option><option value=\"reversed\">Reversed</option></select>\n      <button id=\"soGo\" class=\"go\">Start race</button></div>\n      <p class=\"src\">Original: C++ implementations benchmarked up to 1,000,000 elements. <a href=\"https://github.com/Lawrence-Cheng/Sorting_Algorithms\">Sorting_Algorithms</a></p>\n    </div>\n  </div>"}, {"id": "chords", "tab": "Planar chords", "what": "Each line joins two points on the circle, like a wire between two pins. Lines that cross cannot share a layer. The program finds the largest set of lines that never cross, and the answer is exact, not a good guess.", "html": "<div class=\"bench\">\n    <div class=\"stage\"><canvas id=\"mp\" aria-label=\"Circle with chords; the largest non-crossing subset is highlighted\"></canvas></div>\n    <div class=\"dm-side\">\n      <label class=\"sl\">Chords <output id=\"mpNo\">30</output><input type=\"range\" id=\"mpN\" min=\"4\" max=\"150\" value=\"30\"></label>\n      <div class=\"row\"><button id=\"mpShuf\" class=\"go\">Shuffle chords</button><button id=\"mpOnly\" aria-pressed=\"false\">Show the subset only</button></div>\n      <dl class=\"stats\"><dt>Chords</dt><dd id=\"mpC\">0</dd><dt>Largest planar subset</dt><dd id=\"mpM\">0</dd><dt>Table cells filled</dt><dd id=\"mpT\">0</dd></dl>\n      <p class=\"src\">Original: C++ dynamic programming, 100,000 chords. <a href=\"https://github.com/Lawrence-Cheng/Maximum_Planar_Subset\">Maximum_Planar_Subset</a></p>\n    </div>\n  </div>"}, {"id": "cpu", "tab": "RISC-V stepper", "what": "A processor does one small instruction at a time. This simulator runs the same ten instructions as my Verilog core: add, sub, and, or, slt, lw, sw, beq, jal, jalr. Press Step to run one instruction and see which parts of the processor it used and which values changed. The default program computes the tenth Fibonacci number, 55.", "html": "<div class=\"stage\">\n    <div class=\"cpu\">\n      <div>\n        <textarea id=\"asm\" spellcheck=\"false\" aria-label=\"Assembly program\"></textarea>\n        <div class=\"row\" style=\"margin-top:10px\"><button id=\"cpStep\" class=\"go\">Step</button><button id=\"cpRun\">Run</button><button id=\"cpReset\">Reset</button></div>\n        <p class=\"src\">Data memory starts as word 0 = 0, word 4 = 1, word 8 = 10. There is no addi, so constants are loaded from memory. <a href=\"https://github.com/Lawrence-Cheng/Single_Cycle_RISC_V\">Single_Cycle_RISC_V</a></p>\n      </div>\n      <div>\n        <div class=\"now mono\" id=\"cpNow\" aria-live=\"polite\"></div>\n        <div class=\"stages\" id=\"cpStages\"></div>\n        <p class=\"dm-h\" style=\"font-size:14px;margin:10px 0 6px\">Registers</p>\n        <div class=\"regs mono\" id=\"cpRegs\"></div>\n        <p class=\"dm-h\" style=\"font-size:14px;margin:12px 0 6px\">Data memory</p>\n        <div class=\"regs mono\" id=\"cpMem\"></div>\n      </div>\n    </div>\n  </div>"}, {"id": "seg", "tab": "Segmentation", "what": "Segmentation divides a picture into regions that belong together. The first step groups nearby pixels of similar color into small patches. The second merges neighboring patches whose colors are close. Move the sliders to see what each setting does to the regions.", "html": "<div class=\"bench\">\n    <div class=\"stage\"><canvas id=\"sg\" aria-label=\"Segmented image\"></canvas></div>\n    <div class=\"dm-side\">\n      <label class=\"sl\">Superpixels <output id=\"sgKo\">64</output><input type=\"range\" id=\"sgK\" min=\"2\" max=\"10\" value=\"8\"></label>\n      <label class=\"sl\">Compactness (weight of position) <output id=\"sgCo\">40</output><input type=\"range\" id=\"sgC\" min=\"0\" max=\"100\" value=\"40\"></label>\n      <label class=\"sl\">Merge threshold (color distance) <output id=\"sgTo\">28</output><input type=\"range\" id=\"sgT\" min=\"0\" max=\"90\" value=\"28\"></label>\n      <div class=\"row\" role=\"group\" aria-label=\"View\">\n        <button data-v=\"edges\" aria-pressed=\"true\">Boundaries</button><button data-v=\"regions\" aria-pressed=\"false\">Mean color</button><button data-v=\"orig\" aria-pressed=\"false\">Original</button>\n      </div>\n      <dl class=\"stats\"><dt>After K-means</dt><dd id=\"sgA\">0</dd><dt>After merging</dt><dd id=\"sgB\">0</dd></dl>\n      <p class=\"src\">Original: Python, four stages, 871 to 500 regions of 20 px or more on the full image. <a href=\"https://github.com/Lawrence-Cheng/Image_Segmentation\">Image_Segmentation</a></p>\n    </div>\n  </div>"}, {"id": "proxy", "tab": "Load balancer", "what": "A busy website runs on several servers behind one proxy. The proxy answers from its cache when it can, sends a returning browser back to the same server, and otherwise takes turns between servers. Stop or delay a server to see what the visitor gets.", "html": "<div class=\"bench\">\n    <div class=\"stage\">\n      <svg id=\"lb\" viewBox=\"0 0 600 270\" role=\"img\" aria-label=\"Browser, proxy, cache and two backends\">\n        <line x1=\"70\" y1=\"150\" x2=\"270\" y2=\"150\"/><line x1=\"270\" y1=\"150\" x2=\"270\" y2=\"45\"/>\n        <line x1=\"270\" y1=\"150\" x2=\"510\" y2=\"80\"/><line x1=\"270\" y1=\"150\" x2=\"510\" y2=\"220\"/>\n        <rect class=\"n\" x=\"15\" y=\"125\" width=\"110\" height=\"50\"/><text x=\"70\" y=\"155\">Browser</text>\n        <rect class=\"n\" x=\"215\" y=\"125\" width=\"110\" height=\"50\"/><text x=\"270\" y=\"155\">Proxy :9999</text>\n        <rect class=\"n\" x=\"215\" y=\"20\" width=\"110\" height=\"50\"/><text x=\"270\" y=\"50\">Cache</text>\n        <rect class=\"n\" id=\"lbB0\" x=\"450\" y=\"55\" width=\"130\" height=\"50\"/><text x=\"515\" y=\"85\">Backend 1 :8001</text>\n        <rect class=\"n\" id=\"lbB1\" x=\"450\" y=\"195\" width=\"130\" height=\"50\"/><text x=\"515\" y=\"225\">Backend 2 :8002</text>\n        <circle id=\"lbDot\" r=\"8\" cx=\"70\" cy=\"150\"  opacity=\"0\"/>\n      </svg>\n      <ul id=\"log\" class=\"mono\" aria-live=\"polite\"></ul>\n    </div>\n    <div class=\"dm-side\">\n      <p class=\"dm-h\">Send a request</p>\n      <div class=\"row\"><button class=\"go\" data-f=\"index.html\">GET /index.html</button><button class=\"go\" data-f=\"helloworld.html\">GET /helloworld.html</button><button class=\"go\" data-f=\"missing.html\">GET /missing.html</button></div>\n      <p class=\"dm-h\">Break things</p>\n      <div class=\"row\"><button id=\"lbS0\" aria-pressed=\"false\">Stop Backend 1</button><button id=\"lbS1\" aria-pressed=\"false\">Stop Backend 2</button><button id=\"lbD0\" aria-pressed=\"false\">Delay Backend 1</button></div>\n      <div class=\"row\"><button id=\"lbCc\">Clear cache</button><button id=\"lbCk\">Forget cookie</button></div>\n      <dl class=\"stats\"><dt>Cached files</dt><dd id=\"lbCache\">none</dd><dt>Cookie</dt><dd id=\"lbCookie\">none</dd><dt>Next by round robin</dt><dd id=\"lbNext\">Backend 1</dd></dl>\n      <p class=\"src\">Original: Python with raw TCP sockets, team of three. <a href=\"https://github.com/Lawrence-Cheng/Load_Balancing_Proxy_Server\">Load_Balancing_Proxy_Server</a></p>\n    </div>\n  </div>"}];
host.classList.add('dm');
host.innerHTML='<div class="dm-tabs" role="tablist" aria-label="Projects you can run">'+DEMOS.map((d,i)=>'<button role="tab" id="dm-t-'+d.id+'" aria-controls="dm-'+d.id+'" aria-selected="'+(i===0)+'" tabindex="'+(i?-1:0)+'">'+d.tab+'</button>').join('')+'</div>'+
  DEMOS.map((d,i)=>'<div class="dm-panel" role="tabpanel" id="dm-'+d.id+'" aria-labelledby="dm-t-'+d.id+'"'+(i?' hidden':'')+'><p class="what">'+d.what+'</p>'+d.html+'</div>').join('');
const tabEls=[...host.querySelectorAll('[role=tab]')];
function pick(t,focus){tabEls.forEach(o=>{const on=o===t;o.setAttribute('aria-selected',on);o.tabIndex=on?0:-1;document.getElementById(o.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}
tabEls.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{if(e.key==='ArrowRight')pick(tabEls[(i+1)%tabEls.length],true);if(e.key==='ArrowLeft')pick(tabEls[(i+tabEls.length-1)%tabEls.length],true)}});
window.showDemo=id=>{const t=document.getElementById('dm-t-'+id);if(t){pick(t);host.scrollIntoView({behavior:'smooth',block:'start'})}};
const cs=getComputedStyle(host),K={};for(const n of['field','grid','block','m1','m2','bad','ink','ok','line','soft'])K[n]=cs.getPropertyValue('--d-'+n).trim();
const $=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(c,W,H){const d=Math.min(window.devicePixelRatio||1,2);c.width=W*d;c.height=H*d;const x=c.getContext('2d');x.scale(d,d);return x}
function at(c,e,W){const r=c.getBoundingClientRect(),s=W/r.width;return[(e.clientX-r.left)*s,(e.clientY-r.top)*s]}
const press=(b,v)=>b.setAttribute('aria-pressed',v);

/* ---------- Global router ---------- */
(function(){
const GW=48,GH=30,S=16,W=GW*S,H=GH*S,N=GW*GH,VIA=0.6,MAXIT=40;
const cv=$('#rt'),g=fit(cv,W,H),D=[[1,0],[-1,0],[0,1],[0,-1]];
let blocked=new Uint8Array(N),pin=new Int16Array(N).fill(-1),nets=[],hU,vU,hH,vH,iter=0,timer=null,mode='net',start=null,hover=null,paint=null,over=0;
const id=(x,y)=>y*GW+x;
function hpush(h,e){let i=h.length;h.push(e);while(i>0){const p=(i-1)>>1;if(h[p][0]<=e[0])break;h[i]=h[p];i=p}h[i]=e}
function hpop(h){const top=h[0],e=h.pop(),n=h.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&h[c+1][0]<h[c][0])c++;if(h[c][0]>=e[0])break;h[i]=h[c];i=c}h[i]=e}return top}
function fresh(){hU=new Uint8Array(N);vU=new Uint8Array(N);hH=new Float32Array(N);vH=new Float32Array(N);nets.forEach(n=>n.path=null);iter=0;over=0}
function use(p,d){for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=Math.min(a,b);if(Math.abs(a-b)===1)hU[m]+=d;else vU[m]+=d}}
function route(n,pf){
  const s=id(n.a[0],n.a[1]),t=id(n.b[0],n.b[1]),tx=n.b[0],ty=n.b[1];
  const dist=new Float64Array(N*5).fill(Infinity),prev=new Int32Array(N*5).fill(-1),heap=[];
  dist[s*5+4]=0;hpush(heap,[0,s*5+4]);let end=-1;
  while(heap.length){
    const [f,st]=hpop(heap),u=(st/5)|0,d=st%5;
    if(f-(Math.abs(u%GW-tx)+Math.abs(((u/GW)|0)-ty))>dist[st]+1e-4)continue;
    if(u===t){end=st;break}
    const ux=u%GW,uy=(u/GW)|0;
    for(let k=0;k<4;k++){const x=ux+D[k][0],y=uy+D[k][1];if(x<0||y<0||x>=GW||y>=GH)continue;
      const v=id(x,y);if(blocked[v]||(pin[v]>=0&&pin[v]!==n.i))continue;
      const m=Math.min(u,v),hor=k<2,c=(1+(hor?hH[m]:vH[m]))*(1+pf*(hor?hU[m]:vU[m]))+(d!==4&&d!==k?VIA:0);
      const nd=dist[st]+c,ns=v*5+k;
      if(nd<dist[ns]){dist[ns]=nd;prev[ns]=st;hpush(heap,[nd+Math.abs(x-tx)+Math.abs(y-ty),ns])}}
  }
  if(end<0)return null;const p=[];for(let st=end;st>=0;st=prev[st])p.push((st/5)|0);return p}
function step(){
  iter++;const pf=(iter-1)*0.7;
  for(const n of nets){if(n.path)use(n.path,-1);n.path=route(n,pf);if(n.path)use(n.path,1)}
  over=0;for(let i=0;i<N;i++){if(hU[i]>1){over+=hU[i]-1;hH[i]+=1}if(vU[i]>1){over+=vU[i]-1;vH[i]+=1}}
}
function stats(){
  let wl=0,vias=0,fail=0;
  for(const n of nets){if(!n.path){fail++;continue}wl+=n.path.length-1;for(let i=2;i<n.path.length;i++)if(Math.abs(n.path[i]-n.path[i-1])!==Math.abs(n.path[i-1]-n.path[i-2]))vias++}
  $('#rtN').textContent=nets.length;$('#rtI').textContent=iter;$('#rtO').textContent=over;$('#rtW').textContent=wl;$('#rtV').textContent=vias;
  const s=$('#rtStatus');s.className='status';
  if(!nets.length)s.textContent='No nets yet. Drag on the grid to add one.';
  else if(timer)s.textContent='Negotiating congestion…';
  else if(fail){s.textContent=fail+(fail>1?' nets are':' net is')+' walled in and cannot be routed.';s.classList.add('bad')}
  else if(over){s.textContent='Stopped after '+MAXIT+' iterations with overflow left. Remove a blockage and reroute.';s.classList.add('bad')}
  else{s.textContent='Routed with no overflow in '+iter+(iter>1?' iterations.':' iteration.');s.classList.add('ok')}
}
function draw(){
  g.fillStyle=K.field;g.fillRect(0,0,W,H);
  g.fillStyle=K.grid;for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)g.fillRect(x*S+S/2-1,y*S+S/2-1,2,2);
  g.fillStyle=K.block;for(let i=0;i<N;i++)if(blocked[i])g.fillRect((i%GW)*S,((i/GW)|0)*S,S,S);
  g.lineCap='round';
  for(let pass=0;pass<2;pass++)for(const n of nets){if(!n.path)continue;const p=n.path;
    for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=Math.min(a,b),hor=Math.abs(a-b)===1,bad=(hor?hU[m]:vU[m])>1;
      if(bad!==(pass===1))continue;
      g.strokeStyle=bad?K.bad:hor?K.m1:K.m2;g.lineWidth=bad?7:5;g.beginPath();
      g.moveTo((a%GW)*S+S/2,((a/GW)|0)*S+S/2);g.lineTo((b%GW)*S+S/2,((b/GW)|0)*S+S/2);g.stroke()}}
  g.fillStyle=K.ink;
  for(const n of nets){if(!n.path)continue;const p=n.path;for(let i=2;i<p.length;i++)if(Math.abs(p[i]-p[i-1])!==Math.abs(p[i-1]-p[i-2]))g.fillRect((p[i-1]%GW)*S+S/2-3,((p[i-1]/GW)|0)*S+S/2-3,6,6)}
  for(const n of nets)for(const q of[n.a,n.b]){g.fillStyle=n.path?K.ok:K.bad;g.fillRect(q[0]*S+2,q[1]*S+2,S-4,S-4);g.strokeStyle=K.field;g.lineWidth=1.5;g.strokeRect(q[0]*S+2.75,q[1]*S+2.75,S-5.5,S-5.5)}
  if(start){g.fillStyle=K.ok;g.fillRect(start[0]*S+2,start[1]*S+2,S-4,S-4);
    if(hover){g.setLineDash([5,5]);g.strokeStyle=K.ink;g.lineWidth=1.5;g.beginPath();g.moveTo(start[0]*S+S/2,start[1]*S+S/2);g.lineTo(hover[0]*S+S/2,hover[1]*S+S/2);g.stroke();g.setLineDash([])}}
  if(hover&&!start){g.strokeStyle=K.ink;g.lineWidth=1;g.strokeRect(hover[0]*S+.5,hover[1]*S+.5,S-1,S-1)}
}
function run(){
  if(timer)clearInterval(timer);timer=null;fresh();
  if(!nets.length){draw();stats();return}
  const tick=()=>{step();if(over===0||iter>=MAXIT){clearInterval(timer);timer=null}draw();stats()};
  if(still){do step();while(over&&iter<MAXIT);draw();stats();return}
  timer=setInterval(tick,110);tick()}
const free=c=>!blocked[id(c[0],c[1])]&&pin[id(c[0],c[1])]<0;
function add(a,b){const n={a,b,i:nets.length,path:null};nets.push(n);pin[id(a[0],a[1])]=n.i;pin[id(b[0],b[1])]=n.i}
function rand(k){let tries=0;while(k>0&&tries++<4000){const a=[(Math.random()*GW)|0,(Math.random()*GH)|0],b=[(Math.random()*GW)|0,(Math.random()*GH)|0];
  const d=Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);if(d<10||d>40||!free(a)||!free(b))continue;add(a,b);k--}}
function cell(e){const [x,y]=at(cv,e,W);return[Math.max(0,Math.min(GW-1,(x/S)|0)),Math.max(0,Math.min(GH-1,(y/S)|0))]}
function finish(c){if(start&&free(c)&&(c[0]!==start[0]||c[1]!==start[1])){add(start,c);start=null;run()}else{start=null;draw()}}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const c=cell(e);hover=c;
  if(mode==='blk'){const i=id(c[0],c[1]);if(pin[i]<0){paint=blocked[i]?0:1;blocked[i]=paint;draw()}return}
  if(start){finish(c);return}
  if(free(c)){start=c;start.down=true;draw()}});
cv.addEventListener('pointermove',e=>{const c=cell(e);hover=c;
  if(mode==='blk'&&paint!==null){const i=id(c[0],c[1]);if(pin[i]<0)blocked[i]=paint}draw()});
cv.addEventListener('pointerup',e=>{const c=cell(e);
  if(mode==='blk'){if(paint!==null){paint=null;run()}return}
  if(start&&(c[0]!==start[0]||c[1]!==start[1]))finish(c)});
cv.addEventListener('pointerleave',()=>{hover=null;draw()});
function setMode(m){mode=m;start=null;press($('#rtNet'),m==='net');press($('#rtBlk'),m==='blk');draw()}
$('#rtNet').onclick=()=>setMode('net');$('#rtBlk').onclick=()=>setMode('blk');
$('#rtRand').onclick=()=>{rand(8);run()};$('#rtRe').onclick=run;
$('#rtClr').onclick=()=>{nets=[];blocked.fill(0);pin.fill(-1);start=null;run()};
for(let y=6;y<18;y++)for(let x=22;x<25;x++)blocked[id(x,y)]=1;
for(let y=20;y<23;y++)for(let x=8;x<20;x++)blocked[id(x,y)]=1;
for(let t=0;t<10;t++){nets=[];pin.fill(-1);rand(26);fresh();do step();while(over&&iter<MAXIT);if(!over&&iter>2)break}run();
window.__rt=()=>({nets:nets.length,iter,over,routed:nets.filter(n=>n.path).length});
})();

/* ---------- Sorting race ---------- */
(function(){
const W=360,H=120;
function* ins(a){for(let i=1;i<a.length;i++){const k=a[i];let j=i-1;while(j>=0&&a[j]>k){a[j+1]=a[j];yield[j,j+1];j--}a[j+1]=k;yield[j+1]}}
function* mer(a,l=0,r=a.length-1){if(l>=r)return;const m=(l+r)>>1;yield*mer(a,l,m);yield*mer(a,m+1,r);const L=a.slice(l,m+1),R=a.slice(m+1,r+1);let i=0,j=0,k=l;
  while(i<L.length||j<R.length){a[k]=(j>=R.length||(i<L.length&&L[i]<=R[j]))?L[i++]:R[j++];yield[k];k++}}
function* heap(a){const n=a.length;function* sift(i,n){for(;;){let c=2*i+1;if(c>=n)return;if(c+1<n&&a[c+1]>a[c])c++;yield[i,c];if(a[i]>=a[c])return;[a[i],a[c]]=[a[c],a[i]];i=c}}
  for(let i=(n>>1)-1;i>=0;i--)yield*sift(i,n);for(let e=n-1;e>0;e--){[a[0],a[e]]=[a[e],a[0]];yield[0,e];yield*sift(0,e)}}
function* quick(a,l=0,r=a.length-1){if(l>=r)return;const p=l+((Math.random()*(r-l+1))|0);[a[p],a[r]]=[a[r],a[p]];const x=a[r];let i=l-1;
  for(let j=l;j<r;j++){yield[j,r];if(a[j]<=x){i++;[a[i],a[j]]=[a[j],a[i]]}}[a[i+1],a[r]]=[a[r],a[i+1]];yield[i+1];yield*quick(a,l,i);yield*quick(a,i+2,r)}
const algos=[['Insertion sort',ins],['Merge sort',mer],['Heap sort',heap],['Quicksort',quick]];
const lanes=algos.map(([name,fn])=>{const el=document.createElement('div');el.className='lane';
  el.innerHTML='<div class="dm-lh">'+name+' <span></span></div><canvas></canvas>';$('#lanes').appendChild(el);
  return{fn,info:el.querySelector('span'),g:fit(el.querySelector('canvas'),W,H)}});
let raf=0,place=0;
function input(){const n=+$('#soN').value,k=$('#soKind').value,a=Array.from({length:n},(_,i)=>i+1);
  if(k==='random')for(let i=n-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}
  if(k==='reversed')a.reverse();
  if(k==='nearly')for(let s=0;s<Math.max(2,n/12);s++){const i=(Math.random()*(n-1))|0;[a[i],a[i+1]]=[a[i+1],a[i]]}
  return a}
function paint(L,hi){const g=L.g,a=L.a,n=a.length,bw=W/n;g.clearRect(0,0,W,H);
  for(let i=0;i<n;i++){g.fillStyle=L.done?K.ok:hi&&hi.includes(i)?K.m2:K.m1;g.fillRect(i*bw,H-a[i]/n*H,Math.max(1,bw-1),a[i]/n*H)}}
function load(){cancelAnimationFrame(raf);const a=input();place=0;
  for(const L of lanes){L.a=a.slice();L.it=L.fn(L.a);L.ops=0;L.done=false;L.info.textContent='0 operations';paint(L)}}
const ord=['1st','2nd','3rd','4th'];
function frame(){const per=Math.max(1,Math.round(lanes[0].a.length/25));let live=false,fin=[];
  for(const L of lanes){if(L.done)continue;let hi;
    for(let s=0;s<per;s++){const r=L.it.next();if(r.done){L.done=true;fin.push(L);break}hi=r.value;L.ops++}
    paint(L,hi);if(!L.done){L.info.textContent=L.ops+' operations';live=true}}
  if(fin.length){for(const L of fin)L.info.innerHTML=L.ops+' operations, <b>'+ord[place]+'</b>';place+=fin.length}
  if(live)raf=requestAnimationFrame(frame)}
$('#soGo').onclick=()=>{load();raf=requestAnimationFrame(frame)};
$('#soN').oninput=e=>{$('#soNo').textContent=e.target.value;load()};
$('#soKind').onchange=load;load();
window.__so=()=>lanes.map(L=>L.done&&L.a.every((v,i)=>v===i+1));
})();

/* ---------- Maximum planar subset ---------- */
(function(){
const W=520,H=520,R=235,cv=$('#mp'),g=fit(cv,W,H);let n=30,partner,picked,only=false,best=0;
function gen(){const N=2*n,p=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){const j=(Math.random()*(i+1))|0;[p[i],p[j]]=[p[j],p[i]]}
  partner=new Int16Array(N);for(let i=0;i<N;i+=2){partner[p[i]]=p[i+1];partner[p[i+1]]=p[i]}}
function solve(){const N=2*n,M=Array.from({length:N},()=>new Int16Array(N)),get=(i,j)=>i<j?M[i][j]:0;
  for(let len=1;len<N;len++)for(let i=0;i+len<N;i++){const j=i+len,k=partner[j];let v=get(i,j-1);
    if(k===i)v=get(i+1,j-1)+1;else if(k>i&&k<j){const w=get(i,k-1)+1+get(k+1,j-1);if(w>v)v=w}M[i][j]=v}
  picked=new Uint8Array(N);const st=[[0,N-1]];
  while(st.length){const [i,j]=st.pop();if(i>=j)continue;const k=partner[j];
    if(k===i){picked[j]=1;st.push([i+1,j-1])}
    else if(k>i&&k<j&&M[i][j]!==get(i,j-1)){picked[j]=1;st.push([i,k-1],[k+1,j-1])}
    else st.push([i,j-1])}
  best=M[0][N-1];$('#mpC').textContent=n;$('#mpM').textContent=best;$('#mpT').textContent=(N*(N-1)/2).toLocaleString()}
function draw(){const N=2*n,pt=i=>{const t=i/N*2*Math.PI-Math.PI/2;return[W/2+R*Math.cos(t),H/2+R*Math.sin(t)]};
  g.clearRect(0,0,W,H);g.strokeStyle=K.line;g.lineWidth=1.5;g.beginPath();g.arc(W/2,H/2,R,0,7);g.stroke();
  for(let pass=0;pass<2;pass++)for(let j=0;j<N;j++){const i=partner[j];if(i>j)continue;const sel=picked[j];if(sel!==pass||(only&&!sel))continue;
    const a=pt(i),b=pt(j);g.strokeStyle=sel?K.m1:K.block;g.lineWidth=sel?2.5:1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  for(let i=0;i<N;i++){const p=pt(i),sel=picked[Math.max(i,partner[i])];if(only&&!sel)continue;g.fillStyle=sel?K.m1:K.soft;g.beginPath();g.arc(p[0],p[1],N>160?2:3.5,0,7);g.fill()}}
function go(){gen();solve();draw()}
$('#mpN').oninput=e=>{n=+e.target.value;$('#mpNo').textContent=n;go()};
$('#mpShuf').onclick=go;$('#mpOnly').onclick=e=>{only=!only;press(e.target,only);draw()};go();
window.__mp=()=>{const N=2*n,c=[];for(let j=0;j<N;j++)if(picked[j])c.push([partner[j],j]);let cross=0;
  for(const [a,b] of c)for(const [x,y] of c)if(a<x&&x<b&&b<y)cross++;return{best,count:c.length,cross}};
})();

/* ---------- RISC-V stepper ---------- */
(function(){
const DEF=`# Fibonacci: x1 ends as F(10) = 55
    lw   x1, 0(x0)      # a = 0
    lw   x2, 4(x0)      # b = 1
    lw   x3, 4(x0)      # one = 1
    lw   x4, 8(x0)      # n = 10
loop:
    beq  x4, x0, done
    add  x5, x1, x2     # t = a + b
    or   x1, x2, x0     # a = b
    or   x2, x5, x0     # b = t
    sub  x4, x4, x3     # n = n - 1
    jal  x0, loop
done:
    sw   x1, 12(x0)     # store the result`;
const ta=$('#asm');ta.value=DEF;
const STG=['Fetch','Register read','ALU','Data memory','Write-back'];
let prog=[],labels={},pc,reg,mem,last,halt,err,steps,timer=null;
function parse(){prog=[];labels={};err=null;
  ta.value.split('\n').forEach((raw,ln)=>{let s=raw.replace(/#.*/,'').trim(),m;
    while((m=s.match(/^([A-Za-z_]\w*):\s*/))){labels[m[1]]=prog.length*4;s=s.slice(m[0].length)}
    if(s)prog.push({text:s.replace(/\s+/g,' '),ln:ln+1})});
  const R=(t,p)=>{const m=/^x(\d+)$/.exec(t||'');if(!m||+m[1]>31)throw Error('Line '+p.ln+': "'+t+'" is not a register (use x0 to x31).');return+m[1]};
  const I=(t,p)=>{if(!/^-?\d+$/.test(t||''))throw Error('Line '+p.ln+': "'+t+'" is not a number.');return+t};
  const Lb=(t,p)=>{if(!(t in labels))throw Error('Line '+p.ln+': label "'+t+'" is not defined.');return labels[t]};
  try{for(const p of prog){const a=p.text.split(/[\s,()]+/).filter(Boolean),op=a[0].toLowerCase();p.op=op;
    if(['add','sub','and','or','slt'].includes(op)){p.rd=R(a[1],p);p.rs1=R(a[2],p);p.rs2=R(a[3],p)}
    else if(op==='lw'){p.rd=R(a[1],p);p.imm=I(a[2],p);p.rs1=R(a[3],p)}
    else if(op==='sw'){p.rs2=R(a[1],p);p.imm=I(a[2],p);p.rs1=R(a[3],p)}
    else if(op==='beq'){p.rs1=R(a[1],p);p.rs2=R(a[2],p);p.tgt=Lb(a[3],p)}
    else if(op==='jal'){p.rd=R(a[1],p);p.tgt=Lb(a[2],p)}
    else if(op==='jalr'){p.rd=R(a[1],p);if(/^x/.test(a[2])){p.rs1=R(a[2],p);p.imm=I(a[3]||'0',p)}else{p.imm=I(a[2],p);p.rs1=R(a[3],p)}}
    else throw Error('Line '+p.ln+': "'+op+'" is not one of the ten instructions this core supports.')}}
  catch(e){err=e.message}}
function reset(){if(timer)clearInterval(timer);timer=null;$('#cpRun').textContent='Run';parse();pc=0;reg=new Int32Array(32);mem=new Int32Array(16);mem[1]=1;mem[2]=10;last=null;halt=false;steps=0;show()}
function word(a,p){if(a<0||a>=64||a%4)throw Error('Line '+p.ln+': address '+a+' is outside data memory (0 to 60, multiples of 4).');return a>>2}
function step(){if(err||halt)return;const p=prog[pc>>2];if(!p||pc%4){halt=true;show();return}
  const L={p,pc,on:[1,1,0,0,0],wr:-1,mw:-1,note:''};let next=pc+4,res;const a=reg[p.rs1|0],b=reg[p.rs2|0];
  try{switch(p.op){
    case'add':res=a+b|0;break;case'sub':res=a-b|0;break;case'and':res=a&b;break;case'or':res=a|b;break;case'slt':res=a<b?1:0;break;
    case'lw':{const w=word(a+p.imm,p);res=mem[w];L.on[3]=1;L.note='address '+(a+p.imm)+', read '+res;break}
    case'sw':{const w=word(a+p.imm,p);mem[w]=b;L.mw=w;L.on[2]=L.on[3]=1;L.note='address '+(a+p.imm)+', wrote '+b;break}
    case'beq':L.on[2]=1;if(a===b){next=p.tgt;L.note=a+' = '+b+', branch taken'}else L.note=a+' ≠ '+b+', not taken';break;
    case'jal':res=pc+4;next=p.tgt;L.note='jump to '+hex(next);break;
    case'jalr':res=pc+4;next=(a+p.imm)&~1;L.on[2]=1;L.note='jump to '+hex(next);break}}
  catch(e){err=e.message;show();return}
  if(['add','sub','and','or','slt'].includes(p.op)){L.on[2]=1;L.note='ALU result '+res}
  if(p.op==='lw')L.on[2]=1;
  if(res!==undefined&&p.rd!==undefined){L.on[4]=1;if(p.rd!==0){reg[p.rd]=res;L.wr=p.rd}}
  pc=next;last=L;steps++;if(!prog[pc>>2]||steps>=5000)halt=true;show()}
const hex=v=>'0x'+v.toString(16).padStart(4,'0');
function show(){const now=$('#cpNow');
  if(err)now.innerHTML='<span class="err">'+err.replace(/</g,'&lt;')+'</span>';
  else{const nx=prog[pc>>2];now.innerHTML=(last?'Executed '+hex(last.pc)+': <b>'+last.p.text+'</b><br>'+last.note+'<br>':'Ready. '+prog.length+' instructions assembled.<br>')+
    (halt?'<b>Halted</b> after '+steps+' instructions.':'Next '+hex(pc)+': '+(nx?nx.text:''))}
  $('#cpStages').innerHTML=STG.map((s,i)=>'<span class="'+(last&&last.on[i]?'on':'')+'">'+s+'</span>').join('');
  let h='';for(let i=0;i<16;i++)h+='<div class="'+(last&&last.wr===i?'hit':'')+'"><span>x'+i+'</span>'+reg[i]+'</div>';$('#cpRegs').innerHTML=h;
  h='';for(let i=0;i<8;i++)h+='<div class="'+(last&&last.mw===i?'hit':'')+'"><span>'+i*4+'</span>'+mem[i]+'</div>';$('#cpMem').innerHTML=h}
$('#cpStep').onclick=step;$('#cpReset').onclick=reset;ta.oninput=reset;
$('#cpRun').onclick=()=>{if(timer){clearInterval(timer);timer=null;$('#cpRun').textContent='Run';return}
  if(halt)reset();$('#cpRun').textContent='Pause';timer=setInterval(()=>{step();if(halt||err){clearInterval(timer);timer=null;$('#cpRun').textContent='Run'}},still?0:70)};
reset();
window.__cp=()=>{reset();while(!halt&&!err)step();return{x1:reg[1],m12:mem[3],steps,err}};
})();

/* ---------- Segmentation ---------- */
(function(){
const W=240,H=240,N=W*H,cv=$('#sg');cv.width=W;cv.height=H;const g=cv.getContext('2d');
let px,view='edges',lab=new Int32Array(N),root,mr,mg,mb,pend=0;
const img=new Image();img.onload=()=>{g.drawImage(img,0,0,W,H);px=g.getImageData(0,0,W,H).data;run()};img.src=window.SEG_IMG;
function run(){
  const gs=+$('#sgK').value,K=gs*gs,lam=+$('#sgC').value/100*2.2*255/W*gs/4,thr=+$('#sgT').value;
  $('#sgKo').textContent=K;$('#sgCo').textContent=$('#sgC').value;$('#sgTo').textContent=thr;
  const cr=new Float32Array(K),cg=new Float32Array(K),cb=new Float32Array(K),cx=new Float32Array(K),cy=new Float32Array(K),cnt=new Float32Array(K);
  for(let k=0;k<K;k++){const x=((k%gs+.5)*W/gs)|0,y=((((k/gs)|0)+.5)*H/gs)|0,o=(y*W+x)*4;cr[k]=px[o];cg[k]=px[o+1];cb[k]=px[o+2];cx[k]=x*lam;cy[k]=y*lam}
  for(let it=0;it<6;it++){
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const r=px[i*4],gg=px[i*4+1],b=px[i*4+2],fx=x*lam,fy=y*lam;let bd=1e12,bk=0;
      for(let k=0;k<K;k++){const d1=r-cr[k],d2=gg-cg[k],d3=b-cb[k],d4=fx-cx[k],d5=fy-cy[k],d=d1*d1+d2*d2+d3*d3+d4*d4+d5*d5;if(d<bd){bd=d;bk=k}}lab[i]=bk}
    const sr=new Float32Array(K),sg=new Float32Array(K),sb=new Float32Array(K),sx=new Float32Array(K),sy=new Float32Array(K);cnt.fill(0);
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const k=lab[i];sr[k]+=px[i*4];sg[k]+=px[i*4+1];sb[k]+=px[i*4+2];sx[k]+=x*lam;sy[k]+=y*lam;cnt[k]++}
    for(let k=0;k<K;k++)if(cnt[k]){cr[k]=sr[k]/cnt[k];cg[k]=sg[k]/cnt[k];cb[k]=sb[k]/cnt[k];cx[k]=sx[k]/cnt[k];cy[k]=sy[k]/cnt[k]}}
  const pairs=new Set();
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const a=lab[i];if(x+1<W){const b=lab[i+1];if(a!==b)pairs.add(a<b?a*K+b:b*K+a)}if(y+1<H){const b=lab[i+W];if(a!==b)pairs.add(a<b?a*K+b:b*K+a)}}
  const par=Array.from({length:K},(_,i)=>i),find=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a]}return a};
  const list=[...pairs].map(v=>{const a=(v/K)|0,b=v%K;return[Math.hypot(cr[a]-cr[b],cg[a]-cg[b],cb[a]-cb[b]),a,b]}).filter(e=>e[0]<thr).sort((p,q)=>p[0]-q[0]);
  for(const [,a,b] of list)par[find(a)]=find(b);
  root=new Int32Array(K);mr=new Float32Array(K);mg=new Float32Array(K);mb=new Float32Array(K);const mc=new Float32Array(K);let A=0,B=0;
  for(let k=0;k<K;k++){root[k]=find(k);if(cnt[k]){A++;const r=root[k];mr[r]+=cr[k]*cnt[k];mg[r]+=cg[k]*cnt[k];mb[r]+=cb[k]*cnt[k];mc[r]+=cnt[k]}}
  for(let k=0;k<K;k++)if(mc[k]){B++;mr[k]/=mc[k];mg[k]/=mc[k];mb[k]/=mc[k]}
  $('#sgA').textContent=A;$('#sgB').textContent=B;draw();window.__sg={A,B}}
function draw(){const out=g.createImageData(W,H),d=out.data;
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const o=i*4,r=root[lab[i]];d[o+3]=255;
    if(view==='regions'){d[o]=mr[r];d[o+1]=mg[r];d[o+2]=mb[r]}else{d[o]=px[o];d[o+1]=px[o+1];d[o+2]=px[o+2]}
    if(view==='edges'&&((x+1<W&&root[lab[i+1]]!==r)||(y+1<H&&root[lab[i+W]]!==r))){d[o]=255;d[o+1]=221;d[o+2]=51}}
  g.putImageData(out,0,0)}
const later=()=>{clearTimeout(pend);pend=setTimeout(run,40)};
for(const s of['#sgK','#sgC','#sgT'])$(s).oninput=()=>{$('#sgKo').textContent=(+$('#sgK').value)**2;$('#sgCo').textContent=$('#sgC').value;$('#sgTo').textContent=$('#sgT').value;later()};
document.querySelectorAll('#dm-seg [data-v]').forEach(b=>b.onclick=()=>{view=b.dataset.v;document.querySelectorAll('#dm-seg [data-v]').forEach(o=>press(o,o===b));draw()});
})();

/* ---------- Load balancer ---------- */
(function(){
const P={br:[70,150],px:[270,150],ca:[270,45],b0:[515,80],b1:[515,220]},dot=$('#lbDot');
let rr=0,cookie=null,cache=new Set(),up=[true,true],slow=false,busy=false;
function fly(path,color,done){dot.setAttribute('fill',color);dot.setAttribute('opacity',1);
  if(still){dot.setAttribute('opacity',0);done();return}
  let i=0,t0=performance.now();const seg=320;
  (function f(t){let u=(t-t0)/seg;if(u>=1){i++;t0=t;u=0}
    if(i>=path.length-1){dot.setAttribute('opacity',0);done();return}
    const a=P[path[i]],b=P[path[i+1]];dot.setAttribute('cx',a[0]+(b[0]-a[0])*u);dot.setAttribute('cy',a[1]+(b[1]-a[1])*u);requestAnimationFrame(f)})(t0)}
function state(){$('#lbCache').textContent=cache.size?[...cache].join(', '):'none';$('#lbCookie').textContent=cookie===null?'none':'Backend '+(cookie+1);$('#lbNext').textContent='Backend '+(rr+1);
  for(const i of[0,1]){const r=$('#lbB'+i);r.setAttribute('class','n'+(up[i]?(i===0&&slow?' slow':''):' down'))}}
function log(t,ok){const li=document.createElement('li');li.textContent=t;li.style.color=ok?'':K.bad;$('#log').prepend(li)}
function request(file){if(busy)return;busy=true;let path,msg,ok=true,after=()=>{};
  if(cache.has(file)){path=['br','px','ca','px','br'];msg='200 OK from cache, no backend contacted'}
  else{let b,set=false,how;if(cookie!==null){b=cookie;how='cookie'}else{b=rr;rr=1-rr;set=true;how='round robin'}
    const B='b'+b,name='Backend '+(b+1)+' ('+how+')';
    if(!up[b]){path=['br','px',B,'px','br'];msg='502 Bad Gateway, cannot connect to '+name;ok=false}
    else if(b===0&&slow){path=['br','px',B,'px','br'];msg='504 Gateway Timeout, '+name+' sent nothing for 3 seconds';ok=false}
    else{const sc=set?', Set-Cookie: sticky_backend=localhost:800'+(b+1):'';
      if(file==='missing.html'){path=['br','px',B,'px','br'];msg='404 Not Found from '+name+', not cached'+sc;ok=false}
      else{path=['br','px',B,'px','ca','px','br'];msg='200 OK from '+name+', cached'+sc;after=()=>cache.add(file)}
      if(set){const a=after;after=()=>{a();cookie=b}}}}
  state();fly(path,ok?K.m1:K.bad,()=>{after();log('GET /'+file+'  →  '+msg,ok);state();busy=false})}
document.querySelectorAll('#dm-proxy [data-f]').forEach(b=>b.onclick=()=>request(b.dataset.f));
for(const i of[0,1])$('#lbS'+i).onclick=e=>{up[i]=!up[i];press(e.target,!up[i]);e.target.textContent=(up[i]?'Stop':'Start')+' Backend '+(i+1);state()};
$('#lbD0').onclick=e=>{slow=!slow;press(e.target,slow);state()};
$('#lbCc').onclick=()=>{cache.clear();log('Cache cleared',true);state()};
$('#lbCk').onclick=()=>{cookie=null;log('Cookie forgotten',true);state()};
state();log('Ready. Send a request.',true);
})();
})();
