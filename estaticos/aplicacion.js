const divMatriz = document.getElementById('matriz');
const inpFilas = document.getElementById('filas');
const inpColumnas = document.getElementById('columnas');
const btnConstruir = document.getElementById('construir');
const btnEjemplo = document.getElementById('ejemplo');
const btnLimpiar = document.getElementById('limpiar');
const btnResolver = document.getElementById('resolver');
const btnImportar = document.getElementById('importarCsv');
const btnExportar = document.getElementById('exportarCsv');
const archivoCsv = document.getElementById('archivoCsv');

const seccionResultado = document.getElementById('resultado');
const tablaResultado = document.getElementById('tablaResultado');
const valorTotal = document.getElementById('valorTotal');
const pastillaObjetivo = document.getElementById('objetivo');
const contenedorResultado = document.getElementById('contenedorResultado');

// Modal & tema
const btnComoFunciona = document.getElementById('btnComoFunciona');
const modalComoFunciona = document.getElementById('modalComoFunciona');
const cerrarModal = document.getElementById('cerrarModal');
const switchTema = document.getElementById('switchTema');

function construirMatriz(r, c, datos=null){
  const tabla = document.createElement('table');
  tabla.className = 'tabla';

  const thead = document.createElement('thead');
  const filaCab = document.createElement('tr');
  filaCab.appendChild(document.createElement('th'));
  for(let j=0;j<c;j++){
    const th = document.createElement('th'); th.textContent = `Tarea ${j+1}`;
    filaCab.appendChild(th);
  }
  thead.appendChild(filaCab);

  const tbody = document.createElement('tbody');
  for(let i=0;i<r;i++){
    const tr = document.createElement('tr');
    const lab = document.createElement('th'); lab.textContent = `Trabajador ${i+1}`;
    tr.appendChild(lab);
    for(let j=0;j<c;j++){
      const td = document.createElement('td');
      const input = document.createElement('input');
      input.type = 'number';
      input.step = 'any';
      input.className = 'celda-entrada';
      input.placeholder = '0';
      if(datos && datos[i] && datos[i][j] != null){
        input.value = datos[i][j];
      }
      td.appendChild(input);
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }

  tabla.appendChild(thead);
  tabla.appendChild(tbody);

  divMatriz.innerHTML = '';
  divMatriz.appendChild(tabla);
}

function leerMatriz(){
  const tabla = divMatriz.querySelector('table');
  if(!tabla) return null;
  const filas = Array.from(tabla.querySelectorAll('tbody tr'));
  const matriz = filas.map(tr => {
    const entradas = Array.from(tr.querySelectorAll('td input'));
    return entradas.map(inp => {
      const v = inp.value.trim();
      if(v === '') throw new Error('Hay celdas vacías.');
      const num = Number(v);
      if(Number.isNaN(num)) throw new Error('Todos los valores deben ser numéricos.');
      return num;
    });
  });
  return matriz;
}

function mostrarResultado(matriz, asignacion, total){
  seccionResultado.classList.remove('oculto');
  tablaResultado.innerHTML = '';

  const r = matriz.length, c = matriz[0].length;
  const thead = document.createElement('thead');
  const filaCab = document.createElement('tr');
  filaCab.appendChild(document.createElement('th'));
  for(let j=0;j<c;j++){
    const th = document.createElement('th'); th.textContent = `Tarea ${j+1}`;
    filaCab.appendChild(th);
  }
  thead.appendChild(filaCab);

  const tbody = document.createElement('tbody');
  for(let i=0;i<r;i++){
    const tr = document.createElement('tr');
    const lab = document.createElement('th'); lab.textContent = `Trabajador ${i+1}`;
    tr.appendChild(lab);
    for(let j=0;j<c;j++){
      const td = document.createElement('td');
      td.textContent = matriz[i][j];
      if(asignacion[i] === j){ td.classList.add('resaltado'); }
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  tablaResultado.appendChild(thead);
  tablaResultado.appendChild(tbody);
  valorTotal.textContent = total.toString();
}

function modoActual(){
  return document.getElementById('modo-max').checked ? 'max' : 'min';
}

btnConstruir.addEventListener('click', () => {
  const r = Math.max(1, Math.min(20, parseInt(inpFilas.value || '0', 10)));
  const c = Math.max(1, Math.min(20, parseInt(inpColumnas.value || '0', 10)));
  inpFilas.value = r; inpColumnas.value = c;
  construirMatriz(r, c);
  seccionResultado.classList.add('oculto');
});

btnEjemplo.addEventListener('click', () => {
  inpFilas.value = 3; inpColumnas.value = 3;
  construirMatriz(3,3, [[4,1,3],[2,0,5],[3,2,2]]);
  seccionResultado.classList.add('oculto');
});

btnLimpiar.addEventListener('click', () => {
  const r = parseInt(inpFilas.value,10) || 3;
  const c = parseInt(inpColumnas.value,10) || 3;
  construirMatriz(r, c);
  seccionResultado.classList.add('oculto');
});

btnResolver.addEventListener('click', async () => {
  try{
    const matriz = leerMatriz();
    const maximizar = modoActual() === 'max';
    pastillaObjetivo.textContent = maximizar ? 'Beneficio total' : 'Costo total';

    const respuesta = await fetch('/resolver', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ matriz, maximizar })
    });
    const datos = await respuesta.json();
    if(!respuesta.ok){ throw new Error(datos.error || 'Error al resolver.'); }
    mostrarResultado(matriz, datos.asignacion, datos.total);
  }catch(err){
    alert(err.message);
  }
});

