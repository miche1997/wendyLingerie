// hacer el uso del dom
const brassiers = [
  // { name: "Brassier Rojo", img: "img/rojo.jpg" }
];

let tarjetas = document.querySelector("#brassiers");

if (tarjetas) {
  brassiers.forEach((y) => {
    tarjetas.innerHTML += `
      <div class="tarjetas">
        <img src="${y.img}" alt="${y.name}">
        <div class="tarjeta-body">
          <h3 class="tarjeta-titulo text-center text-primary">${y.name}</h3>
          <p class="tarjeta-texto">Brassier de encaje rojo pasión, ideal para noches románticas.</p>
          <a class="tarjeta-boton" href="#">Ver más</a>
        </div>
      </div>
    `;
  });
}

// agregar contenido a boton
let guardar = document.getElementById("boton");
let mensaje = document.getElementById("mensaje");

if (guardar && mensaje) {
  guardar.addEventListener("click", function() {
    mensaje.textContent = "redirigiendo a comprar";

    setTimeout(function(){
        window.location.href = "combos.html"
    })
  });
}

// agregar formulario
let enviando = document.getElementById("enviar");
let mensaje1 = document.getElementById("mensaje1");

if (enviando && mensaje1) {
  enviando.addEventListener("click", function(event) {
    event.preventDefault();
    mensaje1.textContent = "envie su formulario";
  });
}// formulario ingreso 
let ingresa = document.getElementById("envio");
let enviar = document.getElementById("enviado");
if(ingresa && enviar){
    ingresa.addEventListener("click",function(event){
        event.preventDefault();
        enviar.textContent ="registro realizado";
    }



)
}// combos 
let ver = document.getElementById("tarjeta-boton");
let medir = document.getElementById("medidas");
let precio = document.getElementById("precio");
if (ver && medir &&precio){
    ver.addEventListener("click",function(event){
        event.preventDefault();
        medir.textContent = "s , m , L";
        precio.textContent = "$25000";
    }




)
}