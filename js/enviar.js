const btnAgregar = document.getElementById("btnAgregar");
const btnEnviar = document.getElementById("btnEnviar");
const dialog = document.getElementById("dlgContacto");
const form = document.getElementById("formContacto");
const lista = document.getElementById("ListaContactos");

/* ========= CONTACTOS INICIALES (UNA SOLA VEZ) ========= */
if (!localStorage.getItem("contactos")) {
  const contactosIniciales = [
    {
      nombre: "Eduardo Bomvallet",
      cbu: "333333333333",
      alias: "Guru",
      banco: "Bco de Titirilken"
    },
    {
      nombre: "Lucia Hiriart",
      cbu: "666666666",
      alias: "Munra",
      banco: "Bco Lehman Brothers"
    }
  ];

  localStorage.setItem("contactos", JSON.stringify(contactosIniciales));
}

/* ========= SALDO ========= */
let saldo = Number(localStorage.getItem("saldo")) || 100000;
localStorage.setItem("saldo", saldo);

/* ========= CONTACTOS ========= */
let contactos = JSON.parse(localStorage.getItem("contactos")) || [];

/* ========= RENDER ========= */
function renderContactos() {
  lista.innerHTML = "";

  contactos.forEach((c, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item";

    li.innerHTML = `
      <input type="radio" name="contacto" value="${index}">
      <strong>${c.nombre}</strong><br>
      CBU: ${c.cbu} – Alias: ${c.alias || "-"} – Banco: ${c.banco}
    `;

    lista.appendChild(li);
  });
}

renderContactos();

/* ========= ABRIR DIALOG ========= */
btnAgregar.addEventListener("click", (e) => {
  e.preventDefault();
  dialog.showModal();
});

/* ========= GUARDAR CONTACTO ========= */
dialog.addEventListener("close", () => {
  if (dialog.returnValue !== "ok") return;

  const data = Object.fromEntries(new FormData(form));

  contactos.push(data);
  localStorage.setItem("contactos", JSON.stringify(contactos));

  form.reset();
  renderContactos();
});

/* ========= ENVIAR DINERO ========= */
/* ========= ENVIAR DINERO ========= */
btnEnviar.addEventListener("click", (e) => {
  e.preventDefault();

  const seleccionado = document.querySelector(
    'input[name="contacto"]:checked'
  );

  if (!seleccionado) {
    alert("Selecciona un contacto");
    return;
  }

  const monto = Number(prompt("Ingrese monto a enviar:"));

  if (!monto || monto <= 0) {
    alert("Monto inválido");
    return;
  }

  if (monto > saldo) {
    alert("Saldo insuficiente");
    return;
  }

  saldo -= monto;
  localStorage.setItem("saldo", saldo);

  const contacto = contactos[seleccionado.value];

  //  MENSAJE
  const mensaje = `Enviado $${monto} a ${contacto.nombre}. Saldo restante: $${saldo}`;

  //  GUARDAR MENSAJE
  let mensajes = JSON.parse(localStorage.getItem("mensajes")) || [];
  mensajes.unshift(mensaje); // último arriba
  localStorage.setItem("mensajes", JSON.stringify(mensajes));

  alert(mensaje);
});



// seccion de errores jquery te odio

$(function () {

  // 1.Datos
  const usuarios = [
    { nombre: "ana", saldo: 1000 },
    { nombre: "andres", saldo: 5000 },
    { nombre: "carla", saldo: 8000 },
    { nombre: "carlos", saldo: 3000 }
  ];

  // 2️.Elementos
  const input = $("#usuario");
  const lista = $("#lista");
  const resultado = $("#resultado");

  // 3️. Escuchar lo que se escribe
  input.on("input", function () {
    const texto = $(this).val().toLowerCase();

    lista.empty().addClass("d-none");

    if (texto === "") return;

    // 4️. Filtrar usuarios
    const encontrados = usuarios.filter(u =>
      u.nombre.toLowerCase().includes(texto)
    );

    // 5️. Mostrar sugerencias
    encontrados.forEach(u => {
      $("<button>")
        .addClass("list-group-item list-group-item-action")
        .text(u.nombre)
        .data("usuario", u)
        .appendTo(lista);
    });

    if (encontrados.length > 0) {
      lista.removeClass("d-none");
    }
  });

  // 6️. Seleccionar un usuario
  lista.on("click", "button", function () {
    const u = $(this).data("usuario");

    input.val(u.nombre);
    lista.addClass("d-none");

    resultado.html(
      `Usuario seleccionado: <b>${u.nombre}</b> – Saldo: <b>$${u.saldo}</b>`
    );
  });

});

//jquery c&%#@

const searchInput = document.getElementById("searchContact");
const autoList = document.getElementById("autocompleteList");

searchInput.addEventListener("input", () => {
  const texto = searchInput.value.toLowerCase().trim();

  autoList.innerHTML = "";
  autoList.classList.add("d-none");

  if (!texto) return;

  const encontrados = contactos
    .map((c, index) => ({ ...c, index }))
    .filter(c =>
      c.nombre.toLowerCase().includes(texto) ||
      (c.alias && c.alias.toLowerCase().includes(texto))
    );

  encontrados.forEach(c => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "list-group-item list-group-item-action";
    item.textContent = `${c.nombre} (${c.alias || "sin alias"})`;

    item.addEventListener("click", () => {
      searchInput.value = c.nombre;
      autoList.classList.add("d-none");

      const radio = document.querySelector(
        `input[name="contacto"][value="${c.index}"]`
      );
      if (radio) radio.checked = true;
    });

    autoList.appendChild(item);
  });

  if (encontrados.length) {
    autoList.classList.remove("d-none");
  }
});

