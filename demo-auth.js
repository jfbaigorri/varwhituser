'use strict';

const demoScope = new URL('./',location.href).pathname;
const demoSessionKey = 'vap-demo-session:'+demoScope;
const demoPassword = 'DemoVAP26';
const demoAccounts = [
  {username:'colin',name:'Colin Mulder',role:'evaluator'},
  {username:'jorge',name:'Jorge Baigorri',role:'evaluator'},
  {username:'brett',name:'Brett Hafemann',role:'evaluator'},
  {username:'chris',name:'Chris Rohde',role:'evaluator'},
  {username:'supervisor',name:'Supervisor demo',role:'supervisor'}
];
let demoUser = null;

function demoSignIn(username,password) {
  const account = demoAccounts.find(user=>user.username===username.trim().toLowerCase());
  if (!account || password!==demoPassword) return false;
  demoUser = account;
  try { sessionStorage.setItem(demoSessionKey,account.username); } catch {}
  return true;
}

function demoRestoreSession() {
  let username;
  try { username = sessionStorage.getItem(demoSessionKey); } catch {}
  demoUser = demoAccounts.find(user=>user.username===username) || null;
}

function demoSignOut() {
  demoUser = null;
  try { sessionStorage.removeItem(demoSessionKey); } catch {}
}

function demoIsEvaluator() { return demoUser?.role==='evaluator'; }

function demoMayView(visit) {
  return demoUser?.role==='supervisor' || (demoIsEvaluator() && evaluatorName(visit)===demoUser.name);
}

function demoAssignVisit(visit) {
  if (demoIsEvaluator()) visit.items.C9 = {...(visit.items.C9 || {note:'',photos:[]}),value:demoUser.name};
  return visit;
}

function demoUpdateHeader() {
  const account = document.querySelector('#demo-account');
  account.replaceChildren(...(demoUser ? [
    el('span',{},demoUser.name+' · '+tr(demoIsEvaluator()?'Rol evaluador':'Rol supervisor')),
    button('Cerrar sesión',demoLogOut)
  ] : []));
  account.hidden = !demoUser;
}

async function demoLogOut() {
  if (changing) return;
  stopVoiceCapture();
  try { await pending; } catch { message('El último guardado falló. Exporta un respaldo antes de salir.',true); return; }
  demoSignOut();
  record = undefined;
  dashboardEvaluator = null;
  demoLoginView();
}

function demoLoginView() {
  renderCurrent = demoLoginView;
  demoUpdateHeader();
  const user = el('input',{name:'username',autocomplete:'username',required:''});
  const password = el('input',{name:'password',type:'password',autocomplete:'current-password',required:''});
  const error = el('p',{class:'demo-login-error',role:'alert'});
  const form = el('form',{class:'card demo-login',onsubmit:async event=>{
    event.preventDefault();
    if (!demoSignIn(user.value,password.value)) {
      error.textContent = tr('Usuario o clave de prueba incorrectos.');
      return;
    }
    password.value = '';
    await home();
  }},
  el('h1',{},tr('Acceso de demostración')),
  el('p',{},tr('Usa una cuenta ficticia. Este acceso no protege datos reales y las evaluaciones quedan en este navegador.')),
  el('label',{class:'field'},tr('Usuario'),user),
  el('label',{class:'field'},tr('Clave'),password),
  el('button',{type:'submit',class:'primary'},tr('Ingresar')),
  error,
  el('details',{},el('summary',{},tr('Ver cuentas de prueba')),
    el('p',{},tr('Usuarios')+': '+demoAccounts.map(account=>account.username).join(', ')),
    el('p',{},tr('Clave de prueba')+': ',el('code',{},demoPassword))));
  clear(form);
}