btnExportar.addEventListener('click', () => {
  try{
    const matriz = leerMatriz();
    let csv = matriz.map(fila => fila.join(',')).join('\n');
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'matriz.csv';
    a.click();
    URL.revokeObjectURL(url);
  }catch(err){
    alert(err.message);
  }
});

btnImportar.addEventListener('click', () => archivoCsv.click());
archivoCsv.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const lineas = reader.result.split(/\r?\n/).filter(l => l.trim().length>0);
    const datos = lineas.map(l => l.split(',').map(x => x.trim()).map(Number));
    const r = datos.length;
    const c = Math.max(...datos.map(fila => fila.length));
    inpFilas.value = r; inpColumnas.value = c;
    for(let i=0;i<r;i++){
      for(let j=0;j<c;j++){
        if(typeof datos[i][j] !== 'number' || Number.isNaN(datos[i][j])) datos[i][j] = 0;
      }
    }
    construirMatriz(r, c, datos);
    seccionResultado.classList.add('oculto');
  };
  reader.readAsText(file);
});

// Descargar resultado como CSV
const btnDescargarCSVResultado = document.getElementById('btnDescargarCSVResultado');
btnDescargarCSVResultado?.addEventListener('click', () => {
  if(seccionResultado.classList.contains('oculto')){
    return alert('Primero resuelve para generar resultados.');
  }
  const filas = Array.from(tablaResultado.querySelectorAll('tr'));
  const datos = filas.map(tr => Array.from(tr.children).map(td => td.innerText));
  const csv = datos.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'resultado_asignacion.csv';
  a.click();
  URL.revokeObjectURL(url);
});

/* ===========================
   PDF BONITO (alto contraste)
   (oculta botones de descarga)
   =========================== */
const btnDescargarPDF = document.getElementById('btnDescargarPDF');

