document.addEventListener('DOMContentLoaded', () => {
  // Módulo formulario contacto
  const form = document.getElementById('form-contacto');
  const mensaje = document.getElementById('mensaje-confirmacion');

  if (mensaje) mensaje.style.display = 'none';

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const confirmado = confirm('¿Quieres enviar el formulario?');
      if (!confirmado) return;

      if (mensaje) mensaje.style.display = 'block';
      form.reset();
    });
  }

  // Módulo botones menú
  const btnIniciarSesion = document.getElementById('btn-iniciar-sesion');
  const btnRegistrarse = document.getElementById('btn-registrarse');
  const btnCarrito = document.getElementById('btn-carrito');

  if (btnIniciarSesion) {
    btnIniciarSesion.addEventListener('click', () => {
      window.location.href = 'inicio-sesion.html';
    });
  }

  if (btnRegistrarse) {
    btnRegistrarse.addEventListener('click', () => {
      window.location.href = 'registrarse.html';
    });
  }

  if (btnCarrito) {
    btnCarrito.addEventListener('click', () => {
      window.location.href = 'carrito.html';
    });
  }
});

// Modulo carrito//

const botonesAgregar = document.querySelectorAll(".agregar-carrito");

  botonesAgregar.forEach(boton => {
    boton.addEventListener("click", () => {
      const producto = {
        nombre: boton.dataset.producto,
        precio: boton.dataset.precio,
        imagen: boton.dataset.imagen
      };
      agregarAlCarrito(producto);
    });
  });

  function agregarAlCarrito(producto) {
    // Obtiene el carrito actual o lo inicia vacío
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Agrega el producto
    carrito.push(producto);

    // Guarda el carrito actualizado
    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert(`${producto.nombre} fue agregado al carrito`);
  };

  const contenedor = document.getElementById("carrito-items");
  const botonVaciar = document.getElementById("vaciar-carrito");

  mostrarCarrito();

  botonVaciar.addEventListener("click", () => {
    localStorage.removeItem("carrito");
    mostrarCarrito();
  });

  function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contenedor = document.getElementById("carrito-items");
  const totalElemento = document.getElementById("carrito-total");

  contenedor.innerHTML = "";
  let total = 0;

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>Tu carrito está vacío</p>";
    if (totalElemento) totalElemento.textContent = "0";
    return;
  }

  carrito.forEach((producto, index) => {
    const item = document.createElement("div");
    item.className = "carrito-item";
    item.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 6px; margin-right: 10px;">
      <div style="flex-grow: 1;">
        <strong>${producto.nombre}</strong><br>
        <span>Precio: $${producto.precio}</span>
      </div>
      <button class="eliminar-item" data-index="${index}">Eliminar</button>
    `;
    item.style.display = "flex";
    item.style.alignItems = "center";
    item.style.marginBottom = "12px";

    contenedor.appendChild(item);

    // Sumar total
    total += parseFloat(producto.precio);
  });

  if (totalElemento) totalElemento.textContent = total.toFixed(3);

  // 🔁 Aquí agregamos los eventos de eliminar con los índices correctos
  document.querySelectorAll(".eliminar-item").forEach(boton => {
    boton.addEventListener("click", () => {
      const index = parseInt(boton.dataset.index); // Aseguramos que sea número
      eliminarProducto(index);
    });
  });
}

    document.querySelectorAll(".eliminar-item").forEach(boton => {
    boton.addEventListener("click", () => {
    const index = boton.dataset.index;
    eliminarProducto(index);
      });
    });

  function eliminarProducto(index) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.splice(index, 1); 
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
  };
  const botonPagar = document.getElementById("btn-pagar");

if (botonPagar) {
  botonPagar.addEventListener("click", () => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    alert("¡Gracias por tu compra!");
    localStorage.removeItem("carrito");
    mostrarCarrito();
  });
}

