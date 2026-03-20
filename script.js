let intervalo = null;

function lerTemperatura() {
  return (Math.random() * (35 - 18) + 18).toFixed(1);
}

function verificarTemperatura(temp) {
  temp = parseFloat(temp);

  if (temp < 20) {
    return "Frio ❄️";
  } else if (temp <= 28) {
    return "Agradável 😊";
  } else {
    return "Quente 🔥";
  }
}

function atualizarTemperatura() {
  const temperatura = lerTemperatura();
  const status = verificarTemperatura(temperatura);

  document.getElementById("temperatura").textContent = `${temperatura} °C`;
  document.getElementById("status").textContent = `Status: ${status}`;
}

document.getElementById("btnMedir").addEventListener("click", atualizarTemperatura);

document.getElementById("btnIniciar").addEventListener("click", () => {
  if (!intervalo) {
    atualizarTemperatura();
    intervalo = setInterval(atualizarTemperatura, 2000);
  }
});

document.getElementById("btnParar").addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
});
