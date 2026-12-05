// ============================================================
// MÓDULO: GRÁFICAS SVG (informes, finanzas y discipulado)
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================

// ===== MOTOR DE GRÁFICOS SVG VARIADOS =====
function svgCartesianDiscipulado(B){
  var W=580,H=230,padL=34,padR=14,padT=22,padB=44;
  var plotW=W-padL-padR,plotH=H-padT-padB;
  var maxY=12;
  var lvls=[
    {lv:1,label:"Nivel 1",mx:8,c:"#1565C0"},
    {lv:2,label:"Nivel 2",mx:12,c:"#2F9E5B"},
    {lv:3,label:"Nivel 3",mx:12,c:"#8E4FC7"},
    {lv:4,label:"Nivel 4",mx:12,c:"#E07B12"},
    {lv:5,label:"Ministerio",mx:12,c:"#D6336C"}
  ];
  var gW=plotW/lvls.length;
  var svg='<div class="chart-box"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Plano cartesiano de avance por niveles y lecciones">';
  for(var y=0;y<=maxY;y+=2){
    var py=padT+plotH-(y/maxY)*plotH;
    svg+='<line x1="'+padL+'" y1="'+py+'" x2="'+(W-padR)+'" y2="'+py+'" stroke="var(--line)" stroke-dasharray="'+(y===0?'':'3,3')+'" stroke-width="'+(y===0?'1.5':'1')+'"/>';
    svg+='<text x="'+(padL-6)+'" y="'+(py+4)+'" text-anchor="end" font-size="11" fill="var(--mute)">'+y+'</text>';
  }
  svg+='<line x1="'+padL+'" y1="'+padT+'" x2="'+padL+'" y2="'+(padT+plotH)+'" stroke="var(--mute)" stroke-width="1.5"/>';
  svg+='<text x="10" y="'+(padT+plotH/2)+'" transform="rotate(-90 10 '+(padT+plotH/2)+')" text-anchor="middle" font-size="11" font-weight="700" fill="var(--mute)">Lecciones / Pasos</text>';

  lvls.forEach(function(g,gi){
    var gx=padL+gi*gW;
    if(gi>0)svg+='<line x1="'+gx+'" y1="'+padT+'" x2="'+gx+'" y2="'+(padT+plotH)+'" stroke="var(--line)" stroke-width="1"/>';
    var items=B.filter(function(p){return p.level===g.lv}).sort(function(a,b){return(b.step||1)-(a.step||1)});
    var refH=(g.mx/maxY)*plotH;
    svg+='<rect x="'+(gx+6)+'" y="'+(padT+plotH-refH)+'" width="'+(gW-12)+'" height="'+refH+'" rx="6" fill="'+g.c+'" opacity="0.08"/>';
    if(items.length){
      var innerW=gW-16;
      var colW=Math.min(22,Math.max(6,(innerW-(items.length-1)*3)/items.length));
      var totalColsW=items.length*colW+(items.length-1)*3;
      var startX=gx+(gW-totalColsW)/2;
      items.forEach(function(p,pi){
        var st=Math.min(maxY,Math.max(1,p.level>=5?12:(p.step||1)));
        var ch=(st/maxY)*plotH;
        var cx=startX+pi*(colW+3);
        var cy=padT+plotH-ch;
        var col=SC[p.status]?SC[p.status][0]:g.c;
        svg+='<g style="cursor:pointer" onclick="S.tb='+p.id+';draw()"><title>'+esc(p.name)+' · Paso '+st+' de '+g.mx+'</title>';
        svg+='<rect x="'+cx+'" y="'+cy+'" width="'+colW+'" height="'+ch+'" rx="4" fill="'+col+'"/>';
        if(colW>=11)svg+='<text x="'+(cx+colW/2)+'" y="'+(cy-4)+'" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">'+st+'</text>';
        svg+='</g>';
      });
    }else{
      svg+='<text x="'+(gx+gW/2)+'" y="'+(padT+plotH-8)+'" text-anchor="middle" font-size="11" fill="var(--mute)">0</text>';
    }
    svg+='<text x="'+(gx+gW/2)+'" y="'+(padT+plotH+15)+'" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">'+g.label+'</text>';
    svg+='<text x="'+(gx+gW/2)+'" y="'+(padT+plotH+28)+'" text-anchor="middle" font-size="10" fill="var(--mute)">('+items.length+' pers.)</text>';
  });
  svg+='</svg></div>';
  return svg;
}

function svgAreaLineChart(labels,values,color){
  var W=560,H=165,padL=32,padR=16,padT=20,padB=30;
  var plotW=W-padL-padR,plotH=H-padT-padB;
  var mx=Math.max.apply(null,values.concat([5]));
  var pts=values.map(function(v,i){
    var x=padL+(values.length>1?(i/(values.length-1))*plotW:plotW/2);
    var y=padT+plotH-(v/mx)*plotH;
    return{x:x,y:y,v:v,l:labels[i]};
  });
  var lineD=pts.map(function(p,i){return(i===0?"M":"L")+p.x.toFixed(1)+","+p.y.toFixed(1)}).join(" ");
  var areaD=lineD+" L"+pts[pts.length-1].x.toFixed(1)+","+(padT+plotH)+" L"+pts[0].x.toFixed(1)+","+(padT+plotH)+" Z";
  var svg='<div class="chart-box"><svg viewBox="0 0 '+W+' '+H+'"><defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+color+'" stop-opacity="0.38"/><stop offset="100%" stop-color="'+color+'" stop-opacity="0.02"/></linearGradient></defs>';
  for(var g=0;g<=3;g++){
    var gy=padT+(g/3)*plotH,val=Math.round(mx*(1-g/3));
    svg+='<line x1="'+padL+'" y1="'+gy+'" x2="'+(W-padR)+'" y2="'+gy+'" stroke="var(--line)" stroke-dasharray="3,3"/>';
    svg+='<text x="'+(padL-6)+'" y="'+(gy+4)+'" text-anchor="end" font-size="11" fill="var(--mute)">'+val+'</text>';
  }
  svg+='<path d="'+areaD+'" fill="url(#areaGrad)"/>';
  svg+='<path d="'+lineD+'" fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  pts.forEach(function(p){
    svg+='<circle cx="'+p.x+'" cy="'+p.y+'" r="4.5" fill="var(--card)" stroke="'+color+'" stroke-width="2.5"/>';
    svg+='<text x="'+p.x+'" y="'+(p.y-8)+'" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">'+p.v+'</text>';
    svg+='<text x="'+p.x+'" y="'+(padT+plotH+18)+'" text-anchor="middle" font-size="11" fill="var(--mute)">'+esc(p.l)+'</text>';
  });
  svg+='</svg></div>';
  return svg;
}

