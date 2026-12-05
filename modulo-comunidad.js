// ============================================================
// MÓDULO: PERSONAS Y COMUNIDAD: registro, asistencia, células, oración, testimonios y chat
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

// ===== REGISTRO Y DIRECTORIO =====
function filteredPeople(){
  return P.filter(function(p){
    var mQ=p.name.toLowerCase().indexOf(S.q.toLowerCase())>-1;
    var mF=S.f==="Todos"||p.stage===S.f;
    var mC=S.fc==="Todas"||(S.fc==="Sin célula"?!p.cell:p.cell===S.fc);
    var mB=S.fb==="Todos"||(S.fb==="Bautizados"?!!p.bap:!p.bap);
    return mQ&&mF&&mC&&mB;
  });
}
function regcsv(){
  var l=filteredPeople(),q=function(s){return'"'+String(s==null?"":s).replace(/"/g,'""')+'"'};
  var c="ID,Nombre completo,Cédula,Teléfono,Fecha de nacimiento,Estado,Rol,¿Bautizado?,Discipulado,Célula\n";
  l.forEach(function(p,ix){var ced=getMemberCedula(p);var bd=p.birthday||p.birth_date||"";c+=[q("M-"+String(ix+1).padStart(3,"0")),q(p.name),q(ced),q(p.tel||""),q(bd),q(p.stage==="Visitante"?"Por confirmar":"Miembro activo"),q(p.stage),q(p.bap?"Sí":"No"),q(p.lvl||"No"),q(p.cell||"Sin célula")].join(",")+"\n"});
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+c],{type:"text/csv;charset=utf-8"}));a.download="directorio_iglesia_"+today()+".csv";a.click();
  toast("Directorio exportado ("+l.length+" personas)");
}
function reg(){if(S.sel!==null){var pp=S.sel?P.filter(function(x){return x.id===S.sel})[0]:null;return((S.sel===0&&ED())||(pp&&canEdit(pp)))?form():rdet()}
var l=filteredPeople();
var h='<div class="card"><h3>👥 Directorio ('+l.length+' de '+P.length+')</h3>';
h+='<input id="q" type="search" placeholder="🔍 Buscar persona por nombre..." value="'+esc(S.q)+'" style="margin-top:8px">';
h+='<div style="display:flex;gap:8px;margin-top:10px">'+(ED()?'<button class="btn sm" style="margin:0" onclick="S.sel=0;draw()">➕ Registrar</button>':'')+'<button class="btn alt sm" style="margin:0" onclick="regcsv()">📥 Exportar CSV</button></div></div>';

var filtInner='<div class="grid2"><div><label style="margin-top:0">🏘️ Célula</label><select onchange="S.fc=this.value;draw()"><option value="Todas"'+(S.fc==="Todas"?" selected":"")+'>Todas las células</option><option value="Sin célula"'+(S.fc==="Sin célula"?" selected":"")+'>Sin célula</option>'+CELLS.map(function(c){return'<option value="'+esc(c)+'"'+(S.fc===c?" selected":"")+'>'+esc(c)+'</option>'}).join("")+'</select></div>';
filtInner+='<div><label style="margin-top:0">💧 Bautismo</label><select onchange="S.fb=this.value;draw()"><option value="Todos"'+(S.fb==="Todos"?" selected":"")+'>Todos</option><option value="Bautizados"'+(S.fb==="Bautizados"?" selected":"")+'>Bautizados</option><option value="Sin bautizar"'+(S.fb==="Sin bautizar"?" selected":"")+'>Sin bautizar</option></select></div></div>';
filtInner+='<label>🏷️ Filtrar por etapa</label><div class="chips">'+["Todos"].concat(ST).map(function(s){return'<button class="chip" aria-pressed="'+(S.f===s)+'" onclick="S.f=\''+s+'\';draw()">'+(ST_EMO[s]||"👥")+' '+s+'</button>'}).join("")+'</div>';
var activeFilt=(S.f!=="Todos"||S.fc!=="Todas"||S.fb!=="Todos");
h+=foldBtn("reg_filt","🎛️","Filtros por célula, bautismo y etapa",activeFilt?"Activos":null,"#E07B12",filtInner,activeFilt);

function getMemberCargoLabel(p){
  var eqMatch=(EQ||[]).filter(function(q){
    return (q.name&&p.name&&q.name.trim().toLowerCase()===p.name.trim().toLowerCase());
  })[0];
  if(eqMatch){
    var rs=Array.isArray(eqMatch.roles)&&eqMatch.roles.length?eqMatch.roles:[eqMatch.role];
    var validRs=rs.filter(function(r){return r&&r!=="pendiente"&&r!=="discipulo"});
    if(validRs.length){
      return validRs.map(function(r){return(ROLE_META[r]&&ROLE_META[r].lbl)||r}).join(" · ");
    }
  }
  return p.stage||"Miembro";
}
function memberGeneralRow(p){
  var cargo=getMemberCargoLabel(p);
  var dNames=getDisciplerNames(p);
  return'<div class="card"><button class="row" style="border:0;background:none;padding:0" onclick="S.sel='+p.id+';draw()">'
    +'<span class="av" style="background:'+(COL[p.stage]||"#1565C0")+'">'+esc(ini(p.name))+'</span>'
    +'<span class="grow"><b>'+esc(p.name)+'</b><small>🏷️ Cargo: <b>'+esc(cargo)+'</b> · '+esc(p.cell||"Sin célula")+(dNames.length?" · 🎓 "+esc(dNames.join(", ")):"")+'</small></span>'
    +'<span class="pill" style="background:'+(COL[p.stage]||"#1565C0")+'">'+esc(cargo)+'</span>'
    +'</button></div>';
}
if(!l.length){
  h+='<p class="note">Nadie coincide con los filtros actuales.</p>';
}else{
  h+=foldBtn("reg_all_general","📋","Lista general de todos los miembros y sus cargos",l.length,"#1565C0",l.map(memberGeneralRow).join(""),true);
  if(!S.q.trim()&&S.f==="Todos"){
    ST.forEach(function(st){
      var grp=l.filter(function(p){return p.stage===st});
      if(grp.length){
        h+=foldBtn("reg_st_"+st,ST_EMO[st]||"👤",st+"s",grp.length,COL[st],grp.map(function(p){return row(p,"S.sel="+p.id+";draw()")}).join(""),false);
      }
    });
  }
}
return h}
function form(){var p=S.sel?P.filter(function(x){return x.id===S.sel})[0]:{name:"",tel:"",stage:"Visitante",cell:isPastor()?"":ME.cell,lvl:"",bap:false,note:"",birthday:""};
var bVal=p.birthday||p.birth_date||"";
var o=function(a,v){return a.map(function(x){return'<option'+(x===v?" selected":"")+'>'+x+'</option>'}).join("")};
return'<div class="card"><h3>📝 '+(S.sel?"Ficha de "+esc(p.name):"Nueva persona")+'</h3><label>Nombre</label><input id="fn" value="'+esc(p.name)+'"><label>🪪 Cédula (para Registro de Iglesia y Diezmos)</label><input id="fced" value="'+esc(S.sel?getMemberCedula(p):"")+'" inputmode="numeric" placeholder="Ej. 79822508"><label>Teléfono</label><input id="ft" value="'+esc(p.tel)+'" inputmode="tel"><label>🎂 Fecha de cumpleaños</label><input id="fbd" type="date" value="'+esc(bVal)+'"><label>Etapa</label><select id="fs">'+o(ST,p.stage)+'</select><label>Célula</label><select id="fc"><option value="">Sin célula</option>'+o(isPastor()?CELLS:(ME.cell?[ME.cell]:[]),p.cell)+'</select><label>Avance en el discipulado</label><input id="fl" value="'+esc(p.lvl)+'" placeholder="Ej. Nivel 1 · Paso 3"><label>Bautismo</label><select id="fb"><option value="1"'+(p.bap?" selected":"")+'>Bautizado</option><option value="0"'+(p.bap?"":" selected")+'>Sin bautizar</option></select><label>🎓 Discipuladores asignados (puedes marcar varios)</label><div style="background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;max-height:170px;overflow-y:auto">'+(function(){var curIds=S.sel?getDiscipleDisciplers(p):[];var pool=EQ.filter(function(q){var rs=Array.isArray(q.roles)&&q.roles.length?q.roles:[q.role];return rs.indexOf("discipulador")>-1||rs.indexOf("pastor")>-1||rs.indexOf("lider")>-1||rs.indexOf("lider_celula")>-1});return pool.length?pool.map(function(q){return'<label style="display:flex;gap:8px;align-items:center;font-weight:600;margin:6px 0;font-size:17px"><input type="checkbox" class="fdi_chk" value="'+esc(q.id)+'" style="width:20px;height:20px"'+(curIds.indexOf(q.id)>-1?" checked":"")+'> '+esc(q.name||q.id)+'</label>'}).join(""):'<p class="note" style="margin:0">No hay discipuladores disponibles.</p>'})()+'</div><label>Nota del líder (privada)</label><textarea id="fo" rows="3">'+esc(p.note)+'</textarea><button class="btn" onclick="savep()">💾 Guardar ficha</button>'+(isPastor()&&S.sel?'<button class="btn alt" style="color:#D6336C" onclick="delp()">🗑️ Eliminar persona</button>':'')+'<button class="btn alt" onclick="S.sel=null;draw()">← Volver a la lista</button></div>'}
async function savep(){var n=$("fn").value.trim();if(!n){toast("Escribe el nombre para guardar");return}
var bVal=$("fbd")?$("fbd").value||null:null;
var cedVal=$("fced")?$("fced").value.trim():"";
var fBoxes=Array.prototype.slice.call(document.querySelectorAll(".fdi_chk"));
var fDiscIds=fBoxes.filter(function(b){return b.checked}).map(function(b){return b.value});
var d={name:n,tel:$("ft").value,stage:$("fs").value,cell:$("fc").value||null,lvl:$("fl").value,bap:$("fb").value==="1",note:$("fo").value};
if(isPastor())d.discipler_id=fDiscIds[0]||null;
if(bVal)d.birthday=bVal;
var r=S.sel?await SB.from("people").update(d).eq("id",S.sel).select().single():await SB.from("people").insert(d).select().single();
if(r.error&&r.error.message&&r.error.message.indexOf("birthday")>-1){
  delete d.birthday;
  r=S.sel?await SB.from("people").update(d).eq("id",S.sel):await SB.from("people").insert(d);
}
if(r.error){toast("No se pudo guardar: "+r.error.message);return}
var savedId=S.sel||(r.data&&r.data.id);
if(savedId){
  var bMap=lget("member_birthdays",{});if(bVal)bMap[savedId]=bVal;else delete bMap[savedId];lset("member_birthdays",bMap);
  var cMap=lget("member_cedulas",{});if(cedVal)cMap[savedId]=cedVal;else delete cMap[savedId];lset("member_cedulas",cMap);
  var dMap=lget("disciple_disciplers",{});if(fDiscIds.length)dMap[savedId]=fDiscIds;else delete dMap[savedId];lset("disciple_disciplers",dMap);
}
await load();S.sel=null;toast("Ficha guardada");draw()}

