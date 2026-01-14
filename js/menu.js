document.getElementById("saldoActual").textContent =
  localStorage.getItem("saldo");
const btnDepositar = document.getElementById("btnDepositar");
const btnEnviar = document.getElementById("btnEnviar");
const btnMovimientos = document.getElementById("btnMovimientos");
const mensaje = document.getElementById("mensaje");

// En el futuro no recordaras esto asiq ctrl v y se feliz
function redirigir(nombrePantalla, url) {
  mensaje.textContent = `Redirigiendo a ${nombrePantalla}...`;
  mensaje.className = "mt-3 text-danger";

  setTimeout(() => {
    window.location.href = url;
  }, 1000);
}

btnDepositar.addEventListener("click", () => {
  redirigir("Depósito", "depositar.html");
});

btnEnviar.addEventListener("click", () => {
  redirigir("Enviar Dinero", "enviar.html");
});

btnMovimientos.addEventListener("click", () => {
  redirigir("Últimos Movimientos", "movimientos.html");
});
