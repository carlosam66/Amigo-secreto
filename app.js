// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


let amigos = [];
function agregarAmigo() {
    // 1. Obtener los elementos de index
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim(); // .trim() elimina espacios en blanco al inicio y al final.

    // 2. Validar que el campo no esté vacío.
    if (nombreAmigo === '') {
        alert('Por favor, escribe el nombre de tu amigo.');
        return; // Detiene la ejecución de la función si el campo está vacío.
    }

   
    

    // 3. Añadir el amigo al array.
    amigos.push(nombreAmigo);

    // 4. Actualizar la lista de amigos en la pantalla.
    actualizarListaAmigos();

    // 5. Limpiar el campo de entrada y poner el foco para el siguiente nombre.
    inputAmigo.value = '';
  
}

//funciones
function actualizarListaAmigos() {
    const listaAmigosElement = document.getElementById('listaAmigos');
    listaAmigosElement.innerHTML = ''; // Limpia la lista actual para no duplicar.

    
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        listaAmigosElement.appendChild(li);
    }
}

function sortearAmigo() {
    
    if (amigos.length < 2) {
        alert('Debes agregar al menos 2 amigos para realizar el sorteo.');
        return;
    }

    const indiceGanador = Math.floor(Math.random() * amigos.length);
    const ganador = amigos[indiceGanador];
    const resultadoElement = document.getElementById('resultado');
    resultadoElement.innerHTML = `<li>El amigo secreto es: <strong>${ganador}</strong></li>`;
    
}