// ===== ASISTENCIA =====
function setev(v){S.ev=v;setT();draw()}
function allowedEvents(){
  var evs=[];
  if(isPastor()){evs=["Culto dominical","Célula","Discipulado","Alabanza y servidores"]}
  else{
    if(isCoordinador()){evs.push("Culto dominical")}
    if(isCellLeaderOrAsst()){evs.push("Célula")}
    if(isDiscipulador()){evs.push("Discipulado")}
    if(isWorshipAsis()||isServersLeader()){evs.push("Alabanza y servidores")}
  }
  return evs.length?evs:["Culto dominical"];
}
function alist(){return(isCellLeaderOrAsst()&&!isPastor())?P.filter(function(p){return p.cell===ME.cell}):P}
function toggleAllAsis(val){
  var L=alist().filter(function(p){return p.name.toLowerCase().indexOf(S.aq.toLowerCase())>-1});
  L.forEach(function(p){S.T[p.id]=val});
  draw();
}
var GR=[["damas","Damas","g1","#D6336C","👩"],["caballeros","Caballeros","g2","#1565C0","👨"],["ninos","Niños","g3","#E07B12","🧒"],["jovenes","Jóvenes","g4","#2F9E5B","🧑"],["ancianos","Ancianos","g5","#8E4FC7","🧓"],["visitantes","Visitantes","g6","#00897B","👋"]];
var GR_CEL=[["damas","Adultos","g1","#1565C0","👥"],["ninos","Niños","g3","#E07B12","🚸"]];
var DZ=["diezmadores","Diezmadores","g7","#D4AF37","🪙"];
function isCellEv(ev){return String(ev||"").indexOf("Célula")===0}
function getGrList(ev){return isCellEv(ev)?GR_CEL:GR}
function cellAdultsCount(g){return(g.damas||0)+(g.caballeros||0)+(g.jovenes||0)+(g.ancianos||0)+(g.visitantes||0)}
function gtt(g){return(g.damas||0)+(g.caballeros||0)+(g.ninos||0)+(g.jovenes||0)+(g.ancianos||0)+(g.visitantes||0)}
function gtot(){var s=0;["g1","g2","g3","g4","g5","g6"].forEach(function(i){var el=$(i);if(el)s+=parseInt(el.value)||0});$("gt").innerHTML=s}
function gcu(m){var o={sessions:0,damas:0,caballeros:0,ninos:0,jovenes:0,ancianos:0,visitantes:0,diezmadores:0,total:0};AGM.filter(function(r){return r.month===m&&r.event==="Culto dominical"}).forEach(function(r){o.sessions+=r.sessions;GR.forEach(function(g){o[g[0]]+=r[g[0]]||0});o.diezmadores+=r.diezmadores||0;o.total+=(r.total!=null?r.total:gtt(r))});return o}
function gcard(m){var r=gcu(m);if(!r.sessions)return'';var av=function(x){return Math.round(x/r.sessions)};
var items=GR.map(function(g){return{label:g[1],val:r[g[0]],color:g[3]}});
return foldBtn("inf_cnt","🍩","Distribución del conteo general",r.total,"#8E4FC7",'<p class="note">'+r.sessions+' domingos con conteo · total '+r.total+' · promedio '+av(r.total)+'</p>'+svgDonutChart(items),false)}
async function gdel(id){
  if(!confirm("¿Eliminar este conteo general?"))return;
  var r=await SB.from("attendance_general").delete().eq("id",id);
  if(r.error){toast("No se pudo eliminar: "+r.error.message);return}
  await load();toast("Conteo eliminado");draw();
}
function agen(evKey,cellName){
  var evName=evKey||(cellName?"Célula: "+cellName:"Culto dominical");
  var titleLbl=cellName?("Conteo general · Célula "+esc(cellName)):(evName==="Célula"?"Conteo general de Células":"Conteo general del culto");
  var t=S.gd||today(),ex=AG.filter(function(g){return g.event_date===t&&g.event===evName})[0]||{},tot=gtt(ex);
  var cellSelHtml="";
  if(!cellName&&evName!=="Culto dominical"){
    var availCells=isPastor()?CELLS:(ME.cell?[ME.cell]:CELLS);
    if(availCells.length){
      if(!S.gcell||availCells.indexOf(S.gcell)<0)S.gcell=availCells[0];
      evName="Célula: "+S.gcell;
      ex=AG.filter(function(g){return g.event_date===t&&g.event===evName})[0]||{};
      tot=gtt(ex);
      titleLbl="Conteo general · Célula "+esc(S.gcell);
      cellSelHtml='<label>🏘️ Selecciona la célula</label><select onchange="S.gcell=this.value;draw()">'+availCells.map(function(c){return'<option value="'+esc(c)+'"'+(S.gcell===c?" selected":"")+'>'+esc(c)+'</option>'}).join("")+'</select>';
    }
  }
  var grList=getGrList(evName),isCel=isCellEv(evName);
  var h='<div class="card"><h3>🔢 '+titleLbl+'</h3><p class="note">Anota cuántas personas asistieron'+(isCel?' (solo Adultos y Niños 🚸)':' por grupo')+', sin nombres. Si ese día tomaste asistencia por lista, usa solo una para no duplicar.</p>'+cellSelHtml+'<label>Fecha</label><input type="date" value="'+t+'" onchange="S.gd=this.value;draw()">';
  grList.forEach(function(g){
    var fieldVal=isCel&&g[0]==="damas"?cellAdultsCount(ex):(ex[g[0]]||0);
    h+='<label>'+g[4]+' '+g[1]+'</label><input id="'+g[2]+'" type="number" min="0" inputmode="numeric" value="'+fieldVal+'" oninput="gtot()">';
  });
  if(evName==="Culto dominical"){
    h+='<div style="margin-top:12px;padding:12px;border-radius:14px;background:var(--soft);border:1.5px solid var(--line)"><label style="margin-top:0">'+DZ[4]+' '+DZ[1]+' (registro del día)</label><input id="'+DZ[2]+'" type="number" min="0" inputmode="numeric" value="'+(ex[DZ[0]]||0)+'"><small class="note">Se guarda de forma independiente al total de asistentes físicos para no duplicar personas.</small></div>';
  }
  h+='<p><b>Total asistentes: <span id="gt">'+tot+'</span>'+(evName==="Culto dominical"?' · 🪙 Diezmadores: '+(ex.diezmadores||0):'')+'</b></p><label>Notas (opcional)</label><input id="gn" value="'+esc(ex.notes)+'"><button class="btn" onclick="gsave(\''+esc(evName)+'\')">💾 '+(ex.id?"Actualizar conteo":"Guardar conteo")+'</button></div>';
  var evAG=AG.filter(function(g){return g.event===evName});
  if(evAG.length){
    var last=evAG[0];
    var donutItems=grList.map(function(g){return{label:g[1],val:isCel&&g[0]==="damas"?cellAdultsCount(last):(last[g[0]]||0),color:g[3]}});
    var secInner=svgDonutChart(donutItems)+'<div class="picto-grid">';
    grList.forEach(function(g){
      var v=isCel&&g[0]==="damas"?cellAdultsCount(last):(last[g[0]]||0),iconsCount=Math.min(10,Math.ceil(v/3)),iconsStr="";
      for(var k=0;k<iconsCount;k++)iconsStr+=g[4];
      secInner+='<div class="picto-item"><small><b>'+g[1]+'</b></small><div class="picto-icons">'+(iconsStr||"—")+'</div><b style="color:'+g[3]+'">'+v+'</b></div>';
    });
    secInner+='</div>';
    h+=foldBtn("ag_sec_"+evName,"🍩","Sectores del último conteo ("+fd(last.event_date)+")",gtt(last),"#1565C0",secInner,false);
  }
  var rec=evAG.slice(0,8);
  if(rec.length){
    var recInner=rec.map(function(g){
      var detTx=isCel?('👥 Adultos '+cellAdultsCount(g)+' · 🚸 Niños '+(g.ninos||0)):('Damas '+(g.damas||0)+' · Caballeros '+(g.caballeros||0)+' · Niños '+(g.ninos||0)+' · Jóvenes '+(g.jovenes||0)+' · Ancianos '+(g.ancianos||0)+' · Visitantes '+(g.visitantes||0)+(evName==="Culto dominical"?' · Diezmadores '+(g.diezmadores||0):''));
      return'<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+fd(g.event_date)+' · total '+gtt(g)+(evName==="Culto dominical"?' · 🪙 '+(g.diezmadores||0)+' diezmadores':'')+'</b>'+((isPastor()||isCellLeaderOrAsst())&&g.id?'<button class="chip" style="color:#D6336C;border-color:#D6336C" onclick="gdel('+g.id+')">🗑️ Borrar</button>':'')+'</div><p class="note">'+detTx+'</p></div>';
    }).join("");
    h+=foldBtn("ag_rec_"+evName,"🗓️","Historial de últimos conteos",rec.length,"#00897B",recInner,false);
  }
  return h}
