
/* =====================================================================
   ICTD Daily Check Report — v3.7
   Backend: same pattern as the Weekly Status Report (n8n + Google Sheets).
   Set API_BASE to the n8n webhook base. Leave it '' to run in local demo
   mode (browser storage only).
   ===================================================================== */
/* Google Sheet backend (recommended): paste the Apps Script Web App URL here after deploying Code.gs.
   Each browser can also connect from the "Connect" button without editing this file. */
const GAS_URL    = '';   // v3.4: the page is served by Apps Script itself (SRU Secure Access Kit) — no public URL needed
const SHEET_URL  = 'https://docs.google.com/spreadsheets/d/1BxNsw79z9XsyPBS6mC78TcsuQooyAzDpDkzLQcCu7lM/edit';
/* Alternative backend: n8n (same as the Weekly Status Report) */
const API_BASE   = '';   // e.g. 'https://elmahdy2020.app.n8n.cloud/webhook'
const SUBMIT_URL = () => API_BASE + '/ictd-daily-submit';
const DATA_URL   = () => API_BASE + '/ictd-daily-data';
const LOCAL_KEY  = 'ictd-daily-check-v1';

const STATUSES = ['Normal','Minor','Major','Critical'];
const RANK = {Normal:0, Minor:1, Major:2, Critical:3};
const ST_COLOR = {Normal:'var(--green)', Minor:'var(--amber)', Major:'var(--orange)', Critical:'var(--red)'};

const TEAM_NAMES = ['Abd Alazez Al Awaji','Ammar Al Rowedan','Asma Alolayan','Azzam Al Aqeel','Inshrah Almutairi',
  'Mohamed ElMahdy','Mohamed Hassanein','Mohamed Nawaz','Mohamed Saleh','Nayed Alrashidi','Shatha Albusayli'];

/* ---------- Unit checklists (edit here to add / rename services) ---------- */
const I = (g,n,u,extra) => Object.assign({g, n, u:u||'', a:'', s:'Normal', t:'', e:''}, extra||{});
const UNITS = [
  { code:'DSSC', label:'Digital Services and Support Center', name:'DSSC — Digital Services and Support Center', color:'var(--dssc)', icon:'server',
    ssl:false, absence:true, phones:true, owner:'Mohamed Hassanein',
    template:[
      I('Web Interface Access','University Website','https://sr.edu.sa'),
      I('Web Interface Access','E-Learning','https://elu.sr.edu.sa/login/index.php'),
      I('Web Interface Access','SRU Portal','https://mysru.sr.edu.sa/'),
      I('Web Interface Access','Edu Gate','https://sis.sr.edu.sa/ereg/public/login.xhtml'),
      I('Web Interface Access','IBM Maximo','https://eam-sru.com/maximo/webclient/login/login.jsp?welcome=true'),
      I('Web Interface Access','HR Fiori','https://fiori2.wisys.com.sa/'),
      I('Web Interface Access','V-Center','https://vcenter65.sr.edu.sa/'),
      I('Web Interface Access','Service Desk','https://sd.sr.edu.sa/'),
      I('Web Interface Access','CS system','https://cs.sr.edu.sa/start'),
      I('Hosts and Physical Servers','DHCP Server','',{t:'Checked for connectivity'}),
      I('Hosts and Physical Servers','Palm Secure Server','',{t:'Checked for connectivity'}),
      I('Hosts and Physical Servers','V-Center Hosts',''),
      I('Domains','Staff Domain','',{t:'Active Directory, DNS services and Replication'}),
      I('Domains','Student Domain','',{t:'Active Directory, DNS, DHCP services and Replication'}),
      I('Backup','Veeam Backup','',{t:'Checked for connectivity'}),
      I('Backup','Daily Backup',''),
      I('Backup','Weekly Backup (On Tape)',''),
      I('Solutions','DR Site - Cloud',''),
      I('Solutions','Service Desk','',{t:'Checked — done'}),
      I('Solutions','Print Solution','',{t:'Checked — done'}),
      I('Solutions','Agents for Contact Center','',{t:'Checked — done'}),
      I('Quarantine Devices','Polycom Devices','',{t:'No quarantine issue today'}),
    ]},
  { code:'AAU', label:'Application and Automation Unit', name:'AAU — Application and Automation Unit', color:'var(--aau)', icon:'globe',
    ssl:true, events:false, owner:'Mohamed Saleh',
    template:[
      I('Web Interface Access','University Website','https://sr.edu.sa',{e:'2027-01-13'}),
      I('Web Interface Access','Electronic Gate','https://mysru.sr.edu.sa/',{a:'http://10.1.108.156/', e:'2027-01-13'}),
      I('Web Interface Access','Medad Platform','https://sm.sr.edu.sa',{e:'2026-11-05'}),
      I('Web Interface Access','IBM Maximo','https://eam-sru.com/maximo/webclient/login/login.jsp?welcome=true',{e:'2027-03-07'}),
      I('Web Interface Access','HR Fiori','https://fiori2.wisys.com.sa/',{a:'https://fiori2.wisys.com.sa/sap/bc/ui5_ui5/ui2/ushell/shells/abap/FioriLaunchpad.html?saml2=disabled', e:'2026-11-19'}),
      I('Web Interface Access','New Edu Gate (SIS)','https://sis.sr.edu.sa/ereg/public/login.xhtml',{e:'2027-01-13'}),
      I('Web Interface Access','V-Center','https://vcenter65.sr.edu.sa/'),
      I('Web Interface Access','Service Desk','https://sd.sr.edu.sa/',{e:'2027-01-13'}),
      I('Web Interface Access','CS system','https://cs.sr.edu.sa/start',{a:'http://10.1.108.98 (reverse proxy)', e:'2027-01-13'}),
      I('Web Interface Access','E-Learning','https://elu.sr.edu.sa/login/index.php',{e:'2027-01-13'}),
      I('Web Interface Access','ESL','http://esl.sr.edu.sa/',{e:'2027-01-13'}),
      I('Web Interface Access','Admission Exam','https://admission-exam.sr.edu.sa/login/index.php',{e:'2027-01-13'}),
      I('Web Interface Access','Exam Center','https://ec.sr.edu.sa/login/index.php',{e:'2027-01-13'}),
      I('Web Interface Access','Library','https://lib.sr.edu.sa/opac890/index.aspx',{e:'2027-01-13'}),
      I('Web Interface Access','Suspend Email & E-Learning Account','http://10.1.100.130/accounts/login/?next=/'),
      I('MOE Application','MOE Portal','http://10.1.107.152:8080',{a:'General: http://10.1.107.152 · Employee: /employees/ · Staff: /teachingstaff · Institute: /institute'}),
      I('MOE Application','Skills in Medicine','https://sim.sr.edu.sa/sim-src/',{e:'2027-01-13'}),
      I('MOE Application','Digital Signature System','http://10.1.103.50:81/login?next=/slide/10'),
      I('MOE Application','Community Responsibility Initiatives','https://community.sr.edu.sa/',{a:'http://10.1.108.45:5173/', e:'2027-01-13'}),
      I('Self Service','Reset Password (Main Page)','https://rp.sr.edu.sa/reset_password.html',{e:'2027-01-13'}),
      I('Self Service','Reset Password (STD)','https://rpst.sr.edu.sa/',{e:'2027-01-13'}),
      I('Self Service','Reset Password (Staff)','https://rpsf.sr.edu.sa/',{e:'2027-01-13'}),
      I('Test','Exam Center (Test)','https://ec-test.sr.edu.sa/'),
    ]},
  // v3.4 — Network and Security Unit (from the "Daily Health Check Report" email of the Network & Security Unit)
  { code:'NSU', label:'Network and Security Unit', name:'NSU — Network and Security Unit', color:'var(--noc)', icon:'shield-check',
    ssl:false, events:false, owner:'Mohamed Nawaz', images:true,
    template:[
      I('Internet-WAN','STC Link',''),
      I('Internet-WAN','Mobily Link',''),
      I('Internet-WAN','KACST Link',''),
      I('Internet-WAN','Site-to-Site VPN MOE',''),
      I('Internet-WAN','A10 - Published Servers',''),
      I('Infrastructure','P1 Access Switches',''),
      I('Infrastructure','P2 Access Switches',''),
      I('Infrastructure','P3 Access Switches',''),
      I('Infrastructure','P4 Access Switches',''),
      I('Infrastructure','P5 Access Switches',''),
      I('Infrastructure','Distribution Switches P1-P3-P5',''),
      I('Infrastructure','Distribution P1-P3-P5 CPU',''),
      I('Infrastructure','Distribution Switches P2-P4',''),
      I('Infrastructure','Core Nexus',''),
      I('Infrastructure','UCS Chassis',''),
      I('Infrastructure','Storage Infrastructure - EMC',''),
      I('Wireless Network','WLC',''),
      I('Wireless Network','SAC Link',''),
      I('Wireless Network','FAC Link',''),
      I('Wireless Network','Student Wireless',''),
      I('Wireless Network','Voice Wireless',''),
      I('Wireless Network','Employee Wireless',''),
      I('Wireless Network','SAC APs','',{t:'35/35 online'}),
      I('Wireless Network','FAC APs','',{t:'124/124 online'}),
      I('Wireless Network','Campus APs','',{t:'255 working'}),
      I('Wireless Clients','Clients at SAC','',{t:'Number of clients: '}),
      I('Wireless Clients','Clients at FAC','',{t:'Number of clients: '}),
      I('Wireless Clients','Clients at SRC-Student (University)','',{t:'Number of clients: '}),
      I('UC','IP Phones Registration',''),
      I('UC','SIP Land Lines',''),
      I('UC','Cisco Jabber',''),
      I('UC','UC Contact Center - Inside','',{t:'* then Dial'}),
      I('UC','UC Outside',''),
      I('Firewalls','FAC Forti Firewall',''),
      I('Firewalls','SAC Forti Firewall',''),
    ]},
];
const unitBy = c => UNITS.find(u=>u.code===c);

