// ============================================================
// MÓDULO: JUEGO DE CARTAS UNO MULTIJUGADOR
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

// ===== JUEGO DE CARTAS UNO MULTIJUGADOR =====
var UNO_COLORS=["R","B","G","Y"];
var UNO_CNAMES={R:"Rojo",B:"Azul",G:"Verde",Y:"Amarillo",W:"Comodín"};
var UNO_CHEX={R:"#E53935",B:"#1E88E5",G:"#43A047",Y:"#FBC02D",W:"#37474F"};

function buildUnoDeck(){
  var d=[];
  UNO_COLORS.forEach(function(c){
    d.push({c:c,v:"0"});
    ["1","2","3","4","5","6","7","8","9","+2","REV","SKIP"].forEach(function(v){
      d.push({c:c,v:v});
      d.push({c:c,v:v});
    });
  });
  for(var i=0;i<4;i++){
    d.push({c:"W",v:"WILD"});
    d.push({c:"W",v:"+4"});
  }
  for(var j=d.length-1;j>0;j--){
    var k=Math.floor(Math.random()*(j+1));
    var tmp=d[j];d[j]=d[k];d[k]=tmp;
  }
  return d;
}
function unoCardLabel(v){return v==="REV"?"⇄":(v==="SKIP"?"⊘":(v==="WILD"?"🌈":v))}
function canPlayUnoCard(card,topCard,curColor){
  if(!card||!topCard)return false;
  if(card.c==="W")return true;
  if(card.c===curColor)return true;
  if(card.v===topCard.v)return true;
  return false;
}
function stopUnoSync(){
  if(S.uno_poll){clearInterval(S.uno_poll);S.uno_poll=null;}
  if(S.uno_sub&&SB){try{SB.removeChannel(S.uno_sub);}catch(e){}S.uno_sub=null;}
}
function startUnoSync(roomId){
  stopUnoSync();
  if(!roomId||!SB)return;
  try{
    S.uno_sub=SB.channel("uno_room_"+roomId)
      .on("postgres_changes",{event:"*",schema:"public",table:"uno_games",filter:"id=eq."+roomId},function(payload){
        if(payload&&payload.new){
          S.uno_room=payload.new;
          lset("uno_active_room",payload.new);
          if(S.tab==="retos"&&S.uno_view)draw();
        }
      }).subscribe();
  }catch(e){}
  S.uno_poll=setInterval(function(){
    if(S.tab!=="retos"||!S.uno_view||!S.uno_room){stopUnoSync();return;}
    refreshUnoRoom(S.uno_room.id,true);
  },3000);
}
async function openUnoHub(){S.uno_view=true;S.uno_wild_idx=null;draw();await loadUnoRoomsAndRestore();}
function closeUnoHub(){stopUnoSync();S.uno_view=false;S.uno_wild_idx=null;draw();}

async function loadUnoRoomsAndRestore(){
  if(!SB)return;
  var r=await SB.from("uno_games").select("*").in("status",["waiting","playing","finished"]).order("updated_at",{ascending:false}).limit(25);
  if(!r.error&&Array.isArray(r.data)){
    S.uno_rooms=r.data;
    var myActive=r.data.filter(function(g){
      var pls=Array.isArray(g.players)?g.players:[];
      return g.status!=="finished"&&U&&pls.some(function(p){return p.id===U.id});
    })[0];
    if(myActive){
      S.uno_room=myActive;
      lset("uno_active_room",myActive);
      startUnoSync(myActive.id);
      toast("🔄 Partida recuperada: volviste a tu misma mano y turno");
      draw();
      return;
    }
    if(S.uno_room){
      var same=r.data.filter(function(g){return g.id===S.uno_room.id})[0];
      if(same){S.uno_room=same;startUnoSync(same.id);}
      else{S.uno_room=null;stopUnoSync();}
    }
    draw();
  }else{
    var saved=lget("uno_active_room",null);
    if(saved&&saved.players&&U&&saved.players.some(function(p){return p.id===U.id})){
      S.uno_room=saved;
      toast("⚠️ Tabla uno_games pendiente en Supabase: cargando respaldo local");
    }
    draw();
  }
}

