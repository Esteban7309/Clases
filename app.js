const dia = document.querySelector("#dia");
const estudiantes = document.querySelector("#estudiantes");
const detalleSesion = document.querySelector("#detalle-sesion");
const seleccionMateriales = document.querySelector("#seleccion-materiales");
const total = document.querySelector("#total");
const consulta = document.querySelector("#consulta");
const numeroWhatsApp = "51999999999";

const productos = Array.from(document.querySelectorAll(".product"), (fila) => ({
  fila,
  nombre: fila.querySelector("h3").textContent,
  precio: Number(fila.dataset.price),
  cantidad: 0
}));

function mostrarSoles(monto) {
  return `S/ ${monto.toFixed(2)}`;
}

function actualizarResumen() {
  const grupo = estudiantes.selectedOptions[0].textContent;
  detalleSesion.textContent = `${dia.value} · ${grupo}`;

  // Sumamos el costo de los materiales elegidos.
  const seleccion = productos.filter((producto) => producto.cantidad > 0);
  const monto = seleccion.reduce((suma, producto) => {
    return suma + producto.precio * producto.cantidad;
  }, 0);
  total.value = mostrarSoles(monto);

  const lineas = seleccion.map((producto) => `${producto.cantidad} × ${producto.nombre}`);
  const resumen = lineas.length ? lineas : ["Aún no has elegido materiales."];
  seleccionMateriales.replaceChildren();
  for (const linea of resumen) {
    const item = document.createElement("li");
    item.textContent = linea;
    seleccionMateriales.append(item);
  }

  // Codificamos el mensaje para conservar acentos y saltos de línea.
  const mensaje = [
    "¡Hola, profe Esteban! Quisiera solicitar una clase.",
    `Día: ${dia.value}, de 9:00 a 12:00`,
    `Estudiantes: ${estudiantes.value}`,
    "Materiales:",
    ...(lineas.length ? lineas : ["Por definir"]),
    `Presupuesto de ejemplo: ${mostrarSoles(monto)}`
  ].join("\n");
  consulta.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
}

// Cada fila tiene dos botones que actualizan su cantidad.
for (const producto of productos) {
  const control = document.createElement("div");
  control.className = "quantity";
  control.setAttribute("role", "group");
  control.setAttribute("aria-label", `Cantidad de ${producto.nombre}`);

  const menos = document.createElement("button");
  menos.type = "button";
  menos.textContent = "−";
  menos.setAttribute("aria-label", `Quitar una unidad de ${producto.nombre}`);
  menos.disabled = true;

  const cantidad = document.createElement("span");
  cantidad.textContent = "0";
  cantidad.setAttribute("aria-live", "polite");

  const mas = document.createElement("button");
  mas.type = "button";
  mas.textContent = "+";
  mas.setAttribute("aria-label", `Agregar una unidad de ${producto.nombre}`);

  function cambiarCantidad(cambio) {
    producto.cantidad = Math.max(0, producto.cantidad + cambio);
    cantidad.textContent = producto.cantidad;
    menos.disabled = producto.cantidad === 0;
    actualizarResumen();
  }

  menos.addEventListener("click", () => cambiarCantidad(-1));
  mas.addEventListener("click", () => cambiarCantidad(1));
  control.append(menos, cantidad, mas);
  producto.fila.append(control);
}

dia.addEventListener("change", actualizarResumen);
estudiantes.addEventListener("change", actualizarResumen);
actualizarResumen();
