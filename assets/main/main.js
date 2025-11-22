async function obtenerIndicadores() {
  try {
    const res = await fetch("https://mindicador.cl/api/");
    const data = await res.json();
    return data;
  } catch (error) {
    mostrarError("Sin conexión");
    throw error;
  }
}

function convertir(monto, indicador) {
  return monto / indicador.valor;
}

document.getElementById("btn").addEventListener("click", async () => {
  const monto = document.getElementById("monto").value;
  const moneda = document.getElementById("moneda").value;
  if (!monto) {
    mostrarError("Ingresa un monto válido");
    return;
  }
  try {
    const data = await obtenerIndicadores();
    const indicador = data[moneda];
    const resultado = convertir(monto, indicador);

    document.getElementById(
      "resultado"
    ).textContent = `Resultado: ${resultado.toFixed(2)} ${moneda}
    `;
    await renderHistorial(moneda);
  } catch (error) {
    console.log(error);
  }
});

let chart;

async function renderHistorial(moneda) {
  const res = await fetch(`https://mindicador.cl/api/${moneda}`);
  const data = await res.json();

  const ultimos10 = data.serie.slice(0, 10).reverse();

  const labels = ultimos10.map((dia) => dia.fecha.substring(0, 10));
  const valores = ultimos10.map((dia) => dia.valor);

  const context = document.getElementById("grafico");

  if (chart) chart.destroy();

  chart = new Chart(context, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: `Historial de ${moneda}`,
          data: valores,
        },
      ],
    },
  });
}
function mostrarError(mensaje) {
  document.getElementById("resultado").textContent = mensaje;
}

document.getElementById("monto").addEventListener("keydown", function (e) {
  if (e.key === "-" || e.key === "e") {
    e.preventDefault();
  }
});
