let entrada = document.getElementById("entrada");

function agregar(valor) {
    entrada.value += valor;
}

function calcular() {
    try {
        entrada.value = eval(entrada.value);
    } catch {
        entrada.value = "Error";
    }
}

function borrarTodo() {
    entrada.value = "";
}

function borrarUno() {
    entrada.value = entrada.value.slice(0, -1);
}

function cambiarSigno() {
    if (entrada.value.startsWith("-")) {
        entrada.value = entrada.value.slice(1);
    } else if (entrada.value !== "") {
        entrada.value = "-" + entrada.value;
    }
}

function porcentaje() {
    try {
        entrada.value = parseFloat(entrada.value) / 100;
    } catch {
        entrada.value = "Error";
    }
}

