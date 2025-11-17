function calcularClima() {
    const temperaturaInput = document.getElementById('temperatura');
    const humedadInput = document.getElementById('humedad');
    const resultadoDiv = document.getElementById('resultado');
    const errorDiv = document.getElementById('error');
    const textoResultado = document.getElementById('textoResultado');
    const textoError = document.getElementById('textoError');

    // Limpiar texto
    resultadoDiv.classList.remove('show');
    errorDiv.classList.remove('show');

    // Validar entradas
    if (temperaturaInput.value === '' || humedadInput.value === '') {
        textoError.textContent = 'Por favor, ingresa la temperatura y humedad.';
        errorDiv.classList.add('show');
        return;
    }

    const temperatura = parseFloat(temperaturaInput.value);
    const humedad = parseFloat(humedadInput.value);

    // Validar que humedad esté en rango válido (0-100)
    if (humedad < 0 || humedad > 100) {
        textoError.textContent = 'Valores fuera de rango, verifica los datos.';
        errorDiv.classList.add('show');
        return;
    }

    // Validar que temperatura esté en rango razonable
    if (temperatura < -50 || temperatura > 60) {
        textoError.textContent = 'Valores fuera de rango, verifica los datos.';
        errorDiv.classList.add('show');
        return;
    }

    // Determinar estado del clima
    let estado;

    if (temperatura < 10) {
        estado = '❄️ Clima frío';
    } else if (temperatura >= 10 && temperatura <= 25) {
        if (humedad < 60) {
            estado = '🌤️ Clima templado y seco';
        } else {
            estado = '☁️ Clima templado y húmedo';
        }
    } else if (temperatura > 25 && temperatura <= 35) {
        estado = '🌞 Clima cálido';
    } else if (temperatura > 35) {
        estado = '🔥 Clima caluroso extremo, mantente hidratado';
    } else {
        textoError.textContent = 'Valores fuera de rango, verifica los datos.';
        errorDiv.classList.add('show');
        return;
    }

    // Mostrar resultado
    textoResultado.textContent = estado;
    resultadoDiv.classList.add('show');
}

function limpiarProblema4() {
    document.getElementById('temperatura').value = '';
    document.getElementById('humedad').value = '';
    document.getElementById('resultado').classList.remove('show');
    document.getElementById('error').classList.remove('show');
}