async function gsave(evParam){var evName=evParam||"Culto dominical",t=S.gd||today(),v=function(i){var el=$(i);return el?Math.max(0,parseInt(el.value)||0):0},dzVal=v("g7"),d={event_date:t,event:evName,damas:v("g1"),caballeros:v("g2"),ninos:v("g3"),jovenes:v("g4"),ancianos:v("g5"),visitantes:v("g6"),diezmadores:dzVal,notes:$("gn").value.trim()};
var r=await SB.from("attendance_general").upsert(d,{onConflict:"event_date,event"});if(r.error&&r.error.message&&r.error.message.indexOf("diezmadores")>-1){delete d.diezmadores;r=await SB.from("attendance_general").upsert(d,{onConflict:"event_date,event"});if(!r.error){var dzMap=lget("general_diezmadores",{});dzMap[t+"|"+evName]=dzVal;lset("general_diezmadores",dzMap);await load();toast("Conteo guardado");draw();return}}if(r.error){toast("No se pudo guardar: "+r.error.message);return}await load();toast("Conteo general guardado ("+evName+")");draw()}
function asis(){var evs=allowedEvents();if(evs.indexOf(S.ev)<0){S.ev=evs[0];setT()}
var gen=isPastor()||isCoordinador()||(S.ev==="Célula"&&isCellLeaderOrAsst());if(!gen)S.am="lista";
var ch=gen?'<div class="chips"><button class="chip" aria-pressed="'+(S.am!=="gen")+'" onclick="S.am=\'lista\';draw()">✅ Lista de personas</button><button class="chip" aria-pressed="'+(S.am==="gen")+'" onclick="S.am=\'gen\';draw()">🔢 Conteo general'+(S.ev==="Célula"?" de célula":"")+'</button></div>':'';
return ch+(S.am==="gen"?agen(S.ev==="Célula"?"Célula":"Culto dominical",null):alistv(evs))}
function asisRow(p){return'<div class="card row"><span class="av" style="background:'+(COL[p.stage]||"#1565C0")+'">'+esc(ini(p.name))+'</span><span class="grow"><b>'+esc(p.name)+'</b><small>'+esc(p.cell||"Sin célula")+'</small></span><button class="tog" aria-pressed="'+!!S.T[p.id]+'" onclick="S.T['+p.id+']=!S.T['+p.id+'];draw()">'+(S.T[p.id]?"✓ Presente":"Marcar")+'</button></div>'}
function alistv(evs){var allL=alist(),L=allL.filter(function(p){return p.name.toLowerCase().indexOf(S.aq.toLowerCase())>-1}),n=allL.filter(function(p){return S.T[p.id]}).length;
var h='<div class="card"><h3>✅ Asistencia de hoy</h3><p class="note">Toca el botón de cada persona que llegó. Estos datos alimentan el informe mensual.</p><label>Reunión</label><select onchange="setev(this.value)">'+evs.map(function(e){return'<option'+(e===S.ev?" selected":"")+'>'+e+'</option>'}).join("")+'</select>';
h+='<input id="aq" type="search" placeholder="🔍 Filtrar persona en la lista..." value="'+esc(S.aq)+'" style="margin-top:8px">';
h+='<div class="grid2" style="margin-top:8px"><button class="btn alt sm" style="margin:0" onclick="toggleAllAsis(true)">☑️ Marcar visibles</button><button class="btn alt sm" style="margin:0" onclick="toggleAllAsis(false)">⬜ Desmarcar</button></div></div>';
if(S.aq.trim()||(isCellLeaderOrAsst()&&!isPastor())){
  h+=L.map(asisRow).join("");
}else{
  var groups=CELLS.concat(["Sin célula"]);
  groups.forEach(function(cName){
    var grp=L.filter(function(p){return cName==="Sin célula"?!p.cell:p.cell===cName});
    if(grp.length){
      var presCnt=grp.filter(function(p){return S.T[p.id]}).length;
      h+=foldBtn("asis_c_"+cName,cName==="Sin célula"?"👤":"🏘️",cName,presCnt+"/"+grp.length,"#2F9E5B",grp.map(asisRow).join(""),false);
    }
  });
}
h+='<p class="note"><b>'+n+' de '+allL.length+'</b> presentes seleccionados</p><button class="btn" onclick="saveasis()">💾 Guardar asistencia</button>';
return h}
async function saveasis(){var L=alist();if(!L.length){toast("Aún no hay personas");return}var t=today(),rows=L.map(function(p){return{person_id:p.id,event_date:t,event:S.ev,present:!!S.T[p.id]}});
var r=await SB.from("attendance").upsert(rows,{onConflict:"person_id,event_date,event"});if(r.error){toast("Error: "+r.error.message);return}await load();toast("Asistencia guardada");draw()}