async function refreshUnoRoom(roomId,silent){
  if(!SB)return;
  var r=await SB.from("uno_games").select("*").eq("id",roomId).single();
  if(!r.error&&r.data){
    var changed=JSON.stringify(S.uno_room)!==JSON.stringify(r.data);
    S.uno_room=r.data;
    lset("uno_active_room",r.data);
    if(changed&&S.tab==="retos"&&S.uno_view)draw();
  }else if(!silent){toast("No se pudo actualizar la sala");}
}

async function createUnoRoom(){
  if(!SB||!U)return;
  var code=Math.random().toString(36).substring(2,6).toUpperCase();
  var myName=(ME&&ME.name)?ME.name:(U.email||"Jugador");
  var payload={room_code:code,host_id:U.id,status:"waiting",players:[{id:U.id,name:myName,uno:false}],hands:{},deck:[],discard:[],current_color:"R",turn_index:0,direction:1,winner_name:null,last_action:myName+" creó la sala "+code,updated_at:new Date().toISOString()};
  var r=await SB.from("uno_games").insert(payload).select().single();
  if(r.error){toast("Ejecuta el SQL de uno_games en Supabase: "+r.error.message);return;}
  S.uno_room=r.data;lset("uno_active_room",r.data);startUnoSync(r.data.id);
  toast("Sala "+code+" creada. Comparte el código con los jóvenes.");draw();
}

async function joinUnoRoom(roomId,codeInput){
  if(!SB||!U)return;
  var target=null;
  if(roomId){
    var r1=await SB.from("uno_games").select("*").eq("id",roomId).single();
    if(!r1.error)target=r1.data;
  }else if(codeInput){
    var clean=codeInput.trim().toUpperCase();
    var r2=await SB.from("uno_games").select("*").eq("room_code",clean).in("status",["waiting","playing"]).order("created_at",{ascending:false}).limit(1);
    if(!r2.error&&r2.data&&r2.data.length)target=r2.data[0];
  }
  if(!target){toast("Sala no encontrada o ya finalizada");return;}
  var pls=Array.isArray(target.players)?target.players.slice():[];
  var already=pls.some(function(p){return p.id===U.id});
  if(already){
    S.uno_room=target;lset("uno_active_room",target);startUnoSync(target.id);
    toast("Reconectado a la sala "+target.room_code);draw();return;
  }
  if(target.status!=="waiting"){toast("Esta partida ya inició");return;}
  if(pls.length>=6){toast("La sala ya tiene el máximo de 6 jugadores");return;}
  var myName=(ME&&ME.name)?ME.name:(U.email||"Jugador");
  pls.push({id:U.id,name:myName,uno:false});
  var upd=await SB.from("uno_games").update({players:pls,last_action:myName+" se unió a la sala",updated_at:new Date().toISOString()}).eq("id",target.id).select().single();
  if(upd.error){toast("Error al entrar: "+upd.error.message);return;}
  S.uno_room=upd.data;lset("uno_active_room",upd.data);startUnoSync(upd.data.id);
  toast("Entraste a la sala "+upd.data.room_code);draw();
}

async function startUnoGame(){
  var g=S.uno_room;
  if(!g||!U||g.host_id!==U.id)return;
  var pls=Array.isArray(g.players)?g.players:[];
  if(pls.length<2){toast("Se necesitan al menos 2 jugadores para iniciar");return;}
  var deck=buildUnoDeck(),hands={};
  pls.forEach(function(p){p.uno=false;hands[p.id]=deck.splice(0,7);});
  var first=deck.pop();
  while(first&&first.c==="W"){deck.unshift(first);first=deck.pop();}
  var upd=await SB.from("uno_games").update({status:"playing",players:pls,hands:hands,deck:deck,discard:[first],current_color:first.c,turn_index:0,direction:1,winner_name:null,last_action:"¡Partida iniciada! Turno de "+pls[0].name,updated_at:new Date().toISOString()}).eq("id",g.id).select().single();
  if(upd.error){toast("No se pudo iniciar: "+upd.error.message);return;}
  S.uno_room=upd.data;lset("uno_active_room",upd.data);draw();
}

function nextUnoTurnIdx(cur,dir,total,step){var s=step||1;return(((cur+dir*s)%total)+total)%total;}
function drawFromUnoDeck(deck,discard,count){
  var pulled=[];
  for(var i=0;i<count;i++){
    if(!deck.length){
      if(discard.length>1){
        var top=discard.pop();
        while(discard.length){deck.push(discard.pop());}
        for(var j=deck.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1));var t=deck[j];deck[j]=deck[k];deck[k]=t;}
        discard.push(top);
      }else{deck=buildUnoDeck();}
    }
    if(deck.length)pulled.push(deck.pop());
  }
  return{pulled:pulled,deck:deck,discard:discard};
}

