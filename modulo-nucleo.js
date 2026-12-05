// ============================================================
// MÓDULO: NÚCLEO: estado, ayudantes, roles, notificaciones, conexión a Supabase, carga de datos, navegación y actualización automática
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function safeGet(k,def){try{var v=localStorage.getItem(k);return v!==null?v:def}catch(e){return def}}
function safeSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function lget(k,def){try{var v=localStorage.getItem("iccvgd_"+k);return v?JSON.parse(v):def}catch(e){return def}}
function lset(k,v){try{localStorage.setItem("iccvgd_"+k,JSON.stringify(v))}catch(e){}}
var $=function(i){return document.getElementById(i)};

function showFatalError(stage,err){
  var msg=(err&&(err.message||err.error_description||String(err)))||"Error desconocido";
  var el=$("app");
  if($("nav"))$("nav").style.display="none";
  if(el){
    el.innerHTML='<div class="err-box"><h3>⚠️ No se pudo completar la carga</h3>'
      +'<p class="note">Etapa: <b>'+esc(stage||"Inicio")+'</b></p>'
      +'<div class="err-code">'+esc(msg)+'</div>'
      +'<button class="btn" onclick="retryBoot()">🔄 Reintentar ahora</button>'
      +'<button class="btn alt" onclick="forceLoginScreen()">🔐 Ir a iniciar sesión</button>'
      +'</div>';
  }
}
function appIsUp(){return typeof S!=="undefined"&&!!S&&S.booted===true}
function isNetErr(e){
  var m=String((e&&(e.message||e.error_description))||e||"");
  return navigator.onLine===false||/fetch|network|load failed|timeout|timed out|abort|conexi/i.test(m);
}
function isBusyErr(e){
  var m=String((e&&(e.message||e.error_description||e.details))||e||"");
  return navigator.onLine===false||/pool|timed out|timeout|too many|503|502|504|failed to fetch|network|load failed|abort|conexi/i.test(m);
}
function showOfflineBar(msg){
  try{
    var b=document.getElementById("offline_bar");
    if(!b){
      b=document.createElement("div");b.id="offline_bar";b.setAttribute("role","status");
      b.style.cssText="position:fixed;top:0;left:0;right:0;z-index:30;background:#B45309;color:#fff;text-align:center;font:700 15px system-ui,sans-serif;padding:calc(6px + env(safe-area-inset-top,0px)) 10px 6px;pointer-events:none";
      b.textContent="📡 Sin conexión · reintentando…";
      document.body.appendChild(b);
    }
    if(msg)b.textContent=msg;
    b.style.display="block";
  }catch(e){}
}
function hideOfflineBar(){try{var b=document.getElementById("offline_bar");if(b){b.style.display="none";b.textContent="📡 Sin conexión · reintentando…"}}catch(e){}}
window.addEventListener("error",function(ev){
  if(appIsUp()){try{console.warn("Error en la app:",ev&&ev.message)}catch(e){}return}
  if(ev&&ev.message)showFatalError("Script en navegador",ev.message+(ev.lineno?" (línea "+ev.lineno+")":""));
});
window.addEventListener("unhandledrejection",function(ev){
  if(appIsUp()){
    try{console.warn("Promesa sin resolver:",ev&&ev.reason)}catch(e){}
    if(isNetErr(ev&&ev.reason))showOfflineBar();
    return;
  }
  showFatalError("Promesa sin resolver",ev&&ev.reason?ev.reason:"Error de conexión");
});
window.addEventListener("offline",function(){if(appIsUp())showOfflineBar()});
window.addEventListener("online",function(){
  if(!appIsUp()||!U||!ME||ME.role==="pendiente"){hideOfflineBar();return}
  load().then(function(ok){if(ok!==false){hideOfflineBar();if(S._stale){S._stale=false;draw()}flushPendingSync()}}).catch(function(){});
});

var SB=null;
try{
  if(window.supabase&&typeof window.supabase.createClient==="function"){
    SB=window.supabase.createClient("https://qszdcipapiiqtzryhnzl.supabase.co","sb_publishable_bQQXZdbBeMrD-kYbVJGT0A_UEtRHNnZ");
  }else{
    showFatalError("Carga de Supabase","No se cargó la librería de Supabase desde el CDN. Revisa tu conexión a internet o bloqueadores.");
  }
}catch(e){
  showFatalError("Inicializar Supabase",e);
}

var ST=["Visitante","Nuevo creyente","Discípulo","Miembro","Servidor","Líder","Discipulador","Pastor"],COL={"Visitante":"#E07B12","Nuevo creyente":"#2F9E5B","Discípulo":"#1565C0","Miembro":"#00897B","Servidor":"#8E4FC7","Líder":"#B26A00","Discipulador":"#D6336C","Pastor":"#37474F"},ST_EMO={"Visitante":"👋","Nuevo creyente":"🌱","Discípulo":"📖","Miembro":"🪪","Servidor":"🤝","Líder":"🧭","Discipulador":"🎓","Pastor":"⛪"},CELLS=[],CE=[];

var S={tab:"ini",ui_mode:(safeGet("iccvgd_ui_mode","simple")==="clasica"?"clasica":"simple"),first_welcome_modal:false,mod_notifs:{},im:null,rd:null,rm:null,mm:null,ft:null,fm:null,fy:"all",rec:false,pw:false,q:"",aq:"",f:"Todos",fc:"Todas",fb:"Todos",sel:null,tb:null,lv:1,ia:null,cm:"or",pn:false,tn:false,T:{},rs:null,ri:0,cl:1,bad:[],ok:false,ev:"Culto dominical",dl_view:null,dl_lv:1,dl_open:null,dl_ans:{},dl_ed:null,dl_q:[],am:"lista",gd:null,more:false,pcell:"Todas",prayed:{},grad_name:"",tb_fold:{1:true},tb_lvl_filter:0,tb_disc_filter:"todos",lux_edit:false,ev_view:"tarjetas",dev_modal:false,tr_modal:false,chat_ch:"general",chat_priv_target:"",chat_msgs:[],worship_prog:[],worship_songs:[],worship_inv:[],worship_funds:[],worship_sub:null,wp_files:[],wp_edit_id:null,wp_draft:null,wp_uploading:false,wp_transpose:{},stage_modal:null,wp_file_q:"",wp_song_q:"",img_modal:null,retiro_cfg:{nombre:"Retiro Espiritual Iglesia ICCVGD",fecha:"",tarifa:0,lugar:"",notas:""},retiro_list:[],retiro_q:"",retiro_f:"todos",uno_view:false,uno_rooms:[],uno_room:null,uno_wild_idx:null,uno_join_code:"",uno_sub:null,uno_poll:null,sync_modal:false,sync_url:safeGet("iccvgd_sheets_sync_url",""),sync_busy:false,sync_log:"",sync_month:today().slice(0,7)},U=null,ME=null,P=[],AT=[],EQ=[],AN=[],PR=[],TE=[],AR=[],AM=[],MR=[],RP=[],IC=[],EC=[],FN=[],DL=[],DP=[],AG=[],AGM=[],R0={};