// ===== PANEL PASTORAL =====
function panel(){
  var allP=P,l=S.pcell==="Todas"?allP:allP.filter(function(p){return p.cell===S.pcell});
  var ids={};l.forEach(function(p){ids[p.id]=1});
  var t=today(),pr={},wc=[0,0,0,0,0],ws=[{},{},{},{},{}],rec={};
  AT.forEach(function(a){
    if(!a.present||!ids[a.person_id])return;
    var w=wk(a.event_date);
    if(w<5&&!ws[w][a.person_id]){ws[w][a.person_id]=1;wc[w]++}
    if(w<3)rec[a.person_id]=1;
    if(a.event_date===t)pr[a.person_id]=1;
  });
  var hoy=Object.keys(pr).length,bap=l.filter(function(p){return p.bap}).length,sc=l.filter(function(p){return!p.cell}),fal=l.filter(function(p){return!rec[p.id]&&Date.now()-new Date(p.created_at)>21*864e5});
  var h='<button class="btn alt no-print" style="margin:8px 0" onclick="switchTab(\'ini\')">← Volver a Inicio</button><div class="card no-print"><h3>📊 Panel Pastoral</h3><label>Filtrar indicadores por célula</label><select onchange="S.pcell=this.value;draw()"><option value="Todas"'+(S.pcell==="Todas"?" selected":"")+'>Toda la congregación ('+allP.length+')</option>'+CELLS.map(function(c){return'<option value="'+esc(c)+'"'+(S.pcell===c?" selected":"")+'>Célula: '+esc(c)+'</option>'}).join("")+'</select></div>';
  h+='<div class="stats"><div class="stat" style="background:#1565C0"><b>'+l.length+'</b>Personas</div><div class="stat" style="background:#2F9E5B"><b>'+hoy+'</b>Presentes hoy</div><div class="stat" style="background:#8E4FC7"><b>'+bap+'</b>Bautizados</div><div class="stat" style="background:#E07B12"><b>'+sc.length+'</b>Sin célula</div></div>';

  var wLabels=[],wVals=[];
  for(var w=4;w>=0;w--){wLabels.push(w?"Hace "+w+" sem":"Esta sem");wVals.push(wc[w])}
  h+=foldBtn("pnl_tend","📈","Tendencia de asistencia semanal","5 sem","#1565C0",'<p class="note">Evolución de asistentes únicos en las últimas 5 semanas</p>'+svgAreaLineChart(wLabels,wVals,"#1565C0"),false);

  if(S.pcell==="Todas"&&AG.length){
    var lastG=AG[0];
    var donutG=GR.map(function(g){return{label:g[1],val:lastG[g[0]]||0,color:g[3]}});
    h+=foldBtn("pnl_cnt","⛪","Último conteo general ("+fd(lastG.event_date)+")",gtt(lastG),"#8E4FC7",svgDonutChart(donutG),false);
  }
  var mx=Math.max.apply(null,ST.map(function(s){return l.filter(function(p){return p.stage===s}).length}).concat([1]));
  var etHtml=ST.map(function(s){var c=l.filter(function(p){return p.stage===s}).length;return'<div class="bar"><span>'+(ST_EMO[s]||"")+' '+s+'</span><i style="width:'+Math.round(c/mx*55)+'%;background:'+(COL[s]||"#1565C0")+'"></i><span>'+c+'</span></div>'}).join("");
  h+=foldBtn("pnl_et","📊","Personas por etapa",l.length,"#00897B",etHtml,false);

  var A=fal.map(function(p){return"<b>"+esc(p.name)+"</b> lleva 3 semanas sin asistir. Un mensaje o visita le haría bien."+(p.tel?wab(p,"falta"):"")}).concat(sc.map(function(p){return"<b>"+esc(p.name)+"</b> aún no tiene célula asignada."}));
  h+=foldBtn("pnl_seg","💛","Para dar seguimiento",A.length,"#E07B12",A.length?A.map(function(a){return'<div class="alert">'+a+'</div>'}).join(""):'<p class="note">Todo al día. Nadie necesita seguimiento urgente.</p>',A.length>0);
  return h
}

