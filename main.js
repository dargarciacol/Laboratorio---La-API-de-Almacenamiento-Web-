let gastos = [];

const datosGuardados = localStorage.getItem("gastosPersonales");

if (datosGuardados) {
    gastos = JSON.parse(datosGuardados);
}

const descripcion = document.getElementById("descripcion");
const monto = document.getElementById("monto");
const categoria = document.getElementById("categoria");
const btnAgregar = document.getElementById("agregar");

const totalHoy = document.getElementById("totalHoy");
const totalMes = document.getElementById("totalMes");
const totalCategorias = document.getElementById("totalCategorias");
const totalGastos = document.getElementById("totalGastos");
const listaGastos = document.getElementById("listaGastos");

btnAgregar.addEventListener("click", agregarGasto);

function agregarGasto() {

    if (descripcion.value.trim() === "" || Number(monto.value) <= 0) {
        alert("Ingrese una descripción y un monto válido.");
        return;
    }

    const nuevoGasto = {
        descripcion: descripcion.value,
        monto: Number(monto.value),
        categoria: categoria.value,
        fecha: new Date().toISOString()
    };

    gastos.push(nuevoGasto);

    localStorage.setItem("gastosPersonales", JSON.stringify(gastos));

    actualizarDashboard();

    descripcion.value = "";
    monto.value = "";
    categoria.selectedIndex = 0;
}

function mostrarGastos() {

    listaGastos.innerHTML = "";

    gastos.forEach(function (gasto, indice) {

        listaGastos.innerHTML += `
            <div class="gasto">

                <div class="info">
                    <h4>${gasto.descripcion}</h4>
                    <p>Categoría: ${gasto.categoria}</p>
                </div>

                <div>
                    <h3 class="valor">$${gasto.monto}</h3>
                    <button onclick="eliminarGasto(${indice})">
                        Eliminar
                    </button>
                </div>

            </div>
        `;

    });

}

function eliminarGasto(indice) {

    gastos.splice(indice, 1);

    localStorage.setItem("gastosPersonales", JSON.stringify(gastos));

    actualizarDashboard();

}

function esDeHoy(gasto) {

    const fecha = new Date(gasto.fecha);
    const hoy = new Date();

    return (
        fecha.getDate() === hoy.getDate() &&
        fecha.getMonth() === hoy.getMonth() &&
        fecha.getFullYear() === hoy.getFullYear()
    );

}

function esDeEsteMes(gasto) {

    const fecha = new Date(gasto.fecha);
    const hoy = new Date();

    return (
        fecha.getMonth() === hoy.getMonth() &&
        fecha.getFullYear() === hoy.getFullYear()
    );

}

function calcularTotalHoy() {

    const gastosHoy = gastos.filter(esDeHoy);

    const total = gastosHoy.reduce(function (acumulador, gasto) {
        return acumulador + gasto.monto;
    }, 0);

    totalHoy.textContent = "$" + total;

}

function calcularTotalMes() {

    const gastosMes = gastos.filter(esDeEsteMes);

    const total = gastosMes.reduce(function (acumulador, gasto) {
        return acumulador + gasto.monto;
    }, 0);

    totalMes.textContent = "$" + total;

}

function calcularTotalesCategoria() {

    const categorias = [
        "Comida",
        "Transporte",
        "Entretenimiento",
        "Servicios",
        "Otros"
    ];

    totalCategorias.innerHTML = "";

    categorias.forEach(function (categoriaActual) {

        const gastosCategoria = gastos.filter(function (gasto) {
            return gasto.categoria === categoriaActual;
        });

        const total = gastosCategoria.reduce(function (acumulador, gasto) {
            return acumulador + gasto.monto;
        }, 0);

        totalCategorias.innerHTML += `
            <p>${categoriaActual}: <strong>$${total}</strong></p>
        `;

    });

}

function calcularTotalGastos() {

    totalGastos.textContent = gastos.length;

}

function actualizarDashboard() {

    mostrarGastos();
    calcularTotalHoy();
    calcularTotalMes();
    calcularTotalesCategoria();
    calcularTotalGastos();

}

actualizarDashboard();