function descargarPDFBonito(){
  if(seccionResultado.classList.contains('oculto')){
    alert('Primero resuelve para generar resultados.');
    return;
  }

  const nodo = document.getElementById('resultado'); // capturamos todo el bloque
  const root = document.documentElement;

  // Forzar tema claro temporal
  const temaPrev = root.getAttribute('data-tema') || 'oscuro';
  root.setAttribute('data-tema','claro');

  // Quitar sombras/transparencias
  const prevBoxShadow = nodo.style.boxShadow;
  const prevBg = nodo.style.backgroundColor;
  nodo.style.boxShadow = 'none';
  nodo.style.backgroundColor = '#ffffff';

  html2canvas(nodo, { 
    scale: 3, 
    backgroundColor: '#ffffff',
    // No dibujar acciones ni botones en el PDF
    ignoreElements: (el) => (
      el?.id === 'btnDescargarCSVResultado' ||
      el?.id === 'btnDescargarPDF' ||
      el?.classList?.contains('resultado-acciones')
    )
  }).then((canvas) => {
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF('p','mm','a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 12;

    // Encabezado con metadatos
    const ahora = new Date();
    const fechaStr = ahora.toLocaleString('es-ES');
    const modo = document.getElementById('modo-max').checked ? 'Maximizar beneficio' : 'Minimizar costo';

    pdf.setFont('helvetica','bold'); 
    pdf.setFontSize(16);
    pdf.text('Método Húngaro — Resultado', margin, 16);
    pdf.setFont('helvetica','normal'); 
    pdf.setFontSize(10);
    pdf.text(`Generado: ${fechaStr}   |   Modo: ${modo}`, margin, 22);

    // Imagen del resultado
    const headerSpace = 28;
    const imgWidth = pageWidth - margin*2;
    const imgHeight = canvas.height * imgWidth / canvas.width;
    pdf.addImage(imgData, 'JPEG', margin, headerSpace, imgWidth, imgHeight);

    // Pie
    pdf.setFontSize(9);
    pdf.text('Página 1', pageWidth - margin - 22, pageHeight - 6);

    pdf.save('resultado_asignacion.pdf');

    // Restaurar estilos/tema
    nodo.style.boxShadow = prevBoxShadow;
    nodo.style.backgroundColor = prevBg;
    root.setAttribute('data-tema', temaPrev);
  }).catch((e) => {
    alert('No se pudo generar el PDF: ' + e.message);
    root.setAttribute('data-tema', temaPrev);
    nodo.style.boxShadow = prevBoxShadow;
    nodo.style.backgroundColor = prevBg;
  });
}

btnDescargarPDF?.addEventListener('click', descargarPDFBonito);

/* ===========================
   MODAL "¿Cómo funciona?"
   (corregido: cierra con botón y clic fuera)
   =========================== */
if (btnComoFunciona) {
  btnComoFunciona.addEventListener('click', (e) => {
    e.preventDefault();
    modalComoFunciona.classList.remove('oculto');
    modalComoFunciona.setAttribute('aria-hidden','false');
  });
}
if (cerrarModal) {
  cerrarModal.addEventListener('click', (e) => {
    e.preventDefault();
    modalComoFunciona.classList.add('oculto');
    modalComoFunciona.setAttribute('aria-hidden','true');
  });
}
if (modalComoFunciona) {
  modalComoFunciona.addEventListener('click', (e) => {
    if (e.target === modalComoFunciona) {
      modalComoFunciona.classList.add('oculto');
      modalComoFunciona.setAttribute('aria-hidden','true');
    }
  });
}

// Tema (persistencia en localStorage)
const claveTema = 'tema-metodo-hungaro';
function aplicarTemaInicial(){
  const guardado = localStorage.getItem(claveTema);
  if(guardado === 'claro'){
    document.documentElement.setAttribute('data-tema','claro');
    switchTema.checked = true;
  }else{
    document.documentElement.setAttribute('data-tema','oscuro');
    switchTema.checked = false;
  }
}
aplicarTemaInicial();
switchTema?.addEventListener('change', () => {
  const tema = switchTema.checked ? 'claro' : 'oscuro';
  document.documentElement.setAttribute('data-tema', tema);
  localStorage.setItem(claveTema, tema);
});

// Inicial
construirMatriz(3,3, [[4,1,3],[2,0,5],[3,2,2]]);