// ===== CÉLULAS DE CUIDADO =====
function celulas(){var pa=isPastor();if(S.ce!=null)return cdet(pa);
var h='<div class="card"><h3>🏘️ Células de cuidado</h3><p class="note">Toca una célula para ver sus participantes e historial de reuniones.</p></div>';
h+=CE.length?CE.map(function(c){var m=P.filter(function(p){return p.cell===c.name});return'<div class="card"><button class="row" style="border:0;background:none;padding:0" onclick="S.ce=\''+esc(c.name)+'\';draw()"><span class="av" style="background:#00897B">'+esc(ini(c.name))+'</span><span class="grow"><b>'+esc(c.name)+'</b><small>Líder: '+esc(c.leader||"sin asignar")+' · Anfitrión: '+esc(c.host||"sin asignar")+'</small></span><span class="pill" style="background:#1565C0">'+m.length+'</span></button></div>'}).join(""):'<p class="note">Aún no hay células registradas.</p>';
return h+(pa?'<button class="btn" onclick="S.ce=\'__new\';draw()">➕ Nueva célula</button>':'')}
function cdet(pa){var nw=S.ce==="__new",c=nw?{name:"",leader:"",host:""}:CE.filter(function(x){return x.name===S.ce})[0];if(!c){S.ce=null;return celulas()}
var m=P.filter(function(p){return p.cell===c.name}),o=function(v){return'<option value="">Sin asignar</option>'+P.map(function(p){return'<option'+(p.name===v?" selected":"")+'>'+esc(p.name)+'</option>'}).join("")};
var h='<button class="btn alt" style="margin:8px 0" onclick="S.ce=null;draw()">← Volver a las células</button><div class="card"><h3>🏘️ '+(nw?"Nueva célula":esc(c.name))+'</h3>';
if(pa)h+=(nw?'<label>Nombre</label><input id="cn">':'')+'<label>Líder</label><select id="cl">'+o(c.leader)+'</select><label>Anfitrión</label><select id="ch">'+o(c.host)+'</select><button class="btn" onclick="csave()">💾 Guardar</button>';
else h+='<p class="note">Líder: '+esc(c.leader||"sin asignar")+' · Anfitrión: '+esc(c.host||"sin asignar")+'</p>';
h+='</div>';if(nw)return h;

var mIds={};m.forEach(function(p){mIds[p.id]=1});
var byDate={};
AT.forEach(function(a){
  if(a.event==="Célula"&&a.present&&mIds[a.person_id]){
    byDate[a.event_date]=(byDate[a.event_date]||0)+1;
  }
});
var cellGenList=AG.filter(function(g){return g.event==="Célula: "+c.name});
var dates=Object.keys(byDate).sort().reverse().slice(0,5);
var histHtml=dates.length?dates.map(function(dt){
  var cnt=byDate[dt],pc=m.length?Math.round(cnt/m.length*100):0;
  return'<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span><b>'+fd(dt)+' (lista)</b></span><span class="pill" style="background:#2F9E5B">'+cnt+' de '+m.length+' ('+pc+'%)</span></div>';
}).join(""):'<p class="note">Aún no hay asistencia por lista de célula registrada.</p>';
if(cellGenList.length){
  histHtml+='<div style="margin-top:8px"><b>🔢 Conteos generales de esta célula:</b>'+cellGenList.slice(0,5).map(function(g){
    return'<div style="padding:6px 0;border-bottom:1px solid var(--line);font-size:15px"><b>'+fd(g.event_date)+'</b> · Total <b>'+gtt(g)+'</b> (Adultos: '+cellAdultsCount(g)+' · Niños: '+(g.ninos||0)+')</div>';
  }).join("")+'</div>';
}
h+=foldBtn("cel_hist_"+c.name,"📅","Historial de reuniones",dates.length+cellGenList.length,"#2F9E5B",histHtml,false);
if(isPastor()||(isCellLeaderOrAsst()&&ME.cell===c.name)){
  h+=foldBtn("cel_gen_"+c.name,"🔢","Conteo general de "+esc(c.name),cellGenList.length,"#8E4FC7",agen("Célula: "+c.name,c.name),false);
}

var partHtml=m.length?m.map(function(p){return row(p,"S.sel="+p.id+";S.tab=\'reg\';draw()")}).join(""):'<p class="note">Aún no hay participantes.</p>';
h+=foldBtn("cel_part_"+c.name,"👥","Participantes de la célula",m.length,"#1565C0",partHtml,true);

var sc=P.filter(function(p){return!p.cell});
if(pa&&sc.length)h+=foldBtn("cel_add_"+c.name,"➕","Agregar participante sin célula",sc.length,"#00897B",'<select id="cp">'+sc.map(function(p){return'<option value="'+p.id+'">'+esc(p.name)+'</option>'}).join("")+'</select><button class="btn" onclick="cadd()">Agregar a esta célula</button>',false);
return h}
async function csave(){var nw=S.ce==="__new",n=nw?$("cn").value.trim():S.ce,d={leader:$("cl").value||null,host:$("ch").value||null};if(!n){toast("Escribe el nombre de la célula");return}
var r=nw?await SB.from("cells").insert(Object.assign({name:n},d)):await SB.from("cells").update(d).eq("name",n);
if(r.error){toast("No se pudo guardar: "+r.error.message);return}await load();S.ce=n;toast("Célula guardada");draw()}
async function cadd(){var r=await SB.from("people").update({cell:S.ce}).eq("id",+$("cp").value);if(r.error){toast("Error: "+r.error.message);return}await load();toast("Participante agregado");draw()}

