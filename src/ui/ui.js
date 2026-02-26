export function showPokemon(pokemon) {
    if (!pokemon) return;

    // Datos del Pokémon en la tarjeta principal
    document.getElementById("pokemon-img").src = pokemon.sprite;
    document.getElementById("pokemon-name").textContent = capitalize(pokemon.name);
    document.getElementById("pokemon-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");

    // --- AGREGAR ESTO: Configurar el click para abrir el modal. post:no me funciono con query ---
    document.getElementById("pokemon-img").onclick = () => showModal(pokemon);

    // Tipos
    const typesDiv = document.querySelector(".types");
    typesDiv.innerHTML = "";
    pokemon.types.forEach(t => {
        const span = document.createElement("span");
        span.classList.add("type", t);
        span.textContent = capitalize(t);
        typesDiv.appendChild(span);
    });
}

// --- AGREGAR ESTA FUNCIÓN COMPLETA ---
function showModal(pokemon) {
    const modal = document.getElementById("pokemon-modal");

    // Llenar datos básicos del modal
    document.getElementById("modal-img").src = pokemon.sprite;
    document.getElementById("modal-name").textContent = capitalize(pokemon.name);
    document.getElementById("modal-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");

    // Llenar datos físicos (dividimos por 10 para pasar a m y kg)
    document.getElementById("modal-height").textContent = pokemon.height / 10;
    document.getElementById("modal-weight").textContent = pokemon.weight / 10;
    document.getElementById("modal-abilities").textContent = pokemon.abilities.map(capitalize).join(", ");

    // Llenar estadísticas dinámicamente
    const statsDiv = document.getElementById("modal-stats");
    statsDiv.innerHTML = "<h3>Estadísticas</h3>"; // Título opcional

    pokemon.stats.forEach(s => {
        const p = document.createElement("p");
        
        // Usamos s.stat y s.base porque así esta definido en api.js
        p.innerHTML = `<strong>${capitalize(s.stat)}:</strong> ${s.base}`;
        statsDiv.appendChild(p);
    });

    // MOSTRAR el modal
    modal.classList.remove("hidden");

    // CERRAR el modal al hacer clic en la X
    document.querySelector(".close-modal").onclick = () => {
        modal.classList.add("hidden");
    };

    // OPCIONAL: Cerrar al hacer clic fuera del contenido blanco
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    };
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}