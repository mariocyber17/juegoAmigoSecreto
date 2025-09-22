// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Creamos una lista vacía para guardar los nombres
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value;

    // Validar que el campo no esté vacío
    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
    } else {
        // Agregar el nombre al arreglo
        amigos.push(nombre);

        // Mostrar la lista actualizada en pantalla
        mostrarLista();

        // Limpiar la caja de texto
        input.value = "";
    }
}

// Función para mostrar los nombres en la lista HTML
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpiar la lista antes de actualizar

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement("li");
        item.textContent = amigos[i];
        lista.appendChild(item);
    }
}

// Función para sortear un amigo
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay nombres en la lista para sortear.");
    } else {
        // Elegir un índice aleatorio
        let indiceAleatorio = Math.floor(Math.random() * amigos.length);
        let resultado = document.getElementById("resultado");

        // Mostrar el amigo secreto en la lista de resultados
        resultado.innerHTML = "<li>🎉 El amigo secreto es: " + amigos[indiceAleatorio] + "</li>";
    }
}
