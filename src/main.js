// main.js
import { fetchPokemon } from "./services/api.js";
import { showPokemon } from "./ui/ui.js";

let current = 25; // Pikachu por defecto [cite: 627]

async function loadPokemon(id) {
    const pokemon = await fetchPokemon(id);
    if (pokemon) {
        showPokemon(pokemon);
    }
}

// Inicializar la aplicación
loadPokemon(current);

// Eventos de navegación 
document.querySelector(".next").addEventListener("click", () => {
    current++;
    loadPokemon(current);
});

document.querySelector(".prev").addEventListener("click", () => {
    if (current > 1) {
        current--;
        loadPokemon(current);
    }
});