// ===== PUNTOS DE NOTIFICACIÓN EN MÓDULOS POR ACCIONES DEL EQUIPO =====
var _teamRealtimeSub=null;
var _teamPollTimer=null;
var TABLE_TO_MOD={
  announcements:"ini",
  people:"reg",
  attendance:"asis",
  attendance_general:"asis",
  cells:"cel",
  disciple_progress:"tabl",
  disciple_lessons:"tabl",
  monthly_reports:"rend",
  prayers:"com",
  testimonies:"com",
  uno_games:"retos",
  worship_programs:"alabanza",
  worship_songs:"alabanza",
  worship_inventory:"alabanza",
  worship_funds:"alabanza",
  finance_entries:"fin",
  profiles:"equipo"
};
var MOD_LABELS={
  ini:"Inicio / Cartelera",
  reg:"Registro",
  asis:"Asistencia",
  cel:"Células",
  tabl:"Tablero de Discipulado",
  rend:"Rendición",
  com:"Comunidad",
  retos:"Retos / UNO",
  alabanza:"Alabanza",
  fin:"Finanzas",
  equipo:"Equipo"
};

function getSeenMap(){
  return lget("mod_seen_"+(U?U.id:"anon"),{});
}
function markModuleSeen(modId){
  if(!modId)return;
  var seen=getSeenMap();
  seen[modId]=new Date().toISOString();
  lset("mod_seen_"+(U?U.id:"anon"),seen);
  if(S.mod_notifs&&S.mod_notifs[modId]){
    delete S.mod_notifs[modId];
  }
}
function triggerModuleDot(modId,desc,silent){
  if(!modId)return;
  var al=allowedTabsForMe();
  if(al.indexOf(modId)<0)return;
  if(S.tab===modId&&!S.more){
    markModuleSeen(modId);
    return;
  }
  S.mod_notifs[modId]={desc:desc||"Nueva acción del equipo",at:new Date().toISOString()};
  if(!silent){
    toast("🔴 Actividad en "+(MOD_LABELS[modId]||modId));
  }
  if(typeof draw==="function")draw();
}
function evaluateSnapshotsForDots(){
  if(!U||!ME||ME.role==="pendiente")return;
  var seen=getSeenMap();
  var initFlagKey="iccvgd_seen_init_"+U.id;
  if(!safeGet(initFlagKey,"")){
    var nowIso=new Date().toISOString();
    ["ini","reg","asis","cel","tabl","rend","com","retos","fin","equipo"].forEach(function(m){seen[m]=nowIso;});
    lset("mod_seen_"+U.id,seen);
    safeSet(initFlagKey,"1");
    return;
  }
  var latestByMod={};
  function consider(mod,ts,label){
    if(!ts)return;
    var iso=new Date(ts).toISOString();
    if(!latestByMod[mod]||iso>latestByMod[mod].ts){
      latestByMod[mod]={ts:iso,label:label};
    }
  }
  (AN||[]).forEach(function(a){consider("ini",a.updated_at||a.created_at,"Nuevo anuncio o evento")});
  (P||[]).forEach(function(p){consider("reg",p.updated_at||p.created_at,"Actualización en registro")});
  (AT||[]).forEach(function(a){consider("asis",a.created_at||(a.event_date?a.event_date+"T12:00:00Z":null),"Asistencia registrada")});
  (AG||[]).forEach(function(g){consider("asis",g.created_at||(g.event_date?g.event_date+"T12:00:00Z":null),"Conteo general registrado")});
  (PR||[]).forEach(function(p){consider("com",p.created_at,"Nueva petición de oración")});
  (TE||[]).forEach(function(t){consider("com",t.created_at,"Nuevo testimonio")});
  (RP||[]).forEach(function(r){consider("rend",r.updated_at||r.created_at,"Nuevo informe de rendición")});
  (MR||[]).forEach(function(r){consider("rend",r.updated_at||r.created_at,"Informe mensual actualizado")});
  (DL||[]).forEach(function(l){consider("tabl",l.updated_at||l.created_at,"Lección de discipulado actualizada")});
  (FN||[]).forEach(function(f){consider("fin",f.created_at,"Nuevo movimiento financiero")});
  (S.worship_prog||[]).forEach(function(w){consider("alabanza",w.updated_at||w.created_at,"Nueva programación o partitura en Alabanza")});

  var al=allowedTabsForMe();
  Object.keys(latestByMod).forEach(function(mod){
    if(al.indexOf(mod)<0)return;
    if(S.tab===mod){markModuleSeen(mod);return;}
    var lastSeen=seen[mod]||"1970-01-01T00:00:00.000Z";
    if(latestByMod[mod].ts>lastSeen){
      S.mod_notifs[mod]={desc:latestByMod[mod].label,at:latestByMod[mod].ts};
    }
  });
}
function startTeamActivityWatcher(){
  if(!SB||!U||!ME||ME.role==="pendiente")return;
  if(_teamRealtimeSub){try{SB.removeChannel(_teamRealtimeSub);}catch(e){}_teamRealtimeSub=null;}
  try{
    var ch=SB.channel("iccvgd_team_activity_"+U.id);
    Object.keys(TABLE_TO_MOD).forEach(function(tbl){
      ch=ch.on("postgres_changes",{event:"*",schema:"public",table:tbl},function(payload){
        var mod=TABLE_TO_MOD[tbl];
        var rec=(payload&&(payload.new||payload.old))||{};
        if(rec.user_id&&rec.user_id===U.id)return;
        if(rec.author_id&&rec.author_id===U.id)return;
        _rtDirty=true;
        triggerModuleDot(mod,"Acción reciente en "+(MOD_LABELS[mod]||tbl),false);
      });
    });
    _teamRealtimeSub=ch.subscribe();
  }catch(e){}

  if(_teamPollTimer)clearInterval(_teamPollTimer);
  _teamPollTimer=setInterval(async function(){
    if(!U||!ME||ME.role==="pendiente")return;
    if(document.visibilityState==="hidden")return;
    if(navigator.onLine===false){showOfflineBar();return}
    var nowT=Date.now();
    if(nowT<_pollNext)return;
    if(!_rtDirty&&nowT-_lastLoadOk<180000){checkRemoteVersion(true);return}
    try{
      var prevNotifs=JSON.stringify(S.mod_notifs||{});
      var wasStale=!!S._stale;
      var lightOnly=(!_rtDirty)&&S.tab==="tabl"&&(Date.now()-_lastFullLoad<600000);
      var okLoad=lightOnly?await loadDiscipleshipLight():await load();
      if(okLoad===false){
        _pollFail++;
        _pollNext=Date.now()+Math.min(300000,60000*Math.pow(2,_pollFail-1));
        return;
      }
      _pollFail=0;_pollNext=0;_rtDirty=false;S._stale=false;
      await resyncStoredExamResults(false);
      evaluateSnapshotsForDots();
      checkRemoteVersion(true);
      if((wasStale||JSON.stringify(S.mod_notifs||{})!==prevNotifs) && typeof draw==="function"){
        draw();
      }
    }catch(e){}
  }, 60000);
}

