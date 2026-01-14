document.getElementById("loginForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const mensaje = document.getElementById("mensaje");

    // Limpiar mensajes anteriores
    mensaje.textContent = "";
    mensaje.className = "mt-3";

    // Validación de campos vacíos || esto es un "or"
    if (email === "" || password === "") {
      mensaje.textContent = "Debes completar todos los campos.";
      mensaje.classList.add("text-danger");
      return;
    }

    // Simulear credenciales
    if (email === "fulan@admin.com" && password === "1234") {
      mensaje.textContent = "Inicio de sesión exitoso.";
      mensaje.classList.add("text-success");

      // Redirección al menú principal y antento al temporizador
      setTimeout(() => {
        window.location.href = "menu.html";
      }, 1000);
    } else {
      mensaje.textContent = "Correo o contraseña incorrectos.";
      mensaje.classList.add("text-danger");
    }
  });
  alert("usuario:fulan@admin.com  password:1234");