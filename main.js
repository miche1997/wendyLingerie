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
    mensaje1.textContent = "formulario enviado";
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
const tallas = ["S, M, L", "XS, S, M", "M, L, XL", "Única talla"];
const precios = ["$25.000", "$35.000", "$45.000", "$60.000", "$85.000"];

// Selecciona las 6 tarjetas dentro de la sección Kimonos
const tarjetas1 = document.querySelectorAll("#Kimonos .tarjetas");

tarjetas1.forEach((tarjeta) => {
  const boton = tarjeta.querySelector(".tarjeta-boton");
  const body = tarjeta.querySelector(".tarjeta-body");

  boton.addEventListener("click", function(event) {
    event.preventDefault();

    // Si la tarjeta aún no tiene los párrafos de precio/medidas, los crea
    let precioP = tarjeta.querySelector(".precio-info") || tarjeta.querySelector("#precio");
    let medidasP = tarjeta.querySelector(".medidas-info") || tarjeta.querySelector("#medidas");

    if (!precioP) {
      precioP = document.createElement("p");
      precioP.classList.add("precio-info");
      body.appendChild(precioP);
    }

    if (!medidasP) {
      medidasP = document.createElement("p");
      medidasP.classList.add("medidas-info");
      body.appendChild(medidasP);
    }

    // Asigna un precio y una talla aleatoria
    const precioRandom = precios[Math.floor(Math.random() * precios.length)];
    const tallaRandom = tallas[Math.floor(Math.random() * tallas.length)];

    precioP.textContent = "Precio: " + precioRandom;
    medidasP.textContent = "Tallas: " + tallaRandom;
  });
});
// brassiers 
let medidas2 = ["S, M, L", "XS, S, M", "M, L, XL", "Única talla"];
let precios2 = ["10.000", "15.000", "30,000", "$35.000", "$45.000", "$50.000",];
const tarjetas3 = document.querySelectorAll("#brassiers , .tarjetas");
tarjetas3.forEach((tarjeta) => {
  const boton = tarjeta.querySelector(".tarjeta-boton");
  const body = tarjeta.querySelector(".tarjeta-body");

  boton.addEventListener("click", function(event) {
    event.preventDefault();

    // Si la tarjeta aún no tiene los párrafos de precio/medidas, los crea
    let precioP = tarjeta.querySelector(".precio-info") || tarjeta.querySelector("#precio");
    let medidasP = tarjeta.querySelector(".medidas-info") || tarjeta.querySelector("#medidas");

    if (!precioP) {
      precioP = document.createElement("p");
      precioP.classList.add("precio-info");
      body.appendChild(precioP);
    }

    if (!medidasP) {
      medidasP = document.createElement("p");
      medidasP.classList.add("medidas-info");
      body.appendChild(medidasP);
    }

    // Asigna un precio y una talla aleatoria
    const precioRandom = precios[Math.floor(Math.random() * precios.length)];
    const tallaRandom = tallas[Math.floor(Math.random() * tallas.length)];

    precioP.textContent = "Precio: " + precioRandom;
    medidasP.textContent = "Tallas: " + tallaRandom;
  });
});
// kimonos 
let med = ["S, M, L", "XS, S, M", "M, L, XL", "Única talla"];
let pre = ["$60.000", "$90.000", "$120.000", "$80.000", "$45.000", "$150.000"];

const tarjetas4 = document.querySelectorAll("#Kimonos .tarjetas");

tarjetas4.forEach((tarjeta) => {
  const boton = tarjeta.querySelector(".tarjeta-boton");
  const body = tarjeta.querySelector(".tarjeta-body");

  if (boton && body) {
    boton.addEventListener("click", function(event) {
      event.preventDefault();

      // Si la tarjeta aún no tiene los párrafos de precio/medidas, los crea
      let precioP = tarjeta.querySelector(".precio-info") || tarjeta.querySelector("#precio");
      let medidasP = tarjeta.querySelector(".medidas-info") || tarjeta.querySelector("#medidas");

      if (!precioP) {
        precioP = document.createElement("p");
        precioP.classList.add("precio-info");
        body.appendChild(precioP);
      }

      if (!medidasP) {
        medidasP = document.createElement("p");
        medidasP.classList.add("medidas-info");
        body.appendChild(medidasP);
      }

      // Usa tus variables "pre" y "med"
      const precioRandom = pre[Math.floor(Math.random() * pre.length)];
      const tallaRandom = med[Math.floor(Math.random() * med.length)];

      precioP.textContent = "Precio: " + precioRandom;
      medidasP.textContent = "Tallas: " + tallaRandom;
    });
  }
});
// bodys 
let medi = ["S, M, L", "XS, S, M", "M, L, XL", "Única talla"];
let prec = ["$60.000", "$90.000", "$120.000", "$80.000", "$45.000", "$150.000"];

const tarjetas5 = document.querySelectorAll("#bodys .tarjetas");

tarjetas5.forEach((tarjeta) => {
  const boton = tarjeta.querySelector(".tarjeta-boton");
  const body = tarjeta.querySelector(".tarjeta-body");

  if (boton && body) {
    boton.addEventListener("click", function(event) {
      event.preventDefault();

      // Si la tarjeta aún no tiene los párrafos de precio/medidas, los crea
      let precioP = tarjeta.querySelector(".precio-info") || tarjeta.querySelector("#precio");
      let medidasP = tarjeta.querySelector(".medidas-info") || tarjeta.querySelector("#medidas");

      if (!precioP) {
        precioP = document.createElement("p");
        precioP.classList.add("precio-info");
        body.appendChild(precioP);
      }

      if (!medidasP) {
        medidasP = document.createElement("p");
        medidasP.classList.add("medidas-info");
        body.appendChild(medidasP);
      }

      // Usa tus variables "pre" y "med"
      const precioRandom = pre[Math.floor(Math.random() * pre.length)];
      const tallaRandom = med[Math.floor(Math.random() * med.length)];

      precioP.textContent = "Precio: " + precioRandom;
      medidasP.textContent = "Tallas: " + tallaRandom;
    });
  }
});
// Función para cargar productos desde tu API de Spring Boot
async function cargarProductos() {
  try {
    const respuesta = await fetch("http://localhost:8080/api/productos");
    const productos = await respuesta.json();

    console.log("Productos recibidos:", productos);

    const contenedor = document.getElementById("lista-productos"); // Cambia por el id real de tu HTML
    if (!contenedor) return;

    contenedor.innerHTML = ""; // Limpia el contenido previo

    productos.forEach((producto) => {
      const tarjeta = document.createElement("div");
      tarjeta.classList.add("producto-card");

      tarjeta.innerHTML = `
        <img src="${producto.imagenUrl || 'ruta-imagen-por-defecto.jpg'}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion || ''}</p>
        <p class="precio">$${producto.precio}</p>
        <p class="tallas">Tallas: ${producto.tallas || 'Única'}</p>
      `;

      contenedor.appendChild(tarjeta);
    });
  } catch (error) {
    console.error("Error al conectar con la API:", error);
  }
}

// Ejecutar al cargar la página
cargarProductos();