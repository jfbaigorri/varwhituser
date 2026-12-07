'use strict';

const main = document.querySelector('#main');
const status = document.querySelector('#status');
const indicator = document.querySelector('#offline');
const evaluators = ['Colin Mulder','Jorge Baigorri','Brett Hafemann','Chris Rohde'];
const options = {
  A17:['Sí','No'], C19:['Checkfire 110','Checkfire 110-D','Checkfire 210','Checkfire 210-D','MP-N','SC-N'],
  G19:['Agente simple','Agente doble','Agentes gemelos'],
  D21:['LVS-NF-40','Foray DCP'], J21:['LVS-NF-40','Foray DCP'],
  D30:['Retroalimentación de presostato','Presostato neumático','Otro presostato','Ninguno']
};
const allFields = [...schema.fields,...schema.closing,...schema.groups.flatMap(g => [
  {cell:g.comment,label:'Comentarios'},...g.units.flat()
])];
const knownCells = new Set(allFields.map(f => f.cell));
const answers = ['Sí','Parcial','No','N/A'];
let db, record, pending = Promise.resolve(), messageTimer;
let urls = [];
let changing = false;
let renderCurrent;
let dashboardEvaluator = null;
let offlineStatus = 'Preparando acceso sin conexión';
const languagePicker = document.querySelector('#language');

function setOfflineStatus(value) {
  offlineStatus = value;
  indicator.textContent = tr(value);
}

languagePicker.value = language;
languagePicker.addEventListener('change',()=>{
  chooseLanguage(languagePicker.value);
  setOfflineStatus(offlineStatus);
  if (renderCurrent) renderCurrent();
});
setOfflineStatus(offlineStatus);

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key,value] of Object.entries(attrs)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2),value);
    else node.setAttribute(key,value);
  }
  node.append(...children);
  return node;
}

function message(text, persistent = false) {
  clearTimeout(messageTimer);
  status.textContent = tr(text);
  if (!persistent) messageTimer = setTimeout(() => { status.textContent = ''; },2200);
}

