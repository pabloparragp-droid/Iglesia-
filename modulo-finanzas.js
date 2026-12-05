// ============================================================
// MÓDULO: INFORMES, RENDICIÓN DE CUENTAS Y FINANZAS
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

// ===== INFORME MENSUAL =====
function informe0(){var ms=[],cur=today().slice(0,7)+"-01";AR.forEach(function(r){if(ms.indexOf(r.month)<0)ms.push(r.month)});AGM.forEach(function(r){if(ms.indexOf(r.month)<0)ms.push(r.month)});if(ms.indexOf(cur)<0)ms.push(cur);ms.sort().reverse();if(!S.im||ms.indexOf(S.im)<0)S.im=ms[0];
var m=S.im,g=function(e){return AR.filter(function(r){return r.month===m&&r.event===e})[0]||{sessions:0,present_total:0}},av=function(x){return x.sessions?Math.round(x.present_total/x.sessions):0},cu=g("Culto dominical"),ce=g("Célula"),
cl=AM.filter(function(r){return r.month===m&&r.event==="Célula"}).sort(function(a,b){return a.cell>b.cell?1:-1}),
celGenMes=AG.filter(function(g){return String(g.event||"").indexOf("Célula")===0&&String(g.event_date||"").slice(0,7)===m.slice(0,7)}),
celGenTot=celGenMes.reduce(function(s,g){return s+gtt(g)},0),
celGenAdult=celGenMes.reduce(function(s,g){return s+cellAdultsCount(g)},0),
celGenNinos=celGenMes.reduce(function(s,g){return s+(g.ninos||0)},0),
celGenPromAdult=celGenMes.length?Math.round(celGenAdult/celGenMes.length):0,
celGenPromNinos=celGenMes.length?Math.round(celGenNinos/celGenMes.length):0,
nm=MS[+m.slice(5,7)-1]+" "+m.slice(0,4),
vis=P.filter(function(p){return p.stage==="Visitante"}).length,bap=P.filter(function(p){return p.bap}).length;
var gg=gcu(m),desgloseTx="";
if(gg.sessions){
  cu={sessions:gg.sessions,present_total:gg.total};
  desgloseTx="\n  · Damas: "+gg.damas+" (prom. "+Math.round(gg.damas/gg.sessions)+")\n  · Caballeros: "+gg.caballeros+" (prom. "+Math.round(gg.caballeros/gg.sessions)+")\n  · Jóvenes: "+gg.jovenes+" (prom. "+Math.round(gg.jovenes/gg.sessions)+")\n  · Niños: "+gg.ninos+" (prom. "+Math.round(gg.ninos/gg.sessions)+")\n  · Ancianos: "+gg.ancianos+" (prom. "+Math.round(gg.ancianos/gg.sessions)+")\n  · Visitantes: "+gg.visitantes+" (prom. "+Math.round(gg.visitantes/gg.sessions)+")\n  · Diezmadores: "+gg.diezmadores+" (prom. "+Math.round(gg.diezmadores/gg.sessions)+")";
}
var tx="📋 Informe de "+nm+"\n\n⛪ Culto dominical\n- Domingos registrados: "+cu.sessions+"\n- Asistencia total: "+cu.present_total+"\n- Promedio por domingo: "+av(cu)+desgloseTx+"\n\n🏘️ Células (Grupos Familiares)\n"+(celGenMes.length?("- Reuniones registradas (conteo general): "+celGenMes.length+"\n- Total asistentes: "+celGenTot+" (👥 Adultos: "+celGenAdult+" · 🚸 Niños: "+celGenNinos+")\n- Promedio por reunión: "+Math.round(celGenTot/celGenMes.length)+" (👥 Adultos: "+celGenPromAdult+" · 🚸 Niños: "+celGenPromNinos+")"+(cl.length?"\n"+cl.map(function(r){return"- "+r.cell+" (lista): "+r.sessions+" reuniones, total "+r.present_total+", prom. "+av(r)}).join("\n"):"")):(cl.length?cl.map(function(r){return"- "+r.cell+": "+r.sessions+" reuniones, asistencia total "+r.present_total+", promedio "+av(r)}).join("\n"):"- Sin asistencia de células registrada"))+"\n\n👥 Congregación\n- Personas registradas: "+P.length+"\n- Visitantes: "+vis+"\n- Bautizados: "+bap;
var celHtml=(celGenMes.length?'<div class="alert" style="margin-bottom:8px"><b>🔢 Conteo general de células ('+celGenMes.length+' reuniones):</b> Total <b>'+celGenTot+'</b> · 👥 Adultos: <b>'+celGenAdult+'</b> (prom. <b>'+celGenPromAdult+'</b>) · 🚸 Niños: <b>'+celGenNinos+'</b> (prom. <b>'+celGenPromNinos+'</b>)</div>':'')+(cl.length?cl.map(function(r){return'<p style="margin:8px 0"><b>'+esc(r.cell)+'</b>: '+r.sessions+' reuniones · total '+r.present_total+' · promedio '+av(r)+'</p>'}).join(""):(!celGenMes.length?'<p class="note">Aún no hay asistencia de células en este mes.</p>':''));
return'<button class="btn alt no-print" style="margin:8px 0" onclick="switchTab(\'ini\')">← Volver a Inicio</button><div class="card"><h3>📄 Informe mensual</h3><label class="no-print">Mes</label><select class="no-print" onchange="S.im=this.value;draw()">'+ms.map(function(x){return'<option value="'+x+'"'+(x===m?" selected":"")+'>'+MS[+x.slice(5,7)-1]+" "+x.slice(0,4)+'</option>'}).join("")+'</select><p class="note">Periodo: <b>'+nm+'</b></p></div><div class="stats"><div class="stat" style="background:#1565C0"><b>'+cu.present_total+'</b>Asistencia a cultos</div><div class="stat" style="background:#2F9E5B"><b>'+av(cu)+'</b>Promedio por domingo</div><div class="stat" style="background:#8E4FC7"><b>'+(celGenTot||ce.present_total)+'</b>Asistencia a células'+(celGenMes.length?' ('+celGenPromAdult+' 👥 / '+celGenPromNinos+' 🚸 prom.)':'')+'</div><div class="stat" style="background:#E07B12"><b>'+cu.sessions+'</b>Domingos registrados</div></div>'+foldBtn("inf_cel","🏘️","Detalle de células",cl.length,"#00897B",celHtml,false)+'<div class="grid2 no-print" style="margin-top:10px"><a class="btn" style="display:block;text-align:center;text-decoration:none;background:#25D366;margin:0" href="https://wa.me/?text='+encodeURIComponent(tx)+'" target="_blank" rel="noopener">💬 WhatsApp</a><button class="btn alt" style="margin:0" onclick="window.print()">🖨️ Imprimir / PDF</button></div>'+(canEditFinanzas()||isCoordinador()?'<button class="btn no-print" style="background:#2F9E5B;margin-top:8px" onclick="S.sync_month=\''+esc(m)+'\';S.sync_modal=true;draw()">🔄 Sincronizar Informe con Iglesia_Registro general (Google Sheets)</button>':'')+''}
function informe(){return informe0()+gcard(S.im)}