async function playUnoCard(cardIdx,chosenColor){
  var g=S.uno_room;
  if(!g||g.status!=="playing"||!U)return;
  var pls=JSON.parse(JSON.stringify(g.players||[]));
  var myIdx=pls.findIndex(function(p){return p.id===U.id});
  if(myIdx<0||g.turn_index!==myIdx){toast("Espera tu turno");return;}
  var hands=JSON.parse(JSON.stringify(g.hands||{}));
  var myHand=hands[U.id]||[];
  var card=myHand[cardIdx];
  var discard=JSON.parse(JSON.stringify(g.discard||[]));
  var topCard=discard[discard.length-1];
  if(!canPlayUnoCard(card,topCard,g.current_color)){toast("Esa carta no coincide con color ni símbolo");return;}
  if(card.c==="W"&&!chosenColor){S.uno_wild_idx=cardIdx;draw();return;}
  S.uno_wild_idx=null;
  myHand.splice(cardIdx,1);
  hands[U.id]=myHand;
  discard.push(card);
  var deck=JSON.parse(JSON.stringify(g.deck||[]));
  var dir=g.direction||1;
  var nPlayers=pls.length;
  var newColor=card.c==="W"?chosenColor:card.c;
  var myName=pls[myIdx].name;
  var actionTxt=myName+" jugó "+UNO_CNAMES[newColor]+" "+unoCardLabel(card.v);

  if(myHand.length===0){
    var winUpd=await SB.from("uno_games").update({status:"finished",players:pls,hands:hands,deck:deck,discard:discard,current_color:newColor,winner_name:myName,last_action:"🏆 ¡"+myName+" ganó la partida!",updated_at:new Date().toISOString()}).eq("id",g.id).select().single();
    if(!winUpd.error){S.uno_room=winUpd.data;lset("uno_active_room",winUpd.data);}
    draw();return;
  }
  if(myHand.length===1&&!pls[myIdx].uno){
    var pen=drawFromUnoDeck(deck,discard,2);
    deck=pen.deck;discard=pen.discard;
    hands[U.id]=myHand.concat(pen.pulled);
    actionTxt+=" · ⚠️ ¡Olvidó cantar UNO! (+2 cartas)";
  }else if(myHand.length>1){pls[myIdx].uno=false;}
  else if(myHand.length===1&&pls[myIdx].uno){actionTxt+=" · 📣 ¡CANTÓ UNO!";}

  var step=1;
  if(card.v==="REV"){if(nPlayers===2){step=2;}else{dir=-dir;}actionTxt+=" (Cambio de sentido)";}
  else if(card.v==="SKIP"){step=2;actionTxt+=" (Salta turno)";}
  else if(card.v==="+2"){var victimIdx=nextUnoTurnIdx(myIdx,dir,nPlayers,1);var res2=drawFromUnoDeck(deck,discard,2);deck=res2.deck;discard=res2.discard;hands[pls[victimIdx].id]=(hands[pls[victimIdx].id]||[]).concat(res2.pulled);pls[victimIdx].uno=false;step=2;actionTxt+=" (+2 para "+pls[victimIdx].name+")";}
  else if(card.v==="+4"){var victim4Idx=nextUnoTurnIdx(myIdx,dir,nPlayers,1);var res4=drawFromUnoDeck(deck,discard,4);deck=res4.deck;discard=res4.discard;hands[pls[victim4Idx].id]=(hands[pls[victim4Idx].id]||[]).concat(res4.pulled);pls[victim4Idx].uno=false;step=2;actionTxt+=" (+4 para "+pls[victim4Idx].name+")";}

  var nextIdx=nextUnoTurnIdx(myIdx,dir,nPlayers,step);
  actionTxt+=" · Turno de "+pls[nextIdx].name;
  var upd=await SB.from("uno_games").update({players:pls,hands:hands,deck:deck,discard:discard,current_color:newColor,turn_index:nextIdx,direction:dir,last_action:actionTxt,updated_at:new Date().toISOString()}).eq("id",g.id).select().single();
  if(upd.error){toast("Error de sincronización: "+upd.error.message);return;}
  S.uno_room=upd.data;lset("uno_active_room",upd.data);draw();
}

