// ============================================================
// MÓDULO: INICIO: devocional, saludo de bienvenida, anuncios y cumpleaños
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

// ===== PRINCIPIOS TRANSVERSALES APLICADOS EN TODO LO QUE SE ENSEÑA =====
var TRANSVERSALES=[
  {e:"🌱",t:"Nueva creación en Cristo",d:"No caminamos para llegar a ser aceptados; enseñamos desde la identidad que ya nos fue dada en Cristo: somos nueva creación y partícipes de la naturaleza divina.",v:"2 Corintios 5:17 · 2 Pedro 1:4"},
  {e:"⚔️",t:"Cuerpo mortal y lucha cotidiana",d:"La gracia real no ignora la batalla; mira de frente la lucha diaria contra la carne, el mundo y el adversario para mantenernos despiertos y resistir firmes.",v:"Gálatas 5:17 · 1 Pedro 5:8"},
  {e:"🔥",t:"Vivir en el Espíritu (Cristo en nosotros)",d:"Donde termina la fuerza humana comienza la vida en el Espíritu: ya no vivo yo, sino que Cristo vive en mí, guiando cada paso.",v:"Gálatas 2:20 · Romanos 8:14"},
  {e:"🤝",t:"Servicio y unidad del cuerpo",d:"La verdad que no se vuelve amor y servicio se queda en teoría; el verdadero crecimiento bíblico edifica en unidad a todo el cuerpo de Cristo.",v:"Gálatas 5:13 · Efesios 4:3, 12"}
];

// ===== DEVOCIONAL DIARIO AUTOMÁTICO (LEER · MEDITAR · APLICAR + TRANSVERSALES) =====
var DAILY_DEVS=[
  {
    t:"Nueva vida, nueva mirada",
    v:"2 Corintios 5:17",
    vtxt:"«De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.»",
    tr:[0,2],
    leer:"Pablo escribe a una iglesia rodeada de presiones y recuerdos de su pasado, afirmando que estar unido a Cristo cambia por completo la raíz de nuestra identidad: no es un simple arreglo externo, sino un nuevo nacimiento.",
    meditar:"¿Sigo evaluando mi vida por mis caídas anteriores o por lo que Dios declara que ya soy en Cristo? Cuando recordamos que somos nueva creación y que el Espíritu habita en nosotros, la culpa pierde autoridad.",
    aplicar:"Agradece hoy en oración por tu identidad en Cristo, renuncia a una etiqueta vieja sobre ti o tu familia y declara su paz sobre tu hogar."
  },
  {
    t:"Guiados por el Espíritu en cada paso",
    v:"Romanos 8:14",
    vtxt:"«Porque todos los que son guiados por el Espíritu de Dios, estos son hijos de Dios.»",
    tr:[2,1],
    leer:"En Romanos 8, el apóstol contrasta vivir bajo el temor y las demandas de la carne frente a vivir conducidos por el Espíritu Santo como hijos adoptados del Padre.",
    meditar:"La vida cristiana no consiste en cargar solos un peso imposible, sino en discernir la voz del Espíritu en medio de las luchas cotidianas de nuestro cuerpo mortal.",
    aplicar:"Antes de responder a una situación tensa o tomar una decisión importante hoy, detente un minuto y pide dirección al Espíritu Santo."
  },
  {
    t:"Firmeza en la lucha cotidiana",
    v:"1 Pedro 5:8-9",
    vtxt:"«Sed sobrios, y velad; porque vuestro adversario el diablo, como león rugiente, anda alrededor buscando a quien devorar; al cual resistid firmes en la fe...»",
    tr:[1,0],
    leer:"Pedro anima a creyentes que atraviesan pruebas reales a mantenerse despiertos (sobrios) y firmes en la fe compartida con toda la familia de Dios.",
    meditar:"Reconocer que existe una lucha espiritual diaria contra la carne, el mundo y el adversario nos libra de ser ingenuos, pero saber que estamos en Cristo nos libra del miedo.",
    aplicar:"Identifica hoy un pensamiento de temor, desánimo o tentación y respóndele en voz alta con una promesa clara de la Escritura."
  },
  {
    t:"Servir por amor en el cuerpo",
    v:"Gálatas 5:13",
    vtxt:"«Porque vosotros, hermanos, a libertad fuisteis llamados; solamente que no uséis la libertad como ocasión para la carne, sino servíos por amor los unos a los otros.»",
    tr:[3,2],
    leer:"La verdadera libertad que Cristo ganó en la cruz no nos encierra en el egoísmo de la carne, sino que nos capacita por el Espíritu para entregarnos en servicio mutuo.",
    meditar:"¿De qué manera estoy usando mi tiempo, dones y palabras esta semana: para buscar mi propia comodidad o para edificar a mis hermanos en la fe?",
    aplicar:"Escribe, llama o anima hoy a un hermano de tu célula o discipulado y pregúntale cómo puedes apoyarle o orar por él."
  },
  {
    t:"La Palabra que permanece",
    v:"Isaías 40:8",
    vtxt:"«Sécase la hierba, marchítase la flor; mas la palabra del Dios nuestro permanece para siempre.»",
    tr:[0,1],
    leer:"En medio de la fragilidad humana y los cambios bruscos de las naciones, el profeta contrasta lo pasajero de nuestra condición mortal con la eternidad firme de la Palabra de Dios.",
    meditar:"Las emociones, noticias y circunstancias cambian cada día, pero lo que Dios ha dicho permanece inamovible como ancla para nuestra alma.",
    aplicar:"Lee hoy este versículo tres veces con calma, escríbelo en una nota visible y recuérdalo cada vez que sientas prisa o inquietud."
  },
  {
    t:"Oración constante y confiada",
    v:"1 Tesalonicenses 5:17-18",
    vtxt:"«Orad sin cesar. Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.»",
    tr:[2,0],
    leer:"Pablo resume la actitud continua del creyente en Cristo: mantener abierto el diálogo con el Padre y cultivar un corazón agradecido en toda circunstancia.",
    meditar:"Orar sin cesar no es repetir fórmulas largas, sino vivir conscientes de la presencia de Cristo en nosotros durante el trabajo, el hogar y el descanso.",
    aplicar:"Aparta cinco minutos hoy exclusivamente para dar gracias a Dios por tres bendiciones concretas y presentar tus cargas con confianza."
  },
  {
    t:"Guardar la unidad del Espíritu",
    v:"Efesios 4:2-3",
    vtxt:"«Con toda humildad y mansedumbre, soportándoos con paciencia los unos a los otros en amor, solícitos en guardar la unidad del Espíritu en el vínculo de la paz.»",
    tr:[3,2],
    leer:"La unidad de la iglesia no la inventamos nosotros: ya fue creada por el Espíritu Santo; nuestra responsabilidad es cuidarla con humildad, mansedumbre y paciencia.",
    meditar:"Cuando surge una diferencia en el hogar, la célula o el equipo de servicio, ¿reacciono desde el orgullo de la carne o desde la mansedumbre del Espíritu?",
    aplicar:"Da hoy el primer paso de paz y bendición en una conversación pendiente o dentro de tu equipo de servicio en la iglesia."
  }
];
function getDailyDev(){
  var parts=today().split("-").map(Number);
  var dayNum=Math.floor(Date.UTC(parts[0],(parts[1]||1)-1,parts[2]||1)/86400000);
  var idx=((dayNum%DAILY_DEVS.length)+DAILY_DEVS.length)%DAILY_DEVS.length;
  return Object.assign({num:idx+1,total:DAILY_DEVS.length},DAILY_DEVS[idx]);
}


