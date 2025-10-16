document.addEventListener('DOMContentLoaded', function () {
  const inputLado = document.getElementById('lado');
  const btnCalcular = document.getElementById('btnCalcular');
  const form = document.getElementById('formulario');
  const resultado = document.getElementById('resultado');
  function mostrarMensaje(texto, tipo) {
    if (tipo === 'ok') {
      resultado.className = 'mensaje-correcto';
    } else if (tipo === 'error') {
      resultado.className = 'mensaje-error';
    }
    resultado.textContent = texto;
  }
  function calcularArea(event) {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
    if (!inputLado) return;
    const valor = inputLado.value;
    if (valor.trim() === '') {
      mostrarMensaje('Error: debe ingresar la medida del lado.', 'error');
      return;
    }
    const lado = parseFloat(valor);
    if (Number.isNaN(lado) || lado <= 0) {
      mostrarMensaje('Error: ingrese un número válido mayor que 0.', 'error');
      return;
    }
    const area = lado * lado;
    mostrarMensaje('Área = ' + area, 'ok');
  }
  if (btnCalcular) {
    btnCalcular.addEventListener('click', calcularArea);
  }
  if (form) {
    form.addEventListener('submit', calcularArea);
  }
});
