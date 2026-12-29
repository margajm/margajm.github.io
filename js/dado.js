(function(){
// al abrir los archivos sin servidor, los enlaces a carpetas apuntan a su index.html
if(location.protocol==="file:"){document.querySelectorAll('a[href$="/"]').forEach(function(a){var h=a.getAttribute("href");if(!/^https?:/.test(h))a.setAttribute("href",h+"index.html")})}
var boton=document.querySelector(".boton-dado"),caja=document.querySelector("dialog");
if(!boton||!caja||!caja.showModal)return;
var cubo=caja.querySelector(".cubo"),texto=caja.querySelector(".salio"),ir=caja.querySelector("a"),otra=caja.querySelector(".otra"),cerrar=caja.querySelector(".cerrar");
var secciones=[["Sobre mí","sobre-mi/"],["Proyectos","proyectos/"],["Bitácora","bitacora/"]];
var base=boton.getAttribute("data-base"),vueltas=0,espera;
var giros=[[0,0],[0,-90],[0,-180],[0,90],[-90,0],[90,0]],cual=[0,1,2,1,0,2];
function lanzar(){
 var n=Math.floor(Math.random()*6),s=secciones[cual[n]];vueltas+=2;
 cubo.style.transform="rotateX("+(giros[n][0]+vueltas*360)+"deg) rotateY("+(giros[n][1]+vueltas*360)+"deg)";
 texto.textContent="Rodando…";ir.hidden=true;clearTimeout(espera);
 var quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
 espera=setTimeout(function(){texto.textContent="Salió "+s[0]+".";ir.textContent="Ir a "+s[0];ir.href=base+s[1]+(location.protocol==="file:"?"index.html":"");ir.hidden=false},quieto?0:1400);
}
boton.addEventListener("click",function(){caja.showModal();requestAnimationFrame(function(){requestAnimationFrame(lanzar)})});
otra.addEventListener("click",lanzar);
cerrar.addEventListener("click",function(){caja.close()});
})();