function openDatabase() {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open('vap-users-demo:'+demoScope,1);
    request.onupgradeneeded = () => request.result.createObjectStore('visits',{keyPath:'id'});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function storage(mode, action) {
  return new Promise((resolve,reject) => {
    const tx = db.transaction('visits',mode);
    const request = action(tx.objectStore('visits'));
    tx.oncomplete = () => resolve(request.result);
    tx.onabort = () => reject(tx.error || new Error('Guardado interrumpido'));
  });
}

function save(current = record, existingOnly = false) {
  current.updated = Date.now();
  pending = pending.catch(() => {}).then(() => storage('readwrite',store => {
    if (!existingOnly) return store.put(current);
    const lookup = store.getKey(current.id);
    lookup.onsuccess = () => { if (lookup.result!==undefined) store.put(current); };
    return lookup;
  }));
  pending.then(() => message('Guardado en este dispositivo'), () => message('Error de guardado. Conserva la pantalla y exporta un respaldo.',true));
  return pending;
}

function clear(...nodes) {
  stopVoiceCapture();
  urls.forEach(URL.revokeObjectURL);
  urls = [];
  main.replaceChildren(...nodes);
  window.scrollTo(0,0);
}

function button(label, fn, css = '') {
  return el('button',{type:'button',class:css,onclick:fn},tr(label));
}

async function goHome() {
  if (changing) return;
  try { await pending; await home(); }
  catch { message('El último guardado falló. Exporta un respaldo antes de salir.',true); }
}

async function home() {
  if (!demoUser) { demoLoginView(); return; }
  const records = (await storage('readonly',s => s.getAll())).filter(demoMayView);
  demoUpdateHeader();
  record = undefined;
  renderCurrent = home;
  const restore = el('input',{type:'file',accept:'.json,application/json',class:'file',onchange:async e => {
    const file = e.target.files[0];
    try { if (file) await importBackup(file); }
    catch { message('No se pudo importar el respaldo.',true); }
    finally { e.target.value = ''; }
  }});
  const create = button('Nueva evaluación',async () => {
      if(changing) return;
      changing = true;
      record = demoAssignVisit({id:uid(),updated:Date.now(),items:{},units:{},state:'open'});
      try { await save(); overview(); } catch { overview(); }
      finally {changing = false;}
    },'primary');
  clear(el('div',{class:'dashboard-hero'},
    el('div',{},el('h1',{},tr('Evaluaciones de terreno')),
      el('p',{},tr('Registra la revisión del sistema de supresión, adjunta fotos y retoma cada evaluación desde este dispositivo.'))),
    el('div',{class:'toolbar dashboard-actions'},
      el('label',{class:'button'},tr('Importar respaldo'),restore),create)),
    evaluationDashboard(records));
}

function evaluatorName(visit) {
  const name = visit.items.C9?.value?.trim().replace(/\s+/g,' ') || '';
  const known = {
    'colin mulder':'Colin Mulder',
    'jorge baigorri':'Jorge Baigorri',
    'brett hafemann':'Brett Hafemann',
    'brett p hafeman':'Brett Hafemann',
    'brett hafeman':'Brett Hafemann',
    'brett p. hafeman':'Brett Hafemann',
    'chris rohde':'Chris Rohde'
  };
  return Object.hasOwn(known,name.toLowerCase()) ? known[name.toLowerCase()] : name;
}

function isClosed(visit) {
  return visit.state==='closed';
}

function nextVisit(visit) {
  const value = visit.items.H9?.value || '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return tr('Sin programar');
  const date = new Date(value+'T00:00:00Z');
  if (!Number.isFinite(date.getTime())) return tr('Sin programar');
  return new Intl.DateTimeFormat(locale(),{dateStyle:'medium',timeZone:'UTC'}).format(date);
}

function evaluationStatus(visit) {
  const closed = isClosed(visit);
  return el('span',{class:'visit-status '+(closed?'visit-closed':'visit-open')},tr(closed?'Cerrada':'Abierta'));
}

function evaluationDashboard(records) {
  const ordered = [...records].sort((a,b)=>b.updated-a.updated);
  const names = demoIsEvaluator() ? [demoUser.name] : [...new Set([...evaluators,...ordered.map(evaluatorName)])];
  const allOption = 'all';
  const filter = el('select',{onchange:refresh},
    el('option',{value:allOption},tr('Todos los evaluadores')),
    ...names.map((name,index)=>el('option',{value:index},name || tr('Sin evaluador asignado'))));
  const selectedIndex = names.indexOf(dashboardEvaluator);
  filter.value = selectedIndex<0 ? allOption : String(selectedIndex);
  const visibleTotals = el('p',{class:'dashboard-selection','aria-live':'polite'});
  const list = el('div',{class:'dashboard-list'});
  const closed = records.filter(isClosed).length;
  refresh();
  return el('section',{class:'evaluation-dashboard','aria-label':tr('Panel de evaluaciones')},
    el('div',{class:'dashboard-totals'},
      el('div',{class:'dashboard-total'},el('strong',{},String(records.length)),tr('Total')),
      el('div',{class:'dashboard-total'},el('strong',{},String(records.length-closed)),tr('Abiertas')),
      el('div',{class:'dashboard-total'},el('strong',{},String(closed)),tr('Cerradas'))),
    el('div',{class:'dashboard-controls'},el('label',{class:'field dashboard-filter'},tr('Evaluador'),filter),visibleTotals),
    list);

  function refresh() {
    dashboardEvaluator = filter.value===allOption ? null : names[Number(filter.value)];
    const visible = dashboardEvaluator===null ? ordered : ordered.filter(visit=>evaluatorName(visit)===dashboardEvaluator);
    const closed = visible.filter(isClosed).length;
    visibleTotals.hidden = dashboardEvaluator===null;
    visibleTotals.textContent = String(visible.length-closed)+' '+tr('abiertas')+' · '+String(closed)+' '+tr('cerradas');
    list.replaceChildren(...(visible.length ? visible.map(visit=>
      el('article',{class:'card record evaluation-card'},scoreRing(visit.items),
        el('div',{class:'evaluation-card-copy'},el('b',{},title(visit)),
          el('p',{class:'evaluation-card-meta'},
            (evaluatorName(visit) || tr('Sin evaluador asignado'))+' · '+tr('Próxima visita')+' '+nextVisit(visit))),
        el('div',{class:'evaluation-card-actions'},evaluationStatus(visit),button('Abrir',()=>{record=visit;overview();}))))
      : [el('p',{class:'dashboard-empty'},tr('Sin evaluaciones para este evaluador.'))]));
  }
}

async function toggleEvaluationStatus() {
  if (changing) return;
  changing = true;
  const previous = record.state;
  const visit = record;
  visit.state = isClosed(visit) ? 'open' : 'closed';
  try {
    await save();
    if (record===visit && renderCurrent===overview) overview();
  } catch {
    visit.state = previous;
  } finally {
    changing = false;
  }
}

function uid() {
  return globalThis.crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
}
function title(r = record) { return [r.items.E12?.value,r.items.C12?.value].filter(Boolean).join(' · ') || tr('Evaluación sin identificar'); }
function scoreRing(items) {
  const {score} = calculateVarScore(items);
  const percentage = score===null ? 0 : Math.min(100,Math.max(0,score*100));
  const label = score===null ? 'N/A' : new Intl.NumberFormat(locale(),{style:'percent',maximumFractionDigits:0}).format(score);
  return el('div',{class:'score-ring',style:'--score-fill:'+percentage+'%',
    role:'img','aria-label':tr('Puntuación VAR')+' '+formatScore(score)},el('span',{'aria-hidden':'true'},label));
}
function scoreBadge(items) {
  const {score} = calculateVarScore(items);
  return el('p',{class:'score-badge'},el('span',{},tr('Puntuación VAR')),el('strong',{},formatScore(score)));
}
function entry(cell) { return record.items[cell] ||= {value:'',note:'',photos:[]}; }
function sum(...cells) {
  const values = cells.map(c => record.items[c]?.value).filter(v => v && Number.isFinite(Number(v)));
  return values.length ? values.reduce((total,v) => total+Number(v),0) : '';
}
function limit(g) {
  const counts = {tanques:sum('D23','J23'),manual:sum('C27'),ema:sum('C26'),boquillas:sum('D24','J24')};
  const expected = counts[g.quantity] ?? 1;
  const lastUsed = g.units.findLastIndex(unit => unit.some(f => {
    const data = record.items[f.cell];
    return data && (data.value || data.note || data.photos.length || data.audio);
  })) + 1;
  return Math.min(g.units.length,Math.max(expected === '' ? 1 : Math.floor(expected),lastUsed,record.units[g.comment] || 0));
}

function relevant(g,unit) {
  const panel = record.items.C19?.value;
  return unit.filter(f => {
    if (!panel) return true;
    if (f.part === 'Solo SC‑N') return panel === 'SC-N';
    if (f.part === 'Solo MP‑N') return panel === 'MP-N';
    if (f.part.startsWith('Checkfire 210 Solamente')) return panel.startsWith('Checkfire 210');
    return true;
  });
}

async function deleteEvaluation() {
  if (changing || !record) return;
  const id = record.id;
  if (!confirm(language==='en'
    ? `Delete “${title()}”? This will remove its answers, notes, photos and audio from this device.`
    : `¿Borrar «${title()}»? Se eliminarán sus respuestas, notas, fotos y audio de este dispositivo.`)) return;
  changing = true;
  try {
    await pending.catch(() => {});
    await storage('readwrite', store => store.delete(id));
    pending = Promise.resolve();
  } catch {
    message('No se pudo borrar la evaluación. Inténtalo de nuevo.',true);
    return;
  } finally {
    changing = false;
  }
  record = undefined;
  clear(el('h1',{},tr('Evaluación borrada')),button('Volver a evaluaciones',goHome));
  try { await home(); } catch {}
  message('Evaluación borrada de este dispositivo.');
}

function progressBar(done,total) {
  return el('progress',{value:done,max:Math.max(1,total),
    'aria-label':tr('Avance de respuestas')});
}

function answeredCount(fields,items) {
  return fields.filter(field=>Boolean(String(items[field.cell]?.value ?? '').trim())).length;
}

function overview() {
  renderCurrent = overview;
  const {items} = record;
  const panel = items.C19?.value;
  const formSections = [
    {label:'Datos de la evaluación',fields:schema.fields,open:details},
    ...schema.groups.map((group,index)=>{
      const applicable = !panel || (index!==5 && index!==6) ||
        (index===6 ? panel.startsWith('Checkfire') : !panel.startsWith('Checkfire'));
      const fields = applicable ? group.units.slice(0,limit(group)).flatMap(unit=>relevant(group,unit)).filter(f=>f.kind==='check') : [];
      return {label:group.title,fields,open:()=>checklist(index),applicable};
    })
  ];
  const totals = formSections.flatMap(group=>group.fields);
  const done = answeredCount(totals,items);
  const countText = (current,total) => language==='en' ? `${current} of ${total} answered` : `${current} de ${total} respondidas`;
  const cards = formSections.map(group=>{
    const total = group.fields.length;
    const answered = answeredCount(group.fields,items);
    const state = group.applicable===false ? 'No aplica' : answered===0 ? 'Sin iniciar' : answered===total ? 'Completa' : 'En curso';
    const modifier = state==='Completa' ? 'complete' : state==='En curso' ? 'active' : 'idle';
    return button(el('span',{class:'section-card-body'},
      el('strong',{},tr(group.label)),
      el('small',{},group.applicable===false ? tr('Otro tipo de panel') : countText(answered,total)),
      progressBar(answered,total),
      el('span',{class:'section-state section-state-'+modifier},tr(state))), group.open,'section-card');
  });
  const questionCount = language==='en' ? `${done} of ${totals.length} questions` : `${done} de ${totals.length} preguntas`;
  clear(button('Evaluaciones',goHome),
    el('div',{class:'evaluation-heading'},
      el('div',{},el('h1',{},title()),
        el('p',{class:'evaluation-heading-meta'}, (evaluatorName(record) || tr('Sin evaluador asignado'))+' · '+tr('Próxima visita')+' '+nextVisit(record))),
      el('div',{class:'evaluation-heading-status'},evaluationStatus(record),scoreBadge(items))),
    el('section',{class:'card evaluation-progress'},el('div',{class:'evaluation-progress-copy'},
      el('h2',{},tr('Avance general')),el('p',{},questionCount),progressBar(done,totals.length)),
      button(isClosed(record)?'Reabrir evaluación':'Cerrar evaluación',toggleEvaluationStatus)),
    el('h2',{class:'evaluation-section-title'},tr('Formulario')),
    el('div',{class:'section-grid evaluation-grid'},...cards),
    el('div',{class:'toolbar'},button('Hallazgos y cierre',closing)),
    el('div',{class:'card actions evaluation-exports'},el('h2',{},tr('Exportar evaluación')),
      el('p',{},tr('Descarga el formato VAR en PDF o usa el CSV para traspasar datos a Excel. El respaldo permite continuar en otro equipo.')),
      el('div',{class:'toolbar'},button('Descargar PDF del VAR',exportVarPdf,'primary'),button('Informe HTML con fotos',exportReport),button('CSV para Excel',exportCsv),button('Respaldo completo',exportBackup))),
    el('div',{class:'evaluation-delete'},button('Borrar evaluación',deleteEvaluation,'danger')));
}

function section(titleText,...nodes) {
  clear(button('Volver al formulario',overview),el('h1',{},tr(titleText)),...nodes);
}

function field(f) {
  const item = entry(f.cell);
  const attrs = {oninput:e => {item.value=e.target.value; save();}};
  const selectedEvaluator = f.cell==='C9' ? evaluatorName(record) : '';
  const choices = f.cell==='C9' ? [...evaluators,...(selectedEvaluator&&!evaluators.includes(selectedEvaluator)?[selectedEvaluator]:[])] : options[f.cell];
  let control;
  if (f.cell==='C9' && demoIsEvaluator()) {
    control = el('input',{type:'text',readonly:''});
  } else if (choices) {
    control = el('select',attrs,el('option',{value:''},tr('Seleccionar')),...choices.map(v=>el('option',{value:v},tr(v))));
  } else if(f.kind==='note') {
    control = el('textarea',attrs);
  } else {
    control = el('input',{...attrs,type:f.kind,min:f.kind==='number'?'0':''});
  }
  control.value = f.cell==='C9' ? selectedEvaluator : item.value;
  return el('label',{class:'field'},tr(f.label),control);
}

function details() {
  renderCurrent = details;
  section('Datos de la evaluación',
    el('div',{class:'card'},el('h2',{},tr('Identificación')),el('div',{class:'fields'},...schema.fields.slice(0,10).map(field))),
    el('div',{class:'card'},el('h2',{},tr('Sistema de supresión Ansul')),el('div',{class:'fields'},...schema.fields.slice(10).map(field))));
}
function closing() {
  renderCurrent = closing;
  const result = calculateVarScore(record.items);
  section('Hallazgos y cierre',
    ...schema.closing.map(f => el('div',{class:'card'},field(f),evidence(f))),
    el('div',{class:'card score-card'},el('h2',{},tr('Puntuación general de la instalación')),
      el('strong',{class:'score-total'},formatScore(result.score)),
      el('p',{},tr('El porcentaje se actualiza con las respuestas válidas y las cantidades indicadas en Datos de la evaluación.')),
      el('details',{},el('summary',{},tr('Ver puntuación por sección')),
        el('dl',{class:'score-rows'},...result.rows.flatMap(row=>[el('dt',{},tr(row.label)),el('dd',{},formatScore(row.score))])))));
}

function checklist(index, unitIndex = 0) {
  renderCurrent = () => checklist(index,unitIndex);
  const g = schema.groups[index];
  const multi = g.units.length>1;
  const count = limit(g);
  const singular = {tanques:'Tanque',manual:'Actuador',ema:'EMA',boquillas:'Boquilla'}[g.quantity];
  const controls = [];
  if(multi) {
    const select = el('select',{onchange:e=>checklist(index,Number(e.target.value))},...Array.from({length:count},(_,i)=>el('option',{value:i},`${tr(singular)} ${i+1}`)));
    select.value = unitIndex;
    controls.push(el('label',{class:'field unit'},tr('Componente'),select),
      button('Agregar componente',() => {
        if(count>=g.units.length) return message('Alcanzaste el máximo de la plantilla.');
        record.units[g.comment] = count+1;
        save();
        checklist(index,count);
      }));
  }
  let last = '';
  const cards = relevant(g,count ? g.units[unitIndex] : []).flatMap(f => {
    const heading = f.part && f.part!==last ? el('h2',{class:'part'},localizedPart(f.part)) : null;
    last = f.part;
    return [...(heading ? [heading] : []),el('article',{class:'card'},f.kind==='text' ? field(f) : question(f),evidence(f))];
  });
  section(g.title,el('div',{class:'toolbar'},...controls),...cards,
    el('div',{class:'card'},field({cell:g.comment,label:'Comentarios de la sección',kind:'note'}),evidence({cell:g.comment,label:'Comentarios de la sección'})),
    el('div',{class:'toolbar'},
      ...(unitIndex>0 ? [button(language==='en' ? `Previous ${tr(singular)}` : `${singular} anterior`,()=>checklist(index,unitIndex-1))] : []),
      ...(unitIndex+1<count ? [button(language==='en' ? `Next ${tr(singular)}` : `${singular} siguiente`,()=>checklist(index,unitIndex+1),'primary')] : []),
      button('Volver al formulario',overview)));
}

function question(f) {
  const item = entry(f.cell);
  const label = el('p',{class:'question',id:'q-'+f.cell},tr(f.label));
  const controls = el('div',{class:'choices',role:'group','aria-labelledby':label.id});
  const choices = /^C(?:39|4[0-6])$/.test(f.cell) ? [...hydrostaticAnswers,'N/A'] : answers;
  const selected = choices===answers ? item.value : ({'Sí':'Vigente','No':'Vencido'}[item.value] ?? item.value);
  for (const value of choices) {
    controls.append(el('button',{type:'button','data-value':value,'aria-pressed':selected===value,onclick:()=>{
      item.value = item.value===value ? '' : value;
      for(const control of controls.children) control.setAttribute('aria-pressed',control.dataset.value===item.value);
      save();
    }},tr(value)));
  }
  return el('div',{},label,controls);
}

function evidence(f) {
  const item = entry(f.cell);
  const photos = el('div',{class:'photos'});
  const summary = el('summary');
  function refresh() {
    summary.textContent = tr('Nota y fotos') + (item.photos.length ? ` · ${item.photos.length}` : '');
    for (const img of photos.querySelectorAll('img')) {
      URL.revokeObjectURL(img.src);
      urls = urls.filter(url => url!==img.src);
    }
    photos.replaceChildren(...item.photos.map((photo,i)=>{
      const src = URL.createObjectURL(photo.blob);
      urls.push(src);
      return el('div',{class:'photo'},el('img',{src,alt:tr('Evidencia')+(i+1),loading:'lazy'}),button('Quitar foto',()=>{
        if (!confirm(tr('¿Quitar esta foto de la evaluación?'))) return;
        item.photos.splice(i,1); save(); refresh();
      }));
    }));
  }
  const note = el('textarea',{oninput:e=>{ item.note=e.target.value;save(); }});
  note.value = item.note;
  const owner = record;
  function picker(label, capture) {
    const input = el('input',{type:'file',class:'file',accept:'image/*',...(capture?{capture:'environment'}:{multiple:''}),
      onchange:async e=>{
        const added = [...e.target.files].filter(file=>file.type.startsWith('image/'));
        e.target.value = '';
        if (!added.length) return;
        item.photos.push(...added.map(blob=>({name:blob.name,blob})));
        if (record===owner) {save();refresh();}
      }});
    return el('label',{class:'button'},label,input);
  }
  refresh();
  return el('details',{class:'media',...(item.photos.length || item.note || item.audio ? {open:''} : {}),
    ontoggle:e=>{if(!e.currentTarget.open) stopVoiceCapture(e.currentTarget);}
  },summary,
    el('label',{class:'field'},tr('Nota del ítem'),note),dictationControls(note,item,owner),
    el('div',{class:'toolbar'},picker(tr('Tomar foto'),true),picker(tr('Elegir fotos'),false)),photos);
}

const escapeHtml = text => String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const filled = item => item && (item.value || item.note || item.photos.length || item.audio);
const photoData = blob => new Promise((resolve,reject)=>{
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(blob);
});

function download(data,type,extension,visit = record) {
  const file = new Blob([data],{type});
  const url = URL.createObjectURL(file);
  const name = (visit.items.E12?.value || 'evaluacion').replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,45);
  const link = el('a',{href:url,download:`VAR-${name}-${visit.id.slice(0,8)}.${extension}`});
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

function exportCsv() {
  const csv = s => {
    const value = String(s ?? '');
    return '"'+(/^[\s]*[=+@-]/.test(value) ? "'" : '')+value.replaceAll('"','""')+'"';
  };
  const rows = [['Hoja','Celda','Ítem','Respuesta','Nota','Fotos']];
  for (const f of allFields) {
    const item = record.items[f.cell];
    if (filled(item)) rows.push(['Assessment Form',f.cell,f.label,item.value,item.note,item.photos.length]);
  }
  download('\uFEFF'+rows.map(row=>row.map(csv).join(';')).join('\r\n'),'text/csv;charset=utf-8','csv');
}
async function withPhotos(item) {
  return {...item,photos:await Promise.all(item.photos.map(async ({name,blob})=>({name,data:await photoData(blob)})))};
}
async function withAudio(item) {
  const ready = await withPhotos(item);
  if (item.audio) ready.audio = {data:await photoData(item.audio.blob),transcribed:Boolean(item.audio.transcribed),language:item.audio.language};
  return ready;
}

async function exportBackup() {
  try {
    const entries = Object.entries(record.items).filter(([,item])=>filled(item));
    const items = Object.fromEntries(await Promise.all(entries.map(async ([key,item])=>[key,await withAudio(item)])));
    download(JSON.stringify({format:'var-terreno',version:2,visit:{...record,items}}),'application/json','json');
  } catch { message('No se pudo generar el respaldo.',true); }
}
async function importBackup(file) {
  const data = JSON.parse(await file.text());
  const batch = data?.format==='var-terreno-batch' && data.version===1;
  if (batch && (!Array.isArray(data.evaluations) || !data.evaluations.length || data.evaluations.length>50)) {
    throw Error('Lote inválido');
  }
  const visits = [];
  for (const backup of batch ? data.evaluations : [data]) {
    const visit = await decodeBackup(backup);
    if (!demoMayView(visit) && batch) continue;
    visits.push(demoAssignVisit(visit));
  }
  if (!visits.length) { message('El lote no tiene evaluaciones para esta cuenta.',true); return; }
  await storage('readwrite',store=>{
    let request;
    for (const visit of visits) request=store.add(visit);
    return request;
  });
  dashboardEvaluator = null;
  await home();
  message(batch?'Evaluaciones importadas.':'Respaldo importado como nueva evaluación.');
}

async function decodeBackup(data) {
  if(data?.format!=='var-terreno' || ![1,2].includes(data.version) || !data.visit?.items) throw Error('Formato inválido');
  const items = {};
  for (const [cell,item] of Object.entries(data.visit.items)) {
    if(!knownCells.has(cell) || typeof item.value!=='string' || typeof item.note!=='string' || !Array.isArray(item.photos)) throw Error('Ítem inválido');
    items[cell] = {...item,photos:await Promise.all(item.photos.map(async p=>{
      if(typeof p.name!=='string' || !/^data:image\/[\w.+-]+;base64,/.test(p.data)) throw Error('Foto inválida');
      const [meta,encoded] = p.data.split(',',2);
      const bytes = Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
      return {name:p.name,blob:new Blob([bytes],{type:meta.slice(5,-7)})};
    }))};
    delete items[cell].audio;
    if (data.version===2 && item.audio) {
      const encoded = item.audio.data;
      if (typeof encoded!=='string' || encoded.length>Math.ceil(maxAudioBytes/3)*4+100 ||
          !/^data:(audio\/[\w.+-]+|video\/(mp4|webm));base64,/.test(encoded)) throw Error('Audio inválido');
      const [meta,body] = encoded.split(',',2);
      const bytes = Uint8Array.from(atob(body),c=>c.charCodeAt(0));
      if (bytes.length>maxAudioBytes) throw Error('Audio demasiado grande');
      items[cell].audio = {blob:new Blob([bytes],{type:meta.slice(5,-7)}),transcribed:item.audio.transcribed===true,language:item.audio.language==='en'?'en':'es'};
    }
  }
  const units = {};
  for(const g of schema.groups) {
    const count = data.visit.units?.[g.comment];
    if(Number.isInteger(count) && count>0 && count<=g.units.length) units[g.comment]=count;
  }
  return {id:uid(),updated:Date.now(),items,units,state:data.visit.state==='closed'?'closed':'open'};
}

async function exportReport() {
  const reportLanguage = language;
  const reportText = text=>tr(text,reportLanguage);
  const reportLocale = locale();
  async function itemHtml(f) {
    const item = record.items[f.cell];
    if(!filled(item)) return '';
    const {photos,audio} = await withAudio(item);
    return `<article><strong>${escapeHtml(reportText(f.label))}</strong> <small>${f.cell}</small>`+
      (item.value ? `<div>${escapeHtml(f.kind==='check' ? reportText(item.value) : item.value)}</div>` : '')+
      (item.note ? `<p>${escapeHtml(item.note)}</p>` : '')+
      (audio ? `<p><audio controls preload="none" src="${escapeHtml(audio.data)}"></audio></p>` : '')+
      photos.map(p=>`<figure><img src="${escapeHtml(p.data)}" alt="${reportText('Evidencia')}"><figcaption>${escapeHtml(p.name)}</figcaption></figure>`).join('')+'</article>';
  }
  async function sectionHtml(label,fields) {
    const body = (await Promise.all(fields.map(itemHtml))).join('');
    return body ? `<h2>${escapeHtml(reportText(label))}</h2>${body}` : '';
  }
  try {
    const parts = [await sectionHtml('Datos de la evaluación',schema.fields)];
    for(const g of schema.groups) {
      const labels = {tanques:'Tanque',manual:'Actuador',ema:'EMA',boquillas:'Boquilla'};
      const body = (await Promise.all(g.units.map(async (unit,i)=>{
        const content = (await Promise.all(unit.map(itemHtml))).join('');
        return content ? (g.quantity?`<h3>${reportText(labels[g.quantity])} ${i+1}</h3>`:'')+content : '';
      }))).join('')+await itemHtml({cell:g.comment,label:'Comentarios de la sección'});
      if(body) parts.push(`<h2>${escapeHtml(reportText(g.title))}</h2>${body}`);
    }
    parts.push(await sectionHtml('Hallazgos y cierre',schema.closing));
    const result = calculateVarScore(record.items);
    parts.push(`<h2>${reportText('Puntuación general de la instalación')}</h2><p><strong>${formatScore(result.score,reportLocale)}</strong></p><ul>${result.rows.map(row=>`<li>${escapeHtml(reportText(row.label))} · ${formatScore(row.score,reportLocale)}</li>`).join('')}</ul>`);
    download(`<!doctype html><html lang="${reportLanguage}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${reportText('Informe VAR')}</title><style>body{font:16px/1.5 system-ui;max-width:850px;margin:auto;padding:24px;color:#17251f}article{padding:10px 0;border-bottom:1px solid #ccc;break-inside:avoid}p,article div{white-space:pre-wrap}small{color:#555}figure{display:inline-block;margin:12px}img{width:240px;max-width:80vw;max-height:290px;object-fit:contain}figcaption{font-size:12px}</style><h1>${escapeHtml(title())}</h1><p>${reportText('Evaluación VAR · Registro de terreno')}</p>${parts.join('')}</html>`,'text/html;charset=utf-8','html');
  } catch { message('No se pudo generar el informe.',true); }
}

document.querySelector('#home').addEventListener('click',e=>{e.preventDefault(); if(db) goHome();});
openDatabase().then(async connection=>{
  db=connection;
  demoRestoreSession();
  await home();
  navigator.storage?.persist?.().catch(()=>{});
}).catch(()=>clear(el('h1',{},tr('Almacenamiento no disponible')),el('p',{},tr('Abre la app en una ventana normal de tu navegador y vuelve a intentarlo.'))));

if ('serviceWorker' in navigator) {
  const prepared = () => setOfflineStatus('Disponible sin conexión');
  navigator.serviceWorker.addEventListener('controllerchange',prepared);
  navigator.serviceWorker.register('./sw.js').then(()=>{
    if(navigator.serviceWorker.controller) prepared();
  }).catch(()=>{ setOfflineStatus('Acceso sin conexión no disponible'); });
} else {
  setOfflineStatus(location.protocol==='file:' ? 'Archivo local' : 'Acceso sin conexión no disponible');
}