/* ---------- Utilities ---------- */
const $ = id => document.getElementById(id);
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function safeUrl(u){
  u = String(u||'').trim(); if(!u) return '#';
  if(/^https?:\/\//i.test(u)) return u;
  if(/^[a-z][a-z0-9+.-]*:/i.test(u)) return '#';          // block javascript:, data:, etc.
  return 'http://' + u;
}
function linkify(t){
  return esc(t).replace(/(https?:\/\/[^\s<>"'·]+)/g, m=>`<a href="${m}" target="_blank" rel="noopener noreferrer">${m}</a>`);
}
function escBr(s){ return esc(s).replace(/\n/g,'<br>'); }
function toast(msg){
  const t = $('toast'); t.innerHTML = '<i data-lucide="check-circle-2"></i> <span></span>';
  t.querySelector('span').textContent = msg; t.style.display = 'flex'; icons();
  clearTimeout(window._tt); window._tt = setTimeout(()=>{ t.style.display='none'; }, 2800);
}
function icons(){ if(window.lucide) lucide.createIcons(); }
// Local-safe dates (never toISOString — it shifts to UTC and can roll the day back)
function toISO(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function parseISO(s){ const m=String(s).slice(0,10).split('-'); return new Date(+m[0], +m[1]-1, +m[2]); }
function todayISO(){ return toISO(new Date()); }
function addDays(iso, n){ const d=parseISO(iso); d.setDate(d.getDate()+n); return toISO(d); }
function daysBetween(a, b){ return Math.round((parseISO(b)-parseISO(a))/86400000); }
function fmtDay(iso, short){
  if(!iso) return '—';
  return parseISO(iso).toLocaleDateString('en-GB', short ? {weekday:'short', day:'2-digit', month:'short'} : {weekday:'long', day:'2-digit', month:'long', year:'numeric'});
}
function fmtDate(iso){ return iso ? parseISO(iso).toLocaleDateString('en-GB',{day:'2-digit', month:'short', year:'numeric'}) : '—'; }
function worst(items){ return items.reduce((w,i)=> RANK[i.s] > RANK[w] ? i.s : w, 'Normal'); }
function countBy(items){ const c={Normal:0,Minor:0,Major:0,Critical:0}; items.forEach(i=>{ c[i.s]=(c[i.s]||0)+1; }); return c; }
function sslState(expiry, onDate){
  if(!expiry) return {txt:'—', cls:'st-None', days:null};
  const d = daysBetween(onDate || todayISO(), expiry);
  if(d < 0)   return {txt:'Expired', cls:'st-Critical', days:d};
  if(d <= 30) return {txt:'Valid · '+d+'d', cls:'st-Critical', days:d};
  if(d <= 60) return {txt:'Valid · '+d+'d', cls:'st-Major', days:d};
  if(d <= 90) return {txt:'Valid · '+d+'d', cls:'st-Minor', days:d};
  return {txt:'Valid', cls:'st-Normal', days:d};
}
function nameOptions(sel){
  const names = TEAM_NAMES.slice(); if(sel && !names.includes(sel)) names.push(sel);
  return '<option value="">— Select —</option>' + names.map(n=>`<option${n===sel?' selected':''}>${esc(n)}</option>`).join('');
}
function linesToList(t){ return String(t||'').split('\n').map(l=>l.replace(/^\s*\d+\.\s*/,'').trim()).filter(Boolean); }
function listToLines(a){ return a.map((v,i)=>(i+1)+'. '+v).join('\n'); }
const ABS_REASONS = ['Annual Leave','Sick Leave','Emergency Leave','Training / Course','Business Trip / Mission','Remote / Off-site','Other','Late'];
function absToLines(a){ return a.map((x,i)=>(i+1)+'. '+[x.n, x.r, x.t].filter(Boolean).join(' — ')).join('\n'); }
function linesToAbs(t){ return linesToList(t).map(l=>{ const p=l.split(' — '); return {n:p[0]||'', r:p[1]||'', t:p.slice(2).join(' — ')}; }); }
const OTHER = '__other__';
function supToLines(a){ return a.map((x,i)=>(i+1)+'. '+[x.n, x.t].filter(Boolean).join(' — ')).join('\n'); }
function linesToSup(t){
  return linesToList(t).map(l=>{ const p=l.split(' — '); return {n:(p[0]||'').trim(), t:p.slice(1).join(' — ').trim()}; }).filter(x=>x.n);
}
function supChips(text){
  const a = linesToSup(text);
  return a.map(x=>`<span class="abs-chip">${esc(x.n)}${x.t?` <em>· ${esc(x.t)}</em>`:''}</span>`).join('');
}
function absText(a){ return a.map(x=>x.n + (x.r?' ('+x.r+(x.t?' — '+x.t:'')+')':(x.t?' ('+x.t+')':''))).join('; '); }
function fmtTs(ts){ const d=new Date(ts); return isNaN(d) ? String(ts) : d.toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hour12:false}); }
function isWorkDay(iso){ const d=parseISO(iso).getDay(); return d>=0 && d<=4; } // Sun–Thu

/* ---------- Data layer ---------- */
const GAS_KEY = 'ictd-daily-gas-url';
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k,v){ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){} }
const GAS = (GAS_URL || lsGet(GAS_KEY) || '').trim();
const BOOT = (window.__SRU && typeof window.__SRU === 'object') ? window.__SRU : {};
const IN_APPS_SCRIPT = !!(window.google && google.script && google.script.run);
const BACKEND = IN_APPS_SCRIPT ? 'gsr' : (GAS ? 'gas' : (API_BASE ? 'n8n' : 'local'));
const REMOTE_GS = BACKEND === 'gsr' || BACKEND === 'gas';
const ME_EMAIL = String(BOOT.email || '').toLowerCase();
// signed-in account -> name in the team list (used as the default "Submitted By")
const EMAIL_NAMES = {
  'm.elmahdy@sr.edu.sa':'Mohamed ElMahdy', 'm.omar@sr.edu.sa':'Mohamed Hassanein', 'm.saleh@sr.edu.sa':'Mohamed Saleh',
  'n.nawaz@sr.edu.sa':'Mohamed Nawaz', 'a.alrowedan@sr.edu.sa':'Ammar Al Rowedan',
  'n.alrashidi@sr.edu.sa':'Nayed Alrashidi', 'a.alawaji@sr.edu.sa':'Abd Alazez Al Awaji', 'a.alaqeel@sr.edu.sa':'Azzam Al Aqeel'
};
/* v4.8 — role + units of the signed-in user (from AllowedUsers; checked again on the server for every write) */
const ME = (BOOT.me && BOOT.me.role) ? BOOT.me : {email:ME_EMAIL, role:(BOOT.email ? 'editor' : 'admin'), units:['ALL'], name:''};
const ME_NAME = EMAIL_NAMES[ME_EMAIL] || (ME.name && TEAM_NAMES.includes(ME.name) ? ME.name : '') || '';
const IS_ADMIN = ME.role === 'admin', IS_VIEWER = ME.role === 'viewer';
function canEdit(unit){ return IS_ADMIN || (ME.role === 'editor' && (ME.units.includes('ALL') || ME.units.includes(unit))); }
// google.script.run as a promise (every server function re-checks the access list)
function gsr(fn, ...args){
  return new Promise((res, rej)=>{
    google.script.run.withSuccessHandler(res)
      .withFailureHandler(e=>rej(new Error((e && e.message) || String(e))))[fn](...args);
  });
}
const LOCAL_MODE = BACKEND === 'local';
let _mem = null, _cache = null, _cacheAt = 0, _online = null;

function localLoad(){
  if(_mem) return _mem;
  try{ const raw = localStorage.getItem(LOCAL_KEY); _mem = raw ? JSON.parse(raw) : null; }catch(e){ _mem = null; }
  if(!_mem){ _mem = seedRows(); localSave(); }
  return _mem;
}
function localSave(){ try{ localStorage.setItem(LOCAL_KEY, JSON.stringify(_mem)); }catch(e){} }

// Sheet row <-> record. Key "YYYY-MM-DD|UNIT" is the upsert key (also immune to Sheets date reformatting).
function toRow(r){
  return { Key:r.date+'|'+r.unit, Date:r.date, Unit:r.unit, Status:r.status, CheckTime:r.time,
    Items:JSON.stringify(r.items), Normal:r.counts.Normal, Minor:r.counts.Minor, Major:r.counts.Major, Critical:r.counts.Critical,
    MainTasks:listToLines(r.tasks), HotIssues:listToLines(r.hot), NotAvailable:absToLines(r.absent||[]), Attachments:(r.att&&r.att.length)?JSON.stringify(r.att):'', Files:(r.files&&r.files.length)?JSON.stringify(r.files):'', CiscoPhones:(r.phones&&r.phones.length)?JSON.stringify(r.phones):'', Notes:r.notes, MorningSupport:r.support,
    SubmittedBy:r.by, Timestamp:r.ts };
}
function fromRow(row){
  const key = String(row.Key||''); const [date, unit] = key.includes('|') ? key.split('|') : [String(row.Date||'').slice(0,10), row.Unit];
  let items = []; try{ items = JSON.parse(row.Items||'[]'); }catch(e){}
  return { date, unit, status: row.Status || worst(items), time: row.CheckTime||'', items,
    counts: countBy(items), tasks: linesToList(row.MainTasks), hot: linesToList(row.HotIssues), absent: linesToAbs(row.NotAvailable), att: parseAtt(row.Attachments), files: parseAtt(row.Files), phones: parseAtt(row.CiscoPhones),
    notes: row.Notes||'', support: row.MorningSupport||'', by: row.SubmittedBy||'', ts: row.Timestamp||'' };
}

async function fetchAll(force){
  if(LOCAL_MODE) return localLoad().map(fromRow);
  if(!force && _cache && Date.now()-_cacheAt < 15000) return _cache;
  sheetLoading(+1);
  try{
    let rows;
    if(BACKEND==='gsr') rows = await gsr('apiList');
    else {
      const res = await fetch(BACKEND==='gas' ? GAS : DATA_URL(), {method:'GET', redirect:'follow'});
      if(!res.ok) throw new Error('HTTP '+res.status);
      rows = await res.json();
    }
    if(rows && rows.ok === false) throw new Error(rows.error||'Sheet error');
    _cache = (Array.isArray(rows)?rows:[]).filter(r=>r.Key||r.Date).map(fromRow).filter(r=>r.date && r.unit);
    _cacheAt = Date.now(); setConn(true);
  }catch(e){ setConn(false, e.message); toast('Could not load data from the Google Sheet. Check your connection.'); _cache = _cache || []; }
  finally{ sheetLoading(-1); }
  return _cache;
}
// v3.4 — glow on "Get from Sheet" (and the connection dot) while any read from the Sheet is in progress
let _loadingN = 0;
function sheetLoading(d){
  _loadingN = Math.max(0, _loadingN + d);
  const on = _loadingN > 0, b = document.getElementById('btn-load-day'), bar = document.getElementById('conn-bar');
  if(b){ b.classList.toggle('loading', on); b.disabled = on; b.querySelector('.ld-lbl').textContent = on ? 'Loading…' : 'Get from Sheet'; b.setAttribute('aria-busy', on); }
  if(bar) bar.classList.toggle('syncing', on);
}
// Apps Script: text/plain avoids a CORS preflight; the script still parses the JSON body
async function gasPost(payload){
  if(BACKEND==='gsr'){
    const out = payload.action==='save'   ? await gsr('apiSave', payload.row)
              : payload.action==='delete' ? await gsr('apiDelete', payload.key)
              : payload.action==='upload' ? await gsr('apiUpload', payload)
              : {ok:false, error:'Unknown action'};
    if(!out || out.ok === false) throw new Error((out && out.error) || 'Request failed');
    return out;
  }
  const res = await fetch(GAS, {method:'POST', redirect:'follow', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(payload)});
  const out = await res.json();
  if(!out || out.ok === false) throw new Error((out && out.error) || 'Save failed');
  return out;
}
async function saveRecord(rec){
  const row = toRow(rec);
  if(LOCAL_MODE){
    const rows = localLoad(); const i = rows.findIndex(r=>r.Key===row.Key);
    if(i>=0) rows[i]=row; else rows.push(row); localSave(); return;
  }
  if(REMOTE_GS) await gasPost({action:'save', row});
  else {
    const res = await fetch(SUBMIT_URL(), {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(row)});
    if(!res.ok) throw new Error('Save failed');
  }
  await fetchAll(true);
}
async function deleteRecord(date, unit){
  const key = date+'|'+unit;
  if(LOCAL_MODE){ _mem = localLoad().filter(r=>r.Key!==key); localSave(); return; }
  if(REMOTE_GS) await gasPost({action:'delete', key});
  else throw new Error('Delete is available with the Google Sheet connection.');
  await fetchAll(true);
}

/* ---------- Connection bar ---------- */
function setConn(ok, msg){
  _online = ok;
  const bar = $('conn-bar'), txt = $('conn-text');
  bar.classList.remove('ok','local','err');
  if(LOCAL_MODE){
    bar.classList.add('local');
    txt.innerHTML = 'Not connected — entries are saved in <b>this browser only</b>. Click <b>Connect</b> and paste the Google Sheet Web App URL.';
  } else if(ok){
    bar.classList.add('ok');
    txt.innerHTML = BACKEND==='gsr'
      ? '🔒 Secure access — signed in as <b dir="ltr">' + esc(ME_EMAIL || 'university account') + '</b> · every save is stored in Google Sheet <b>ICTD Daily Check Report - Data</b>.'
      : 'Connected to Google Sheet <b>ICTD Daily Check Report - Data</b>' + (BACKEND==='n8n' ? ' (via n8n)' : '') + ' — every save is stored there.';
  } else {
    bar.classList.add('err');
    txt.innerHTML = 'Cannot reach the Google Sheet' + (msg ? ' (' + esc(msg) + ')' : '') + (BACKEND==='gsr' ? '. Reload the page; if it continues, contact the platform owner.' : '. Check the Web App deployment.');
  }
  $('conn-set').querySelector('span').textContent = LOCAL_MODE ? 'Connect' : 'Change connection';
  $('conn-set').hidden = !!GAS_URL || BACKEND==='gsr';   // connection is built into the page
}
$('conn-set').onclick = async ()=>{
  const cur = GAS || '';
  const url = prompt('Paste the Google Apps Script Web App URL (ends with /exec).\nLeave empty to disconnect this browser.', cur);
  if(url === null) return;
  const u = url.trim();
  if(u && !/^https:\/\/script\.google(usercontent)?\.com\/.+/.test(u)){ toast('That does not look like an Apps Script Web App URL.'); return; }
  if(u){
    try{ const r = await fetch(u, {redirect:'follow'}); const j = await r.json(); if(!Array.isArray(j)) throw new Error((j&&j.error)||'Unexpected reply'); }
    catch(e){ if(!confirm('Could not verify the URL ('+e.message+'). Save it anyway?')) return; }
  }
  lsSet(GAS_KEY, u || null); location.reload();
};
const findRec = (all, date, unit) => all.find(r=>r.date===date && r.unit===unit) || null;
function lastBefore(all, date, unit){
  return all.filter(r=>r.unit===unit && r.date<date).sort((a,b)=>b.date.localeCompare(a.date))[0] || null;
}
function reportDays(all){ return [...new Set(all.map(r=>r.date))].sort(); }

/* Seed: the two reports received by email on Sun 04 Oct 2026 (local demo mode only) */
function seedRows(){
  const tpl = c => JSON.parse(JSON.stringify(unitBy(c).template));
  const dssc = tpl('DSSC');
  const set = (arr,n,s,t)=>{ const it=arr.find(i=>i.n===n); if(it){ it.s=s; if(t!=null) it.t=t; } };
  set(dssc,'V-Center Hosts','Minor','Host03, Host06, Host13 have a RAM issue');
  set(dssc,'Weekly Backup (On Tape)','Minor','Implementing new backup jobs');
  set(dssc,'DR Site - Cloud','Normal','Waiting for renewal');
  const aau = tpl('AAU');
  const mk = (unit, items, o) => toRow(Object.assign({date:'2026-10-04', unit, items, status:worst(items), counts:countBy(items),
    tasks:[], hot:[], absent:[], notes:'', support:'', by:'', ts:'2026-10-04T09:00:00'}, o));
  return [
    mk('DSSC', dssc, {time:'09:00', notes:'All VMs are healthy. All systems working perfectly.', support:'1. Ammar Al Rowedan — 7 AM morning support\n2. Shatha — 7 AM morning support', by:'Mohamed Hassanein'}),
    mk('AAU', aau, {time:'09:00', notes:'All systems are working fine.', by:'Mohamed Saleh',
      tasks:['Exam Center Plugin','Data Center App','Service Desk Tickets','// Portal: Booking System','Moodle, Website','// Student Guide (server preparing)','// Integration with NELC']}),
  ];
}

/* =====================================================================
   SUBMIT VIEW
   ===================================================================== */
let formItems = [];   // working copy
let dirty = false;

$('f-unit').innerHTML = (UNITS.filter(u=>canEdit(u.code)).length ? UNITS.filter(u=>canEdit(u.code)) : UNITS).map(u=>`<option value="${u.code}">${esc(u.name)}</option>`).join('');
$('f-name').innerHTML = nameOptions('');
$('f-date').value = todayISO();
$('f-date').max = todayISO();

function addListRow(id, val){
  const c = $(id); const row = document.createElement('div'); row.className='list-row';
  row.innerHTML = `<span class="num"></span><input type="text" value="${esc(val||'')}" placeholder="${esc(c.dataset.placeholder||'')}"><button type="button" class="btn-remove" title="Remove">✕</button>`;
  row.querySelector('.btn-remove').onclick = ()=>{ row.remove(); renum(c); refreshHot(); dirty=true; };
  c.appendChild(row); renum(c); return row;
}
function renum(c){ c.querySelectorAll('.num').forEach((n,i)=>n.textContent=i+1); }
function setList(id, arr){ $(id).innerHTML=''; (arr&&arr.length?arr:['']).forEach(v=>addListRow(id,v)); refreshHot(); }
function getList(id){ return [...$(id).querySelectorAll('input')].map(i=>i.value.trim()).filter(Boolean); }
function refreshHot(){ $('lbl-hot').classList.toggle('on', getList('list-hot').length>0); }
document.querySelectorAll('.btn-add[data-target]').forEach(b=>b.onclick=()=>{ addListRow(b.dataset.target,'').querySelector('input').focus(); });
$('list-hot').addEventListener('input', refreshHot);
$('team-list').innerHTML = TEAM_NAMES.map(n=>`<option value="${esc(n)}">`).join('');
function addAbsRow(x){
  x = x||{}; const c = $('list-absent'); const row = document.createElement('div'); row.className='list-row abs-row';
  row.innerHTML = `<span class="num"></span>
    <input type="text" data-a="n" list="team-list" value="${esc(x.n||'')}" placeholder="Team member name" aria-label="Team member">
    <select data-a="r" aria-label="Reason"><option value="">— Reason —</option>${ABS_REASONS.map(r=>`<option${r===x.r?' selected':''}>${r}</option>`).join('')}</select>
    <input type="text" data-a="t" value="${esc(x.t||'')}" placeholder="Note (optional, e.g., back on 08 Oct)" aria-label="Note">
    <button type="button" class="btn-remove" title="Remove">✕</button>`;
  row.querySelector('.btn-remove').onclick = ()=>{ row.remove(); renum(c); dirty=true; };
  c.appendChild(row); renum(c); return row;
}
function setAbs(a){ $('list-absent').innerHTML=''; (a&&a.length?a:[{}]).forEach(addAbsRow); }
function getAbs(){
  return [...$('list-absent').querySelectorAll('.abs-row')].map(r=>({
    n:r.querySelector('[data-a="n"]').value.trim(), r:r.querySelector('[data-a="r"]').value, t:r.querySelector('[data-a="t"]').value.trim().replace(/ — /g,' - ')
  })).filter(x=>x.n);
}
function addSupRow(x){
  x = x||{}; const c = $('list-support'); const row = document.createElement('div'); row.className='list-row sup-row';
  const known = !x.n || TEAM_NAMES.includes(x.n);
  row.innerHTML = `<span class="num"></span>
    <select data-p="n" aria-label="Team member"><option value="">— Select team member —</option>
      ${TEAM_NAMES.map(n=>`<option${n===x.n?' selected':''}>${esc(n)}</option>`).join('')}
      <option value="${OTHER}"${known?'':' selected'}>Other (type name)…</option></select>
    <input type="text" data-p="o" value="${known?'':esc(x.n)}" placeholder="Type the name" aria-label="Other name" ${known?'hidden':''}>
    <input type="text" data-p="t" value="${esc(x.t||'')}" placeholder="Task / event (optional, e.g., 7 AM support, Orientation Day)" aria-label="Task or event">
    <button type="button" class="btn-remove" title="Remove">✕</button>`;
  const sel = row.querySelector('select'), oth = row.querySelector('[data-p="o"]');
  sel.onchange = ()=>{ oth.hidden = sel.value!==OTHER; if(!oth.hidden) oth.focus(); dirty=true; };
  row.querySelector('.btn-remove').onclick = ()=>{ row.remove(); renum(c); dirty=true; };
  c.appendChild(row); renum(c); return row;
}
function setSup(text){ $('list-support').innerHTML=''; const a=linesToSup(text); (a.length?a:[{}]).forEach(addSupRow); }
function getSup(){
  return supToLines([...$('list-support').querySelectorAll('.sup-row')].map(r=>{
    const v = r.querySelector('select').value;
    const n = v===OTHER ? r.querySelector('[data-p="o"]').value.trim() : v;
    return {n:n.replace(/ — /g,' - '), t:r.querySelector('[data-p="t"]').value.trim().replace(/ — /g,' - ')};
  }).filter(x=>x.n));
}
$('btn-add-support').onclick = ()=>{ addSupRow().querySelector('select').focus(); dirty=true; };
$('list-support').addEventListener('input', ()=>dirty=true);
$('btn-add-absent').onclick = ()=>{ addAbsRow().querySelector('input').focus(); dirty=true; };
$('list-absent').addEventListener('input', ()=>dirty=true);

function renderChecklist(){
  const unit = unitBy($('f-unit').value);
  const showEv = unit.events !== false;
  $('wrap-support').style.display = showEv ? '' : 'none';
  $('wrap-absent').style.display = unit.absence ? '' : 'none';
  $('wrap-phones').style.display = unit.phones ? '' : 'none';
  $('wrap-att').style.display = unit.images ? '' : 'none';
  const groups = [...new Set(formItems.map(i=>i.g))];
  // v3.4 — a group shows the URL / Address column only if at least one of its items has a URL
  const colsFor = hasUrl => `<div class="item-cols ${unit.ssl?'':'nossl'} ${hasUrl?'':'nourl'}"><span>Service / Device</span>${hasUrl?'<span>URL / Address</span>':''}<span>Notes</span>${unit.ssl?'<span>SSL Expiry</span>':''}<span>Operation State</span><span></span></div>`;
  const date = $('f-date').value;
  $('checklist').innerHTML = groups.map(g=>{
    const rows = formItems.map((it,idx)=>({it,idx})).filter(x=>x.it.g===g);
    const hasUrl = rows.some(x=>String(x.it.u||'').trim());
    const cols = colsFor(hasUrl);
    return `<div class="grp">
      <div class="grp-head"><i data-lucide="folder-check"></i> ${esc(g)} <span class="n">${rows.length} item${rows.length!==1?'s':''}</span><span class="sp"></span>
        <button type="button" class="btn secondary sm" data-grp-normal="${esc(g)}" style="padding:5px 10px;font-size:11.5px;">All Normal</button></div>
      ${cols}
      ${rows.map(({it,idx})=>{
        const ssl = sslState(it.e, date);
        return `<div class="item ${unit.ssl?'':'nossl'} ${hasUrl?'':'nourl'} ${it.s!=='Normal'?'flag':''}" data-idx="${idx}">
          <div class="nm"><input type="text" data-f="n" value="${esc(it.n)}" title="${esc(it.n)}" aria-label="Service name"></div>
          ${hasUrl ? `<div class="ur ${it.u?'':'editing'}">
            <a class="url-link" href="${esc(safeUrl(it.u))}" target="_blank" rel="noopener noreferrer" title="Open ${esc(it.u)} in a new tab"><span>${esc(it.u)}</span><span class="ext">↗</span></a>
            <button type="button" class="btn-edit-url" data-edit-url title="Edit URL" aria-label="Edit URL">✎</button>
            <input type="text" data-f="u" value="${esc(it.u)}" placeholder="URL / address" aria-label="URL"></div>` : ''}
          <div class="nt"><input type="text" data-f="t" value="${esc(it.t)}" placeholder="Notes" aria-label="Notes"></div>
          ${unit.ssl ? `<div class="ssl"><input type="date" data-f="e" value="${esc(it.e)}" aria-label="SSL expiry"><span class="badge ${ssl.cls}">${ssl.txt}</span></div>` : ''}
          <div><select class="st st-${it.s}" data-f="s" aria-label="Operation state">${STATUSES.map(s=>`<option${s===it.s?' selected':''}>${s}</option>`).join('')}</select></div>
          <button type="button" class="btn-remove" data-del="${idx}" title="Remove item">✕</button>
        </div>`;}).join('')}
      <div class="grp-foot"><button type="button" class="btn-add" data-add-grp="${esc(g)}"><i data-lucide="plus"></i> Add item to ${esc(g)}</button></div>
    </div>`;
  }).join('') + `<div style="margin-top:12px;"><button type="button" class="btn-add" id="btn-add-group"><i data-lucide="folder-plus"></i> Add new group</button></div>`;
  icons(); refreshSummary();
}
function refreshSummary(){
  const w = worst(formItems), c = countBy(formItems);
  const el = $('sum-overall'); el.className = 'pill st-'+w; el.textContent = w;
  $('sum-counts').innerHTML = STATUSES.map(s=>`<span class="pill st-${s}">${s}: ${c[s]}</span>`).join('');
}

$('checklist').addEventListener('input', e=>{
  const row = e.target.closest('.item'); const f = e.target.dataset.f; if(!row || !f) return;
  const it = formItems[+row.dataset.idx]; it[f] = e.target.value; dirty = true;
  if(f==='s'){ e.target.className='st st-'+it.s; row.classList.toggle('flag', it.s!=='Normal'); refreshSummary(); }
  if(f==='u'){ const a = row.querySelector('.url-link'); a.href = safeUrl(it.u); a.title = 'Open '+it.u+' in a new tab'; a.querySelector('span').textContent = it.u; }
  if(f==='e'){ const s=sslState(it.e,$('f-date').value); const b=row.querySelector('.badge'); b.className='badge '+s.cls; b.textContent=s.txt; }
});
$('checklist').addEventListener('focusout', e=>{
  if(e.target.dataset && e.target.dataset.f==='u' && e.target.value.trim()) e.target.closest('.ur').classList.remove('editing');
});
$('checklist').addEventListener('change', e=>{ if(e.target.dataset.f==='s') e.target.dispatchEvent(new Event('input',{bubbles:true})); });
$('checklist').addEventListener('click', e=>{
  const del = e.target.closest('[data-del]'), add = e.target.closest('[data-add-grp]'), gn = e.target.closest('[data-grp-normal]');
  const ed = e.target.closest('[data-edit-url]');
  if(ed){ const box = ed.closest('.ur'); box.classList.add('editing'); const inp = box.querySelector('input'); inp.focus(); inp.select(); return; }
  if(del){ formItems.splice(+del.dataset.del,1); dirty=true; renderChecklist(); }
  else if(add){
    const g = add.dataset.addGrp; let last = -1; formItems.forEach((it,i)=>{ if(it.g===g) last=i; });
    formItems.splice(last+1, 0, I(g,'','')); dirty=true; renderChecklist();
    const el = document.querySelector(`.item[data-idx="${last+1}"] [data-f="n"]`); if(el) el.focus();
  }
  else if(gn){ formItems.forEach(it=>{ if(it.g===gn.dataset.grpNormal) it.s='Normal'; }); dirty=true; renderChecklist(); }
  else if(e.target.closest('#btn-add-group')){
    const g = (prompt('New group name (e.g., Network, Storage):')||'').trim(); if(!g) return;
    formItems.push(I(g,'','')); dirty=true; renderChecklist();
  }
});
$('btn-all-normal').onclick = ()=>{ formItems.forEach(it=>it.s='Normal'); dirty=true; renderChecklist(); };

function setBanner(cls, msg, opts){
  const b = $('prefill-banner'); b.className = 'banner '+cls; b.querySelector('.msg').textContent = msg; b.hidden = false;
  $('btn-copy-today').hidden = !(opts && opts.copy); $('btn-delete').hidden = !(opts && opts.del);
}
let _loaded = null;   // the saved record currently open (for Copy to today / Delete)
function fillForm(rec, mode, fromDate){
  const unit = unitBy($('f-unit').value);
  const banner = $('prefill-banner');
  _loaded = mode==='edit' ? rec : null;
  if(rec){
    formItems = JSON.parse(JSON.stringify(rec.items));
    if(mode==='edit' || mode==='copy'){
      $('f-time').value = rec.time || '09:00';
      setList('list-tasks', rec.tasks); setList('list-hot', rec.hot);
      $('f-notes').value = rec.notes; setSup(rec.support); setAbs(rec.absent); setAtt(rec.att); setFiles(rec.files); setPhones(rec.phones, false);
      $('f-name').innerHTML = nameOptions(rec.by);
      if(mode==='copy') setBanner('info', 'Copied from '+fmtDay(fromDate,true)+' into '+fmtDay($('f-date').value,true)+' — review, then Save to store it for this day.');
      else { const past = $('f-date').value < todayISO();
        setBanner('edit', (past ? 'Restored the saved report for '+fmtDay(rec.date,true)+'.' : 'A report for this unit and day is already saved.')+' Saving will overwrite it'+(LOCAL_MODE?'.':' in the Google Sheet.'), {copy:past, del:true}); }
    } else {
      // carry the checklist and today's task list forward; issues and notes start clean
      $('f-time').value = '09:00';
      setList('list-tasks', rec.tasks); setList('list-hot', []);
      $('f-notes').value = ''; setSup(''); setAbs([]); setAtt([]); setFiles([]); setPhones(rec.phones, true);
      $('f-name').innerHTML = nameOptions(ME_NAME || rec.by || unit.owner);
      setBanner('info', 'New entry — prefilled from the last report ('+fmtDay(fromDate,true)+'). Statuses and notes are carried over — update anything that changed today.');
    }
  } else {
    formItems = JSON.parse(JSON.stringify(unit.template));
    $('f-time').value = '09:00'; setList('list-tasks', []); setList('list-hot', []);
    $('f-notes').value=''; setSup(''); setAbs([]); setAtt([]); setFiles([]); setPhones(null, true); $('f-name').innerHTML = nameOptions(ME_NAME || unit.owner);
    banner.hidden = true;
  }
  dirty = mode==='copy'; renderChecklist();
}
async function refreshSaved(all){
  const unit = $('f-unit').value, date = $('f-date').value;
  const recs = all.filter(r=>r.unit===unit).sort((a,b)=>b.date.localeCompare(a.date));
  $('f-saved').innerHTML = `<option value="">${recs.length ? '— '+recs.length+' saved report'+(recs.length>1?'s':'')+' for '+esc(unitBy(unit).label)+' —' : 'No saved reports yet for '+esc(unitBy(unit).label)}</option>` +
    recs.map(r=>`<option value="${r.date}"${r.date===date?' selected':''}>${esc(fmtDay(r.date))} · ${r.status}${r.by?' · '+esc(r.by):''}</option>`).join('');
}
$('f-unit').addEventListener('change', ()=>{ $('f-saved').innerHTML = '<option value="">Loading saved reports for '+esc(unitBy($('f-unit').value).label)+'…</option>'; });
$('f-saved').onchange = ()=>{
  const d = $('f-saved').value; if(!d) return;
  if(dirty && !confirm('You have unsaved changes. Discard them and restore '+fmtDay(d,true)+'?')){ refreshSavedNow(); return; }
  $('f-date').value = d; _lastSel = {date:d, unit:$('f-unit').value}; loadFormFor();
};
function refreshSavedNow(){ fetchAll().then(refreshSaved); }
$('btn-copy-today').onclick = async ()=>{
  if(!_loaded) return;
  const src = _loaded, today = todayISO(), all = await fetchAll();
  if(findRec(all, today, src.unit) && !confirm('Today already has a saved report for this unit. Replace it with a copy of '+fmtDay(src.date,true)+' (after you press Save)?')) return;
  $('f-date').value = today; _lastSel = {date:today, unit:src.unit};
  fillForm(src, 'copy', src.date); refreshSaved(all);
};
$('btn-delete').onclick = async ()=>{
  if(!_loaded) return;
  const r = _loaded;
  if(!confirm('Delete the saved '+unitBy(r.unit).label+' report for '+fmtDay(r.date)+'? This cannot be undone.')) return;
  try{ await deleteRecord(r.date, r.unit); dirty=false; toast('Deleted '+unitBy(r.unit).label+' — '+fmtDay(r.date,true)); loadFormFor(); }
  catch(e){ toast(e.message || 'Could not delete.'); }
};
let _loadSeq = 0;
async function loadFormFor(force){
  const my = ++_loadSeq;
  const date = $('f-date').value, unit = $('f-unit').value; if(!date) return;
  const all = await fetchAll(force);
  if(my !== _loadSeq) return;                         // a newer unit/day was picked meanwhile — ignore this result
  if(date !== $('f-date').value || unit !== $('f-unit').value) return;
  refreshSaved(all);
  const ex = findRec(all, date, unit);
  if(ex) return fillForm(ex, 'edit');
  const prev = lastBefore(all, date, unit);
  if(prev) return fillForm(prev, 'prefill', prev.date);
  fillForm(null);
}
let _lastSel = {date:$('f-date').value, unit:$('f-unit').value};
['f-date','f-unit'].forEach(id=>$(id).addEventListener('change', ()=>{
  if(dirty && !confirm('You have unsaved changes. Discard them and load the selected unit/day?')){
    $('f-date').value=_lastSel.date; $('f-unit').value=_lastSel.unit; return;
  }
  _lastSel = {date:$('f-date').value, unit:$('f-unit').value}; loadFormFor(true);   // always read the latest from the Sheet
}));
$('btn-load-day').onclick = async ()=>{
  const date = $('f-date').value, unit = $('f-unit').value;
  if(!date){ toast('Choose a Day-Date first.'); return; }
  if(dirty && !confirm('You have unsaved changes. Replace them with the data saved in the Sheet for '+fmtDay(date,true)+'?')) return;
  _loadSeq++;                                          // cancel any older load still in flight
  try{
    const all = await fetchAll(true);
    if(date !== $('f-date').value || unit !== $('f-unit').value) return;
    refreshSaved(all);
    const rec = findRec(all, date, unit);
    if(rec){ fillForm(rec, 'edit'); toast('Loaded '+unitBy(unit).label+' — '+fmtDay(date,true)+' from the Google Sheet.'); }
    else {
      const days = all.filter(r=>r.date===date).map(r=>unitBy(r.unit)?unitBy(r.unit).label:r.unit);
      toast('No '+unitBy(unit).label+' report in the Sheet for '+fmtDay(date,true)+(days.length?' (saved: '+days.join(', ')+')':'')+'.');
    }
  } finally {}
};
document.querySelectorAll('#f-time,#f-notes,#f-name,#list-tasks,#list-hot').forEach(el=>el.addEventListener('input',()=>dirty=true));
$('btn-reset').onclick = ()=>{ if(confirm('Reset the checklist to the standard template?')) fillForm(null); };


/* =====================================================================
   v3.4 — Screenshots / Images (NSU). Default type: PRTG.
   Files are uploaded to Google Drive by the Apps Script (action 'upload');
   the record keeps {type, cap, id, url, name}. Local mode keeps a small data URL.
   ===================================================================== */
const ATT_TYPES = ['PRTG','Firewall','Wireless / WLC','Switch / Core','UC','Other'];
const ATT_DEFAULT_CAP = {PRTG:'Internet, STC, Mobily and KACST traffic (last 2 hours)'};
let attItems = [];
function parseAtt(t){ try{ const a = JSON.parse(t||'[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
function attSrc(a, w){ return a.id ? 'https://drive.google.com/thumbnail?id='+encodeURIComponent(a.id)+'&sz=w'+(w||800) : (a.url||''); }
function attView(a){ return a.id ? 'https://drive.google.com/file/d/'+encodeURIComponent(a.id)+'/view' : (a.url||'#'); }
function attBusy(){ return attItems.some(a=>a.status==='up'); }
function newAtt(){ return {type:'PRTG', cap:ATT_DEFAULT_CAP.PRTG, id:'', url:'', name:'', status:''}; }
function setAtt(list){
  attItems = (list && list.length) ? list.map(a=>Object.assign({status:'ok'}, a)) : [newAtt()];
  renderAtt();
}
function getAtt(){ return attItems.filter(a=>a.id || a.url).map(a=>({type:a.type, cap:(a.cap||'').trim(), id:a.id||'', url:a.url||'', name:a.name||''})); }
function renderAtt(){
  const c = $('list-att'); if(!c) return;
  c.innerHTML = attItems.map((a,i)=>{
    const has = a.id || a.url;
    const st = a.status==='up' ? '<span class="att-state up">Uploading…</span>'
      : a.status==='err' ? '<span class="att-state err">'+esc(a.err||'Upload failed')+'</span>'
      : has ? '<span class="att-state ok">✓ '+(LOCAL_MODE?'Attached':'Saved to Google Drive')+'</span>' : '<span class="att-state">No image yet</span>';
    return `<div class="att-row" data-att="${i}" tabindex="0" title="Click here, then paste a screenshot (Ctrl+V)">
      <div class="att-thumb">${has ? `<a href="${esc(attView(a))}" target="_blank" rel="noopener noreferrer"><img src="${esc(attSrc(a,400))}" alt="${esc(a.type)}"></a>` : 'Paste or<br>choose image'}</div>
      <div class="att-fields">
        <div class="att-line">
          <select data-a="type" aria-label="Image type">${ATT_TYPES.map(t=>`<option${t===a.type?' selected':''}>${t}</option>`).join('')}</select>
          <input type="text" data-a="cap" value="${esc(a.cap||'')}" placeholder="Caption (e.g., Internet traffic 08:00–10:00)" aria-label="Caption">
        </div>
        <div class="att-line">
          <label class="att-pick"><input type="file" accept="image/*" data-a="file"><i data-lucide="upload"></i> ${has?'Replace image':'Choose image'}</label>
          ${st}
        </div>
      </div>
      <button type="button" class="btn-remove" data-att-del="${i}" title="Remove image">✕</button>
    </div>`;
  }).join('');
  icons();
}
$('btn-add-att').onclick = ()=>{ attItems.push(newAtt()); renderAtt(); dirty=true; const r = document.querySelector('#list-att .att-row:last-child'); if(r) r.focus(); };
$('list-att').addEventListener('input', e=>{
  const row = e.target.closest('.att-row'); if(!row) return; const a = attItems[+row.dataset.att];
  if(e.target.dataset.a==='cap'){ a.cap = e.target.value; dirty=true; }
});
$('list-att').addEventListener('change', e=>{
  const row = e.target.closest('.att-row'); if(!row) return; const i = +row.dataset.att, a = attItems[i];
  if(e.target.dataset.a==='type'){
    const was = a.type; a.type = e.target.value; dirty=true;
    if(!a.cap || a.cap===ATT_DEFAULT_CAP[was]){ a.cap = ATT_DEFAULT_CAP[a.type] || ''; row.querySelector('[data-a="cap"]').value = a.cap; }
  }
  if(e.target.dataset.a==='file' && e.target.files[0]) uploadAtt(i, e.target.files[0]);
});
$('list-att').addEventListener('click', e=>{
  const d = e.target.closest('[data-att-del]'); if(!d) return;
  attItems.splice(+d.dataset.attDel, 1); if(!attItems.length) attItems.push(newAtt()); renderAtt(); dirty=true;
});
// drag & drop onto a row
$('list-att').addEventListener('dragover', e=>{ const r=e.target.closest('.att-row'); if(r){ e.preventDefault(); r.classList.add('drag'); } });
$('list-att').addEventListener('dragleave', e=>{ const r=e.target.closest('.att-row'); if(r) r.classList.remove('drag'); });
$('list-att').addEventListener('drop', e=>{
  const r=e.target.closest('.att-row'); if(!r) return; e.preventDefault(); r.classList.remove('drag');
  const f=[...(e.dataTransfer.files||[])].find(f=>f.type.startsWith('image/')); if(f) uploadAtt(+r.dataset.att, f);
});
// paste a screenshot: goes to the focused row, else the first empty row, else a new row
document.addEventListener('paste', e=>{
  if(!$('view-submit').classList.contains('active') || !unitBy($('f-unit').value).images) return;
  const item = [...((e.clipboardData && e.clipboardData.items) || [])].find(x=>x.type && x.type.startsWith('image/'));
  if(!item) return;
  const inText = e.target && (e.target.tagName==='INPUT' || e.target.tagName==='TEXTAREA') && !e.target.closest('.att-row');
  if(inText) return;                                   // normal paste into other text fields
  e.preventDefault();
  const focused = document.activeElement && document.activeElement.closest && document.activeElement.closest('.att-row');
  let i = focused ? +focused.dataset.att : attItems.findIndex(a=>!a.id && !a.url && a.status!=='up');
  if(i < 0){ attItems.push(newAtt()); i = attItems.length-1; }
  const f = item.getAsFile(); uploadAtt(i, new File([f], 'screenshot-'+Date.now()+'.png', {type:f.type||'image/png'}));
});
// shrink large images so uploads stay fast (graphs stay sharp: PNG kept if already small)
function prepImage(file){
  return new Promise((res, rej)=>{
    const rd = new FileReader();
    rd.onerror = ()=>rej(new Error('Could not read the image'));
    rd.onload = ()=>{
      const url = rd.result;
      if(file.size <= 1.5*1024*1024) return res({data:url, mime:file.type||'image/png'});
      const img = new Image();
      img.onload = ()=>{
        const max = 2000, k = Math.min(1, max/Math.max(img.width, img.height));
        const cv = document.createElement('canvas'); cv.width = Math.round(img.width*k); cv.height = Math.round(img.height*k);
        const cx = cv.getContext('2d'); cx.fillStyle='#fff'; cx.fillRect(0,0,cv.width,cv.height); cx.drawImage(img,0,0,cv.width,cv.height);
        res({data:cv.toDataURL('image/jpeg', .88), mime:'image/jpeg'});
      };
      img.onerror = ()=>rej(new Error('Not a valid image'));
      img.src = url;
    };
    rd.readAsDataURL(file);
  });
}
async function uploadAtt(i, file){
  if(!file || !file.type.startsWith('image/')){ toast('Please choose an image file.'); return; }
  const a = attItems[i]; a.status='up'; a.err=''; renderAtt(); dirty=true;
  try{
    const {data, mime} = await prepImage(file);
    const date = $('f-date').value, unit = $('f-unit').value;
    const ext = mime==='image/jpeg' ? '.jpg' : (mime==='image/png' ? '.png' : '');
    const name = `${date}_${unit}_${a.type.replace(/[^A-Za-z0-9]+/g,'-')}_${Date.now()}${ext}`;
    if(LOCAL_MODE){ a.url = data; a.id = ''; a.name = name; }
    else if(REMOTE_GS){
      const out = await gasPost({action:'upload', date, unit, name, mime, data:data.split(',')[1]});
      a.id = out.id; a.url = out.url; a.name = out.name || name;
    } else throw new Error('Image upload needs the Google Sheet connection');
    a.status = 'ok'; renderAtt();
  }catch(e){
    a.status = 'err';
    a.err = /Unknown action|Missing Key/.test(e.message) ? 'Update Code.gs to enable uploads'
          : /DriveApp|permission/i.test(e.message) ? 'Apps Script needs Google Drive permission — the owner must run setup and deploy a new version'
          : (e.message||'Upload failed');
    renderAtt();
  }
}

/* =====================================================================
   v3.7 — Documents (PDF · Word · Excel) — every unit (DSSC · AAU · NSU)
   Uploaded to the same Google Drive folder as the images (action 'upload', kind 'file');
   the record keeps {title, name, id, url, mime, size} in the "Files" column.
   ===================================================================== */
const DOC_TYPES = {
  pdf : {k:'pdf',  label:'PDF',   mime:'application/pdf'},
  doc : {k:'word', label:'Word',  mime:'application/msword'},
  docx: {k:'word', label:'Word',  mime:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'},
  xls : {k:'excel',label:'Excel', mime:'application/vnd.ms-excel'},
  xlsx: {k:'excel',label:'Excel', mime:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'},
  xlsm: {k:'excel',label:'Excel', mime:'application/vnd.ms-excel.sheet.macroEnabled.12'},
  csv : {k:'excel',label:'CSV',   mime:'text/csv'}
};
const DOC_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.xlsm,.csv';
const DOC_MAX_MB = 10, DOC_LOCAL_MAX_MB = 2;
let fileItems = [];
const extOf = n => (String(n||'').toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1] || '';
const docType = f => DOC_TYPES[extOf(f.name)] || {k:'other', label:'File', mime:f.mime||''};
const fmtSize = b => !b ? '' : b < 1024*1024 ? Math.max(1, Math.round(b/1024))+' KB' : (b/1048576).toFixed(1)+' MB';
function fileView(f){ return f.id ? 'https://drive.google.com/file/d/'+encodeURIComponent(f.id)+'/view' : (f.url||'#'); }
function fileIcon(f){ const t = docType(f); return `<span class="doc-ico ${t.k}">${t.k==='pdf'?'PDF':t.k==='word'?'W':t.k==='excel'?'X':'F'}</span>`; }
function fileHref(f){ return `href="${esc(fileView(f))}" target="_blank" rel="noopener noreferrer"${f.id?'':' download="'+esc(f.name||'file')+'"'}`; }
function fileLink(f){ return `<a class="doc-chip" ${fileHref(f)} title="${esc(f.name||'')}">${fileIcon(f)}<span>${esc(f.title||f.name||'Document')}</span>${f.size?`<em>${fmtSize(f.size)}</em>`:''}</a>`; }
function filesBusy(){ return fileItems.some(f=>f.status==='up'); }
function setFiles(list){ fileItems = (list||[]).map(f=>Object.assign({status:'ok'}, f)); renderFiles(); }
function getFiles(){ return fileItems.filter(f=>f.id || f.url).map(f=>({title:(f.title||'').trim(), name:f.name||'', id:f.id||'', url:f.url||'', mime:f.mime||'', size:f.size||0})); }
function renderFiles(){
  const c = $('list-files'); if(!c) return;
  c.innerHTML = fileItems.length ? fileItems.map((f,i)=>{
    const has = f.id || f.url;
    const st = f.status==='up' ? '<span class="att-state up">Uploading…</span>'
      : f.status==='err' ? '<span class="att-state err">'+esc(f.err||'Upload failed')+'</span>'
      : has ? '<span class="att-state ok">✓ '+(LOCAL_MODE?'Attached':'Saved to Google Drive')+'</span>' : '';
    return `<div class="doc-row" data-file="${i}">
      ${fileIcon(f)}
      <div class="doc-fields">
        <input type="text" data-f="title" value="${esc(f.title||'')}" placeholder="Description (e.g., Backup report, Vendor SLA)" aria-label="Document description">
        <div class="doc-meta">${has?`<a ${fileHref(f)}><i data-lucide="external-link"></i> ${esc(f.name||'Open')}</a>`:`<span>${esc(f.name||'')}</span>`}
          ${f.size?`<span>${fmtSize(f.size)}</span>`:''} ${st}
          <label class="att-pick"><input type="file" accept="${DOC_ACCEPT}" data-f="file"><i data-lucide="refresh-cw"></i> Replace</label></div>
      </div>
      <button type="button" class="btn-remove" data-file-del="${i}" title="Remove document">✕</button>
    </div>`;
  }).join('') : '<div class="doc-empty"><i data-lucide="file-up"></i> No documents attached — click <b>Add document</b> or drop PDF / Word / Excel files here.</div>';
  icons();
}
function addFiles(list){
  [...(list||[])].forEach(file=>{
    if(!DOC_TYPES[extOf(file.name)]){ toast('Only PDF, Word or Excel files: '+file.name); return; }
    fileItems.push({title:file.name.replace(/\.[^.]+$/,''), name:file.name, id:'', url:'', mime:'', size:file.size, status:''});
    uploadFile(fileItems.length-1, file);
  });
}
$('btn-add-file').onclick = ()=>$('f-files-pick').click();
$('f-files-pick').addEventListener('change', e=>{ addFiles(e.target.files); e.target.value=''; });
$('list-files').addEventListener('input', e=>{
  const row = e.target.closest('.doc-row'); if(row && e.target.dataset.f==='title'){ fileItems[+row.dataset.file].title = e.target.value; dirty=true; }
});
$('list-files').addEventListener('change', e=>{
  const row = e.target.closest('.doc-row'); if(!row || e.target.dataset.f!=='file' || !e.target.files[0]) return;
  const file = e.target.files[0]; if(!DOC_TYPES[extOf(file.name)]){ toast('Only PDF, Word or Excel files.'); return; }
  const f = fileItems[+row.dataset.file]; f.name = file.name; f.size = file.size; uploadFile(+row.dataset.file, file);
});
$('list-files').addEventListener('click', e=>{
  const d = e.target.closest('[data-file-del]'); if(!d) return;
  fileItems.splice(+d.dataset.fileDel, 1); renderFiles(); dirty=true;
});
// drag & drop anywhere on the Documents panel
$('wrap-files').addEventListener('dragover', e=>{ if([...(e.dataTransfer.types||[])].includes('Files')){ e.preventDefault(); $('wrap-files').classList.add('drag'); } });
$('wrap-files').addEventListener('dragleave', e=>{ if(!$('wrap-files').contains(e.relatedTarget)) $('wrap-files').classList.remove('drag'); });
$('wrap-files').addEventListener('drop', e=>{ e.preventDefault(); $('wrap-files').classList.remove('drag'); addFiles(e.dataTransfer.files); });
function readB64(file){
  return new Promise((res, rej)=>{ const rd = new FileReader(); rd.onerror = ()=>rej(new Error('Could not read the file')); rd.onload = ()=>res(rd.result); rd.readAsDataURL(file); });
}
async function uploadFile(i, file){
  const f = fileItems[i], t = docType({name:file.name});
  f.status='up'; f.err=''; renderFiles(); dirty=true;
  try{
    const lim = LOCAL_MODE ? DOC_LOCAL_MAX_MB : DOC_MAX_MB;
    if(file.size > lim*1024*1024) throw new Error('File larger than '+lim+' MB'+(LOCAL_MODE?' (browser-only mode)':''));
    const dataUrl = await readB64(file), mime = t.mime || file.type || 'application/octet-stream';
    const date = $('f-date').value, unit = $('f-unit').value;
    const name = `${date}_${unit}_${file.name.replace(/[\\/:*?"<>|]+/g,'-')}`;
    if(LOCAL_MODE){ f.url = 'data:'+mime+';base64,'+dataUrl.split(',')[1]; f.id=''; f.name = file.name; f.mime = mime; }
    else if(REMOTE_GS){
      const out = await gasPost({action:'upload', kind:'file', date, unit, name, mime, data:dataUrl.split(',')[1]});
      f.id = out.id; f.url = out.url; f.name = file.name; f.mime = mime;
    } else throw new Error('Document upload needs the Google Sheet connection');
    f.size = file.size; f.status = 'ok'; renderFiles();
  }catch(e){
    f.status = 'err';
    f.err = /Unknown action|Missing Key|No image data/.test(e.message) ? 'Update Code.gs to v3.7 to enable documents'
          : /DriveApp|permission/i.test(e.message) ? 'Apps Script needs Google Drive permission — the owner must run setup and deploy a new version'
          : (e.message||'Upload failed');
    renderFiles();
  }
}

/* =====================================================================
   v3.9 — Cisco Handheld Phones (DSSC): one row per team member, status of the member's phone.
   Stored as JSON [{n:name, x:extension, s:status, t:note}] in the "CiscoPhones" column.
   The roster carries forward from the last report; edit it in the form (Add / ✕).
   ===================================================================== */
/* v4.0 — fixed DSSC roster: these rows always appear, with their extension filled in and locked.
   To change a person or an extension, edit this list (the pipeline deploys it). Extra rows can still be added in the form. */
const DSSC_PHONE_TEAM = [
  {n:'Mohamed Hassanein',   x:'1414'},
  {n:'Ammar Al Rowedan',    x:'1418'},
  {n:'Nayed Alrashidi',     x:'1419'},
  {n:'Abd Alazez Al Awaji', x:'1417'},
  {n:'Azzam Al Aqeel',      x:'1415'},
  {n:'Asma Alolayan',       x:'7951'},
  {n:'Shatha Albusayli',    x:'7953'},
  {n:'Inshrah Almutairi',   x:'7952'},
  {n:'Suraj',               x:'1428'},
  {n:'Moustfa',             x:'1444'}
];
const rosterOf = n => DSSC_PHONE_TEAM.find(m=>m.n.toLowerCase()===String(n||'').trim().toLowerCase());
const PHONE_ST = [
  {s:'Working',                       c:'ok'},
  {s:'Battery / charging issue',      c:'warn'},
  {s:'Not charging',                  c:'warn'},
  {s:'No signal / registration issue',c:'warn'},
  {s:'Damaged / not working',         c:'bad'},
  {s:'Under repair / replacement',    c:'bad'},
  {s:'Not checked — member absent',   c:'na'},
  {s:'No device assigned',            c:'na'}
];
const PHONE_ABSENT = 'Not checked — member absent';
const phoneCls = s => (PHONE_ST.find(x=>x.s===s)||{c:''}).c;
function phoneRow(x){
  x = x||{}; const c = $('list-phones'); const row = document.createElement('div');
  const fixed = rosterOf(x.n); if(fixed) x = Object.assign({}, x, {n:fixed.n, x:fixed.x});
  row.className = 'list-row ph-row'+(fixed?' fixed':'');
  const lock = fixed ? ' readonly tabindex="-1" title="Fixed DSSC roster — the name and extension are set in the platform"' : '';
  row.innerHTML = `<span class="num"></span>
    <input type="text" data-p="n" ${fixed?'':'list="team-list" '}value="${esc(x.n||'')}" placeholder="Team member name" aria-label="Team member"${lock}>
    <input type="text" data-p="x" value="${esc(x.x||'')}" placeholder="Ext. / device ID" aria-label="Extension or device ID"${lock}>
    <select data-p="s" aria-label="Phone status"><option value="">— Phone status —</option>${PHONE_ST.map(o=>`<option${o.s===x.s?' selected':''}>${o.s}</option>`).join('')}</select>
    <input type="text" data-p="t" value="${esc(x.t||'')}" placeholder="Note (optional, e.g., ticket #, spare issued)" aria-label="Note">
    ${fixed ? '<span class="ph-lock" title="Fixed DSSC roster"><i data-lucide="lock"></i></span>' : '<button type="button" class="btn-remove" title="Remove">✕</button>'}`;
  const del = row.querySelector('.btn-remove'); if(del) del.onclick = ()=>{ row.remove(); renum(c); phoneSummary(); dirty=true; };
  c.appendChild(row); renum(c); paintPhone(row); return row;
}
function paintPhone(row){ const sel = row.querySelector('[data-p="s"]'); sel.className = 'ph-st '+phoneCls(sel.value); if(sel.value) row.classList.remove('need'); }
/** list: saved rows · fresh: keep names/extensions but clear statuses (new day). null → starting roster. */
function setPhones(list, fresh){
  $('list-phones').innerHTML = '';
  // fixed roster first (in roster order, keeping any saved status/note), then any extra rows from the saved list
  const saved = (list||[]).filter(x=>x && x.n);
  const pick = m => saved.find(x=>x.n.trim().toLowerCase()===m.n.toLowerCase());
  const rows = DSSC_PHONE_TEAM.map(m=>Object.assign({}, pick(m)||{}, {n:m.n, x:m.x}))
    .concat(saved.filter(x=>!rosterOf(x.n)));
  rows.forEach(x=>phoneRow(fresh ? {n:x.n, x:x.x} : x));
  icons(); syncAbsentPhones(); phoneSummary();
}
function getPhones(){
  return [...$('list-phones').querySelectorAll('.ph-row')].map(r=>({
    n:r.querySelector('[data-p="n"]').value.trim(), x:r.querySelector('[data-p="x"]').value.trim(),
    s:r.querySelector('[data-p="s"]').value, t:r.querySelector('[data-p="t"]').value.trim()
  })).filter(x=>x.n);
}
function phoneCounts(list){
  const by = c => list.filter(x=>phoneCls(x.s)===c).length;
  return {total:list.length, ok:by('ok'), warn:by('warn'), bad:by('bad'), na:by('na'), open:list.filter(x=>!x.s).length};
}
function phoneSummary(){
  const k = phoneCounts(getPhones());
  $('ph-summary').innerHTML = `<span class="ph-pill ok">${k.ok} working</span>`+
    (k.warn?`<span class="ph-pill warn">${k.warn} issue</span>`:'')+(k.bad?`<span class="ph-pill bad">${k.bad} not working</span>`:'')+
    (k.na?`<span class="ph-pill na">${k.na} not checked / no device</span>`:'')+(k.open?`<span class="ph-pill open">${k.open} to set</span>`:'')+
    `<span class="ph-total">of ${k.total} phones</span>`;
}
/* members listed as "Not available today" → their phone is set to "Not checked — member absent" (only if still empty) */
function syncAbsentPhones(){
  const away = new Set(getAbs().map(x=>x.n.toLowerCase()));
  $('list-phones').querySelectorAll('.ph-row').forEach(r=>{
    const n = r.querySelector('[data-p="n"]').value.trim().toLowerCase(), sel = r.querySelector('[data-p="s"]');
    if(away.has(n) && !sel.value){ sel.value = PHONE_ABSENT; paintPhone(r); }
    else if(!away.has(n) && sel.value===PHONE_ABSENT && r.dataset.auto==='1'){ sel.value=''; paintPhone(r); }
    if(sel.value===PHONE_ABSENT && away.has(n)) r.dataset.auto = '1';
  });
  phoneSummary();
}
$('list-phones').addEventListener('input', e=>{ const r = e.target.closest('.ph-row'); if(r){ if(e.target.dataset.p==='s'){ delete r.dataset.auto; paintPhone(r); } } phoneSummary(); dirty=true; });
$('list-phones').addEventListener('change', e=>{ const r = e.target.closest('.ph-row'); if(r && e.target.dataset.p==='s'){ delete r.dataset.auto; paintPhone(r); phoneSummary(); } });
$('btn-add-phone').onclick = ()=>{ phoneRow().querySelector('input').focus(); phoneSummary(); dirty=true; };
$('btn-phones-ok').onclick = ()=>{
  let n = 0;
  $('list-phones').querySelectorAll('.ph-row').forEach(r=>{ const sel = r.querySelector('[data-p="s"]'); if(!sel.value){ sel.value='Working'; paintPhone(r); n++; } });
  phoneSummary(); dirty = true; toast(n ? n+' phone'+(n>1?'s':'')+' set to Working' : 'Every phone already has a status');
};
$('list-absent').addEventListener('input', ()=>syncAbsentPhones());
$('list-absent').addEventListener('change', ()=>syncAbsentPhones());
$('list-absent').addEventListener('click', e=>{ if(e.target.closest('.btn-remove')) setTimeout(syncAbsentPhones, 0); });
function phonesText(list){
  const k = phoneCounts(list||[]); if(!k.total) return '';
  const iss = (list||[]).filter(x=>x.s && phoneCls(x.s)!=='ok' && phoneCls(x.s)!=='na');
  return `${k.ok}/${k.total} working`+(iss.length?' · '+iss.map(x=>x.n+' ('+x.s+(x.t?' — '+x.t:'')+')').join('; '):'');
}
function phonesTable(list){
  return `<div class="tbl-wrap"><table class="tbl ph-tbl"><thead><tr><th>#</th><th>Team Member</th><th>Ext. / Device</th><th>Phone Status</th><th>Note</th></tr></thead><tbody>${
    list.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.n)}</td><td>${esc(x.x||'—')}</td><td><span class="ph-pill ${phoneCls(x.s)||'open'}">${esc(x.s||'Not set')}</span></td><td>${esc(x.t||'')}</td></tr>`).join('')
  }</tbody></table></div>`;
}

/* =====================================================================
   v4.8 — Users & Permissions (admins only)
   AllowedUsers tab: email · name · role (admin/editor/viewer) · active · notes · units (DSSC,AAU,NSU | ALL)
   Import: the ITOC Team Directory file (.md with its JSON block, or .json) — e-mails go to the Sheet only.
   ===================================================================== */
const ROLE_INFO = {
  admin : {t:'Admin',  d:'Everything, for all units, plus this Users & Permissions panel'},
  editor: {t:'Editor', d:'Submit, edit, delete and attach files for the selected units; Dashboard and Report'},
  viewer: {t:'Viewer', d:'Dashboard and Daily Report only (read-only)'}
};
const SECTOR_RULE = { ITOC:{role:'admin', units:['ALL']}, ICTD:{role:'viewer', units:['ALL']}, NOC:{role:'editor', units:['NSU']},
  SOC:{role:'editor', units:['NSU']}, NSU:{role:'editor', units:['NSU']}, DSSC:{role:'editor', units:['DSSC']}, AAU:{role:'editor', units:['AAU']} };
let usersData = [], usersDirty = new Set(), importRows = [];
// local (browser-only) emulation so the panel also works offline / in tests
const LOCAL_USERS_KEY = 'ictd-daily-users-local';
function localUsers(){ try{ return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY)||'null') || [{email:ME_EMAIL||'m.elmahdy@sr.edu.sa', name:'Mohamed ElMahdy', role:'admin', active:true, notes:'owner', units:['ALL'], owner:true, last:Date.now()}]; }catch(e){ return []; } }
function localUsersSave(l){ try{ localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(l)); }catch(e){} }
async function usersApi(fn, arg){
  if(BACKEND==='gsr'){ const out = await gsr(fn, arg); if(out && out.ok===false) throw new Error(out.error||'Request failed'); return out; }
  if(!LOCAL_MODE) throw new Error('Users & Permissions needs the Apps Script web app');
  let l = localUsers();
  const up = u=>{ const e = String(u.email||'').trim().toLowerCase(); if(!/@sr\.edu\.sa$/.test(e)) throw new Error('E-mail must end with @sr.edu.sa — '+(e||'(empty)'));
    const o = String(u.orig||e).toLowerCase(); let i = l.findIndex(x=>x.email===o); if(i===-1) i = l.findIndex(x=>x.email===e);
    const row = {email:e, name:u.name||'', role:u.role||'editor', active:u.active!==false, notes:u.notes||'', units:(u.units&&u.units.length)?u.units:['ALL'], owner:i!==-1&&l[i].owner, last:i!==-1?l[i].last:null};
    if(row.owner){ row.role='admin'; row.active=true; row.units=['ALL']; }
    if(i===-1){ l.push(row); return 'a'; } l[i]=row; return 'u'; };
  if(fn==='apiUsersList') return {ok:true, users:l};
  if(fn==='apiUserSave'){ up(arg); localUsersSave(l); return {ok:true}; }
  if(fn==='apiUsersImport'){ let a=0,u=0; arg.forEach(x=>{ up(x)==='a'?a++:u++; }); localUsersSave(l); return {ok:true, added:a, updated:u}; }
  if(fn==='apiUserDelete'){ const x=l.find(y=>y.email===arg); if(x&&x.owner) throw new Error('The owner account cannot be removed'); localUsersSave(l.filter(y=>y.email!==arg)); return {ok:true}; }
}
const unitsTxt = u => (!u || !u.length || u.includes('ALL')) ? 'All units' : u.join(' · ');
function fmtLast(t){ if(!t) return '<span class="muted">Never</span>'; const d = new Date(t); return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})+' · '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false}); }
/* v5.0 — unit toggles: pick any unit directly; ticking a unit clears "All", ticking "All" clears the units,
   and an empty choice falls back to "All" */
function unitBoxes(units, dis){
  const all = !units || !units.length || units.includes('ALL');
  return `<div class="u-units" role="group" aria-label="Units this user can edit">${
    UNITS.map(x=>`<label class="u-chk" title="${esc(x.name)}"><input type="checkbox" data-u="${x.code}"${(!all&&units.includes(x.code))?' checked':''}${dis?' disabled':''}><span>${x.code}</span></label>`).join('')
  }<label class="u-chk all" title="All units"><input type="checkbox" data-u="ALL"${all?' checked':''}${dis?' disabled':''}><span>All</span></label></div>`;
}
function syncUnitBoxes(group, changed){
  const boxes = [...group.querySelectorAll('input[data-u]')], allB = boxes.find(b=>b.dataset.u==='ALL'), units = boxes.filter(b=>b.dataset.u!=='ALL');
  if(changed === allB){ if(allB.checked) units.forEach(b=>b.checked=false); }
  else if(changed && changed.checked) allB.checked = false;
  if(!units.some(b=>b.checked) && !allB.checked){ allB.checked = true; if(changed) toast('No unit selected — set to All units'); }
  if(units.length && units.every(b=>b.checked)){ units.forEach(b=>b.checked=false); allB.checked = true; }
  return allB.checked ? ['ALL'] : units.filter(b=>b.checked).map(b=>b.dataset.u);
}
async function loadUsers(){
  $('u-list').innerHTML = '<div class="empty-note"><i data-lucide="loader"></i> Loading users…</div>'; icons();
  try{ const out = await usersApi('apiUsersList'); usersData = out.users||[]; usersDirty.clear(); renderUsers(); }
  catch(e){ $('u-list').innerHTML = `<div class="empty-note err"><i data-lucide="alert-triangle"></i> ${esc(e.message)}</div>`; icons(); }
}
function updateSaveAll(){ const b = $('u-saveall'); if(!b) return; b.hidden = !usersDirty.size; $('u-dirty-n').textContent = usersDirty.size; }
function renderUsers(){
  const q = $('u-search').value.trim().toLowerCase(), rf = $('u-role').value;
  const list = usersData.filter(u=>(!rf || (rf==='inactive' ? !u.active : u.role===rf)) && (!q || (u.name+' '+u.email+' '+u.notes).toLowerCase().includes(q)));
  const c = r => usersData.filter(u=>u.role===r && u.active).length;
  $('u-stats').innerHTML = `<span class="pill st-None">${usersData.length} users</span><span class="pill ur-admin">${c('admin')} admin</span><span class="pill ur-editor">${c('editor')} editor</span><span class="pill ur-viewer">${c('viewer')} viewer</span>`+
    (usersData.some(u=>!u.active)?`<span class="pill st-Critical">${usersData.filter(u=>!u.active).length} inactive</span>`:'');
  $('u-list').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl u-tbl"><thead><tr><th>#</th><th>Name</th><th>E-mail</th><th>Role</th><th>Units — can edit</th><th>Active</th><th>Last sign-in</th><th>Notes</th><th></th></tr></thead><tbody>${
    list.map((u,i)=>{ const lock = u.owner || u.email===ME_EMAIL, dirtyRow = usersDirty.has(u.email);
      return `<tr data-email="${esc(u.email)}" class="${u.active?'':'off'}${dirtyRow?' dirty':''}">
      <td class="c">${i+1}</td>
      <td><input type="text" data-k="name" value="${esc(u.name)}" list="team-list" aria-label="Name">${u.owner?'<span class="pill ur-owner">Owner</span>':''}${u.email===ME_EMAIL?'<span class="pill st-None">You</span>':''}</td>
      <td class="u-mail">${esc(u.email)}</td>
      <td><select data-k="role" aria-label="Role"${lock?' disabled':''}>${Object.keys(ROLE_INFO).map(r=>`<option value="${r}"${u.role===r?' selected':''}>${ROLE_INFO[r].t}</option>`).join('')}</select></td>
      <td>${u.role==='editor' ? unitBoxes(u.units, false) : `<span class="muted">${u.role==='admin'?'All units':'Read-only'}</span>`}</td>
      <td class="c"><label class="u-switch" title="${u.active?'Active — can sign in':'Inactive — cannot sign in'}"><input type="checkbox" data-k="active"${u.active?' checked':''}${lock?' disabled':''}><span></span></label></td>
      <td class="u-last">${fmtLast(u.last)}</td>
      <td><input type="text" data-k="notes" value="${esc(u.notes)}" placeholder="—" aria-label="Notes"></td>
      <td class="u-act"><button type="button" class="btn sm" data-save${dirtyRow?'':' disabled'} title="Save this user"><i data-lucide="save"></i> Save</button>${lock?'':`<button type="button" class="btn secondary sm danger" data-del title="Remove this user" aria-label="Remove"><i data-lucide="trash-2"></i><span class="u-x">✕</span></button>`}</td>
    </tr>`; }).join('')
  }</tbody></table></div>` : `<div class="empty-note"><i data-lucide="users"></i> ${usersData.length?'No user matches the filter.':'No users yet — add one or import the team directory.'}</div>`;
  updateSaveAll(); icons();
}
function rowUser(tr){
  const u = Object.assign({}, usersData.find(x=>x.email===tr.dataset.email));
  u.name = tr.querySelector('[data-k="name"]').value.trim(); u.notes = tr.querySelector('[data-k="notes"]').value.trim();
  u.role = tr.querySelector('[data-k="role"]').value; u.active = tr.querySelector('[data-k="active"]').checked;
  const boxes = [...tr.querySelectorAll('.u-units input')];
  if(boxes.length) u.units = syncUnitBoxes(tr.querySelector('.u-units'));
  return u;
}
$('u-list').addEventListener('change', e=>{
  const tr = e.target.closest('tr[data-email]'); if(!tr) return;
  if(e.target.dataset.u) syncUnitBoxes(tr.querySelector('.u-units'), e.target);
  const u = rowUser(tr), i = usersData.findIndex(x=>x.email===u.email);
  const roleChanged = usersData[i].role !== u.role; usersData[i] = Object.assign(usersData[i], u); usersDirty.add(u.email);
  if(roleChanged) renderUsers(); else { tr.classList.add('dirty'); tr.querySelector('[data-save]').disabled = false; tr.classList.toggle('off', !u.active); updateSaveAll(); }
});
$('u-list').addEventListener('input', e=>{ const tr = e.target.closest('tr[data-email]'); if(tr && e.target.matches('input[type="text"]')){ const u = rowUser(tr); Object.assign(usersData.find(x=>x.email===u.email), u); usersDirty.add(tr.dataset.email); tr.classList.add('dirty'); tr.querySelector('[data-save]').disabled=false; updateSaveAll(); } });
$('u-list').addEventListener('click', async e=>{
  const tr = e.target.closest('tr[data-email]'); if(!tr) return;
  if(e.target.closest('[data-save]')){
    const u = rowUser(tr); const b = e.target.closest('[data-save]'); b.disabled = true;
    try{ await usersApi('apiUserSave', u); usersDirty.delete(u.email); Object.assign(usersData.find(x=>x.email===u.email), u); tr.classList.remove('dirty'); updateSaveAll(); toast('Saved: '+(u.name||u.email)+' — '+ROLE_INFO[u.role].t+(u.role==='editor'?' · '+unitsTxt(u.units):'')); }
    catch(err){ b.disabled = false; toast(err.message); }
  }
  if(e.target.closest('[data-del]')){
    const u = usersData.find(x=>x.email===tr.dataset.email);
    if(!confirm('Remove '+(u.name||u.email)+' from the access list? They will no longer be able to sign in.')) return;
    try{ await usersApi('apiUserDelete', u.email); usersData = usersData.filter(x=>x.email!==u.email); renderUsers(); toast('Removed '+(u.name||u.email)); }
    catch(err){ toast(err.message); }
  }
});
['u-search','u-role'].forEach(id=>$(id).addEventListener('input', renderUsers));
// v5.0 — save every changed row in one call
$('u-saveall').onclick = async ()=>{
  const list = [...usersDirty].map(e=>usersData.find(x=>x.email===e)).filter(Boolean).map(u=>({email:u.email, name:u.name, role:u.role, units:u.units, active:u.active, notes:u.notes}));
  if(!list.length) return;
  const b = $('u-saveall'); b.disabled = true;
  try{ await usersApi('apiUsersImport', list); usersDirty.clear(); renderUsers(); toast('Saved '+list.length+' user'+(list.length>1?'s':'')); }
  catch(err){ toast(err.message); }
  b.disabled = false;
};
$('u-refresh').onclick = ()=>{ if(usersDirty.size && !confirm('Discard unsaved changes?')) return; loadUsers(); };
// ---- add user
$('u-add').onclick = ()=>{ $('u-form').hidden = !$('u-form').hidden; if(!$('u-form').hidden){ $('nu-units').innerHTML = unitBoxes(['ALL'], false); $('nu-email').focus(); } };
$('nu-role').onchange = ()=>{ $('nu-units-wrap').hidden = $('nu-role').value!=='editor'; };
$('nu-units').addEventListener('change', e=>{ if(e.target.dataset.u) syncUnitBoxes($('nu-units'), e.target); });
$('nu-save').onclick = async ()=>{
  const nuUnits = syncUnitBoxes($('nu-units'));
  const u = {email:$('nu-email').value.trim().toLowerCase(), name:$('nu-name').value.trim(), role:$('nu-role').value, active:true, notes:$('nu-notes').value.trim(),
    units: nuUnits};
  if(usersData.some(x=>x.email===u.email)){ toast(u.email+' is already on the list — edit the row instead.'); return; }
  try{ await usersApi('apiUserSave', u); toast('Added '+(u.name||u.email)+' as '+ROLE_INFO[u.role].t); ['nu-email','nu-name','nu-notes'].forEach(id=>$(id).value=''); $('u-form').hidden = true; loadUsers(); }
  catch(err){ toast(err.message); }
};
// ---- import the ITOC Team Directory
const nameKey = n => String(n||'').toLowerCase().replace(/^dr\.?\s*/,'').replace(/[^a-z؀-ۿ]/g,'');
function lev(a,b){ const m=a.length,n=b.length; if(!m||!n) return m||n; let p=[...Array(n+1).keys()]; for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; }
function matchTeamName(name, email){
  if(EMAIL_NAMES[email]) return EMAIL_NAMES[email];
  const k = nameKey(name), pool = TEAM_NAMES.concat(DSSC_PHONE_TEAM.map(x=>x.n));
  let best = null, bd = 99; pool.forEach(t=>{ const d = lev(k, nameKey(t)); if(d<bd){ bd=d; best=t; } });
  return (best && bd <= Math.max(2, Math.floor(k.length/8))) ? best : name;
}
function parseDirectory(text){
  let data = null; const m = text.match(/```json\s*([\s\S]*?)```/i);
  try{ data = JSON.parse(m ? m[1] : text); }catch(e){ throw new Error('Could not read the directory — choose the ITOC Team Directory .md (with its JSON block) or a .json file'); }
  const members = Array.isArray(data) ? data : (data.members||[]);
  if(!members.length) throw new Error('No members found in the file');
  return members;
}
$('u-import').onclick = ()=>$('u-import-file').click();
$('u-import-file').addEventListener('change', async e=>{
  const f = e.target.files[0]; e.target.value=''; if(!f) return;
  try{
    const members = parseDirectory(await f.text());
    if(!usersData.length) await loadUsers();
    importRows = members.map(m=>{
      const email = String(m.email||'').trim().toLowerCase(), have = usersData.find(u=>u.email===email);
      const rule = SECTOR_RULE[String(m.sector||'').toUpperCase()] || {role:'viewer', units:['ALL']};
      const ok = /@sr\.edu\.sa$/.test(email);
      return { name: matchTeamName(m.name, email), src: m.name, email, sector: m.sector||'', title: m.role_en||'',
        role: have ? have.role : rule.role, units: have ? have.units : rule.units, state: !ok ? 'noemail' : (have ? 'listed' : 'new'), pick: ok && !have, owner: have && have.owner };
    });
    renderImport(); $('u-import-panel').hidden = false; $('u-import-panel').scrollIntoView({behavior:'smooth', block:'start'});
  }catch(err){ toast(err.message); }
});
function renderImport(){
  const n = importRows.filter(r=>r.pick).length;
  $('imp-count').textContent = n; $('imp-go').disabled = !n;
  $('imp-list').innerHTML = `<div class="tbl-wrap"><table class="tbl u-tbl"><thead><tr><th><input type="checkbox" id="imp-all" aria-label="Select all"${importRows.filter(r=>r.state!=='noemail').every(r=>r.pick)?' checked':''}></th><th>Name</th><th>E-mail</th><th>Sector · Title</th><th>Role</th><th>Units — can edit</th><th>Status</th></tr></thead><tbody>${
    importRows.map((r,i)=>`<tr data-i="${i}" class="${r.state==='noemail'?'off':''}">
      <td class="c"><input type="checkbox" data-k="pick"${r.pick?' checked':''}${(r.state==='noemail'||r.owner)?' disabled':''}></td>
      <td><input type="text" data-k="name" value="${esc(r.name)}" list="team-list">${r.src!==r.name?`<div class="muted sm">in file: ${esc(r.src)}</div>`:''}</td>
      <td class="u-mail">${esc(r.email||'—')}</td>
      <td><b>${esc(r.sector)}</b><div class="muted sm">${esc(r.title)}</div></td>
      <td><select data-k="role"${(r.state==='noemail'||r.owner)?' disabled':''}>${Object.keys(ROLE_INFO).map(x=>`<option value="${x}"${r.role===x?' selected':''}>${ROLE_INFO[x].t}</option>`).join('')}</select></td>
      <td>${r.role==='editor'?unitBoxes(r.units, r.state==='noemail'):`<span class="muted">${r.role==='admin'?'All units':'Read-only'}</span>`}</td>
      <td>${r.state==='new'?'<span class="pill st-Normal">New</span>':r.state==='listed'?'<span class="pill st-None">Already listed — tick to update</span>':'<span class="pill st-Critical">No e-mail — cannot sign in</span>'}</td>
    </tr>`).join('')}</tbody></table></div>`;
}
$('imp-list').addEventListener('change', e=>{
  if(e.target.id==='imp-all'){ importRows.forEach(r=>{ if(r.state!=='noemail' && !r.owner) r.pick = e.target.checked; }); return renderImport(); }
  const tr = e.target.closest('tr[data-i]'); if(!tr) return; const r = importRows[+tr.dataset.i], k = e.target.dataset.k;
  if(k==='pick') r.pick = e.target.checked;
  if(k==='role'){ r.role = e.target.value; r.pick = true; return renderImport(); }
  if(e.target.dataset.u){ r.units = syncUnitBoxes(tr.querySelector('.u-units'), e.target); r.pick = true; return renderImport(); }
  renderImport();
});
$('imp-list').addEventListener('input', e=>{ const tr = e.target.closest('tr[data-i]'); if(tr && e.target.dataset.k==='name') importRows[+tr.dataset.i].name = e.target.value; });
$('imp-cancel').onclick = ()=>{ $('u-import-panel').hidden = true; importRows = []; };
$('imp-go').onclick = async ()=>{
  const list = importRows.filter(r=>r.pick).map(r=>({email:r.email, name:r.name.trim(), role:r.role, units:r.units, active:true, notes:'ITOC Team Directory'+(r.sector?' · '+r.sector:'')+(r.title?' · '+r.title:'')}));
  $('imp-go').disabled = true;
  try{ const out = await usersApi('apiUsersImport', list); toast('Team directory imported — '+(out.added||0)+' added, '+(out.updated||0)+' updated'); $('u-import-panel').hidden = true; importRows = []; loadUsers(); }
  catch(err){ $('imp-go').disabled = false; toast(err.message); }
};
// ---- role-aware screens
(function applyRole(){
  if(IS_ADMIN) $('nav-users').hidden = false;
  if(IS_VIEWER){ document.querySelector('.navbar button[data-view="submit"]').hidden = true; }
  const chip = $('userChip'); if(chip && ME_EMAIL){ chip.title = ROLE_INFO[ME.role].t+' — '+(ME.role==='editor'?unitsTxt(ME.units):ROLE_INFO[ME.role].d); chip.insertAdjacentHTML('beforeend', ` <b class="role-tag r-${ME.role}">${ROLE_INFO[ME.role].t}</b>`); }
  $('u-legend').innerHTML = Object.keys(ROLE_INFO).map(r=>`<div class="ul-item"><span class="pill ur-${r}">${ROLE_INFO[r].t}</span> ${esc(ROLE_INFO[r].d)}</div>`).join('');
})();

$('btn-submit').onclick = async ()=>{
  const date = $('f-date').value, unit = $('f-unit').value, by = $('f-name').value;
  if(!date){ toast('Please choose the day.'); return; }
  if(!by){ toast('Please select who is submitting.'); $('f-name').focus(); return; }
  const items = formItems.map(it=>({g:it.g.trim(), n:it.n.trim(), u:it.u.trim(), a:it.a||'', s:it.s, t:it.t.trim(), e:it.e||''})).filter(it=>it.n);
  if(!items.length){ toast('The checklist is empty.'); return; }
  const rec = {date, unit, items, status:worst(items), counts:countBy(items), time:$('f-time').value,
    tasks:getList('list-tasks'), hot:getList('list-hot'), notes:$('f-notes').value.trim(), support: unitBy(unit).events===false ? '' : getSup(),
    absent: unitBy(unit).absence ? getAbs() : [],
    phones: unitBy(unit).phones ? getPhones() : [],
    att: unitBy(unit).images ? getAtt() : [],
    files: getFiles(),
    by, ts:new Date().toISOString()};
  if(attBusy()){ toast('Please wait — an image is still uploading.'); return; }
  if(filesBusy()){ toast('Please wait — a document is still uploading.'); return; }
  if(unitBy($('f-unit').value).phones){
    const miss = getPhones().filter(x=>!x.s);
    if(miss.length){
      document.querySelectorAll('#list-phones .ph-row').forEach(r=>r.classList.toggle('need', !r.querySelector('[data-p="s"]').value));
      const first = document.querySelector('#list-phones .ph-row.need select'); if(first){ first.scrollIntoView({block:'center'}); first.focus(); }
      toast('Cisco Handheld Phones: set a status for '+miss.map(x=>x.n).join(', ')+' (or use “All working”).'); return;
    }
  }
  // v4.9 — reminder when Main Tasks Today / Hot Issues Yesterday are empty
  const empty = [!rec.tasks.length && 'tasks', !rec.hot.length && 'hot'].filter(Boolean);
  if(empty.length && !(await confirmSummary(empty))) return;
  const btn = $('btn-submit'); btn.disabled = true;
  try{ await saveRecord(rec); dirty=false; toast('Saved'+(LOCAL_MODE?'':' to Google Sheet')+': '+unitBy(unit).label+' — '+fmtDay(date,true)+' ('+rec.status+')'); loadFormFor(); }
  catch(e){ toast(e && /غير مصرح|permission|read-only/i.test(e.message) ? e.message : 'Could not save. Please try again.'); }
  btn.disabled = false;
};

/* v4.9 — large reminder banner before saving without tasks / hot issues.
   Resolves true  → "تمت الإضافة — قم بالحفظ" (save now)
            false → "سأقوم بإضافتها الآن" (back to Daily Summary & Team, empty field highlighted) */
const SUMMARY_FIELDS = {
  tasks: {list:'list-tasks', ar:'مهام اليوم الرئيسية', en:'Main Tasks Today'},
  hot:   {list:'list-hot',   ar:'أهم مهام / مسائل الأمس', en:'Hot Issues Yesterday'}
};
function confirmSummary(empty){
  return new Promise(resolve=>{
    const ov = $('sum-confirm');
    $('sc-fields').innerHTML = empty.map(k=>`<li><b>${SUMMARY_FIELDS[k].ar}</b> <span class="sc-en-name" dir="ltr">${SUMMARY_FIELDS[k].en}</span> <span class="sc-empty">فارغة · empty</span></li>`).join('');
    ov.hidden = false; document.body.classList.add('modal-open');
    const done = ok=>{
      ov.hidden = true; document.body.classList.remove('modal-open'); document.removeEventListener('keydown', key);
      $('sc-save').onclick = $('sc-add').onclick = null;
      if(!ok) goToSummary(empty);
      resolve(ok);
    };
    const key = e=>{ if(e.key==='Escape') done(false); };
    $('sc-save').onclick = ()=>done(true);
    $('sc-add').onclick  = ()=>done(false);
    document.addEventListener('keydown', key);
    setTimeout(()=>$('sc-add').focus(), 30);
  });
}
function goToSummary(empty){
  const panel = document.querySelector('.extras-panel'); if(!panel) return;
  panel.scrollIntoView({behavior:'smooth', block:'start'});
  empty.forEach(k=>{
    const list = $(SUMMARY_FIELDS[k].list), box = list.closest('div') || list;
    box.classList.remove('need-fill'); void box.offsetWidth; box.classList.add('need-fill');
    setTimeout(()=>box.classList.remove('need-fill'), 4000);
  });
  const first = $(SUMMARY_FIELDS[empty[0]].list).querySelector('input');
  setTimeout(()=>{ if(first) first.focus({preventScroll:true}); else { const add = document.querySelector(`.btn-add[data-target="${SUMMARY_FIELDS[empty[0]].list}"]`); if(add) add.focus({preventScroll:true}); } }, 450);
}

/* =====================================================================
   DASHBOARD
   ===================================================================== */
let dashDate = todayISO();
$('d-date').max = todayISO();

async function loadDashboard(force){
  const all = await fetchAll(force);
  // default to the most recent day that has data, if today has none yet
  if(!all.some(r=>r.date===dashDate) && !loadDashboard._picked){
    const days = reportDays(all); if(days.length) dashDate = days[days.length-1];
  }
  $('d-date').value = dashDate;
  renderDay(all, dashDate);
  renderTrend(all);
  renderHeatmap(all);
}
function stepDay(dir){
  fetchAll().then(all=>{
    const days = reportDays(all);
    const nxt = dir<0 ? days.filter(d=>d<dashDate).pop() : days.find(d=>d>dashDate);
    if(nxt){ dashDate = nxt; loadDashboard._picked = true; loadDashboard(); }
    else toast(dir<0 ? 'No earlier reports.' : 'No later reports.');
  });
}
$('d-prev').onclick = ()=>stepDay(-1);
$('d-next').onclick = ()=>stepDay(1);
$('d-today').onclick = ()=>{ dashDate = todayISO(); loadDashboard._picked = true; loadDashboard(); };
$('d-refresh').onclick = ()=>loadDashboard(true);
$('d-date').onchange = ()=>{ if($('d-date').value){ dashDate = $('d-date').value; loadDashboard._picked = true; loadDashboard(); } };

/* ---------- v4.7 — KPI tile drill-down ---------- */
let kpiOpen = '', kpiCtx = null;
$('kpi-strip').addEventListener('click', e=>{
  const t = e.target.closest('.kpi[data-k]'); if(!t) return;
  kpiOpen = kpiOpen===t.dataset.k ? '' : t.dataset.k;
  document.querySelectorAll('#kpi-strip .kpi').forEach(b=>{ const on = b.dataset.k===kpiOpen; b.classList.toggle('on', on); b.setAttribute('aria-expanded', on); });
  renderKpiDetail();
  if(kpiOpen) $('kpi-detail').scrollIntoView({behavior:'smooth', block:'nearest'});
});
function renderKpiDetail(){
  const box = $('kpi-detail'); if(!box) return;
  if(!kpiOpen || !kpiCtx){ box.hidden = true; box.innerHTML = ''; return; }
  const {all, date, recs, ssl} = kpiCtx, day = fmtDay(date);
  const rows = recs.flatMap(({u,r})=>r ? r.items.map(i=>({u, i})) : []);
  let title = '', body = '', n = 0;
  const empty = msg => `<div class="empty-note"><i data-lucide="info"></i> ${msg}</div>`;
  const itemTable = (list, withStreak) => `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Status</th><th>Unit</th><th>Group</th><th>Service / Device</th><th>Note</th>${withStreak?'<th>Since</th>':''}</tr></thead><tbody>${
    list.map(x=>{ const sk = withStreak ? streak(all, x.u.code, x.i.n, date) : null;
      return `<tr><td class="c"><span class="pill st-${x.i.s}">${x.i.s}</span></td><td>${esc(x.u.label)}</td><td>${esc(x.i.g)}</td><td><b>${esc(x.i.n)}</b>${x.i.u?`<div class="sub-url">${esc(x.i.u)}</div>`:''}</td><td>${esc(x.i.t)||'—'}</td>${withStreak?`<td class="c">${sk.n>1?sk.n+' report-days · since '+fmtDay(sk.since,true):'Today'}</td>`:''}</tr>`; }).join('')
  }</tbody></table></div>`;
  if(kpiOpen==='units'){
    n = recs.filter(x=>x.r).length; title = `Units reported — ${n} of ${recs.length}`;
    body = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Unit</th><th>Status</th><th>Items</th><th>Submitted by</th><th>Saved</th><th></th></tr></thead><tbody>${
      recs.map(({u,r})=>r ? `<tr><td><b>${esc(u.name)}</b></td><td class="c"><span class="pill st-${r.status}">${r.status==='Normal'?'All Normal':r.status}</span></td><td class="c">${r.items.length}</td><td>${esc(r.by||'—')}</td><td>${r.ts?esc(fmtTs(r.ts)):'—'}</td><td class="c"><button type="button" class="btn secondary sm" data-goto="${u.code}">Open card</button></td></tr>`
        : `<tr class="miss"><td><b>${esc(u.name)}</b></td><td class="c"><span class="pill st-None">No report</span></td><td class="c">—</td><td>${esc(u.owner||'—')} <span class="muted">(owner)</span></td><td>—</td><td></td></tr>`).join('')
    }</tbody></table></div>`;
  } else if(kpiOpen==='items'){
    n = rows.length; title = `Items checked — ${n}`;
    body = n ? itemTable(rows, false) : empty('No reports for this day.');
  } else if(kpiOpen==='ssl'){
    const list = ssl.filter(x=>x.st.days!=null && x.st.days<=60).sort((a,b)=>a.st.days-b.st.days); n = list.length;
    title = `SSL certificates expiring within 60 days — ${n}`;
    body = n ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Service</th><th>URL</th><th>Expiry Date</th><th>Days Left</th><th>Source</th></tr></thead><tbody>${
      list.map((x,j)=>`<tr><td class="c">${j+1}</td><td><b>${esc(x.i.n)}</b></td><td>${x.i.u?`<a href="${esc(safeUrl(x.i.u))}" target="_blank" rel="noopener noreferrer">${esc(x.i.u)}</a>`:'—'}</td><td>${fmtDate(x.i.e)}</td><td class="c"><span class="pill ${x.st.cls}">${x.st.days<0?'Expired':x.st.days+' days'}</span></td><td style="color:var(--muted);font-size:12px;">${esc(x.u.label)} · ${fmtDay(x.from,true)}</td></tr>`).join('')
    }</tbody></table></div>` : empty('No certificate expires within 60 days of this day.');
  } else {
    const list = rows.filter(x=>x.i.s===kpiOpen); n = list.length;
    title = `${kpiOpen} items — ${n}`;
    body = n ? itemTable(list, kpiOpen!=='Normal') : empty(`No ${kpiOpen} items on this day.`);
  }
  box.hidden = false;
  box.innerHTML = `<div class="kd-head"><b>${title}</b><span class="muted"> · ${esc(day)}</span><span class="sp"></span><button type="button" class="btn secondary sm" id="kd-close"><i data-lucide="x"></i> Close</button></div>${body}`;
  icons();
}
$('kpi-detail').addEventListener('click', e=>{
  if(e.target.closest('#kd-close')){ kpiOpen=''; document.querySelectorAll('#kpi-strip .kpi').forEach(b=>{ b.classList.remove('on'); b.setAttribute('aria-expanded','false'); }); renderKpiDetail(); return; }
  const g = e.target.closest('[data-goto]'); if(g){ const c = $('card-'+g.dataset.goto); if(c){ c.scrollIntoView({behavior:'smooth', block:'center'}); c.classList.add('pulse'); setTimeout(()=>c.classList.remove('pulse'),1600); } }
});

// consecutive report-days an item has been non-Normal (including the given day)
function streak(all, unit, name, date){
  const recs = all.filter(r=>r.unit===unit && r.date<=date).sort((a,b)=>b.date.localeCompare(a.date));
  let n=0, since=date;
  for(const r of recs){ const it = r.items.find(i=>i.n===name); if(it && it.s!=='Normal'){ n++; since=r.date; } else break; }
  return {n, since};
}

function renderDay(all, date){
  $('d-label').textContent = fmtDay(date);
  const recs = UNITS.map(u=>({u, r:findRec(all,date,u.code)}));
  const items = recs.flatMap(x=>x.r ? x.r.items : []);
  const c = countBy(items);
  // SSL: latest known expiry per SSL unit, as of this day
  const ssl = sslList(all, date);
  const sslSoon = ssl.filter(x=>x.st.days!=null && x.st.days<=60).length;
  const got = recs.filter(x=>x.r).length;
  // v4.7 — every tile is a button that opens its detail list below the strip
  const k = (key,cls,icon,label,val,zero)=>`<button type="button" class="kpi ${cls} ${zero?'zero':''}${kpiOpen===key?' on':''}" data-k="${key}" aria-expanded="${kpiOpen===key}" aria-controls="kpi-detail" title="Show the list behind this number"><span class="k-label"><i data-lucide="${icon}"></i> ${label}</span><span class="k-value">${val}</span><span class="k-more"><i data-lucide="chevron-down"></i> Details</span></button>`;
  $('kpi-strip').innerHTML =
    k('units','k-p','inbox','Units Reported', got+'/'+UNITS.length) +
    k('items','k-d','list-checks','Items Checked', items.length) +
    k('Normal','k-g','check-circle-2','Normal', c.Normal) +
    k('Minor','k-a','alert-circle','Minor', c.Minor, !c.Minor) +
    k('Major','k-o','alert-triangle','Major', c.Major, !c.Major) +
    k('Critical','k-r','octagon-alert','Critical', c.Critical, !c.Critical) +
    k('ssl','k-b','shield-alert','SSL ≤ 60 days', sslSoon, !sslSoon);
  kpiCtx = {all, date, recs, ssl}; renderKpiDetail();

  $('unit-grid').innerHTML = recs.map(({u,r})=>{
    if(!r) return `<div class="unit-card" id="card-${u.code}"><div class="head" style="background:${u.color}"><i data-lucide="${u.icon}"></i> ${esc(u.name)}</div>
      <div class="missing"><i data-lucide="inbox" style="width:22px;height:22px;opacity:.4;display:block;margin:0 auto 6px;"></i>No report for this day</div></div>`;
    const cc = r.counts, tot = r.items.length || 1;
    const exc = r.items.filter(i=>i.s!=='Normal');
    return `<div class="unit-card" id="card-${u.code}">
      <div class="head" style="background:${u.color}"><i data-lucide="${u.icon}"></i> ${esc(u.name)}<span class="sp"></span><span class="time"><i data-lucide="clock"></i> ${esc(r.time||'—')}</span></div>
      <div class="body">
        <span class="pill st-${r.status}">${r.status==='Normal'?'All Normal':r.status}</span>
        <div class="bar">${STATUSES.map(s=>cc[s]?`<span style="width:${cc[s]/tot*100}%;background:${ST_COLOR[s]}" title="${s}: ${cc[s]}"></span>`:'').join('')}</div>
        <div class="counts">${STATUSES.map(s=>`<span class="pill st-${s}">${s} ${cc[s]}</span>`).join('')}</div>
        ${exc.length ? `<div class="row risk"><b>Exceptions:</b> ${exc.map(i=>esc(i.n)+(i.t?' — '+esc(i.t):'')).join('; ')}</div>` : ''}
        ${r.notes ? `<div class="row"><b>Notes:</b> ${escBr(r.notes)}</div>`:''}
        ${r.hot.length ? `<div class="row risk"><b>Hot issues yesterday:</b> ${r.hot.map(esc).join('; ')}</div>`:''}
        ${r.tasks.length ? `<div class="row"><b>Main tasks:</b> ${r.tasks.map(esc).join(' · ')}</div>`:''}
        ${r.support ? `<div class="row"><b>Events / 7 AM support:</b> ${esc(linesToSup(r.support).map(x=>x.n+(x.t?' ('+x.t+')':'')).join('; '))}</div>`:''}
        ${r.absent && r.absent.length ? `<div class="row"><b>Not available today:</b> ${esc(absText(r.absent))}</div>`:''}
        ${r.phones && r.phones.length ? `<div class="row"><b>Cisco handheld phones:</b> ${esc(phonesText(r.phones))}</div>`:''}
        ${r.att && r.att.length ? `<div class="row"><b>Screenshots (${r.att.length}):</b><div class="att-strip">${r.att.map(a=>`<a href="${esc(attView(a))}" target="_blank" rel="noopener noreferrer" title="${esc(a.type+(a.cap?' — '+a.cap:''))}"><img src="${esc(attSrc(a,400))}" alt="${esc(a.type)}" loading="lazy"></a>`).join('')}</div></div>`:''}
        ${r.files && r.files.length ? `<div class="row"><b>Documents (${r.files.length}):</b><div class="doc-strip">${r.files.map(fileLink).join('')}</div></div>`:''}
        <div class="meta">Submitted by ${esc(r.by||'—')}${r.ts?' · saved '+esc(fmtTs(r.ts)):''}</div>
        <div class="card-actions no-print">${canEdit(u.code)?`<button type="button" class="btn secondary" data-open-form="${u.code}" data-day="${r.date}"><i data-lucide="pencil"></i> Open / edit</button>`:''}
          <button type="button" class="btn secondary" data-open-report="${r.date}"><i data-lucide="file-text"></i> Daily report</button></div>
      </div></div>`;
  }).join('');

  const exc = recs.flatMap(({u,r})=> r ? r.items.filter(i=>i.s!=='Normal').map(i=>({u,i,st:streak(all,u.code,i.n,date)})) : []);
  exc.sort((a,b)=>RANK[b.i.s]-RANK[a.i.s] || b.st.n-a.st.n);
  $('exceptions').innerHTML = exc.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>State</th><th>Unit</th><th>Group</th><th>Service / Device</th><th>Notes</th><th>Open for</th></tr></thead><tbody>
    ${exc.map(x=>`<tr><td class="c"><span class="pill st-${x.i.s}">${x.i.s}</span></td><td>${esc(x.u.label)}</td><td>${esc(x.i.g)}</td><td><b>${esc(x.i.n)}</b></td><td>${esc(x.i.t)||'—'}</td>
      <td class="c">${x.st.n} report day${x.st.n>1?'s':''}<br><span style="color:var(--muted);font-size:11.5px;">since ${fmtDay(x.st.since,true)}</span></td></tr>`).join('')}
    </tbody></table></div>`
    : `<div class="empty-note"><i data-lucide="check-circle-2"></i> ${got ? 'No exceptions — every checked item is Normal.' : 'No reports for this day.'}</div>`;

  const watch = ssl.filter(x=>x.st.days!=null && x.st.days<=90).sort((a,b)=>a.st.days-b.st.days);
  $('ssl-watch').innerHTML = watch.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Service</th><th>URL</th><th>Expiry Date</th><th>Days Left</th><th>Source</th></tr></thead><tbody>
    ${watch.map(x=>`<tr><td><b>${esc(x.i.n)}</b></td><td>${x.i.u?`<a href="${esc(safeUrl(x.i.u))}" target="_blank" rel="noopener noreferrer">${esc(x.i.u)}</a>`:'—'}</td><td>${fmtDate(x.i.e)}</td>
      <td class="c"><span class="pill ${x.st.cls}">${x.st.days<0?'Expired':x.st.days+' days'}</span></td><td style="color:var(--muted);font-size:12px;">${esc(x.u.label)} · ${fmtDay(x.from,true)}</td></tr>`).join('')}
    </tbody></table></div>`
    : `<div class="empty-note"><i data-lucide="shield-check"></i> No certificate expires within 90 days of this day.</div>`;
  icons();
}
function sslList(all, date){
  return UNITS.filter(u=>u.ssl).flatMap(u=>{
    const r = findRec(all,date,u.code) || lastBefore(all,date,u.code);
    return r ? r.items.filter(i=>i.e).map(i=>({u, i, from:r.date, st:sslState(i.e, date)})) : [];
  });
}
function trendDays(all){
  const have = new Set(all.map(r=>r.date)); const out=[]; let d = todayISO(); let guard=0;
  while(out.length<14 && guard<40){ if(isWorkDay(d) || have.has(d)) out.push(d); d = addDays(d,-1); guard++; }
  return out;
}
function renderTrend(all){
  const days = trendDays(all);
  let h = `<tr><th class="lbl">Unit</th>${days.map(d=>`<th class="${d===dashDate?'sel':''}"><button class="day-th" data-day="${d}">${fmtDay(d,true).replace(' ','<br>')}</button></th>`).join('')}</tr>`;
  UNITS.forEach(u=>{
    h += `<tr><td class="lbl"><i data-lucide="${u.icon}" style="color:${u.color}"></i> ${esc(u.label)}</td>` + days.map(d=>{
      const r = findRec(all,d,u.code); const s = r?r.status:'None';
      const tip = `${u.label} — ${fmtDay(d,true)} — ${r?s:'No report'}`;
      return `<td><button class="cell-btn" data-day="${d}" data-unit="${u.code}" title="${esc(tip)}" aria-label="${esc(tip)}"><span class="dot dot-${s}"></span></button></td>`;
    }).join('') + '</tr>';
  });
  $('trend-table').innerHTML = h; icons();
}
$('hm-unit').innerHTML = UNITS.map(u=>`<option value="${u.code}">${esc(u.name)}</option>`).join('');
$('hm-unit').onchange = ()=>fetchAll().then(renderHeatmap);
$('hm-issues').onchange = ()=>fetchAll().then(renderHeatmap);
function renderHeatmap(all){
  const unit = unitBy($('hm-unit').value), days = trendDays(all).slice().reverse();
  const recs = days.map(d=>findRec(all,d,unit.code));
  // service list: template order, then any extra names seen in the period
  const names = []; const seen = new Set();
  const push = (g,n)=>{ const k=g+'¦'+n; if(!seen.has(k)){ seen.add(k); names.push({g,n}); } };
  unit.template.forEach(i=>push(i.g,i.n)); recs.forEach(r=>r&&r.items.forEach(i=>push(i.g,i.n)));
  let list = names;
  if($('hm-issues').checked) list = names.filter(x=>recs.some(r=>r && r.items.some(i=>i.n===x.n && i.g===x.g && i.s!=='Normal')));
  let h = `<tr><th class="lbl">Service / Device</th>${days.map(d=>`<th class="${d===dashDate?'sel':''}"><button class="day-th" data-day="${d}">${fmtDay(d,true).replace(' ','<br>')}</button></th>`).join('')}</tr>`;
  if(!list.length) h += `<tr><td class="lbl" colspan="${days.length+1}" style="color:var(--muted);">No issues recorded in this period.</td></tr>`;
  let g = null;
  list.forEach(x=>{
    if(x.g!==g){ g=x.g; h += `<tr><td class="grp-row" colspan="${days.length+1}">${esc(g)}</td></tr>`; }
    h += `<tr><td class="lbl">${esc(x.n)}</td>` + recs.map((r,k)=>{
      const it = r && r.items.find(i=>i.n===x.n && i.g===x.g); const s = it?it.s:'None';
      const tip = `${x.n} — ${fmtDay(days[k],true)} — ${it?s:'Not reported'}${it&&it.t?' — '+it.t:''}`;
      return `<td><button class="cell-btn" data-day="${days[k]}" title="${esc(tip)}" aria-label="${esc(tip)}"><span class="dot dot-${s}"></span></button></td>`;
    }).join('') + '</tr>';
  });
  $('heatmap').innerHTML = h;
}
['trend-table','heatmap'].forEach(id=>$(id).addEventListener('click', e=>{
  const b = e.target.closest('[data-day]'); if(!b) return;
  dashDate = b.dataset.day; loadDashboard._picked = true;
  loadDashboard().then(()=>{
    const card = b.dataset.unit && $('card-'+b.dataset.unit);
    (card || $('kpi-strip')).scrollIntoView({behavior:'smooth', block:'center'});
  });
}));

/* =====================================================================
   DAILY REPORT (print)
   ===================================================================== */
$('r-date').max = todayISO();
async function loadCompiled(){
  const all = await fetchAll();
  if(!$('r-date').value){
    const days = reportDays(all);
    $('r-date').value = all.some(r=>r.date===dashDate) ? dashDate : (days[days.length-1] || todayISO());
  }
  renderReport(all, $('r-date').value);
}
$('r-date').onchange = ()=>loadCompiled();
$('btn-print').onclick = ()=>window.print();

function renderReport(all, date){
  const recs = UNITS.map(u=>({u, r:findRec(all,date,u.code)}));
  const got = recs.filter(x=>x.r).length;
  const allItems = recs.flatMap(x=>x.r?x.r.items:[]); const c = countBy(allItems);
  let h = `<div class="report-cover">
    <h1>Daily Health Check Report</h1>
    <div class="sub">${fmtDay(date)} · Department of Communications and Information Technology</div>
    <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap; align-items:center; font-size:12.5px; font-weight:800;">
      <span>${got}/${UNITS.length} units reported · ${allItems.length} items checked</span>
      ${STATUSES.map(s=>`<span class="pill st-${s}">${s} ${c[s]}</span>`).join('')}
    </div>
    <div class="chips">${recs.map(({u,r})=>`<a class="chip ${r?'':'missing'}" href="#rep-${u.code}">
      <span class="chip-name" style="background:${u.color}">${esc(u.name)}</span>
      <span class="chip-foot">${r?`<span class="pill st-${r.status}">${r.status==='Normal'?'All Normal':r.status}</span><span style="font-size:11.5px;color:var(--muted);font-weight:700;">${esc(r.time)} · ${esc(r.by)}</span>`:'<span class="pill st-None">Not submitted</span>'}</span></a>`).join('')}</div>
  </div>`;
  recs.forEach(({u,r})=>{
    h += `<div class="report-section" id="rep-${u.code}"><div class="head" style="background:${u.color}"><i data-lucide="${u.icon}"></i> ${esc(u.name)}<span class="sp"></span>${r?`<span class="pill st-${r.status}">${r.status==='Normal'?'All Normal':r.status}</span>`:''}</div><div class="content">`;
    if(!r){ h += `<div class="empty-note"><i data-lucide="alert-circle"></i> No daily check received from ${esc(u.label)} for this day.</div></div></div>`; return; }
    h += `<div class="meta-line"><span><b>Day-Date:</b> ${fmtDate(date)}</span><span><b>Check time:</b> ${esc(r.time||'—')}</span><span><b>Submitted by:</b> ${esc(r.by||'—')}</span></div>`;
    const groups = [...new Set(r.items.map(i=>i.g))];
    const cols = u.ssl ? 6 : 4;
    h += `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Service / Device Name</th><th>URL / Address</th><th>Notes</th>${u.ssl?'<th>SSL</th><th>Expiry Date</th>':''}<th>Operation State</th></tr></thead><tbody>`;
    groups.forEach(g=>{
      h += `<tr class="g-row"><td colspan="${cols}">${esc(g)}</td></tr>`;
      r.items.filter(i=>i.g===g).forEach(i=>{
        const s = sslState(i.e, date);
        h += `<tr><td><b>${esc(i.n)}</b></td><td>${i.u?`<a href="${esc(safeUrl(i.u))}" target="_blank" rel="noopener noreferrer">${esc(i.u)}</a>`:'—'}${i.a?`<div style="font-size:11.5px;color:var(--muted);">${linkify(i.a)}</div>`:''}</td><td>${esc(i.t)||'—'}</td>
          ${u.ssl?`<td class="c">${i.e?`<span class="pill ${s.days<0?'st-Critical':'st-Normal'}">${s.days<0?'Expired':'Valid'}</span>`:'—'}</td><td class="c" style="white-space:nowrap;">${i.e?`${fmtDate(i.e)}${s.days<=90?`<br><span class="pill ${s.cls}" style="margin-top:3px;">${s.days<0?'expired':s.days+' days'}</span>`:''}`:'—'}</td>`:''}
          <td class="state st-${i.s}">${i.s}</td></tr>`;
      });
    });
    h += `</tbody></table></div>`;
    if(r.notes) h += `<div class="block"><b>Notes</b><span>${esc(r.notes)}</span></div>`;
    if(r.tasks.length) h += `<div class="block"><b>Main Tasks Today</b><span>${esc(listToLines(r.tasks))}</span></div>`;
    h += `<div class="block ${r.hot.length?'risk':''}"><b>Hot Issues Yesterday</b><span>${r.hot.length?esc(listToLines(r.hot)):'None'}</span></div>`;
    if(r.support) h += `<div class="block"><b>Events / 7 AM Morning Support</b><span>${supChips(r.support)}</span></div>`;
    if(u.images) h += `<div class="block"><b>Screenshots / Images</b>${r.att && r.att.length ? r.att.map(a=>`<div class="rep-img"><a href="${esc(attView(a))}" target="_blank" rel="noopener noreferrer"><img src="${esc(attSrc(a,1600))}" alt="${esc(a.type)}"></a><div class="cap">${esc(a.type)}${a.cap?` <em>— ${esc(a.cap)}</em>`:''}</div></div>`).join('') : '<span>No screenshots attached</span>'}</div>`;
    if(r.files && r.files.length) h += `<div class="block"><b>Attached Documents</b><div class="doc-strip">${r.files.map(fileLink).join('')}</div></div>`;
    if(u.absence) h += `<div class="block"><b>Team Members Not Available Today</b><span>${r.absent && r.absent.length ? r.absent.map(x=>`<span class="abs-chip">${esc(x.n)}${x.r?` <em>· ${esc(x.r)}</em>`:''}${x.t?` <em>· ${esc(x.t)}</em>`:''}</span>`).join('') : 'All team members available'}</span></div>`;
    if(u.phones) h += `<div class="block"><b>Cisco Handheld Phones — ${esc(phonesText(r.phones||[])||'not recorded')}</b>${r.phones && r.phones.length ? phonesTable(r.phones) : '<span>Not recorded for this day</span>'}</div>`;
    h += `</div></div>`;
  });
  $('report-output').innerHTML = h; icons();
}

/* =====================================================================
   NAV + INIT
   ===================================================================== */
document.querySelectorAll('.navbar button').forEach(btn=>btn.addEventListener('click', ()=>{
  document.querySelectorAll('.navbar button').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  btn.classList.add('active'); $('view-'+btn.dataset.view).classList.add('active');
  if(btn.dataset.view==='dashboard') loadDashboard();
  if(btn.dataset.view==='compiled') loadCompiled();
  if(btn.dataset.view==='users') loadUsers();
  icons();
}));
(function(){
  const b = $('btn-top'); const t = ()=>b.classList.toggle('show', window.scrollY>320);
  window.addEventListener('scroll', t, {passive:true}); b.onclick = ()=>window.scrollTo({top:0, behavior:'smooth'}); t();
})();
window.addEventListener('beforeunload', e=>{ if(dirty){ e.preventDefault(); e.returnValue=''; } });
$('todayLabel').insertAdjacentHTML('beforeend', '<span>'+new Date().toLocaleDateString('en-GB',{year:'numeric', month:'long', day:'numeric'})+'</span>');
if(LOCAL_MODE) setConn(null);
if(ME_EMAIL){ const uc=$('userChip'); uc.hidden=false; uc.querySelector('span').textContent = ME_EMAIL; }
// dashboard card buttons
$('unit-grid').addEventListener('click', e=>{
  const f = e.target.closest('[data-open-form]'), r = e.target.closest('[data-open-report]');
  if(f && !canEdit(f.dataset.openForm)){ toast('You have read-only access to this unit.'); return; }
  if(f){
    if(dirty && !confirm('You have unsaved changes on the form. Discard them?')) return;
    $('f-unit').value = f.dataset.openForm; $('f-date').value = f.dataset.day; _lastSel = {date:f.dataset.day, unit:f.dataset.openForm};
    document.querySelector('.navbar button[data-view="submit"]').click(); loadFormFor(); window.scrollTo({top:0, behavior:'smooth'});
  }
  if(r){ $('r-date').value = r.dataset.openReport; document.querySelector('.navbar button[data-view="compiled"]').click(); }
});
// deep links: #dashboard or #report opens that tab directly
const hv = String(BOOT.view || location.hash.replace('#','')); const navTo = {dashboard:'dashboard', report:'compiled', users:(IS_ADMIN?'users':'')}[hv] || (IS_VIEWER?'dashboard':'');
loadFormFor().then(()=>{ if(navTo) document.querySelector(`.navbar button[data-view="${navTo}"]`).click(); });
icons();
window.__appReady = true;
