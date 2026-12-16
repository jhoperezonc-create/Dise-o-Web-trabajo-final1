$(document).ready(function () {
  let carrito = [];

  // 1. Filtrar productos por categoría con jQuery
  $(".btn-categoria").on("click", function () {
    $(".btn-categoria").removeClass("btn-dark active").addClass("btn-outline-dark");
    $(this).removeClass("btn-outline-dark").addClass("btn-dark active");

    const categoria = $(this).data("cat");

    if (categoria === "todos") {
      $(".tarjeta-item").fadeIn(250);
    } else {
      $(".tarjeta-item").hide();
      $(`.tarjeta-item[data-cat="${categoria}"]`).fadeIn(250);
    }
  });

  // 2. Agregar producto al carrito
  $(".btn-agregar").on("click", function () {
    const nombre = $(this).data("nombre");
    const precio = parseFloat($(this).data("precio"));

    carrito.push({ nombre, precio });
    actualizarCarrito();

    const boton = $(this);
    boton.text("¡Listo!").removeClass("btn-dark").addClass("btn-success");
    setTimeout(function () {
      boton.text("+ Agregar").removeClass("btn-success").addClass("btn-dark");
    }, 700);
  });

  // 3. Dibujar los productos dentro del carrito lateral
  function actualizarCarrito() {
    $("#contadorCarrito").text(carrito.length);
    const lista = $("#listaCarrito");
    lista.empty();

    if (carrito.length === 0) {
      lista.append('<li class="list-group-item text-muted text-center">Tu carrito está vacío</li>');
      $("#totalPagar").text("S/ 0.00");
      return;
    }

    let total = 0;
    carrito.forEach(function (item, indice) {
      total += item.precio;
      lista.append(`
        <li class="list-group-item d-flex justify-content-between align-items-center px-0">
          <div>
            <div class="fw-semibold small">${item.nombre}</div>
            <small class="text-muted">S/ ${item.precio.toFixed(2)}</small>
          </div>
          <button class="btn btn-sm btn-outline-danger btn-borrar" data-indice="${indice}">
            <i class="bi bi-trash"></i>
          </button>
        </li>
      `);
    });

    $("#totalPagar").text(`S/ ${total.toFixed(2)}`);
  }

  // Eliminar un producto específico del carrito
  $(document).on("click", ".btn-borrar", function () {
    const indice = $(this).data("indice");
    carrito.splice(indice, 1);
    actualizarCarrito();
  });

  // Vaciar todo el carrito
  $("#btnLimpiarCarrito").on("click", function () {
    carrito = [];
    actualizarCarrito();
  });

  // Confirmar pedido
  $("#btnFinalizar").on("click", function () {
    if (carrito.length === 0) {
      alert("Agrega al menos un accesorio antes de finalizar.");
      return;
    }
    alert("¡Gracias por comprar en QATU.PE! Nos comunicaremos contigo para coordinar la entrega.");
    carrito = [];
    actualizarCarrito();
    $("#carritoLateral").offcanvas("hide");
  });

  // 4. Envío del formulario de contacto
  $("#formContacto").on("submit", function (e) {
    e.preventDefault();
    const nombre = $("#nombreCliente").val();
    $("#respuestaForm")
      .removeClass("d-none")
      .text(`Gracias ${nombre}, recibimos tu consulta en QATU.PE y te responderemos pronto.`);
    this.reset();
  });

  actualizarCarrito();
});