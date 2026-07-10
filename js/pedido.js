function ValidarDatos() {

    let codigoProducto = document.getElementById("codigoProducto").value.trim();
    let nombreProducto = document.getElementById("nombreProducto").value.trim();
    let direccion = document.getElementById("direccion").value.trim();
    let nombreUsuario = document.getElementById("nombreUsuario").value.trim();
    let cantidad = document.getElementById("cantidad").value.trim();
    let metodoPago = document.getElementById("metodoPago").value.trim();
    let valorCancelar = document.getElementById("valorCancelar").value.trim();
    let telefono = document.getElementById("telefono").value.trim();

    if (codigoProducto === "" || isNaN(codigoProducto)) {
        Swal.fire("Error","Código inválido","error");
        return;
    }

    if (/\d/.test(nombreProducto)) {
        Swal.fire("Error","Nombre del producto inválido","error");
        return;
    }

    if (direccion === "") {
        Swal.fire("Error","Ingrese dirección","error");
        return;
    }

    if (/\d/.test(nombreUsuario)) {
        Swal.fire("Error","Nombre de usuario inválido","error");
        return;
    }

    if (cantidad === "" || isNaN(cantidad)) {
        Swal.fire("Error","Cantidad inválida","error");
        return;
    }

    if (metodoPago === "") {
        Swal.fire("Error","Seleccione método de pago","error");
        return;
    }

    if (valorCancelar === "" || isNaN(valorCancelar)) {
        Swal.fire("Error","Valor inválido","error");
        return;
    }

    if (telefono === "" || isNaN(telefono)) {
        Swal.fire("Error","Teléfono inválido","error");
        return;
    }

    console.log({
        codigoProducto,
        nombreProducto,
        direccion,
        nombreUsuario,
        cantidad,
        metodoPago,
        valorCancelar,
        telefono
    });

    Swal.fire("Correcto","Pedido registrado","success");
}