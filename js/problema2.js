function calcularCategoria() {
    const codigoInput = document.getElementById('codigo');
    const resultadoDiv = document.getElementById('resultado');
    const errorDiv = document.getElementById('error');
    const textoResultado = document.getElementById('textoResultado');
    const textoError = document.getElementById('textoError');

    // Limpiar texto
    resultadoDiv.classList.remove('show');
    errorDiv.classList.remove('show');

    // Validar entrada
    const codigo = codigoInput.value;

    if (codigo === '') {
        textoError.textContent = 'Por favor, ingresa un código.';
        errorDiv.classList.add('show');
        return;
    }

    // Contar dígitos pares
    let digitosPares = 0;

    for (let i = 0; i < codigo.length; i++) {
        const digito = parseInt(codigo[i]);
        const esPar = digito % 2 === 0;
        
        if (esPar) {
            digitosPares++;
        }
    }

    // Determinar categoría
    let categoria;

    if (digitosPares === 3) {
        categoria = 'Director General';
    } else if (digitosPares === 2) {
        categoria = 'Directivo';
    } else if (digitosPares === 1) {
        categoria = 'Staff';
    } else {
        categoria = 'Seguridad';
    }

    // Mostrar la categoría
    textoResultado.textContent = categoria;
    resultadoDiv.classList.add('show');
}

function limpiarProblema2() {
    document.getElementById('codigo').value = '';
    document.getElementById('resultado').classList.remove('show');
    document.getElementById('error').classList.remove('show');
}