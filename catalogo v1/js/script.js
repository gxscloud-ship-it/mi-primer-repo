// Datos de los productos del catálogo
const productos = [
  {
    nombre: "Uñas Acrílicas",
    precio: "$200",
    categoria: "uñas",
    imagen: "img/eje1.png",
    descripcion: "Sets de uñas resistentes con acabado profesional."
  },
  {
    nombre: "Gelish",
    precio: "$150",
    categoria: "gel",
    imagen: "https://picsum.photos/300/200?2",
    descripcion: "Esmalte semipermanente para uñas brillantes y duraderas."
  },
  {
    nombre: "Decoración de Uñas",
    precio: "$100",
    categoria: "accesorios",
    imagen: "https://picsum.photos/300/200?3",
    descripcion: "Accesorios creativos para personalizar tus uñas."
  },
  {
    nombre: "Uñas Francesas",
    precio: "$180",
    categoria: "uñas",
    imagen: "https://picsum.photos/300/200?4",
    descripcion: "Diseño clásico y elegante para cualquier ocasión."
  }
];

const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");
const categoria = document.getElementById("categoria");
const precio = document.getElementById("precio");
const botonPrecio = document.getElementById("botonPrecio");
const menuToggle = document.getElementById("menuToggle");
const controlPanel = document.getElementById("controlPanel");

// Alterna el panel de filtros en dispositivos móviles
menuToggle.addEventListener("click", () => {
  const isOpen = controlPanel.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

function mostrarProductos(lista) {
  catalogo.innerHTML = "";

  lista.forEach(p => {
    catalogo.innerHTML += `
      <div class="card">
        <img src="${p.imagen}">
        <div class="card-content">
          <h3>${p.nombre}</h3>
          <p class="description">${p.descripcion}</p>
          <p class="price">${p.precio}</p>
          <a href="#" class="btn">Comprar</a>
        </div>
      </div>
    `;
  });
}

function filtrar() {
  const texto = buscador.value.toLowerCase();
  const cat = categoria.value;
  const precioFiltro = precio.value;

  const filtrados = productos.filter(p => {
    const valorPrecio = Number(p.precio.replace(/\D/g, ""));
    let precioValido = true;

    if (precioFiltro === "hasta150") {
      precioValido = valorPrecio <= 150;
    } else if (precioFiltro === "150a180") {
      precioValido = valorPrecio > 150 && valorPrecio <= 180;
    } else if (precioFiltro === "mas180") {
      precioValido = valorPrecio > 180;
    }

    return (
      p.nombre.toLowerCase().includes(texto) &&
      (cat === "todos" || p.categoria === cat) &&
      precioValido
    );
  });

  mostrarProductos(filtrados);
}

buscador.addEventListener("input", filtrar);
categoria.addEventListener("change", filtrar);
botonPrecio.addEventListener("click", filtrar);

mostrarProductos(productos);
