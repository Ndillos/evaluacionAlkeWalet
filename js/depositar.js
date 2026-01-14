const form = document.getElementById("formDeposito");
const inputMonto = document.getElementById("depositAmount");

// ===== EVENTO PRINCIPAL =====
form.addEventListener("submit", (e) => {
  e.preventDefault(); // evita recarga

  // leer monto ingresado
  const monto = Number(inputMonto.value);

  if (!monto || monto <= 0) {
    alert("Monto inválido");
    return;
  }

  //  leer saldo actual desde localStorage
  let saldo = Number(localStorage.getItem("saldo")) || 0;

  // sumar depósito
  saldo += monto;

  //  guardar nuevo saldo
  localStorage.setItem("saldo", saldo);

  //  registrar movimiento (mismo sistema que transferencias)
  let mensajes = JSON.parse(localStorage.getItem("mensajes")) || [];
  mensajes.unshift(`Depósito de $${monto}. Saldo actual: $${saldo}`);
  localStorage.setItem("mensajes", JSON.stringify(mensajes));

  //  una alerta pa darle color
  alert(`Depósito realizado.\nSaldo actual: $${saldo}`);

  form.reset();
});
