// ============================================================
// MÓDULO: DISCIPULADO: lecciones, autoexámenes, insignias, tablero y editor de lecciones
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================


// ===== TABLERO TIPO TRELLO POR NIVELES 1, 2 Y 3 (TODAS LAS LECCIONES CON COLOR + INSIGNIAS + TARJETAS DE LUJO) =====
var LV=["Nivel 1 · Básico","Nivel 2 · Intermedio","Nivel 3 · Avanzado","Nivel 4 · Ministerio","Sirviendo en la iglesia"],MX={1:8,2:12,3:12,4:12,5:12},SC={al_dia:["#2F9E5B","Al día"],atrasado:["#E07B12","Atrasado"],llamada:["#D6336C","Llamar o visitar"],listo:["#1565C0","Listo para subir"]},SO=["listo","al_dia"];
var RT={
  pastor:["ini","reg","asis","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos","fin","equipo"],
  tesorero:["ini","reg","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  lider_alabanza:["ini","reg","asis","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  asistencia_alabanza:["ini","reg","asis","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  lider_servidores:["ini","reg","asis","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  lider_celula:["ini","reg","asis","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  asistente_lider:["ini","reg","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  lider:["ini","reg","asis","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  coordinador:["ini","reg","asis","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  discipulador:["ini","reg","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  servidor:["ini","reg","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  miembro:["ini","reg","alabanza","retiro","panel","cel","tabl","inf","rend","com","retos"],
  discipulo:["ini","reg","alabanza","retiro","panel","cel","inf","rend","com","retos"]
};
var CC="57",MSG={llamada:"Hola {n}, soy de la iglesia. Pensé en ti y quería saber cómo estás. ¿Puedo orar por ti o visitarte esta semana?",atrasado:"Hola {n}, ¿cómo estás? Noté que tu paso del discipulado se quedó atrás. ¿Cómo te puedo ayudar para ponerte al día? Estoy contigo.",listo:"¡Felicitaciones, {n}! Terminaste tu nivel y estás listo para el siguiente. ¿Hablamos esta semana para continuar?",al_dia:"Hola {n}, ¡sigue adelante! Estoy orando por ti. ¿Cómo vas con tu paso de esta semana?",falta:"Hola {n}, te extrañamos en la reunión. Pensé en ti y quería saber cómo estás.",cumple:"¡Feliz cumpleaños, {n}! 🎂🎉 Dios te bendiga abundantemente en este nuevo año de vida. De parte de tu familia de Iglesia ICCVGD."};
function wab(p,k){var d=String(p.tel||"").replace(/\D/g,"");if(d.length===10)d=CC+d;var u="https://wa.me/"+(d.length>=11?d:"")+"?text="+encodeURIComponent(MSG[k||"al_dia"].replace("{n}",p.name.split(" ")[0]));
return'<a class="btn sm" style="display:block;text-align:center;text-decoration:none;background:#25D366" href="'+u+'" target="_blank" rel="noopener">💬 Escribir por WhatsApp</a>'}

// ===== GESTIÓN DE INSIGNIAS ASIGNADAS POR PASTOR, LÍDERES Y DISCIPULADORES =====
var INSIGNIAS_POR_NIVEL={
  1:[
    "📖 Gusto por la lectura de la Biblia",
    "🙏 Hábito de oración diaria",
    "🌱 Nueva Creación en Cristo",
    "⛪ Compromiso con la congregación",
    "💬 Comparte su fe con alegría",
    "🛡️ Escudo de la Fe · Nivel 1"
  ],
  2:[
    "🔥 Sensibilidad y guía del Espíritu",
    "🕊️ Dominio propio y victoria sobre la carne",
    "🤝 Espíritu de servicio en el cuerpo",
    "📚 Meditación profunda de la Palabra",
    "💛 Amor y reconciliación fraternal",
    "🏆 Identidad Firme · Nivel 2"
  ],
  3:[
    "🧭 Corazón de cuidado y pastoreo",
    "🎓 Capacidad para enseñar y discipular",
    "🏡 Anfitrión / Líder de célula en formación",
    "⚖️ Discernimiento bíblico y madurez",
    "🌍 Pasión por la misión y multiplicación",
    "👑 Siervo Multiplicador · Nivel 3"
  ],
  4:[
    "🔥 Liderazgo ministerial consolidado",
    "🤝 Mentor de nuevos líderes"
  ],
  5:[
    "⛪ Columna de servicio en la iglesia"
  ]
};
var INSIGNIAS_CATALOGO=[].concat(
  INSIGNIAS_POR_NIVEL[1],
  INSIGNIAS_POR_NIVEL[2],
  INSIGNIAS_POR_NIVEL[3],
  INSIGNIAS_POR_NIVEL[4],
  INSIGNIAS_POR_NIVEL[5]
);
function getBadgesForLevel(lv){
  return INSIGNIAS_POR_NIVEL[lv]||INSIGNIAS_CATALOGO;
}
function getDiscipleBadges(personId){
  var map=lget("disciple_badges",{});
  return Array.isArray(map[personId])?map[personId]:[];
}
function toggleDiscipleBadge(personId,badgeLabel){
  var p=P.filter(function(x){return x.id===personId})[0];
  if(!p||!canMove(p)){toast("No tienes permiso para asignar insignias a este discípulo");return}
  var map=lget("disciple_badges",{});
  var list=Array.isArray(map[personId])?map[personId].slice():[];
  var idx=list.indexOf(badgeLabel);
  if(idx>-1){list.splice(idx,1);toast("Insignia retirada");}
  else{list.push(badgeLabel);toast("🏅 Insignia asignada: "+badgeLabel);}
  if(list.length)map[personId]=list;else delete map[personId];
  lset("disciple_badges",map);
  draw();
}
function addCustomDiscipleBadge(personId){
  var p=P.filter(function(x){return x.id===personId})[0];
  if(!p||!canMove(p)){toast("No tienes permiso para asignar insignias");return}
  var el=$("custom_badge_"+personId);
  var val=el?el.value.trim():"";
  if(!val){toast("Escribe el nombre de la insignia");return}
  var label=(/^[^\w\s]/.test(val)?"":"🏅 ")+val;
  var map=lget("disciple_badges",{});
  var list=Array.isArray(map[personId])?map[personId].slice():[];
  if(list.indexOf(label)<0)list.push(label);
  map[personId]=list;
  lset("disciple_badges",map);
  toast("🏅 Insignia asignada");
  draw();
}

// ===== TARJETAS DE LUJO: PROPÓSITO DEL DISCIPULADO Y RESÚMENES POR NIVEL =====
var DEFAULT_LUXURY_CARDS={
  proposito:"Formar discípulos arraigados en su identidad como nueva creación en Cristo, que caminan guiados por el Espíritu Santo y sirven con amor en la unidad del cuerpo.",
  cita:"«Por tanto, id, y haced discípulos a todas las naciones... enseñándoles que guarden todas las cosas que os he mandado.» — Mateo 28:19-20",
  nv1:"Cimentar al nuevo creyente en la seguridad de salvación, la nueva vida en Cristo, la oración diaria, la lectura bíblica y la comunión en el cuerpo.",
  nv2:"Profundizar en la vida guiada por el Espíritu Santo, el carácter de Cristo, el discernimiento espiritual y la victoria cotidiana sobre la carne.",
  nv3:"Capacitar siervos y multiplicadores listos para acompañar a otros, liderar células de cuidado y edificar la iglesia con madurez doctrinal."
};
function getLuxuryCards(){
  var saved=lget("discipulado_luxury_cards",null);
  return Object.assign({},DEFAULT_LUXURY_CARDS,saved||{});
}
function saveLuxuryCards(){
  var cur=getLuxuryCards();
  cur.proposito=($("lx_prop")?$("lx_prop").value.trim():"")||DEFAULT_LUXURY_CARDS.proposito;
  cur.cita=($("lx_cita")?$("lx_cita").value.trim():"")||DEFAULT_LUXURY_CARDS.cita;
  cur.nv1=($("lx_nv1")?$("lx_nv1").value.trim():"")||DEFAULT_LUXURY_CARDS.nv1;
  cur.nv2=($("lx_nv2")?$("lx_nv2").value.trim():"")||DEFAULT_LUXURY_CARDS.nv2;
  cur.nv3=($("lx_nv3")?$("lx_nv3").value.trim():"")||DEFAULT_LUXURY_CARDS.nv3;
  lset("discipulado_luxury_cards",cur);
  S.lux_edit=false;
  toast("✨ Tarjetas de lujo actualizadas");
  draw();
}
function renderLuxuryCardsSection(allB){
  var lx=getLuxuryCards();
  var c1=allB.filter(function(p){return p.level===1}).length;
  var c2=allB.filter(function(p){return p.level===2}).length;
  var c3=allB.filter(function(p){return p.level===3}).length;
  var canEditLux=isPastor()||isDiscipulador()||isCellLeaderOrAsst();

  var inner='<div class="lux-grid">';
  inner+='<div class="lux-card purp">'
    +'<div class="lux-hdr"><span class="lux-kicker">✨ Propósito del Discipulado</span><span style="font-size:24px">👑</span></div>'
    +'<h3 style="font-size:21px;margin-bottom:6px">Formando vidas a la estatura de Cristo</h3>'
    +'<p style="margin:0;font-size:17px;line-height:1.55">'+fmtLines(lx.proposito)+'</p>'
    +'<div class="lux-verse">'+esc(lx.cita)+'</div>'
    +'</div>';

  inner+='<div class="lux-card lv1">'
    +'<div class="lux-hdr"><span class="lux-kicker">📘 Nivel 1 · Básico (8 lecciones)</span><span class="pill" style="background:#1565C0">'+c1+' discípulos</span></div>'
    +'<h3 style="font-size:20px;margin-bottom:4px">Fundamento y Nueva Identidad</h3>'
    +'<p style="margin:0;font-size:16px;line-height:1.5">'+fmtLines(lx.nv1)+'</p>'
    +'</div>';

  inner+='<div class="lux-card lv2">'
    +'<div class="lux-hdr"><span class="lux-kicker">📗 Nivel 2 · Intermedio (12 lecciones)</span><span class="pill" style="background:#2F9E5B">'+c2+' discípulos</span></div>'
    +'<h3 style="font-size:20px;margin-bottom:4px">Crecimiento y Vida en el Espíritu</h3>'
    +'<p style="margin:0;font-size:16px;line-height:1.5">'+fmtLines(lx.nv2)+'</p>'
    +'</div>';

  inner+='<div class="lux-card lv3">'
    +'<div class="lux-hdr"><span class="lux-kicker">📙 Nivel 3 · Avanzado (12 lecciones)</span><span class="pill" style="background:#8E4FC7">'+c3+' discípulos</span></div>'
    +'<h3 style="font-size:20px;margin-bottom:4px">Servicio, Liderazgo y Multiplicación</h3>'
    +'<p style="margin:0;font-size:16px;line-height:1.5">'+fmtLines(lx.nv3)+'</p>'
    +'</div>';
  inner+='</div>';

  if(canEditLux){
    if(!S.lux_edit){
      inner+='<button class="btn alt sm" onclick="S.lux_edit=true;draw()">✍️ Editar contenido de tarjetas de lujo</button>';
    }else{
      inner+='<div class="card" style="border:2px solid #D4AF37">'
        +'<h3>✍️ Editar Tarjetas de Lujo</h3>'
        +'<label>Propósito general del discipulado</label><textarea id="lx_prop" rows="3">'+esc(lx.proposito)+'</textarea>'
        +'<label>Versículo lema</label><input id="lx_cita" value="'+esc(lx.cita)+'">'
        +'<label>Resumen Nivel 1 · Básico</label><textarea id="lx_nv1" rows="2">'+esc(lx.nv1)+'</textarea>'
        +'<label>Resumen Nivel 2 · Intermedio</label><textarea id="lx_nv2" rows="2">'+esc(lx.nv2)+'</textarea>'
        +'<label>Resumen Nivel 3 · Avanzado</label><textarea id="lx_nv3" rows="2">'+esc(lx.nv3)+'</textarea>'
        +'<div class="grid2"><button class="btn" style="margin:0" onclick="saveLuxuryCards()">💾 Guardar</button><button class="btn alt" style="margin:0" onclick="S.lux_edit=false;draw()">Cancelar</button></div>'
        +'</div>';
    }
  }
  return '<div class="card" style="border:2px solid #D4AF37;margin:8px 0 12px">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">'
    +'<b style="font-size:17px">👑 Tarjetas de Lujo · Propósito y Resúmenes de Nivel</b>'
    +'<button class="chip" style="padding:5px 11px;font-size:14px" onclick="S.tbl_lux_open=false;draw()">▲ Ocultar</button>'
    +'</div>'+inner+'</div>';
}

// ===== GESTIÓN DE MÚLTIPLES DISCIPULADORES POR DISCÍPULO =====
function getDiscipleDisciplers(p){
  var map=lget("disciple_disciplers",{});
  var ids=[];
  if(Array.isArray(p.discipler_ids)&&p.discipler_ids.length)ids=p.discipler_ids.slice();
  else if(Array.isArray(map[p.id])&&map[p.id].length)ids=map[p.id].slice();
  else if(p.discipler_id)ids=[p.discipler_id];
  if(p.discipler_id&&ids.indexOf(p.discipler_id)<0)ids.unshift(p.discipler_id);
  return ids;
}
function getDisciplerNames(p){
  var ids=getDiscipleDisciplers(p);
  var names=[];
  ids.forEach(function(id){
    var q=EQ.filter(function(x){return x.id===id})[0];
    if(q&&q.name)names.push(q.name);
    else if(U&&id===U.id&&ME&&ME.name)names.push(ME.name);
  });
  if(!names.length&&p.discipler_name)names.push(p.discipler_name);
  return names;
}
function canMove(p){
  if(isPastor())return true;
  if(isCellLeaderOrAsst()&&p.cell===ME.cell)return true;
  if(isDiscipulador()){
    var dIds=getDiscipleDisciplers(p);
    if(p.discipler_id===U.id||dIds.indexOf(U.id)>-1)return true;
  }
  return false;
}

function buildDiscipleCodeMap(boardList){
  var sorted=boardList.slice().sort(function(a,b){return(a.id||0)-(b.id||0)});
  var map={};
  sorted.forEach(function(p,idx){
    var letterIdx=Math.floor(idx/9);
    var letter=String.fromCharCode(65+(letterIdx%26));
    var num=(idx%9)+1;
    map[p.id]=letter+String(num);
  });
  return map;
}

async function quickMoveDisciple(personId,deltaStep,deltaLvl){
  var p=P.filter(function(x){return x.id===personId})[0];
  if(!p||!canMove(p)){toast("No tienes permiso para mover esta ficha");return}
  var curLv=p.level||1;
  var curSt=p.step||1;
  var newLv=curLv;
  var newSt=curSt;
  var newStatus=p.status||"al_dia";

  if(deltaLvl!==0){
    newLv=Math.min(5,Math.max(1,curLv+deltaLvl));
    newSt=1;
    newStatus="al_dia";
  }else if(deltaStep!==0){
    var maxSt=MX[curLv]||12;
    newSt=curSt+deltaStep;
    if(newSt>maxSt){
      if(curLv<5){newLv=curLv+1;newSt=1;newStatus="al_dia";}
      else{newSt=maxSt;}
    }else if(newSt<1){
      if(curLv>1){newLv=curLv-1;newSt=MX[newLv]||8;}
      else{newSt=1;}
    }
  }
  var newLvlStr=newLv<5?("Nivel "+newLv+" · Paso "+newSt):"Sirviendo en la iglesia";
  var r=isDiscipulador()&&!isPastor()&&!isCellLeaderOrAsst()
    ?await SB.rpc("move_disciple",{p_id:p.id,p_level:newLv,p_step:newSt,p_status:newStatus,p_companion:p.companion||"",p_started:p.started||null,p_lvl:newLvlStr})
    :await SB.from("people").update({level:newLv,step:newSt,status:newStatus,lvl:newLvlStr}).eq("id",p.id);
  if(r.error){toast("No se pudo mover: "+r.error.message);return}
  await load();
  toast("Ficha movida a "+newLvlStr);
  draw();
}

function renderDiscipleCardInBoard(p,tc,st,cid,sStyle,codeMap){
  var stCol=(p.status==="listo")?"#1565C0":"#2F9E5B";
  var stLbl=(p.status==="listo")?"Listo para subir":"Al día";
  var movable=canMove(p);
  var pct=Math.min(100,Math.round(((p.step||1)/tc.maxSt)*100));
  var discNames=getDisciplerNames(p);
  var badges=getDiscipleBadges(p.id);

  var card='<details class="disc-fold" style="border-color:'+sStyle.bd+'">';
  card+='<summary><span style="display:inline-flex;align-items:center;gap:8px;min-width:0"><span class="disc-id" style="background:'+sStyle.bd+'">'+esc(cid)+'</span><span style="font-size:16px;font-weight:700;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(movable?"★ ":"")+esc(p.name)+(badges.length?' 🏅'+badges.length:'')+'</span></span><span style="display:inline-flex;align-items:center;gap:6px;flex:none"><span style="width:10px;height:10px;border-radius:50%;background:'+stCol+';display:inline-block" title="'+stLbl+'"></span><span style="font-size:13px;color:var(--mute)">▼</span></span></summary>';
  card+='<div class="disc-body">';
  card+='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><span class="pill" style="background:'+stCol+';font-size:13px">'+stLbl+'</span><small class="note"><b>'+pct+'%</b> · Nivel '+tc.lv+' · Lección '+st+'</small></div>';
  card+='<div class="pbar" style="height:8px;margin:6px 0"><i style="width:'+pct+'%;background:'+sStyle.bd+'"></i></div>';
  card+='<p style="margin:4px 0"><b>🏘️ Célula:</b> '+esc(p.cell||"Sin célula")+'</p>';
  card+='<p style="margin:4px 0"><b>🎓 Discipulador(es):</b> '+(discNames.length?esc(discNames.join(", ")):"Sin asignar")+'</p>';
  if(p.companion)card+='<p style="margin:4px 0"><b>🤝 Compañero:</b> '+esc(p.companion)+'</p>';
  if(p.started)card+='<p style="margin:4px 0"><b>📅 Inicio:</b> '+fd(p.started)+'</p>';
  if(isPastor())card+='<p style="margin:4px 0"><b>🔗 Cuenta:</b> '+(p.user_id?'✅ vinculada':'⚠️ sin vincular')+' <button class="chip" onclick="S.link_modal='+p.id+';S.link_q=\'\';draw()">'+(p.user_id?'Cambiar':'Vincular')+'</button></p>';

  // Medallas e Insignias obtenidas en autoexámenes (si corresponde al usuario actual)
  var myRecForCard=findMyDiscipleRecord();
  if(myRecForCard&&myRecForCard.id===p.id){
    var earnedCardAll=getAllEarnedExamMedalsAndBadges();
    if(earnedCardAll.medals.length||earnedCardAll.badges.length){
      var medIconsB={"Diamante":"💎","Oro":"🥇","Plata":"🥈","Bronce":"🥉"};
      card+='<div style="margin:6px 0;padding:8px;border-radius:10px;background:linear-gradient(135deg,rgba(212,175,55,.15),rgba(21,101,192,.08));border:1px solid #D4AF37">';
      card+='<b style="font-size:14px">🏆 Medallas e Insignias de Autoexámenes</b><div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">';
      earnedCardAll.medals.forEach(function(m){
        card+='<span class="pill" style="background:#8A5A2B;font-size:12px">'+(medIconsB[m.medalla]||"🏅")+' '+esc(m.medalla)+' '+m.nota+'% ('+esc(m.normKey)+')</span>';
      });
      earnedCardAll.badges.forEach(function(b){
        card+='<span class="badge-chip" style="font-size:12px">'+(b.estrella?'⭐ ':'🏅 ')+esc(b.insignia)+' Nv.'+(b.nivel||1)+'</span>';
      });
      card+='</div></div>';
    }
  }
  // Insignias asignadas al discípulo
  card+='<div style="margin:6px 0;padding:8px;border-radius:10px;background:var(--bg);border:1px solid var(--line)">';
  card+='<b style="font-size:14px">🏅 Insignias obtenidas ('+badges.length+')</b>';
  if(badges.length){
    card+='<div style="margin-top:4px">'+badges.map(function(b){return'<span class="badge-chip">'+esc(b)+'</span>'}).join("")+'</div>';
  }else{
    card+='<p class="note" style="margin:3px 0 0;font-size:14px">Aún sin insignias asignadas.</p>';
  }
  if(movable){
    var lvBadges=getBadgesForLevel(tc.lv);
    var otherBadges=INSIGNIAS_CATALOGO.filter(function(bg){return lvBadges.indexOf(bg)<0});
    card+='<details style="margin:6px 0 0"><summary style="font-size:14px;color:var(--acc)">➕ Asignar / quitar insignias de identidad (Nivel '+tc.lv+')</summary>';
    card+='<small class="note" style="display:block;margin-top:4px;font-size:13px"><b>Identidades del Nivel '+tc.lv+' (puedes otorgar varias):</b></small>';
    card+='<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:5px">';
    lvBadges.forEach(function(bg){
      var has=badges.indexOf(bg)>-1;
      card+='<button type="button" class="chip" style="font-size:13px;padding:5px 9px;'+(has?'background:#D4AF37;border-color:#B2891E;color:#1F2430':'')+'" onclick="toggleDiscipleBadge('+p.id+',\''+esc(bg)+'\')">'+(has?'✓ ':'+ ')+esc(bg)+'</button>';
    });
    card+='</div>';
    card+='<details style="margin-top:6px"><summary style="font-size:13px;color:var(--mute)">Ver insignias de otros niveles ('+otherBadges.length+')</summary><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:5px">';
    otherBadges.forEach(function(bg){
      var has=badges.indexOf(bg)>-1;
      card+='<button type="button" class="chip" style="font-size:12px;padding:4px 8px;'+(has?'background:#D4AF37;border-color:#B2891E;color:#1F2430':'')+'" onclick="toggleDiscipleBadge('+p.id+',\''+esc(bg)+'\')">'+(has?'✓ ':'+ ')+esc(bg)+'</button>';
    });
    card+='</div></details>';
    card+='<div style="display:flex;gap:5px;margin-top:6px"><input id="custom_badge_'+p.id+'" placeholder="Nueva insignia de identidad..." style="font-size:14px;padding:7px 9px"><button type="button" class="chip" style="font-size:13px;padding:6px 10px" onclick="addCustomDiscipleBadge('+p.id+')">Agregar</button></div>';
    card+='</details>';
  }
  card+='</div>';

  if(movable){
    card+='<div class="disc-ctrl">';
    if(st>1||tc.lv>1)card+='<button onclick="quickMoveDisciple('+p.id+',-1,0)" title="Retroceder lección">⬅️ Lección</button>';
    card+='<button style="background:'+sStyle.bd+';color:#fff;border-color:'+sStyle.bd+'" onclick="quickMoveDisciple('+p.id+',1,0)" title="Avanzar siguiente lección">Lección ➡️</button>';
    if(tc.lv>1)card+='<button onclick="quickMoveDisciple('+p.id+',0,-1)" title="Bajar nivel">⬇️ Nivel '+(tc.lv-1)+'</button>';
    if(tc.lv<5)card+='<button style="background:#2F9E5B;color:#fff;border-color:#2F9E5B" onclick="quickMoveDisciple('+p.id+',0,1)" title="Subir de nivel">⬆️ Nivel '+(tc.lv+1)+'</button>';
    card+='</div>';
  }
  var syncedLessonObj=(tc.lv>=1&&tc.lv<=3)?levelLessons(tc.lv).filter(function(x){return !x.is_final&&x.step===st})[0]:null;
  if(syncedLessonObj){
    card+='<button class="btn sm" style="margin-top:8px;background:#00897B" onclick="S.dl_lv='+tc.lv+';S.dl_view=\'lessons\';S.dl_open='+syncedLessonObj.id+';S.dl_ans={};draw()">📖 Abrir Nivel '+tc.lv+' · Lección '+st+' en estudio</button>';
  }else if(tc.lv>=1&&tc.lv<=3){
    card+='<button class="btn sm" style="margin-top:8px;background:#00897B" onclick="S.dl_lv='+tc.lv+';S.dl_view=\'lessons\';S.dl_open=null;S.dl_ans={};draw()">📖 Ir a Lecciones de Nivel '+tc.lv+'</button>';
  }
  card+='<button class="btn alt sm" style="margin-top:8px" onclick="S.tb='+p.id+';draw()">⚙️ Editar nivel, lección, insignias y discipuladores</button>';
  card+='</div></details>';
  return card;
}

function tablero(){
  if(!canAccessLessonsAndExams()){
    return '<button class="btn alt no-print" style="margin:8px 0" onclick="switchTab(\'ini\')">← Volver a Inicio</button>'
      +'<div class="card t-ambar"><h3>🔒 Acceso restringido</h3><p class="note">Las lecciones de discipulado, los autoexámenes y el tablero están habilitados únicamente para el equipo autorizado (pastor, líderes y discipuladores).</p></div>';
  }
  if(S.dl_view==="editor"&&isPastor())return renderLessonEditor();
  if(S.dl_view==="lessons")return renderDiscipuladoHub(true);
  if(S.tb)return tform();

  var allB=P.filter(function(p){return p.level});
  var codeMap=buildDiscipleCodeMap(allB);
  var B=S.tb_disc_filter==="mios"?allB.filter(function(p){return canMove(p)}):allB;
  B=applyBoardFilters(B);
  var myCount=allB.filter(function(p){return canMove(p)}).length;
  var luxOpen=!!S.tbl_lux_open;

  var h=renderProgressSwitch("disc")+'<div class="card" style="padding:14px 16px;margin-bottom:8px"><h3>🗂️ Tablero de Discipulado (Niveles 1, 2 y 3)</h3><p class="note" style="margin:4px 0 0">Todas las lecciones de cada nivel aparecen en su columna con su color correspondiente.</p></div>';

  // Botón 2x2: Lecciones y Desplegable de Tarjetas de Lujo en la fila superior + filtros de discípulos en la fila inferior
  h+='<div class="ala-grid" style="margin:8px 0 12px">'
    +'<button class="ala-tile" style="min-height:108px;padding:14px 10px" onclick="S.dl_view=\'lessons\';S.dl_open=null;draw()">'
      +'<span class="ala-ico" style="background:#1565C0;width:44px;height:44px;font-size:22px">📖</span>'
      +'<div><span class="ala-lbl" style="font-size:16px">Lecciones</span><span class="ala-sub">Niveles 1, 2 y 3</span></div>'
    +'</button>'
    +'<button class="ala-tile" aria-selected="'+luxOpen+'" style="min-height:108px;padding:14px 10px" onclick="S.tbl_lux_open=!S.tbl_lux_open;draw()">'
      +'<span class="ala-count">'+(luxOpen?"▲":"▼")+'</span>'
      +'<span class="ala-ico" style="background:#D4AF37;width:44px;height:44px;font-size:22px">👑</span>'
      +'<div><span class="ala-lbl" style="font-size:16px">Tarjetas de Lujo</span><span class="ala-sub">'+(luxOpen?"Ocultar tarjetas":"Propósito y niveles")+'</span></div>'
    +'</button>'
    +'<button class="ala-tile" aria-selected="'+(S.tb_disc_filter==="todos")+'" style="min-height:96px;padding:12px 10px" onclick="S.tb_disc_filter=\'todos\';draw()">'
      +'<span class="ala-count">'+allB.length+'</span>'
      +'<span class="ala-ico" style="background:#2F9E5B;width:40px;height:40px;font-size:20px">👥</span>'
      +'<div><span class="ala-lbl" style="font-size:15px">Todos</span><span class="ala-sub">Congregación</span></div>'
    +'</button>'
    +'<button class="ala-tile" aria-selected="'+(S.tb_disc_filter==="mios")+'" style="min-height:96px;padding:12px 10px" onclick="S.tb_disc_filter=\'mios\';draw()">'
      +'<span class="ala-count">'+myCount+'</span>'
      +'<span class="ala-ico" style="background:#8E4FC7;width:40px;height:40px;font-size:20px">★</span>'
      +'<div><span class="ala-lbl" style="font-size:15px">Mis discípulos</span><span class="ala-sub">Asignados a mí</span></div>'
    +'</button>'
    +'</div>';

  h+=renderBoardFilterBar(allB,B.length);

  // Tarjetas de lujo desplegables (ocultas por defecto para dar protagonismo al tablero)
  if(luxOpen){
    h+=renderLuxuryCardsSection(allB);
  }

  // Indicadores limpios (sin atrasado ni visitar/llamar)
  var listoCnt=B.filter(function(p){return p.status==="listo"}).length;
  var alDiaCnt=B.filter(function(p){return p.status!=="listo"}).length;
  h+='<div class="stats"><div class="stat" style="background:#1565C0"><b>'+listoCnt+'</b>Listo para subir</div><div class="stat" style="background:#2F9E5B"><b>'+alDiaCnt+'</b>Al día</div></div>';

  // PALETA DE COLORES POR NÚMERO DE LECCIÓN DENTRO DE LA COLUMNA
  var STEP_PALETTE=[
    {bg:"rgba(21,101,192,.11)",bd:"#1565C0"},
    {bg:"rgba(0,137,123,.12)",bd:"#00897B"},
    {bg:"rgba(47,158,91,.12)",bd:"#2F9E5B"},
    {bg:"rgba(142,79,199,.12)",bd:"#8E4FC7"},
    {bg:"rgba(224,123,18,.13)",bd:"#E07B12"},
    {bg:"rgba(214,51,108,.12)",bd:"#D6336C"},
    {bg:"rgba(2,136,209,.12)",bd:"#0288D1"},
    {bg:"rgba(104,159,56,.13)",bd:"#689F38"},
    {bg:"rgba(194,24,91,.12)",bd:"#C2185B"},
    {bg:"rgba(81,45,168,.12)",bd:"#512DA8"},
    {bg:"rgba(230,81,0,.12)",bd:"#E65100"},
    {bg:"rgba(0,105,92,.13)",bd:"#00695C"}
  ];

  // TABLERO TIPO TRELLO: COLUMNAS PARA NIVEL 1, NIVEL 2 Y NIVEL 3 CON TODAS LAS LECCIONES VISIBLES
  var trelloCols=[
    {lv:1,title:"📘 Nivel 1 · Básico",maxSt:8,col:"#1565C0"},
    {lv:2,title:"📗 Nivel 2 · Intermedio",maxSt:12,col:"#2F9E5B"},
    {lv:3,title:"📙 Nivel 3 · Avanzado",maxSt:12,col:"#8E4FC7"}
  ];

  var dbLessonsByLv={1:{},2:{},3:{}};
  DL.forEach(function(dl){
    if(dl.level>=1&&dl.level<=3&&!dl.is_final&&dl.step>=1){
      dbLessonsByLv[dl.level][dl.step]=dl.title;
    }
  });

  h+='<div class="trello-board">';
  trelloCols.forEach(function(tc){
    var inLvl=B.filter(function(p){return p.level===tc.lv}).sort(function(a,b){return(a.step||1)-(b.step||1)});
    h+='<div class="trello-col">';
    h+='<div class="trello-col-hdr" style="background:'+tc.col+'"><span>'+tc.title+'</span><span class="pill" style="background:rgba(255,255,255,.25)">'+inLvl.length+'</span></div>';

    // Renderizar TODAS las lecciones del nivel (1..maxSt) cada una en su celda/tarjeta con su color
    for(var st=1;st<=tc.maxSt;st++){
      var grp=inLvl.filter(function(p){return(p.step||1)===st});
      var sStyle=STEP_PALETTE[(st-1)%STEP_PALETTE.length];
      var lTitle=dbLessonsByLv[tc.lv]&&dbLessonsByLv[tc.lv][st]?(" · "+esc(dbLessonsByLv[tc.lv][st])):"";
      h+='<div class="trello-step-box" style="background:'+sStyle.bg+';border-color:'+sStyle.bd+';border-left:6px solid '+sStyle.bd+'">';
      h+='<div class="trello-step-hdr" style="color:'+sStyle.bd+';border-bottom-color:'+sStyle.bd+'"><span>📖 Lección '+st+' de '+tc.maxSt+lTitle+'</span><span class="pill" style="background:'+sStyle.bd+'">'+grp.length+'</span></div>';

      if(!grp.length){
        h+='<p class="note" style="margin:2px 0 0;font-size:14px;opacity:.78">Sin discípulos en esta lección</p>';
      }else if(grp.length===1){
        var pOnly=grp[0];
        var cidOnly=codeMap[pOnly.id]||("A"+pOnly.id);
        h+=renderDiscipleCardInBoard(pOnly,tc,st,cidOnly,sStyle,codeMap);
      }else{
        // Más de un discípulo en esta celda/tarjeta -> desplegable que anuncia el número de discípulos
        h+='<details class="step-group-fold" style="border-color:'+sStyle.bd+'">';
        h+='<summary><span style="display:inline-flex;align-items:center;gap:8px"><span class="pill" style="background:'+sStyle.bd+';font-size:14px">👥 '+grp.length+'</span><span>Hay '+grp.length+' discípulos en esta lección</span></span><span style="font-size:13px;color:var(--mute)">▼</span></summary>';
        h+='<div class="step-group-body">';
        grp.forEach(function(p){
          var cid=codeMap[p.id]||("A"+p.id);
          h+=renderDiscipleCardInBoard(p,tc,st,cid,sStyle,codeMap);
        });
        h+='</div></details>';
      }
      h+='</div>';
    }
    h+='</div>';
  });
  h+='</div>';

  // Niveles 4 y Ministerio
  var advP=B.filter(function(p){return p.level>=4});
  if(advP.length){
    var advHtml=advP.map(function(p){
      var cid=codeMap[p.id]||("A"+p.id);
      var bgs=getDiscipleBadges(p.id);
      return'<div class="card row"><span class="disc-id" style="background:#E07B12">'+esc(cid)+'</span><span class="grow"><b>'+esc(p.name)+(bgs.length?' 🏅'+bgs.length:'')+'</b><small>'+LV[p.level-1]+' · Paso '+(p.step||1)+'</small></span><button class="chip" onclick="S.tb='+p.id+';draw()">Abrir</button></div>';
    }).join("");
    h+=foldBtn("tbl_adv","🎓","Nivel 4 · Ministerio y Servicio",advP.length,"#E07B12",advHtml,false);
  }

  var cartInner='<p class="note">Cada columna representa un discípulo agrupado por su nivel; la altura indica la lección o paso actual (toca una columna para editar).</p>'+svgCartesianDiscipulado(B)+'<div class="chart-leg"><span><i style="background:#2F9E5B"></i>Al día</span><span><i style="background:#1565C0"></i>Listo para subir</span></div>';
  h+=foldBtn("tbl_cart","📐","Gráfico cartesiano de avance",B.length,"#1565C0",cartInner,false);

  var o=ED()?P.filter(function(p){return!p.level&&(isPastor()||p.cell===ME.cell)}):[];
  return h+(o.length?foldBtn("tbl_add","➕","Agregar persona al tablero (Nivel 1)",o.length,"#2F9E5B",'<select id="ta">'+o.map(function(p){return'<option value="'+p.id+'">'+esc(p.name)+'</option>'}).join("")+'</select><button class="btn" onclick="tadd()">Agregar al Nivel 1 · Lección 1</button>',false):'')
}

function tform(){var p=P.filter(function(x){return x.id===S.tb})[0];if(!p){S.tb=null;return tablero()}
var codeMap=buildDiscipleCodeMap(P.filter(function(x){return x.level}));
var cid=codeMap[p.id]||"";
var curDiscIds=getDiscipleDisciplers(p);
var discNames=getDisciplerNames(p);
var curBadges=getDiscipleBadges(p.id);
var cleanStatus=(p.status==="listo")?"listo":"al_dia";

if(!canMove(p))return'<div class="card"><h3>'+(cid?'['+esc(cid)+'] ':'')+esc(p.name)+'</h3><p class="note">'+LV[p.level-1]+' · Paso '+p.step+(MX[p.level]?" de "+MX[p.level]:"")+'</p><p>Estado: '+(SC[cleanStatus]?SC[cleanStatus][1]:"Al día")+'</p><p><b>🎓 Discipulador(es):</b> '+(discNames.length?esc(discNames.join(", ")):"Sin asignar")+'</p>'+(curBadges.length?'<p><b>🏅 Insignias:</b> '+curBadges.map(function(b){return'<span class="badge-chip">'+esc(b)+'</span>'}).join("")+'</p>':'')+(p.companion?'<p>Compañero: '+esc(p.companion)+'</p>':'')+'<button class="btn alt" onclick="S.tb=null;draw()">← Volver</button></div>';

var mx=MX[p.level]||12,st=[];for(var i=1;i<=mx;i++)st.push(i);
var discPool=EQ.filter(function(q){var rs=Array.isArray(q.roles)&&q.roles.length?q.roles:[q.role];return rs.indexOf("discipulador")>-1||rs.indexOf("pastor")>-1||rs.indexOf("lider")>-1||rs.indexOf("lider_celula")>-1});
var discSelectorHtml='<label>🎓 Discipuladores asignados (puedes marcar varios)</label><div style="background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;max-height:190px;overflow-y:auto">'
  +(discPool.length?discPool.map(function(q){
    var chk=curDiscIds.indexOf(q.id)>-1;
    return'<label style="display:flex;gap:8px;align-items:center;font-weight:600;margin:6px 0;font-size:17px"><input type="checkbox" class="tdi_chk" value="'+esc(q.id)+'" style="width:20px;height:20px"'+(chk?" checked":"")+'> '+esc(q.name||q.id)+'</label>';
  }).join(""):'<p class="note" style="margin:0">No hay discipuladores registrados en Equipo.</p>')
  +'</div>';

var curLvBadges=getBadgesForLevel(p.level||1);
var badgesSelectorHtml='<label>🏅 Insignias de identidad del discípulo (puedes otorgar varias en el mismo nivel)</label><div style="background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:10px 12px">'
  +'<small class="note" style="display:block;margin:0 0 6px;font-size:14px"><b>Sugeridas para Nivel '+(p.level||1)+':</b></small>'
  +'<div style="display:flex;flex-wrap:wrap;gap:6px">'
  +curLvBadges.map(function(bg){
    var has=curBadges.indexOf(bg)>-1;
    return'<button type="button" class="chip" style="font-size:14px;padding:6px 11px;'+(has?'background:#D4AF37;border-color:#B2891E;color:#1F2430':'')+'" onclick="toggleDiscipleBadge('+p.id+',\''+esc(bg)+'\')">'+(has?'✓ ':'+ ')+esc(bg)+'</button>';
  }).join("")
  +'</div>'
  +'<details style="margin-top:8px"><summary style="font-size:14px;color:var(--acc)">Ver catálogo completo de todos los niveles</summary><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'
  +INSIGNIAS_CATALOGO.filter(function(bg){return curLvBadges.indexOf(bg)<0}).map(function(bg){
    var has=curBadges.indexOf(bg)>-1;
    return'<button type="button" class="chip" style="font-size:13px;padding:5px 10px;'+(has?'background:#D4AF37;border-color:#B2891E;color:#1F2430':'')+'" onclick="toggleDiscipleBadge('+p.id+',\''+esc(bg)+'\')">'+(has?'✓ ':'+ ')+esc(bg)+'</button>';
  }).join("")
  +'</div></details>'
  +curBadges.filter(function(b){return INSIGNIAS_CATALOGO.indexOf(b)<0}).map(function(b){
    return'<button type="button" class="chip" style="font-size:14px;padding:6px 11px;margin-top:6px;background:#D4AF37;border-color:#B2891E;color:#1F2430" onclick="toggleDiscipleBadge('+p.id+',\''+esc(b)+'\')">✓ '+esc(b)+'</button>';
  }).join("")
  +'<div style="display:flex;gap:6px;margin-top:8px"><input id="custom_badge_'+p.id+'" placeholder="Nueva insignia de identidad..." style="font-size:15px;padding:8px 10px"><button type="button" class="chip" onclick="addCustomDiscipleBadge('+p.id+')">➕ Agregar</button></div>'
  +'</div>';

return'<div class="card"><h3>'+(cid?'<span class="disc-id" style="background:#1565C0;margin-right:6px">'+esc(cid)+'</span>':'')+esc(p.name)+'</h3><p class="note">'+LV[p.level-1]+'</p><label>Nivel</label><select id="tlv" onchange="var m=(+this.value===1?8:12);var s=$(\'tp\');s.innerHTML=\'\';for(var k=1;k<=m;k++)s.innerHTML+=\'<option>\'+k+\'</option>\'">'+[1,2,3,4,5].map(function(lv){return'<option value="'+lv+'"'+(p.level===lv?" selected":"")+'>'+LV[lv-1]+'</option>'}).join("")+'</select><label>Estado</label><select id="ts">'+SO.map(function(k){return'<option value="'+k+'"'+(cleanStatus===k?" selected":"")+'>'+SC[k][1]+'</option>'}).join("")+'</select><label>Lección / Paso actual</label><select id="tp">'+st.map(function(i){return'<option'+(i===p.step?" selected":"")+'>'+i+'</option>'}).join("")+'</select>'+badgesSelectorHtml+discSelectorHtml+'<label>Compañero de crecimiento</label><input id="tc" value="'+esc(p.companion)+'"><label>Fecha de inicio</label><input id="td" type="date" value="'+esc(p.started)+'">'+(p.tel?wab(p,cleanStatus):'')+'<button class="btn" onclick="tsave(0)">💾 Guardar</button>'+(p.level<5?'<button class="btn alt" onclick="tsave(1)">⬆️ Pasar al siguiente nivel</button>':'')+(ED()?'<button class="btn alt" onclick="tsave(2)">Quitar del tablero</button>':'')+'<button class="btn alt" onclick="S.tb=null;draw()">← Volver</button></div>'}
async function tsave(m){var p=P.filter(function(x){return x.id===S.tb})[0],selLv=$("tlv")?+$("tlv").value:p.level,d={level:selLv,status:$("ts").value,step:+$("tp").value,companion:$("tc").value,started:$("td").value||null};
if(m===1){d.level=Math.min(5,selLv+1);d.step=1;d.status="al_dia"}if(m===2){d.level=null;d.step=1;d.status="al_dia"}
var l=d.level;d.lvl=l?(l<5?"Nivel "+l+" · Paso "+d.step:"Sirviendo en la iglesia"):"";
var boxes=Array.prototype.slice.call(document.querySelectorAll(".tdi_chk"));
var selDiscIds=boxes.filter(function(b){return b.checked}).map(function(b){return b.value});
var dMap=lget("disciple_disciplers",{});
if(selDiscIds.length)dMap[p.id]=selDiscIds;else delete dMap[p.id];
lset("disciple_disciplers",dMap);
if(isPastor())d.discipler_id=selDiscIds[0]||null;
var r=isDiscipulador()&&!isPastor()&&!isCellLeaderOrAsst()?await SB.rpc("move_disciple",{p_id:p.id,p_level:l,p_step:d.step,p_status:d.status,p_companion:d.companion,p_started:d.started,p_lvl:d.lvl}):await SB.from("people").update(d).eq("id",p.id);
if(r.error){toast("No se pudo guardar: "+r.error.message);return}
await load();S.tb=null;if(m===1){S.lv=d.level;S.tb_fold[d.level]=true}toast(m===1?"¡Subió de nivel!":"Guardado");draw()}
async function tadd(){var r=await SB.from("people").update({level:1,step:1,status:"al_dia",lvl:"Nivel 1 · Paso 1"}).eq("id",+$("ta").value);if(r.error){toast("Error: "+r.error.message);return}await load();S.lv=1;S.tb_fold[1]=true;toast("Agregado al Nivel 1");draw()}

// ===== MÓDULO DE DISCIPULADO DINÁMICO + BASE PREVIA 1 OBLIGATORIA PARA TODOS =====
var DEFAULT_BASE_PREVIA_1={
  id:-101,
  level:1,
  step:0,
  is_final:false,
  is_base_previa:true,
  title:"Base Previa 1: Nueva Creación y Fundamento en Cristo",
  content_html:"<p><b>Bienvenido al camino de discipulado.</b> Antes de avanzar a las demás lecciones, afirmamos juntos quiénes somos en Cristo.</p><blockquote>«De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.» — 2 Corintios 5:17</blockquote><p><b>1. Identidad nueva:</b> La vida cristiana no comienza con esfuerzo religioso, sino con el nuevo nacimiento por obra del Espíritu Santo.</p><p><b>2. La lucha cotidiana:</b> Aunque seguimos en un cuerpo mortal y enfrentamos pruebas, Cristo mora en nosotros y nos guía por su Espíritu (Romanos 8:14).</p><p><b>3. Presenta este autoexamen:</b> Al aprobar esta Base Previa 1 se habilitará automáticamente la siguiente lección.</p>",
  quiz:[
    {q:"Según 2 Corintios 5:17, ¿qué ocurre cuando una persona está en Cristo?",o:["Solo cambia de costumbres externas","Es hecha una nueva criatura","Ya no necesita congregarse"],a:1},
    {q:"¿Cómo somos guiados en la vida cristiana diaria?",o:["Por nuestra propia fuerza humana","Por el Espíritu de Dios que mora en nosotros","Por reglas sin relación con Dios"],a:1},
    {q:"¿Para qué sirve el discipulado en el cuerpo de Cristo?",o:["Para competir por títulos","Para crecer en Cristo y servir en amor y unidad","Para estudiar teoría sin práctica"],a:1}
  ]
};
function normPersonName(s){
  return String(s||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
}
function nameTokens(n){
  return normPersonName(n).split(/\s+/).filter(function(t){return t.length>=3});
}
// Dos nombres "chocan" si cada uno tiene una palabra que el otro no tiene
// (Pablo Emilio Parra vs Pablo David Parra). "Pablo Parra" vs "Pablo Emilio Parra" no chocan.
function namesConflict(a,b){
  var ta=nameTokens(a),tb=nameTokens(b);
  if(!ta.length||!tb.length)return false;
  var aOnly=ta.filter(function(t){return tb.indexOf(t)<0});
  var bOnly=tb.filter(function(t){return ta.indexOf(t)<0});
  return aOnly.length>0&&bOnly.length>0;
}
function findMyDiscipleRecord(){
  if(!P||!P.length)return null;
  var myNameRaw=ME&&ME.name?ME.name:"";
  var myName=normPersonName(myNameRaw);
  function okName(p){return !myName||!namesConflict(myNameRaw,p.name||"")}
  if(U&&U.id){
    var byUid=P.filter(function(p){return p.user_id===U.id&&okName(p)});
    var uidExact=byUid.filter(function(p){return normPersonName(p.name)===myName})[0];
    if(uidExact)return uidExact;
    if(byUid[0])return byUid[0];
  }
  var myEmail=U&&U.email?String(U.email).trim().toLowerCase():"";
  if(myEmail){
    var byEmail=P.filter(function(p){return p.email&&String(p.email).trim().toLowerCase()===myEmail&&okName(p)})[0];
    if(byEmail)return byEmail;
  }
  if(myName){
    var byExact=P.filter(function(p){return normPersonName(p.name)===myName})[0];
    if(byExact)return byExact;
  }
  return null;
}
function getBoardSyncedStepForLevel(lv){
  var rec=findMyDiscipleRecord();
  if(!rec||!rec.level)return 0;
  if(rec.level>lv)return 999;
  if(rec.level===lv)return Math.max(1,rec.step||1);
  return 0;
}
async function syncPersonBoardFromLesson(level,nextStep,isGraduated,earnedBadge){
  var lv=level||1;
  var st=Math.max(1,nextStep||1);
  var myRec=findMyDiscipleRecord();
  var boardOk=false;
  if(!myRec&&SB&&U&&ME&&ME.name){
    try{
      var initLvlStr="Nivel "+lv+" · Paso "+st;
      var insRec=await SB.from("people").insert({
        name:ME.name.trim(),
        cell:ME.cell||null,
        stage:(ME.role==="pastor"||ME.role==="lider"||ME.role==="lider_celula")?"Líder":(ME.role==="discipulador"?"Discipulador":"Miembro"),
        level:isGraduated?Math.min(5,lv+1):lv,
        step:isGraduated?1:st,
        status:isGraduated?"listo":"al_dia",
        lvl:initLvlStr
      }).select().single();
      if(!insRec.error&&insRec.data){
        myRec=insRec.data;
        P.push(myRec);
      }
    }catch(e){}
  }
  if(myRec&&SB){
    var curLv=myRec.level||0;
    var curSt=myRec.step||0;
    var targetLv=curLv||1;
    var targetSt=curSt||1;
    var targetStatus=myRec.status||"al_dia";
    if(isGraduated){
      if(curLv<=lv){
        targetLv=Math.min(5,lv+1);
        targetSt=1;
        targetStatus="listo";
      }
    }else{
      if(curLv<lv){
        targetLv=lv;
        targetSt=st;
        targetStatus="al_dia";
      }else if(curLv===lv&&st>curSt){
        targetSt=st;
        targetStatus="al_dia";
      }
    }
    var newLvlStr=targetLv<5?("Nivel "+targetLv+" · Paso "+targetSt):"Sirviendo en la iglesia";
    myRec.level=targetLv;
    myRec.step=targetSt;
    myRec.status=targetStatus;
    myRec.lvl=newLvlStr;
    try{
      var updPayload={
        level:targetLv,
        step:targetSt,
        status:targetStatus,
        lvl:newLvlStr
      };
      if(U&&U.id&&!myRec.user_id)updPayload.user_id=U.id;
      var upd=await SB.from("people").update(updPayload).eq("id",myRec.id).select("id");
      if(upd&&!upd.error&&upd.data&&upd.data.length>0){boardOk=true}
      else if(typeof SB.rpc==="function"){
        var mv=await SB.rpc("move_disciple",{
          p_id:myRec.id,
          p_level:targetLv,
          p_step:targetSt,
          p_status:targetStatus,
          p_companion:myRec.companion||"",
          p_started:myRec.started||null,
          p_lvl:newLvlStr
        });
        if(mv&&!mv.error)boardOk=true;
      }
    }catch(e){}
    if(earnedBadge){
      try{
        var dBadgesMap=lget("disciple_badges",{});
        var curList=Array.isArray(dBadgesMap[myRec.id])?dBadgesMap[myRec.id].slice():[];
        if(curList.indexOf(earnedBadge)<0){
          curList.push(earnedBadge);
          dBadgesMap[myRec.id]=curList;
          lset("disciple_badges",dBadgesMap);
        }
      }catch(e){}
    }
  }
  if(SB&&U&&typeof SB.rpc==="function"){
    try{
      var sr=await SB.rpc("sync_disciple_level_progress",{
        p_level:lv,
        p_next_step:st,
        p_graduated:!!isGraduated
      });
      if(sr&&!sr.error)boardOk=true;
    }catch(e){}
  }
  return boardOk||(!myRec&&!(SB&&U&&ME&&ME.name));
}
function levelLessons(lv){
  var targetLv=parseInt(lv,10)||1;
  var dbList=DL.filter(function(x){return (x.level||1)===targetLv}).sort(function(a,b){if(a.is_final!==b.is_final)return a.is_final?1:-1;return a.step-b.step});
  if(targetLv===1){
    var hasBp1=dbList.some(function(x){return x.step===0||/base\s*previa\s*1/i.test(x.title||"")});
    return hasBp1?dbList:[DEFAULT_BASE_PREVIA_1].concat(dbList);
  }
  return dbList;
}
function n1Lessons(){
  return levelLessons(1);
}
function isLessonDone(id,lv){
  var targetLv=parseInt(lv,10)||(S.dl_lv||1);
  if(DP.some(function(p){return p.lesson_id===id}))return true;
  var lessonObj=levelLessons(targetLv).filter(function(l){return l.id===id})[0];
  if(lessonObj){
    if(DP.some(function(p){return p.level===targetLv&&Array.isArray(p.completed_steps)&&p.completed_steps.map(Number).indexOf(+lessonObj.step)>-1}))return true;
    if(lessonObj.is_final&&DP.some(function(p){return p.level===targetLv&&p.final_exam_passed===true}))return true;
  }
  var localDone=lget("dl_done_"+(U?U.id:"anon"),[]);
  if(localDone.indexOf(id)>-1)return true;
  // Sincronización desde Tablero -> Lecciones para Niveles 1, 2 y 3
  var boardSt=getBoardSyncedStepForLevel(targetLv);
  if(boardSt>=1&&targetLv===1){
    var bpItem=levelLessons(1).filter(function(x){return x.id===id})[0];
    if(bpItem&&bpItem.step===0)return true;
  }
  if(boardSt>1){
    var list=levelLessons(targetLv);
    var item=list.filter(function(x){return x.id===id})[0];
    if(item){
      if(boardSt>=999)return true;
      if(!item.is_final&&item.step<boardSt)return true;
    }
  }
  return false;
}
function saveLocalLessonDone(id){
  var k="dl_done_"+(U?U.id:"anon");
  var arr=lget(k,[]);
  if(arr.indexOf(id)<0){arr.push(id);lset(k,arr);}
}
function canOpenLesson(idx,list,lv){
  var targetLv=parseInt(lv,10)||(S.dl_lv||1);
  if(idx===0)return true;
  var unlocked = getUnlockedLessonsStore();
  var curLesson = list[idx];
  var prevLesson = list[idx-1];
  if(curLesson){
    var stepKey="N"+targetLv+"P"+curLesson.step;
    if(unlocked["lv"+targetLv+"_step_"+curLesson.step] || unlocked[stepKey] || unlocked[normalizeExamLessonKey(curLesson.title)]) return true;
    if(unlocked["lv"+targetLv+"_idx_"+idx]) return true;
    if(targetLv===1 && unlocked["step_" + curLesson.step]) return true;
    if(targetLv===1 && unlocked["N1P1"] && curLesson.step <= 2 && idx <= 2) return true;
  }
  if(prevLesson && isLessonDone(prevLesson.id,targetLv))return true;
  // Sincronización Tablero -> Lecciones: habilita hasta el paso actual registrado en el tablero del nivel
  var boardSt=getBoardSyncedStepForLevel(targetLv);
  if(curLesson&&boardSt>=1){
    if(boardSt>=999)return true;
    if(!curLesson.is_final&&curLesson.step<=boardSt)return true;
  }
  return false;
}
function notifyIframeLessonContext(ifr,lessonId,level,step){
  try{
    if(!ifr||!ifr.contentWindow)return;
    ifr.contentWindow.postMessage({
      type:"ICCVGD_PARENT_CONTEXT",
      userId:U?U.id:null,
      userName:ME&&ME.name?ME.name:(U?U.email:""),
      lessonId:lessonId,
      level:level,
      step:step
    },"*");
  }catch(e){}
}
function getExamResultForLesson(l,lv){
  var grades=getExamGradesStore();
  var badges=getExamBadgesStore();
  var targetLv=l.level||lv||1;
  var candidates=[
    normalizeExamLessonKey(l.title||""),
    "N"+targetLv+"P"+(l.step||0),
    (targetLv===1&&l.step===0)?"BASPRE1":"",
    (targetLv===1&&l.step===1)?"N1P1":"",
    l.is_final?("N"+targetLv+"RESGEN"):""
  ].filter(Boolean);
  var foundGrade=null,foundBadge=null;
  candidates.forEach(function(k){
    if(!foundGrade&&grades[k])foundGrade=grades[k];
    if(!foundBadge&&badges[k])foundBadge=badges[k];
  });
  return{grade:foundGrade,badge:foundBadge};
}
function renderMedalAndBadgeBanner(grade,badge){
  if(!grade&&!badge)return"";
  var medIcons={"Diamante":"💎","Oro":"🥇","Plata":"🥈","Bronce":"🥉"};
  var medName=(grade&&grade.medalla)||"Oro";
  var medIco=medIcons[medName]||"🏅";
  var notaTxt=(grade&&grade.nota!=null)?(grade.nota+"%"):"";
  var insName=(badge&&badge.insignia)||"";
  var insLv=(badge&&badge.nivel)||1;
  var hasStar=!!(badge&&badge.estrella);
  var out='<div style="margin:10px 0;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(212,175,55,.16),rgba(47,158,91,.12));border:1.5px solid #D4AF37">';
  out+='<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">';
  if(grade){
    out+='<span class="pill" style="background:#8A5A2B;font-size:15px">'+medIco+' Medalla '+esc(medName)+(notaTxt?' · '+notaTxt:'')+'</span>';
  }
  if(insName){
    out+='<span class="pill" style="background:#1565C0;font-size:15px">'+(hasStar?'⭐ ':'🏅 ')+esc(insName)+' · Nivel '+insLv+'</span>';
  }
  out+='</div></div>';
  return out;
}
function renderLessonReader(l,list){
  if(!canAccessLessonsAndExams()){
    return '<div class="card t-ambar"><h3>🔒 Acceso restringido</h3><p class="note">No tienes permiso para ver las lecciones ni responder los exámenes.</p></div>';
  }
  var lv=l.level||S.dl_lv||1;
  var done=isLessonDone(l.id,lv);
  var exRes=getExamResultForLesson(l,lv);
  var quiz=Array.isArray(l.quiz)?l.quiz:[];
  var stepBadge=l.is_final?("Nivel "+lv+" · Examen Final"):(lv===1&&l.step===0?"Base Previa 1":"Nivel "+lv+" · Lección "+l.step);
  var contentHtml=l.content_html||'<p class="note">Sin contenido cargado aún.</p>';
  contentHtml=contentHtml.replace(/<iframe\b/gi,'<iframe onload="notifyIframeLessonContext(this,'+l.id+','+lv+','+(l.step||0)+')"');
  var h='<button class="btn alt" style="margin:8px 0" onclick="S.dl_open=null;S.dl_ans={};resyncStoredExamResults(false).then(function(){draw()})">← Volver al listado de lecciones (Nivel '+lv+')</button>';
  h+='<div class="card t-azul">';
  h+='<span class="pill" style="background:'+(l.is_final?"#D6336C":"#1565C0")+'">'+stepBadge+'</span>';
  if(done)h+=' <span class="pill" style="background:#2F9E5B">✓ Autoexamen aprobado · Sincronizado</span>';
  h+='<h3 style="margin-top:8px">'+esc(l.title)+'</h3>';
  h+=renderMedalAndBadgeBanner(exRes.grade,exRes.badge);
  h+='<div class="lbody">'+contentHtml+'</div>';
  h+='</div>';

  var trBody=TRANSVERSALES.map(function(t){return'<p style="margin:8px 0"><b>'+t.e+' '+esc(t.t)+'</b> ('+esc(t.v)+'): '+esc(t.d)+'</p>'}).join("");
  h+=foldBtn("dl_tr_"+l.id,"🧭","Principios transversales aplicados",4,"#8E4FC7",trBody,false);

  var hasIframeExam = !!(l.content_html && /<iframe\b/i.test(l.content_html));
  if(quiz.length){
    var qHtml='<p class="note">'+(done?"Ya aprobaste este autoexamen y habilitaste la siguiente lección en el tablero. Puedes repasarlo cuando quieras.":"Presenta y aprueba este autoexamen para habilitar la siguiente lección y sincronizar tu avance en el tablero.")+'</p>';
    quiz.forEach(function(q,qi){
      qHtml+='<div style="margin:12px 0"><b>'+(qi+1)+'. '+esc(q.q)+'</b>';
      (q.o||[]).forEach(function(opt,oi){
        var sel=S.dl_ans[qi]===oi;
        qHtml+='<button class="qopt" aria-checked="'+sel+'" onclick="S.dl_ans['+qi+']='+oi+';draw()">'+esc(opt)+'</button>';
      });
      qHtml+='</div>';
    });
    qHtml+='<button class="btn" onclick="submitLessonQuiz('+l.id+')">'+(l.is_final?"🎓 Presentar Examen Final Nivel "+lv:"✅ Presentar autoexamen y sincronizar tablero")+'</button>';
    h+=foldBtn("dl_quiz_"+l.id,l.is_final?"🎓":"📝",l.is_final?"Examen Final del Nivel "+lv:"Autoexamen obligatorio",quiz.length+" preg.","#1565C0",qHtml,true);
  }else if(hasIframeExam && !done){
    h+='<div class="alert">🔒 <b>Autoexamen requerido:</b> Completa y aprueba el autoexamen interactivo de arriba (mínimo 70%) para sincronizar automáticamente el tablero y habilitar la siguiente lección.</div>';
  }else if(!done && !hasIframeExam){
    h+='<button class="btn" onclick="markLessonComplete('+l.id+')">✅ Confirmar lectura y sincronizar tablero</button>';
  }
  h+='<button class="btn alt" style="margin-top:10px" onclick="S.dl_open=null;S.dl_ans={};resyncStoredExamResults(false).then(function(){draw()})">← Volver</button>';
  return h;
}
async function submitLessonQuiz(lessonId){
  if(!canAccessLessonsAndExams()){toast("No tienes permiso para responder exámenes");return}
  var lv=S.dl_lv||1;
  var list=levelLessons(lv),l=list.filter(function(x){return x.id===lessonId})[0];
  if(!l){l=DL.filter(function(x){return x.id===lessonId})[0];}
  if(!l)return;
  var quiz=Array.isArray(l.quiz)?l.quiz:[];
  var correct=0;
  for(var i=0;i<quiz.length;i++){
    if(S.dl_ans[i]===undefined){toast("Responde todas las preguntas antes de presentar el autoexamen");return}
    if(S.dl_ans[i]===quiz[i].a)correct++;
  }
  var pctQuiz=quiz.length?Math.round(correct/quiz.length*100):100;
  if(pctQuiz<70){toast("Obtuviste "+pctQuiz+"% ("+correct+" de "+quiz.length+"). Necesitas mínimo 70%. Repasa la lección e inténtalo de nuevo.");return}
  await markLessonComplete(lessonId,pctQuiz);
}
async function markLessonComplete(lessonId,scorePct){
  if(!canAccessLessonsAndExams()){toast("No tienes permiso para completar lecciones o exámenes");return}
  var lv=S.dl_lv||1;
  var list=levelLessons(lv),idx=list.findIndex(function(x){return x.id===lessonId}),l=list[idx];
  if(!l){
    l=DL.filter(function(x){return x.id===lessonId})[0];
    if(!l)return;
    lv=l.level||1;
    list=levelLessons(lv);
    idx=list.findIndex(function(x){return x.id===lessonId});
  }
  var maxStepLv=lv===1?8:12;
  var badge=l.is_final?("🛡️ Escudo de la Fe · Nivel "+lv+" Completado"):(lv===1&&l.step===0?"Base Previa 1 aprobada":"Nivel "+lv+" · Lección "+l.step+" completada");
  var nextStep=idx+1<list.length?Math.max(1,list[idx+1].step):Math.min(maxStepLv,(l.step||1)+1);
  saveLocalLessonDone(l.id);
  var item={uid:U?U.id:"local",lessonId:l.id>0?l.id:0,level:lv,step:l.step,
    score:(typeof scorePct==="number"?scorePct:100),badge:badge,nextStep:nextStep,isFinal:!!l.is_final};
  var synced=true;
  if(SB&&U){
    synced=await pushProgressToDb(item);
    if(synced){await reloadDiscipleship()}else{queueProgress(item)}
  }
  S.dl_ans={};
  var warnTxt=" ⚠️ Se guardó en tu celular y el tablero se actualizará solo en cuanto el servidor responda.";
  if(l.is_final){
    toast(synced?("🎉 ¡Felicitaciones! Aprobaste el Nivel "+lv+" y se sincronizó tu tablero."):("🎉 ¡Aprobaste el Nivel "+lv+"!"+warnTxt));
    S.dl_open=null;
  }else if(idx+1<list.length){
    toast(synced?"✅ ¡Aprobado y sincronizado con el tablero! Se habilitó la siguiente lección.":("✅ ¡Aprobado! Se habilitó la siguiente lección."+warnTxt));
    S.dl_open=list[idx+1].id;
  }else{
    toast(synced?"✅ ¡Lección completada y sincronizada con el tablero!":("✅ ¡Lección completada!"+warnTxt));
    S.dl_open=null;
  }
  draw();
}
function renderGradCard(gName,lv){
  var targetLv=parseInt(lv,10)||1;
  var lvTitles={1:"Nivel 1 · Fundamentos de la Fe",2:"Nivel 2 · Crecimiento y Servicio",3:"Nivel 3 · Liderazgo y Multiplicación"};
  var fechaGrad=new Date().toLocaleDateString("es-CO",{day:"numeric",month:"long",year:"numeric"});
  return'<div class="grad-card"><div style="font-size:42px">🛡️🎓</div><p style="margin:4px 0;font-size:14px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;color:#8A5A2B">Iglesia ICCVGD · Discipulado</p><h3 style="font-size:24px;margin:6px 0;color:#1565C0">Certificado de Nivel '+targetLv+'</h3><p style="margin:6px 0;font-size:16px">Se otorga a:</p><input id="grad_in" value="'+esc(gName)+'" oninput="S.grad_name=this.value" style="text-align:center;font:700 20px Georgia,serif;border:1px dashed #8A5A2B;background:rgba(255,255,255,.7);color:#1F2430;margin:4px 0"><p style="margin:8px 0 4px;font-size:16px">Por haber completado satisfactoriamente el <b>'+(lvTitles[targetLv]||("Nivel "+targetLv))+'</b> (100%).</p><p style="margin:4px 0;font-size:14px;color:#59606E">Fecha: '+fechaGrad+'</p><button class="btn sm no-print" style="background:#8A5A2B;margin-top:8px" onclick="window.print()">🖨️ Guardar / Imprimir Certificado</button></div>';
}
function getAllEarnedExamMedalsAndBadges(){
  var grades=getExamGradesStore();
  var badges=getExamBadgesStore();
  var seenG={},medalsList=[],seenB={},badgesList=[];
  Object.keys(grades).forEach(function(k){
    var g=grades[k];
    if(!g||!g.aprobado)return;
    var nk=g.normKey||normalizeExamLessonKey(k);
    if(seenG[nk])return;
    seenG[nk]=true;
    medalsList.push(g);
  });
  Object.keys(badges).forEach(function(k){
    var b=badges[k];
    if(!b||!b.insignia)return;
    var nk=b.normKey||normalizeExamLessonKey(k);
    if(seenB[nk])return;
    seenB[nk]=true;
    badgesList.push(b);
  });
  return{medals:medalsList,badges:badgesList};
}
function markLessonOpened(id){
  try{var k="dl_opened_"+(U?U.id:"anon");var a=lget(k,[]);if(a.indexOf(id)<0){a.push(id);lset(k,a)}}catch(e){}
}
function isLessonOpened(id){return lget("dl_opened_"+(U?U.id:"anon"),[]).indexOf(id)>-1}
function examAttemptsInfo(l,lv){
  var res={attempts:0,passed:false},t=l.level||lv||1;
  var keys=[normalizeExamLessonKey(l.title||""),"N"+t+"P"+(l.step||0),(t===1&&l.step===0)?"BASPRE1":"",l.is_final?("N"+t+"RESGEN"):""].filter(Boolean);
  try{
    keys.forEach(function(k){
      var raw=localStorage.getItem("iccvgd_exam_"+k);
      if(!raw)return;
      var o=JSON.parse(raw);
      if(o&&typeof o==="object"){res.attempts=Math.max(res.attempts,Number(o.attempts)||0);if(o.passed===true)res.passed=true}
    });
  }catch(e){}
  return res;
}
function attemptCeiling(n){return n<=1?100:(n===2?85:(n===3?75:70))}
function lessonStateInfo(l,idx,list,lv){
  var done=isLessonDone(l.id,lv),unlocked=done||canOpenLesson(idx,list,lv);
  return{done:done,unlocked:unlocked,state:done?"done":(!unlocked?"lock":(isLessonOpened(l.id)?"exam":"read"))};
}
function titleParts(l,lv){
  var t=String(l.title||"");
  if(l.is_final)return{main:esc(t),sub:""};
  if(lv===1&&l.step===0){var ix=t.indexOf(":");return ix>0?{main:esc(t.slice(0,ix)),sub:esc(t.slice(ix+1).trim())}:{main:esc(t),sub:""}}
  return{main:"Lección "+l.step,sub:esc(t)};
}
function lessonShortTitle(l,lv){return titleParts(l,lv).main}
function renderStepSquare(l,idx,ll,lvNum){
  var info=lessonStateInfo(l,idx,ll,lvNum);
  var ex=getExamResultForLesson(l,lvNum);
  var medIcons={"Diamante":"💎","Oro":"🥇","Plata":"🥈","Bronce":"🥉"};
  var med=(ex.grade&&ex.grade.medalla)?(ex.grade.medalla):"";
  var ico=l.is_final?"🎓":({done:"✅",lock:"🔒",exam:"📝",read:"📖"}[info.state]);
  var label={done:"Aprobada",lock:"Bloqueada",exam:"Listo para examen",read:"Por leer"}[info.state];
  var click=info.unlocked?('S.dl_open='+l.id+';S.dl_ans={};draw()'):'toast(\'Aprueba primero el autoexamen del paso anterior\')';
  var sub=titleParts(l,lvNum).sub;
  return'<button class="dl-sq'+(info.state==="done"?' done':'')+(info.state==="lock"?' lock':'')+(l.is_final?' span2':'')+'" onclick="'+click+'">'+
    '<span style="display:flex;justify-content:space-between;align-items:center"><span class="ic">'+ico+'</span>'+(med?'<span style="font-size:22px">'+(medIcons[med]||"🏅")+'</span>':'')+'</span>'+
    '<b>'+lessonShortTitle(l,lvNum)+'</b>'+
    (sub?'<small class="dl-t">'+sub+'</small>':'')+
    '<small>'+label+(med&&ex.grade&&ex.grade.nota?' · '+esc(med)+' '+ex.grade.nota+'%':'')+'</small></button>';
}
function syncStatusPill(){
  var pend=0;
  try{pend=getPendingSync().filter(function(x){return U&&x.uid===U.id}).length}catch(e){}
  if(navigator.onLine===false||S._stale)return'<span class="syncpill off">📴 Sin conexión · datos guardados</span>';
  if(pend>0)return'<span class="syncpill warn" onclick="flushPendingSync().then(function(){draw()})">🟠 Pendiente ('+pend+') · toca para reenviar</span>';
  return'<span class="syncpill ok">🟢 Sincronizado</span>';
}
var ID_DIMS={
  "Libro Abierto":{e:"📖",c:"#1565C0",k:"libro_abierto"},
  "Escudo":{e:"🛡️",c:"#5E35B1",k:"escudo"},
  "Fuego":{e:"🔥",c:"#EF6C00",k:"fuego"},
  "Corona":{e:"👑",c:"#AD1457",k:"corona"}
};
function identitySummary(){
  var badges=getExamBadgesStore(),out={},seen={};
  Object.keys(ID_DIMS).forEach(function(n){out[n]={meta:ID_DIMS[n],lessons:[],nivel:0,star:false}});
  Object.keys(badges).forEach(function(k){
    var b=badges[k];
    if(!b||!b.normKey||seen[b.normKey])return;
    seen[b.normKey]=1;
    var d=out[b.insignia];
    if(!d)return;
    d.lessons.push(b);
    d.nivel=Math.max(d.nivel,Math.min(4,b.nivel||1));
    if(b.estrella)d.star=true;
  });
  return out;
}
function examKeyOrder(k){
  var m=String(k).match(/^N(\d+)P(\d+)$/);if(m)return[+m[1],+m[2]];
  if(/^BASPRE/.test(k))return[1,0];
  m=String(k).match(/^N(\d+)RESGEN$/);if(m)return[+m[1],99];
  return[9,99];
}
function examKeyShort(k){
  var m=String(k).match(/^N(\d+)P(\d+)$/);if(m)return"L"+m[2];
  if(/^BASPRE/.test(k))return"BP";
  if(/RESGEN$/.test(k))return"Fin";
  return String(k).slice(0,3);
}
function examGradeRows(){
  var grades=getExamGradesStore(),seen={},rows=[];
  Object.keys(grades).forEach(function(k){
    var g=grades[k];
    if(!g||!g.normKey||seen[g.normKey])return;
    seen[g.normKey]=1;rows.push(g);
  });
  rows.sort(function(a,b){var x=examKeyOrder(a.normKey),y=examKeyOrder(b.normKey);return x[0]-y[0]||x[1]-y[1]});
  return rows;
}
function dimAverages(rows){
  var out={};
  Object.keys(ID_DIMS).forEach(function(n){
    var k=ID_DIMS[n].k,vals=[];
    rows.forEach(function(g){if(g.stats&&typeof g.stats[k]==="number")vals.push(g.stats[k])});
    out[n]=vals.length?Math.round(vals.reduce(function(a,b){return a+b},0)/vals.length):null;
  });
  return out;
}
function renderExamStats(rows){
  if(!rows.length)return"";
  var W=300,H=120,L=26,B=18,T=8,plot=H-B-T,n=rows.length,slot=(W-L-6)/n,bw=Math.min(28,slot*0.62);
  var svg='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Notas por lección" style="max-width:420px">';
  [0,50,100].forEach(function(v){
    var y=T+plot-(v/100)*plot;
    svg+='<line x1="'+L+'" x2="'+(W-4)+'" y1="'+y+'" y2="'+y+'" stroke="var(--line)" stroke-width="1"/><text x="2" y="'+(y+4)+'" font-size="10" fill="var(--mute)">'+v+'</text>';
  });
  var pts=[],sum=0;
  rows.forEach(function(g,i){
    var nota=Math.max(0,Math.min(100,Number(g.nota)||0)),h=(nota/100)*plot,x=L+i*slot+(slot-bw)/2,y=T+plot-h;
    sum+=nota;var avg=sum/(i+1);
    pts.push((x+bw/2).toFixed(1)+','+(T+plot-(avg/100)*plot).toFixed(1));
    svg+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="4" fill="'+(nota>=85?'var(--g)':'var(--b)')+'"/>';
    svg+='<text x="'+(x+bw/2).toFixed(1)+'" y="'+(H-5)+'" font-size="10" text-anchor="middle" fill="var(--mute)">'+esc(examKeyShort(g.normKey))+'</text>';
  });
  svg+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="var(--o)" stroke-width="2.5"/>';
  pts.forEach(function(pt){var c=pt.split(',');svg+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="3" fill="var(--o)"/>'});
  svg+='</svg>';
  var avgAll=Math.round(sum/n),da=dimAverages(rows);
  var h='<details style="margin-top:10px"><summary style="font-weight:700;cursor:pointer">📊 Estadísticas de tus autoexámenes</summary>';
  h+='<p class="note" style="margin:8px 0 2px">Nota por lección <span style="color:var(--b)">■</span> y promedio acumulado <span style="color:var(--o)">━</span> · Promedio general: <b>'+avgAll+'%</b></p>'+svg;
  var hasDims=Object.keys(da).some(function(k){return da[k]!==null});
  if(hasDims){
    h+='<p class="note" style="margin:10px 0 4px"><b>Promedio por dimensión</b></p>';
    Object.keys(da).forEach(function(nm){
      if(da[nm]===null)return;
      h+='<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><span style="width:118px;font-size:15px">'+ID_DIMS[nm].e+' '+esc(nm)+'</span><span class="dl-mini" style="flex:1;margin:0"><i style="width:'+da[nm]+'%;background:'+ID_DIMS[nm].c+'"></i></span><b style="width:42px;text-align:right;font-size:15px">'+da[nm]+'%</b></div>';
    });
  }
  return h+'</details>';
}
function renderIdentityShowcase(myPersonRec){
  var sum=identitySummary(),rows=examGradeRows();
  var earnedAll=getAllEarnedExamMedalsAndBadges();
  var assigned=myPersonRec?getDiscipleBadges(myPersonRec.id):[];
  var total=0;Object.keys(sum).forEach(function(n){total+=sum[n].lessons.length});
  if(!total&&!rows.length&&!assigned.length&&!earnedAll.medals.length)return"";
  var medIcons={"Diamante":"💎","Oro":"🥇","Plata":"🥈","Bronce":"🥉"};
  var h='<div class="card" style="padding:12px 14px"><b style="font-size:17px">🏆 Tus insignias de identidad</b>';
  h+='<div class="id-pills no-print">'+Object.keys(sum).map(function(n){
    var d=sum[n];
    return'<button class="id-pill'+(d.nivel?'':' off')+'" onclick="S.id_modal=\''+n+'\';draw()">'+d.meta.e+' '+esc(n)+' <b>'+(d.nivel?('Nv.'+d.nivel):'—')+'</b>'+(d.star?' ⭐':'')+'</button>';
  }).join("")+'</div>';
  if(earnedAll.medals.length){
    h+='<div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:6px">'+earnedAll.medals.map(function(m){
      return'<span class="pill" style="background:#8A5A2B" title="'+esc(m.medalla)+'">'+(medIcons[m.medalla]||"🏅")+' '+esc(examKeyShort(m.normKey))+' '+m.nota+'%</span>';
    }).join("")+'</div>';
  }
  if(assigned.length){
    h+='<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px">'+assigned.map(function(bg){return'<span class="badge-chip">'+esc(bg)+'</span>'}).join("")+'</div>';
  }
  h+=renderExamStats(rows);
  return h+'</div>';
}
function renderIdentityModal(){
  var name=S.id_modal,d=identitySummary()[name];
  if(!d)return"";
  var rows=examGradeRows(),da=dimAverages(rows),hist=lget("exam_hist",{});
  var medIcons={"Diamante":"💎","Oro":"🥇","Plata":"🥈","Bronce":"🥉"};
  var dots="";for(var i=1;i<=4;i++)dots+='<span style="font-size:24px;opacity:'+(i<=d.nivel?1:.25)+'">'+d.meta.e+'</span>';
  var h='<div class="modal-bg" onclick="if(event.target===this){S.id_modal=null;draw()}"><div class="modal-box">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="margin:0">'+d.meta.e+' '+esc(name)+'</h3><button class="chip" onclick="S.id_modal=null;draw()">✕ Cerrar</button></div>';
  h+='<p style="margin:8px 0 0">'+dots+'</p><p class="note" style="margin:4px 0 0">'+(d.nivel?('Nivel '+d.nivel+' de 4'+(d.star?' · ⭐ con estrella':'')):'Aún no has obtenido esta insignia.')+'</p>';
  if(d.lessons.length){
    h+='<p style="margin:12px 0 4px"><b>Lecciones donde la obtuviste</b></p>';
    d.lessons.sort(function(a,b){var x=examKeyOrder(a.normKey),y=examKeyOrder(b.normKey);return x[0]-y[0]||x[1]-y[1]}).forEach(function(b){
      var g=rows.filter(function(r){return r.normKey===b.normKey})[0];
      h+='<div class="row" style="padding:6px 0"><span class="grow"><b>'+esc(b.normKey)+'</b></span><span>'+(g&&g.medalla?(medIcons[g.medalla]||"🏅")+' ':'')+(b.nota!=null?b.nota+'%':'')+'</span></div>';
    });
  }
  var best=null,worst=null;
  Object.keys(da).forEach(function(nm){
    if(da[nm]===null)return;
    if(best===null||da[nm]>da[best])best=nm;
    if(worst===null||da[nm]<da[worst])worst=nm;
  });
  if(best!==null){
    h+='<p style="margin:12px 0 4px"><b>Tus dimensiones (promedio de tus autoexámenes)</b></p>';
    Object.keys(da).forEach(function(nm){
      if(da[nm]===null)return;
      h+='<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><span style="width:118px;font-size:15px">'+ID_DIMS[nm].e+' '+esc(nm)+'</span><span class="dl-mini" style="flex:1;margin:0"><i style="width:'+da[nm]+'%;background:'+ID_DIMS[nm].c+'"></i></span><b style="width:42px;text-align:right;font-size:15px">'+da[nm]+'%</b></div>';
    });
    if(best!==worst)h+='<p class="note" style="margin:8px 0 0">💪 Fortaleza: <b>'+esc(best)+'</b> ('+da[best]+'%) · 🌱 A reforzar: <b>'+esc(worst)+'</b> ('+da[worst]+'%)</p>';
  }
  var hk=Object.keys(hist).sort(function(a,b){var x=examKeyOrder(a),y=examKeyOrder(b);return x[0]-y[0]||x[1]-y[1]}).filter(function(k){return hist[k]&&hist[k].length>1});
  if(hk.length){
    h+='<p style="margin:12px 0 4px"><b>Comparativa de intentos</b></p>';
    hk.forEach(function(k){
      h+='<div style="margin:3px 0;font-size:16px"><b>'+esc(k)+'</b>: '+hist[k].map(function(a){return a.nota+'%'+(a.ok?' ✓':' ✗')}).join(' → ')+'</div>';
    });
  }
  h+='<button class="btn" style="margin-top:12px" onclick="S.id_modal=null;draw()">Cerrar</button></div></div>';
  return h;
}
function renderProgressSwitch(active){
  return'<div class="seg no-print"><button class="'+(active==="mine"?'on':'')+'" onclick="S.dl_view=\'lessons\';S.dl_open=null;draw()">📖 Mi progreso</button><button class="'+(active==="disc"?'on':'')+'" onclick="S.dl_view=null;S.dl_open=null;S.tb=null;draw()">👥 Discípulos</button></div>';
}
function boardChipMatch(p,chip){
  if(chip==="celula")return!!(ME&&ME.cell)&&p.cell===ME.cell;
  if(chip==="listo")return p.status==="listo";
  if(chip==="aldia")return p.status!=="listo";
  if(chip==="n1")return p.level===1;
  if(chip==="n2")return p.level===2;
  if(chip==="n3")return p.level===3;
  if(chip==="sin")return!p.user_id;
  return true;
}
function applyBoardFilters(B){
  var q=normPersonName(S.tb_q||"").trim(),chip=S.tb_chip||"";
  return B.filter(function(p){
    if(q&&normPersonName(p.name).indexOf(q)<0)return false;
    return boardChipMatch(p,chip);
  });
}
function boardSearch(v){
  S.tb_q=v;draw();
  var el=$("tb_q");
  if(el){el.focus();try{el.setSelectionRange(v.length,v.length)}catch(e){}}
}
function renderBoardFilterBar(allB,shown){
  var chips=[["","Todo"]];
  if(ME&&ME.cell)chips.push(["celula","🏘️ Mi célula"]);
  chips.push(["listo","🔵 Listos para subir"],["aldia","🟢 Al día"],["n1","Nivel 1"],["n2","Nivel 2"],["n3","Nivel 3"]);
  if(isPastor())chips.push(["sin","⚠️ Sin cuenta vinculada"]);
  var cur=S.tb_chip||"";
  var h='<div class="card no-print" style="padding:12px 14px">';
  h+='<input id="tb_q" type="search" placeholder="🔍 Buscar discípulo por nombre..." value="'+esc(S.tb_q||"")+'" oninput="boardSearch(this.value)" style="margin:0 0 8px">';
  h+='<div class="id-pills" style="padding-top:0">'+chips.map(function(c){
    var n=allB.filter(function(p){return boardChipMatch(p,c[0])}).length;
    return'<button class="fchip'+(cur===c[0]?' on':'')+'" onclick="S.tb_chip=\''+c[0]+'\';draw()">'+c[1]+' ('+n+')</button>';
  }).join("")+'</div>';
  if(cur||(S.tb_q||"").trim()){
    h+='<p class="note" style="margin:6px 0 0">Mostrando <b>'+shown+'</b> de '+allB.length+' · <button class="chip" onclick="S.tb_chip=\'\';S.tb_q=\'\';draw()">Limpiar filtros</button></p>';
  }
  if(isPastor()){
    h+='<button class="btn alt" style="margin:10px 0 0" onclick="S.link_modal=\'list\';S.link_pq=\'\';draw()">🔗 Vincular personas con sus cuentas</button>';
  }
  return h+'</div>';
}
function linkSearch(key,v){
  S[key]=v;
  var mb=$("modal_box");
  if(mb){
    mb.innerHTML=renderLinkModal();
    var el=$("link_inp");
    if(el){el.focus();try{el.setSelectionRange(v.length,v.length)}catch(e){}}
  }
}
async function linkPersonToAccount(pid,uid){
  if(!isPastor()){toast("Solo el pastor puede vincular cuentas");return}
  if(!SB){return}
  var r=await SB.from("people").update({user_id:uid}).eq("id",pid).select("id");
  if(!r||r.error||!r.data||!r.data.length){
    toast("No se pudo vincular: "+((r&&r.error&&r.error.message)||"sin permiso para modificar"));
    return;
  }
  P.forEach(function(x){if(x.id===pid)x.user_id=uid});
  S.link_modal="list";
  toast("✅ Cuenta vinculada");
  draw();
  reloadDiscipleship().then(function(){draw()});
}
async function unlinkPerson(pid){
  if(!isPastor()||!SB)return;
  if(!confirm("¿Quitar el vínculo de esta persona con su cuenta?"))return;
  var r=await SB.from("people").update({user_id:null}).eq("id",pid).select("id");
  if(!r||r.error||!r.data||!r.data.length){
    toast("No se pudo desvincular: "+((r&&r.error&&r.error.message)||"sin permiso para modificar"));
    return;
  }
  P.forEach(function(x){if(x.id===pid)x.user_id=null});
  S.link_modal="list";
  toast("Vínculo eliminado");
  draw();
  reloadDiscipleship().then(function(){draw()});
}
function profileLabel(q){
  var rs=Array.isArray(q.roles)&&q.roles.length?q.roles:[q.role||"pendiente"];
  var lbl=rs.map(function(r){return(ROLE_META[r]&&ROLE_META[r].lbl)||r}).join(", ");
  return esc(q.name||q.email||"Sin nombre")+(q.email?' · '+esc(q.email):'')+' <small style="color:var(--mute)">('+esc(lbl)+')</small>';
}
function renderLinkModal(){
  var m=S.link_modal;
  var h='<div class="modal-bg" onclick="if(event.target===this){S.link_modal=null;draw()}"><div class="modal-box">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="margin:0">🔗 '+(m==="list"?'Personas y cuentas':'Vincular cuenta')+'</h3><button class="chip" onclick="S.link_modal=null;draw()">✕ Cerrar</button></div>';
  if(m==="list"){
    var q=normPersonName(S.link_pq||"").trim(),sc=S.link_scope||"sin";
    var arr=P.filter(function(p){
      if(sc==="sin"&&p.user_id)return false;
      return!q||normPersonName(p.name).indexOf(q)>-1;
    });
    var total=arr.length;arr=arr.slice(0,40);
    h+='<p class="note" style="margin:8px 0">Une a cada persona con su cuenta de la app para que su avance se guarde en su propia ficha, aunque haya nombres parecidos.</p>';
    h+='<input id="link_inp" type="search" placeholder="🔍 Buscar persona..." value="'+esc(S.link_pq||"")+'" oninput="linkSearch(\'link_pq\',this.value)" style="margin:0 0 8px">';
    h+='<div class="id-pills" style="padding-top:0"><button class="fchip'+(sc==="sin"?' on':'')+'" onclick="S.link_scope=\'sin\';S.link_modal=\'list\';draw()">⚠️ Sin cuenta</button><button class="fchip'+(sc==="todas"?' on':'')+'" onclick="S.link_scope=\'todas\';S.link_modal=\'list\';draw()">Todas</button></div>';
    if(!arr.length)h+='<p class="note">No hay personas con ese filtro.</p>';
    arr.forEach(function(p){
      var lv=p.level?(' · Nivel '+p.level+' · Paso '+(p.step||1)):'';
      h+='<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line);gap:8px"><span class="grow"><b>'+esc(p.name)+'</b><br><small style="color:var(--mute)">'+esc(p.cell||'Sin célula')+lv+'</small></span><button class="chip" onclick="S.link_modal='+p.id+';S.link_q=\'\';draw()">'+(p.user_id?'✅ Cambiar':'Vincular')+'</button></div>';
    });
    if(total>arr.length)h+='<p class="note">Mostrando 40 de '+total+'. Usa el buscador para acotar.</p>';
  }else{
    var person=P.filter(function(x){return x.id===m})[0];
    if(!person){return h+'<p class="note">Persona no encontrada.</p></div></div>'}
    var cur=person.user_id?EQ.filter(function(q){return q.id===person.user_id})[0]:null;
    h+='<button class="btn alt sm" style="margin:8px 0" onclick="S.link_modal=\'list\';draw()">← Volver a la lista</button>';
    h+='<p style="margin:4px 0"><b>'+esc(person.name)+'</b></p>';
    if(person.user_id){
      h+='<p class="note" style="margin:4px 0">Cuenta actual: <b>'+(cur?profileLabel(cur):'(cuenta no visible) '+esc(String(person.user_id).slice(0,8)))+'</b></p>';
      h+='<button class="btn alt sm" style="margin:6px 0" onclick="unlinkPerson('+person.id+')">🔓 Quitar vínculo</button>';
    }
    var q2=normPersonName(S.link_q||"").trim(),myNm=normPersonName(person.name);
    var cands=EQ.filter(function(q){return!q2||normPersonName((q.name||"")+" "+(q.email||"")).indexOf(q2)>-1});
    cands.sort(function(a,b){return(normPersonName(b.name)===myNm?1:0)-(normPersonName(a.name)===myNm?1:0)});
    h+='<input id="link_inp" type="search" placeholder="🔍 Buscar cuenta por nombre..." value="'+esc(S.link_q||"")+'" oninput="linkSearch(\'link_q\',this.value)" style="margin:8px 0">';
    if(!cands.length)h+='<p class="note">No hay cuentas con ese nombre.</p>';
    cands.slice(0,30).forEach(function(q){
      var used=P.filter(function(x){return x.user_id===q.id&&x.id!==person.id})[0];
      var sug=normPersonName(q.name)===myNm;
      h+='<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line);gap:8px"><span class="grow">'+profileLabel(q)+(sug?' <span class="pill" style="background:#2F9E5B;font-size:12px">Sugerida</span>':'')+(used?'<br><small style="color:#B45309">Ya vinculada a '+esc(used.name)+'</small>':'')+'</span>'+
        (used?'':'<button class="chip" onclick="linkPersonToAccount('+person.id+',\''+q.id+'\')">Vincular</button>')+'</div>';
    });
  }
  return h+'</div></div>';
}
function renderDiscipuladoHub(embedded){
  if(!canAccessLessonsAndExams()){
    return '<div class="card t-ambar"><h3>🔒 Acceso restringido</h3><p class="note">No tienes permiso para ver las lecciones ni responder los exámenes.</p></div>';
  }
  var myPersonRec=findMyDiscipleRecord();
  if(!S.dl_lv){
    S.dl_lv=(myPersonRec&&myPersonRec.level>=1&&myPersonRec.level<=3)?myPersonRec.level:1;
  }
  var curLv=S.dl_lv||1;
  var list=levelLessons(curLv);
  if(S.dl_open!==null){
    var cur=list.filter(function(x){return x.id===S.dl_open})[0];
    if(!cur){
      cur=DL.filter(function(x){return x.id===S.dl_open})[0];
      if(cur){S.dl_lv=cur.level||1;curLv=S.dl_lv;list=levelLessons(curLv);}
    }
    if(cur){markLessonOpened(cur.id);return renderLessonReader(cur,list)}
    S.dl_open=null;
  }
  var stepsOnly=list.filter(function(x){return !x.is_final});
  var doneCount=stepsOnly.filter(function(x){return isLessonDone(x.id,curLv)}).length;
  var finalItem=list.filter(function(x){return x.is_final})[0];
  var graduated=finalItem&&isLessonDone(finalItem.id,curLv);
  var pct=stepsOnly.length?Math.round((doneCount/stepsOnly.length)*100):0;
  if(!S.grad_name)S.grad_name=ME.name||U.email;

  var LV_META={
    1:{icon:"📘",name:"Nivel 1 · Básico",col:"#1565C0"},
    2:{icon:"📗",name:"Nivel 2 · Crecimiento",col:"#00897B"},
    3:{icon:"📙",name:"Nivel 3 · Liderazgo",col:"#8E4FC7"}
  };

  var h=embedded?renderProgressSwitch("mine"):'';

  // ---- Cabecera con estado de sincronización ----
  h+='<div class="card"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><h3 style="margin:0;flex:1">📖 Discipulado</h3>'+syncStatusPill()+'</div>';
  h+='<p class="note" style="margin:6px 0 0">'+(myPersonRec&&myPersonRec.lvl?'En el tablero: <b>'+esc(myPersonRec.lvl)+'</b>':'Aún no apareces en el tablero de discipulado.')+'</p></div>';

  // ---- Tarjeta "Tu próximo paso" ----
  var nxt=null;
  for(var ni=0;ni<list.length;ni++){
    if(!isLessonDone(list[ni].id,curLv)){nxt={l:list[ni],idx:ni};break}
  }
  h+='<div class="dl-hero no-print">';
  if(graduated||!nxt){
    h+='<h3>🎓 Nivel '+curLv+' completado</h3><p>¡Felicitaciones! Terminaste '+esc(LV_META[curLv].name)+'.</p>';
    if(curLv<3)h+='<button class="btn" onclick="S.dl_lv='+(curLv+1)+';S.dl_collapsed=false;S.dl_open=null;draw()">Ir al Nivel '+(curLv+1)+' →</button>';
  }else{
    var nl=nxt.l,ninfo=lessonStateInfo(nl,nxt.idx,list,curLv),natt=examAttemptsInfo(nl,curLv);
    var nTitle=lessonShortTitle(nl,curLv);
    h+='<p style="font-size:14px;letter-spacing:.4px;text-transform:uppercase;margin:0">Tu próximo paso</p>';
    h+='<h3>'+nTitle+'</h3>';
    h+='<p>'+titleParts(nl,curLv).sub+'</p>';
    if(ninfo.state==="lock"){
      h+='<p>🔒 Bloqueada: aprueba primero el autoexamen del paso anterior.</p>';
    }else if(natt.attempts>0&&!natt.passed){
      h+='<p>🔁 Intento #'+(natt.attempts+1)+': el puntaje máximo será <b>'+attemptCeiling(natt.attempts+1)+'%</b>. Necesitas mínimo 70%.</p>';
      h+='<button class="btn" onclick="S.dl_open='+nl.id+';S.dl_ans={};draw()">🔁 Reintentar evaluación (tope '+attemptCeiling(natt.attempts+1)+'%)</button>';
    }else if(ninfo.state==="exam"){
      h+='<p>📝 Listo para examen: presenta el autoexamen (mínimo 70%) para sincronizar tu tablero y habilitar el siguiente paso.</p>';
      h+='<button class="btn" onclick="S.dl_open='+nl.id+';S.dl_ans={};draw()">📝 Presentar autoexamen</button>';
    }else{
      h+='<p>📖 Lee la lección y al final presenta el autoexamen para avanzar.</p>';
      h+='<button class="btn" onclick="S.dl_open='+nl.id+';S.dl_ans={};draw()">▶ Continuar: '+nTitle+'</button>';
    }
    h+='<p style="font-size:14px;margin-top:8px">'+doneCount+' de '+stepsOnly.length+' aprobadas · '+pct+'%</p>';
  }
  h+='</div>';

  h+=renderIdentityShowcase(myPersonRec);

  h+='<div class="card" style="padding:12px 14px">';
  h+='<button class="btn alt sm no-print" style="margin:0" onclick="resyncStoredExamResults(true)">🔄 Sincronizar resultados de autoexamen con el tablero</button>';
  if(isPastor()){
    h+='<button class="btn alt no-print" onclick="S.dl_view=\'editor\';S.dl_ed=null;draw()">✏️ Administrar / Subir Lecciones (Niveles 1, 2 y 3)</button>';
  }
  h+='</div>';

  if(graduated){
    h+=renderGradCard(S.grad_name,curLv);
  }

  // ---- Niveles en acordeón: solo el nivel activo abierto ----
  [1,2,3].forEach(function(lvNum){
    var ll=levelLessons(lvNum);
    var so=ll.filter(function(x){return !x.is_final});
    var dc=so.filter(function(x){return isLessonDone(x.id,lvNum)}).length;
    var pc=so.length?Math.round(dc/so.length*100):0;
    var isOpen=(lvNum===curLv&&!S.dl_collapsed);
    var meta=LV_META[lvNum];
    h+='<button class="dl-lvbar no-print'+(isOpen?' open':'')+'" aria-expanded="'+isOpen+'" onclick="'+(lvNum===curLv?'S.dl_collapsed=!S.dl_collapsed':'S.dl_lv='+lvNum+';S.dl_collapsed=false')+';S.dl_open=null;S.dl_ans={};draw()">'+
      '<span style="font-size:24px">'+meta.icon+'</span>'+
      '<span style="flex:1"><b>'+esc(meta.name)+'</b><br><small style="color:var(--mute)">'+(so.length?(dc+'/'+so.length+' completadas · '+pc+'%'):'Sin lecciones aún')+'</small>'+
      '<span class="dl-mini"><i style="width:'+pc+'%;background:'+meta.col+'"></i></span></span>'+
      '<span style="font-size:18px">'+(isOpen?'▲':'▼')+'</span></button>';
    if(!isOpen)return;
    if(!ll.length){
      h+='<div class="card"><p class="note">Aún no hay lecciones cargadas para el <b>Nivel '+lvNum+'</b>.'+(isPastor()?' Toca <b>Administrar / Subir Lecciones</b> para crearlas.':' El pastor las habilitará próximamente.')+'</p></div>';
      return;
    }
    h+='<div class="dl-grid no-print">'+ll.map(function(l,idx){return renderStepSquare(l,idx,ll,lvNum)}).join("")+'</div>';
  });
  return h;
}

// ===== EDITOR DE LECCIONES PARA EL PASTOR (NIVELES 1, 2 Y 3) =====
function openLessonEditor(id){
  var curLv=S.dl_lv||1;
  if(id===0){
    var nextStep=levelLessons(curLv).filter(function(x){return !x.is_final&&x.step>0}).length+1;
    S.dl_ed={id:0,level:curLv,step:nextStep,title:"",content_html:"",is_final:false};
    S.dl_q=[{q:"",o:["","",""],a:0}];
  }else{
    var l=DL.filter(function(x){return x.id===id})[0];if(!l)return;
    S.dl_ed=Object.assign({},l);
    S.dl_ed.level=l.level||curLv;
    S.dl_q=Array.isArray(l.quiz)&&l.quiz.length?JSON.parse(JSON.stringify(l.quiz)):[{q:"",o:["","",""],a:0}];
  }
  draw();
}
function syncEditorDraft(){
  if(!S.dl_ed)return;
  if($("ed_lv"))S.dl_ed.level=parseInt($("ed_lv").value)||1;
  if($("ed_step"))S.dl_ed.step=parseInt($("ed_step").value)||1;
  if($("ed_fin"))S.dl_ed.is_final=$("ed_fin").checked;
  if($("ed_tit"))S.dl_ed.title=$("ed_tit").value;
  if($("ed_cnt"))S.dl_ed.content_html=$("ed_cnt").value;
  S.dl_q.forEach(function(item,qi){
    if($("ed_q_"+qi))item.q=$("ed_q_"+qi).value;
    item.o.forEach(function(_,oi){if($("ed_o_"+qi+"_"+oi))item.o[oi]=$("ed_o_"+qi+"_"+oi).value});
    if($("ed_a_"+qi))item.a=parseInt($("ed_a_"+qi).value)||0;
  });
}
function renderLessonEditor(){
  var curLv=S.dl_lv||1;
  var h='<button class="btn alt" style="margin:8px 0" onclick="S.dl_view=\'lessons\';S.dl_ed=null;draw()">← Volver a Lecciones Nivel '+curLv+'</button>';
  if(S.dl_ed===null){
    var list=levelLessons(curLv);
    h+='<div class="card"><h3>✏️ Editor de Lecciones · Niveles 1, 2 y 3</h3><p class="note">Selecciona el nivel para subir, ordenar o editar cada lección y sus preguntas de autoexamen.</p>';
    h+='<div class="chips" style="margin:8px 0">';
    [1,2,3].forEach(function(lvNum){
      h+='<button class="chip" aria-pressed="'+(curLv===lvNum)+'" onclick="S.dl_lv='+lvNum+';draw()">Nivel '+lvNum+' ('+levelLessons(lvNum).length+')</button>';
    });
    h+='</div>';
    h+='<button class="btn" onclick="openLessonEditor(0)">➕ Nueva lección en Nivel '+curLv+'</button></div>';
    h+=list.length?list.map(function(l){
      return'<div class="card row"><span class="av" style="background:'+(l.is_final?"#D6336C":"#1565C0")+'">'+(l.is_final?"🎓":l.step)+'</span><span class="grow"><b>'+(l.is_final?esc(l.title):"Paso "+l.step+": "+esc(l.title))+'</b><small>Nivel '+(l.level||curLv)+' · '+((l.quiz||[]).length)+' pregunta(s) en autoexamen</small></span>'+(l.id>0?'<button class="chip" onclick="openLessonEditor('+l.id+')">Editar</button>':'<span class="pill" style="background:#2F9E5B">Base fija</span>')+'</div>';
    }).join(""):'<p class="note">Aún no hay pasos creados en el Nivel '+curLv+'. Toca <b>Nueva lección en Nivel '+curLv+'</b> para subir el Paso 1.</p>';
    return h;
  }
  var e=S.dl_ed;
  var edLv=e.level||curLv;
  h+='<div class="card"><h3>'+(e.id?"Editar lección":"Nueva lección · Nivel "+edLv)+'</h3>';
  h+='<label>Nivel del discipulado</label><select id="ed_lv"><option value="1"'+(edLv===1?" selected":"")+'>📘 Nivel 1 · Básico</option><option value="2"'+(edLv===2?" selected":"")+'>📗 Nivel 2 · Crecimiento</option><option value="3"'+(edLv===3?" selected":"")+'>📙 Nivel 3 · Liderazgo</option></select>';
  h+='<label>Número de paso / lección</label><input id="ed_step" type="number" min="0" max="20" value="'+e.step+'">';
  h+='<label style="display:flex;gap:8px;align-items:center"><input id="ed_fin" type="checkbox" style="width:22px;height:22px"'+(e.is_final?" checked":"")+'> Es el Resumen + Examen Final del Nivel '+edLv+'</label>';
  h+='<label>Título de la lección</label><input id="ed_tit" value="'+esc(e.title)+'" placeholder="Ej. Una nueva vida en Cristo">';
  h+='<label>Contenido / Enseñanza (puedes pegar texto, HTML o &lt;iframe src="..."&gt;)</label><textarea id="ed_cnt" rows="7" placeholder="Escribe aquí la enseñanza bíblica del paso...">'+esc(e.content_html)+'</textarea>';
  h+='</div>';

  h+='<div class="card"><h3>📝 Preguntas del Autoexamen</h3><p class="note">Configura las preguntas que el discípulo debe aprobar para desbloquear el siguiente paso (si usas un autoexamen HTML externo en iframe, puedes dejar esto vacío).</p>';
  S.dl_q.forEach(function(q,qi){
    h+='<div style="border-top:1px solid var(--line);padding-top:10px;margin-top:10px">';
    h+='<div style="display:flex;justify-content:space-between;align-items:center"><b>Pregunta '+(qi+1)+'</b>'+(S.dl_q.length>1?'<button class="chip" onclick="syncEditorDraft();S.dl_q.splice('+qi+',1);draw()">Quitar</button>':'')+'</div>';
    h+='<input id="ed_q_'+qi+'" value="'+esc(q.q)+'" placeholder="Escribe la pregunta..." style="margin-top:6px">';
    q.o.forEach(function(opt,oi){
      h+='<input id="ed_o_'+qi+'_'+oi+'" value="'+esc(opt)+'" placeholder="Opción '+(oi+1)+'" style="margin-top:6px">';
    });
    h+='<label>Respuesta correcta</label><select id="ed_a_'+qi+'">'+q.o.map(function(_,oi){return'<option value="'+oi+'"'+(q.a===oi?" selected":"")+'>Opción '+(oi+1)+'</option>'}).join("")+'</select>';
    h+='</div>';
  });
  h+='<button class="btn alt" onclick="syncEditorDraft();S.dl_q.push({q:\'\',o:[\'\',\'\',\'\'],a:0});draw()">➕ Agregar otra pregunta</button>';
  h+='</div>';

  h+='<button class="btn" onclick="saveLessonEditor()">💾 Guardar lección</button>';
  if(e.id)h+='<button class="btn alt" onclick="deleteLessonEditor('+e.id+')">🗑️ Eliminar lección</button>';
  h+='<button class="btn alt" onclick="S.dl_ed=null;draw()">Cancelar</button>';
  return h;
}
async function saveLessonEditor(){
  syncEditorDraft();
  var e=S.dl_ed;
  if(!e.title.trim()){toast("Escribe el título de la lección");return}
  var cleanQuiz=S.dl_q.filter(function(q){return q.q.trim()&&q.o.some(function(x){return x.trim()})}).map(function(q){
    return{q:q.q.trim(),o:q.o.map(function(x){return x.trim()||"—"}),a:q.a}
  });
  var targetLv=parseInt(e.level,10)||1;
  var payload={level:targetLv,step:e.step,title:e.title.trim(),content_html:e.content_html.trim(),quiz:cleanQuiz,is_final:!!e.is_final,updated_at:new Date().toISOString()};
  var r=e.id?await SB.from("disciple_lessons").update(payload).eq("id",e.id):await SB.from("disciple_lessons").insert(payload);
  if(r.error){toast("No se pudo guardar: "+r.error.message);return}
  S.dl_lv=targetLv;
  await load();
  S.dl_ed=null;
  toast("Lección guardada en Nivel "+targetLv);
  draw();
}
async function deleteLessonEditor(id){
  if(!confirm("¿Eliminar esta lección?"))return;
  var r=await SB.from("disciple_lessons").delete().eq("id",id);
  if(r.error){toast("Error: "+r.error.message);return}
  await load();
  S.dl_ed=null;
  toast("Lección eliminada");
  draw();
}

function canEdit(p){return isPastor()||(isCellLeaderOrAsst()&&p.cell===ME.cell)}
async function delp(){var p=P.filter(function(x){return x.id===S.sel})[0];if(!p)return;if(!confirm("¿Eliminar a "+p.name+" definitivamente? También se borrará su historial de asistencia y no se puede deshacer."))return;
var r=await SB.from("people").delete().eq("id",p.id);if(r.error){toast("No se pudo eliminar: "+r.error.message);return}await load();S.sel=null;toast("Persona eliminada");draw()}

function equipo(){
  var o=function(a,v){return a.map(function(x){return'<option'+(x===v?" selected":"")+'>'+x+'</option>'}).join("")};
  var reglas='<p class="note">Puedes asignar uno o varios roles: Pastor, Líder de célula, Asistente de líder, Líder de alabanza, Asistencia de alabanza, Líder de servidores, Coordinador (publica avisos y eventos, y edita cumpleaños sin ver datos restringidos de miembros), Discipulador, Servidor y Miembro. Solo el Pastor ve Finanzas; el Pastor, el Líder de alabanza y Asistencia de alabanza pueden ver y editar el inventario de instrumentos.</p>';
  var h='<button class="btn alt" style="margin:8px 0" onclick="switchTab(\'ini\')">← Volver a Inicio</button><div class="card"><h3>⚙️ Equipo de líderes ('+EQ.length+')</h3></div>'+foldBtn("eq_reg","📜","Reglas de roles y permisos",null,"#1565C0",reglas,false);
  return h+EQ.map(function(q){
    var me=q.id===U.id;
    var qRoles=Array.isArray(q.roles)&&q.roles.length?q.roles:[q.role||"pendiente"];
    var rLbl=qRoles.map(function(r){return(ROLE_META[r]&&ROLE_META[r].lbl)||r}).join(", ");
    var checks=RO.map(function(r){
      var rk=r[0],checked=qRoles.indexOf(rk)>-1;
      return'<label style="display:flex;gap:8px;align-items:center;font-weight:600;margin:6px 0"><input type="checkbox" class="qchk_'+q.id+'" value="'+rk+'" style="width:20px;height:20px"'+(checked?" checked":"")+(me&&rk==="pastor"?" disabled":"")+'> '+r[1]+'</label>';
    }).join("");
    var body='<label>Roles asignados</label><div>'+checks+'</div><label>Célula</label><select id="qc'+q.id+'"><option value="">Sin célula</option>'+o(CELLS,q.cell)+'</select><button class="btn" onclick="saveq(\''+q.id+'\')">💾 Guardar cambios</button>';
    return foldBtn("eq_"+q.id,ROL_EMO[qRoles[0]]||"👤",esc(q.name||"Sin nombre")+(me?" (tú)":""),rLbl,qRoles.indexOf("pendiente")>-1?"#E07B12":"#2F9E5B",body,qRoles.indexOf("pendiente")>-1);
  }).join("")}
function mapDbRole(selRoles){
  var STD=["pastor","lider","coordinador","discipulador","servidor","discipulo","pendiente"];
  for(var i=0;i<selRoles.length;i++){
    if(STD.indexOf(selRoles[i])>-1)return selRoles[i];
  }
  if(selRoles.indexOf("lider_celula")>-1||selRoles.indexOf("asistente_lider")>-1)return"lider";
  if(selRoles.indexOf("miembro")>-1)return"discipulo";
  if(selRoles.indexOf("tesorero")>-1||selRoles.indexOf("lider_alabanza")>-1||selRoles.indexOf("asistencia_alabanza")>-1||selRoles.indexOf("lider_servidores")>-1)return"servidor";
  return"pendiente";
}
async function saveq(id){
  var boxes=Array.prototype.slice.call(document.querySelectorAll(".qchk_"+id));
  var selRoles=boxes.filter(function(b){return b.checked}).map(function(b){return b.value});
  if(id===U.id&&selRoles.indexOf("pastor")<0)selRoles.unshift("pastor");
  if(!selRoles.length)selRoles=["pendiente"];
  var dbRole=mapDbRole(selRoles);
  var payload={role:dbRole,roles:selRoles,cell:$("qc"+id).value||null};
  var r=await SB.from("profiles").update(payload).eq("id",id);
  if(r.error&&r.error.message&&r.error.message.indexOf('column "roles"')>-1){
    r=await SB.from("profiles").update({role:dbRole,cell:$("qc"+id).value||null}).eq("id",id);
    if(!r.error){
      try{var m=lget("role_combos",{});m[id]=selRoles;lset("role_combos",m);}catch(e){}
      await load();toast("Roles guardados (ejecuta el SQL para persistir roles múltiples en BD)");draw();return;
    }
  }
  if(r.error){toast(r.error.message.indexOf("max_coordinadores")>-1?"Ya hay 2 coordinadores. Cambia primero el rol de uno de ellos.":"No se pudo guardar: "+r.error.message);return}
  await load();toast("Equipo actualizado");draw()
}

// ===== RECEPTOR postMessage + RESPALDO localStorage + SINCRONIZACIÓN TABLERO-LECCIONES (NIVELES 1, 2 Y 3) =====
var EXAM_NEXT_MAP = {
  "BASPRE1": { level: 1, step: 0, nextStep: 1, nextTitle: "Lección 1", badgeFallback: "🏅 Insignia de Identidad · Base Previa 1" },
  "BASPRE2": { level: 1, step: 0, nextStep: 1, nextTitle: "Lección 1", badgeFallback: "🏅 Insignia de Identidad · Base Previa 2" },
  "N1P1": { level: 1, step: 1, nextStep: 2, nextTitle: "Lección 2", badgeFallback: "🏅 Insignia de Identidad · N1P1" },
  "N1P1LEC": { level: 1, step: 1, nextStep: 2, nextTitle: "Lección 2", badgeFallback: "🏅 Insignia de Identidad · N1P1" },
  "N1P1_AUTOEXAMEN": { level: 1, step: 1, nextStep: 2, nextTitle: "Lección 2", badgeFallback: "🏅 Insignia de Identidad · N1P1" },
  "Ex/N1P1_Autoexamen.html": { level: 1, step: 1, nextStep: 2, nextTitle: "Lección 2", badgeFallback: "🏅 Insignia de Identidad · N1P1" }
};

function normalizeExamLessonKey(rawId) {
  var s = String(rawId || "").trim();
  if (!s) return "";
  var clean = s.split("?")[0].split("#")[0];
  var base = clean.split("/").pop().replace(/\.html?$/i, "").replace(/_Autoexamen$/i, "").replace(/Lec$/i, "");
  var upper = base.toUpperCase();
  var mCode = upper.match(/(N\d+P\d+|N\d+RESGEN|BASPRE\d+)/);
  if (mCode) return mCode[1];
  return upper;
}

function resolveNextLessonForExam(rawId) {
  var s = String(rawId || "").trim();
  if (EXAM_NEXT_MAP[s]) return EXAM_NEXT_MAP[s];
  var norm = normalizeExamLessonKey(s);
  if (EXAM_NEXT_MAP[norm]) return EXAM_NEXT_MAP[norm];
  var mRes = norm.match(/^N(\d+)RESGEN$/i);
  if (mRes) {
    var rLv = parseInt(mRes[1], 10);
    return {
      level: rLv,
      step: rLv === 1 ? 8 : 12,
      nextStep: 1,
      isFinal: true,
      nextTitle: "Nivel " + (rLv + 1) + " · Paso 1",
      badgeFallback: "🛡️ Escudo de la Fe · Nivel " + rLv + " Completado"
    };
  }
  var m = norm.match(/^N(\d+)P(\d+)$/i);
  if (m) {
    var lv = parseInt(m[1], 10);
    var st = parseInt(m[2], 10);
    return {
      level: lv,
      step: st,
      nextStep: st + 1,
      nextTitle: "Nivel " + lv + " · Lección " + (st + 1),
      badgeFallback: "🏅 Insignia de Identidad · " + norm
    };
  }
  return { level: 1, step: 1, nextStep: 2, nextTitle: "Lección 2", badgeFallback: "🏅 Insignia de Identidad" };
}

function getExamGradesStore() {
  return lget("exam_grades", {});
}

function getExamBadgesStore() {
  return lget("exam_badges", {});
}

function getUnlockedLessonsStore() {
  return lget("unlocked_lessons", {});
}

function recordExamAttempt(payload){
  try{
    if(!payload||typeof payload!=="object")return;
    var raw=payload.lessonId||payload.lesson_id||payload.id;
    if(!raw)return;
    var key=normalizeExamLessonKey(raw)||String(raw);
    var nota=Number(payload.nota!=null?payload.nota:payload.score);
    if(!isFinite(nota))return;
    var h=lget("exam_hist",{});
    var arr=Array.isArray(h[key])?h[key]:[];
    var n=Number(payload.intentos)||(arr.length+1);
    if(!arr.some(function(x){return x.n===n})){
      arr.push({n:n,nota:nota,ok:payload.aprobado===true||(payload.aprobado===undefined&&nota>=70),t:new Date().toISOString()});
    }
    arr.sort(function(a,b){return a.n-b.n});
    h[key]=arr.slice(-8);
    lset("exam_hist",h);
  }catch(e){}
}
async function persistExamApproval(payload, opts) {
  opts = opts || {};
  if (!payload || typeof payload !== "object") return false;
  var rawLessonId = payload.lessonId || payload.lesson_id || payload.id || "N1P1";
  var normKey = normalizeExamLessonKey(rawLessonId) || String(rawLessonId);
  var nota = Number(payload.nota != null ? payload.nota : (payload.score != null ? payload.score : 0));
  var aprobado = payload.aprobado === true || (payload.aprobado === undefined && nota >= 70);
  if (!aprobado) return false;

  var cfg = resolveNextLessonForExam(rawLessonId);
  var targetLv = parseInt(payload.level, 10) || cfg.level || 1;
  var completedStep = payload.step != null ? parseInt(payload.step, 10) : cfg.step;
  var nextStep = payload.nextStep != null ? parseInt(payload.nextStep, 10) : cfg.nextStep;
  var isFinalExam = !!(payload.isFinal || payload.esIntegrador || cfg.isFinal);
  var userScope = (U && U.id) ? U.id : "local";
  recordExamAttempt(payload);

  // 1. Guardar nota y medalla en localStorage (y respaldo por usuario)
  var medallaCalc = payload.medalla || (nota >= 95 ? "Diamante" : (nota >= 85 ? "Oro" : (nota >= 75 ? "Plata" : "Bronce")));
  var gradeEntry = {
    lessonId: rawLessonId,
    normKey: normKey,
    level: targetLv,
    step: completedStep,
    nota: nota,
    aprobado: true,
    medalla: medallaCalc,
    intentos: payload.intentos || (getExamGradesStore()[normKey] && getExamGradesStore()[normKey].intentos) || 1,
    stats: payload.stats || (getExamGradesStore()[normKey] && getExamGradesStore()[normKey].stats) || null,
    updatedAt: new Date().toISOString()
  };
  var grades = getExamGradesStore();
  grades[rawLessonId] = gradeEntry;
  grades[normKey] = gradeEntry;
  lset("exam_grades", grades);
  lset("exam_grades_" + userScope + "_" + normKey, gradeEntry);

  // 2. Registrar insignia de identidad (con nivel y estrella si aplica)
  var prevBadge = getExamBadgesStore()[normKey];
  var badgeBase = payload.insigniaIdentidad || payload.badge || (prevBadge && prevBadge.insignia) || cfg.badgeFallback;
  var badgeLevel = payload.nivelIdentidad || payload.badgeLevel || (prevBadge && prevBadge.nivel) || 1;
  var hasStar = !!(payload.insigniaEstrella || payload.hasStar || (prevBadge && prevBadge.estrella));
  var badgeFormatted = (hasStar ? "⭐ " : "🏅 ") + badgeBase + " (Nv." + badgeLevel + ")";
  var badgeRecord = {
    lessonId: rawLessonId,
    normKey: normKey,
    level: targetLv,
    insignia: badgeBase,
    nivel: badgeLevel,
    estrella: hasStar,
    nota: nota,
    updatedAt: new Date().toISOString()
  };
  var badgeData = {
    key: normKey, i: badgeBase, n: badgeLevel, e: hasStar, nota: nota, m: medallaCalc,
    st: gradeEntry.stats, at: gradeEntry.intentos,
    h: ((lget("exam_hist", {})[normKey]) || []).map(function(x){ return x.nota; }).slice(-6),
    t: new Date().toISOString()
  };
  var badges = getExamBadgesStore();
  badges[normKey] = badgeRecord;
  badges[rawLessonId] = badgeRecord;
  lset("exam_badges", badges);

  // 3. Desbloquear automáticamente la siguiente lección tanto por paso como por índice en lista
  var unlocked = getUnlockedLessonsStore();
  var lvList = levelLessons(targetLv);
  var matchedIdx = -1;
  for (var i = 0; i < lvList.length; i++) {
    var item = lvList[i];
    var itemNorm = normalizeExamLessonKey(item.title || "");
    if ((itemNorm && itemNorm === normKey) || item.step === completedStep) {
      matchedIdx = i;
      saveLocalLessonDone(item.id);
    }
  }
  // Si el examen aprobado corresponde a la primera lección real (N1P1) y Base Previa 1 está en idx 0 (step 0), marcamos Base Previa 1 y Paso 1 como completados y desbloqueamos Paso 2 y el siguiente índice
  if (targetLv === 1 && completedStep >= 1) {
    saveLocalLessonDone(-101);
    if (lvList[0] && lvList[0].step <= 1) saveLocalLessonDone(lvList[0].id);
    if (lvList[1] && lvList[1].step <= 1) saveLocalLessonDone(lvList[1].id);
  }
  var effectiveNextStep = nextStep;
  if (matchedIdx > -1 && matchedIdx + 1 < lvList.length) {
    var nextByIdx = lvList[matchedIdx + 1];
    unlocked["lv" + targetLv + "_idx_" + (matchedIdx + 1)] = true;
    if (nextByIdx && nextByIdx.step > effectiveNextStep) {
      effectiveNextStep = nextByIdx.step;
    }
  }
  unlocked[normKey] = {
    unlockedNext: true,
    level: targetLv,
    nextStep: effectiveNextStep,
    nextTitle: cfg.nextTitle,
    sourceLessonId: rawLessonId,
    unlockedAt: new Date().toISOString()
  };
  unlocked["lv" + targetLv + "_step_" + effectiveNextStep] = true;
  unlocked["N" + targetLv + "P" + effectiveNextStep] = true;
  if (targetLv === 1) unlocked["step_" + effectiveNextStep] = true;
  lset("unlocked_lessons", unlocked);

  // 4. Sincronizar con el Tablero (people + disciple_progress + RPC), confirmando que se guardó
  var resultFlag = true;
  if (SB && U) {
    var markKey = normKey + "|" + targetLv;
    if (opts.fromScan && isSyncMarked(U.id, markKey)) return "done";
    var targetLesson = lvList.filter(function(l) {
      return l.id > 0 && (l.step === completedStep || (l.title && normalizeExamLessonKey(l.title) === normKey));
    })[0];
    var item = {
      uid: U.id,
      lessonId: (targetLesson && targetLesson.id > 0) ? targetLesson.id : 0,
      level: targetLv,
      step: targetLesson ? targetLesson.step : completedStep,
      score: nota,
      badge: badgeFormatted,
      nextStep: effectiveNextStep,
      isFinal: isFinalExam,
      badgeData: badgeData
    };
    var okPush = await pushProgressToDb(item);
    if (okPush) {
      markSynced(U.id, markKey);
      if (!opts.skipReload) { await reloadDiscipleship(); }
    } else {
      if (!opts.fromScan) queueProgress(item);
      resultFlag = "pending";
    }
  }

  return resultFlag;
}

// Escaneo proactivo de resultados de autoexamen guardados en localStorage (por si se abrió en otra pestaña o se recargó la app)
async function resyncStoredExamResults(showFeedback) {
  var syncedCount = 0, pushedNow = 0;
  try {
    var candidates = [];
    await flushPendingSync();
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (!k) continue;
      if (/exam|autoexamen|n1p1|baspre|iccvgd_last/i.test(k)) {
        try {
          var obj = JSON.parse(localStorage.getItem(k));
          // Estado propio del autoexamen (iccvgd_exam_N1P1 = {passed, lastScore, attempts}).
          // Solo se usa al tocar el botón de sincronizar, porque no está ligado a un usuario.
          var mEx = k.match(/^iccvgd_exam_([A-Za-z0-9_\-]+)$/i);
          if (mEx && obj && obj.passed === true) {
            if (showFeedback) {
              // Insignia específica: el examen guarda en iccvgd_identity_badges_v1 en cuál de las
              // 4 dimensiones (Libro Abierto, Escudo, Fuego, Corona) quedó cada lección y en qué nivel.
              var dimNames = { libro_abierto: "Libro Abierto", escudo: "Escudo", fuego: "Fuego", corona: "Corona" };
              var bName, bLv = 1;
              try {
                var idb = JSON.parse(localStorage.getItem("iccvgd_identity_badges_v1") || "null");
                if (idb) {
                  Object.keys(dimNames).forEach(function(dk) {
                    var arrB = idb[dk];
                    if (Array.isArray(arrB)) {
                      var ixB = arrB.indexOf(mEx[1]);
                      if (ixB >= 0) { bName = dimNames[dk]; bLv = Math.min(4, ixB + 1); }
                    }
                  });
                }
              } catch (eB) {}
              candidates.push({
                type: "EXAM_COMPLETED",
                lessonId: mEx[1],
                nota: (Number(obj.lastScore) >= 70 ? Number(obj.lastScore) : 70),
                aprobado: true,
                intentos: obj.attempts,
                insigniaIdentidad: bName,
                nivelIdentidad: bLv
              });
            }
            continue;
          }
          if (obj && typeof obj === "object") {
            if (obj.nota != null || obj.score != null || obj.aprobado === true) {
              candidates.push(obj);
            } else {
              Object.keys(obj).forEach(function(subK) {
                var sub = obj[subK];
                if (sub && typeof sub === "object" && (sub.nota != null || sub.score != null || sub.aprobado === true)) {
                  candidates.push(sub);
                }
              });
            }
          }
        } catch (e) {}
      }
    }
    var grades = getExamGradesStore();
    Object.keys(grades).forEach(function(gk) {
      if (grades[gk] && grades[gk].aprobado) candidates.push(grades[gk]);
    });
    for (var j = 0; j < candidates.length; j++) {
      var ok = await persistExamApproval(candidates[j], { skipReload: true, fromScan: true });
      if (ok === true || ok === "done") syncedCount++;
      if (ok === true) pushedNow++;
    }
    if (pushedNow > 0 && SB && U) {
      await reloadDiscipleship();
    }
  } catch (e) {}
  if (showFeedback) {
    if (syncedCount > 0) {
      toast("✅ " + syncedCount + " resultado(s) de autoexamen sincronizado(s) con el tablero");
      if (typeof draw === "function") draw();
    } else {
      toast("No se encontraron exámenes aprobados pendientes en este dispositivo");
    }
  }
  return syncedCount;
}

window.addEventListener("message", async function(event) {
  if (!event || !event.data || typeof event.data !== "object") return;
  var data = event.data;
  var isExamMsg = data.type === "EXAM_COMPLETED" || data.type === "AUTOEXAMEN_APROBADO" || data.type === "EXAM_PASSED" || data.type === "ICCVGD_EXAM_RESULT" || data.aprobado === true || data.nota != null || data.score != null;
  if (!isExamMsg) return;

  var nota = Number(data.nota != null ? data.nota : (data.score != null ? data.score : 0));
  var aprobado = data.aprobado === true || (data.aprobado === undefined && nota >= 70);
  recordExamAttempt(data);
  if (!aprobado) return;

  var rawId = data.lessonId || data.lesson_id || data.id || (S.dl_open ? ("L_" + S.dl_open) : "N1P1");
  var payloadCopy = Object.assign({}, data, { lessonId: rawId });
  var cfg = resolveNextLessonForExam(rawId);
  var ok = await persistExamApproval(payloadCopy);
  if (ok === "pending") {
    toast("🎉 ¡Aprobado (" + nota + "%)! " + cfg.nextTitle + " desbloqueada. ⚠️ El tablero se actualizará solo en cuanto el servidor responda.");
    if (typeof draw === "function") draw();
  } else if (ok) {
    toast("🎉 ¡Aprobado (" + nota + "%)! Tablero sincronizado · " + cfg.nextTitle + " desbloqueada");
    if (typeof draw === "function") draw();
  }
});

// Respaldo adicional: detecta escrituras en localStorage desde autoexámenes en el mismo dominio
window.addEventListener("storage", async function(ev) {
  if (!ev || !ev.key || !ev.newValue) return;
  if (/exam|autoexamen|n1p1|baspre|iccvgd_last/i.test(ev.key)) {
    try {
      var parsed = JSON.parse(ev.newValue);
      var ok = await persistExamApproval(parsed);
      if (ok && typeof draw === "function") draw();
    } catch (e) {}
  }
});
