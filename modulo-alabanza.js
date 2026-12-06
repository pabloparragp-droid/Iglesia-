// ============================================================
// MÓDULO: ALABANZA: programación, transpositor, inventario y fondos
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

// ===== MÓDULO DE ALABANZA PRO: SINCRONIZADO EN LA NUBE + PDF HASTA 50 MB + EDITOR DE SETLIST Y ACORDES =====
var WORSHIP_MAX_PDF_MB = 50;
var WORSHIP_MAX_PDF_BYTES = WORSHIP_MAX_PDF_MB * 1024 * 1024;
var WORSHIP_BUCKET = "alabanza";
var WORSHIP_ROLES_LIST = ["Voz líder","Coros","Guitarra acústica","Guitarra eléctrica","Bajo","Teclado / Piano","Batería / Percusión","Sonido / Consola","Proyección / Letras"];
var WORSHIP_KEYS = ["C","C#","Db","D","Eb","E","F","F#","Gb","G","Ab","A","Bb","B","Cm","C#m","Dm","Ebm","Em","Fm","F#m","Gm","G#m","Am","Bbm","Bm"];

function normalizeWorshipProgRow(r){
  var members = Array.isArray(r.members) ? r.members : [];
  var setlist = Array.isArray(r.setlist) ? r.setlist : [];
  var files = Array.isArray(r.files) ? r.files : [];
  return {
    id: r.id,
    date: r.service_date || r.date || today(),
    service_type: r.service_type || "Culto Dominical",
    rehearsal_date: r.rehearsal_date || "",
    rehearsal_time: r.rehearsal_time || "",
    team: r.team || members.map(function(m){return m.name+" ("+m.role+")"}).join(", ") || "Equipo de alabanza",
    members: members,
    setlist: setlist,
    songs: r.songs || setlist.map(function(s,i){return (i+1)+". "+s.title+(s.key?" ["+s.key+"]":"")}).join("\n") || "",
    notes: r.notes || "",
    files: files,
    by: r.created_by_name || r.by || "",
    created_at: r.created_at,
    updated_at: r.updated_at
  };
}
function normalizeWorshipSongRow(r){
  return {
    id: r.id,
    title: r.title || "",
    author: r.author || "",
    key: r.song_key || r.key || "G",
    bpm: r.bpm || "",
    link: r.ref_link || r.link || "",
    chords: r.chords_lyrics || r.chords || "",
    tags: r.tags || ""
  };
}
function normalizeWorshipInvRow(r){
  return {
    id: r.id,
    item: r.item || r.item_name || "",
    qty: r.qty || r.quantity || 1,
    cond: r.cond || r.condition || "Óptimo",
    notes: r.notes || "",
    by: r.created_by_name || r.by || ""
  };
}
function normalizeWorshipFundRow(r){
  return {
    id: r.id,
    kind: r.kind || "income",
    amount: Number(r.amount) || 0,
    concept: r.concept || "",
    date: r.entry_date || r.date || today(),
    by: r.created_by_name || r.by || ""
  };
}