// ===== COMUNIDAD (ORACIÓN + TESTIMONIOS + CHAT PÚBLICO Y PRIVADO POR GRUPO) =====
function comunidad(){
  return'<div class="chips"><button class="chip" aria-pressed="'+(S.cm==="or")+'" onclick="S.cm=\'or\';S.pn=false;S.tn=false;draw()">🙏 Oración</button><button class="chip" aria-pressed="'+(S.cm==="te")+'" onclick="S.cm=\'te\';S.pn=false;S.tn=false;draw()">🕊️ Testimonios</button><button class="chip" aria-pressed="'+(S.cm==="ch")+'" onclick="S.cm=\'ch\';S.pn=false;S.tn=false;draw()">💬 Chat</button></div>'+(S.cm==="or"?oracion():S.cm==="te"?testim():chatView())
}
function chatView(){
  var isPriv=S.chat_ch==="privado";
  var groups=["General","Servidores","Alabanza","Líderes","Discipuladores"].concat(CELLS);
  if(!S.chat_priv_target)S.chat_priv_target=groups[0];
  var msgs=S.chat_msgs.filter(function(m){
    if(!isPriv)return m.scope==="publico";
    return m.scope==="privado"&&m.group_name===S.chat_priv_target;
  }).slice().reverse();

  var h='<button class="btn alt" style="margin:8px 0" onclick="S.cm=\'or\';draw()">← Volver a Oración</button><div class="card t-verde"><h3>💬 '+(isPriv?"Chat privado · "+esc(S.chat_priv_target):"Chat público de la iglesia")+'</h3>';
  h+='<div class="chips"><button class="chip" aria-pressed="'+(!isPriv)+'" onclick="S.chat_ch=\'general\';draw()">🌐 Público</button><button class="chip" aria-pressed="'+isPriv+'" onclick="S.chat_ch=\'privado\';draw()">🔒 Privado por grupo</button></div>';
  if(isPriv){
    h+='<label>Grupo privado</label><select onchange="S.chat_priv_target=this.value;draw()">'+groups.map(function(g){return'<option value="'+esc(g)+'"'+(S.chat_priv_target===g?" selected":"")+'>'+esc(g)+'</option>'}).join("")+'</select>';
  }
  h+='<div class="chat-box">';
  if(!msgs.length){
    h+='<p class="note">Aún no hay mensajes en este canal. ¡Escribe el primero!</p>';
  }else{
    h+=msgs.map(function(m){
      var mine=m.author===ME.name||m.author===U.email;
      return'<div class="chat-msg'+(mine?" mine":"")+'"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+esc(m.author||"Miembro")+'</b><small class="note">'+esc(m.time||"")+'</small></div><p style="margin:6px 0 0">'+fmtLines(m.text)+'</p></div>';
    }).join("");
  }
  h+='</div>';
  h+='<label>Mensaje</label><input id="chat_in" placeholder="Escribe un mensaje..." onkeydown="if(event.key===\'Enter\')sendChatMsg()">';
  h+='<button class="btn" onclick="sendChatMsg()">📤 Enviar mensaje</button></div>';
  return h;
}
function sendChatMsg(){
  var el=$("chat_in");if(!el)return;
  var tx=el.value.trim();if(!tx){toast("Escribe un mensaje");return}
  var isPriv=S.chat_ch==="privado";
  var tm=new Date().toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"});
  S.chat_msgs.push({id:Date.now(),scope:isPriv?"privado":"publico",group_name:isPriv?S.chat_priv_target:"general",author:ME.name||U.email,text:tx,time:fd(today())+" "+tm});
  lset("chat_msgs",S.chat_msgs);
  draw();
}