// ===== TEMA CLARO / PASTEL / OSCURO =====
function getTheme(){return safeGet("iccvgd_theme",null)||(window.matchMedia&&window.matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")}
function applyTheme(th){document.documentElement.setAttribute("data-theme",th);safeSet("iccvgd_theme",th)}
function toggleTheme(){var cur=getTheme(),next=cur==="light"?"pastel":(cur==="pastel"?"dark":"light");applyTheme(next);draw()}
(function(){var saved=safeGet("iccvgd_theme",null);if(saved)document.documentElement.setAttribute("data-theme",saved)})();
try{S.prayed=JSON.parse(localStorage.getItem("iccvgd_prayed")||"{}")}catch(e){S.prayed={}}
function togglePray(id){S.prayed[id]=!S.prayed[id];try{localStorage.setItem("iccvgd_prayed",JSON.stringify(S.prayed))}catch(e){}toast(S.prayed[id]?"🙏 Te uniste en oración":"Marca retirada");draw()}

// ===== ROLES MÚLTIPLES / EQUIPO =====
var ROLE_META={
  pastor:{lbl:"Pastor",emo:"⛪"},
  tesorero:{lbl:"Tesorero",emo:"💼"},
  lider_alabanza:{lbl:"Líder de alabanza",emo:"🎸"},
  asistencia_alabanza:{lbl:"Asistencia de alabanza",emo:"🎤"},
  lider_servidores:{lbl:"Líder de servidores",emo:"🛡️"},
  lider_celula:{lbl:"Líder de célula",emo:"🏘️"},
  asistente_lider:{lbl:"Asistente de líder",emo:"🤝"},
  lider:{lbl:"Líder",emo:"🧭"},
  coordinador:{lbl:"Coordinador",emo:"📋"},
  discipulador:{lbl:"Discipulador",emo:"🎓"},
  servidor:{lbl:"Servidor",emo:"🛠️"},
  miembro:{lbl:"Miembro",emo:"🪪"},
  discipulo:{lbl:"Discípulo",emo:"📖"},
  pendiente:{lbl:"Pendiente",emo:"⏳"}
};
var RO=Object.keys(ROLE_META).map(function(k){return[k,ROLE_META[k].emo+" "+ROLE_META[k].lbl]});
var ROL_EMO={};Object.keys(ROLE_META).forEach(function(k){ROL_EMO[k]=ROLE_META[k].emo});

function myRoles(){
  if(!ME)return[];
  if(Array.isArray(ME.roles)&&ME.roles.length)return ME.roles;
  return ME.role?[ME.role]:["pendiente"];
}
function hasRole(r){return myRoles().indexOf(r)>-1}
function isPastor(){return hasRole("pastor")}
function isTesorero(){return isPastor()}
function isWorshipLeader(){return isPastor()||hasRole("lider_alabanza")}
function isWorshipAsis(){return isPastor()||hasRole("lider_alabanza")||hasRole("asistencia_alabanza")}
function isServersLeader(){return isPastor()||hasRole("lider_servidores")}
function isLider(){return hasRole("lider")||hasRole("lider_celula")}
function isAsistenteLider(){return hasRole("asistente_lider")}
function isCellLeaderOrAsst(){return isLider()||isAsistenteLider()}
function isCoordinador(){return hasRole("coordinador")}
function isDiscipulador(){return hasRole("discipulador")}
function isMiembro(){return hasRole("miembro")}
function isServidor(){return hasRole("servidor")||isWorshipAsis()||isServersLeader()}
function canEditFinanzas(){return isPastor()}
function isOnlyDiscipulo(){
  return hasRole("discipulo") && !isPastor() && !isDiscipulador() && !isCellLeaderOrAsst() && !isCoordinador() && !isLider();
}
function canAccessLessonsAndExams(){
  return !isOnlyDiscipulo();
}

// ===== BOTONES PLEGABLES DE IDENTIDAD PARA EVITAR SATURACIÓN =====
var FOLDS={};
function foldBtn(id,emo,title,badge,col,inner,defOpen){
  var isOpen=FOLDS[id]!==undefined?FOLDS[id]:!!defOpen;
  return'<details class="sec-fold"'+(isOpen?' open':'')+' ontoggle="FOLDS[\''+id+'\']=this.open"><summary><span class="sec-tag"><span class="sec-emo">'+emo+'</span><span>'+title+'</span></span><span style="display:inline-flex;align-items:center;gap:8px">'+(badge!==null&&badge!==undefined?'<span class="pill" style="background:'+(col||'#1565C0')+'">'+badge+'</span>':'')+'<span class="sec-chev">▼</span></span></summary><div class="sec-fold-body">'+inner+'</div></details>';
}

function fmtLines(s){return esc(s).replace(/\r?\n/g,"<br>")}
function toast(t){var d=document.createElement("div");d.className="toast";d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
function ini(n){return(n||"MI").trim().split(/\s+/).map(function(w){return w[0]}).slice(0,2).join("").toUpperCase()}
function today(){return new Date().toLocaleDateString("en-CA")}
function wk(d){return Math.floor((new Date(today())-new Date(d))/6048e5)}
function row(p,fn){var dNames=getDisciplerNames(p);return '<div class="card"><button class="row" style="border:0;background:none;padding:0" onclick="'+fn+'"><span class="av" style="background:'+(COL[p.stage]||"#1565C0")+'">'+esc(ini(p.name))+'</span><span class="grow"><b>'+esc(p.name)+'</b><small>'+esc(p.cell||"Sin célula")+(p.lvl?" · "+esc(p.lvl):"")+(dNames.length?" · 🎓 "+esc(dNames.join(", ")):"")+'</small></span><span class="pill" style="background:'+(COL[p.stage]||"#1565C0")+'">'+esc(p.stage)+'</span></button></div>'}

function renderHeader(){
  var th=getTheme(),tIcon=th==="light"?"🌸 Pastel":(th==="pastel"?"🌙 Oscuro":"☀️ Claro");
  var fechaHoy=new Date().toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"long"});
  fechaHoy=fechaHoy.charAt(0).toUpperCase()+fechaHoy.slice(1);
  var saludo=ME&&ME.name?"Hola, "+esc(ME.name.split(" ")[0]):"Iglesia ICCVGD";
  var h='<div class="hdr-top"><div class="hdr-brand"><div><h1>ICCVGD</h1><p>'+saludo+' · '+fechaHoy+'</p></div></div><div class="hdr-actions">'+(ME&&(canEditFinanzas()||isCoordinador())?'<button class="theme-btn" onclick="S.sync_modal=true;draw()" title="Sincronizar con Iglesia_Registro general">📊 Sheets</button>':'')+'<button id="btn_upd_app" class="upd-btn" onclick="forceAppUpdate()" aria-label="Actualizar aplicación">🔄 Actualizar</button><button class="theme-btn" onclick="toggleTheme()" aria-label="Cambiar tema">'+tIcon+'</button></div></div>';
  if(ME){
    var rolesLbl=myRoles().map(function(r){
      var base=(ROLE_META[r]&&ROLE_META[r].lbl)||r;
      if(r==="lider"||r==="lider_celula"||r==="asistente_lider")return base+(ME.cell?" de "+esc(ME.cell):" (sin célula)");
      return base;
    }).join(" · ");
    h+='<div class="who"><span>👤 '+esc(ME.name||U.email)+' · <b>'+rolesLbl+'</b></span><span><button class="chip" onclick="S.pw=true;draw()">🔑 Clave</button></span></div>';
  }
  $("hdr").innerHTML=h;
}

function authv(){return'<div class="card"><h3>🔐 Entrar</h3><label>Correo</label><input id="em" type="email" autocomplete="username"><label>Contraseña (mínimo 6 caracteres)</label><input id="pw" type="password" autocomplete="current-password"><label>Tu nombre (solo al crear cuenta)</label><input id="nm"><button class="btn" onclick="auth(0)">Entrar</button><button class="btn alt" onclick="auth(1)">Crear cuenta</button><button class="btn alt" onclick="forgot()">Olvidé mi contraseña</button><p class="note">La primera cuenta creada es la del pastor. Las demás reciben su rol y célula desde Equipo.</p></div>'}
async function auth(n){
  if(!SB){showFatalError("Autenticación","Supabase no está inicializado.");return}
  var e=$("em").value.trim(),p=$("pw").value,r;
  if(!e||p.length<6){toast("Escribe el correo y una contraseña de 6 o más caracteres");return}
  r=n?await SB.auth.signUp({email:e,password:p,options:{data:{name:$("nm").value.trim()}}}):await SB.auth.signInWithPassword({email:e,password:p});
  if(r.error){toast(r.error.message);return}
  if(n&&!r.data.session){toast("Revisa tu correo para confirmar la cuenta");return}
  await boot()
}
async function out(){if(SB)await SB.auth.signOut();try{localStorage.removeItem("iccvgd_snap")}catch(e){}ME=null;U=null;P=[];draw()}
function forceLoginScreen(){U=null;ME=null;S.rec=false;S.pw=false;draw()}
async function retryBoot(){if($("app"))$("app").innerHTML='<p class="note">Reintentando conexión...</p>';await boot()}

async function boot(){
  S.chat_msgs=lget("chat_msgs",[]);
  S.worship_prog=lget("worship_prog",[]);
  S.worship_songs=lget("worship_songs",[]);
  S.worship_inv=lget("worship_inv",[]);
  S.worship_funds=lget("worship_funds",[]);
  S.retiro_cfg=lget("retiro_cfg",{nombre:"Retiro Espiritual Iglesia ICCVGD",fecha:"",tarifa:0,lugar:"",notas:""});
  S.retiro_list=lget("retiro_list",[]);
  if(!SB){showFatalError("Inicializar Supabase","No se pudo conectar con Supabase.");return}
  try{
    var s=await SB.auth.getSession();
    if(s.error)throw s.error;
    U=(s.data&&s.data.session&&s.data.session.user)||null;
    if(!U){ME=null;S.booted=true;draw();return}
    var r=await SB.from("profiles").select("*").eq("id",U.id).maybeSingle();
    if(r.error)throw r.error;
    var rawMe=r.data||{role:"pendiente",cell:null,name:""};
    var savedCombos=lget("role_combos",{});
    if(Array.isArray(rawMe.roles)&&rawMe.roles.length){rawMe.role=rawMe.roles[0]}
    else if(Array.isArray(savedCombos[U.id])&&savedCombos[U.id].length){rawMe.roles=savedCombos[U.id];rawMe.role=rawMe.roles[0]}
    else{rawMe.roles=[rawMe.role||"pendiente"]}
    ME=rawMe;
    if(ME.role!=="pendiente"){
      if($("app"))$("app").innerHTML='<p class="note">Cargando datos de la iglesia…</p>';
      await load();
      await resyncStoredExamResults(false);
      evaluateSnapshotsForDots();
      markModuleSeen(S.tab);
      checkFirstTimeWelcome();
      startTeamActivityWatcher();
    }
    S.booted=true;S._bootTries=0;
    draw();
    checkSub();
  }catch(e){
    var mb=String((e&&(e.message||e.error_description))||e||"");
    if((navigator.onLine!==false)&&/pool|timed out|timeout|too many|503|502|504|failed to fetch|network/i.test(mb)&&(S._bootTries||0)<3){
      S._bootTries=(S._bootTries||0)+1;
      var waitMs=[3000,8000,15000][S._bootTries-1];
      var elB=$("app");
      if(elB)elB.innerHTML='<p class="note">⏳ El servidor está ocupado. Reintentando ('+S._bootTries+' de 3)…</p>';
      setTimeout(boot,waitMs);
      return;
    }
    var okFb=false;
    if(U&&isBusyErr(e)){
      try{
        var rawS=localStorage.getItem("iccvgd_snap");
        var snB=rawS?JSON.parse(rawS):null;
        if(snB&&snB.uid===U.id&&snB.ME&&Date.now()-snB.t<7*864e5){ME=snB.ME;okFb=restoreSnapshot()}
      }catch(x){okFb=false}
    }
    if(okFb){
      S.booted=true;S._bootTries=0;S._stale=true;
      showOfflineBar("📴 Mostrando datos guardados · reintentando…");
      draw();
      _pollNext=Date.now()+20000;_lastLoadOk=0;
      try{startTeamActivityWatcher()}catch(x){}
      return;
    }
    showFatalError("Sesión o perfil en Supabase",e);
  }
}

async function runBatched(qs,size){
  var out=[];
  for(var i=0;i<qs.length;i+=size){
    var part=await Promise.all(qs.slice(i,i+size));
    for(var j=0;j<part.length;j++){
      var r=part[j];
      if(r&&r.error&&isBusyErr(r.error))throw r.error;
    }
    out=out.concat(part);
  }
  return out;
}
function saveSnapshot(){
  try{
    if(!U||!ME)return;
    var snap={t:Date.now(),uid:U.id,ME:ME,
      P:(P||[]).map(function(p){var c={};for(var k in p){if(k!=="tel"&&k!=="note")c[k]=p[k]}return c}),
      AT:AT,AR:AR,AM:AM,CE:CE,AN:AN,PR:PR,TE:TE,MR:MR,RP:RP,DL:DL,DP:DP,AG:AG};
    var js=JSON.stringify(snap);
    if(js.length>1500000)return;
    localStorage.setItem("iccvgd_snap",js);
  }catch(e){}
}
function restoreSnapshot(){
  try{
    var raw=localStorage.getItem("iccvgd_snap");
    if(!raw||!U)return false;
    var sn=JSON.parse(raw);
    if(!sn||sn.uid!==U.id||Date.now()-sn.t>7*864e5)return false;
    P=sn.P||[];AT=sn.AT||[];AR=sn.AR||[];AM=sn.AM||[];CE=sn.CE||[];CELLS=CE.map(function(c){return c.name});
    AN=sn.AN||[];PR=sn.PR||[];TE=sn.TE||[];MR=sn.MR||[];RP=sn.RP||[];DL=sn.DL||[];DP=sn.DP||[];AG=sn.AG||[];
    return true;
  }catch(e){return false}
}
function getPendingSync(){var l=lget("pending_board_sync",[]);return Array.isArray(l)?l:[]}
function sameProgress(a,b){return a.uid===b.uid&&a.level===b.level&&a.step===b.step&&a.lessonId===b.lessonId&&!!a.isFinal===!!b.isFinal}
function queueProgress(it){
  var l=getPendingSync().filter(function(x){return !sameProgress(x,it)});
  l.push(it);
  lset("pending_board_sync",l.slice(-30));
}
function removePending(it){lset("pending_board_sync",getPendingSync().filter(function(x){return !sameProgress(x,it)}))}
function isSyncMarked(uid,k){var m=lget("synced_exams",{});return !!m[uid+"|v3|"+k]}
function markSynced(uid,k){var m=lget("synced_exams",{});m[uid+"|v3|"+k]=1;lset("synced_exams",m)}
async function saveLevelProgress(it){
  var lv=it.level,st=Number(it.step);
  var q=await SB.from("disciple_progress").select("id,completed_steps,final_exam_passed,badges").eq("user_id",U.id).eq("level",lv).limit(1);
  if(q&&q.error)return q.error;
  var row=q&&q.data&&q.data[0];
  var steps=(row&&Array.isArray(row.completed_steps))?row.completed_steps.map(Number):[];
  if(isFinite(st)&&st>=0&&steps.indexOf(st)<0)steps.push(st);
  steps.sort(function(a,b){return a-b});
  var payload={completed_steps:steps,final_exam_passed:!!(row&&row.final_exam_passed)||!!it.isFinal,updated_at:new Date().toISOString()};
  var bd=it.badgeData;
  if(bd&&bd.key){
    // Solo se escribe si badges está vacío o ya es un objeto; si trae una lista con datos, no se toca.
    var curB=row?row.badges:null,objB=null;
    if(curB===null||curB===undefined)objB={};
    else if(Array.isArray(curB))objB=curB.length===0?{}:null;
    else if(typeof curB==="object")objB=Object.assign({},curB);
    if(objB){objB[bd.key]=bd;payload.badges=objB}
  }
  var r=(row&&row.id)
    ?await SB.from("disciple_progress").update(payload).eq("id",row.id)
    :await SB.from("disciple_progress").insert(Object.assign({user_id:U.id,level:lv},payload));
  return (r&&r.error)?r.error:null;
}
async function pushProgressToDb(it){
  if(!SB||!U||it.uid!==U.id)return false;
  try{
    var pe=await saveLevelProgress(it);
    if(pe){
      // Si la tabla de progreso falla por esquema o permisos, no se bloquea el tablero;
      // solo se reintenta cuando el error es de conexión o de servidor ocupado.
      try{console.warn("disciple_progress:",pe.message||pe)}catch(e){}
      if(isBusyErr(pe))return false;
    }
    var okBoard=await syncPersonBoardFromLesson(it.level,it.nextStep,!!it.isFinal,it.badge);
    return okBoard!==false;
  }catch(e){return false}
}
var _flushingSync=false;
async function flushPendingSync(){
  if(_flushingSync||!SB||!U)return 0;
  var l=getPendingSync().filter(function(x){return x.uid===U.id});
  if(!l.length)return 0;
  _flushingSync=true;
  var done=0;
  try{
    for(var i=0;i<l.length;i++){
      var ok=await pushProgressToDb(l[i]);
      if(!ok)break;
      removePending(l[i]);
      done++;
    }
  }catch(e){}
  _flushingSync=false;
  if(done>0){try{await reloadDiscipleship()}catch(e){}try{draw()}catch(e){}}
  return done;
}
function hydrateBadgesFromDP(){
  try{
    if(!Array.isArray(DP)||!DP.length)return;
    var badges=getExamBadgesStore(),grades=getExamGradesStore(),hist=lget("exam_hist",{}),changed=false;
    DP.forEach(function(row){
      var b=row&&row.badges;
      if(!b||typeof b!=="object"||Array.isArray(b))return;
      Object.keys(b).forEach(function(k){
        var v=b[k];
        if(!v||typeof v!=="object")return;
        if(v.i&&!badges[k]){badges[k]={lessonId:k,normKey:k,level:row.level,insignia:v.i,nivel:v.n||1,estrella:!!v.e,nota:v.nota,updatedAt:v.t};changed=true}
        if(v.m&&!grades[k]){grades[k]={lessonId:k,normKey:k,level:row.level,nota:v.nota,aprobado:true,medalla:v.m,intentos:v.at||1,stats:v.st||null,updatedAt:v.t};changed=true}
        if(Array.isArray(v.h)&&v.h.length&&!hist[k]){hist[k]=v.h.map(function(nt,ix){return{n:ix+1,nota:nt,ok:nt>=70}});changed=true}
      });
    });
    if(changed){lset("exam_badges",badges);lset("exam_grades",grades);lset("exam_hist",hist)}
  }catch(e){}
}
var _loadPromise=null,_lastLoadOk=0,_lastFullLoad=0,_rtDirty=false,_pollFail=0,_pollNext=0;
function load(){
  if(_loadPromise)return _loadPromise;
  _loadPromise=_loadImpl().then(function(ok){
    if(ok){_lastLoadOk=Date.now();_lastFullLoad=Date.now()}
    _loadPromise=null;
    return ok;
  },function(e){_loadPromise=null;throw e});
  return _loadPromise;
}
async function _lightImpl(){
  try{
    var R=await runBatched([
      SB.from("people_all").select("*").order("name"),
      SB.from("disciple_lessons").select("*").order("level",{ascending:true}).order("is_final",{ascending:true}).order("step",{ascending:true}),
      SB.from("disciple_progress").select("*").eq("user_id",U.id)
    ],3);
    if(R[0].error)throw R[0].error;
    var old={};(P||[]).forEach(function(p){old[p.id]=p});
    var localBdays=lget("member_birthdays",{});
    P=(R[0].data||[]).map(function(p){
      var o=old[p.id];
      if(o){
        if(o.tel!==undefined)p.tel=o.tel;
        if(o.note!==undefined)p.note=o.note;
        if(o.birthday&&!p.birthday)p.birthday=o.birthday;
        if(o.birth_date&&!p.birth_date)p.birth_date=o.birth_date;
      }
      if(localBdays[p.id]){p.birthday=localBdays[p.id];p.birth_date=localBdays[p.id]}
      return p;
    });
    if(R[1]&&!R[1].error)DL=R[1].data||[];
    if(R[2]&&!R[2].error){DP=R[2].data||[];hydrateBadgesFromDP()}
    _lastLoadOk=Date.now();
    hideOfflineBar();
    return true;
  }catch(e){
    if(appIsUp()&&isBusyErr(e))showOfflineBar();
    return false;
  }
}
var _lightPromise=null;
function loadDiscipleshipLight(){
  if(_loadPromise)return _loadPromise;
  if(_lightPromise)return _lightPromise;
  _lightPromise=_lightImpl().then(function(ok){_lightPromise=null;return ok},function(){_lightPromise=null;return false});
  return _lightPromise;
}
async function reloadDiscipleship(){
  try{if(await loadDiscipleshipLight())return true}catch(e){}
  try{return await load()}catch(e){return false}
}
async function _loadImpl(){
  try{
    var d=new Date(Date.now()-42*864e5).toLocaleDateString("en-CA"),pa=isPastor()||isCellLeaderOrAsst(),pd=isDiscipulador(),none=Promise.resolve({data:[]});
    var R=await runBatched([
      SB.from("people_all").select("*").order("name"),
      SB.from("attendance").select("person_id,event_date,event,present").gte("event_date",d),
      SB.from("retos").select("key,pts").eq("user_id",U.id),
      pa?SB.from("people").select("*"):pd?SB.from("people_tel").select("*"):none,
      SB.from("attendance_report").select("*"),
      SB.from("attendance_monthly").select("*"),
      SB.from("cells").select("*").order("name"),
      SB.from("announcements").select("*").order("event_date",{ascending:true}),
      SB.from("prayers").select("*").order("created_at",{ascending:false}),
      SB.from("testimonies").select("*").order("created_at",{ascending:false}),
      (isPastor()||isDiscipulador()||isCellLeaderOrAsst())?SB.from("profiles").select("*").order("name"):none,
      SB.from("monthly_reports").select("*"),
      SB.from("reports_public").select("*"),
      canEditFinanzas()?SB.from("income_categories").select("*").order("name"):none,
      canEditFinanzas()?SB.from("expense_categories").select("*").order("name"):none,
      canEditFinanzas()?SB.from("finance_entries").select("*").order("entry_date",{ascending:false}):none,
      SB.from("disciple_lessons").select("*").order("level",{ascending:true}).order("is_final",{ascending:true}).order("step",{ascending:true}),
      SB.from("disciple_progress").select("*").eq("user_id",U.id),
      SB.from("attendance_general").select("*").order("event_date",{ascending:false}).limit(30),
      SB.from("attendance_general_monthly").select("*"),
      SB.from("worship_programs").select("*").order("service_date",{ascending:false}),
      SB.from("worship_songs").select("*").order("title",{ascending:true}),
      SB.from("worship_inventory").select("*").order("created_at",{ascending:false}),
      SB.from("worship_funds").select("*").order("entry_date",{ascending:false})
    ],6);
    if(R[0].error)throw R[0].error;
    P=R[0].data||[];AT=R[1].data||[];R0={};(R[2].data||[]).forEach(function(x){R0[x.key]=x.pts});syncR0WithLocal();
    var x=R[3].data||[],mp={};
    if(pa){x.forEach(function(r){mp[r.id]=r});P.forEach(function(p){var y=mp[p.id];if(y){p.tel=y.tel;p.note=y.note;if(y.birthday)p.birthday=y.birthday;if(y.birth_date)p.birth_date=y.birth_date}})}
    else if(pd){x.forEach(function(r){mp[r.id]=r.tel});P.forEach(function(p){if(mp[p.id]!==undefined)p.tel=mp[p.id]})}
    var localBdays=lget("member_birthdays",{});
    P.forEach(function(p){
      if(localBdays[p.id]){p.birthday=localBdays[p.id];p.birth_date=localBdays[p.id];}
      if(isCoordinador()&&!pa&&!pd){delete p.tel;delete p.note;}
    });
    AR=R[4].data||[];AM=R[5].data||[];if(!R[6].error){CE=R[6].data||[];CELLS=CE.map(function(c){return c.name})}
    AN=R[7].data||[];PR=R[8].data||[];TE=R[9].data||[];
    if(isPastor()||isDiscipulador()||isCellLeaderOrAsst()){
      var savedCombos=lget("role_combos",{});
      EQ=(R[10].data||[]).map(function(q){
        if(Array.isArray(q.roles)&&q.roles.length)return q;
        if(Array.isArray(savedCombos[q.id])&&savedCombos[q.id].length){q.roles=savedCombos[q.id];return q}
        q.roles=[q.role||"pendiente"];return q;
      });
    }
    MR=R[11].data||[];RP=R[12].data||[];
    if(canEditFinanzas()){IC=R[13].data||[];EC=R[14].data||[];FN=R[15].data||[]}
    DL=(R[16]&&!R[16].error)?(R[16].data||[]):[];DP=(R[17]&&!R[17].error)?(R[17].data||[]):[];hydrateBadgesFromDP();AG=(R[18]&&!R[18].error)?(R[18].data||[]):[];var dzMap=lget("general_diezmadores",{});AG.forEach(function(g){var k=(g.event_date||"")+"|"+(g.event||"Culto dominical");if(g.diezmadores==null&&dzMap[k]!=null)g.diezmadores=dzMap[k]});AGM=(R[19]&&!R[19].error)?(R[19].data||[]):[];
    if(R[20]&&!R[20].error){S.worship_prog=(R[20].data||[]).map(normalizeWorshipProgRow);lset("worship_prog",S.worship_prog)}
    if(R[21]&&!R[21].error){S.worship_songs=(R[21].data||[]).map(normalizeWorshipSongRow);lset("worship_songs",S.worship_songs)}
    if(R[22]&&!R[22].error){S.worship_inv=(R[22].data||[]).map(normalizeWorshipInvRow);lset("worship_inv",S.worship_inv)}
    if(R[23]&&!R[23].error){S.worship_funds=(R[23].data||[]).map(normalizeWorshipFundRow);lset("worship_funds",S.worship_funds)}
    setT();
    saveSnapshot();
    hideOfflineBar();
    return true;
  }catch(e){
    if(appIsUp()){
      if(isNetErr(e))showOfflineBar();
      else{try{console.warn("No se pudieron actualizar los datos:",e)}catch(x){}}
      return false;
    }
    if(isBusyErr(e)&&restoreSnapshot()){
      S._stale=true;
      showOfflineBar("📴 Mostrando datos guardados · reintentando…");
      return false;
    }
    showFatalError("Cargar datos de la aplicación",e);
    return false;
  }
}
function setT(){var t=today();S.T={};AT.forEach(function(x){if(x.event_date===t&&x.event===S.ev&&x.present)S.T[x.person_id]=true})}
function allowedTabsForMe(){
  var out=[];
  myRoles().forEach(function(r){
    (RT[r]||[]).forEach(function(t){if(out.indexOf(t)<0)out.push(t)});
  });
  return out.length?out:RT.discipulo;
}
function ED(){return isPastor()||isCellLeaderOrAsst()}
function fd(d){return new Date(d+"T12:00:00").toLocaleDateString("es-CO",{weekday:"short",day:"numeric",month:"short"})}

function pwform(){return'<div class="card"><h3>🔑 '+(S.rec?"Crea tu nueva contraseña":"Cambiar contraseña")+'</h3><label>Nueva contraseña (mínimo 6 caracteres)</label><input id="n1" type="password" autocomplete="new-password"><label>Repite la contraseña</label><input id="n2" type="password" autocomplete="new-password"><button class="btn" onclick="setpw()">Guardar contraseña</button>'+(S.rec?'':'<button class="btn alt" onclick="S.pw=false;draw()">Cancelar</button>')+'</div>'}
async function setpw(){var a=$("n1").value,b=$("n2").value;if(a.length<6){toast("Usa 6 o más caracteres");return}if(a!==b){toast("Las contraseñas no coinciden");return}
var r=await SB.auth.updateUser({password:a});if(r.error){toast(r.error.message);return}S.rec=false;S.pw=false;try{history.replaceState(null,"",location.pathname)}catch(e){}toast("Contraseña actualizada");await boot()}
async function forgot(){var e=$("em").value.trim();if(!e){toast("Escribe tu correo arriba y vuelve a tocar el botón");return}var r=await SB.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});if(r.error){toast(r.error.message);return}toast("Si el correo está registrado, te enviamos un enlace para crear una nueva contraseña.")}
var VK="BPT6F7TfJlyePWM5wDuyOlK-hhDNDhUUNDlTwg_xjpBWHB8T0vJ7ZEcopIQe-HOnvm0Xpx52cBP20MSdVi1ms5c";
function u8(b){var p="=".repeat((4-b.length%4)%4),s=(b+p).replace(/-/g,"+").replace(/_/g,"/"),r=atob(s),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o}
function pushOk(){return"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window}
function checkSub(){if(!pushOk())return;navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(s){S.sub=!!s;if(ME)draw()}).catch(function(){})}
function notiCard(){if(!pushOk())return'<div class="card"><b>🔔 Notificaciones</b><p class="note">En iPhone, primero agrega la app a la pantalla de inicio (Safari → Compartir → Agregar a inicio) y ábrela desde el ícono.</p></div>';
if(Notification.permission==="denied")return'<div class="card"><b>🔔 Notificaciones bloqueadas</b><p class="note">Actívalas en los ajustes del navegador para esta app.</p></div>';
return S.sub?'<div class="card" style="display:flex;justify-content:space-between;align-items:center"><b>🔔 Avisos activos</b><button class="chip" onclick="unsubscribe()">Desactivar</button></div>':'<div class="card"><b>🔔 Recibe avisos en tu celular</b><p class="note">Te avisaremos de nuevos anuncios y eventos.</p><button class="btn sm" onclick="subscribe()">Activar notificaciones</button></div>'}
async function subscribe(){try{var reg=await navigator.serviceWorker.ready,perm=await Notification.requestPermission();if(perm!=="granted"){toast("No se activaron las notificaciones");draw();return}
var sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VK)}),j=sub.toJSON(),r=await SB.rpc("register_push",{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});
if(r.error){toast("Error: "+r.error.message);return}S.sub=true;toast("Notificaciones activadas");draw()}catch(e){toast("No se pudo activar: "+e.message)}}
async function unsubscribe(){try{var reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();if(sub){await SB.from("push_subscriptions").delete().eq("endpoint",sub.endpoint);await sub.unsubscribe()}S.sub=false;toast("Notificaciones desactivadas");draw()}catch(e){toast("Error: "+e.message)}}