// ===== RENDICIÓN DE CUENTAS =====
var LBL={lider:["Reuniones de célula realizadas","Visitantes nuevos en la célula","Personas que recibieron a Cristo","Personas visitadas o llamadas",null],discipulador:["Encuentros de discipulado realizados","Personas nuevas que empezaron el discipulado","Personas que recibieron a Cristo","Personas visitadas o llamadas","Discípulos que avanzaron de paso o nivel"],coordinador:["Domingos con asistencia registrada","Visitantes recibidos en los cultos","Personas que recibieron a Cristo",null,null]};
function mf(o){var t=today(),y=+t.slice(0,4),m=+t.slice(5,7)-1+o;y+=Math.floor(m/12);m=((m%12)+12)%12;return y+"-"+String(m+1).padStart(2,"0")+"-01"}
function mname(x){return MS[+x.slice(5,7)-1]+" "+x.slice(0,4)}
function repM(){return+today().slice(8)<=10?mf(-1):mf(0)}
function mlist(){var ms=[mf(0),mf(-1)];RP.concat(MR).forEach(function(x){if(ms.indexOf(x.month)<0)ms.push(x.month)});return ms.sort().reverse()}
function msel(v,cb){return'<select class="no-print" onchange="'+cb+'">'+mlist().map(function(x){return'<option value="'+x+'"'+(x===v?" selected":"")+'>'+mname(x)+'</option>'}).join("")+'</select>'}
function autoD(m){var r=ME.role,o={};
if(r==="lider"){var c=AM.filter(function(x){return x.month===m&&x.event==="Célula"&&x.cell===ME.cell})[0]||{sessions:0,present_total:0};o={reuniones:c.sessions,asistencia:c.present_total,personas:P.filter(function(p){return p.cell===ME.cell}).length}}
else if(r==="discipulador"){var mi=P.filter(function(p){return p.level&&p.discipler_id===U.id});o={discipulos:mi.length,atrasados:mi.filter(function(p){return p.status==="atrasado"||p.status==="llamada"}).length}}
else if(r==="coordinador"){var g=AR.filter(function(x){return x.month===m&&x.event==="Culto dominical"})[0]||{sessions:0,present_total:0};o={domingos:g.sessions,asistencia:g.present_total}}
return o}
function rendicion(){if(!S.rd||(S.rd==="mi"&&!LBL[ME.role])||(S.rd==="rev"&&!isPastor()))S.rd=LBL[ME.role]?"mi":"gen";
var ch=[];if(LBL[ME.role])ch.push(["mi","Mi informe"]);ch.push(["gen","Informe general"]);if(isPastor())ch.push(["rev","Por revisar"]);
return'<button class="btn alt no-print" style="margin:8px 0" onclick="switchTab(\'ini\')">← Volver a Inicio</button><div class="chips no-print">'+ch.map(function(c){return'<button class="chip" aria-pressed="'+(S.rd===c[0])+'" onclick="S.rd=\''+c[0]+'\';draw()">'+c[1]+'</button>'}).join("")+'</div>'+(S.rd==="mi"?rmi():S.rd==="gen"?rgen():rrev())}
function rmi(){var L=LBL[ME.role],m=S.mm||repM();S.mm=m;var ex=MR.filter(function(x){return x.month===m&&x.user_id===U.id})[0]||{},au=autoD(m);
var pre=function(i){return ex["n"+i]!=null?ex["n"+i]:(i===1?(au.reuniones!=null?au.reuniones:(au.domingos!=null?au.domingos:0)):0)};
var at=[];if(au.reuniones!=null)at.push("Reuniones de célula registradas: "+au.reuniones+" · asistencia total "+au.asistencia);if(au.discipulos!=null)at.push("Discípulos a tu cargo: "+au.discipulos+" · atrasados o por visitar: "+au.atrasados);if(au.domingos!=null)at.push("Domingos registrados: "+au.domingos+" · asistencia total "+au.asistencia);
var h='<div class="card"><h3>📝 Mi informe mensual</h3><label>Mes</label>'+msel(m,"S.mm=this.value;draw()")+(ex.id?'<p class="note">Ya enviaste este informe. Puedes corregirlo y volver a enviarlo.</p>':'')+(at.length?'<p class="note"><b>Datos automáticos:</b><br>'+at.join("<br>")+'</p>':'')+'</div><div class="card">';
L.forEach(function(l,i){if(l)h+='<label>'+l+'</label><input id="rn'+(i+1)+'" type="number" min="0" inputmode="numeric" value="'+pre(i+1)+'">'});
return h+'<label>Logros del mes (se mostrarán en el informe general, sin tu nombre)</label><textarea id="rw" rows="3">'+esc(ex.wins)+'</textarea><p class="note">No escribas nombres ni datos personales de nadie en este campo.</p><label>Dificultades (solo las ve el pastor)</label><textarea id="rc" rows="3">'+esc(ex.challenges)+'</textarea><label>Apoyo que necesitas (solo lo ve el pastor)</label><textarea id="rs" rows="2">'+esc(ex.needs)+'</textarea><label>Nota privada para el pastor</label><textarea id="rp" rows="2">'+esc(ex.private_note)+'</textarea><button class="btn" onclick="rsave()">💾 '+(ex.id?"Actualizar informe":"Enviar informe")+'</button></div>'}
async function rsave(){var m=S.mm,d={month:m,user_id:U.id,role:ME.role,cell:ME.cell||null,author_name:ME.name||U.email,wins:$("rw").value,challenges:$("rc").value,needs:$("rs").value,private_note:$("rp").value,auto:autoD(m),updated_at:new Date().toISOString()};
for(var i=1;i<=5;i++){var e=$("rn"+i);d["n"+i]=e?Math.max(0,parseInt(e.value)||0):0}
var r=await SB.from("monthly_reports").upsert(d,{onConflict:"month,user_id"});if(r.error){toast("No se pudo enviar: "+r.error.message);return}await load();toast("Informe enviado. ¡Gracias!");draw()}
function rgen(){var m=S.rm||repM();S.rm=m;var rp=RP.filter(function(x){return x.month===m}),by=function(r){return rp.filter(function(x){return x.role===r})},sm=function(a,k){return a.reduce(function(s,x){return s+(x[k]||0)},0)},sa=function(a,k){return a.reduce(function(s,x){return s+((x.auto||{})[k]||0)},0)},
li=by("lider"),di=by("discipulador"),co=by("coordinador"),g=function(e){return AR.filter(function(r){return r.month===m&&r.event===e})[0]||{sessions:0,present_total:0}},cu=g("Culto dominical"),ce=g("Célula"),av=function(x){return x.sessions?Math.round(x.present_total/x.sessions):0},
dec=sm(rp,"n3"),vis=sm(li,"n2")+sm(co,"n2"),vst=sm(rp,"n4"),nV=P.filter(function(p){return p.stage==="Visitante"}).length,nB=P.filter(function(p){return p.bap}).length;
var resp=isPastor()?EQ.filter(function(q){var rs=Array.isArray(q.roles)&&q.roles.length?q.roles:[q.role];return rs.some(function(r){return r==="lider"||r==="lider_celula"||r==="asistente_lider"||r==="discipulador"||r==="coordinador"})}).length:0;
var gg=gcu(m),desgloseTx="";
if(gg.sessions){
  cu={sessions:gg.sessions,present_total:gg.total};
  desgloseTx="\n  · Damas: "+gg.damas+" · Caballeros: "+gg.caballeros+" · Jóvenes: "+gg.jovenes+" · Niños: "+gg.ninos+" · Ancianos: "+gg.ancianos+" · Visitantes: "+gg.visitantes+" · Diezmadores: "+gg.diezmadores;
}
var tx="📋 Informe general de "+mname(m)+"\n\n⛪ Asistencia\n- Culto dominical: "+cu.sessions+" domingos, total "+cu.present_total+", promedio "+av(cu)+desgloseTx+"\n- Células: asistencia total "+ce.present_total+"\n\n🌱 Crecimiento\n- Personas que recibieron a Cristo: "+dec+"\n- Visitantes nuevos reportados: "+vis+"\n- Personas visitadas o llamadas: "+vst+"\n\n📖 Discipulado\n- Encuentros realizados: "+sm(di,"n1")+"\n- Discípulos que avanzaron: "+sm(di,"n5")+"\n\n🏘️ Células\n"+(li.length?li.map(function(r){return"- "+(r.cell||"Célula")+": "+r.n1+" reuniones, "+r.n2+" visitantes nuevos"}).join("\n"):"- Sin informes de células")+"\n\nInformes recibidos: "+rp.length;
var h='<div class="card"><h3>📋 Informe general · '+mname(m)+'</h3><label class="no-print">Mes</label>'+msel(m,"S.rm=this.value;draw()")+'<p class="note">Reúne los informes de los responsables y la asistencia. No incluye nombres, dificultades ni notas privadas.</p></div>'
+'<div class="stats"><div class="stat" style="background:#1565C0"><b>'+cu.present_total+'</b>Asistencia a cultos</div><div class="stat" style="background:#2F9E5B"><b>'+dec+'</b>Recibieron a Cristo</div><div class="stat" style="background:#8E4FC7"><b>'+vis+'</b>Visitantes nuevos</div><div class="stat" style="background:#E07B12"><b>'+vst+'</b>Visitas y llamadas</div></div>';

h+=foldBtn("rg_cel","🏘️","Informes de células",li.length,"#00897B",li.length?li.map(function(r){var a=r.auto||{};return'<p style="margin:8px 0"><b>'+esc(r.cell||"Célula")+'</b><br>'+r.n1+' reuniones · asistencia total '+(a.asistencia||0)+' · '+r.n2+' visitantes nuevos · '+r.n3+' decisiones'+(r.wins?'<br><i>'+esc(r.wins)+'</i>':'')+'</p>'}).join(""):'<p class="note">Aún no hay informes de células este mes.</p>',false);
h+=foldBtn("rg_dis","📖","Informes de discipulado",di.length,"#1565C0",di.length?'<p>'+di.length+' informes · '+sm(di,"n1")+' encuentros · '+sm(di,"n2")+' nuevos en el discipulado · '+sm(di,"n5")+' avances · '+sa(di,"discipulos")+' discípulos acompañados ('+sa(di,"atrasados")+' por visitar)</p>'+di.filter(function(r){return r.wins}).map(function(r){return'<p class="note"><i>'+esc(r.wins)+'</i></p>'}).join(""):'<p class="note">Aún no hay informes de discipulado este mes.</p>',false);
h+=foldBtn("rg_cul","⛪","Cultos y coordinación",cu.sessions,"#8E4FC7",'<p>'+cu.sessions+' domingos registrados · promedio '+av(cu)+' · '+sm(co,"n2")+' visitantes recibidos</p>'+co.filter(function(r){return r.wins}).map(function(r){return'<p class="note"><i>'+esc(r.wins)+'</i></p>'}).join(""),false);
h+=foldBtn("rg_con","👥","Congregación hoy",P.length,"#2F9E5B",'<p>'+P.length+' personas registradas · '+nV+' visitantes · '+nB+' bautizados</p>'+(resp?'<p class="note">'+rp.length+' de '+resp+' responsables enviaron su informe.</p>':''),false);
h+='<div class="grid2 no-print" style="margin-top:10px"><a class="btn" style="display:block;text-align:center;text-decoration:none;background:#25D366;margin:0" href="https://wa.me/?text='+encodeURIComponent(tx)+'" target="_blank" rel="noopener">💬 WhatsApp</a><button class="btn alt" style="margin:0" onclick="window.print()">🖨️ Imprimir / PDF</button></div>';return h}
function rrev(){var m=S.rm||repM();S.rm=m;var l=MR.filter(function(x){return x.month===m}),rs=EQ.filter(function(q){var rList=Array.isArray(q.roles)&&q.roles.length?q.roles:[q.role];return rList.some(function(r){return r==="lider"||r==="lider_celula"||r==="asistente_lider"||r==="discipulador"||r==="coordinador"})}),pend=rs.filter(function(q){return!l.some(function(x){return x.user_id===q.id})}),RN={lider:"Líder",discipulador:"Discipulador",coordinador:"Coordinador"};
var h='<div class="card"><h3>📥 Por revisar</h3><label class="no-print">Mes</label>'+msel(m,"S.rm=this.value;draw()")+'<p class="note">'+l.length+' de '+rs.length+' responsables enviaron su informe.</p></div>';
if(pend.length){
  h+=foldBtn("rv_pend","⏳","Faltan por enviar",pend.length,"#E07B12",pend.map(function(q){return'<p style="margin:6px 0">'+esc(q.name||q.id)+' · '+RN[q.role]+(q.cell?" · "+esc(q.cell):"")+'</p>'}).join(""),false);
}else if(rs.length){
  h+='<p class="note">Todos enviaron su informe. 🎉</p>';
}
return h+l.map(function(x){var L=LBL[x.role]||[],ns=[];L.forEach(function(lb,i){if(lb)ns.push(lb+": "+x["n"+(i+1)])});
var repBody='<p class="note">'+ns.join("<br>")+'</p>'+(x.wins?'<p><b>Logros:</b> '+esc(x.wins)+'</p>':'')+(x.challenges?'<p><b>Dificultades:</b> '+esc(x.challenges)+'</p>':'')+(x.needs?'<p><b>Apoyo que necesita:</b> '+esc(x.needs)+'</p>':'')+(x.private_note?'<p><b>Nota privada:</b> '+esc(x.private_note)+'</p>':'');
return foldBtn("rv_it_"+x.id,ROL_EMO[x.role]||"📝",esc(x.author_name||"")+(x.cell?" · "+esc(x.cell):""),RN[x.role]||x.role,"#1565C0",repBody,false);
}).join("")}

