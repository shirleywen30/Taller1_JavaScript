function calcularCosto() {
    const edadInput = document.getElementById('edad');
    const resultadoDiv = document.getElementById('resultado');
    const errorDiv = document.getElementById('error');
    const textoResultado = document.getElementById('textoResultado');
    const textoError = document.getElementById('textoError');

    // Limpiar texto
    resultadoDiv.classList.remove('show');
    errorDiv.classList.remove('show');

    // Validar entrada
    if (edadInput.value === '') {
        textoError.textContent = 'Por favor, ingresa una edad válida.';
        errorDiv.classList.add('show');
        return;
    }

    const edad = parseInt(edadInput.value);

    // Validar edad
    if (edad < 0) {
        textoError.textContent = 'La edad no puede ser negativa.';
        errorDiv.classList.add('show');
        return;
    }

    // Calcular costo según edad
    let costo;

    if (edad >= 1 && edad < 4) {
        costo = 0;
    } else if (edad >= 4 && edad <= 8) {
        costo = 2;
    } else if (edad >= 9 && edad <= 16) {
        costo = 5;
    } else if (edad >= 17 && edad <= 35) {
        costo = 7;
    } else if (edad > 35) {
        costo = 10;
    } else {
        textoError.textContent = 'Debes tener al menos 1 año para entrar al parque.';
        errorDiv.classList.add('show');
        return;
    }

    // Mostrar precio
    textoResultado.textContent = `$${costo}`;
    resultadoDiv.classList.add('show');
}

function limpiarProblema1() {
    document.getElementById('edad').value = '';
    document.getElementById('resultado').classList.remove('show');
    document.getElementById('error').classList.remove('show');
}