// ===== NAVEGACIÓN INFERIOR COMPACTA CON PÍLDORA ACTIVA Y MENÚ "MÁS" =====
function switchTab(id){
  S.tab=id;S.sel=null;S.tb=null;S.ce=null;S.ia=null;S.pn=false;S.tn=false;S.ft=null;S.dl_view=null;S.dl_open=null;S.dl_ed=null;S.more=false;S.ini_sub=null;
  markModuleSeen(id);
  if(id!=="retos")stopUnoSync();
  draw();
}
function draw(){
  renderHeader();
  var T=[["ini","🏠","Inicio"],["reg","👥","Registro"],["asis","✅","Asistencia"],["alabanza","🎸","Alabanza"],["retiro","⛺","Retiro"],["panel","📊","Panel"],["cel","🏘️","Células"],["tabl","🗂️","Tablero"],["inf","📄","Informe"],["rend","📝","Rendición"],["com","🙌","Comunidad"],["retos","🧩","Retos"],["fin","💰","Finanzas"],["equipo","⚙️","Equipo"]];
  $("nav").style.display=ME?"flex":"none";
  $("more_box").innerHTML="";
  $("modal_box").innerHTML=S.sync_modal?renderIglesiaSyncModal():(S.first_welcome_modal?renderFirstTimeWelcomeModal():(S.stage_modal?renderStageReaderModal():(S.img_modal?renderImagePreviewModal():(S.dev_modal?renderDevotionalModal():(S.tr_modal?renderTransversalesModal():(S.link_modal?renderLinkModal():(S.id_modal?renderIdentityModal():"")))))));
  if(S.rec||(S.pw&&ME)){$("nav").style.display="none";$("app").innerHTML=pwform();return}
  if(!ME){$("app").innerHTML=authv();return}
  if(ME.role==="pendiente"&&myRoles().length===1&&myRoles()[0]==="pendiente"){$("nav").style.display="none";$("app").innerHTML='<div class="card"><h3>⏳ Tu cuenta espera aprobación</h3><p>El pastor debe asignarte un rol para que puedas ver la información de la iglesia. Cuando lo haga, toca Salir y vuelve a entrar.</p></div>';return}
  var al=allowedTabsForMe();if(al.indexOf(S.tab)<0)S.tab=al[0];
  var allowedTabs=T.filter(function(t){return al.indexOf(t[0])>-1});
  var primaryIds=al.indexOf("asis")>-1?["ini","reg","asis","tabl"]:["ini","reg","panel","tabl"];
  var primaryTabs=allowedTabs.filter(function(t){return primaryIds.indexOf(t[0])>-1});
  var extraTabs=allowedTabs.filter(function(t){return primaryIds.indexOf(t[0])<0});
  var isExtraActive=extraTabs.some(function(t){return t[0]===S.tab});
  var hasExtraDot=extraTabs.some(function(t){return !!S.mod_notifs[t[0]]});

  var navHtml=primaryTabs.map(function(t){
    var dot=S.mod_notifs[t[0]]?'<span class="notif-dot" title="Nueva acción del equipo"></span>':'';
    return'<button aria-current="'+(S.tab===t[0])+'" onclick="switchTab(\''+t[0]+'\')">'+dot+'<span>'+t[1]+'</span>'+t[2]+'</button>';
  }).join("");
  if(extraTabs.length){
    var mDot=hasExtraDot?'<span class="notif-dot" title="Novedades en Más"></span>':'';
    navHtml+='<button aria-current="'+(isExtraActive||S.more)+'" onclick="S.more=!S.more;draw()">'+mDot+'<span>⋯</span>Más</button>';
  }
  $("nav").innerHTML=navHtml;

  if(S.more&&extraTabs.length){
    $("more_box").innerHTML='<div class="more-pop" onclick="if(event.target===this){S.more=false;draw()}"><div class="more-sheet"><div style="display:flex;justify-content:space-between;align-items:center"><b>Más secciones</b><button class="chip" onclick="S.more=false;draw()">✕ Cerrar</button></div><div class="more-grid">'+extraTabs.map(function(t){var dot=S.mod_notifs[t[0]]?'<span class="notif-dot" title="Nueva acción"></span>':'';return'<button class="more-item" aria-current="'+(S.tab===t[0])+'" onclick="switchTab(\''+t[0]+'\')">'+dot+'<span>'+t[1]+'</span>'+t[2]+'</button>'}).join("")+'</div></div></div>';
  }

  $("app").innerHTML=S.tab==="reg"?reg():S.tab==="asis"?asis():S.tab==="alabanza"?renderAlabanzaModule():S.tab==="retiro"?retiro():S.tab==="ini"?inicio():S.tab==="inf"?informe():S.tab==="rend"?rendicion():S.tab==="fin"&&canEditFinanzas()?finanzas():S.tab==="com"?comunidad():S.tab==="cel"?celulas():S.tab==="tabl"?tablero():S.tab==="retos"?retos():S.tab==="equipo"&&isPastor()?equipo():panel();
  var q=$("q");if(q)q.oninput=function(){S.q=q.value;var p=q.selectionStart;draw();var n=$("q");if(n){n.focus();n.setSelectionRange(p,p)}}
  var aq=$("aq");if(aq)aq.oninput=function(){S.aq=aq.value;var p=aq.selectionStart;draw();var n=$("aq");if(n){n.focus();n.setSelectionRange(p,p)}}
}
var _swReloading = false;

