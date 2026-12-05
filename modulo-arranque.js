// ============================================================
// MÓDULO: ARRANQUE: función que inicia la app cuando todos los módulos ya cargaron
// Se carga en orden desde index.html y comparte funciones y datos con los demás módulos.
// ============================================================
function iniciarApp(){

if(location.hash.indexOf("type=recovery")>-1)S.rec=true;
if(SB&&SB.auth&&SB.auth.onAuthStateChange){SB.auth.onAuthStateChange(function(ev){if(ev==="PASSWORD_RECOVERY"){S.rec=true;draw()}});}

// Watchdog de arranque: evita que la pantalla se quede congelada en "Cargando..."
setTimeout(function(){
  var appEl = $("app");
  if(appEl && appEl.textContent && appEl.textContent.trim() === "Cargando..."){
    showFatalError("Tiempo de espera agotado", "La conexión tardó demasiado o hubo un bloqueo de caché. Toca Reintentar o Ir a iniciar sesión.");
  }
}, 8000);

setupAutoUpdate();
boot();

}