function svgGroupedFinanceChart(months,incVals,expVals){
  var W=560,H=185,padL=46,padR=14,padT=20,padB=32;
  var plotW=W-padL-padR,plotH=H-padT-padB;
  var mx=Math.max.apply(null,incVals.concat(expVals,[1000]));
  var gW=plotW/months.length;
  var svg='<div class="chart-box"><svg viewBox="0 0 '+W+' '+H+'">';
  for(var g=0;g<=3;g++){
    var gy=padT+(g/3)*plotH,val=Math.round((mx*(1-g/3))/1000);
    svg+='<line x1="'+padL+'" y1="'+gy+'" x2="'+(W-padR)+'" y2="'+gy+'" stroke="var(--line)" stroke-dasharray="3,3"/>';
    svg+='<text x="'+(padL-6)+'" y="'+(gy+4)+'" text-anchor="end" font-size="11" fill="var(--mute)">$'+val+'k</text>';
  }
  months.forEach(function(m,i){
    var gx=padL+i*gW,cx=gx+gW/2;
    var bw=Math.min(20,gW*0.32);
    var h1=(incVals[i]/mx)*plotH,h2=(expVals[i]/mx)*plotH;
    svg+='<rect x="'+(cx-bw-2)+'" y="'+(padT+plotH-h1)+'" width="'+bw+'" height="'+Math.max(2,h1)+'" rx="4" fill="#2F9E5B"><title>Ingresos: '+FM(incVals[i])+'</title></rect>';
    svg+='<rect x="'+(cx+2)+'" y="'+(padT+plotH-h2)+'" width="'+bw+'" height="'+Math.max(2,h2)+'" rx="4" fill="#E07B12"><title>Egresos: '+FM(expVals[i])+'</title></rect>';
    svg+='<text x="'+cx+'" y="'+(padT+plotH+18)+'" text-anchor="middle" font-size="11" font-weight="600" fill="var(--mute)">'+esc(m)+'</text>';
  });
  svg+='</svg></div><div class="chart-leg"><span><i style="background:#2F9E5B"></i>Ingresos</span><span><i style="background:#E07B12"></i>Egresos</span></div>';
  return svg;
}

function svgDonutChart(items){
  var tot=items.reduce(function(s,x){return s+x.val},0);
  if(!tot)return'';
  var R=54,cx=72,cy=72,circ=2*Math.PI*R,acc=0;
  var svg='<div class="donut-wrap"><svg width="144" height="144" viewBox="0 0 144 144">';
  items.forEach(function(it){
    if(!it.val)return;
    var dash=(it.val/tot)*circ;
    svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="'+it.color+'" stroke-width="22" stroke-dasharray="'+dash.toFixed(2)+' '+circ.toFixed(2)+'" stroke-dashoffset="'+(-acc).toFixed(2)+'" transform="rotate(-90 '+cx+' '+cy+')"/>';
    acc+=dash;
  });
  svg+='<text x="'+cx+'" y="'+(cy-2)+'" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">'+tot+'</text>';
  svg+='<text x="'+cx+'" y="'+(cy+13)+'" text-anchor="middle" font-size="11" fill="var(--mute)">Total</text></svg>';
  svg+='<div style="flex:1;min-width:170px">';
  items.forEach(function(it){
    var pc=Math.round((it.val/tot)*100);
    svg+='<div style="display:flex;justify-content:space-between;align-items:center;font-size:16px;padding:4px 0;border-bottom:1px solid var(--line)"><span><i style="display:inline-block;width:11px;height:11px;border-radius:50%;background:'+it.color+';margin-right:6px"></i>'+esc(it.label)+'</span><b>'+it.val+' ('+pc+'%)</b></div>';
  });
  svg+='</div></div>';
  return svg;
}

function svgRadialGauge(pts,maxPts,label){
  var R=48,cx=62,cy=62,circ=2*Math.PI*R,pct=Math.min(1,pts/Math.max(1,maxPts)),dash=pct*circ;
  var svg='<div style="display:flex;align-items:center;gap:14px"><svg width="124" height="124" viewBox="0 0 124 124">';
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="var(--soft)" stroke-width="12"/>';
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#2F9E5B" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+dash.toFixed(2)+' '+circ.toFixed(2)+'" transform="rotate(-90 '+cx+' '+cy+')"/>';
  svg+='<text x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle" font-size="20" font-weight="700" fill="var(--ink)">'+Math.round(pct*100)+'%</text></svg>';
  svg+='<div class="grow"><b style="font-size:19px">'+pts+' de '+maxPts+' puntos</b><p class="note" style="margin:4px 0">Rango actual: <b>'+esc(label)+'</b></p><p class="note">Resuelve misterios y desafíos semanales con menos pistas para subir.</p></div></div>';
  return svg;
}