// ===== PROTECCIÓN ANTI-BUCLE DE RECARGAS Y SERVICE WORKER =====
var RELOAD_GUARD_KEY = "iccvgd_reload_guard_v1";
function canSafeAutoReload(reason){
  try{
    var now = Date.now();
    var raw = sessionStorage.getItem(RELOAD_GUARD_KEY);
    var data = raw ? JSON.parse(raw) : { times: [], blockedUntil: 0 };
    if(data.blockedUntil && now < data.blockedUntil){
      return false;
    }
    data.times = (data.times || []).filter(function(ts){ return (now - ts) < 25000; });
    if(data.times.length >= 2){
      data.blockedUntil = now + 60000;
      sessionStorage.setItem(RELOAD_GUARD_KEY, JSON.stringify(data));
      console.warn("Protección anti-bucle activada (" + (reason || "auto") + ")");
      return false;
    }
    data.times.push(now);
    sessionStorage.setItem(RELOAD_GUARD_KEY, JSON.stringify(data));
    return true;
  }catch(e){
    return false;
  }
}

(function cleanUpdQuery(){
  try{
    if(location.search && location.search.indexOf("upd=")>-1){
      history.replaceState(null,"",location.pathname+location.hash);
    }
  }catch(e){}
})();

async function clearAppCaches(){
  try{
    if("caches" in window){
      var keys = await caches.keys();
      await Promise.all(keys.map(function(k){ return caches.delete(k); }));
    }
  }catch(e){}
}