function oracion(){if(S.pn)return'<div class="card"><h3>🙏 Nueva petición</h3><label>Mi petición</label><textarea id="pb" rows="4"></textarea><label>¿Por quién oramos?</label><input id="pf" placeholder="Yo, mi familia, un nombre..."><label>¿Quién puede verla?</label><select id="pv"><option value="pastor">Solo el pastor</option>'+(ME.cell?'<option value="celula">Mi célula</option>':'')+'<option value="iglesia">Toda la iglesia</option></select><button class="btn" onclick="psave()">Enviar petición</button><button class="btn alt" onclick="S.pn=false;draw()">Cancelar</button></div>';
var l=PR.slice().sort(function(a,b){return a.answered-b.answered});
var openPr=l.filter(function(p){return!p.answered}),ansPr=l.filter(function(p){return p.answered});
var renderPr=function(p){
  var ed=p.author_id===U.id||isPastor(),pr=!!S.prayed[p.id];
  return'<div class="card"><b>'+esc(p.for_whom||"Petición")+'</b> <span class="pill" style="background:'+(p.answered?"#2F9E5B":"#1565C0")+'">'+(p.answered?"Respondida":PV[p.privacy])+'</span><p>'+fmtLines(p.body)+'</p><p class="note">'+esc(p.author_name||"")+'</p><button class="tog" style="margin-top:4px" aria-pressed="'+pr+'" onclick="togglePray('+p.id+')">'+(pr?"🙏 Estoy orando por esto":"🤲 Unirme en oración")+'</button>'+(ed?'<div class="grid2" style="margin-top:6px"><button class="btn alt sm" style="margin:0" onclick="pans('+p.id+','+!p.answered+')">'+(p.answered?"Reabrir":"Respondida")+'</button><button class="btn alt sm" style="margin:0" onclick="pdel('+p.id+')">Eliminar</button></div>':'')+'</div>';
};
return'<button class="btn" onclick="S.pn=true;draw()">➕ Nueva petición de oración</button>'+foldBtn("or_act","🙏","Peticiones activas",openPr.length,"#1565C0",openPr.length?openPr.map(renderPr).join(""):'<p class="note">No hay peticiones activas.</p>',true)+foldBtn("or_ans","🙌","Oraciones respondidas",ansPr.length,"#2F9E5B",ansPr.length?ansPr.map(renderPr).join(""):'<p class="note">Aún no hay oraciones respondidas.</p>',false)}
async function psave(){var b=$("pb").value.trim();if(!b){toast("Escribe tu petición");return}
var r=await SB.from("prayers").insert({body:b,for_whom:$("pf").value.trim()||"Yo",privacy:$("pv").value,cell:ME.cell||null,author_name:ME.name||U.email});
if(r.error){toast("No se pudo enviar: "+r.error.message);return}await load();S.pn=false;toast("Petición enviada");draw()}
async function pans(id,v){var r=await SB.from("prayers").update({answered:v}).eq("id",id);if(r.error){toast("Error: "+r.error.message);return}await load();draw()}
async function pdel(id){if(!confirm("¿Eliminar esta petición?"))return;var r=await SB.from("prayers").delete().eq("id",id);if(r.error){toast("Error: "+r.error.message);return}await load();draw()}
function testim(){if(S.tn)return'<div class="card"><h3>🕊️ Mi testimonio</h3><label>Título</label><input id="tt"><label>Cuéntalo</label><textarea id="tb" rows="6"></textarea><label style="display:flex;gap:8px;align-items:center"><input id="tx" type="checkbox" style="width:22px;height:22px"> Doy permiso para compartirlo con la iglesia</label><p class="note">El pastor lo revisará antes de publicarlo.</p><button class="btn" onclick="tsend()">Enviar</button><button class="btn alt" onclick="S.tn=false;draw()">Cancelar</button></div>';
var pa=isPastor();
var teHtml=TE.length?TE.map(function(x){return'<div class="card"><b>'+esc(x.title)+'</b> '+(x.status==="pendiente"?'<span class="pill" style="background:#E07B12">En revisión</span>':'')+'<p>'+fmtLines(x.body)+'</p><p class="note">'+esc(x.author_name||"")+'</p>'+(pa&&x.status==="pendiente"?'<button class="btn sm" onclick="tpub('+x.id+')">Aprobar y publicar</button>':'')+(pa||x.author_id===U.id?'<button class="btn alt sm" onclick="tdel('+x.id+')">Eliminar</button>':'')+'</div>'}).join(""):'<p class="note">Aún no hay testimonios.</p>';
return'<button class="btn" onclick="S.tn=true;draw()">➕ Escribir mi testimonio</button>'+foldBtn("te_list","🕊️","Testimonios compartidos",TE.length,"#8E4FC7",teHtml,true)}
async function tsend(){var ti=$("tt").value.trim(),b=$("tb").value.trim();if(!ti||!b){toast("Escribe el título y tu testimonio");return}if(!$("tx").checked){toast("Marca el permiso para poder enviarlo");return}
var r=await SB.from("testimonies").insert({title:ti,body:b,consent:true,author_name:ME.name||U.email});if(r.error){toast("No se pudo enviar: "+r.error.message);return}await load();S.tn=false;toast("Enviado. El pastor lo revisará");draw()}
async function tpub(id){var r=await SB.from("testimonies").update({status:"publicado"}).eq("id",id);if(r.error){toast("Error: "+r.error.message);return}await load();toast("Testimonio publicado");draw()}
async function tdel(id){if(!confirm("¿Eliminar este testimonio?"))return;var r=await SB.from("testimonies").delete().eq("id",id);if(r.error){toast("Error: "+r.error.message);return}await load();draw()}

