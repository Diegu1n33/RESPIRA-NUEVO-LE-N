// --- LÓGICA DE DEMO (SIMULACIÓN DE ESTADO) ---
const circulo = document.getElementById('status-circle');
const mensaje = document.getElementById('status-message');
const textoEstado = document.querySelector('.status-text');
const btnRegistrar = document.getElementById('btn-register-change');

function setEstado(estado) {
    circulo.classList.remove('optimo', 'alerta', 'peligro');
    textoEstado.classList.remove('optimo', 'alerta', 'peligro');

    if (estado === 'optimo') {
        circulo.classList.add('optimo');
        textoEstado.classList.add('optimo');
        circulo.innerText = "100%";
        mensaje.innerText = "Óptimo";
    } else if (estado === 'alerta') {
        circulo.classList.add('alerta');
        textoEstado.classList.add('alerta');
        circulo.innerText = "20%";
        mensaje.innerText = "Reemplazar Pronto";
    } else if (estado === 'peligro') {
        circulo.classList.add('peligro');
        textoEstado.classList.add('peligro');
        circulo.innerText = "0%";
        mensaje.innerText = "¡Reemplazar Ahora!";
    }
}

btnRegistrar.addEventListener('click', () => {
    alert('¡Filtro nuevo registrado! (Simulación)');
    setEstado('optimo');
});

window.onload = () => {
    setEstado('optimo');
};

// --- LÓGICA DE LA MODAL DE HÁBITOS (Modal 1) ---
const modalHabits = document.getElementById('modal-habits');
const btnOpenHabits = document.getElementById('btn-open-habits');
const btnCloseHabits = document.getElementById('btn-close-habits');

function openModalHabits() { modalHabits.classList.remove('hidden'); }
function closeModalHabits() { modalHabits.classList.add('hidden'); }

btnOpenHabits.addEventListener('click', openModalHabits);
btnCloseHabits.addEventListener('click', closeModalHabits);
modalHabits.addEventListener('click', (event) => {
    if (event.target === modalHabits) {
        closeModalHabits();
    }
});

// --- LÓGICA DE LA MODAL DE CALCULADORA (Modal 2) ---
const modalCalc = document.getElementById('modal-calculator');
const btnOpenCalc = document.getElementById('btn-open-calculator');
const btnCloseCalc = document.getElementById('btn-close-calculator');
const btnCalculate = document.getElementById('btn-calculate');

function openModalCalc() { modalCalc.classList.remove('hidden'); }
function closeModalCalc() { modalCalc.classList.add('hidden'); }

btnOpenCalc.addEventListener('click', openModalCalc);
btnCloseCalc.addEventListener('click', closeModalCalc);

btnCalculate.addEventListener('click', () => {
    // --- PARÁMETROS DE INGENIERÍA ---
    const ALTURA_PROMEDIO_M = 2.5; // Altura estándar de una habitación
    
    // Leemos el CADR seleccionado por el usuario desde el <select>
    const CADR_PROTOTIPO_M3H = parseFloat(document.getElementById('select-filtro').value);
    
    // --- LECTURA DE INPUTS ---
    const ancho = parseFloat(document.getElementById('input-ancho').value);
    const largo = parseFloat(document.getElementById('input-largo').value);
    const resultadoBox = document.getElementById('calculator-result-box');
    const resultadoTexto = document.getElementById('result-text');

    // Validación
    if (!ancho || !largo || isNaN(ancho) || isNaN(largo) || ancho <= 0 || largo <= 0) {
        alert("Por favor, ingresa números válidos para el ancho y largo.");
        resultadoBox.classList.add('hidden');
        return;
    }
    
    if (!CADR_PROTOTIPO_M3H || isNaN(CADR_PROTOTIPO_M3H)) {
        alert("Error: No se seleccionó un filtro válido.");
        return;
    }

    // --- CÁLCULO DE INGENIERÍA ---
    const area = ancho * largo; // m²
    const volumen = area * ALTURA_PROMEDIO_M; // m³
    
    // Cambios de Aire por Hora (ACH)
    const ach = CADR_PROTOTIPO_M3H / volumen;
    
    // Minutos para un cambio de aire completo
    const minutosPorCambio = 60 / ach;

    // --- MOSTRAR RESULTADO ---
    resultadoTexto.innerHTML = `Con este filtro, tu purificador logrará <strong>${ach.toFixed(1)} cambios de aire por hora</strong>.
                               <br><br>
                               Reciclará todo el aire de la habitación cada
                               <strong>~${minutosPorCambio.toFixed(0)} minutos</strong>.`;
    
    resultadoBox.classList.remove('hidden');
});

modalCalc.addEventListener('click', (event) => {
    if (event.target === modalCalc) {
        closeModalCalc();
    }
});