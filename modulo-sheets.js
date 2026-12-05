// ============================================================
// MÓDULO: SINCRONIZACIÓN CON GOOGLE SHEETS (IGLESIA_REGISTRO GENERAL)
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================


// ===== SINCRONIZACIÓN BIDIRECCIONAL CON IGLESIA_REGISTRO GENERAL (GOOGLE SHEETS) =====
var KNOWN_CEDULAS={
  "pablo emilio parra":"79822508","pablo parra":"79822508","lusmila franco":"49656672",
  "sindy ortega":"1005681922","jose luis vargas":"1023002438","lizeth mora":"1022962978",
  "carlos castellano":"19131577","sara velez":"1023979396","rafael molano":"77179412",
  "santiago parra":"1000618735","rafael arturo pataquiva":"79823960",
  "laura valentina gutierrez":"1000602311","olga munoz":"52286838"
};
function getMemberCedula(p){
  if(!p)return"";
  var cMap=lget("member_cedulas",{});
  if(p.id&&cMap[p.id])return String(cMap[p.id]);
  if(p.cedula)return String(p.cedula);
  var nm=normPersonName(p.name||"");
  return KNOWN_CEDULAS[nm]||"";
}
function getTitheEntriesForMonth(ym){
  var map=lget("tithe_details_by_month",{});
  return Array.isArray(map[ym])?map[ym]:[];
}
function saveTitheEntryLocal(ym,entry){
  var map=lget("tithe_details_by_month",{});
  var list=Array.isArray(map[ym])?map[ym].slice():[];
  list.push(entry);
  map[ym]=list;
  lset("tithe_details_by_month",map);
}
function delIndividualTithe(ym,id){
  var map=lget("tithe_details_by_month",{});
  map[ym]=(Array.isArray(map[ym])?map[ym]:[]).filter(function(x){return String(x.id)!==String(id)});
  lset("tithe_details_by_month",map);
  toast("Diezmo individual eliminado");
  draw();
}
async function saveIndividualTithe(){
  var m=S.fm||today().slice(0,7);
  var nm=$("dz_nom")?$("dz_nom").value.trim():"";
  var ced=$("dz_ced")?$("dz_ced").value.trim():"";
  var amt=$("dz_mnt")?parseFloat($("dz_mnt").value)||0:0;
  var obs=$("dz_obs")?$("dz_obs").value.trim():"";
  if(!nm||!(amt>0)){toast("Escribe el nombre del diezmador y el monto");return}
  saveTitheEntryLocal(m,{id:"dz_"+Date.now(),name:nm,cedula:ced,amount:amt,note:obs});
  var incCats=getIncomeCategories();
  var dzCat=incCats.filter(function(c){return(c.name||"").toLowerCase()==="diezmos"})[0];
  var catIdToUse=dzCat?dzCat.id:null;
  var desc=nm+(ced?" (CC "+ced+")":"")+(obs?" · "+obs:"");
  if(catIdToUse&&catIdToUse<0){
    var insCat=await SB.from("income_categories").insert({name:"Diezmos",color:"#2F9E5B"}).select().single();
    if(!insCat.error&&insCat.data&&insCat.data.id)catIdToUse=insCat.data.id;
    else{catIdToUse=(IC[0]&&IC[0].id)||null;desc="[Diezmos] "+desc;}
  }
  var payload={type:"income",amount:amt,description:desc,entry_date:m+"-01"};
  if(catIdToUse)payload.income_category_id=catIdToUse;
  await SB.from("finance_entries").insert(payload);
  await load();
  toast("🪙 Diezmo guardado para "+nm);
  draw();
}
function buildIglesiaRegistroPayload(ym){
  var targetYm=ym||S.sync_month||today().slice(0,7);
  var yr=targetYm.slice(0,4);
  var mIdx=Number(targetYm.slice(5,7))-1;
  var mesNombre=MS[mIdx]||"Noviembre";
  var clave=mesNombre+"|"+yr;

  var miembrosRows=P.map(function(p,i){
    var parts=(p.name||"").trim().split(/\s+/);
    var nom=parts.slice(0,Math.max(1,parts.length-1)).join(" ");
    var ape=parts.length>1?parts[parts.length-1]:"";
    var ced=getMemberCedula(p);
    var bday=p.birthday||p.birth_date||"";
    var discStr=p.level?(p.level>=5?"Completado":("En curso ("+(p.lvl||"Nivel "+p.level)+")")):"No";
    return{
      id:"M-"+String(i+1).padStart(3,"0"),
      nombres:nom,
      apellidos:ape,
      nombre_completo:p.name||"",
      cedula:ced,
      telefono:p.tel||"",
      fecha_nacimiento:bday,
      direccion:"",
      estado:p.stage==="Visitante"?"Por confirmar":"Miembro activo",
      rol:p.stage||"Miembro",
      fecha_ingreso:(p.created_at||"").slice(0,10),
      bautizado:p.bap?"Sí":"No",
      discipulado:discStr,
      observaciones:p.note||"",
      fuente_cedula:ced?"App ICCVGD":""
    };
  });

  var asisRows=AG.filter(function(g){
    return g.event==="Culto dominical"&&String(g.event_date||"").slice(0,7)===targetYm;
  }).sort(function(a,b){return String(a.event_date).localeCompare(String(b.event_date))}).map(function(g){
    var tot=gtt(g);
    return{
      fecha:fd(g.event_date),
      iso_date:g.event_date,
      mes:mesNombre,
      anio:Number(yr),
      asistencia_total:tot,
      ancianos:g.ancianos||0,
      damas:g.damas||0,
      caballeros:g.caballeros||0,
      jovenes:g.jovenes||0,
      ninos:g.ninos||0,
      visitantes:g.visitantes||0,
      diezmadores:g.diezmadores||0,
      suma_grupos:tot,
      diferencia:0,
      observaciones:g.notes||""
    };
  });

  var mFin=(FN||[]).filter(function(f){return String(f.entry_date||"").slice(0,7)===targetYm});
  var byDateFin={};
  mFin.forEach(function(f){
    var dt=f.entry_date||targetYm+"-01";
    if(!byDateFin[dt])byDateFin[dt]={iso_date:dt,fecha:fd(dt),mes:mesNombre,anio:Number(yr),diezmos:0,ofrendas:0,otros_ingresos:0,arriendo:0,servicios:0,aseo:0,refrigerio:0,diezmo_enviado:0,otros_gastos:0,notas:[]};
    var row=byDateFin[dt];
    var catName=(fcat(f).name||"").toLowerCase();
    var amt=Number(f.amount)||0;
    if(f.type==="income"){
      if(catName.indexOf("diezmo")>-1)row.diezmos+=amt;
      else if(catName.indexOf("ofrenda")>-1)row.ofrendas+=amt;
      else row.otros_ingresos+=amt;
    }else{
      if(catName.indexOf("arriendo")>-1)row.arriendo+=amt;
      else if(catName.indexOf("servicio")>-1)row.servicios+=amt;
      else if(catName.indexOf("aseo")>-1)row.aseo+=amt;
      else if(catName.indexOf("refrigerio")>-1)row.refrigerio+=amt;
      else if(catName.indexOf("diezmo")>-1)row.diezmo_enviado+=amt;
      else row.otros_gastos+=amt;
    }
    var cln=fdescClean(f);
    if(cln)row.notas.push(cln);
  });
  var finSemanalesRows=Object.keys(byDateFin).sort().map(function(dt){
    var r=byDateFin[dt];
    var totIng=r.diezmos+r.ofrendas+r.otros_ingresos;
    var totGas=r.arriendo+r.servicios+r.aseo+r.refrigerio+r.diezmo_enviado+r.otros_gastos;
    return{
      fecha:r.fecha,iso_date:r.iso_date,mes:r.mes,anio:r.anio,
      diezmos:r.diezmos,ofrendas:r.ofrendas,otros_ingresos:r.otros_ingresos,total_ingresos:totIng,
      arriendo:r.arriendo,servicios:r.servicios,aseo:r.aseo,refrigerio:r.refrigerio,
      diezmo_enviado:r.diezmo_enviado,otros_gastos:r.otros_gastos,total_gastos:totGas,
      saldo_semana:totIng-totGas,detalle:r.notas.join(" · ")
    };
  });

  var diezmosIndiv=getTitheEntriesForMonth(targetYm).map(function(t){
    return{
      mes:mesNombre+" "+yr,
      nombre:t.name,
      cedula:t.cedula||"",
      monto:Number(t.amount)||0,
      observaciones:t.note||""
    };
  });

  var totMiembros=P.filter(function(p){return p.stage!=="Visitante"}).length;
  var visitasCount=P.filter(function(p){return p.stage==="Visitante"}).length;
  var lideresCount=P.filter(function(p){return p.stage==="Líder"||p.stage==="Discipulador"}).length;
  var bapMes=P.filter(function(p){return p.bap&&String(p.updated_at||p.created_at||"").slice(0,7)===targetYm}).length;
  var gg=gcu(targetYm);
  var promED=gg.sessions?Math.round(gg.total/gg.sessions):0;
  var promNinosED=gg.sessions?Math.round(gg.ninos/gg.sessions):0;
  var promAdultED=Math.max(0,promED-promNinosED);
  var cellSess=AG.filter(function(g){return String(g.event||"").indexOf("Célula")===0&&String(g.event_date||"").slice(0,7)===targetYm});
  var promNinosGF=cellSess.length?Math.round(cellSess.reduce(function(s,g){return s+(g.ninos||0)},0)/cellSess.length):0;
  var promAdultGF=cellSess.length?Math.round(cellSess.reduce(function(s,g){return s+cellAdultsCount(g)},0)/cellSess.length):0;

  var sumDiezmos=finSemanalesRows.reduce(function(s,r){return s+r.diezmos},0);
  var sumOfrendas=finSemanalesRows.reduce(function(s,r){return s+r.ofrendas},0);
  var sumOtrosIng=finSemanalesRows.reduce(function(s,r){return s+r.otros_ingresos},0);
  var totIngMes=sumDiezmos+sumOfrendas+sumOtrosIng;
  var totGasMes=finSemanalesRows.reduce(function(s,r){return s+r.total_gastos},0);

  return{
    source:"ICCVGD_APP",
    exported_at:new Date().toISOString(),
    target_month:targetYm,
    mes:mesNombre,
    anio:Number(yr),
    clave:clave,
    informe:{
      lideres:lideresCount,
      visitas:visitasCount,
      miembrosAnterior:Math.max(0,totMiembros-bapMes),
      bautismos:bapMes,
      totalMiembros:totMiembros,
      promAdultED:promAdultED,
      promNinosED:promNinosED,
      totED:promED,
      numGF:CE.length||2,
      promAdultGF:promAdultGF,
      promNinosGF:promNinosGF,
      totGF:promAdultGF+promNinosGF,
      caballeros:gg.caballeros||0,
      damas:gg.damas||0,
      jovenes:gg.jovenes||0,
      ninos:gg.ninos||0,
      terceraEdad:gg.ancianos||0,
      totalPoblacion:(gg.caballeros||0)+(gg.damas||0)+(gg.jovenes||0)+(gg.ninos||0)+(gg.ancianos||0),
      diezmos:sumDiezmos,
      ofrendas:sumOfrendas,
      otrosIng:sumOtrosIng,
      totIng:totIngMes,
      totGas:totGasMes,
      saldo:totIngMes-totGasMes
    },
    miembros:miembrosRows,
    asistencia_semanal:asisRows,
    finanzas_semanales:finSemanalesRows,
    diezmos:diezmosIndiv
  };
}
function saveSheetsSyncUrl(){
  var el=$("sync_url_in");
  var val=el?el.value.trim():"";
  S.sync_url=val;
  safeSet("iccvgd_sheets_sync_url",val);
  toast(val?"✅ URL de Google Apps Script guardada":"URL eliminada");
  draw();
}
function downloadSheetsCSVBundle(ym){
  var p=buildIglesiaRegistroPayload(ym);
  var q=function(s){return'"'+String(s==null?"":s).replace(/"/g,'""')+'"'};
  var out=[];
  out.push("=== HOJA: FINANZAS SEMANALES ("+p.mes+" "+p.anio+") ===");
  out.push("Fecha (domingo),Mes,Año,Diezmos,Ofrendas,Otros ingresos,Total ingresos,Arriendo,Servicios,Aseo,Refrigerio,Diezmo enviado,Otros gastos,Total gastos,Saldo de la semana,Detalle / observaciones");
  p.finanzas_semanales.forEach(function(r){
    out.push([q(r.fecha),q(r.mes),r.anio,r.diezmos,r.ofrendas,r.otros_ingresos,r.total_ingresos,r.arriendo,r.servicios,r.aseo,r.refrigerio,r.diezmo_enviado,r.otros_gastos,r.total_gastos,r.saldo_semana,q(r.detalle)].join(","));
  });
  out.push("\n=== HOJA: DIEZMOS ("+p.mes+" "+p.anio+") ===");
  out.push("Mes,Nombre (elegir de la lista),Cédula (automática),Diezmo ($),Observaciones");
  p.diezmos.forEach(function(r){
    out.push([q(r.mes),q(r.nombre),q(r.cedula),r.monto,q(r.observaciones)].join(","));
  });
  out.push("\n=== HOJA: ASISTENCIA SEMANAL ("+p.mes+" "+p.anio+") ===");
  out.push("Fecha (domingo),Mes,Año,Asistencia total (anotada),Ancianos,Damas,Caballeros,Jóvenes,Niños,Suma de grupos,Diferencia,Observaciones");
  p.asistencia_semanal.forEach(function(r){
    out.push([q(r.fecha),q(r.mes),r.anio,r.asistencia_total,r.ancianos,r.damas,r.caballeros,r.jovenes,r.ninos,r.suma_grupos,r.diferencia,q(r.observaciones)].join(","));
  });
  out.push("\n=== HOJA: MIEMBROS ===");
  out.push("ID,Nombres,Apellidos,Nombre completo,Cédula,Teléfono,Fecha de nacimiento,Dirección,Estado,Rol,Fecha de ingreso,¿Bautizado?,Discipulado,Observaciones,Fuente de la cédula");
  p.miembros.forEach(function(r){
    out.push([q(r.id),q(r.nombres),q(r.apellidos),q(r.nombre_completo),q(r.cedula),q(r.telefono),q(r.fecha_nacimiento),q(r.direccion),q(r.estado),q(r.rol),q(r.fecha_ingreso),q(r.bautizado),q(r.discipulado),q(r.observaciones),q(r.fuente_cedula)].join(","));
  });
  var a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob(["\ufeff"+out.join("\n")],{type:"text/csv;charset=utf-8"}));
  a.download="Iglesia_Registro_Sync_"+p.mes+"_"+p.anio+".csv";
  a.click();
  toast("📥 CSV compatible con Iglesia_Registro general descargado");
}
async function pushToIglesiaRegistro(){
  var url=(S.sync_url||"").trim();
  if(!url){toast("Pega primero la URL del Web App de Google Apps Script");return}
  S.sync_busy=true;S.sync_log="Enviando datos de "+MS[Number(S.sync_month.slice(5,7))-1]+" a Iglesia_Registro general...";draw();
  try{
    var payload=buildIglesiaRegistroPayload(S.sync_month);
    var res=await fetch(url,{
      method:"POST",
      headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify({action:"push",data:payload})
    });
    var txt=await res.text();
    var json={};
    try{json=JSON.parse(txt);}catch(e){json={ok:res.ok,message:txt.slice(0,180)};}
    S.sync_busy=false;
    if(json.ok!==false){
      S.sync_log="✅ Sincronización enviada con éxito ("+new Date().toLocaleTimeString("es-CO")+"): "
        +payload.finanzas_semanales.length+" filas en Finanzas semanales, "
        +payload.diezmos.length+" en Diezmos, "
        +payload.asistencia_semanal.length+" en Asistencia semanal y "
        +payload.miembros.length+" en Miembros.";
      toast("✅ Sincronizado con Iglesia_Registro general");
    }else{
      S.sync_log="⚠️ Respuesta del libro: "+(json.error||json.message||"Verifica permisos del Apps Script");
    }
  }catch(err){
    S.sync_busy=false;
    S.sync_log="⚠️ Error de red al conectar con Google Sheets: "+(err.message||String(err));
  }
  draw();
}
async function pullFromIglesiaRegistro(){
  var url=(S.sync_url||"").trim();
  if(!url){toast("Pega primero la URL del Web App de Google Apps Script");return}
  S.sync_busy=true;S.sync_log="Consultando datos desde Iglesia_Registro general...";draw();
  try{
    var sep=url.indexOf("?")>-1?"&":"?";
    var res=await fetch(url+sep+"action=pull&month="+encodeURIComponent(S.sync_month));
    var data=await res.json();
    var importedMembers=0,importedTithes=0,importedAsis=0;

    if(Array.isArray(data.miembros)){
      var cMap=lget("member_cedulas",{});
      var bMap=lget("member_birthdays",{});
      for(var i=0;i<data.miembros.length;i++){
        var m=data.miembros[i];
        var fullName=String(m.nombre_completo||((m.nombres||"")+" "+(m.apellidos||""))).trim();
        if(!fullName)continue;
        var existing=P.filter(function(x){return normPersonName(x.name)===normPersonName(fullName)})[0];
        if(existing){
          if(m.cedula)cMap[existing.id]=String(m.cedula).trim();
          if(m.fecha_nacimiento)bMap[existing.id]=String(m.fecha_nacimiento).slice(0,10);
          if((m.telefono&&!existing.tel)||(m.bautizado==="Sí"&&!existing.bap)){
            var upd={};
            if(m.telefono&&!existing.tel)upd.tel=String(m.telefono);
            if(m.bautizado==="Sí"&&!existing.bap)upd.bap=true;
            await SB.from("people").update(upd).eq("id",existing.id);
          }
          importedMembers++;
        }else if(isPastor()){
          var ins=await SB.from("people").insert({
            name:fullName,
            tel:String(m.telefono||""),
            stage:(m.rol&&ST.indexOf(m.rol)>-1)?m.rol:"Miembro",
            bap:m.bautizado==="Sí",
            note:String(m.observaciones||"")
          }).select().single();
          if(!ins.error&&ins.data){
            if(m.cedula)cMap[ins.data.id]=String(m.cedula).trim();
            if(m.fecha_nacimiento)bMap[ins.data.id]=String(m.fecha_nacimiento).slice(0,10);
            importedMembers++;
          }
        }
      }
      lset("member_cedulas",cMap);
      lset("member_birthdays",bMap);
    }

    if(Array.isArray(data.diezmos)&&data.diezmos.length){
      var tMap=lget("tithe_details_by_month",{});
      tMap[S.sync_month]=data.diezmos.map(function(d,idx){
        return{
          id:"gs_"+Date.now()+"_"+idx,
          name:String(d.nombre||""),
          cedula:String(d.cedula||""),
          amount:Number(d.monto)||0,
          note:String(d.observaciones||"Importado de Iglesia_Registro")
        };
      });
      lset("tithe_details_by_month",tMap);
      importedTithes=data.diezmos.length;
    }

    if(Array.isArray(data.asistencia_semanal)&&data.asistencia_semanal.length){
      for(var j=0;j<data.asistencia_semanal.length;j++){
        var a=data.asistencia_semanal[j];
        if(!a.iso_date)continue;
        await SB.from("attendance_general").upsert({
          event_date:a.iso_date,
          event:"Culto dominical",
          ancianos:Number(a.ancianos)||0,
          damas:Number(a.damas)||0,
          caballeros:Number(a.caballeros)||0,
          jovenes:Number(a.jovenes)||0,
          ninos:Number(a.ninos)||0,
          visitantes:Number(a.visitantes)||0,
          notes:String(a.observaciones||"Sincronizado desde Iglesia_Registro")
        },{onConflict:"event_date,event"});
        importedAsis++;
      }
    }

    await load();
    S.sync_busy=false;
    S.sync_log="✅ Importación completada ("+new Date().toLocaleTimeString("es-CO")+"): "
      +importedMembers+" miembros/cédulas, "+importedTithes+" diezmos y "+importedAsis+" domingos de asistencia.";
    toast("✅ Datos importados desde Iglesia_Registro general");
  }catch(err){
    S.sync_busy=false;
    S.sync_log="⚠️ Error al leer desde Google Sheets: "+(err.message||String(err));
  }
  draw();
}
function renderIglesiaSyncModal(){
  if(!S.sync_modal)return"";
  var p=buildIglesiaRegistroPayload(S.sync_month);
  return'<div class="modal-bg" onclick="if(event.target===this){S.sync_modal=false;draw()}"><div class="modal-box">'
    +'<div style="display:flex;justify-content:space-between;align-items:center"><h3>🔄 Sincronizar con Registro de Iglesia</h3><button class="chip" onclick="S.sync_modal=false;draw()">✕ Cerrar</button></div>'
    +'<p class="note">Conecta la app directamente con tu libro <b>Iglesia_Registro general</b> en Google Drive (hojas <i>Finanzas semanales, Diezmos, Asistencia semanal, Miembros e Historial</i>).</p>'
    +'<label>📅 Mes a sincronizar</label><input type="month" value="'+esc(S.sync_month)+'" onchange="S.sync_month=this.value;draw()">'
    +'<div class="card t-azul" style="padding:12px;margin:10px 0">'
    +'<b>📦 Resumen listo para '+esc(p.mes)+' '+p.anio+':</b>'
    +'<p class="note" style="margin:4px 0">• <b>'+p.finanzas_semanales.length+'</b> filas en Finanzas semanales (Ingresos: '+FM(p.informe.totIng)+' · Egresos: '+FM(p.informe.totGas)+')<br>'
    +'• <b>'+p.diezmos.length+'</b> registros en Diezmos con cédula (Total: '+FM(p.informe.diezmos)+')<br>'
    +'• <b>'+p.asistencia_semanal.length+'</b> domingos en Asistencia semanal (Prom. E.D.: '+p.informe.totED+')<br>'
    +'• <b>'+p.miembros.length+'</b> personas en Miembros</p>'
    +'</div>'
    +'<label>🔗 URL del Web App (Google Apps Script)</label>'
    +'<div style="display:flex;gap:6px"><input id="sync_url_in" placeholder="https://script.google.com/macros/s/.../exec" value="'+esc(S.sync_url)+'"><button class="chip" onclick="saveSheetsSyncUrl()">Guardar</button></div>'
    +'<div class="grid2" style="margin-top:10px">'
    +'<button class="btn" style="margin:0;background:#2F9E5B" onclick="pushToIglesiaRegistro()"'+(S.sync_busy?' disabled':'')+'>⬆️ Enviar a Google Sheets</button>'
    +'<button class="btn alt" style="margin:0" onclick="pullFromIglesiaRegistro()"'+(S.sync_busy?' disabled':'')+'>⬇️ Traer de Google Sheets</button>'
    +'</div>'
    +(S.sync_log?'<div class="alert" style="margin-top:10px">'+esc(S.sync_log)+'</div>':'')
    +'<hr style="border:0;border-top:1px solid var(--line);margin:14px 0">'
    +'<button class="btn alt sm" style="margin:0" onclick="downloadSheetsCSVBundle(S.sync_month)">📥 Descargar CSV listo para Iglesia_Registro general</button>'
    +'<details style="margin-top:10px"><summary>📘 ¿Cómo activar la URL automática en 1 minuto?</summary>'
    +'<p class="note">1. Abre <b>Iglesia_Registro general</b> en Google Drive.<br>2. Ve a <b>Extensiones → Apps Script</b>.<br>3. Pega el archivo <code>AppsScript_Iglesia_Registro.gs</code> incluido en tu paquete ZIP.<br>4. Haz clic en <b>Implementar → Nueva implementación → Aplicación web</b> (Acceso: <i>Cualquier persona</i>) y pega aquí la URL generada.</p>'
    +'</details>'
    +'</div></div>';
}
