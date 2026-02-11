document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector("#formPrestamo");
  const montoInput = document.querySelector("#monto");
  const tasaInput = document.querySelector("#tasa");
  const mesesInput = document.querySelector("#meses");
  const resultado = document.querySelector("#resultado");

  const formatoRD = new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "DOP"
  });

  montoInput.addEventListener("input", () => {
    let valor = montoInput.value.replace(/,/g, "").replace(/\D/g, "");
    montoInput.value = valor ? new Intl.NumberFormat("en-US").format(valor) : "";
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const monto = Number(montoInput.value.replace(/,/g, ""));
    const tasa = Number(tasaInput.value);
    const meses = Number(mesesInput.value);

    if (monto <= 0 || tasa <= 0 || meses <= 0) {
      resultado.className = "alert alert-danger";
      resultado.textContent = "⚠️ Por favor ingresa valores válidos";
      return;
    }

    const tasaMensual = tasa / 12 / 100;
    const cuota = monto * tasaMensual / (1 - Math.pow(1 + tasaMensual, -meses));
    const interesTotal = cuota * meses - monto;

    resultado.className = "alert alert-primary";
    resultado.innerHTML = `
      <strong>Cuota mensual estimada:</strong> ${formatoRD.format(cuota)}<br>
      <strong>Total de interés pagado:</strong> ${formatoRD.format(interesTotal)}
    `;
  });

});


