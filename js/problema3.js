function calcularPendiente() {
    const x1Input = document.getElementById('x1');
    const y1Input = document.getElementById('y1');
    const x2Input = document.getElementById('x2');
    const y2Input = document.getElementById('y2');
    const resultadoDiv = document.getElementById('resultado');
    const errorDiv = document.getElementById('error');
    const textoResultado = document.getElementById('textoResultado');
    const textoError = document.getElementById('textoError');

    // Limpiar texto
    resultadoDiv.classList.remove('show');
    errorDiv.classList.remove('show');

    // Validar entradas
    if (x1Input.value === '' || y1Input.value === '' || x2Input.value === '' || y2Input.value === '') {
        textoError.textContent = 'Por favor, ingresa todos los valores.';
        errorDiv.classList.add('show');
        return;
    }

    const x1 = parseFloat(x1Input.value);
    const y1 = parseFloat(y1Input.value);
    const x2 = parseFloat(x2Input.value);
    const y2 = parseFloat(y2Input.value);

    // Calcular diferencias
    const deltaY = y2 - y1;
    const deltaX = x2 - x1;

    // Verificar si es una línea vertical
    if (deltaX === 0) {
        textoError.textContent = 'No se puede calcular la pendiente. Los puntos forman una línea vertical (x₁ = x₂).';
        errorDiv.classList.add('show');
        return;
    }

    // Calcular pendiente
    const pendiente = deltaY / deltaX;

    // Mostrar la pendiente
    textoResultado.textContent = pendiente.toFixed(4);
    resultadoDiv.classList.add('show');
}

function limpiarProblema3() {
    document.getElementById('x1').value = '';
    document.getElementById('y1').value = '';
    document.getElementById('x2').value = '';
    document.getElementById('y2').value = '';
    document.getElementById('resultado').classList.remove('show');
    document.getElementById('error').classList.remove('show');
}