// ============================================================
// MÓDULO: RETOS, MISTERIOS Y DESAFÍOS BÍBLICOS
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

// ===== RETOS, MISTERIOS Y DESAFÍOS BÍBLICOS SEMANALES AUTOMÁTICOS =====
var BASE_RS=[{n:"Piedras y ruinas",m:"Arqueología",c:"#8A5A2B",e:"🏺",R:[{q:"¿De quién nombro la «casa»?",c:["Me hallaron en 1993, en el norte de Israel.","Mi texto está en arameo y lo grabó un rey enemigo de Israel.","Soy la primera mención, fuera de la Biblia, de la dinastía de un rey de Judá."],o:["Salomón","David","Omri","Ezequías"],a:1,x:"Es la estela de Tel Dan (siglo IX a.C.), que menciona la «casa de David».",v:"2 Samuel 7:16",va:"Dios prometió a David una casa, es decir, una dinastía firme. Que un texto de sus enemigos la nombre muestra que esa dinastía era real y conocida."},{q:"¿Qué obra de ingeniería soy?",c:["Me excavaron hacia el final del siglo VIII a.C.","Dos equipos cavaron desde extremos opuestos y se encontraron en el medio de la roca.","Llevo agua de la fuente de Gihón a un estanque dentro de Jerusalén, en unos 530 metros."],o:["Muralla de Nehemías","Túnel de Ezequías","Pozo de Jacob","Estanque de Betesda"],a:1,x:"Es el túnel de Ezequías, que aseguró agua a Jerusalén ante el asedio asirio.",v:"2 Reyes 20:20",va:"El texto recuerda que Ezequías hizo el estanque y el conducto para traer agua a la ciudad. La arqueología identifica esa obra en Jerusalén."}]},{n:"Mapas y caminos",m:"Geografía",c:"#2F6EA5",e:"🗺️",R:[{q:"¿Qué lugar soy?",c:["Estoy a unos 430 metros bajo el nivel del mar.","El río Jordán desemboca en mí, pero no tengo salida de agua.","Génesis me llama con otro nombre, el Mar Salado."],o:["Mar de Galilea","Mar Rojo","Mar Muerto","Mar Mediterráneo"],a:2,x:"Es el Mar Muerto, el punto más bajo en tierra firme del planeta.",v:"Génesis 14:3",va:"El texto ubica el valle de Sidim donde está el Mar Salado, nombre bíblico de este mar. Los relatos bíblicos ocurren en lugares reales."},{q:"¿Qué camino soy?",c:["Se desciende por mí unos mil metros en menos de 30 kilómetros.","Cruzo el desierto de Judea y tenía fama de peligroso.","Jesús me eligió como escenario de una parábola sobre el prójimo."],o:["Nazaret a Caná","Belén a Hebrón","Jerusalén a Jericó","Damasco a Tiro"],a:2,x:"Es el camino de Jerusalén a Jericó, de la parábola del buen samaritano.",v:"Lucas 10:30",va:"Jesús habla de alguien que «descendía» de Jerusalén a Jericó. Sus oyentes conocían ese camino y su riesgo, y por eso la parábola les llegaba."}]},{n:"Costumbres y cultura",m:"Antropología",c:"#C2185B",e:"🏺",R:[{q:"¿Qué gesto de hospitalidad soy?",c:["Las sandalias dejaban los pies expuestos al polvo del camino.","Por lo general lo hacía el siervo de menor rango.","Jesús me practicó con sus discípulos la noche antes de la cruz."],o:["Besar la mano","Lavar los pies","Partir el pan","Ungir la cabeza"],a:1,x:"El lavamiento de pies era tarea del siervo más humilde.",v:"Juan 13:14",va:"Jesús tomó el lugar del siervo y mandó hacer lo mismo unos con otros. El servicio por amor es la señal de su cuerpo."},{q:"¿En cuántas partes dividían la noche los romanos?",c:["Se llamaban vigilias y marcaban los turnos de guardia.","Marcos las nombra: tarde, medianoche, canto del gallo y mañana.","Jesús llegó caminando sobre el mar en la última de ellas."],o:["Dos","Tres","Cuatro","Siete"],a:2,x:"Eran cuatro vigilias. La última iba aproximadamente de 3 a 6 de la madrugada.",v:"Marcos 6:48",va:"Marcos dice que Jesús vino a los discípulos en la cuarta vigilia, cuando llevaban horas remando contra el viento."}]},{n:"Mente y cuerpo",m:"Neurociencia",c:"#7A45B8",e:"🧠",nt:"La ciencia describe cómo funciona lo creado; la Biblia revela quién lo creó y para qué. Aquí admiramos, no probamos la fe con un laboratorio.",R:[{q:"¿Qué capacidad del cerebro soy?",c:["Permito que tus conexiones neuronales se reorganicen con la práctica.","Se resume así: las neuronas que se activan juntas se conectan.","Pablo habló de ser transformados por la renovación del entendimiento."],o:["Neuroplasticidad","Amnesia","Sinestesia","Insomnio"],a:0,x:"Es la neuroplasticidad: el cerebro cambia con lo que repetimos, piensa y practica.",v:"Romanos 12:2",va:"Pablo pide ser transformados por la renovación de la mente. Meditar y practicar la Palabra forma hábitos nuevos de pensar y de vivir."},{q:"¿Qué necesidad de tu cerebro soy?",c:["Mientras estoy presente, el cerebro consolida lo aprendido.","En estudios, sobre todo con animales, se ha visto que ayudo a limpiar desechos del cerebro.","Un salmo dice que Dios me da a sus amados."],o:["Ayuno","Sueño","Silencio","Canto"],a:1,x:"Es el sueño: descansar es una necesidad que Dios dio y no es pereza.",v:"Salmo 127:2",va:"El salmista dice que Dios da el sueño a sus amados. Descansar es confiar, porque no todo depende de nuestro esfuerzo."}]},{n:"Manuscritos y lenguas",m:"Texto bíblico",c:"#2F9E5B",e:"📜",R:[{q:"¿Qué hallazgo soy?",c:["Me descubrieron desde 1947 en cuevas cerca de Qumrán.","Incluyo copias de casi todos los libros del Antiguo Testamento.","Mi copia de Isaías es mil años más antigua que las que se tenían antes."],o:["Piedra de Rosetta","Código de Hammurabi","Papiro de Oxirrinco","Rollos del Mar Muerto"],a:3,x:"Son los Rollos del Mar Muerto, que mostraron una transmisión muy fiel del texto.",v:"Isaías 40:8",va:"La palabra de nuestro Dios permanece para siempre. Que los manuscritos se hayan conservado con tanta fidelidad respalda esa confianza."},{q:"¿Qué traducción soy?",c:["Mi nombre significa «setenta».","Me hicieron en Alejandría, Egipto, desde el siglo III a.C.","Muchas citas del Antiguo Testamento en el Nuevo siguen mi versión griega."],o:["Vulgata","Peshitta","Targum","Septuaginta"],a:3,x:"Es la Septuaginta, la traducción griega del Antiguo Testamento.",v:"Hechos 17:11",va:"Los de Berea examinaban las Escrituras cada día. Conocer cómo llegó el texto hasta nosotros nos anima a estudiarlo con ganas."}]}];
var EXTRA_WEEKLY_PACKS=[
  {n:"Misterio de pactos y promesas",m:"Antiguo Testamento",c:"#00897B",e:"🔎",R:[{q:"¿Qué señal en el cielo dio Dios tras el diluvio?",c:["Apareció después de que la lluvia cesó.","Dios la puso en las nubes como pacto con toda carne.","Es un arco de colores que recuerda fidelidad."],o:["Estrella polar","Arco iris","Columna de nube","Lucero del alba"],a:1,x:"Dios estableció su pacto con el arco en las nubes.",v:"Génesis 9:13",va:"La fidelidad de Dios no depende de nuestra fuerza, sino de su promesa firme."},{q:"¿Qué desafío aceptó Josué al entrar a la tierra?",c:["No apartarse de la ley ni a derecha ni a izquierda.","Meditar en el libro día y noche.","Ser esforzado y valiente porque Dios estaba con él."],o:["Construir un templo","Meditar y obedecer la Palabra","Reunir doce tribus","Ayunar cuarenta días"],a:1,x:"Josué debía guardar y meditar la Palabra para prosperar y actuar con sabiduría.",v:"Josué 1:8",va:"Caminar en la Palabra forma carácter firme y obediencia en el Espíritu."}]},
  {n:"Desafíos del Evangelio y la cruz",m:"Nuevo Testamento",c:"#D6336C",e:"⚡",R:[{q:"¿Qué llamado hizo Jesús a quienes querían seguirle?",c:["Implica negarse a uno mismo.","Incluye tomar la cruz cada día.","Es un seguimiento diario y real."],o:["Buscar un puesto","Negarse, tomar su cruz y seguirle","Esperar señales en el cielo","Aislarse del mundo"],a:1,x:"Seguir a Jesús implica rendir el yo y vivir cada día en obediencia y gracia.",v:"Lucas 9:23",va:"Morir al yo en el Espíritu abre paso a la vida nueva de Cristo en nosotros."},{q:"¿Qué fruto produce el Espíritu en el creyente?",c:["No es producto del esfuerzo carnal forzado.","Crece cuando caminamos guiados por el Espíritu.","Incluye amor, gozo, paz, paciencia y benignidad."],o:["Leyes y ritos","El fruto del Espíritu","Fama en la ciudad","Poder político"],a:1,x:"El fruto del Espíritu evidencia la vida de Cristo formada en el creyente.",v:"Gálatas 5:22-23",va:"El Espíritu produce en nosotros lo que nuestra propia carne jamás podría fabricar."}]}
];
function getWeekIndex(){
  var parts=today().split("-").map(Number);
  var d0=Date.UTC(2026,0,1);
  var d1=Date.UTC(parts[0],(parts[1]||1)-1,parts[2]||1);
  return Math.max(0,Math.floor((d1-d0)/(7*86400000)));
}
function getWeeklyRS(){
  var w=getWeekIndex(),arr=BASE_RS.slice();
  if(w%2===1)arr.push(EXTRA_WEEKLY_PACKS[0]);
  if(w%3===2)arr.push(EXTRA_WEEKLY_PACKS[1]);
  return arr;
}
var RS=getWeeklyRS();

