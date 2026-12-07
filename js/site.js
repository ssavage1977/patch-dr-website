/* the patch dr. — prototype interactivity (vanilla JS, no build step) */
const PD = (() => {
  const BUSINESS = { name:'the patch dr.', short:'the patch dr.', owner:'Dallas', phone:'0422 782 198', email:'speakto@thepatchdr.au',
    abn:'[ABN — Dallas to supply]', area:'St Kilda, Bayside & Melbourne-wide', domains:['thepatchdr.au (live)','patchdoctor.com.au','drpatch.com.au'] };
  const GST_REGISTERED = false; // ASSUMPTION — Dallas to confirm. Flip to true to add 10% GST everywhere.

  /* ---------- safe storage ---------- */
  const mem = {};
  const store = {
    get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : (k in mem ? mem[k] : d); } catch(e){ return k in mem ? mem[k] : d; } },
    set(k, v){ mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  const leads = () => store.get('pd_leads', []);
  const saveLead = (l) => { const a = leads(); a.unshift(l); store.set('pd_leads', a); return l; };
  const updateLead = (id, patch) => { const a = leads().map(l => l.id === id ? Object.assign({}, l, patch) : l); store.set('pd_leads', a); };
  const nextId = () => 'PD-' + String(1000 + leads().length + 1);
  const money = n => '$' + Math.round(n).toLocaleString('en-AU');

  /* ---------- logo ---------- */
  const logoMark = (s=44) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#2A2F31" stroke="#E3263E" stroke-width="2.5"/><path d="M24 11v26M11 24h26" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M24 11v26M11 24h26" stroke="#E3263E" stroke-width="3" stroke-linecap="round"/></svg>`;
  const logo = (root='') => `<a class="logo" href="${root}index.html" aria-label="the patch dr. home">${logoMark(44)}<span class="wm">the patch <i>dr.</i><small>Plastering &amp; Painting</small></span></a>`;

  /* ---------- characters (all original) ---------- */
  const AV = {
    head:   {bg:'#2A2F31', skin:'#F3D9C0', extra:'<path d="M30 64l8 10 8-10" fill="#E3263E"/><path d="M33 66l5 22 5-22z" fill="#E3263E"/><circle cx="31" cy="44" r="8" fill="none" stroke="#FF9AA5" stroke-width="2.5"/><circle cx="49" cy="44" r="8" fill="none" stroke="#FF9AA5" stroke-width="2.5"/><path d="M39 44h2" stroke="#FF9AA5" stroke-width="2.5"/>'},
    quill:  {bg:'#E3263E', skin:'#FBE3CF', extra:'<path d="M54 22l10-14-3 18z" fill="#fff"/><rect x="22" y="36" width="36" height="10" rx="5" fill="#2A2F31" opacity=".9"/><circle cx="32" cy="41" r="2.6" fill="#fff"/><circle cx="48" cy="41" r="2.6" fill="#fff"/>'},
    tally:  {bg:'#A9B1B3', skin:'#F6E7D3', extra:'<circle cx="49" cy="43" r="8.5" fill="none" stroke="#2A2F31" stroke-width="2.5"/><path d="M55 49l7 8" stroke="#2A2F31" stroke-width="2.5"/><circle cx="62" cy="66" r="7" fill="#FF9AA5" stroke="#2A2F31" stroke-width="2"/><text x="62" y="70" text-anchor="middle" font-size="9" font-weight="800" fill="#2A2F31">$</text>'},
    dispatch:{bg:'#FF9AA5', skin:'#F6DCC3', extra:'<path d="M16 44a24 24 0 0 1 48 0" fill="none" stroke="#2A2F31" stroke-width="4"/><rect x="11" y="42" width="8" height="14" rx="4" fill="#2A2F31"/><rect x="61" y="42" width="8" height="14" rx="4" fill="#2A2F31"/><path d="M65 56q0 8-12 9" fill="none" stroke="#2A2F31" stroke-width="2.5"/>'},
    beacon: {bg:'#3C4345', skin:'#F3D9C0', extra:'<path d="M40 6v-3M20 12l-3-3M60 12l3-3M10 26H6M74 26h-4" stroke="#FF9AA5" stroke-width="3" stroke-linecap="round"/><path d="M30 18h20l-4-12H34z" fill="#FF9AA5"/>'},
    chuffed:{bg:'#C41C32', skin:'#FBE0CC', extra:'<path d="M40 4l13 20H27z" fill="#FF9AA5"/><circle cx="40" cy="4" r="3.5" fill="#fff"/><circle cx="14" cy="30" r="3" fill="#fff"/><circle cx="68" cy="22" r="3" fill="#A9B1B3"/><circle cx="62" cy="66" r="3" fill="#2A2F31"/><circle cx="19" cy="62" r="3" fill="#FF9AA5"/><path d="M28 56q12 14 24 0z" fill="#fff"/>'}
  };
  const avatar = (k, size=92) => { const a = AV[k] || AV.head; const mouth = k==='chuffed' ? '' : '<path d="M31 56q9 8 18 0" fill="none" stroke="#2A2F31" stroke-width="2.6" stroke-linecap="round"/>';
    const eyes = (k==='quill') ? '' : '<circle cx="31" cy="44" r="2.8" fill="#2A2F31"/><circle cx="49" cy="44" r="2.8" fill="#2A2F31"/>';
    const eyes2 = (k==='head') ? '' : eyes;
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" role="img" aria-label="${k} avatar"><circle cx="40" cy="40" r="39" fill="${a.bg}"/><ellipse cx="40" cy="46" rx="24" ry="25" fill="${a.skin}"/>${eyes2}${mouth}${a.extra}</svg>`; };

  const dallasSVG = () => `<svg viewBox="0 0 360 430" role="img" aria-label="Illustration of Dallas the Patch Doctor in painter's whites with a doctor's head mirror" style="display:block;margin:0 auto;width:100%;max-width:380px">
    <path d="M40 430c0-80 50-120 140-120s140 40 140 120z" fill="#fff"/>
    <path d="M110 330l-20 100M250 330l20 100" stroke="#DEDEDC" stroke-width="3"/>
    <rect x="120" y="318" width="120" height="112" rx="14" fill="#F1F1F0" stroke="#DEDEDC" stroke-width="3"/>
    <circle cx="150" cy="360" r="9" fill="#E3263E"/><circle cx="188" cy="392" r="6" fill="#A9B1B3"/><circle cx="214" cy="352" r="7" fill="#FF9AA5"/><circle cx="92" cy="388" r="8" fill="#E3263E" opacity=".8"/><circle cx="276" cy="372" r="9" fill="#A9B1B3" opacity=".9"/>
    <path d="M160 296v34l20 14 20-14v-34z" fill="#E7B28E"/>
    <path d="M118 306q62 40 124 0" fill="none" stroke="#FF9AA5" stroke-width="9" stroke-linecap="round"/>
    <path d="M122 312q58 34 116 0" fill="none" stroke="#1D2122" stroke-width="2" stroke-dasharray="3 6"/>
    <ellipse cx="180" cy="190" rx="68" ry="82" fill="#EDBB98"/>
    <ellipse cx="114" cy="196" rx="11" ry="17" fill="#E7B28E"/><ellipse cx="246" cy="196" rx="11" ry="17" fill="#E7B28E"/>
    <path d="M110 170c-8-70 40-104 78-100 48 4 72 40 62 100-14-30-30-44-64-46-30-2-56 14-76 46z" fill="#3A2A22"/>
    <path d="M118 128q62-34 124 0" fill="none" stroke="#2A2F31" stroke-width="12" stroke-linecap="round"/>
    <circle cx="180" cy="116" r="27" fill="#C9CFD0" stroke="#2A2F31" stroke-width="6"/><circle cx="180" cy="116" r="12" fill="#fff" opacity=".7"/>
    <path d="M144 166q16-10 30 0M190 166q16-10 30 0" fill="none" stroke="#3A2A22" stroke-width="6" stroke-linecap="round"/>
    <circle cx="158" cy="184" r="7" fill="#1D2122"/><circle cx="202" cy="184" r="7" fill="#1D2122"/><circle cx="160" cy="182" r="2" fill="#fff"/><circle cx="204" cy="182" r="2" fill="#fff"/>
    <path d="M180 190q-8 22 4 28" fill="none" stroke="#D49C76" stroke-width="4" stroke-linecap="round"/>
    <path d="M142 224q38 44 76 0z" fill="#fff" stroke="#9A5E3E" stroke-width="4" stroke-linejoin="round"/>
    <path d="M148 218q32 14 64 0" fill="none" stroke="#6B5A52" stroke-width="3" opacity=".35"/>
    <g transform="translate(262 330) rotate(24)"><rect x="-6" y="-8" width="12" height="60" rx="5" fill="#8A5A3C"/><path d="M-34 -10h68l-10-20h-48z" fill="#C9CFD0" stroke="#2A2F31" stroke-width="3"/><ellipse cx="0" cy="-34" rx="22" ry="7" fill="#fff"/></g>
  </svg>`;

  /* ---------- chrome ---------- */
  function mount(root='') {
    const bar = document.getElementById('proto-bar');
    if (bar) bar.innerHTML = `<div class="proto"><div class="wrap"><span><b>PROTOTYPE</b>Not live · sample data · built by Claude for Dallas</span><span>Behind the scenes: <a href="${root}hq.html">HQ dashboard</a><a href="${root}pack.html">Strategy pack</a><a href="${root}brand.html">Brand &amp; templates</a><a href="${root}crew.html">The crew</a></span></div></div>`;
    const nav = document.getElementById('nav');
    if (nav) nav.innerHTML = `<div class="wrap">${logo(root)}<button class="burger" aria-label="Menu" aria-expanded="false" id="burger">☰</button><nav class="links" id="links" aria-label="Main">
      <a href="${root}index.html">Home</a><a href="${root}about.html">About</a>
      <span class="dd"><a href="${root}services.html">Services ▾</a><span class="ddm"><a href="${root}services.html#plastering">Plastering &amp; Repairs</a><a href="${root}services.html#painting">Painting</a><a href="${root}services.html#ceilings">Ceilings &amp; Cornices</a><a href="${root}services.html#strata">Strata &amp; Agents</a></span></span>
      <a href="${root}our-work.html">Our Work</a><a href="${root}reviews.html">Reviews</a><a href="${root}faqs.html">FAQs</a><a href="${root}contact.html">Contact</a>
      <a class="btn primary sm" href="${root}contact.html#quote">Get a Free Quote</a></nav></div>`;
    const b = document.getElementById('burger'); if (b) b.onclick = () => { const l = document.getElementById('links'); const o = l.classList.toggle('open'); b.setAttribute('aria-expanded', o); };
    const f = document.getElementById('foot');
    if (f) f.innerHTML = `<footer><div class="wrap"><div class="cols"><div>${logo(root).replace('class="logo"','class="logo" style="color:#fff"')}<p style="margin-top:14px">No Trace Left.<br>Plastering &amp; painting — St Kilda, Bayside &amp; Melbourne-wide.</p></div>
      <div><h4>Contact</h4><p>${BUSINESS.phone}<br>${BUSINESS.email}<br>${BUSINESS.area}</p></div>
      <div><h4>Quick links</h4><p><a href="${root}contact.html#quote">Instant quote</a><br><a href="${root}contact.html#book">Book a visit</a><br><a href="${root}agents.html">Agents &amp; strata</a><br><a href="${root}crew.html">Meet the crew</a></p></div>
      <div><h4>Fine print</h4><p>ABN: ${BUSINESS.abn}<br>Licence / insurance details: [Dallas to supply]<br>Placeholder prices — see note on quote tool.</p></div></div>
      <p style="margin-top:28px;font-size:.82rem;opacity:.7">© ${new Date().getFullYear()} the patch dr. Prototype only. Domains: ${BUSINESS.domains.join(' · ')}</p></div></footer>`;
    chat(root);
  }

  /* ---------- toast ---------- */
  function toast(msg){ let t = document.querySelector('.toast'); if(!t){ t = document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t);} t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove('show'), 3200); }

  /* ---------- pricing engine (PLACEHOLDER ranges; Dallas sets the real ones) ---------- */
  const SERVICES = {
    patch:  {label:'Small patch / hole (up to ~20 cm)', unit:'each', min:55,  max:95},
    medium: {label:'Medium repair (20–60 cm, corner or ceiling)', unit:'each', min:160, max:290},
    large:  {label:'Large repair / re-skim a section (60 cm +)', unit:'each', min:340, max:690},
    room:   {label:'Repaint a room — walls, 2 coats', unit:'rooms', min:380, max:760},
    ceiling:{label:'Repaint ceiling (per room)', unit:'rooms', min:140, max:260},
    trim:   {label:'Skirting, doors & architraves (per room)', unit:'rooms', min:120, max:260},
    whole:  {label:'Whole-home interior repaint', unit:'bedrooms', min:2000, max:3400},
    cornice:{label:'Cornice repair / replace (heritage)', unit:'metres', min:55, max:120},
    bond:   {label:'Bond-back patch & touch-up package', unit:'bedrooms', min:240, max:420}
  };
  const MODS = {
    access:{std:['Standard (≈2.4 m ceilings)',1], high:['High ceilings 2.7 m +',1.15], stair:['Stairwell / void',1.3]},
    finish:{std:['Standard finish',1], premium:['Premium (extra coat + fine sand)',1.12]},
    prep:  {light:['Light prep',1], heavy:['Heavy prep / damaged surface',1.2]},
    when:  {flex:['Flexible',1], week:['This week',1.12], today:['Urgent / next day',1.25]}
  };
  const MIN_CALLOUT = 160;
  const calc = (lines, m) => { let lo=0, hi=0; lines.forEach(l => { const s = SERVICES[l.svc]; lo += s.min * l.qty; hi += s.max * l.qty; });
    const f = MODS.access[m.access][1]*MODS.finish[m.finish][1]*MODS.prep[m.prep][1]*MODS.when[m.when][1];
    lo = Math.max(MIN_CALLOUT, lo*f); hi = Math.max(MIN_CALLOUT*1.4, hi*f); const g = GST_REGISTERED ? 1.1 : 1;
    lo = Math.round(lo*g/5)*5; hi = Math.round(hi*g/5)*5; return {lo, hi, mid:Math.round((lo+hi)/2/5)*5, deposit:Math.round((lo+hi)/2*0.2/5)*5}; };

  function initQuote(){
    const root = document.getElementById('qb'); if(!root) return;
    const state = {lines:[], m:{access:'std', finish:'std', prep:'light', when:'flex'}, last:null};
    const svcSel = root.querySelector('#q-svc'); svcSel.innerHTML = Object.entries(SERVICES).map(([k,v]) => `<option value="${k}">${v.label}</option>`).join('');
    const qty = root.querySelector('#q-qty'), unit = root.querySelector('#q-unit');
    const setUnit = () => unit.textContent = SERVICES[svcSel.value].unit; svcSel.onchange = setUnit; setUnit();
    ['access','finish','prep','when'].forEach(k => { const el = root.querySelector('#m-'+k); el.innerHTML = Object.entries(MODS[k]).map(([v,[t]]) => `<button type="button" class="chip" data-k="${k}" data-v="${v}" aria-pressed="${state.m[k]===v}">${t}</button>`).join('');
      el.onclick = e => { const b = e.target.closest('button'); if(!b) return; state.m[k] = b.dataset.v; el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x===b)); render(); }; });
    root.querySelector('#q-add').onclick = () => { const q = Math.max(1, parseInt(qty.value)||1); state.lines.push({svc:svcSel.value, qty:q}); render(); };
    const list = root.querySelector('#q-lines');
    function render(){
      list.innerHTML = state.lines.length ? state.lines.map((l,i) => `<li><span>${l.qty} × ${SERVICES[l.svc].label}</span><button data-i="${i}" aria-label="Remove line">remove</button></li>`).join('') : '<li class="mut">Add a job above — mix and match as many as you like.</li>';
      list.querySelectorAll('button').forEach(b => b.onclick = () => { state.lines.splice(+b.dataset.i,1); render(); });
      const out = root.querySelector('#q-out');
      if(!state.lines.length){ out.innerHTML = `<small>Estimated range</small><div class="big">$ —</div><small>Add a job to see a number.</small>`; root.querySelector('#q-actions').hidden = true; state.last = null; return; }
      const c = calc(state.lines, state.m); state.last = c;
      out.innerHTML = `<small>Estimated range${GST_REGISTERED?' (inc GST)':''}</small><div class="big">${money(c.lo)} – ${money(c.hi)}</div><small>Typical: about ${money(c.mid)} · Card fees included in price</small>`;
      root.querySelector('#q-actions').hidden = false; root.querySelector('#q-dep').textContent = money(c.deposit);
    }
    render();
    const form = root.querySelector('#q-form');
    form.onsubmit = e => { e.preventDefault(); if(!state.last) return toast('Add at least one job first');
      const fd = new FormData(form); const lead = saveLead({id:nextId(), ts:Date.now(), src:'Website quote tool', name:fd.get('name'), phone:fd.get('phone'), suburb:fd.get('suburb'), notes:fd.get('notes'),
        photos: (root.querySelector('#q-photos').files||[]).length, lines:state.lines.map(l => `${l.qty} × ${SERVICES[l.svc].label}`), low:state.last.lo, high:state.last.hi, status:'New', deposit:state.last.deposit, depositPaid:false});
      PD.lastLead = lead; root.querySelector('#q-done').innerHTML = `<div class="panel" style="margin-top:14px;background:#F3F4F4;border-color:var(--sage)"><b>Thanks ${lead.name||'mate'} — job ${lead.id} is in.</b><p class="note" style="margin:6px 0 0">In the real build Quill (the crew's AI admin) drafts a firm quote from your photos and Dallas approves it, usually same day. Take a peek in the <a href="hq.html">HQ dashboard</a> — your job is already in the inbox.</p><p style="margin:12px 0 0"><button class="btn dark sm" id="q-pay" type="button">Lock it in — pay ${money(lead.deposit)} deposit</button> <a class="btn ghost sm" href="#book">Pick a time</a></p></div>`;
      document.getElementById('q-pay').onclick = () => payModal(lead); toast('Job '+lead.id+' sent to HQ'); };
    const ph = root.querySelector('#q-photos'), pv = root.querySelector('#q-prev');
    ph.onchange = () => { pv.innerHTML = ''; [...ph.files].slice(0,6).forEach(f => { const img = document.createElement('img'); img.style.cssText='width:64px;height:64px;object-fit:cover;border-radius:10px;margin:4px 4px 0 0'; img.alt='Your photo'; img.src = URL.createObjectURL(f); pv.appendChild(img); }); };
  }

  /* ---------- payments (SIMULATED — no card fields, nothing is collected) ---------- */
  function payModal(lead){
    let m = document.getElementById('paymodal'); if(!m){ m = document.createElement('div'); m.id='paymodal'; m.className='modal'; document.body.appendChild(m); }
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="Deposit payment demo"><span class="badge coral">DEMO — nothing is charged or collected</span><h3 style="margin-top:10px">Deposit for ${lead.id}</h3><p>In the live site this button opens a <b>Stripe-hosted checkout</b> (or a PayTo / bank-transfer link). Card details never touch Dallas's website.</p>
      <div class="total" style="margin:14px 0"><small>Deposit due now</small><div class="big">${money(lead.deposit)}</div><small>Balance on completion · invoice auto-created in Xero</small></div>
      <div class="chips" style="margin-bottom:16px"><span class="badge">Visa / Mastercard / eftpos</span><span class="badge">Apple Pay / Google Pay</span><span class="badge">PayTo / bank transfer</span></div>
      <button class="btn primary" id="pm-ok">Simulate successful payment</button> <button class="btn ghost" id="pm-x">Close</button></div>`;
    m.classList.add('open'); m.querySelector('#pm-x').onclick = () => m.classList.remove('open');
    m.querySelector('#pm-ok').onclick = () => { updateLead(lead.id, {depositPaid:true, status:'Deposit paid'}); m.classList.remove('open'); toast('Deposit recorded · HQ updated'); };
  }

  /* ---------- booking ---------- */
  function initBooking(){
    const el = document.getElementById('cal'); if(!el) return; let sel = null;
    const times = ['8:00 am','10:30 am','1:00 pm','3:30 pm']; const days = [];
    for(let i=1; days.length < 10; i++){ const d = new Date(); d.setDate(d.getDate()+i); if(d.getDay()!==0) days.push(d); }
    const taken = new Set((store.get('pd_bookings', [])).map(b => b.key));
    el.innerHTML = days.map(d => { const ds = d.toISOString().slice(0,10); return `<div class="day"><h4>${d.toLocaleDateString('en-AU',{weekday:'short',day:'numeric',month:'short'})}</h4>${times.map((t,j) => { const key = ds+'|'+t; const busy = taken.has(key) || ((d.getDate()*7 + j*3 + d.getMonth()) % 5 === 0); return `<button class="slot" data-key="${key}" data-lab="${d.toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long'})} · ${t}" ${busy?'disabled':''}>${t}</button>`; }).join('')}</div>`; }).join('');
    el.onclick = e => { const b = e.target.closest('.slot'); if(!b || b.disabled) return; el.querySelectorAll('.slot').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; document.getElementById('b-sel').textContent = b.dataset.lab; };
    document.getElementById('b-form').onsubmit = e => { e.preventDefault(); if(!sel) return toast('Pick a time first'); const fd = new FormData(e.target);
      const bk = store.get('pd_bookings', []); bk.push({key:sel.dataset.key, label:sel.dataset.lab, name:fd.get('name')}); store.set('pd_bookings', bk);
      saveLead({id:nextId(), ts:Date.now(), src:'Website booking', name:fd.get('name'), phone:fd.get('phone'), suburb:fd.get('suburb'), notes:'Free on-site assessment', lines:['Free on-site assessment'], low:0, high:0, status:'Booked', booking:sel.dataset.lab});
      sel.disabled = true; sel.classList.remove('sel'); document.getElementById('b-sel').textContent = 'none yet'; sel = null; e.target.reset(); toast('Booked — Google Calendar invite would fire here'); };
  }

  /* ---------- postcode checker ---------- */
  const ZONES = {3182:['St Kilda / St Kilda West','core'],3183:['St Kilda East / Balaclava','core'],3184:['Elwood','core'],3185:['Elsternwick / Ripponlea','core'],3181:['Windsor / Prahran','core'],3205:['South Melbourne','core'],3206:['Albert Park / Middle Park','core'],3207:['Port Melbourne','core'],
    3186:['Brighton','bayside'],3187:['Brighton East','bayside'],3188:['Hampton','bayside'],3191:['Sandringham','bayside'],3192:['Cheltenham','bayside'],3193:['Black Rock / Beaumaris','bayside']};
  function initZone(){ const f = document.getElementById('zone-form'); if(!f) return; f.onsubmit = e => { e.preventDefault(); const pc = parseInt(f.pc.value); const z = ZONES[pc]; const o = document.getElementById('zone-out');
    o.innerHTML = z ? `<b>${z[0]} — ${z[1]==='core'?'we’re right around the corner.':'Bayside run — we’re there regularly.'}</b> No call-out fee for quotes in this area.` : `Not on our regular run, but we’re Melbourne-wide — pop it in the quote tool and Dallas will confirm.`; }; }

  /* ---------- before/after ---------- */
  function initBA(){ document.querySelectorAll('.ba').forEach(b => { const r = b.querySelector('input'); const a = b.querySelector('.after'); r.oninput = () => a.style.clipPath = `inset(0 0 0 ${r.value}%)`; }); }
  const baSVG = (after) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${after?'#E9E9E7':'#D2D2CF'}"/><rect y="236" width="400" height="64" fill="${after?'#B89B72':'#9C8460'}"/><rect y="228" width="400" height="9" fill="#fff"/>${after?'<rect x="250" y="40" width="110" height="130" fill="#D5DADB" stroke="#fff" stroke-width="8"/><path d="M305 40v130M250 105h110" stroke="#fff" stroke-width="5"/>':'<rect x="250" y="40" width="110" height="130" fill="#D5DADB" stroke="#fff" stroke-width="8"/><path d="M305 40v130M250 105h110" stroke="#fff" stroke-width="5"/><path d="M60 70l30 22-14 20 26 18-16 30" fill="none" stroke="#6D6048" stroke-width="3"/><circle cx="130" cy="150" r="30" fill="#7B6B52"/><circle cx="128" cy="148" r="19" fill="#4D4132"/><circle cx="160" cy="210" r="13" fill="#7B6B52"/><path d="M40 190q18-12 36 0" stroke="#7B6B52" stroke-width="5" fill="none"/>'}</svg>`;

  /* ---------- chat (scripted prototype; production = Claude via server-side API, Dallas approves anything binding) ---------- */
  function chat(root=''){
    if (document.getElementById('chat')) return;
    const fab = document.createElement('button'); fab.className = 'chatfab'; fab.textContent = '💬 Ask the crew'; fab.setAttribute('aria-expanded','false');
    const box = document.createElement('div'); box.className = 'chat'; box.id = 'chat'; box.innerHTML = `<header>${avatar('quill',34)}<div><b>Quill</b><div style="font-size:.75rem;opacity:.85">AI assistant on Dallas's team</div></div></header><div class="msgs" id="msgs"></div><div class="quick"><button>How much for a patch?</button><button>Do you do bond-back?</button><button>Are you a robot?</button><button>Talk to Dallas</button></div><form><input aria-label="Message" placeholder="Type a question…" autocomplete="off"><button class="btn dark sm">Send</button></form>`;
    document.body.append(box, fab);
    const msgs = box.querySelector('#msgs'); const say = (t, me) => { const d = document.createElement('div'); d.className = 'msg ' + (me?'me':'bot'); d.innerHTML = t; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; };
    say("G'day! I'm <b>Quill</b>, an AI assistant on Dallas's team — a robot, yes, but Dallas reads every chat and does all the actual plastering. What can I help with?");
    const brain = q => { q = q.toLowerCase();
      if (/robot|ai|human|real person|bot/.test(q)) return "Fair question. I'm an AI — I answer questions, draft quotes and book times. Dallas (a very real human) does the wall work, checks every quote and makes every call that matters. Want him to ring you? <b>0422 782 198</b>.";
      if (/dallas|talk|speak|call|phone/.test(q)) return "Righto — ring or text Dallas on <b>0422 782 198</b>, or leave your number in the <a href='"+root+"index.html#quote'>quote tool</a> and he'll call you back.";
      if (/bond|lease|bump|real estate|agent|rental|tenant/.test(q)) return "Yep — bond-back is a core job: patch, sand, spot-prime and touch-up, usually in one visit. Agents and property managers get a fast-lane: <a href='"+root+"agents.html'>see the agent page</a>.";
      if (/price|cost|how much|quote|\$/.test(q)) return "Small patches usually run from about $55–95 each (placeholder range), with a $160 minimum visit. The <a href='"+root+"index.html#quote'>instant quote tool</a> gives a range in 30 seconds; Dallas firms it up from your photos.";
      if (/area|suburb|where|brighton|elwood|st kilda|bayside/.test(q)) return "St Kilda, Elwood, Balaclava, South Melb, Port Melb and the Bayside strip down to Black Rock — and Melbourne-wide on request. Try the postcode checker on the home page.";
      if (/pay|deposit|card|invoice/.test(q)) return "Pay a small deposit online (card, Apple Pay or bank transfer), balance when you're happy. Invoices go straight to your inbox.";
      return "Good question — I'd rather not guess. Pop it in the <a href='"+root+"index.html#quote'>quote tool</a> or ring Dallas on <b>0422 782 198</b> and a human will sort it.";
    };
    const send = t => { if(!t.trim()) return; say(t, true); setTimeout(() => say(brain(t)), 450); };
    box.querySelector('form').onsubmit = e => { e.preventDefault(); const i = e.target.querySelector('input'); send(i.value); i.value=''; };
    box.querySelector('.quick').onclick = e => { if(e.target.tagName==='BUTTON') send(e.target.textContent); };
    fab.onclick = () => { const o = box.classList.toggle('open'); fab.setAttribute('aria-expanded', o); };
  }

  const ready = fn => document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn);
  return { BUSINESS, GST_REGISTERED, store, leads, saveLead, updateLead, money, logo, logoMark, avatar, dallasSVG, baSVG, mount, toast, SERVICES, initQuote, initBooking, initZone, initBA, payModal, ready };
})();
