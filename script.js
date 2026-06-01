let horas = 0;
let minutos = 0;
let segundos = 0;
let intervalo = null;


function actualizarPantalla() {
    document.getElementById("cronometro").textContent =
        String(horas).padStart(2, "0") + ":" +
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");
}


function tiempo() {
    segundos++;
    if (segundos === 60) {
        segundos = 0;
        minutos++;
    }
    if (minutos === 60) {
        minutos = 0;
        horas++;
    }
    actualizarPantalla();
}


function iniciar() {
    if (intervalo === null) {
        intervalo = setInterval(tiempo, 1000);
    }
}


function pausar() {
    clearInterval(intervalo);
    intervalo = null;
}


function reiniciar() {
    pausar();
    horas = 0;
    minutos = 0;
    segundos = 0;
    actualizarPantalla();
}