// ===== SALUDO ESPECIAL DE PRIMERA VEZ (METAS, PROPÓSITOS Y CRECIMIENTO EN EQUIPO) =====
function checkFirstTimeWelcome(){
  if(!U||!ME||ME.role==="pendiente")return;
  var key="iccvgd_first_welcome_v1_"+U.id;
  if(!safeGet(key,"")){
    S.first_welcome_modal=true;
  }
}
function dismissFirstTimeWelcome(){
  if(U){
    safeSet("iccvgd_first_welcome_v1_"+U.id, new Date().toISOString());
  }
  S.first_welcome_modal=false;
  toast("🙌 ¡Bienvenido(a) al equipo ICCVGD!");
  draw();
}
function renderFirstTimeWelcomeModal(){
  if(!S.first_welcome_modal||!ME)return"";
  var firstName=(ME.name||U.email||"Hermano(a)").trim().split(/\s+/)[0];
  return'<div class="modal-bg" style="z-index:40">'
    +'<div class="welcome-first-box">'
    +'<div style="text-align:center;margin-bottom:10px">'
    +'<span class="pill" style="background:#D4AF37;color:#1F2430;font-size:13px">✨ Bienvenida Especial · Iglesia ICCVGD</span>'
    +'<h2 style="font-size:26px;margin-top:10px;color:var(--acc)">¡Qué alegría tenerte aquí, '+esc(firstName)+'!</h2>'
    +'<p class="note" style="margin:6px 0 0;font-size:17px">Hoy comienza una etapa especial para caminar, servir y edificar juntos como familia en Cristo.</p>'
    +'</div>'
    +'<div class="welcome-pillar">'
    +'<b style="font-size:18px;color:#1565C0">🎯 Metas claras en Cristo</b>'
    +'<p style="margin:4px 0 0;font-size:16px">Cada paso en la oración, la Palabra, las células y el discipulado tiene dirección: avanzar con constancia hacia la estatura de Cristo.</p>'
    +'</div>'
    +'<div class="welcome-pillar p2">'
    +'<b style="font-size:18px;color:#2F9E5B">🧭 Propósito que transforma</b>'
    +'<p style="margin:4px 0 0;font-size:16px">No caminamos por rutina; somos nueva creación llamados a reflejar el amor de Dios, cuidar vidas y llevar fruto que permanezca.</p>'
    +'</div>'
    +'<div class="welcome-pillar p3">'
    +'<b style="font-size:18px;color:#E07B12">🤝 Crecimiento en equipo</b>'
    +'<p style="margin:4px 0 0;font-size:16px">Nadie crece solo: cuando cada miembro aporta su don en unidad, toda la iglesia se fortalece y avanza en un mismo Espíritu (Efesios 4:16).</p>'
    +'</div>'
    +'<button class="btn" style="margin-top:14px;background:linear-gradient(135deg,#1565C0,#2F9E5B)" onclick="dismissFirstTimeWelcome()">🚀 ¡Comencemos juntos!</button>'
    +'</div></div>';
}

