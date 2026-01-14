const lista = document.getElementById("listaMovimientos");

const mensajes = JSON.parse(localStorage.getItem("mensajes")) || [];

lista.innerHTML = "";

if (mensajes.length === 0) {
  const li = document.createElement("li");
  li.className = "list-group-item text-muted";
  li.textContent = "No hay movimientos registrados";
  lista.appendChild(li);
} else {
  mensajes.forEach(msg => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = msg;
    lista.appendChild(li);
  });
}


