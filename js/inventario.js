let codigoProducto;
let nombreProducto;
let cantidadProducto;
let descripcionProducto;
let marcaProducto;
let valorUnitario;
let categoriaProducto;
let ubicacionProducto;

function ValidarDatos() {

    codigoProducto = document.getElementById("codigoProducto").value.trim();
    nombreProducto = document.getElementById("nombreProducto").value.trim();
    cantidadProducto = document.getElementById("cantidadProducto").value.trim();
    descripcionProducto = document.getElementById("descripcionProducto").value.trim();
    marcaProducto = document.getElementById("marcaProducto").value.trim();
    valorUnitario = document.getElementById("valorUnitario").value.trim();
    categoriaProducto = document.getElementById("categoriaProducto").value.trim();
    ubicacionProducto = document.getElementById("ubicacionProducto").value.trim();

    if (codigoProducto === "" || isNaN(codigoProducto)) {
        Swal.fire("Error", "Código del producto inválido", "error");
        return;
    }

    if (nombreProducto === "" || /\d/.test(nombreProducto)) {
        Swal.fire("Error", "El nombre no puede contener números", "error");
        return;
    }

    if (cantidadProducto === "" || isNaN(cantidadProducto)) {
        Swal.fire("Error", "La cantidad debe ser numérica", "error");
        return;
    }

    if (descripcionProducto === "") {
        Swal.fire("Error", "Ingrese una descripción", "error");
        return;
    }

    if (marcaProducto === "" || /\d/.test(marcaProducto)) {
        Swal.fire("Error", "La marca no puede contener números", "error");
        return;
    }

    if (valorUnitario === "" || isNaN(valorUnitario)) {
        Swal.fire("Error", "Valor unitario inválido", "error");
        return;
    }

    if (categoriaProducto === "" || /\d/.test(categoriaProducto)) {
        Swal.fire("Error", "La categoría no puede contener números", "error");
        return;
    }

    if (ubicacionProducto === "") {
        Swal.fire("Error", "Ingrese la ubicación", "error");
        return;
    }

    console.log({
        codigoProducto,
        nombreProducto,
        cantidadProducto,
        descripcionProducto,
        marcaProducto,
        valorUnitario,
        categoriaProducto,
        ubicacionProducto
    });

    Swal.fire("Correcto", "Datos validados", "success");
}