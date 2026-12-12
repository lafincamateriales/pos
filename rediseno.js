/* La Finca POS — rediseño: Home tipo launcher + POS tipo caja. No toca tu lógica. */
(()=>{
const $=id=>document.getElementById(id),body=document.body,app=$('appView'),nav=$('workspaceNav'),top=app.querySelector('.top');
const st=document.createElement('style');
st.textContent=`
html:has(body[data-mode=home]){background:#06060d!important}
html:has(body[data-mode=pos]),html:has(body[data-mode=app]){background:#eceae6!important}
body[data-mode]{--sw:0px}
body[data-mode] .foot,body[data-mode] .workspace-nav,#memberTile{display:none!important}
body[data-mode] .top{inset:0 0 auto 0;height:56px;padding:0 16px;background:#1f2330;border:0;color:#fff;justify-content:flex-end;gap:12px}
body[data-mode] .top>div:first-child{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto}
body[data-mode] .top h2{color:#fff;font-size:15px;font-weight:600;white-space:nowrap}
body[data-mode] .top h2:before{display:none}
body[data-mode] .welcome{color:#9aa1b8;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body[data-mode] .logout,#homeBtn,#cashStatus{background:#2d3345;color:#fff;border:0;padding:8px 12px;font-size:12px;border-radius:9px}
#cashStatus{display:none;color:#cfd4e6}
body[data-mode=pos] #cashStatus{display:inline-block}
body[data-mode=app] .welcome,body[data-mode=pos] .welcome{display:none}
/* HOME */
#homeView{display:none}
body[data-mode=home]{background:linear-gradient(135deg,#143540 0%,#0e1020 38%,#06060d 100%) fixed!important;min-height:100vh}
body[data-mode=home] .top{background:transparent}
body[data-mode=home] .top h2,body[data-mode=home] #homeBtn{display:none}
body[data-mode=home] #appView{padding:56px 0 0!important;background:none}
body[data-mode=home] .workspace-view,body[data-mode=home] #receiptTile,body[data-mode=home] #supplierModule{display:none!important}
body[data-mode=home] #homeView{display:block;max-width:960px;margin:7vh auto 0;padding:0 18px}
.home-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:28px 12px;justify-items:center}
.home-app{background:none;color:#e9ecf3;display:flex;flex-direction:column;align-items:center;gap:10px;width:112px;padding:6px;font-size:13px;font-weight:500;text-align:center}
.home-ico{width:78px;height:78px;border-radius:19px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:grid;place-items:center;font-size:36px;transition:.18s}
.home-app:hover .home-ico{transform:translateY(-3px);background:rgba(255,255,255,.13)}
.home-foot{text-align:center;color:#6f7690;font-size:12px;margin-top:48px}
/* MÓDULOS */
body[data-mode=app]{background:#f4f3f0}
body[data-mode=app] #appView{padding:76px 22px 40px!important;max-width:1180px;margin:0 auto}
body[data-mode=app] .module-head{border:0;padding:0;margin:0 0 14px}
body[data-mode=app] .module-head h3{font-size:20px;letter-spacing:-.3px}
body[data-mode=app] .module-card{box-shadow:none;border-radius:12px;padding:16px}
body[data-mode=app] .stat{min-height:0;padding:14px;box-shadow:none}
body[data-mode=app] .stat:after{display:none}
body[data-mode=app] .stat strong{font-size:22px;margin-top:6px}
/* POS */
body[data-mode=pos]{background:#eceae6}
body[data-mode=pos] #appView{padding:56px 0 0!important;max-width:none}
body[data-mode=pos] #posView{margin:0}
body[data-mode=pos] #posView>.module-head{display:none}
body[data-mode=pos] #posView>.module-grid{display:grid!important;grid-template-columns:minmax(330px,36%) 1fr;gap:0;height:calc(100vh - 56px);align-items:stretch}
#posView>.module-grid>.module-card:first-child{order:2;border:0;border-radius:0;background:#eceae6;box-shadow:none;overflow:auto;padding:14px 16px}
#posView>.module-grid>.module-card:last-child{order:1;position:static!important;border:0;border-right:1px solid #d8d4cd;border-radius:0;background:#fff;box-shadow:none;display:flex;flex-direction:column;overflow:auto;padding:0}
#posView>.module-grid>.module-card:last-child>h3,#posView label[for=posSearch]{display:none}
#posView #posSearch{border-radius:99px;min-height:46px;padding:0 18px;background:#fff;margin:0 0 12px}
#posView .table-wrap{margin:0}
body #posProductRows{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
body #posProductRows tr{padding:0;min-height:0;overflow:hidden;cursor:pointer;border:0;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12);border-radius:8px}
body #posProductRows tr:hover{transform:none;box-shadow:0 3px 10px rgba(0,0,0,.18)}
.mono{height:84px;display:grid;place-items:center;font-size:32px;font-weight:800;color:#fff;letter-spacing:1px}
body #posProductRows td:nth-child(1){padding:8px 10px 2px;font-size:12.5px;flex:0 0 auto}
body #posProductRows td:nth-child(2){position:absolute;top:6px;right:6px;background:rgba(75,78,120,.92);color:#fff;font-size:11px;font-weight:700;padding:2px 7px;border-radius:4px}
body #posProductRows td:nth-child(3){padding:0 10px 8px;font-size:10.5px}
body #posProductRows td:nth-child(4){display:none}
#posView #cartRows{flex:1 1 auto;min-height:120px;max-height:none!important;padding:4px 14px}
#posView .cart-line{padding:10px 8px;cursor:pointer}
#posView .cart-line.sel{background:#f1ede7;box-shadow:inset 3px 0 var(--brand)}
#posView .cart-line input{width:64px!important}
#posView .checkout-total{margin:0 14px;padding:10px 0;border-top:2px solid #ddd}
#posView .checkout-total strong{font-size:28px}
#posView .field-grid{padding:0 14px;gap:0 10px}
#posView .field-grid label,#posView label[for=posPaid]{font-size:10px;margin:8px 0 3px}
#posView label[for=posPaid]{padding:0 14px}
#posView .field-grid select,#posView .field-grid input{min-height:36px;padding:6px 8px;font-size:13px}
#posView #posPaid{width:calc(100% - 28px);margin:0 14px;min-height:42px;font-size:18px;font-weight:700;text-align:right}
#numpad{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#ddd9d2;margin:10px 14px;border:1px solid #ddd9d2;border-radius:8px;overflow:hidden}
#numpad button{background:#faf9f7;color:#2b2f2c;border-radius:0;min-height:46px;font-size:18px;font-weight:600;padding:0}
#numpad button:active{background:#ece8e1}
#numpad .mode{background:#efece6;font-size:12px;color:#5b625c}
#numpad .mode.on{background:#6bb99a;color:#fff}
#posView #checkoutBtn{margin:0 14px 14px;width:calc(100% - 28px);min-height:52px;font-size:15px}
#posView #posMessage{margin:0 14px 14px}
#cartJump{position:fixed;left:12px;right:12px;bottom:12px;z-index:40;display:none;justify-content:space-between;align-items:center;background:var(--brand);color:#fff;min-height:52px;padding:0 18px;border-radius:14px;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
@media(max-width:760px){
 body[data-mode=app] #appView{padding:70px 12px 30px!important}
 body[data-mode=pos] #appView{padding-bottom:76px!important}
 body[data-mode=pos] #posView>.module-grid{display:flex!important;flex-direction:column;height:auto}
 #posView>.module-grid>.module-card:last-child{border-right:0;border-top:1px solid #d8d4cd}
 body #posProductRows{grid-template-columns:repeat(2,1fr)}
 .mono{height:70px}
 body[data-mode=pos] #cartJump{display:flex}
 .home-grid{grid-template-columns:repeat(3,1fr);gap:22px 4px}
 .home-app{width:100%}
 body[data-mode=home] #homeView{margin-top:4vh}
}`;
st.textContent+=`
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
*{scrollbar-width:thin;scrollbar-color:#cfcac1 transparent}
::selection{background:rgba(179,90,46,.25)}
button:active{transform:scale(.98)}
/* Login */
body:has(#loginView:not(.hidden)){background:linear-gradient(135deg,#143540 0%,#0e1020 45%,#06060d 100%) fixed}
html:has(#loginView:not(.hidden)){background:#06060d}
body:has(#loginView:not(.hidden)) .foot{color:#6f7690}
#loginView{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.4);animation:rise .4s}
#loginView .sub{color:#9aa1b8}
#loginView label{color:#b9c0d4}
#loginView input{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.14)}
#loginView input::placeholder{color:#7c849c}
#loginView input:focus{background:rgba(255,255,255,.12)}
#loginView .link{color:#e0a07e}
/* Sistema de diseño */
body[data-mode]{font-family:Inter,"SF Pro Text",system-ui,-apple-system,"Segoe UI",sans-serif}
body[data-mode] input,body[data-mode] select{background:#f5f4f1;border:1px solid transparent;border-radius:10px;min-height:40px;transition:.15s}
body[data-mode] input:hover,body[data-mode] select:hover{background:#efede8}
body[data-mode] input:focus,body[data-mode] select:focus{background:#fff;border-color:var(--brand);outline:0;box-shadow:0 0 0 4px rgba(179,90,46,.12)}
body[data-mode] label{text-transform:none;letter-spacing:0;font-size:12px;font-weight:600;color:#6a716b}
body[data-mode] button{border-radius:10px;font-weight:600}
body[data-mode] .action-btn{box-shadow:0 1px 2px rgba(0,0,0,.12),inset 0 1px 0 rgba(255,255,255,.18)}
body[data-mode] .soft-btn{background:#fff;border:1px solid #e3dfd8}
body[data-mode] .soft-btn:hover{border-color:#cdc7bd}
body[data-mode=home] .home-app{animation:rise .4s ease both}
body[data-mode=home] .home-app:nth-child(3n+2){animation-delay:.05s}
body[data-mode=home] .home-app:nth-child(3n){animation-delay:.1s}
body[data-mode=app] .workspace-view:not(.hidden),body[data-mode=app] #receiptTile:not(.hidden),body[data-mode=app] #supplierModule:not(.hidden){animation:rise .25s ease}
body[data-mode=app] .module-card{background:#fff;border:1px solid #ebe8e2;border-radius:16px;padding:20px}
body[data-mode=app] .module-card>h3{font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:#8a918b;font-weight:700;margin-bottom:14px}
body[data-mode=app] .module-head h3{font-size:22px;font-weight:700}
body[data-mode=app] .module-head .hint{margin-top:2px}
/* Resumen / indicadores */
body[data-mode=app] .stat{background:#fff;border:1px solid #ebe8e2;border-radius:16px;padding:18px 20px 18px 22px;position:relative}
body[data-mode=app] .stat:before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:3px;border-radius:0 3px 3px 0;background:var(--brand)}
body[data-mode=app] .stat:nth-child(2):before{background:#2f8060}
body[data-mode=app] .stat:nth-child(3):before{background:#c88a2c}
body[data-mode=app] .stat:nth-child(4):before{background:#c0452f}
body[data-mode=app] .stat:nth-child(5):before{background:#4f6bd6}
body[data-mode=app] .stat:nth-child(6):before{background:#7a5ac8}
body[data-mode=app] .stat span{font-weight:600;color:#8a918b;font-size:12px}
body[data-mode=app] .stat strong{font-size:26px;font-weight:700;letter-spacing:-.8px}
/* Tablas */
body[data-mode=app] .table-wrap{border:0;background:transparent;margin-top:6px}
body[data-mode=app] table{border-collapse:separate;border-spacing:0}
body[data-mode=app] th{background:transparent;border-bottom:1px solid #ebe8e2;padding:10px 12px;font-size:11px;color:#8a918b}
body[data-mode=app] td{padding:12px;border-bottom:1px solid #f1eee9}
body[data-mode=app] tbody tr:hover td{background:#faf8f5}
body[data-mode=app] .status{display:inline-flex;align-items:center;gap:6px;background:transparent;padding:0;font-weight:600;color:#b4741f}
body[data-mode=app] .status:before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
body[data-mode=app] .status.paid{color:#2f8060}
body[data-mode=app] .status.overdue{color:#c0452f}
/* Avisos tipo notificación */
body .message.success,body .message.error{position:fixed;top:68px;right:16px;z-index:80;max-width:min(380px,calc(100vw - 32px));margin:0!important;padding:12px 16px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);animation:rise .25s}
body #loginMessage.message{position:static;max-width:none;box-shadow:none;margin-top:14px!important}
@media(max-width:760px){body[data-mode=app] .module-card{padding:16px}body[data-mode=app] .stat strong{font-size:21px}}
`;
document.head.appendChild(st);

const ICON={dashboardView:'📊',posView:'🛒',productsView:'📦',purchasesView:'🚚',customersView:'👥',cashView:'💵',expensesView:'💸',deliveriesView:'🚛',webView:'🌐',reportsView:'📈',teamView:'🪪',auditView:'📋',supplierModule:'🏭',receiptTile:'🧾'};
const names={dashboardView:'Resumen'};
const label=b=>[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
const nm=b=>names[b.dataset.view]||label(b);

/* Home */
const home=document.createElement('section');home.id='homeView';
home.innerHTML='<div class="home-grid">'+[...nav.querySelectorAll('[data-view]')].map(b=>`<button type="button" class="home-app" data-open="${b.dataset.view}"><span class="home-ico">${ICON[b.dataset.view]||'▣'}</span>${nm(b)}</button>`).join('')+'</div><p class="home-foot" id="homeFoot"></p>';
top.after(home);
home.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;const v=b.dataset.open;body.dataset.mode=v==='posView'?'pos':'app';nav.querySelector(`[data-view="${v}"]`).click();});
const hb=document.createElement('button');hb.id='homeBtn';hb.type='button';hb.textContent='‹ Inicio';
top.firstElementChild.prepend(hb);
hb.onclick=()=>{body.dataset.mode='home';sync();};
top.insertBefore($('cashStatus'),$('logoutBtn'));

function sync(){
  if(app.classList.contains('hidden')){delete body.dataset.mode;delete body.dataset.boot;return;}
  if(nav.classList.contains('hidden')){body.dataset.mode='app';body.dataset.boot='1';return;}
  if(!body.dataset.mode||body.dataset.boot){body.dataset.mode='home';delete body.dataset.boot;}
  if(body.dataset.mode!=='home')body.dataset.mode=$('posView').classList.contains('hidden')?'app':'pos';
  const a=nav.querySelector('.nav-btn.active');
  top.querySelector('h2').textContent=a?nm(a):'Centro de operaciones';
  $('homeFoot').textContent=[$('storeName').textContent,$('memberInfo').textContent].filter(Boolean).join(' · ');
}
new MutationObserver(sync).observe(app,{subtree:true,attributes:true,attributeFilter:['class']});
sync();

/* POS: mosaico de productos */
const rows=$('posProductRows');
function tiles(){rows.querySelectorAll('tr').forEach(tr=>{
  if(tr.querySelector('.mono')||!tr.querySelector('[data-add-product]'))return;
  const n=tr.querySelector('b')?.textContent||'?';let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;
  const m=document.createElement('div');m.className='mono';m.style.background=`hsl(${h} 38% 58%)`;m.textContent=n.trim().slice(0,2).toUpperCase();tr.prepend(m);
});}
new MutationObserver(tiles).observe(rows,{childList:true});tiles();
rows.addEventListener('click',e=>{if(e.target.closest('button'))return;e.target.closest('tr')?.querySelector('[data-add-product]')?.click();});

/* POS: teclado numérico (Cant. / Desc. / Pago) */
let mode='qty',buf='',sel=-1,cnt=0;
const pad=document.createElement('div');pad.id='numpad';
pad.innerHTML=['1','2','3','qty:Cant.','4','5','6','disc:Desc.','7','8','9','paid:Pago','.','0','⌫','C'].map(k=>k.includes(':')?`<button type="button" class="mode${k.startsWith('qty')?' on':''}" data-m="${k.split(':')[0]}">${k.split(':')[1]}</button>`:`<button type="button" data-k="${k}">${k}</button>`).join('');
$('checkoutBtn').before(pad);
const lines=()=>[...$('cartRows').querySelectorAll('.cart-line')];
const mark=()=>{const l=lines();l.forEach((x,i)=>x.classList.toggle('sel',i===(sel<0?l.length-1:sel)));};
const setMode=m=>{mode=m;buf='';pad.querySelectorAll('.mode').forEach(b=>b.classList.toggle('on',b.dataset.m===m));};
new MutationObserver(()=>{const l=lines();if(l.length!==cnt){cnt=l.length;sel=-1;buf='';}mark();}).observe($('cartRows'),{childList:true});
$('cartRows').addEventListener('click',e=>{const l=e.target.closest('.cart-line');if(!l||e.target.closest('button'))return;sel=lines().indexOf(l);setMode('qty');mark();});
pad.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.m){setMode(b.dataset.m);return;}
  const k=b.dataset.k;
  if(k==='C')buf='';else if(k==='⌫')buf=buf.slice(0,-1);
  else if(k==='.'){if(!buf.includes('.'))buf=(buf||'0')+'.';}
  else buf=(buf==='0'?'':buf)+k;
  const l=lines(),t=mode==='paid'?$('posPaid'):mode==='disc'?$('posDiscount'):l[sel<0?l.length-1:sel]?.querySelector('[data-qty]');
  if(!t)return;
  if(mode==='qty'){if(Number(buf)>0){t.value=buf;t.dispatchEvent(new Event('change',{bubbles:true}));}}
  else{t.value=buf;if(mode==='disc')t.dispatchEvent(new Event('input',{bubbles:true}));}
});

/* Móvil: barra para saltar al ticket */
const cj=document.createElement('button');cj.id='cartJump';cj.type='button';
cj.innerHTML='<span>🛒 Ver ticket</span><b id="cjTotal">$0.00</b>';document.body.appendChild(cj);
new MutationObserver(()=>{$('cjTotal').textContent=$('posTotal').textContent;}).observe($('posTotal'),{childList:true,characterData:true,subtree:true});
cj.onclick=()=>$('cartRows').closest('.module-card').scrollIntoView({behavior:'smooth'});

/* Avisos: se ocultan solos */
document.querySelectorAll('.message').forEach(el=>{let t;
  new MutationObserver(()=>{clearTimeout(t);if(el.id!=='loginMessage'&&/success|error/.test(el.className))t=setTimeout(()=>{el.className='message';el.textContent='';},6000);}).observe(el,{attributes:true,attributeFilter:['class']});
});
})();