// ===== TRANSPOSITOR DE ACORDES EN TIEMPO REAL =====
var SHARP_SCALE = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
var FLAT_TO_SHARP = {"Db":"C#","Eb":"D#","Gb":"F#","Ab":"G#","Bb":"A#"};
function transposeNote(note, semi){
  var norm = FLAT_TO_SHARP[note] || note;
  var idx = SHARP_SCALE.indexOf(norm);
  if(idx < 0) return note;
  var next = (idx + (semi % 12) + 12) % 12;
  return SHARP_SCALE[next];
}
function transposeChordToken(chord, semi){
  if(!semi) return chord;
  return chord.replace(/^([A-G](?:#|b)?)(.*)$/, function(_, root, rest){
    var bassSplit = rest.split("/");
    var mainQual = bassSplit[0];
    var newRoot = transposeNote(root, semi);
    if(bassSplit.length > 1){
      var newBass = bassSplit[1].replace(/^([A-G](?:#|b)?)/, function(b){return transposeNote(b, semi)});
      return newRoot + mainQual + "/" + newBass;
    }
    return newRoot + mainQual;
  });
}
function transposeSongText(text, semi){
  var raw = String(text || "");
  if(!semi) return raw;
  // Soporta acordes entre corchetes [G] [Em7] [C/G] y líneas de acordes
  var out = raw.replace(/\[([A-G](?:#|b)?[^\]]*)\]/g, function(_, c){
    return "[" + transposeChordToken(c.trim(), semi) + "]";
  });
  return out.split(/\r?\n/).map(function(line){
    if(line.indexOf("[") > -1) return line;
    var tokens = line.trim().split(/\s+/);
    var isChordLine = tokens.length > 0 && tokens.every(function(tk){
      return /^[A-G](?:#|b)?(?:m|maj|min|dim|aug|sus|add)?[0-9]*(?:\/[A-G](?:#|b)?)?$/.test(tk);
    });
    if(!isChordLine) return line;
    return line.replace(/\b([A-G](?:#|b)?(?:m|maj|min|dim|aug|sus|add)?[0-9]*(?:\/[A-G](?:#|b)?)?)\b/g, function(m){
      return transposeChordToken(m, semi);
    });
  }).join("\n");
}
function formatChordsHtml(text, semi){
  var transposed = transposeSongText(text, semi);
  var safe = esc(transposed);
  safe = safe.replace(/\[([^\]]+)\]/g, '<span class="wp-chord-tok">[$1]</span>');
  return safe.replace(/\r?\n/g, "<br>");
}
function formatFileSize(bytes){
  if(!bytes) return "";
  if(bytes < 1024*1024) return Math.round(bytes/1024) + " KB";
  return (bytes/(1024*1024)).toFixed(1) + " MB";
}

function compressImageFile(file,cb){
  var reader=new FileReader();
  reader.onload=function(ev){
    var img=new Image();
    img.onload=function(){
      var maxW=1400,w=img.width,h=img.height;
      if(w>maxW){h=Math.round(h*(maxW/w));w=maxW;}
      var cv=document.createElement("canvas");
      cv.width=w;cv.height=h;
      var ctx=cv.getContext("2d");
      ctx.drawImage(img,0,0,w,h);
      cb(cv.toDataURL("image/jpeg",0.84));
    };
    img.onerror=function(){cb(ev.target.result)};
    img.src=ev.target.result;
  };
  reader.readAsDataURL(file);
}

async function handleWorshipFiles(inp){
  var files=Array.prototype.slice.call(inp.files||[]);
  if(!files.length)return;
  S.wp_uploading=true;
  draw();
  var uploadedCount=0;
  for(var i=0;i<files.length;i++){
    var f=files[i];
    var isPdf=f.type==="application/pdf"||/\.pdf$/i.test(f.name);
    var isImg=f.type.indexOf("image/")===0||/\.(png|jpe?g|webp|gif)$/i.test(f.name);
    if(!isPdf&&!isImg){
      toast("Formato no soportado: "+f.name+" (usa PDF o foto)");
      continue;
    }
    if(f.size>WORSHIP_MAX_PDF_BYTES){
      toast("El archivo "+f.name+" supera "+WORSHIP_MAX_PDF_MB+" MB");
      continue;
    }
    var safeName=Date.now()+"_"+i+"_"+f.name.replace(/[^a-zA-Z0-9._-]/g,"_");
    var storagePath=(U?U.id:"public")+"/"+safeName;
    var uploadedToCloud=false;
    if(SB&&SB.storage){
      try{
        var upRes=await SB.storage.from(WORSHIP_BUCKET).upload(storagePath,f,{cacheControl:"3600",upsert:false,contentType:f.type||(isPdf?"application/pdf":"image/jpeg")});
        if(!upRes.error&&upRes.data){
          var pub=SB.storage.from(WORSHIP_BUCKET).getPublicUrl(upRes.data.path);
          var pubUrl=(pub&&pub.data&&pub.data.publicUrl)||"";
          if(pubUrl){
            S.wp_files.push({id:Date.now()+Math.random(),name:f.name,kind:isPdf?"pdf":"img",url:pubUrl,path:upRes.data.path,size:f.size});
            uploadedToCloud=true;
            uploadedCount++;
          }
        }
      }catch(e){}
    }
    if(!uploadedToCloud){
      if(isPdf&&f.size>3*1024*1024){
        toast("⚠️ Para subir PDF mayores a 3 MB (hasta 50 MB), crea el bucket 'alabanza' en Supabase con el SQL incluido.");
        continue;
      }
      await new Promise(function(resolve){
        if(isImg){
          compressImageFile(f,function(dataUrl){
            S.wp_files.push({id:Date.now()+Math.random(),name:f.name,kind:"img",data:dataUrl,size:f.size});
            uploadedCount++;
            resolve();
          });
        }else{
          var r=new FileReader();
          r.onload=function(ev){
            S.wp_files.push({id:Date.now()+Math.random(),name:f.name,kind:"pdf",data:ev.target.result,size:f.size});
            uploadedCount++;
            resolve();
          };
          r.onerror=function(){resolve()};
          r.readAsDataURL(f);
        }
      });
    }
  }
  S.wp_uploading=false;
  inp.value="";
  if(uploadedCount>0)toast("✅ "+uploadedCount+" archivo(s) listo(s) y sincronizable(s)");
  draw();
}

function removeDraftWorshipFile(idx){
  S.wp_files.splice(idx,1);
  draw();
}
function openWorshipPdf(progId,fileIdx){
  var p=S.worship_prog.filter(function(x){return String(x.id)===String(progId)})[0];
  if(!p||!p.files||!p.files[fileIdx])return;
  var f=p.files[fileIdx];
  if(f.url){
    window.open(f.url,"_blank","noopener");
    return;
  }
  try{
    var parts=f.data.split(","),mime=parts[0].match(/:(.*?);/)[1],bin=atob(parts[1]),arr=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
    var url=URL.createObjectURL(new Blob([arr],{type:mime}));
    window.open(url,"_blank","noopener");
  }catch(e){
    var a=document.createElement("a");a.href=f.data;a.download=f.name||"partitura.pdf";a.click();
  }
}
function openWorshipImgModal(progId,fileIdx){
  var p=S.worship_prog.filter(function(x){return String(x.id)===String(progId)})[0];
  if(!p||!p.files||!p.files[fileIdx])return;
  S.img_modal=p.files[fileIdx];
  draw();
}
function renderImagePreviewModal(){
  if(!S.img_modal)return"";
  var f=S.img_modal;
  var src=f.url||f.data||"";
  return'<div class="modal-bg" onclick="if(event.target===this){S.img_modal=null;draw()}"><div class="modal-box" style="text-align:center"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🖼️ '+esc(f.name||"Foto")+'</b><button class="chip" onclick="S.img_modal=null;draw()">✕ Cerrar</button></div><img src="'+src+'" alt="'+esc(f.name||"Foto")+'" style="max-width:100%;max-height:68vh;border-radius:12px;border:1px solid var(--line)"><a class="btn alt sm" style="display:block;text-align:center;text-decoration:none;margin-top:10px" href="'+src+'" target="_blank" rel="noopener" download="'+esc(f.name||"foto_alabanza.jpg")+'">📥 Abrir / Descargar imagen</a></div></div>';
}

// ===== VISOR DE ESCENARIO / ATRIL (LETRAS + ACORDES + TRANSPOSITOR) =====
function openStageReader(progId,songIdx){
  var p=S.worship_prog.filter(function(x){return String(x.id)===String(progId)})[0];
  if(!p||!p.setlist||!p.setlist[songIdx])return;
  var semiKey=progId+"_"+songIdx;
  S.stage_modal={progId:progId,songIdx:songIdx,fontSize:19,semi:S.wp_transpose[semiKey]||0};
  draw();
}
function renderStageReaderModal(){
  if(!S.stage_modal)return"";
  var st=S.stage_modal;
  var p=S.worship_prog.filter(function(x){return String(x.id)===String(st.progId)})[0];
  if(!p||!p.setlist||!p.setlist[st.songIdx]){S.stage_modal=null;return"";}
  var song=p.setlist[st.songIdx];
  var baseKey=song.key||"G";
  var curKey=baseKey.replace(/^([A-G](?:#|b)?)/,function(m){return transposeNote(m,st.semi)});
  return'<div class="stage-modal">'
    +'<div class="stage-top">'
    +'<div style="min-width:0"><span class="pill" style="background:#1565C0;font-size:12px">Modo Atril · Canción '+(st.songIdx+1)+' de '+p.setlist.length+'</span><h3 style="margin-top:4px">'+esc(song.title)+'</h3></div>'
    +'<button class="chip" onclick="S.stage_modal=null;draw()">✕ Salir</button>'
    +'</div>'
    +'<div class="card" style="padding:10px 12px;margin:0 0 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">'
    +'<div><b>Tono:</b> <span class="wp-key-pill">'+esc(curKey)+'</span>'+(st.semi!==0?' <small class="note">('+(st.semi>0?"+"+st.semi:st.semi)+' st)</small>':'')+(song.bpm?' · <b>'+esc(song.bpm)+' BPM</b>':'')+'</div>'
    +'<div style="display:flex;gap:6px;flex-wrap:wrap">'
    +'<button class="chip" onclick="S.stage_modal.semi--;S.wp_transpose[\''+st.progId+'_'+st.songIdx+'\']=S.stage_modal.semi;draw()">♭ -1</button>'
    +'<button class="chip" onclick="S.stage_modal.semi=0;S.wp_transpose[\''+st.progId+'_'+st.songIdx+'\']=0;draw()">Original</button>'
    +'<button class="chip" onclick="S.stage_modal.semi++;S.wp_transpose[\''+st.progId+'_'+st.songIdx+'\']=S.stage_modal.semi;draw()">♯ +1</button>'
    +'<button class="chip" onclick="S.stage_modal.fontSize=Math.max(14,S.stage_modal.fontSize-2);draw()">A-</button>'
    +'<button class="chip" onclick="S.stage_modal.fontSize=Math.min(30,S.stage_modal.fontSize+2);draw()">A+</button>'
    +'</div></div>'
    +'<div class="wp-chord-box" style="flex:1;font-size:'+st.fontSize+'px">'+(song.chords?formatChordsHtml(song.chords,st.semi):'<span class="note">Esta canción no tiene letra/acordes escritos aún.</span>')+'</div>'
    +'<div class="grid2" style="margin-top:10px">'
    +'<button class="btn alt" style="margin:0" '+(st.songIdx>0?'onclick="S.stage_modal.songIdx--;S.stage_modal.semi=S.wp_transpose[\''+st.progId+'_\'+S.stage_modal.songIdx]||0;draw()"':'disabled')+'>⬅️ Anterior</button>'
    +'<button class="btn" style="margin:0" '+(st.songIdx<p.setlist.length-1?'onclick="S.stage_modal.songIdx++;S.stage_modal.semi=S.wp_transpose[\''+st.progId+'_\'+S.stage_modal.songIdx]||0;draw()"':'disabled')+'>Siguiente ➡️</button>'
    +'</div></div>';
}

// ===== GESTIÓN DEL BORRADOR DEL EDITOR DE PROGRAMACIÓN =====
function initWorshipDraft(progObj){
  if(progObj){
    S.wp_edit_id = progObj.id;
    S.wp_files = JSON.parse(JSON.stringify(progObj.files || []));
    S.wp_draft = {
      date: progObj.date || today(),
      service_type: progObj.service_type || "Culto Dominical",
      rehearsal_date: progObj.rehearsal_date || "",
      rehearsal_time: progObj.rehearsal_time || "",
      members: JSON.parse(JSON.stringify(progObj.members || [])),
      team_extra: (progObj.members && progObj.members.length) ? "" : (progObj.team || ""),
      setlist: JSON.parse(JSON.stringify(progObj.setlist && progObj.setlist.length ? progObj.setlist : [{title:"",key:"G",bpm:"",link:"",chords:""}])),
      notes: progObj.notes || ""
    };
  }else{
    S.wp_edit_id = null;
    S.wp_files = [];
    S.wp_draft = {
      date: today(),
      service_type: "Culto Dominical",
      rehearsal_date: "",
      rehearsal_time: "",
      members: [],
      team_extra: "",
      setlist: [{title:"",key:"G",bpm:"",link:"",chords:""}],
      notes: ""
    };
  }
}
function syncWorshipDraftFromDom(){
  if(!S.wp_draft) return;
  if($("wp_dt")) S.wp_draft.date = $("wp_dt").value || today();
  if($("wp_stype")) S.wp_draft.service_type = $("wp_stype").value;
  if($("wp_rdt")) S.wp_draft.rehearsal_date = $("wp_rdt").value;
  if($("wp_rtm")) S.wp_draft.rehearsal_time = $("wp_rtm").value;
  if($("wp_tm")) S.wp_draft.team_extra = $("wp_tm").value;
  if($("wp_nt")) S.wp_draft.notes = $("wp_nt").value;
  S.wp_draft.setlist.forEach(function(sg, idx){
    if($("sg_t_"+idx)) sg.title = $("sg_t_"+idx).value;
    if($("sg_k_"+idx)) sg.key = $("sg_k_"+idx).value;
    if($("sg_b_"+idx)) sg.bpm = $("sg_b_"+idx).value;
    if($("sg_l_"+idx)) sg.link = $("sg_l_"+idx).value;
    if($("sg_c_"+idx)) sg.chords = $("sg_c_"+idx).value;
  });
}
function addWorshipDraftMember(){
  syncWorshipDraftFromDom();
  var selEl=$("wp_msel"), customEl=$("wp_mcustom"), roleEl=$("wp_mrole");
  var pid=selEl?selEl.value:"";
  var name=customEl?customEl.value.trim():"";
  var userId=null;
  if(pid){
    var pObj=P.filter(function(p){return String(p.id)===String(pid)})[0];
    if(pObj){
      name=pObj.name;
      var eqMatch=(EQ||[]).filter(function(q){return q.name&&normPersonName(q.name)===normPersonName(pObj.name)})[0];
      if(eqMatch)userId=eqMatch.id;
    }
  }
  if(!name){toast("Selecciona un integrante o escribe su nombre");return}
  var role=roleEl?roleEl.value:"Voz líder";
  S.wp_draft.members.push({person_id:pid||null,user_id:userId,name:name,role:role});
  if(selEl)selEl.value="";
  if(customEl)customEl.value="";
  draw();
}
function removeWorshipDraftMember(idx){
  syncWorshipDraftFromDom();
  S.wp_draft.members.splice(idx,1);
  draw();
}
function addWorshipDraftSong(fromLibId){
  syncWorshipDraftFromDom();
  if(fromLibId){
    var lib=(S.worship_songs||[]).filter(function(x){return String(x.id)===String(fromLibId)})[0];
    if(lib){
      if(S.wp_draft.setlist.length===1 && !S.wp_draft.setlist[0].title.trim() && !S.wp_draft.setlist[0].chords.trim()){
        S.wp_draft.setlist[0]={title:lib.title,key:lib.key||"G",bpm:lib.bpm||"",link:lib.link||"",chords:lib.chords||""};
      }else{
        S.wp_draft.setlist.push({title:lib.title,key:lib.key||"G",bpm:lib.bpm||"",link:lib.link||"",chords:lib.chords||""});
      }
      toast("🎵 Canción añadida desde biblioteca");
      draw();
      return;
    }
  }
  S.wp_draft.setlist.push({title:"",key:"G",bpm:"",link:"",chords:""});
  draw();
}
function moveWorshipDraftSong(idx,dir){
  syncWorshipDraftFromDom();
  var to=idx+dir;
  if(to<0||to>=S.wp_draft.setlist.length)return;
  var tmp=S.wp_draft.setlist[idx];
  S.wp_draft.setlist[idx]=S.wp_draft.setlist[to];
  S.wp_draft.setlist[to]=tmp;
  draw();
}
function removeWorshipDraftSong(idx){
  syncWorshipDraftFromDom();
  S.wp_draft.setlist.splice(idx,1);
  if(!S.wp_draft.setlist.length)S.wp_draft.setlist.push({title:"",key:"G",bpm:"",link:"",chords:""});
  draw();
}
async function saveSongToLibraryFromDraft(idx){
  syncWorshipDraftFromDom();
  var sg=S.wp_draft.setlist[idx];
  if(!sg||!sg.title.trim()){toast("Escribe primero el título de la canción");return}
  await saveWorshipSongItem({title:sg.title.trim(),author:"",key:sg.key||"G",bpm:sg.bpm||"",link:sg.link||"",chords:sg.chords||""});
}
async function saveWorshipSongItem(songObj){
  var existing=(S.worship_songs||[]).filter(function(x){return normPersonName(x.title)===normPersonName(songObj.title)})[0];
  var payload={
    title:songObj.title,
    author:songObj.author||"",
    song_key:songObj.key||"G",
    bpm:songObj.bpm||"",
    ref_link:songObj.link||"",
    chords_lyrics:songObj.chords||"",
    updated_at:new Date().toISOString()
  };
  var synced=false;
  if(SB){
    try{
      var r=existing
        ?await SB.from("worship_songs").update(payload).eq("id",existing.id).select().single()
        :await SB.from("worship_songs").insert(payload).select().single();
      if(!r.error&&r.data){
        synced=true;
        await load();
      }
    }catch(e){}
  }
  if(!synced){
    var localItem=Object.assign({id:existing?existing.id:Date.now()},songObj);
    if(existing){
      S.worship_songs=S.worship_songs.map(function(x){return x.id===existing.id?localItem:x});
    }else{
      S.worship_songs.unshift(localItem);
    }
    lset("worship_songs",S.worship_songs);
  }
  toast("📚 Canción guardada en la Biblioteca de Cantos");
  draw();
}
async function delWorshipSongItem(id){
  if(!confirm("¿Eliminar esta canción de la biblioteca?"))return;
  if(SB){try{await SB.from("worship_songs").delete().eq("id",id);}catch(e){}}
  S.worship_songs=S.worship_songs.filter(function(x){return String(x.id)!==String(id)});
  lset("worship_songs",S.worship_songs);
  toast("Canción eliminada");
  draw();
}

function editWorshipProg(id){
  var p=S.worship_prog.filter(function(x){return String(x.id)===String(id)})[0];
  if(!p)return;
  initWorshipDraft(p);
  S.worship_sub="nuevo";
  draw();
}

async function saveWorshipProg(){
  syncWorshipDraftFromDom();
  var d=S.wp_draft;
  if(!d)return;
  var cleanSongs=d.setlist.filter(function(s){return s.title.trim()||s.chords.trim()}).map(function(s){
    return{title:s.title.trim()||"Canto sin título",key:s.key||"G",bpm:s.bpm.trim(),link:s.link.trim(),chords:s.chords};
  });
  var teamSummary=d.members.map(function(m){return m.name+" ("+m.role+")"}).join(", ");
  if(d.team_extra.trim())teamSummary=teamSummary?(teamSummary+" · "+d.team_extra.trim()):d.team_extra.trim();
  if(!teamSummary&&!cleanSongs.length&&!S.wp_files.length){
    toast("Asigna integrantes, agrega al menos una canción o adjunta un PDF/foto");
    return;
  }
  var songsText=cleanSongs.map(function(s,i){return(i+1)+". "+s.title+" ["+s.key+"]"}).join("\n")||"Ver archivos adjuntos";
  var dbPayload={
    service_date:d.date||today(),
    service_type:d.service_type||"Culto Dominical",
    rehearsal_date:d.rehearsal_date||null,
    rehearsal_time:d.rehearsal_time||"",
    team:teamSummary||"Equipo de alabanza",
    members:d.members,
    setlist:cleanSongs,
    songs:songsText,
    notes:d.notes.trim(),
    files:S.wp_files.slice(),
    created_by:U?U.id:null,
    created_by_name:(ME&&ME.name)?ME.name:(U?U.email:""),
    updated_at:new Date().toISOString()
  };

  var synced=false;
  if(SB){
    try{
      var res=S.wp_edit_id
        ?await SB.from("worship_programs").update(dbPayload).eq("id",S.wp_edit_id).select().single()
        :await SB.from("worship_programs").insert(dbPayload).select().single();
      if(!res.error&&res.data){
        synced=true;
        await load();
      }else if(res.error){
        toast("⚠️ Guardado local (ejecuta el SQL de Alabanza para sincronizar con todo el equipo): "+res.error.message);
      }
    }catch(e){}
  }

  if(!synced){
    var localRow=normalizeWorshipProgRow(Object.assign({id:S.wp_edit_id||Date.now(),created_at:new Date().toISOString()},dbPayload));
    if(S.wp_edit_id){
      S.worship_prog=S.worship_prog.map(function(x){return String(x.id)===String(S.wp_edit_id)?localRow:x});
    }else{
      S.worship_prog.unshift(localRow);
    }
    try{lset("worship_prog",S.worship_prog);}catch(e){toast("Espacio lleno en dispositivo; usa Supabase Storage para PDFs grandes");return;}
  }else{
    toast("✅ Programación guardada y sincronizada con todo el equipo");
  }

  S.wp_files=[];
  S.wp_edit_id=null;
  S.wp_draft=null;
  S.worship_sub="prog";
  draw();
}

async function delWorshipProg(id){
  if(!confirm("¿Eliminar esta programación de alabanza?"))return;
  if(SB){try{await SB.from("worship_programs").delete().eq("id",id);}catch(e){}}
  S.worship_prog=S.worship_prog.filter(function(x){return String(x.id)!==String(id)});
  lset("worship_prog",S.worship_prog);
  toast("Programación eliminada");
  draw();
}

// Inserta en worship_inventory quitando solas las columnas que la tabla no tenga (item/item_name, qty/quantity, cond/condition).
async function insertWorshipInvAdaptive(payload){
  var p=Object.assign({},payload),r=null;
  for(var i=0;i<8;i++){
    r=await SB.from("worship_inventory").insert(p).select().single();
    if(!r.error)return r;
    var msg=String(r.error.message||"");
    var m=msg.match(/Could not find the '([^']+)' column/)||msg.match(/column "([^"]+)" of relation/);
    if(m&&m[1]&&(m[1] in p)){delete p[m[1]];continue}
    break;
  }
  return r;
}
async function saveWorshipInv(){
  var item=$("wi_it").value.trim(),qty=parseInt($("wi_qt").value)||1,cond=$("wi_cn").value,notes=$("wi_nt").value.trim();
  if(!item){toast("Escribe el nombre del instrumento o equipo");return}
  var cleanQty=Math.max(1,qty);
  var payload={
    item:item,
    item_name:item,
    qty:cleanQty,
    quantity:cleanQty,
    cond:cond,
    condition:cond,
    notes:notes,
    created_by_name:(ME&&ME.name)?ME.name:(U?U.email:"")
  };
  var synced=false;
  if(SB){
    try{
      var r=await insertWorshipInvAdaptive(payload);
      if(!r.error&&r.data){
        synced=true;
        await load();
      }else if(r.error){
        toast("⚠️ Error Supabase: "+r.error.message);
      }
    }catch(e){}
  }
  if(!synced){
    S.worship_inv.unshift({id:Date.now(),item:item,qty:cleanQty,cond:cond,notes:notes,by:payload.created_by_name});
    lset("worship_inv",S.worship_inv);
  }else{
    toast("✅ Instrumento guardado en la nube");
  }
  draw();
}
async function delWorshipInv(id){
  if(SB){
    try{
      var rd=await SB.from("worship_inventory").delete().eq("id",id);
      if(rd&&rd.error){toast("⚠️ No se pudo eliminar en la nube: "+rd.error.message);return}
    }catch(e){}
  }
  S.worship_inv=S.worship_inv.filter(function(x){return String(x.id)!==String(id)});
  lset("worship_inv",S.worship_inv);toast("Ítem eliminado");draw();
}
function worshipFundBalance(){
  var inc=0,exp=0;
  (S.worship_funds||[]).forEach(function(f){
    if(f.kind==="income")inc+=(Number(f.amount)||0);
    else exp+=(Number(f.amount)||0);
  });
  return{inc:inc,exp:exp,bal:inc-exp};
}
async function saveWorshipFund(){
  var kind=$("wf_kind").value;
  var amt=parseFloat($("wf_amt").value)||0;
  var concept=$("wf_con").value.trim();
  var dt=$("wf_dt").value||today();
  if(!(amt>0)){toast("Escribe un monto mayor a cero");return}
  if(!concept){toast("Describe el concepto (ej. actividad pro-fondos, compra cuerdas/cables)");return}
  var payload={kind:kind,amount:amt,concept:concept,entry_date:dt,created_by_name:(ME&&ME.name)?ME.name:(U?U.email:"")};
  var synced=false;
  if(SB){
    try{
      var r=await SB.from("worship_funds").insert(payload).select().single();
      if(!r.error&&r.data){synced=true;await load();}
    }catch(e){}
  }
  if(!synced){
    S.worship_funds.unshift({id:Date.now(),kind:kind,amount:amt,concept:concept,date:dt,by:payload.created_by_name});
    lset("worship_funds",S.worship_funds);
  }
  toast(kind==="income"?"Ingreso al fondo de alabanza guardado":"Egreso de instrumentos/accesorios guardado");
  draw();
}
async function delWorshipFund(id){
  if(!confirm("¿Eliminar este movimiento del fondo de alabanza?"))return;
  if(SB){try{await SB.from("worship_funds").delete().eq("id",id);}catch(e){}}
  S.worship_funds=S.worship_funds.filter(function(x){return String(x.id)!==String(id)});
  lset("worship_funds",S.worship_funds);
  toast("Movimiento eliminado");
  draw();
}

function isMeAssignedInProg(prog){
  if(!prog||!Array.isArray(prog.members))return null;
  var myId=U?U.id:null;
  var myNorm=(ME&&ME.name)?normPersonName(ME.name):"";
  for(var i=0;i<prog.members.length;i++){
    var m=prog.members[i];
    if(myId&&m.user_id===myId)return m;
    if(myNorm&&normPersonName(m.name)===myNorm)return m;
  }
  return null;
}
function buildWorshipWhatsAppText(x){
  var lines=["🎸 *Programación de Alabanza — Iglesia ICCVGD*","📅 *Servicio:* "+fd(x.date)+" ("+esc(x.service_type||"Culto")+")"];
  if(x.rehearsal_date)lines.push("🎵 *Ensayo:* "+fd(x.rehearsal_date)+(x.rehearsal_time?" · "+x.rehearsal_time:""));
  if(Array.isArray(x.members)&&x.members.length){
    lines.push("\n👥 *Equipo asignado:*");
    x.members.forEach(function(m){lines.push("• "+m.name+" — _"+m.role+"_");});
  }else if(x.team){
    lines.push("👥 *Equipo:* "+x.team);
  }
  if(Array.isArray(x.setlist)&&x.setlist.length){
    lines.push("\n🎶 *Repertorio / Setlist:*");
    x.setlist.forEach(function(s,i){
      lines.push((i+1)+". *"+s.title+"* (Tono: "+s.key+(s.bpm?" · "+s.bpm+" BPM":"")+")"+(s.link?" → "+s.link:""));
    });
  }else if(x.songs){
    lines.push("\n🎶 *Repertorio:*\n"+x.songs);
  }
  if(x.notes)lines.push("\n📝 *Notas:* "+x.notes);
  return lines.join("\n");
}

function renderAlabanzaModule(){
  var canSeeInv=isWorshipAsis();
  var sub=S.worship_sub;
  if(!canSeeInv&&(sub==="nuevo"||sub==="inv"||sub==="fondos"))sub=null;

  var totalFiles=S.worship_prog.reduce(function(acc,x){return acc+(Array.isArray(x.files)?x.files.length:0)},0);
  var wf=worshipFundBalance();
  var h='<button class="btn alt no-print" style="margin:8px 0" onclick="switchTab(\'ini\')">← Volver a Inicio</button>';
  h+='<div class="card t-azul" style="text-align:center;padding:18px 16px"><span class="pill" style="background:#1565C0;font-size:13px">Ministerio Musical · Sincronizado</span><h3 style="margin-top:6px">🎸 Alabanza</h3><p class="note" style="margin:4px 0 0">Programación en vivo, setlist con transpositor y partituras PDF hasta 50 MB</p></div>';

  var tile1={id:"prog",ico:"🎶",bg:"#1565C0",title:"Programación",sub:"Turnos, setlist y tonos",cnt:S.worship_prog.length,fn:"S.worship_sub=(S.worship_sub==='prog'?null:'prog');draw()"};
  var tile2={id:"archivos",ico:"🎼",bg:"#8E4FC7",title:"Partituras PDF",sub:"Hasta 50 MB y fotos",cnt:totalFiles,fn:"S.worship_sub=(S.worship_sub==='archivos'?null:'archivos');draw()"};
  var tile3=canSeeInv
    ?{id:"nuevo",ico:"✍️",bg:"#2F9E5B",title:"Editor Servicio",sub:"Programar y editar",cnt:null,fn:"if(S.worship_sub==='nuevo'){S.worship_sub=null;}else{initWorshipDraft(null);S.worship_sub='nuevo';}draw()"}
    :{id:"asis_w",ico:"✅",bg:"#2F9E5B",title:"Asistencia",sub:"Ensayos y cultos",cnt:null,fn:"S.ev='Alabanza y servidores';switchTab('asis')"};
  var tile4={id:"cantos",ico:"📚",bg:"#00897B",title:"Biblioteca Cantos",sub:"Letras y acordes",cnt:(S.worship_songs||[]).length,fn:"S.worship_sub=(S.worship_sub==='cantos'?null:'cantos');draw()"};

  var tiles=[tile1,tile2,tile3,tile4];
  if(canSeeInv){
    tiles.push({id:"inv",ico:"🥁",bg:"#E07B12",title:"Inventario",sub:"Instrumentos y sonido",cnt:S.worship_inv.length,fn:"S.worship_sub=(S.worship_sub==='inv'?null:'inv');draw()"});
    tiles.push({id:"fondos",ico:"💰",bg:"#D6336C",title:"Fondo Instrumentos",sub:"Ingresos y egresos",cnt:FM(wf.bal),fn:"S.worship_sub=(S.worship_sub==='fondos'?null:'fondos');draw()"});
  }else{
    tiles.push({id:"chat_w",ico:"💬",bg:"#E07B12",title:"Chat Alabanza",sub:"Equipo musical",cnt:null,fn:"S.tab='com';S.cm='ch';S.chat_ch='privado';S.chat_priv_target='Alabanza';draw()"});
  }

  h+='<div class="ala-grid">'
    +tiles.map(function(t){
      var sel=sub===t.id;
      return'<button class="ala-tile" aria-selected="'+sel+'" onclick="'+t.fn+'">'
        +(t.cnt!==null?'<span class="ala-count">'+t.cnt+'</span>':'')
        +'<span class="ala-ico" style="background:'+t.bg+'">'+t.ico+'</span>'
        +'<div><span class="ala-lbl">'+t.title+'</span><span class="ala-sub">'+t.sub+'</span></div>'
        +'</button>';
    }).join("")
    +'</div>';

  // ===== 1. EDITOR ROBUSTO DE PROGRAMACIÓN Y SETLIST =====
  if(sub==="nuevo"&&canSeeInv){
    if(!S.wp_draft)initWorshipDraft(null);
    var d=S.wp_draft;
    var draftFilesHtml=S.wp_files.length?'<div class="att-list">'+S.wp_files.map(function(f,idx){
      var sz=f.size?(" ("+formatFileSize(f.size)+")"):"";
      return'<span class="att-chip">'+(f.kind==="pdf"?"📄 ":"🖼️ ")+esc(f.name)+sz+' <button type="button" style="border:0;background:none;color:#D6336C;font-weight:800;cursor:pointer;padding:0 2px" onclick="removeDraftWorshipFile('+idx+')">✕</button></span>';
    }).join("")+'</div>':'';

    h+='<div class="card t-verde"><h3>'+(S.wp_edit_id?'✏️ Editar programación de alabanza':'✍️ Nueva programación de alabanza')+'</h3>'
      +'<div class="grid2"><div><label style="margin-top:0">📅 Fecha del culto</label><input id="wp_dt" type="date" value="'+esc(d.date)+'"></div>'
      +'<div><label style="margin-top:0">⛪ Tipo de reunión</label><select id="wp_stype">'+["Culto Dominical","Culto de Oración","Vigilia","Reunión Juvenil","Evento Especial","Ensayo General"].map(function(tp){return'<option'+(d.service_type===tp?" selected":"")+'>'+tp+'</option>'}).join("")+'</select></div></div>'
      +'<div class="grid2"><div><label>🎵 Fecha de ensayo</label><input id="wp_rdt" type="date" value="'+esc(d.rehearsal_date)+'"></div>'
      +'<div><label>⏰ Hora de ensayo</label><input id="wp_rtm" placeholder="Ej. Sábado 4:00 p. m." value="'+esc(d.rehearsal_time)+'"></div></div>'
      +'</div>';

    // Equipo y participantes asignados
    var memTags=d.members.length?'<div style="margin:8px 0">'+d.members.map(function(m,idx){
      return'<span class="wp-member-tag"><b>'+esc(m.name)+'</b> · '+esc(m.role)+' <button type="button" style="border:0;background:none;color:#D6336C;font-weight:800;cursor:pointer" onclick="removeWorshipDraftMember('+idx+')">✕</button></span>';
    }).join("")+'</div>':'<p class="note">Aún no has agregado participantes individuales.</p>';

    h+='<div class="card"><h3>👥 Participantes e Instrumentos</h3><p class="note">Los integrantes seleccionados verán resaltada su asignación al abrir el módulo.</p>'
      +memTags
      +'<label>Seleccionar integrante del directorio</label><select id="wp_msel" onchange="if(this.value)$(\'wp_mcustom\').value=\'\'"><option value="">-- Elegir miembro o escribir abajo --</option>'+P.map(function(p){return'<option value="'+p.id+'">'+esc(p.name)+'</option>'}).join("")+'</select>'
      +'<div class="grid2"><div><label>O escribir nombre</label><input id="wp_mcustom" placeholder="Nombre del músico/voz"></div>'
      +'<div><label>Rol / Instrumento</label><select id="wp_mrole">'+WORSHIP_ROLES_LIST.map(function(rl){return'<option>'+rl+'</option>'}).join("")+'</select></div></div>'
      +'<button type="button" class="btn alt sm" onclick="addWorshipDraftMember()">➕ Agregar integrante al turno</button>'
      +'<label>Nota adicional de equipo (opcional)</label><input id="wp_tm" value="'+esc(d.team_extra)+'" placeholder="Ej. Turno grupo B / Invitado especial">'
      +'</div>';

    // Constructor dinámico de canciones (Setlist)
    var libOpts=(S.worship_songs||[]).length
      ?'<div style="display:flex;gap:6px;margin:8px 0"><select id="wp_lib_sel" style="font-size:16px"><option value="">📚 Insertar canto desde biblioteca...</option>'+(S.worship_songs||[]).map(function(s){return'<option value="'+s.id+'">'+esc(s.title)+' ['+esc(s.key)+']</option>'}).join("")+'</select><button type="button" class="chip" onclick="var v=$(\'wp_lib_sel\').value;if(v)addWorshipDraftSong(v)">➕ Insertar</button></div>'
      :'';

    var songsBuilder=d.setlist.map(function(sg,idx){
      return'<div class="wp-song-card">'
        +'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">'
        +'<b>🎵 Canción #'+(idx+1)+'</b>'
        +'<div style="display:flex;gap:4px">'
        +(idx>0?'<button type="button" class="chip" style="padding:4px 8px;font-size:13px" onclick="moveWorshipDraftSong('+idx+',-1)">⬆️</button>':'')
        +(idx<d.setlist.length-1?'<button type="button" class="chip" style="padding:4px 8px;font-size:13px" onclick="moveWorshipDraftSong('+idx+',1)">⬇️</button>':'')
        +'<button type="button" class="chip" style="padding:4px 8px;font-size:13px" onclick="saveSongToLibraryFromDraft('+idx+')" title="Guardar en biblioteca">📚 Guardar</button>'
        +'<button type="button" class="chip" style="padding:4px 8px;font-size:13px;color:#D6336C" onclick="removeWorshipDraftSong('+idx+')">🗑️</button>'
        +'</div></div>'
        +'<input id="sg_t_'+idx+'" value="'+esc(sg.title)+'" placeholder="Título de la canción (Ej. Cuan Grande Es Él)">'
        +'<div class="grid2"><div><label style="font-size:15px;margin-top:6px">🎹 Tonalidad</label><select id="sg_k_'+idx+'">'+WORSHIP_KEYS.map(function(k){return'<option'+(sg.key===k?" selected":"")+'>'+k+'</option>'}).join("")+'</select></div>'
        +'<div><label style="font-size:15px;margin-top:6px">⏱️ Tempo (BPM)</label><input id="sg_b_'+idx+'" value="'+esc(sg.bpm)+'" placeholder="Ej. 72 BPM"></div></div>'
        +'<label style="font-size:15px;margin-top:6px">🔗 Enlace YouTube / Audio referencia</label><input id="sg_l_'+idx+'" value="'+esc(sg.link)+'" placeholder="https://youtube.com/...">'
        +'<details style="margin:6px 0 0"'+(sg.chords?' open':'')+'><summary style="font-size:15px">🎼 Letra y acordes (transponible en vivo)</summary>'
        +'<textarea id="sg_c_'+idx+'" rows="4" style="font-family:monospace;font-size:15px;margin-top:6px" placeholder="Usa corchetes para los acordes, ej:\n[G]Cuan grande es [Em]Él\n[C]Mi corazón [D]entona la canción">'+esc(sg.chords)+'</textarea>'
        +'</details></div>';
    }).join("");

    h+='<div class="card"><h3>🎶 Lista de Canciones (Setlist)</h3>'+libOpts+songsBuilder
      +'<button type="button" class="btn alt sm" onclick="addWorshipDraftSong(null)">➕ Añadir otra canción al repertorio</button></div>';

    // Adjuntos PDF hasta 50 MB y fotos
    h+='<div class="card"><h3>📎 Partituras PDF (hasta '+WORSHIP_MAX_PDF_MB+' MB) y Fotos</h3>'
      +'<input id="wp_fl" type="file" accept="application/pdf,image/*" multiple onchange="handleWorshipFiles(this)" style="padding:10px"'+(S.wp_uploading?' disabled':'')+'>'
      +'<small class="note">Puedes subir varios PDF pesados (hasta <b>'+WORSHIP_MAX_PDF_MB+' MB por archivo</b>) o fotos de acordes; se sincronizan automáticamente para todos los integrantes.</small>'
      +(S.wp_uploading?'<div class="alert" style="margin-top:8px">⏳ <b>Subiendo archivo(s) a la nube...</b> Por favor espera un momento.</div>':'')
      +draftFilesHtml
      +'<label>📝 Indicaciones de sonido, dinámica o ministración</label><textarea id="wp_nt" rows="2" placeholder="Ej. Entrada suave en teclado, transición espontánea en el coro">'+esc(d.notes)+'</textarea>'
      +'<button class="btn" onclick="saveWorshipProg()"'+(S.wp_uploading?' disabled':'')+'>💾 '+(S.wp_edit_id?'Actualizar y sincronizar cambios':'Publicar y sincronizar con el equipo')+'</button>'
      +'<button class="btn alt" onclick="S.wp_edit_id=null;S.wp_draft=null;S.wp_files=[];S.worship_sub=\'prog\';draw()">Cancelar</button></div>';

  // ===== 2. LISTADO DE PROGRAMACIONES SINCRONIZADAS CON TRANSPOSITOR EN VIVO =====
  }else if(sub==="prog"){
    if(!S.worship_prog.length){
      h+='<div class="card"><p class="note">Aún no hay programaciones registradas.</p>'+(canSeeInv?'<button class="btn sm" onclick="initWorshipDraft(null);S.worship_sub=\'nuevo\';draw()">✍️ Crear primera programación</button>':'')+'</div>';
    }else{
      h+=S.worship_prog.map(function(x){
        var myAssign=isMeAssignedInProg(x);
        var files=Array.isArray(x.files)?x.files:[];
        var setlist=Array.isArray(x.setlist)?x.setlist:[];
        var members=Array.isArray(x.members)?x.members:[];

        var assignBanner=myAssign
          ?'<div class="wp-assigned-banner"><span>⭐ ¡Estás asignado en este servicio!</span><span class="pill" style="background:rgba(0,0,0,.25)">'+esc(myAssign.role)+'</span></div>'
          :'';

        var membersHtml='';
        if(members.length){
          membersHtml='<div style="margin:8px 0"><b style="font-size:15px">👥 Equipo asignado:</b><div style="margin-top:4px">'+members.map(function(m){
            var isMine=myAssign&&m.name===myAssign.name&&m.role===myAssign.role;
            return'<span class="wp-member-tag'+(isMine?" mine":"")+'">'+esc(m.name)+' · '+esc(m.role)+'</span>';
          }).join("")+'</div></div>';
        }else if(x.team){
          membersHtml='<p style="margin:6px 0"><b>👥 Equipo:</b> '+esc(x.team)+'</p>';
        }

        var setlistHtml='';
        if(setlist.length){
          setlistHtml='<div style="margin-top:8px"><b style="font-size:16px">🎶 Repertorio ('+setlist.length+' cantos):</b>';
          setlist.forEach(function(sg,sIdx){
            var tKey=x.id+"_"+sIdx;
            var semi=S.wp_transpose[tKey]||0;
            var baseK=sg.key||"G";
            var curK=baseK.replace(/^([A-G](?:#|b)?)/,function(m){return transposeNote(m,semi)});
            setlistHtml+='<div class="wp-song-card">'
              +'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">'
              +'<b>'+(sIdx+1)+'. '+esc(sg.title)+'</b>'
              +'<span class="wp-key-pill">🎹 '+esc(curK)+(semi!==0?' ('+(semi>0?"+"+semi:semi)+')':'')+'</span>'
              +'</div>'
              +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center">'
              +(sg.bpm?'<small class="note">⏱️ '+esc(sg.bpm)+'</small>':'')
              +'<button class="chip" style="font-size:13px;padding:4px 9px" onclick="S.wp_transpose[\''+tKey+'\']=(S.wp_transpose[\''+tKey+'\']||0)-1;draw()">♭ -1</button>'
              +'<button class="chip" style="font-size:13px;padding:4px 9px" onclick="S.wp_transpose[\''+tKey+'\']=(S.wp_transpose[\''+tKey+'\']||0)+1;draw()">♯ +1</button>'
              +(semi!==0?'<button class="chip" style="font-size:13px;padding:4px 9px" onclick="S.wp_transpose[\''+tKey+'\']=0;draw()">Original</button>':'')
              +(sg.chords?'<button class="chip" style="font-size:13px;padding:4px 10px;background:#1565C0;color:#fff;border:0" onclick="openStageReader(\''+x.id+'\','+sIdx+')">📖 Modo Atril</button>':'')
              +(sg.link?'<a class="chip" style="font-size:13px;padding:4px 10px;text-decoration:none" href="'+esc(sg.link)+'" target="_blank" rel="noopener">▶️ Escuchar</a>':'')
              +'</div>'
              +(sg.chords?'<details style="margin:6px 0 0"><summary style="font-size:14px">Ver letra y acordes en tono '+esc(curK)+'</summary><div class="wp-chord-box" style="font-size:15px">'+formatChordsHtml(sg.chords,semi)+'</div></details>':'')
              +'</div>';
          });
          setlistHtml+='</div>';
        }else if(x.songs){
          setlistHtml='<p style="margin:6px 0"><b>Repertorio:</b> '+fmtLines(x.songs)+'</p>';
        }

        var filesView='';
        if(files.length){
          filesView+='<div style="margin-top:8px"><b style="font-size:16px">📎 Partituras y Archivos ('+files.length+'):</b><div class="att-grid">';
          files.forEach(function(f,fIdx){
            var imgSrc=f.url||f.data||"";
            var sz=f.size?(" · "+formatFileSize(f.size)):"";
            if(f.kind==="img"){
              filesView+='<div class="att-card"><img src="'+imgSrc+'" alt="'+esc(f.name)+'" onclick="openWorshipImgModal(\''+x.id+'\','+fIdx+')"><small style="font-size:13px;word-break:break-word">🖼️ '+esc(f.name)+sz+'</small></div>';
            }else{
              filesView+='<div class="att-card" style="justify-content:center"><span style="font-size:34px">📄</span><small style="font-size:13px;word-break:break-word">'+esc(f.name)+sz+'</small><button class="chip" style="font-size:13px;padding:5px 10px" onclick="openWorshipPdf(\''+x.id+'\','+fIdx+')">Abrir PDF</button></div>';
            }
          });
          filesView+='</div></div>';
        }

        var waUrl="https://wa.me/?text="+encodeURIComponent(buildWorshipWhatsAppText(x));
        return'<div class="card'+(myAssign?" t-verde":"")+'">'
          +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
          +'<b>📅 '+fd(x.date)+' · '+esc(x.service_type||"Culto")+'</b>'
          +(x.rehearsal_date?'<span class="pill" style="background:#8E4FC7;font-size:12px">🎵 Ensayo: '+fd(x.rehearsal_date)+(x.rehearsal_time?' '+esc(x.rehearsal_time):'')+'</span>':'')
          +'</div>'
          +assignBanner
          +membersHtml
          +setlistHtml
          +filesView
          +(x.notes?'<p class="note" style="margin-top:8px">📝 '+esc(x.notes)+'</p>':'')
          +'<div class="grid2" style="margin-top:10px">'
          +'<a class="btn alt sm" style="display:block;text-align:center;text-decoration:none;margin:0;background:#25D366;color:#fff" href="'+waUrl+'" target="_blank" rel="noopener">💬 Enviar por WhatsApp</a>'
          +(canSeeInv?'<button class="btn alt sm" style="margin:0" onclick="editWorshipProg(\''+x.id+'\')">✏️ Editar</button>':'')
          +'</div>'
          +(canSeeInv?'<button class="btn alt sm" style="color:#D6336C" onclick="delWorshipProg(\''+x.id+'\')">🗑️ Eliminar programación</button>':'')
          +'</div>';
      }).join("");
    }

  // ===== 3. PARTITURAS PDF (HASTA 50 MB) Y FOTOS =====
  }else if(sub==="archivos"){
    var allAtts=[];
    S.worship_prog.forEach(function(x){
      (Array.isArray(x.files)?x.files:[]).forEach(function(f,fIdx){
        allAtts.push({prog:x,file:f,idx:fIdx});
      });
    });
    var qF=(S.wp_file_q||"").toLowerCase();
    var filtAtts=allAtts.filter(function(it){
      return !qF || (it.file.name||"").toLowerCase().indexOf(qF)>-1 || (it.prog.service_type||"").toLowerCase().indexOf(qF)>-1;
    });
    if(!allAtts.length){
      h+='<div class="card"><p class="note">Aún no hay partituras en PDF ni fotos de acordes adjuntas.</p>'+(canSeeInv?'<button class="btn sm" onclick="initWorshipDraft(null);S.worship_sub=\'nuevo\';draw()">✍️ Subir partituras PDF (hasta '+WORSHIP_MAX_PDF_MB+' MB)</button>':'')+'</div>';
    }else{
      h+='<div class="card"><h3>🎼 Partituras PDF y Fotos ('+filtAtts.length+')</h3>'
        +'<input type="search" placeholder="🔍 Buscar partitura por nombre o culto..." value="'+esc(S.wp_file_q||"")+'" oninput="S.wp_file_q=this.value;draw()" style="margin:8px 0">'
        +'<div class="att-grid">';
      filtAtts.forEach(function(it){
        var imgSrc=it.file.url||it.file.data||"";
        var sz=it.file.size?(" · "+formatFileSize(it.file.size)):"";
        if(it.file.kind==="img"){
          h+='<div class="att-card"><img src="'+imgSrc+'" alt="'+esc(it.file.name)+'" onclick="openWorshipImgModal(\''+it.prog.id+'\','+it.idx+')"><small style="font-size:13px;word-break:break-word">🖼️ '+esc(it.file.name)+sz+'</small><small class="note" style="font-size:12px">'+fd(it.prog.date)+'</small></div>';
        }else{
          h+='<div class="att-card" style="justify-content:center"><span style="font-size:34px">📄</span><small style="font-size:13px;word-break:break-word">'+esc(it.file.name)+sz+'</small><small class="note" style="font-size:12px">'+fd(it.prog.date)+'</small><button class="chip" style="font-size:13px;padding:5px 10px" onclick="openWorshipPdf(\''+it.prog.id+'\','+it.idx+')">Abrir PDF</button></div>';
        }
      });
      h+='</div></div>';
    }

  // ===== 4. BIBLIOTECA DE CANTOS COMPARTIDA =====
  }else if(sub==="cantos"){
    if(canSeeInv){
      var addSongForm='<label style="margin-top:0">Título del canto</label><input id="lib_t" placeholder="Ej. Santo Es El Que Vive">'
        +'<div class="grid2"><div><label>🎹 Tono original</label><select id="lib_k">'+WORSHIP_KEYS.map(function(k){return'<option'+(k==="G"?" selected":"")+'>'+k+'</option>'}).join("")+'</select></div>'
        +'<div><label>⏱️ Tempo (BPM)</label><input id="lib_b" placeholder="Ej. 75 BPM"></div></div>'
        +'<label>🔗 Enlace YouTube / Referencia</label><input id="lib_l" placeholder="https://youtube.com/...">'
        +'<label>🎼 Letra y acordes (usa [Acorde])</label><textarea id="lib_c" rows="4" style="font-family:monospace;font-size:15px" placeholder="[G]Aquí estoy te ofrezco todo lo que [D]soy..."></textarea>'
        +'<button class="btn" onclick="var t=$(\'lib_t\').value.trim();if(!t){toast(\'Escribe el título\');return}saveWorshipSongItem({title:t,author:\'\',key:$(\'lib_k\').value,bpm:$(\'lib_b\').value.trim(),link:$(\'lib_l\').value.trim(),chords:$(\'lib_c\').value})">💾 Guardar en biblioteca</button>';
      h+=foldBtn("wp_lib_add","➕","Agregar canto a la biblioteca",null,"#00897B",addSongForm,false);
    }
    var qS=(S.wp_song_q||"").toLowerCase();
    var songsList=(S.worship_songs||[]).filter(function(s){return !qS || s.title.toLowerCase().indexOf(qS)>-1 || (s.chords||"").toLowerCase().indexOf(qS)>-1});
    h+='<div class="card"><h3>📚 Biblioteca de Cantos ('+songsList.length+')</h3><input type="search" placeholder="🔍 Buscar canto por título o letra..." value="'+esc(S.wp_song_q||"")+'" oninput="S.wp_song_q=this.value;draw()" style="margin-top:8px"></div>';
    h+=songsList.length?songsList.map(function(s){
      var tKey="lib_"+s.id;
      var semi=S.wp_transpose[tKey]||0;
      var curK=(s.key||"G").replace(/^([A-G](?:#|b)?)/,function(m){return transposeNote(m,semi)});
      return'<div class="card">'
        +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>🎵 '+esc(s.title)+'</b><span class="wp-key-pill">🎹 '+esc(curK)+'</span></div>'
        +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">'
        +'<button class="chip" style="font-size:13px;padding:4px 9px" onclick="S.wp_transpose[\''+tKey+'\']=(S.wp_transpose[\''+tKey+'\']||0)-1;draw()">♭ -1</button>'
        +'<button class="chip" style="font-size:13px;padding:4px 9px" onclick="S.wp_transpose[\''+tKey+'\']=(S.wp_transpose[\''+tKey+'\']||0)+1;draw()">♯ +1</button>'
        +(s.link?'<a class="chip" style="font-size:13px;padding:4px 10px;text-decoration:none" href="'+esc(s.link)+'" target="_blank" rel="noopener">▶️ Audio</a>':'')
        +(canSeeInv?'<button class="chip" style="font-size:13px;padding:4px 10px;color:#D6336C" onclick="delWorshipSongItem(\''+s.id+'\')">🗑️</button>':'')
        +'</div>'
        +(s.chords?'<details style="margin:8px 0 0"><summary style="font-size:15px">Ver letra y acordes ('+esc(curK)+')</summary><div class="wp-chord-box" style="font-size:15px">'+formatChordsHtml(s.chords,semi)+'</div></details>':'')
        +'</div>';
    }).join(""):'<div class="card"><p class="note">Aún no hay cantos guardados en la biblioteca.</p></div>';

  // ===== 5. INVENTARIO DE INSTRUMENTOS =====
  }else if(sub==="inv"&&canSeeInv){
    h+='<div class="card"><h3>🥁 Registrar instrumento o equipo</h3><label>Instrumento / Equipo</label><input id="wi_it" placeholder="Ej. Guitarra eléctrica, consola, micrófono inalámbrico"><label>Cantidad</label><input id="wi_qt" type="number" min="1" value="1"><label>Estado</label><select id="wi_cn"><option>Óptimo</option><option>Requiere revisión</option><option>En mantenimiento</option></select><label>Ubicación o nota</label><input id="wi_nt" placeholder="Ej. Tarima principal / Estuche azul"><button class="btn" onclick="saveWorshipInv()">💾 Agregar al inventario</button></div>';
    h+=S.worship_inv.length?S.worship_inv.map(function(x){var cCol=x.cond==="Óptimo"?"#2F9E5B":x.cond==="Requiere revisión"?"#E07B12":"#D6336C";return'<div class="card row"><span class="av" style="background:'+cCol+'">🎸</span><span class="grow"><b>'+esc(x.item)+' (x'+x.qty+')</b><small>Estado: '+esc(x.cond)+(x.notes?" · "+esc(x.notes):"")+'</small></span><button class="chip" onclick="delWorshipInv(\''+x.id+'\')">🗑️</button></div>'}).join(""):'<div class="card"><p class="note">Aún no hay instrumentos registrados en el inventario.</p></div>';

  // ===== 6. FONDO DE INSTRUMENTOS =====
  }else if(sub==="fondos"&&canSeeInv){
    var bInfo=worshipFundBalance();
    h+='<div class="stats">'
      +'<div class="stat" style="background:#2F9E5B"><b>'+FM(bInfo.inc)+'</b>Ingresos fondo</div>'
      +'<div class="stat" style="background:#E07B12"><b>'+FM(bInfo.exp)+'</b>Egresos equipo</div>'
      +'<div class="stat" style="background:'+(bInfo.bal>=0?"#1565C0":"#D6336C")+';grid-column:span 2"><b>'+FM(bInfo.bal)+'</b>Saldo disponible para instrumentos y accesorios</div>'
      +'</div>';
    h+='<div class="card"><h3>💰 Fondo de Compra de Instrumentos y Accesorios</h3><p class="note">Registra ingresos (ofrendas, actividades, aportes) y egresos (cuerdas, cables, micrófonos, reparación o compra de instrumentos).</p>'
      +'<label>Tipo de movimiento</label><select id="wf_kind"><option value="income">➕ Ingreso al fondo de alabanza</option><option value="expense">➖ Egreso (compra de instrumentos / accesorios)</option></select>'
      +'<label>Monto ($)</label><input id="wf_amt" type="number" min="0" step="1000" inputmode="numeric" placeholder="0">'
      +'<label>Concepto / Detalle</label><input id="wf_con" placeholder="Ej. Actividad pro-instrumentos / Compra juego de cuerdas y cables">'
      +'<label>Fecha</label><input id="wf_dt" type="date" value="'+today()+'">'
      +'<button class="btn" onclick="saveWorshipFund()">💾 Registrar movimiento</button></div>';
    h+=S.worship_funds.length?S.worship_funds.map(function(f){
      var isInc=f.kind==="income";
      return'<div class="card row"><span class="av" style="background:'+(isInc?"#2F9E5B":"#E07B12")+'">'+(isInc?"➕":"➖")+'</span><span class="grow"><b>'+esc(f.concept)+'</b><small>'+fd(f.date)+(f.by?' · '+esc(f.by):'')+'</small></span><b style="color:'+(isInc?"#2F9E5B":"#E07B12")+'">'+(isInc?"+":"-")+FM(f.amount)+'</b><button class="chip" onclick="delWorshipFund(\''+f.id+'\')">🗑️</button></div>';
    }).join(""):'<div class="card"><p class="note">Aún no hay movimientos registrados en el fondo de alabanza.</p></div>';
  }
  return h;
}