// ===== EXPORTAR CUMPLEAÑOS A GOOGLE CALENDAR (.ICS Y ENLACE DIRECTO) =====
function buildBirthdayCalUrl(p){
  var b=String(p.birthday||p.birth_date||"");
  if(b.length<10)return"";
  var yr=today().slice(0,4);
  var md=b.slice(5,7)+b.slice(8,10);
  var dtStart=yr+md;
  var dObj=new Date(Number(yr),Number(b.slice(5,7))-1,Number(b.slice(8,10))+1);
  var dtEnd=dObj.getFullYear()+String(dObj.getMonth()+1).padStart(2,"0")+String(dObj.getDate()).padStart(2,"0");
  var title="🎂 Cumpleaños de "+p.name+" (Iglesia ICCVGD)";
  var det="Recordatorio de cumpleaños de "+p.name+" · Iglesia Cristiana ICCVGD."+(p.tel?" Tel: "+p.tel:"");
  return"https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(title)+"&dates="+dtStart+"/"+dtEnd+"&recur=RRULE:FREQ=YEARLY&details="+encodeURIComponent(det);
}
function exportBirthdaysICS(){
  var list=P.filter(function(p){var b=String(p.birthday||p.birth_date||"");return b.length>=10});
  if(!list.length){toast("No hay personas con fecha de cumpleaños registrada");return}
  var yr=today().slice(0,4),nowStamp=new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z";
  var lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Iglesia ICCVGD//ICCVGD//ES","CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:Cumpleaños Iglesia ICCVGD"];
  list.forEach(function(p){
    var b=String(p.birthday||p.birth_date);
    var md=b.slice(5,7)+b.slice(8,10);
    var dObj=new Date(Number(yr),Number(b.slice(5,7))-1,Number(b.slice(8,10))+1);
    var dtEnd=dObj.getFullYear()+String(dObj.getMonth()+1).padStart(2,"0")+String(dObj.getDate()).padStart(2,"0");
    lines.push("BEGIN:VEVENT");
    lines.push("UID:bday-"+p.id+"-iccvgd@miiglesia");
    lines.push("DTSTAMP:"+nowStamp);
    lines.push("DTSTART;VALUE=DATE:"+yr+md);
    lines.push("DTEND;VALUE=DATE:"+dtEnd);
    lines.push("RRULE:FREQ=YEARLY");
    lines.push("SUMMARY:🎂 Cumpleaños de "+p.name.replace(/[,;]/g," "));
    lines.push("DESCRIPTION:Cumpleaños de "+p.name.replace(/[,;]/g," ")+" - Iglesia ICCVGD"+(p.tel?" (Tel: "+p.tel+")":""));
    lines.push("BEGIN:VALARM");
    lines.push("TRIGGER:-PT15H");
    lines.push("ACTION:DISPLAY");
    lines.push("DESCRIPTION:Cumpleaños de "+p.name.replace(/[,;]/g," "));
    lines.push("END:VALARM");
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  var blob=new Blob([lines.join("\r\n")],{type:"text/calendar;charset=utf-8"});
  var a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="cumpleanos_iglesia_iccvgd.ics";
  a.click();
  toast("Archivo .ics descargado ("+list.length+" cumpleaños). Ábrelo para importarlo a Google Calendar.");
}

// ===== MODAL TRANSVERSALES Y DEVOCIONAL DIARIO (LEER · MEDITAR · APLICAR) =====
function renderTransversalesModal(){
  return'<div class="modal-bg" onclick="if(event.target===this){S.tr_modal=false;draw()}"><div class="modal-box"><div style="display:flex;justify-content:space-between;align-items:center"><h3>🧭 Principios Transversales</h3><button class="chip" onclick="S.tr_modal=false;draw()">✕ Cerrar</button></div><p class="note">Aplicados en cada enseñanza, discipulado, célula y servicio de la iglesia.</p>'+TRANSVERSALES.map(function(t){return'<div class="card t-azul"><b>'+t.e+' '+esc(t.t)+'</b><p style="margin:6px 0">'+esc(t.d)+'</p><details><summary>📖 '+esc(t.v)+'</summary><p class="note">Base bíblica transversal para formar vidas en Cristo y edificar la iglesia.</p></details></div>'}).join("")+'</div></div>';
}
function renderDevotionalModal(){
  var d=getDailyDev();
  var trList=(d.tr||[]).map(function(idx){return TRANSVERSALES[idx]}).filter(Boolean);
  var trHtml=trList.length?'<div style="margin-top:12px"><b style="font-size:17px;color:var(--acc)">🧭 Principios transversales que aplican hoy:</b>'+trList.map(function(t){return'<div class="card t-azul" style="margin:8px 0;padding:12px"><b>'+t.e+' '+esc(t.t)+'</b><p style="margin:4px 0;font-size:17px">'+esc(t.d)+'</p><small class="note">📖 '+esc(t.v)+'</small></div>'}).join("")+'</div>':'';
  return'<div class="modal-bg" onclick="if(event.target===this){S.dev_modal=false;draw()}"><div class="modal-box">'
    +'<div style="display:flex;justify-content:space-between;align-items:center"><h3>🌅 Devocional del Día</h3><button class="chip" onclick="S.dev_modal=false;draw()">✕ Cerrar</button></div>'
    +'<span class="pill" style="background:#1565C0">Día '+d.num+' de '+d.total+' · '+fd(today())+'</span>'
    +'<h3 style="margin-top:10px">'+esc(d.t)+'</h3>'
    +'<details class="verse-box" open><summary>📖 Cita bíblica: '+esc(d.v)+' (toca para plegar/desplegar)</summary><p style="margin:8px 0 0;font-style:italic;font-size:19px;line-height:1.55">'+esc(d.vtxt)+'</p></details>'
    +'<div class="rma-step"><b>1. 📖 LEER (Sentido del pasaje)</b><p style="margin:6px 0 0;font-size:18px">'+esc(d.leer)+'</p></div>'
    +'<div class="rma-step med"><b>2. 🕊️ MEDITAR (Reflexión en Cristo)</b><p style="margin:6px 0 0;font-size:18px">'+esc(d.meditar)+'</p></div>'
    +'<div class="rma-step apl"><b>3. 🎯 APLICAR (Paso práctico para hoy)</b><p style="margin:6px 0 0;font-size:18px">'+esc(d.aplicar)+'</p></div>'
    +trHtml
    +'<button class="btn" onclick="S.dev_modal=false;draw()">Amén · Continuar</button>'
    +'</div></div>';
}

// ===== INICIO (LOGO TRANSPARENTE + DEVOCIONAL LEER-MEDITAR-APLICAR + CUMPLEAÑOS CON GOOGLE CALENDAR) =====
var MS=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],PV={pastor:"Solo el pastor",celula:"Mi célula",iglesia:"Toda la iglesia"};
function canPublishAnnouncements(){return isPastor()||isCoordinador()||(isCellLeaderOrAsst()&&ME.cell)}
function cane(a){return isPastor()||(isCellLeaderOrAsst()&&ME.cell&&a.audience===ME.cell)||(isCoordinador()&&(a.audience==="todos"||!a.audience||a.author_id===U.id))}
function acard(a,pinned){
  var w="https://wa.me/?text="+encodeURIComponent(a.title+(a.event_date?"\n"+fd(a.event_date)+(a.event_time?" · "+a.event_time:"")+(a.place?" · "+a.place:""):"")+(a.body?"\n"+a.body:""));
  if(S.ev_view==="lista"){
    return'<div class="list-row"><div class="grow"><b>'+(pinned?"📌 ":"")+esc(a.title)+'</b>'+(a.event_date?'<small style="display:block;margin-top:2px">📅 '+fd(a.event_date)+(a.event_time?" · "+esc(a.event_time):"")+(a.place?" · 📍 "+esc(a.place):"")+'</small>':'')+(a.body?'<div style="color:var(--ink);font-size:17px;line-height:1.5;margin-top:6px;white-space:normal;overflow-wrap:anywhere">'+fmtLines(a.body)+'</div>':'')+'</div><div style="display:flex;flex-direction:column;gap:6px;flex:none"><a class="chip" style="text-decoration:none;text-align:center;font-size:14px;padding:6px 10px" href="'+w+'" target="_blank" rel="noopener">💬</a>'+(cane(a)?'<button class="chip" style="font-size:14px;padding:6px 10px" onclick="S.ia='+a.id+';draw()">✏️</button>':'')+'</div></div>';
  }
  return'<div class="card'+(pinned?" pin":"")+'"><b>'+(pinned?"📌 ":"")+esc(a.title)+'</b>'+(a.audience!=="todos"?' <span class="pill" style="background:#00897B">'+esc(a.audience)+'</span>':'')+(a.annual?' <span class="pill" style="background:#E07B12">Destacado</span>':'')+(a.event_date?'<p class="note">📅 '+fd(a.event_date)+(a.event_time?" · "+esc(a.event_time):"")+(a.place?" · 📍 "+esc(a.place):"")+'</p>':'')+(a.body?'<p style="white-space:normal;overflow-wrap:anywhere">'+fmtLines(a.body)+'</p>':'')+'<a class="btn alt sm" style="display:block;text-align:center;text-decoration:none" href="'+w+'" target="_blank" rel="noopener">💬 Compartir por WhatsApp</a>'+(cane(a)?'<button class="btn alt sm" onclick="S.ia='+a.id+';draw()">✏️ Editar</button>':'')+'</div>'
}
function renderItemsGroup(items,pinned){
  if(!items.length)return'';
  if(S.ev_view==="lista")return'<div class="card" style="padding:0;overflow:hidden">'+items.map(function(a){return acard(a,pinned)}).join("")+'</div>';
  return items.map(function(a){return acard(a,pinned)}).join("");
}

function bdayCard(){
  var curM=today().slice(5,7),curD=+today().slice(8,10);
  var bdays=P.filter(function(p){
    var b=p.birthday||p.birth_date;
    return b&&String(b).length>=10&&String(b).slice(5,7)===curM;
  }).sort(function(a,b){
    var da=+(a.birthday||a.birth_date).slice(8,10),db=+(b.birthday||b.birth_date).slice(8,10);
    return da-db;
  });
  var allWithBday=P.filter(function(p){var b=p.birthday||p.birth_date;return b&&String(b).length>=10});
  if(!bdays.length&&!allWithBday.length)return'';
  var h='<div style="margin-bottom:8px"><button class="btn alt sm" style="margin:0" onclick="exportBirthdaysICS()">📅 Sincronizar todos con Google Calendar (.ics)</button></div>';
  if(!bdays.length){
    h+='<p class="note">No hay cumpleaños registrados en '+MS[+curM-1]+', pero puedes sincronizar los '+allWithBday.length+' cumpleaños del año en tu Google Calendar con el botón de arriba.</p>';
    return h;
  }
  bdays.forEach(function(p){
    var b=p.birthday||p.birth_date,day=+b.slice(8,10),isToday=day===curD;
    var calUrl=buildBirthdayCalUrl(p);
    var dTel=String(p.tel||"").replace(/\D/g,"");if(dTel.length===10)dTel=CC+dTel;
    h+='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)">';
    h+='<div><b>'+esc(p.name)+'</b>'+(isToday?' <span class="pill" style="background:#D6336C">¡Hoy! 🎉</span>':'')+'<br><small class="note">Día '+day+' de '+MS[+curM-1]+'</small></div>';
    h+='<div style="display:flex;gap:6px;flex:none">';
    if(calUrl)h+='<a class="chip" style="text-decoration:none;border-color:#1565C0;color:#1565C0;padding:6px 10px;font-size:15px" href="'+calUrl+'" target="_blank" rel="noopener" title="Agendar en Google Calendar">📅</a>';
    if(p.tel)h+='<a class="chip" style="text-decoration:none;border-color:#25D366;color:#25D366;padding:6px 10px;font-size:15px" href="https://wa.me/'+dTel+'?text='+encodeURIComponent(MSG.cumple.replace("{n}",p.name.split(" ")[0]))+'" target="_blank" rel="noopener">🎂</a>';
    h+='</div></div>';
  });
  return h;
}


// ===== BIENVENIDA Y SUGERENCIAS PERSONALIZADAS POR ROL AL ABRIR LA APP =====
var ROLE_GUIDE={
  pastor:{
    desc:"Tienes visión y administración completa de la congregación.",
    tips:[
      {e:"📊",t:"Revisar el Panel Pastoral y alertas de seguimiento",fn:"switchTab('panel')"},
      {e:"📢",t:"Publicar o fijar anuncios y eventos para toda la iglesia",fn:"S.ia=0;draw()"},
      {e:"💰",t:"Gestionar movimientos y balances en Finanzas",fn:"switchTab('fin')"},
      {e:"⛺",t:"Gestionar confirmaciones y abonos en Retiro",fn:"switchTab('retiro')"},
      {e:"⚙️",t:"Asignar roles y células en Equipo",fn:"switchTab('equipo')"}
    ]
  },
  coordinador:{
    desc:"Puedes coordinar el servicio dominical, publicar avisos y eventos, y mantener al día los cumpleaños de los miembros.",
    tips:[
      {e:"📢",t:"Publicar un aviso o evento general en Inicio",fn:"S.ia=0;draw()"},
      {e:"🎂",t:"Agregar o actualizar cumpleaños en las tarjetas de Registro",fn:"switchTab('reg')"},
      {e:"✅",t:"Tomar asistencia o conteo general del culto dominical",fn:"switchTab('asis')"},
      {e:"📝",t:"Enviar tu informe mensual en Rendición",fn:"switchTab('rend')"}
    ]
  },
  lider_celula:{
    desc:"Acompañas el crecimiento y la asistencia de tu célula de cuidado.",
    tips:[
      {e:"✅",t:"Registrar la asistencia semanal de tu célula",fn:"switchTab('asis')"},
      {e:"🏘️",t:"Ver participantes e historial en Células",fn:"switchTab('cel')"},
      {e:"🗂️",t:"Actualizar el avance de tus discípulos en el Tablero",fn:"switchTab('tabl')"},
      {e:"📢",t:"Publicar un aviso para tu célula",fn:"S.ia=0;draw()"}
    ]
  },
  lider:{
    desc:"Acompañas el crecimiento y la asistencia de tu célula de cuidado.",
    tips:[
      {e:"✅",t:"Registrar la asistencia semanal de tu célula",fn:"switchTab('asis')"},
      {e:"🏘️",t:"Ver participantes e historial en Células",fn:"switchTab('cel')"},
      {e:"🗂️",t:"Actualizar el avance de tus discípulos en el Tablero",fn:"switchTab('tabl')"},
      {e:"📝",t:"Enviar tu informe mensual en Rendición",fn:"switchTab('rend')"}
    ]
  },
  asistente_lider:{
    desc:"Apoyas al líder en el cuidado, asistencia y seguimiento de la célula.",
    tips:[
      {e:"✅",t:"Tomar asistencia de la reunión de célula",fn:"switchTab('asis')"},
      {e:"👥",t:"Consultar o actualizar fichas de tu célula en Registro",fn:"switchTab('reg')"},
      {e:"🗂️",t:"Revisar el avance de discípulos en el Tablero",fn:"switchTab('tabl')"}
    ]
  },
  discipulador:{
    desc:"Guías paso a paso a tus discípulos en su crecimiento bíblico.",
    tips:[
      {e:"🗂️",t:"Mover el paso o lección de tus discípulos en el Tablero",fn:"switchTab('tabl')"},
      {e:"📖",t:"Revisar lecciones y autoexámenes de Discipulado",fn:"S.tab='tabl';S.dl_view='lessons';draw()"},
      {e:"📝",t:"Reportar encuentros y avances en Rendición",fn:"switchTab('rend')"}
    ]
  },
  asistencia_alabanza:{
    desc:"Registras la asistencia del equipo de alabanza y administras el inventario de instrumentos.",
    tips:[
      {e:"🥁",t:"Revisar o editar el inventario de instrumentos",fn:"S.worship_sub='inv';switchTab('alabanza')"},
      {e:"✅",t:"Tomar asistencia de Alabanza y servidores",fn:"switchTab('asis')"},
      {e:"🎸",t:"Consultar programación del grupo de alabanza",fn:"S.worship_sub='prog';switchTab('alabanza')"},
      {e:"⛺",t:"Revisar inscripciones y abonos del Retiro",fn:"switchTab('retiro')"}
    ]
  },
  lider_alabanza:{
    desc:"Organizas los turnos de ministración, repertorio e inventario musical.",
    tips:[
      {e:"🎸",t:"Programar grupo de alabanza y repertorio",fn:"S.worship_sub='prog';switchTab('alabanza')"},
      {e:"🥁",t:"Revisar o actualizar inventario de instrumentos",fn:"S.worship_sub='inv';switchTab('alabanza')"},
      {e:"✅",t:"Registrar asistencia de ensayo en Asistencia",fn:"switchTab('asis')"}
    ]
  },
  lider_servidores:{
    desc:"Coordinas los turnos de servicio y recepción de la iglesia.",
    tips:[
      {e:"✅",t:"Registrar asistencia de servidores",fn:"switchTab('asis')"},
      {e:"💬",t:"Coordinar con el equipo en el Chat de Servidores",fn:"S.tab='com';S.cm='ch';S.chat_ch='privado';S.chat_priv_target='Servidores';draw()"},
      {e:"🙌",t:"Unirte en oración por la congregación en Comunidad",fn:"switchTab('com')"}
    ]
  },
  servidor:{
    desc:"Sirves activamente en la casa de Dios y edificas la unidad del cuerpo.",
    tips:[
      {e:"🎸",t:"Consultar programación de servicio y alabanza",fn:"switchTab('alabanza')"},
      {e:"🙌",t:"Orar por peticiones y compartir testimonios en Comunidad",fn:"switchTab('com')"},
      {e:"🧩",t:"Participar en los retos bíblicos semanales",fn:"switchTab('retos')"}
    ]
  },
  miembro:{
    desc:"Eres parte viva de la familia de la fe en Iglesia ICCVGD.",
    tips:[
      {e:"🌅",t:"Leer el devocional diario (Leer · Meditar · Aplicar)",fn:"S.dev_modal=true;draw()"},
      {e:"🙌",t:"Compartir peticiones de oración o testimonios en Comunidad",fn:"switchTab('com')"},
      {e:"📖",t:"Avanzar en tus lecciones de Discipulado",fn:"S.tab='tabl';S.dl_view='lessons';draw()"},
      {e:"🧩",t:"Resolver los retos y misterios bíblicos de la semana",fn:"switchTab('retos')"}
    ]
  },
  discipulo:{
    desc:"Eres parte de la familia de la fe en Iglesia ICCVGD.",
    tips:[
      {e:"🌅",t:"Meditar en el devocional de hoy",fn:"S.dev_modal=true;draw()"},
      {e:"🙌",t:"Enviar una petición de oración en Comunidad",fn:"switchTab('com')"},
      {e:"🎸",t:"Consultar programación y cantos en Alabanza",fn:"switchTab('alabanza')"},
      {e:"🧩",t:"Sumar puntos en los retos bíblicos semanales",fn:"switchTab('retos')"}
    ]
  }
};
function renderRoleWelcomeCard(){
  if(!ME)return'';
  var firstName=(ME.name||U.email||"Hermano(a)").trim().split(/\s+/)[0];
  var roles=myRoles();
  var roleNames=roles.map(function(r){return(ROLE_META[r]?ROLE_META[r].emo+" "+ROLE_META[r].lbl:r)}).join(" · ");
  var seenTips={},tips=[],descs=[];
  roles.forEach(function(r){
    var g=ROLE_GUIDE[r]||ROLE_GUIDE.miembro;
    if(descs.indexOf(g.desc)<0)descs.push(g.desc);
    g.tips.forEach(function(tp){
      if(!seenTips[tp.t]){seenTips[tp.t]=1;tips.push(tp)}
    });
  });
  var inner='<p style="margin:4px 0 8px"><b>¡Bienvenido(a), '+esc(firstName)+'!</b> Qué alegría tenerte hoy en la app de la iglesia.</p>';
  inner+='<p class="note" style="margin-bottom:10px">Tu rol activo: <b>'+esc(roleNames)+'</b>. '+esc(descs.join(" "))+'</p>';
  inner+='<b style="font-size:16px;color:var(--acc);display:block;margin-bottom:6px">🧭 Sugerencias de lo que puedes hacer hoy:</b>';
  inner+=tips.slice(0,5).map(function(tp){
    return'<button class="btn alt sm" style="text-align:left;display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0" onclick="'+tp.fn+'"><span>'+tp.e+' '+esc(tp.t)+'</span><span>→</span></button>';
  }).join("");
  return foldBtn("ini_welcome","👋","Bienvenida y guía para tu rol",roles.length===1?(ROLE_META[roles[0]]?ROLE_META[roles[0]].lbl:roles[0]):roles.length+" roles","#2F9E5B",inner,true);
}

function setUiMode(m){
  S.ui_mode=m;
  S.ini_sub=null;
  safeSet("iccvgd_ui_mode",m);
  toast(m==="simple"?"Vista Simple por menús activada":"📋 Vista Clásica activada");
  draw();
}
function renderUiModeSwitch(){
  var isSimple=S.ui_mode!=="clasica";
  return'<div class="mode-switch no-print">'
    +'<div style="min-width:0"><b style="font-size:16px;display:block">Estilo de pantalla</b><small class="note" style="margin:0;font-size:14px">'+(isSimple?"Vista simple en menús":"Vista clásica completa")+'</small></div>'
    +'<div class="mode-pill">'
    +'<button aria-pressed="'+isSimple+'" onclick="setUiMode(\'simple\')">Simple</button>'
    +'<button aria-pressed="'+(!isSimple)+'" onclick="setUiMode(\'clasica\')">📋 Clásica</button>'
    +'</div></div>';
}
function renderSimpleInicio(ctx){
  var can=ctx.can,prox=ctx.prox,pinnedAv=ctx.pinnedAv,normalAv=ctx.normalAv,an=ctx.an,yr=ctx.yr,curM=ctx.curM,bdCnt=ctx.bdCnt;
  var dev=getDailyDev();
  var firstName=(ME&&ME.name?ME.name:(U&&U.email?U.email:"Bienvenido")).trim().split(/\s+/)[0];
  var roles=myRoles();
  var roleNames=roles.map(function(r){return(ROLE_META[r]?ROLE_META[r].emo+" "+ROLE_META[r].lbl:r)}).join(" · ");

  // Subvistas limpias cuando el usuario entra a una opción del menú de Inicio
  if(S.ini_sub){
    var back='<button class="sub-back no-print" onclick="S.ini_sub=null;draw()">← Volver al menú de Inicio</button>';
    if(S.ini_sub==="anuncios"){
      var allAv=pinnedAv.concat(normalAv);
      return back
        +'<div class="card t-azul"><h3>📢 Cartelera de Anuncios y Eventos</h3><p class="note">Información organizada sin saturación.</p>'
        +(can?'<button class="btn sm" onclick="S.ia=0;draw()">➕ Publicar nuevo anuncio o evento</button>':'')
        +'<div class="chips" style="margin-top:8px"><button class="chip" aria-pressed="'+(S.ev_view==="tarjetas")+'" onclick="S.ev_view=\'tarjetas\';draw()">🃏 Tarjetas</button><button class="chip" aria-pressed="'+(S.ev_view==="lista")+'" onclick="S.ev_view=\'lista\';draw()">📋 Lista</button></div></div>'
        +(pinnedAv.length?'<p class="note" style="margin:8px 4px 2px"><b>📌 Fijados</b></p>'+renderItemsGroup(pinnedAv,true):'')
        +(prox.length?'<p class="note" style="margin:10px 4px 2px"><b>📅 Próximas actividades (14 días)</b></p>'+renderItemsGroup(prox,false):'')
        +(normalAv.length?'<p class="note" style="margin:10px 4px 2px"><b>📣 Avisos recientes</b></p>'+renderItemsGroup(normalAv,false):'')
        +(!allAv.length&&!prox.length?'<div class="card"><p class="note">No hay anuncios ni actividades próximas por ahora.</p></div>':'');
    }
    if(S.ini_sub==="cumple"){
      var bdHtml=bdayCard();
      return back+'<div class="card t-lila"><h3>🎂 Cumpleaños de '+MS[+curM-1]+'</h3><p class="note">Sincroniza con Google Calendar o envía un saludo por WhatsApp.</p>'+(bdHtml||'<p class="note">Aún no hay fechas de cumpleaños registradas.</p>')+'</div>';
    }
    if(S.ini_sub==="calendario"){
      var calInner='';
      if(!an.length){
        calInner='<p class="note">Aún no hay actividades principales del año.</p>';
      }else{
        for(var m=0;m<12;m++){var l=an.filter(function(a){return+a.event_date.slice(5,7)===m+1}).sort(function(a,b){return a.event_date>b.event_date?1:-1});
        if(l.length)calInner+='<div class="card"><b>'+MS[m]+'</b>'+l.map(function(a){var ed=cane(a),x='<span class="pill" style="background:#1565C0">'+(+a.event_date.slice(8))+'</span><span class="grow"><b>'+esc(a.title)+'</b><small>'+(a.event_time?esc(a.event_time)+" · ":"")+esc(a.place||"")+'</small></span>';return ed?'<button class="row" style="border:0;background:none;padding:0;margin:8px 0" onclick="S.ia='+a.id+';draw()">'+x+'</button>':'<div class="row" style="margin:8px 0">'+x+'</div>'}).join("")+'</div>'}
      }
      return back+'<div class="card"><h3>🗓️ Calendario Anual '+yr+'</h3><p class="note">Fechas principales de la congregación.</p></div>'+calInner;
    }
    if(S.ini_sub==="guia"){
      var seenTips={},tips=[],descs=[];
      roles.forEach(function(r){
        var g=ROLE_GUIDE[r]||ROLE_GUIDE.miembro;
        if(descs.indexOf(g.desc)<0)descs.push(g.desc);
        g.tips.forEach(function(tp){if(!seenTips[tp.t]){seenTips[tp.t]=1;tips.push(tp)}});
      });
      return back+'<div class="card t-verde"><h3>🧭 Guía rápida para tu rol</h3><p class="note"><b>'+esc(roleNames)+'</b> · '+esc(descs.join(" "))+'</p>'
        +'<button class="btn sm" style="background:linear-gradient(135deg,#1565C0,#2F9E5B);margin-bottom:8px" onclick="S.first_welcome_modal=true;draw()">✨ Ver mensaje de metas, propósitos y equipo</button>'
        +tips.map(function(tp){return'<button class="btn alt sm" style="text-align:left;display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0" onclick="'+tp.fn+'"><span>'+tp.e+' '+esc(tp.t)+'</span><span>→</span></button>'}).join("")
        +'</div>'+notiCard();
    }
  }

  // Pantalla principal de Inicio en Vista Simple: limpia, sin muros de texto, organizada en tarjetas y menús
  var totalAvisos=pinnedAv.length+prox.length+normalAv.length;
  var h=renderUiModeSwitch();

  h+='<div class="hub-hero">'
    +'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">'
    +'<div><span class="pill" style="background:#1565C0;font-size:13px">Iglesia ICCVGD</span><h3 style="margin-top:6px">Paz a ti, '+esc(firstName)+'</h3><p class="note" style="margin:2px 0 0">'+esc(roleNames)+'</p></div>'
    +'<button class="chip" style="border-color:#1565C0;color:var(--acc)" onclick="S.ini_sub=\'guia\';draw()">🧭 Mi guía</button>'
    +'</div></div>';

  // 4 Accesos directos limpios tipo bento
  h+='<div class="hub-grid">'
    +'<button class="hub-tile" onclick="S.dev_modal=true;draw()">'
      +'<div class="hub-tile-top"><span class="hub-ico" style="background:#1565C0">🌅</span><span class="hub-badge">Hoy</span></div>'
      +'<div><span class="hub-title">Devocional</span><span class="hub-sub">'+esc(dev.v)+'</span></div>'
    +'</button>'
    +'<button class="hub-tile" onclick="markModuleSeen(\'ini\');S.ini_sub=\'anuncios\';draw()">'
      +(S.mod_notifs.ini?'<span class="notif-dot" title="Nueva actividad"></span>':'')
      +'<div class="hub-tile-top"><span class="hub-ico" style="background:#E07B12">📢</span><span class="hub-badge">'+totalAvisos+'</span></div>'
      +'<div><span class="hub-title">Cartelera</span><span class="hub-sub">Anuncios y eventos</span></div>'
    +'</button>'
    +(canAccessLessonsAndExams()
      ?('<button class="hub-tile" onclick="switchTab(\'tabl\')">'
        +(S.mod_notifs.tabl?'<span class="notif-dot" title="Nueva actividad"></span>':'')
        +'<div class="hub-tile-top"><span class="hub-ico" style="background:#2F9E5B">📖</span><span class="hub-badge">Ruta</span></div>'
        +'<div><span class="hub-title">Discipulado</span><span class="hub-sub">Lecciones y tablero</span></div>'
        +'</button>')
      :('<button class="hub-tile" onclick="switchTab(\'alabanza\')">'
        +(S.mod_notifs.alabanza?'<span class="notif-dot" title="Nueva actividad"></span>':'')
        +'<div class="hub-tile-top"><span class="hub-ico" style="background:#2F9E5B">🎸</span><span class="hub-badge">Culto</span></div>'
        +'<div><span class="hub-title">Alabanza</span><span class="hub-sub">Repertorio y turnos</span></div>'
        +'</button>'))
    +'<button class="hub-tile" onclick="switchTab(\'com\')">'
      +(S.mod_notifs.com?'<span class="notif-dot" title="Nueva actividad"></span>':'')
      +'<div class="hub-tile-top"><span class="hub-ico" style="background:#8E4FC7">🙌</span><span class="hub-badge">Orar</span></div>'
      +'<div><span class="hub-title">Comunidad</span><span class="hub-sub">Oración, chat y fe</span></div>'
    +'</button>'
    +'</div>';

  // Menú desplegable / lista limpia con el resto de opciones sin saturar la pantalla
  var al=allowedTabsForMe();
  var menuItems=[];
  if(can)menuItems.push({emo:"➕",t:"Publicar anuncio o evento",s:"Crear aviso en cartelera",b:null,fn:"S.ia=0;draw()"});
  menuItems.push({emo:"🎂",t:"Cumpleaños del mes",s:MS[+curM-1]+" · Sincronizar calendario",b:bdCnt>0?bdCnt:null,fn:"S.ini_sub=\'cumple\';draw()"});
  menuItems.push({emo:"🗓️",t:"Calendario anual "+yr,s:"Actividades principales del año",b:an.length>0?an.length:null,fn:"S.ini_sub=\'calendario\';draw()"});
  if(al.indexOf("reg")>-1)menuItems.push({mod:"reg",emo:"👥",t:"Directorio y Registro",s:"Miembros, visitantes y cumpleaños",b:P.length||null,fn:"switchTab(\'reg\')"});
  if(al.indexOf("asis")>-1)menuItems.push({mod:"asis",emo:"✅",t:"Tomar asistencia",s:"Lista o conteo general",b:null,fn:"switchTab(\'asis\')"});
  if(al.indexOf("alabanza")>-1)menuItems.push({mod:"alabanza",emo:"🎸",t:"Alabanza",s:"Programación, partituras e inventario",b:S.worship_prog.length||null,fn:"switchTab(\'alabanza\')"});
  if(al.indexOf("retiro")>-1)menuItems.push({mod:"retiro",emo:"⛺",t:"Control de Retiro",s:"Confirmados, abonos y saldos",b:S.retiro_list.length||null,fn:"switchTab(\'retiro\')"});
  if(al.indexOf("cel")>-1)menuItems.push({mod:"cel",emo:"🏘️",t:"Células de cuidado",s:"Grupos y reuniones",b:CE.length||null,fn:"switchTab(\'cel\')"});
  if(al.indexOf("panel")>-1)menuItems.push({mod:"panel",emo:"📊",t:"Panel pastoral",s:"Indicadores y seguimiento",b:null,fn:"switchTab(\'panel\')"});
  if(al.indexOf("inf")>-1)menuItems.push({mod:"inf",emo:"📄",t:"Informe mensual",s:"Resumen de cultos y células",b:null,fn:"switchTab(\'inf\')"});
  if(al.indexOf("rend")>-1)menuItems.push({mod:"rend",emo:"📝",t:"Rendición de cuentas",s:"Reportes mensuales",b:null,fn:"switchTab(\'rend\')"});
  if(al.indexOf("retos")>-1)menuItems.push({mod:"retos",emo:"🧩",t:"Retos bíblicos y UNO",s:"Desafíos semanales y sala en vivo",b:pts()?pts()+" pts":null,fn:"switchTab(\'retos\')"});
  if(al.indexOf("fin")>-1&&canEditFinanzas())menuItems.push({mod:"fin",emo:"💰",t:"Finanzas",s:"Ingresos, egresos y balance",b:null,fn:"switchTab(\'fin\')"});
  if(al.indexOf("equipo")>-1&&isPastor())menuItems.push({mod:"equipo",emo:"⚙️",t:"Equipo y roles",s:"Permisos de líderes",b:EQ.length||null,fn:"switchTab(\'equipo\')"});
  menuItems.push({emo:"🧭",t:"Principios transversales",s:"Fundamento doctrinal",b:null,fn:"S.tr_modal=true;draw()"});

  h+='<div class="menu-list">'
    +menuItems.map(function(it){
      var hasDot=it.mod&&S.mod_notifs[it.mod];
      return'<button class="menu-item" onclick="'+it.fn+'">'
        +'<span class="menu-item-l"><span class="menu-item-emo">'+it.emo+'</span><span class="menu-item-txt"><b>'+it.t+'</b><small>'+it.s+'</small></span></span>'
        +'<span class="menu-item-r">'+(hasDot?'<span class="notif-dot-inline" title="Nueva actividad"></span>':'')+(it.b!==null?'<span class="pill" style="background:#1565C0;font-size:13px">'+it.b+'</span>':'')+'<span>›</span></span>'
        +'</button>';
    }).join("")
    +'</div>';

  return h;
}
function inicio(){
  if(S.ia!=null)return aform();
  var can=canPublishAnnouncements(),t=today(),lim=new Date(Date.now()+14*864e5).toLocaleDateString("en-CA"),yr=t.slice(0,4),curM=t.slice(5,7);
  var prox=AN.filter(function(a){return a.kind==="evento"&&a.event_date>=t&&a.event_date<=lim});
  var rawAv=AN.filter(function(a){return a.kind==="anuncio"});
  var pinnedAv=rawAv.filter(function(a){return a.annual}).sort(function(a,b){return b.created_at>a.created_at?1:-1});
  var normalAv=rawAv.filter(function(a){return!a.annual}).sort(function(a,b){return b.created_at>a.created_at?1:-1}).slice(0,12);
  var an=AN.filter(function(a){return a.annual&&a.event_date&&a.event_date.slice(0,4)===yr});
  var bdCnt=P.filter(function(p){var b=p.birthday||p.birth_date;return b&&String(b).length>=10&&String(b).slice(5,7)===curM}).length;

  if(S.ui_mode!=="clasica"){
    return renderSimpleInicio({can:can,prox:prox,pinnedAv:pinnedAv,normalAv:normalAv,an:an,yr:yr,curM:curM,bdCnt:bdCnt});
  }

  var h=renderUiModeSwitch();
  h+='<div class="card t-azul" style="text-align:center"><b>Iglesia Cristiana ICCVGD</b><p class="note">En Cristo somos nueva creación para servir en unidad.</p><div class="grid2" style="margin-top:8px"><button class="btn sm" style="margin:0;background:#1565C0" onclick="S.dev_modal=true;draw()">🌅 Devocional de hoy</button><button class="btn alt sm" style="margin:0" onclick="S.tr_modal=true;draw()">🧭 Principios clave</button></div></div>';
  h+=renderRoleWelcomeCard();

  h+=notiCard()+(can?'<button class="btn" onclick="S.ia=0;draw()">➕ Publicar anuncio o evento</button>':'');

  h+='<div class="chips"><button class="chip" aria-pressed="'+(S.ev_view==="tarjetas")+'" onclick="S.ev_view=\'tarjetas\';draw()">🃏 Vista tarjetas</button><button class="chip" aria-pressed="'+(S.ev_view==="lista")+'" onclick="S.ev_view=\'lista\';draw()">📋 Vista lista</button></div>';

  var bdHtml=bdayCard();
  if(bdHtml){
    h+=foldBtn("ini_bday","🎂","Cumpleaños de "+MS[+curM-1],bdCnt,"#D6336C",bdHtml,false);
  }

  if(pinnedAv.length){
    h+=foldBtn("ini_pin","📌","Anuncios fijados",pinnedAv.length,"#E07B12",renderItemsGroup(pinnedAv,true),true);
  }

  h+=foldBtn("ini_prox","📅","Próximas actividades",prox.length,"#1565C0",prox.length?renderItemsGroup(prox,false):'<p class="note">No hay actividades en los próximos 14 días.</p>',prox.length>0);

  h+=foldBtn("ini_av","📢","Avisos y anuncios",normalAv.length,"#00897B",normalAv.length?renderItemsGroup(normalAv,false):'<p class="note">No hay anuncios recientes.</p>',false);

  var calInner='';
  if(!an.length){
    calInner='<p class="note">Aún no hay actividades principales del año.'+(isPastor()?' Al crear un evento, marca "Actividad principal / fijar".':'')+'</p>';
  }else{
    for(var m=0;m<12;m++){var l=an.filter(function(a){return+a.event_date.slice(5,7)===m+1}).sort(function(a,b){return a.event_date>b.event_date?1:-1});
    if(l.length)calInner+='<div class="card"><b>'+MS[m]+'</b>'+l.map(function(a){var ed=cane(a),x='<span class="pill" style="background:#1565C0">'+(+a.event_date.slice(8))+'</span><span class="grow"><b>'+esc(a.title)+'</b><small>'+(a.event_time?esc(a.event_time)+" · ":"")+esc(a.place||"")+'</small></span>';return ed?'<button class="row" style="border:0;background:none;padding:0;margin:8px 0" onclick="S.ia='+a.id+';draw()">'+x+'</button>':'<div class="row" style="margin:8px 0">'+x+'</div>'}).join("")+'</div>'}
  }
  h+=foldBtn("ini_cal","🗓️","Calendario del año "+yr,an.length,"#8E4FC7",calInner,false);
  return h
}
function aform(){var pa=isPastor(),co=isCoordinador()&&!pa&&!isCellLeaderOrAsst(),defAud=(pa||co)?"todos":ME.cell,a=S.ia?AN.filter(function(x){return x.id===S.ia})[0]:{kind:"evento",title:"",body:"",event_date:"",event_time:"",place:"",annual:false,audience:defAud};if(!a){S.ia=null;return inicio()}
var o=function(v,l,s){return'<option value="'+esc(v)+'"'+(s===v?" selected":"")+'>'+esc(l)+'</option>'};
var tipoOpts=o("evento","Evento (con fecha)",a.kind)+o("anuncio","Anuncio / Aviso",a.kind);
var audHtml=(pa||co)?'<label>Dirigido a</label><select id="au">'+o("todos","Toda la iglesia",a.audience)+CELLS.map(function(c){return o(c,c,a.audience)}).join("")+'</select>'+(pa?'<label style="display:flex;gap:8px;align-items:center"><input id="aa" type="checkbox" style="width:22px;height:22px"'+(a.annual?" checked":"")+'> Fijar anuncio / Actividad principal del año</label>':''):'<p class="note">Se publicará para '+esc(ME.cell)+'.</p>';
return'<div class="card"><h3>📝 '+(S.ia?"Editar publicación":"Publicar aviso o evento")+'</h3><label>Tipo</label><select id="at">'+tipoOpts+'</select><label>Título</label><input id="ati" value="'+esc(a.title)+'"><label>Detalle (usa Enter para separar líneas o ítems)</label><textarea id="ab" rows="4">'+esc(a.body)+'</textarea><label>Fecha (obligatoria en eventos, opcional en avisos)</label><input id="ad" type="date" value="'+esc(a.event_date)+'"><label>Hora</label><input id="ah" value="'+esc(a.event_time)+'" placeholder="Ej. 6:00 p. m."><label>Lugar</label><input id="ap" value="'+esc(a.place)+'">'+audHtml+'<button class="btn" onclick="asave()">💾 Guardar</button>'+(S.ia?'<button class="btn alt" onclick="adel()">🗑️ Eliminar</button>':'')+'<button class="btn alt" onclick="S.ia=null;draw()">Cancelar</button></div>'}
async function asave(){var ti=$("ati").value.trim();if(!ti){toast("Escribe el título");return}var pa=isPastor(),co=isCoordinador()&&!pa&&!isCellLeaderOrAsst(),d={kind:$("at").value,title:ti,body:$("ab").value,event_date:$("ad").value||null,event_time:$("ah").value,place:$("ap").value,audience:(pa||co)?($("au")?$("au").value:"todos"):ME.cell,annual:pa&&$("aa")&&$("aa").checked};
if(d.kind==="evento"&&!d.event_date){toast("Elige la fecha del evento");return}
var r=S.ia?await SB.from("announcements").update(d).eq("id",S.ia):await SB.from("announcements").insert(d);
if(r.error){toast("No se pudo guardar: "+r.error.message);return}await load();S.ia=null;toast("Publicado");draw()}
async function adel(){if(!confirm("¿Eliminar esta publicación?"))return;var r=await SB.from("announcements").delete().eq("id",S.ia);if(r.error){toast("Error: "+r.error.message);return}await load();S.ia=null;draw()}