async function forceAppUpdate(){
  var btn = $("btn_upd_app");
  if(btn){ btn.disabled = true; btn.textContent = "⏳ Actualizando..."; }
  toast("🔄 Descargando la última versión...");
  try{
    sessionStorage.removeItem(RELOAD_GUARD_KEY);
    sessionStorage.removeItem("iccvgd_sw_ctrl_ts");
  }catch(e){}
  try{
    await clearAppCaches();
    if("serviceWorker" in navigator){
      var regs = await navigator.serviceWorker.getRegistrations();
      for(var i=0;i<regs.length;i++){
        try{
          await regs[i].update();
          if(regs[i].waiting) regs[i].waiting.postMessage({type:"SKIP_WAITING"});
          await regs[i].unregister();
        }catch(e){}
      }
    }
  }catch(e){}
  setTimeout(function(){
    window.location.replace(location.pathname + "?upd=" + Date.now() + location.hash);
  }, 450);
}

var _lastVerCheck = 0, _lastVerTag = "";
async function checkRemoteVersion(silent){
  try{
    var nowT = Date.now();
    if(nowT - _lastVerCheck < 60000) return;
    _lastVerCheck = nowT;
    if(_lastVerTag){
      try{
        var hr = await fetch(location.pathname + "?nocache=" + Date.now(), { method: "HEAD", cache: "no-store" });
        if(hr && hr.ok){
          var tg = hr.headers.get("etag") || hr.headers.get("last-modified") || "";
          if(tg && tg === _lastVerTag) return;
        }
      }catch(e){ return; }
    }
    var res = await fetch(location.pathname + "?nocache=" + Date.now(), {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache", "Pragma": "no-cache" }
    });
    if(!res || !res.ok) return;
    _lastVerTag = res.headers.get("etag") || res.headers.get("last-modified") || "";
    var txt = await res.text();
    var m = txt.match(/var\s+APP_VERSION\s*=\s*"([^"]+)"/);
    if(m && m[1] && m[1] !== APP_VERSION){
      var appliedKey = "iccvgd_applied_v_" + m[1];
      if(sessionStorage.getItem(appliedKey)) return;
      if(!canSafeAutoReload("version_" + m[1])) return;
      sessionStorage.setItem(appliedKey, "1");
      toast("✨ Actualizando app a versión " + m[1] + "...");
      await clearAppCaches();
      if("serviceWorker" in navigator){
        var regs = await navigator.serviceWorker.getRegistrations();
        for(var i=0;i<regs.length;i++){
          try{ await regs[i].unregister(); }catch(e){}
        }
      }
      setTimeout(function(){
        window.location.replace(location.pathname + "?upd=" + Date.now() + location.hash);
      }, 800);
    }
  }catch(e){}
}

