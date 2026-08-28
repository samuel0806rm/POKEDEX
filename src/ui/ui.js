export function showPokemon(pokemon) {
    if (!pokemon) return;

    // Datos del Pokémon
    document.getElementById("pokemon-img").src = pokemon.sprite;
    document.getElementById("pokemon-name").textContent = capitalize(pokemon.name);
    document.getElementById("pokemon-id").textContent =
        "#" + pokemon.id.toString().padStart(3, "0");

    // Tipos
    const typesDiv = document.querySelector(".types");
    typesDiv.innerHTML = "";

    pokemon.types.forEach(t => {
        const span = document.createElement("span");
        span.classList.add("type", t);
        span.textContent = capitalize(t);
        typesDiv.appendChild(span);
    });

    // Mostrar modal al hacer clic en la imagen
    document.querySelector("#pokemon-img").onclick = () => showModal(pokemon);
}

function showModal(pokemon) {
    // Datos del modal
    document.getElementById("modal-name").textContent = capitalize(pokemon.name);

    document.getElementById("modal-img").src = pokemon.sprite;

    document.getElementById("modal-id").textContent =
        "#" + pokemon.id.toString().padStart(3, "0");

    document.getElementById("modal-height").textContent = pokemon.height;

    document.getElementById("modal-weight").textContent = pokemon.weight;

    document.getElementById("modal-abilities").textContent =
        pokemon.abilities.join(", ");

    // Estadísticas
    const statsDiv = document.getElementById("modal-stats");
    statsDiv.innerHTML = "<h3>Estadísticas</h3>";

pokemon.stats.forEach(s => {
    const stat = document.createElement("div");
    stat.classList.add("stat");

    const statName = document.createElement("span");
    statName.textContent = capitalize(s.stat);

    const statValue = document.createElement("span");
    statValue.textContent = s.base;

    const statInfo = document.createElement("div");
    statInfo.classList.add("stat-info");

    statInfo.appendChild(statName);
    statInfo.appendChild(statValue);

    const bar = document.createElement("div");
    bar.classList.add("stat-bar");

    const progress = document.createElement("div");
    progress.classList.add("stat-progress");

    progress.style.width = `${Math.min(s.base, 100)}%`;

    bar.appendChild(progress);

    stat.appendChild(statInfo);
    stat.appendChild(bar);

    statsDiv.appendChild(stat);
});

    // Mostrar modal
    document.getElementById("pokemon-modal").classList.remove("hidden");
}

// Cerrar modal
document.getElementById("close-modal").onclick = () => {
    document.getElementById("pokemon-modal").classList.add("hidden");
};

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}