// Variables globales del juego
let numeroSecreto = 0; // Almacena el número secreto que el usuario debe adivinar
let intentos = 0; // Contador de intentos del usuario
let listaNumerosSorteados = []; // Almacena los números ya sorteados para evitar repeticiones
let numeroMaximo = 10; // Rango máximo para el número secreto
let intentosAnteriores = []; // Almacena los intentos del usuario para mostrarlos en el historial

/**
 * Asigna un texto a un elemento HTML.
 * @param {string} elemento - El selector del elemento HTML (por ejemplo, 'h1', 'p', '#id').
 * @param {string} texto - El texto que se asignará al elemento.
 */
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

/**
 * Muestra el historial de intentos en la interfaz.
 */
function mostrarHistorial() {
    const listaIntentos = document.getElementById('listaIntentos');
    listaIntentos.innerHTML = ''; // Limpia el historial anterior
    // Recorre los intentos anteriores y los añade a la lista
    intentosAnteriores.forEach(intento => {
        const li = document.createElement('li');
        li.textContent = intento;
        listaIntentos.appendChild(li);
    });
}

/**
 * Verifica el intento del usuario y actualiza la interfaz.
 */
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    // Valida que la entrada sea un número dentro del rango permitido
    if (isNaN(numeroDeUsuario) || numeroDeUsuario < 1 || numeroDeUsuario > numeroMaximo) {
        asignarTextoElemento('p', `Por favor, introduce un número entre 1 y ${numeroMaximo}.`);
        return;
    }

    // Añade el intento al historial y lo muestra
    intentosAnteriores.push(numeroDeUsuario);
    mostrarHistorial();

    // Compara el número del usuario con el número secreto
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled'); // Habilita el botón de nuevo juego
    } else {
        // Informa al usuario si el número es mayor o menor
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja(); // Limpia la caja de entrada para el siguiente intento
    }
    return;
}

/**
 * Limpia el campo de entrada del usuario.
 */
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

/**
 * Genera un número secreto único.
 * @returns {number} - El número secreto generado.
 */
function generarNumeroSecreto() {
    let numeroGenerado =  Math.floor(Math.random()*numeroMaximo)+1;

    // Si ya se sortearon todos los números posibles, muestra un mensaje
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
        // Si el número generado ya está en la lista, genera otro
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

/**
 * Establece las condiciones iniciales del juego.
 */
function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto(); // Genera un nuevo número secreto
    intentos = 1; // Reinicia el contador de intentos
    intentosAnteriores = []; // Limpia el historial de intentos
    mostrarHistorial(); // Muestra el historial vacío
}

/**
 * Reinicia el juego a su estado inicial.
 */
function reiniciarJuego() {
    limpiarCaja(); // Limpia el campo de entrada
    condicionesIniciales(); // Restablece las condiciones iniciales
    document.querySelector('#reiniciar').setAttribute('disabled','true'); // Deshabilita el botón de nuevo juego
}

// Inicia el juego por primera vez
condicionesIniciales();