// ===== FINANZAS =====
var FM=function(n){return"$"+Math.round(n).toLocaleString("es-CO")};
var DEFAULT_INCOME_CATS=[
  {name:"Diezmos",color:"#2F9E5B"},
  {name:"Ofrendas",color:"#1565C0"},
  {name:"Otros ingresos",color:"#00897B"},
  {name:"Ofrendas generales",color:"#1E88E5"},
  {name:"Actividades Pro-Templo",color:"#8E4FC7"},
  {name:"Ofrendas Pro-Templo",color:"#6A1B9A"},
  {name:"Primicias y pactos",color:"#00897B"},
  {name:"Ofrendas de misiones",color:"#D6336C"},
  {name:"Actividades y ventas pro-fondos",color:"#E07B12"},
  {name:"Donaciones especiales",color:"#0288D1"},
  {name:"Otros ingresos",color:"#546E7A"}
];
var DEFAULT_EXPENSE_CATS=[
  {name:"Arriendo",color:"#E07B12"},
  {name:"Servicios",color:"#F4511E"},
  {name:"Aseo",color:"#00897B"},
  {name:"Refrigerio",color:"#8E4FC7"},
  {name:"Diezmo enviado",color:"#2F9E5B"},
  {name:"Otros gastos",color:"#546E7A"},
  {name:"Gastos de pastores",color:"#1565C0"},
  {name:"Arriendo y servicios públicos",color:"#FB8C00"},
  {name:"Mantenimiento y aseo",color:"#00897B"},
  {name:"Ayuda social y misericordia",color:"#2F9E5B"},
  {name:"Alabanza y sonido",color:"#8E4FC7"},
  {name:"Evangelismo y misiones",color:"#D6336C"},
  {name:"Materiales y papelería",color:"#5C6BC0"},
  {name:"Eventos y refrigerios",color:"#F4511E"},
  {name:"Otros gastos",color:"#546E7A"}
];
function getIncomeCategories(){
  var list=IC.slice();
  DEFAULT_INCOME_CATS.forEach(function(dc,idx){
    var exists=list.some(function(x){return(x.name||"").trim().toLowerCase()===dc.name.toLowerCase()});
    if(!exists)list.push({id:-(idx+101),name:dc.name,color:dc.color,is_virtual:true});
  });
  return list;
}
function getExpenseCategories(){
  var list=EC.slice();
  DEFAULT_EXPENSE_CATS.forEach(function(dc,idx){
    var exists=list.some(function(x){return(x.name||"").trim().toLowerCase()===dc.name.toLowerCase()});
    if(!exists)list.push({id:-(idx+1),name:dc.name,color:dc.color,is_virtual:true});
  });
  return list;
}
function fcat(e){
  var inc=e.type==="income",l=inc?getIncomeCategories():getExpenseCategories(),id=inc?e.income_category_id:e.expense_category_id;
  var found=l.filter(function(x){return x.id===id})[0];
  if(found)return found;
  if(e.description&&e.description.indexOf("[")===0){
    var end=e.description.indexOf("]");
    if(end>1){
      var tag=e.description.slice(1,end);
      var byTag=l.filter(function(x){return x.name.toLowerCase()===tag.toLowerCase()})[0];
      if(byTag)return byTag;
      return{name:tag,color:inc?"#2F9E5B":"#546E7A"};
    }
  }
  return{name:"Sin categoría",color:"#999"};
}
function fdescClean(e){
  var d=e.description||"";
  if(d.indexOf("[")===0){var end=d.indexOf("]");if(end>1)return d.slice(end+1).trim();}
  return d;
}
function fyears(){var ys=[today().slice(0,4)];FN.forEach(function(e){var y=e.entry_date.slice(0,4);if(ys.indexOf(y)<0)ys.push(y)});return ys.sort().reverse()}
function fmon(){var ms=[today().slice(0,7)];FN.forEach(function(e){var k=e.entry_date.slice(0,7);if(ms.indexOf(k)<0)ms.push(k)});return ms.sort().reverse()}
function finanzas(){if(S.ft)return fform();
var ys=fyears(),ms=fmon(),m=S.fm&&ms.indexOf(S.fm)>-1?S.fm:ms[0];S.fm=m;
var l=S.fy!=="all"?FN.filter(function(e){return e.entry_date.slice(0,4)===S.fy}):FN.filter(function(e){return e.entry_date.slice(0,7)===m});
var ti=0,te=0,byInc={},byExp={};
l.forEach(function(e){
  var c=fcat(e),amt=+e.amount;
  if(e.type==="income"){ti+=amt;byInc[c.name]={sum:(byInc[c.name]?byInc[c.name].sum:0)+amt,color:c.color||"#2F9E5B"}}
  else{te+=amt;byExp[c.name]={sum:(byExp[c.name]?byExp[c.name].sum:0)+amt,color:c.color||"#E07B12"}}
});
var periodoLabel=S.fy!=="all"?"Año "+S.fy:MS[+m.slice(5,7)-1]+" "+m.slice(0,4);
var h='<div class="card t-verde" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div class="grow"><span class="pill" style="background:#2F9E5B">📊 Registro de Iglesia</span><b style="display:block;margin-top:4px;font-size:17px">Sincronización con Iglesia_Registro general</b></div><button class="btn sm" style="margin:0;width:auto;background:#2F9E5B" onclick="S.sync_month=\''+esc(m)+'\';S.sync_modal=true;draw()">🔄 Sincronizar</button></div><div class="card"><h3>💰 Finanzas · '+periodoLabel+'</h3><div class="grid2 no-print" style="margin-top:8px"><div><label style="margin-top:0">Vista por Mes</label><select onchange="S.fy=\'all\';S.fm=this.value;draw()">'+ms.map(function(x){return'<option value="'+x+'"'+(S.fy==="all"&&x===m?" selected":"")+'>'+MS[+x.slice(5,7)-1]+" "+x.slice(0,4)+'</option>'}).join("")+'</select></div><div><label style="margin-top:0">O Resumen Anual</label><select onchange="S.fy=this.value;draw()"><option value="all"'+(S.fy==="all"?" selected":"")+'>Ver por mes</option>'+ys.map(function(y){return'<option value="'+y+'"'+(S.fy===y?" selected":"")+'>Todo el año '+y+'</option>'}).join("")+'</select></div></div><p class="note">Acceso exclusivo para el rol de Pastor.</p></div>';
h+='<div class="stats"><div class="stat" style="background:#2F9E5B"><b>'+FM(ti)+'</b>Ingresos</div><div class="stat" style="background:#E07B12"><b>'+FM(te)+'</b>Egresos</div><div class="stat" style="background:'+(ti-te>=0?"#1565C0":"#D6336C")+';grid-column:span 2"><b>'+FM(ti-te)+'</b>Balance ('+periodoLabel+')</div></div>';

var last6=ms.slice(0,6).reverse();
if(last6.length){
  var mLabels=last6.map(function(x){return MS[+x.slice(5,7)-1].slice(0,3)+" "+x.slice(2,4)});
  var incArr=last6.map(function(x){return FN.filter(function(e){return e.type==="income"&&e.entry_date.slice(0,7)===x}).reduce(function(s,e){return s+(+e.amount)},0)});
  var expArr=last6.map(function(x){return FN.filter(function(e){return e.type==="expense"&&e.entry_date.slice(0,7)===x}).reduce(function(s,e){return s+(+e.amount)},0)});
  h+=foldBtn("fin_comp","📊","Comparativo Ingresos vs Egresos",last6.length+" mes.","#1565C0",'<p class="note">Evolución de los últimos '+last6.length+' meses registrados</p>'+svgGroupedFinanceChart(mLabels,incArr,expArr),false);
}

var incKeys=Object.keys(byInc).sort(function(a,b){return byInc[b].sum-byInc[a].sum});
var expKeys=Object.keys(byExp).sort(function(a,b){return byExp[b].sum-byExp[a].sum});
if(incKeys.length||expKeys.length){
  var catHtml='';
  if(incKeys.length)catHtml+='<p class="note" style="margin-top:6px"><b>Ingresos por categoría</b></p>'+svgDonutChart(incKeys.map(function(k){return{label:k,val:Math.round(byInc[k].sum),color:byInc[k].color}}));
  if(expKeys.length)catHtml+='<p class="note" style="margin-top:10px"><b>Egresos por categoría</b></p>'+svgDonutChart(expKeys.map(function(k){return{label:k,val:Math.round(byExp[k].sum),color:byExp[k].color}}));
  h+=foldBtn("fin_cat","🍩","Distribución por categorías",incKeys.length+expKeys.length,"#8E4FC7",catHtml,false);
}

h+='<div class="grid2 no-print" style="margin-bottom:10px"><button class="btn" style="margin:0" onclick="S.ft=\'income\';draw()">➕ Ingreso</button><button class="btn alt" style="margin:0" onclick="S.ft=\'expense\';draw()">➖ Egreso</button></div>';
var movHtml=l.length?l.map(function(e){var c=fcat(e),inc=e.type==="income";return'<div class="card row"><span style="width:4px;height:40px;border-radius:2px;background:'+esc(c.color||"#999")+';flex:none"></span><span class="grow"><b>'+esc(c.name)+'</b><small>'+esc(fdescClean(e))+' · '+e.entry_date+'</small></span><b style="color:'+(inc?"#2F9E5B":"#E07B12")+'">'+(inc?"+":"-")+FM(+e.amount)+'</b><button class="chip no-print" onclick="fdel('+e.id+')">🗑️</button></div>'}).join(""):'<p class="note">No hay movimientos en este periodo.</p>';
var dzList=getTitheEntriesForMonth(m);
var dzHtml='<p class="note" style="margin-top:0">Al elegir a la persona, su cédula se completa automáticamente y se sincroniza con la hoja <b>Diezmos</b> de <i>Iglesia_Registro general</i>.</p>'
  +'<label>Persona del directorio</label><select id="dz_psel" onchange="var pid=this.value;var p=P.filter(function(x){return String(x.id)===pid})[0];if(p){$(\'dz_nom\').value=p.name;$(\'dz_ced\').value=getMemberCedula(p);}"><option value="">-- Elegir miembro o escribir abajo --</option>'+P.map(function(p){var c=getMemberCedula(p);return'<option value="'+p.id+'">'+esc(p.name)+(c?' ('+esc(c)+')':'')+'</option>'}).join("")+'</select>'
  +'<div class="grid2"><div><label>Nombre completo</label><input id="dz_nom" placeholder="Nombre del diezmador"></div><div><label>🪪 Cédula</label><input id="dz_ced" inputmode="numeric" placeholder="Cédula"></div></div>'
  +'<div class="grid2"><div><label>Monto dado ($)</label><input id="dz_mnt" type="number" min="0" step="1000" inputmode="numeric" placeholder="0"></div><div><label>Observaciones</label><input id="dz_obs" placeholder="Opcional"></div></div>'
  +'<button class="btn" style="background:#8E4FC7" onclick="saveIndividualTithe()">💾 Guardar diezmo con cédula</button>';
if(dzList.length){
  dzHtml+='<div style="margin-top:10px"><b>Detalle de diezmadores ('+esc(periodoLabel)+'):</b>'
    +dzList.map(function(t){return'<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--line);font-size:15px"><span><b>'+esc(t.name)+'</b><br><small class="note">CC: '+esc(t.cedula||"Sin cédula")+(t.note?' · '+esc(t.note):'')+'</small></span><span style="display:inline-flex;align-items:center;gap:6px"><b>'+FM(t.amount)+'</b><button class="chip" style="padding:2px 7px;font-size:12px;color:#D6336C" onclick="delIndividualTithe(\''+esc(m)+'\',\''+esc(t.id)+'\')">🗑️</button></span></div>'}).join("")
    +'<p style="margin:8px 0 0"><b>Total diezmadores: '+FM(dzList.reduce(function(s,t){return s+(Number(t.amount)||0)},0))+'</b></p></div>';
}
h+=foldBtn("fin_dz","🪙","Detalle de Diezmadores (con Cédula)",dzList.length,"#8E4FC7",dzHtml,false);
h+=foldBtn("fin_mov","🧾","Movimientos del periodo",l.length,"#2F9E5B",movHtml,false);
return h+'<div class="grid2 no-print" style="margin-top:10px"><button class="btn alt" style="margin:0" onclick="fcsv()">📥 Exportar CSV</button><button class="btn alt" style="margin:0" onclick="window.print()">🖨️ Imprimir / PDF</button></div>'}
function fform(){var inc=S.ft==="income",cs=inc?getIncomeCategories():getExpenseCategories();
var extraSub=inc
  ?'<label>Actividad / Origen específico (opcional)</label><input id="fn_sub" placeholder="Ej. Venta de empanadas pro-templo, culto domingo, bazar...">'
  :'<label>Beneficiario / Subconcepto (opcional)</label><input id="fn_sub" placeholder="Ej. Pastor, recibo de luz, transporte, etc.">';
return'<div class="card"><h3>'+(inc?"➕ Registrar ingreso":"➖ Registrar egreso")+'</h3><label>Categoría</label><select id="fn_c">'+cs.map(function(c){return'<option value="'+c.id+'">'+esc(c.name)+'</option>'}).join("")+'</select>'+extraSub+'<label>Monto</label><input id="fn_a" type="number" min="0" step="any" inputmode="decimal" placeholder="0"><label>Detalle / Descripción (opcional)</label><input id="fn_d" placeholder="'+(inc?"Ej. Actividad pro-templo del sábado":"Ej. Pago mensual o soporte")+'">'+'<label>Fecha</label><input id="fn_f" type="date" value="'+today()+'"><button class="btn" onclick="fsave()">💾 Guardar</button><button class="btn alt" onclick="S.ft=null;draw()">Cancelar</button></div>'}
async function fsave(){var a=parseFloat($("fn_a").value),f=$("fn_f").value,c=parseInt($("fn_c").value);if(!(a>0)){toast("Escribe un monto mayor a cero");return}if(!f){toast("Elige la fecha");return}if(!c){toast("Selecciona una categoría");return}
var desc=$("fn_d").value.trim(),sub=$("fn_sub")?$("fn_sub").value.trim():"";
if(sub)desc=sub+(desc?" · "+desc:"");
var catIdToUse=c;
if(c<0){
  var isInc=S.ft==="income";
  var pool=isInc?getIncomeCategories():getExpenseCategories();
  var tbl=isInc?"income_categories":"expense_categories";
  var baseArr=isInc?IC:EC;
  var vCat=pool.filter(function(x){return x.id===c})[0];
  if(vCat){
    var insCat=await SB.from(tbl).insert({name:vCat.name,color:vCat.color}).select().single();
    if(!insCat.error&&insCat.data&&insCat.data.id){
      catIdToUse=insCat.data.id;
    }else{
      var fallbackId=(baseArr[0]&&baseArr[0].id)||null;
      catIdToUse=fallbackId;
      desc="["+vCat.name+"]"+(desc?" "+desc:"");
    }
  }
}
var d={type:S.ft,amount:a,description:desc,entry_date:f};
if(catIdToUse)d[S.ft==="income"?"income_category_id":"expense_category_id"]=catIdToUse;
var r=await SB.from("finance_entries").insert(d);if(r.error){toast("No se pudo guardar: "+r.error.message);return}await load();S.ft=null;S.fy="all";S.fm=f.slice(0,7);toast("Movimiento registrado");draw()}
async function fdel(id){if(!confirm("¿Eliminar este movimiento?"))return;var r=await SB.from("finance_entries").delete().eq("id",id);if(r.error){toast("Error: "+r.error.message);return}await load();draw()}
function fcsv(){var m=S.fm,l=S.fy!=="all"?FN.filter(function(e){return e.entry_date.slice(0,4)===S.fy}):FN.filter(function(e){return e.entry_date.slice(0,7)===m}),q=function(s){return'"'+String(s==null?"":s).replace(/"/g,'""')+'"'},c="Tipo,Categoría,Monto,Descripción,Fecha\n",ti=0,te=0;
l.forEach(function(e){c+=[q(e.type==="income"?"Ingreso":"Egreso"),q(fcat(e).name),e.amount,q(fdescClean(e)),e.entry_date].join(",")+"\n";if(e.type==="income")ti+=+e.amount;else te+=+e.amount});
c+="\nTotal ingresos,,"+ti+"\nTotal egresos,,"+te+"\nBalance,,"+(ti-te)+"\n";
var tag=S.fy!=="all"?S.fy:m;
var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+c],{type:"text/csv;charset=utf-8"}));a.download="finanzas_"+tag+".csv";a.click()}
