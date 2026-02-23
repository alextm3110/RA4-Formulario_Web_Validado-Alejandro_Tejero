const formulario = document.getElementById("formularioRegistro");
const mensajeFinal = document.getElementById("mensajeFinal");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    let esValido = true;
    mensajeFinal.textContent = "";
    mensajeFinal.className = "mensaje";

    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    const dniValor = dni.value;
    if (dniValor && dniValor[dniValor.length - 1] !== dniValor[dniValor.length - 1].toUpperCase()) {
        mostrarError(dni, "La letra del DNI debe estar en mayúscula.");
        esValido = false;
    }

    if (!formulario.checkValidity()) {
        esValido = false;
        formulario.reportValidity();
    }

    if (esValido) {
        mensajeFinal.textContent = "Inscripción realizada correctamente.";
        mensajeFinal.classList.add("ok");
        formulario.reset();
    } else {
        mensajeFinal.textContent = "Revisa los campos indicados.";
        mensajeFinal.classList.add("fallo");
    }
});

function mostrarError(campo, mensaje) {
    const contenedor = campo.closest(".campo");
    const zonaError = contenedor.querySelector(".error");
    zonaError.textContent = mensaje;
}