async function drawUnoCardAction(){
  var g=S.uno_room;
  if(!g||g.status!=="playing"||!U)return;
  var pls=JSON.parse(JSON.stringify(g.players||[]));
  var myIdx=pls.findIndex(function(p){return p.id===U.id});
  if(myIdx<0||g.turn_index!==myIdx){toast("No es tu turno");return;}
  var hands=JSON.parse(JSON.stringify(g.hands||{}));
  var deck=JSON.parse(JSON.stringify(g.deck||[]));
  var discard=JSON.parse(JSON.stringify(g.discard||[]));
  var res=drawFromUnoDeck(deck,discard,1);
  deck=res.deck;discard=res.discard;
  hands[U.id]=(hands[U.id]||[]).concat(res.pulled);
  pls[myIdx].uno=false;
  var nextIdx=nextUnoTurnIdx(myIdx,g.direction||1,pls.length,1);
  var myName=pls[myIdx].name;
  var upd=await SB.from("uno_games").update({players:pls,hands:hands,deck:deck,discard:discard,turn_index:nextIdx,last_action:myName+" robó 1 carta · Turno de "+pls[nextIdx].name,updated_at:new Date().toISOString()}).eq("id",g.id).select().single();
  if(!upd.error){S.uno_room=upd.data;lset("uno_active_room",upd.data);}
  draw();
}

async function callUnoShout(){
  var g=S.uno_room;
  if(!g||g.status!=="playing"||!U)return;
  var pls=JSON.parse(JSON.stringify(g.players||[]));
  var myIdx=pls.findIndex(function(p){return p.id===U.id});
  if(myIdx<0)return;
  pls[myIdx].uno=true;
  var upd=await SB.from("uno_games").update({players:pls,last_action:"📣 ¡"+pls[myIdx].name+" gritó UNO!",updated_at:new Date().toISOString()}).eq("id",g.id).select().single();
  if(!upd.error){S.uno_room=upd.data;lset("uno_active_room",upd.data);toast("📣 ¡UNO activado! Ya puedes bajar tu penúltima carta.");}
  draw();
}

async function leaveUnoRoom(){
  var g=S.uno_room;
  stopUnoSync();
  if(g&&g.status==="waiting"&&U&&SB){
    var pls=(g.players||[]).filter(function(p){return p.id!==U.id});
    if(!pls.length){await SB.from("uno_games").delete().eq("id",g.id);}
    else{var newHost=g.host_id===U.id?pls[0].id:g.host_id;await SB.from("uno_games").update({players:pls,host_id:newHost,updated_at:new Date().toISOString()}).eq("id",g.id);}
  }
  S.uno_room=null;S.uno_wild_idx=null;
  try{localStorage.removeItem("iccvgd_uno_active_room");}catch(e){}
  await loadUnoRoomsAndRestore();
}