// ===== RETOS, MISTERIOS Y DESAFÍOS BÍBLICOS SEMANALES AUTOMÁTICOS =====
function r0StorageKey(){return "retos_r0_"+(U&&U.id?U.id:"anon")}
function syncR0WithLocal(){
  var loc=lget(r0StorageKey(),{});
  if(loc&&typeof loc==="object"){
    for(var k in loc){if(R0[k]===undefined)R0[k]=loc[k];}
  }
  lset(r0StorageKey(),R0);
}
function pts(){syncR0WithLocal();var t=0;for(var k in R0)t+=R0[k];return t}
function sdone(s){syncR0WithLocal();return RS[s].R.filter(function(r,i){return R0[s+"-"+i]!==undefined}).length}
function opn(s){return s===0||sdone(s-1)>=RS[s-1].R.length}
function go(s){
  if(!opn(s)){toast("Completa la etapa anterior para abrir esta");return}
  S.rs=s;
  var n=0;
  while(n<RS[s].R.length-1&&R0[s+"-"+n]!==undefined)n++;
  S.ri=n;
  S.cl=1;
  S.bad=[];
  S.ok=(R0[s+"-"+n]!==undefined);
  draw();
}
async function pick(j){
  var r=RS[S.rs].R[S.ri],k=S.rs+"-"+S.ri;
  if(j===r.a){
    S.ok=true;
    if(R0[k]===undefined){
      var earned=Math.max(1,4-S.cl);
      R0[k]=earned;
      lset(r0StorageKey(),R0);
      if(SB&&U){
        try{
          var res=await SB.from("retos").upsert({user_id:U.id,key:k,pts:earned},{onConflict:"user_id,key"});
          if(res&&res.error){
            await SB.from("retos").insert({user_id:U.id,key:k,pts:earned});
          }
        }catch(e){}
      }
    }
  }else{
    if(S.bad.indexOf(j)<0)S.bad.push(j);
    toast("Esa no es. Pide otra pista o intenta de nuevo");
  }
  draw();
}
function nx(){
  var s=RS[S.rs];
  if(S.ri<s.R.length-1){
    S.ri++;
    S.cl=1;
    S.bad=[];
    S.ok=(R0[S.rs+"-"+S.ri]!==undefined);
  }else{
    var nextStage=S.rs+1;
    if(nextStage<RS.length&&opn(nextStage)){
      S.rs=nextStage;
      S.ri=0;
      S.cl=1;
      S.bad=[];
      S.ok=(R0[nextStage+"-0"]!==undefined);
      toast("🎉 ¡Etapa completada! Pasaste al Reto "+(nextStage+1));
    }else{
      S.rs=null;
      toast("🎉 ¡Has completado todos los retos de la semana!");
    }
  }
  draw();
}
function retos(){
  if(S.uno_view)return renderUnoModule();
  RS=getWeeklyRS();
  if(S.rs===null){
    var t=pts(),maxP=RS.reduce(function(acc,s){return acc+s.R.length*3},0);
    var ti=t>=Math.round(maxP*0.66)?"Erudito":t>=Math.round(maxP*0.33)?"Estudioso":"Explorador";
    var wNum=getWeekIndex()+1;
    var h='<button class="btn alt no-print" style="margin:8px 0" onclick="switchTab(\'ini\')">← Volver a Inicio</button>'
      +'<div class="card t-azul" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">'
      +'<div class="grow"><span class="pill" style="background:#D6336C">🃏 Juego en Vivo · Multijugador</span><h3 style="margin-top:6px">UNO Juvenil en Línea</h3><p class="note" style="margin:4px 0 0">Juega en salas de 2 a 6 jugadores. Si cierras o recargas el navegador, vuelves directo a tu misma mano y turno.</p></div>'
      +'<button class="btn sm" style="margin:0;background:#1565C0;width:auto" onclick="openUnoHub()">🎮 Entrar a Salas UNO</button>'
      +'</div>'
      +'<div class="card t-lila"><span class="pill" style="background:#8E4FC7">🗓️ Semana bíblica #'+wNum+'</span><h3 style="margin-top:8px">🧩 Retos, misterios y desafíos</h3>'+svgRadialGauge(t,maxP,ti)+'</div>';

    var myName=(ME&&ME.name)?ME.name:(U&&U.email?U.email:"Tú");
    var myCell=(ME&&ME.cell)?ME.cell:"Tu cuenta";
    var rankHtml='<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span><b>🥇 '+esc(myName)+'</b><br><small class="note">'+esc(myCell)+' · Tu puntaje real</small></span><span class="pill" style="background:#E07B12">'+t+' pts</span></div><p class="note" style="margin-top:8px">Tu puntaje refleja únicamente los retos y misterios que has resuelto.</p>';
    h+=foldBtn("ret_rank","🏆","Tu puntaje de la semana",t+" pts","#E07B12",rankHtml,true);

    var catBars=RS.map(function(s,i){
      var maxS=s.R.length*3,pEtapa=0;
      for(var k=0;k<s.R.length;k++)pEtapa+=(R0[i+"-"+k]||0);
      var pc=maxS?Math.round((pEtapa/maxS)*100):0;
      return'<div class="bar"><span>'+s.e+' '+s.m+'</span><i style="width:'+Math.max(4,Math.round(pc*0.5))+'%;background:'+s.c+'"></i><span><b>'+pEtapa+'/'+maxS+'</b> pts</span></div>';
    }).join("");
    h+=foldBtn("ret_cat","📊","Avance semanal por categoría",t+"/"+maxP,"#2F9E5B",catBars,false);

    var etCards=RS.map(function(s,i){var ok=opn(i);return'<div class="card"><button class="row" style="border:0;background:none;padding:0;opacity:'+(ok?1:.55)+'" onclick="go('+i+')"><span class="av" style="background:'+s.c+'">'+(ok?s.e:"🔒")+'</span><span class="grow"><b>Reto '+(i+1)+': '+s.n+'</b><small>'+s.m+' · '+sdone(i)+' de '+s.R.length+' resueltos</small></span></button></div>'}).join("");
    h+=foldBtn("ret_et","🗺️","Retos y misterios de esta semana",RS.length,"#1565C0",etCards,true);
    return h
  }
  var s=RS[S.rs],r=s.R[S.ri],h='<button class="btn alt" style="margin:8px 0" onclick="S.rs=null;draw()">← Volver a retos semanales</button><div class="card"><h3>'+s.e+' '+s.n+'</h3>'+(s.nt?'<p class="note">'+esc(s.nt)+'</p>':'')+'<p><b>Desafío '+(S.ri+1)+' de '+s.R.length+'</b></p><p>'+esc(r.q)+'</p>';
  r.c.forEach(function(c,i){if(i<S.cl)h+='<div class="alert">Pista '+(i+1)+': '+esc(c)+'</div>'});
  if(!S.ok&&S.cl<r.c.length)h+='<button class="btn alt" onclick="S.cl++;draw()">💡 Pedir otra pista</button>';
  h+='</div>';r.o.forEach(function(o,j){var bad=S.bad.indexOf(j)>-1;h+='<button class="chip" style="display:block;width:100%;margin:6px 0;text-align:left;padding:12px;opacity:'+(bad?.4:1)+'"'+(bad||S.ok?" disabled":"")+' onclick="pick('+j+')">'+esc(o)+(S.ok&&j===r.a?" ✔":"")+'</button>'});
  if(S.ok)h+='<div class="card"><b>¡Correcto! +'+R0[S.rs+"-"+S.ri]+' puntos</b><p>'+esc(r.x)+'</p><details><summary>📖 '+esc(r.v)+'</summary><p>'+esc(r.va)+'</p></details><button class="btn" onclick="nx()">'+(S.ri<s.R.length-1?"Siguiente desafío →":"Terminar reto ✓")+'</button></div>';
  return h
}
