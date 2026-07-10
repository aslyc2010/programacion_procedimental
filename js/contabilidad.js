function ValidarDatos() {

    // Capturar valores de los campos
    let ventas = document.getElementById("ventas").value.trim();
    let fecha = document.getElementById("fecha").value.trim();
    let ingresos = document.getElementById("ingresos").value.trim();
    let egresos = document.getElementById("egresos").value.trim();
    let concepto = document.getElementById("concepto").value.trim();
    let valor = document.getElementById("valor").value.trim();

    // Validar ventas
    if (ventas === "" || isNaN(ventas)) {
        Swal.fire("Error", "Ventas inválidas", "error");
        return;
    }

    // Validar fecha
    if (fecha === "") {
        Swal.fire("Error", "Seleccione una fecha", "error");
        return;
    }

    // Validar ingresos
    if (ingresos === "" || isNaN(ingresos)) {
        Swal.fire("Error", "Ingresos inválidos", "error");
        return;
    }

    // Validar egresos
    if (egresos === "" || isNaN(egresos)) {
        Swal.fire("Error", "Egresos inválidos", "error");
        return;
    }

    // Validar concepto
    if (concepto === "") {
        Swal.fire("Error", "Ingrese un concepto", "error");
        return;
    }

    // Validar valor
    if (valor === "" || isNaN(valor)) {
        Swal.fire("Error", "Valor inválido", "error");
        return;
    }

    // Mostrar datos en consola
    console.log({
        ventas,
        fecha,
        ingresos,
        egresos,
        concepto,
        valor
    });

    // Mensaje de éxito
    Swal.fire("Correcto", "Datos validados correctamente", "success");
}