function renderUnoModule(){
  var h='<button class="btn alt no-print" style="margin:8px 0" onclick="closeUnoHub()">← Volver a Retos Bíblicos</button>';
  var g=S.uno_room;
  if(!g){
    h+='<div class="card t-azul"><h3>🃏 UNO Juvenil Multijugador</h3><p class="note">Crea una sala o únete con el código de 4 letras. El estado completo de tu mano y tu turno queda guardado en la base de datos: si recargas o cierras el navegador, regresarás exactamente a tu partida.</p>'
      +'<button class="btn" onclick="createUnoRoom()">➕ Crear nueva sala UNO</button>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<input id="uno_code_in" placeholder="Código (Ej. A7K2)" maxlength="6" style="text-transform:uppercase;font-weight:700" value="'+esc(S.uno_join_code)+'" oninput="S.uno_join_code=this.value">'
      +'<button class="btn alt" style="margin:0;width:auto;white-space:nowrap" onclick="joinUnoRoom(null,S.uno_join_code)">🚪 Unirse</button>'
      +'</div></div>';
    var openRooms=(S.uno_rooms||[]).filter(function(r){return r.status==="waiting"||(r.status==="playing"&&U&&(r.players||[]).some(function(p){return p.id===U.id}))});
    var roomsHtml=openRooms.length?openRooms.map(function(r){
      var pls=Array.isArray(r.players)?r.players:[];
      var isMine=U&&pls.some(function(p){return p.id===U.id});
      var rid=esc(r.id);
      return'<div class="card row"><span class="av" style="background:'+(isMine?"#2F9E5B":"#1565C0")+'">🃏</span><span class="grow"><b>Sala '+esc(r.room_code)+'</b><small>'+pls.length+'/6 jugadores: '+esc(pls.map(function(p){return p.name.split(" ")[0]}).join(", "))+'</small></span><button class="chip" style="background:'+(isMine?"#2F9E5B":"#1565C0")+';color:#fff;border:0" onclick="joinUnoRoom(\''+rid+'\',null)">'+(isMine?"🔄 Reanudar":"Entrar")+'</button></div>';
    }).join(""):'<p class="note">No hay salas abiertas en este momento. ¡Crea la primera!</p>';
    h+=foldBtn("uno_salas","🏠","Salas disponibles en vivo",openRooms.length,"#1565C0",roomsHtml,true);
    h+='<button class="btn alt sm" onclick="loadUnoRoomsAndRestore()">🔄 Actualizar lista de salas</button>';
    return h;
  }
  var gid=esc(g.id);
  var pls=Array.isArray(g.players)?g.players:[];
  if(g.status==="waiting"){
    var isHost=U&&g.host_id===U.id;
    h+='<div class="card t-lila" style="text-align:center"><span class="pill" style="background:#8E4FC7">Sala de espera</span><h2 style="font-size:34px;margin:8px 0;letter-spacing:4px">'+esc(g.room_code)+'</h2><p class="note">Comparte este código con los jóvenes (2 a 6 jugadores). Si alguien recarga la página, seguirá dentro de la sala.</p></div>';
    h+='<div class="card"><b>👥 Jugadores conectados ('+pls.length+'/6)</b>'
      +pls.map(function(p,idx){return'<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span>'+(idx===0?"👑 ":"🎮 ")+'<b>'+esc(p.name)+'</b></span><span class="pill" style="background:#2F9E5B">Listo</span></div>'}).join("")
      +(isHost?'<button class="btn" onclick="startUnoGame()">🚀 Repartir cartas e iniciar partida</button>':'<p class="note" style="margin-top:10px">⏳ Esperando a que el anfitrión inicie la partida...</p>')
      +'<div class="grid2" style="margin-top:8px"><button class="btn alt sm" style="margin:0" onclick="refreshUnoRoom(\''+gid+'\',false)">🔄 Sincronizar</button><button class="btn alt sm" style="margin:0;color:#D6336C" onclick="leaveUnoRoom()">🚪 Salir de sala</button></div>'
      +'</div>';
    return h;
  }
  if(g.status==="finished"){
    h+='<div class="grad-card"><div style="font-size:48px">🏆🎉</div><h3>¡'+esc(g.winner_name||"Ganador")+' ganó la partida!</h3><p>Sala <b>'+esc(g.room_code)+'</b> finalizada y guardada en el historial.</p><button class="btn" onclick="leaveUnoRoom()">Volver al Lobby de Salas</button></div>';
    return h;
  }
  var hands=g.hands||{};
  var myHand=U&&Array.isArray(hands[U.id])?hands[U.id]:[];
  var myIdx=U?pls.findIndex(function(p){return p.id===U.id}):-1;
  var isMyTurn=myIdx>-1&&g.turn_index===myIdx;
  var activePlayer=pls[g.turn_index]||{name:"Jugador"};
  var discard=Array.isArray(g.discard)?g.discard:[];
  var topCard=discard[discard.length-1]||{c:"R",v:"0"};
  var curCol=g.current_color||topCard.c;

  h+='<div class="card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
    +'<div><b>Sala '+esc(g.room_code)+'</b> · <span style="color:var(--acc);font-weight:700">'+(isMyTurn?"🟢 ¡ES TU TURNO!":"⏳ Turno de "+esc(activePlayer.name))+'</span><br><small class="note">'+esc(g.last_action||"")+'</small></div>'
    +'<button class="chip" onclick="refreshUnoRoom(\''+gid+'\',false)" title="Sincronizar estado">🔄</button>'
    +'</div>';

  h+='<div class="uno-table"><div class="uno-opponents">';
  pls.forEach(function(p,idx){
    var cnt=(hands[p.id]||[]).length;
    var turnCls=idx===g.turn_index?" turn":"";
    h+='<div class="uno-opp'+turnCls+'"><b style="display:block;font-size:15px">'+esc(p.name.split(" ")[0])+(U&&p.id===U.id?" (Tú)":"")+'</b><span style="font-size:14px">🃏 '+cnt+' carta'+(cnt===1?"":"s")+'</span>'+(cnt===1?'<br><span class="pill" style="background:#D6336C;font-size:11px;padding:2px 7px">'+(p.uno?"¡UNO!":"⚠️ Sin UNO")+'</span>':'')+'</div>';
  });
  h+='</div><div class="uno-center">';
  h+='<div style="text-align:center"><button class="uno-card uno-back" onclick="drawUnoCardAction()" '+(isMyTurn?'':'disabled')+' title="Robar carta del mazo"><span style="font-size:22px">🃏</span><small style="font-size:12px;margin-top:4px">ROBAR</small></button><br><small style="font-size:13px">Mazo ('+(g.deck||[]).length+')</small></div>';
  h+='<div style="text-align:center"><div class="uno-card uno-c-'+esc(topCard.c)+'" style="cursor:default"><span class="uno-corner">'+esc(unoCardLabel(topCard.v))+'</span><span class="uno-val">'+esc(unoCardLabel(topCard.v))+'</span><span class="uno-corner-b">'+esc(unoCardLabel(topCard.v))+'</span></div><br><small style="font-size:13px">Descarte</small></div>';
  h+='<div style="text-align:center;background:rgba(0,0,0,.28);padding:10px 14px;border-radius:14px"><small style="display:block;font-size:13px">Color activo</small><div style="margin:6px 0;font-weight:800;font-size:17px"><span class="uno-color-dot" style="background:'+UNO_CHEX[curCol]+'"></span> '+UNO_CNAMES[curCol]+'</div><small style="font-size:13px">Sentido: '+(g.direction===1?"↻ Horario":"↺ Inverso")+'</small></div>';
  h+='</div>';

  if(S.uno_wild_idx!==null&&isMyTurn){
    h+='<div style="background:rgba(0,0,0,.65);padding:12px;border-radius:14px;text-align:center;margin:8px 0"><b>🌈 Elige el nuevo color para el comodín:</b><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px">'
      +UNO_COLORS.map(function(col){return'<button class="chip" style="background:'+UNO_CHEX[col]+';color:'+(col==="Y"?"#1F2430":"#fff")+';border:2px solid #fff" onclick="playUnoCard('+S.uno_wild_idx+',\''+col+'\')">'+UNO_CNAMES[col]+'</button>';}).join("")
      +'<button class="chip" onclick="S.uno_wild_idx=null;draw()">Cancelar</button></div></div>';
  }
  if(myHand.length<=2){
    var saidUno=pls[myIdx]&&pls[myIdx].uno;
    h+='<div style="text-align:center;margin:8px 0"><button class="btn sm" style="background:'+(saidUno?"#2F9E5B":"#D6336C")+';width:auto;padding:10px 22px;border:2px solid #fff" onclick="callUnoShout()">'+(saidUno?"✅ ¡UNO cantado!":"📣 ¡GRITAR UNO! (Antes de bajar tu penúltima carta)")+'</button></div>';
  }
  h+='<div style="text-align:center;margin-top:8px"><small style="font-size:14px;opacity:.9">Tu mano ('+myHand.length+' cartas) · Guardada en la nube</small></div><div class="uno-hand">';
  myHand.forEach(function(card,idx){
    var playable=isMyTurn&&canPlayUnoCard(card,topCard,curCol);
    h+='<button class="uno-card uno-c-'+esc(card.c)+(playable?" playable":" disabled")+'" onclick="playUnoCard('+idx+',null)" '+(playable?"":"disabled")+'>'
      +'<span class="uno-corner">'+esc(unoCardLabel(card.v))+'</span><span class="uno-val">'+esc(unoCardLabel(card.v))+'</span><span class="uno-corner-b">'+esc(unoCardLabel(card.v))+'</span></button>';
  });
  h+='</div></div>';
  h+='<div class="grid2"><button class="btn alt sm" style="margin:0" onclick="refreshUnoRoom(\''+gid+'\',false)">🔄 Sincronizar mesa</button><button class="btn alt sm" style="margin:0;color:#D6336C" onclick="S.uno_room=null;stopUnoSync();draw()">Salir de vista de mesa</button></div>';
  return h;
}