function setupAutoUpdate(){
  if("serviceWorker" in navigator){
    navigator.serviceWorker.addEventListener("controllerchange", function(){
      if(_swReloading) return;
      try{
        var lastCtrl = Number(sessionStorage.getItem("iccvgd_sw_ctrl_ts") || "0");
        if(Date.now() - lastCtrl < 20000) return;
        sessionStorage.setItem("iccvgd_sw_ctrl_ts", String(Date.now()));
      }catch(e){}
      if(!canSafeAutoReload("sw_controllerchange")) return;
      _swReloading = true;
      toast("✨ Aplicación actualizada");
      setTimeout(function(){ window.location.reload(); }, 400);
    });

    navigator.serviceWorker.register("sw.js?v=" + APP_VERSION, { updateViaCache: "none" })
      .then(function(reg){
        reg.update().catch(function(){});
        if(reg.waiting){
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
        }
        reg.addEventListener("updatefound", function(){
          var nw = reg.installing;
          if(!nw) return;
          nw.addEventListener("statechange", function(){
            if(nw.state === "installed" && navigator.serviceWorker.controller){
              nw.postMessage({ type: "SKIP_WAITING" });
            }
          });
        });
        setInterval(function(){ reg.update().catch(function(){}); }, 60000);
        document.addEventListener("visibilitychange", function(){
          if(document.visibilityState === "visible"){
            reg.update().catch(function(){});
            checkRemoteVersion(true);
            resyncStoredExamResults(false);
          }
        });
      })
      .catch(function(){});
  }else{
    document.addEventListener("visibilitychange", function(){
      if(document.visibilityState === "visible") checkRemoteVersion(true);
    });
  }
  window.addEventListener("pageshow", function(ev){ if(ev && ev.persisted) checkRemoteVersion(true); });
  window.addEventListener("focus", function(){ checkRemoteVersion(true); });
  window.addEventListener("online", function(){ checkRemoteVersion(true); });
  setTimeout(function(){ checkRemoteVersion(true); }, 3000);
  setInterval(function(){ checkRemoteVersion(true); }, 120000);
}
