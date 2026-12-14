// Buscador en tiempo real (ignora acentos y mayúsculas)
const campo = document.querySelector('.buscar input');
const tarjetas = document.querySelectorAll('.tarjeta');
const limpiar = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function filtrar() {
  const q = limpiar(campo.value.trim());
  let visibles = 0;
  tarjetas.forEach(t => {
    t.hidden = !limpiar(t.textContent).includes(q);
    if (!t.hidden) visibles++;
  });
  document.getElementById('vacio').hidden = visibles > 0;
}
if (tarjetas.length) {
  campo.value = new URLSearchParams(location.search).get('q') || '';
  campo.addEventListener('input', filtrar);
  campo.form.addEventListener('submit', e => e.preventDefault());
  filtrar();
}
// Botón "Copiar código"
const boton = document.getElementById('copiar');
if (boton) boton.addEventListener('click', async () => {
  const aviso = document.getElementById('copiado');
  try {
    await navigator.clipboard.writeText('GAB0X777');
    aviso.textContent = 'Código copiado';
  } catch {
    aviso.textContent = 'No se pudo copiar. Mantén pulsado el código para copiarlo.';
  }
});