function rdet(){var p=P.filter(function(x){return x.id===S.sel})[0];if(!p){S.sel=null;return reg()}
var b=p.birthday||p.birth_date||"";
var calUrl=buildBirthdayCalUrl(p);
var coordOnly=isCoordinador()&&!canEdit(p);
var cedP=getMemberCedula(p);var h='<div class="card"><h3>'+esc(p.name)+'</h3><p class="note">'+esc(p.stage)+' · '+esc(p.cell||"Sin célula")+(cedP?' · 🪪 CC '+esc(cedP):'')+'</p>';
if(coordOnly){
  h+='<div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--soft);border:1.5px solid var(--line)"><label style="margin-top:0">🎂 Fecha de cumpleaños</label><input id="coord_bd" type="date" value="'+esc(b)+'"><button class="btn sm" onclick="saveCoordBirthday('+p.id+')">💾 Guardar cumpleaños</button><small class="note" style="display:block;margin-top:6px">🔒 Por privacidad de rol, los demás datos personales de la ficha están restringidos.</small></div>';
  if(calUrl)h+='<a class="btn alt sm" style="display:block;text-align:center;text-decoration:none" href="'+calUrl+'" target="_blank" rel="noopener">📅 Agregar cumpleaños a Google Calendar</a>';
}else{
  var dNames=getDisciplerNames(p);
  var pBadges=getDiscipleBadges(p.id);
  h+=(p.lvl?'<p class="note">Avance: '+esc(p.lvl)+'</p>':'')+(dNames.length?'<p>🎓 <b>Discipulador(es):</b> '+esc(dNames.join(", "))+'</p>':'')+(pBadges.length?'<p>🏅 <b>Insignias:</b><br>'+pBadges.map(function(bg){return'<span class="badge-chip">'+esc(bg)+'</span>'}).join("")+'</p>':'')+'<p>Bautismo: '+(p.bap?"Bautizado":"Sin bautizar")+'</p>'+(b?'<p>🎂 Cumpleaños: '+fd(b)+'</p>':'')+(calUrl?'<a class="btn alt sm" style="display:block;text-align:center;text-decoration:none" href="'+calUrl+'" target="_blank" rel="noopener">📅 Agregar cumpleaños a Google Calendar</a>':'')+(p.tel?'<p>Teléfono: '+esc(p.tel)+'</p>'+wab(p,"al_dia"):'');
}
h+='<button class="btn alt" onclick="S.sel=null;draw()">← Volver</button></div>';
return h}
async function saveCoordBirthday(personId){
  var val=$("coord_bd")?$("coord_bd").value||null:null;
  var map=lget("member_birthdays",{});
  if(val)map[personId]=val;else delete map[personId];
  lset("member_birthdays",map);
  var r=await SB.rpc("set_member_birthday",{p_id:personId,p_birthday:val});
  if(r.error){
    var r2=await SB.from("people").update({birthday:val}).eq("id",personId);
    if(r2.error&&r2.error.message&&r2.error.message.indexOf("birthday")>-1){
      await SB.from("people").update({birth_date:val}).eq("id",personId);
    }
  }
  await load();
  toast(val?"🎂 Cumpleaños actualizado en la tarjeta":"Cumpleaños borrado");
  draw();
}
