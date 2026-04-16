const productos = [
  {
    nombre: "KHAMRAH",
    tipo: "Réplica AAA",
    precio: "$20.000",
    imagen: "../RECURSOS/imagenes/KHAMRAH.webp"
  },
  {
    nombre: "ETERNITY CALVIN KLEIN",
    tipo: "Réplica AAA",
    precio: "$22.000",
    imagen: "../RECURSOS/imagenes/Eternity Calvin Klein.webp"
  }
];

// Número de WhatsApp
const telefono = "573122462213";

// Contenedor del catálogo
const catalogo = document.getElementById("catalogo");

// Función para crear productos
function mostrarProductos() {
  catalogo.innerHTML = "";

  productos.forEach(p => {

    const mensaje = encodeURIComponent(`Quiero comprar ${p.nombre}`);

    catalogo.innerHTML += `
      <div class="producto">
        <img src="${p.imagen}" alt="${p.nombre}">
        <h3>${p.nombre}</h3>
        <p>${p.tipo}</p>
        <p class="precio">${p.precio}</p>
        <a class="btn" href="https://wa.me/${telefono}?text=${mensaje}" target="_blank">
          Comprar
        </a>
      </div>
    `;
  });
}

// Ejecutar al cargar
mostrarProductos();


// 🔥 EFECTO HEADER AL SCROLL
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");

  if (window.scrollY > 50) {
    header.style.background = "#000";
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
  } else {
    header.style.boxShadow = "none";
  }
});
