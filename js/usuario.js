function ValidarDatos() {

    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let tipoDocumento = document.getElementById("tipoDocumento").value.trim();
    let numeroDocumento = document.getElementById("numeroDocumento").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let genero = document.getElementById("genero").value.trim();
    let cargo = document.getElementById("cargo").value.trim();
    let fechaNacimiento = document.getElementById("fechaNacimiento").value.trim();
    let contrasena = document.getElementById("contrasena").value.trim();

    if (nombre === "" || /\d/.test(nombre)) {
        Swal.fire("Error", "Nombre inválido", "error");
        return;
    }

    if (apellido === "" || /\d/.test(apellido)) {
        Swal.fire("Error", "Apellido inválido", "error");
        return;
    }

    if (tipoDocumento === "") {
        Swal.fire("Error", "Seleccione tipo de documento", "error");
        return;
    }

    if (numeroDocumento === "" || isNaN(numeroDocumento)) {
        Swal.fire("Error", "Documento inválido", "error");
        return;
    }

    if (telefono.length !== 10 || isNaN(telefono)) {
        Swal.fire("Error", "El teléfono debe tener 10 dígitos", "error");
        return;
    }

    if (!correo.includes("@")) {
        Swal.fire("Error", "Correo inválido", "error");
        return;
    }

    if (genero === "" || cargo === "" || fechaNacimiento === "") {
        Swal.fire("Error", "Complete todos los campos", "error");
        return;
    }

    if (contrasena.length < 8) {
        Swal.fire("Error", "La contraseña debe tener mínimo 8 caracteres", "error");
        return;
    }

    console.log({
        nombre,
        apellido,
        tipoDocumento,
        numeroDocumento,
        telefono,
        correo,
        genero,
        cargo,
        fechaNacimiento,
        contrasena
    });

    Swal.fire("Correcto", "Datos validados", "success");
}
