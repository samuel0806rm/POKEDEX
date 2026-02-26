import Pokemon from "../models/Pokemon.js";

const API_URL = "https://pokeapi.co/api/v2/pokemon/";

export async function fetchPokemon(id) {
    try {
        const res = await fetch(API_URL + id);
        if (!res.ok) throw new Error("No se encontró el Pokémon");
        const data = await res.json();

        const types = data.types.map(t => t.type.name);

        // Extraer nuevas variables para el reto
        const height = data.height;
        const weight = data.weight;
        const abilities = data.abilities.map(a => a.ability.name);
        const stats = data.stats.map(s => ({
            stat: s.stat.name,
            base: s.base_stat
        }));

        // Retornar la instancia con TODOS los datos
        return new Pokemon(
            data.id,
            data.name,
            types,
            data.sprites.other["official-artwork"].front_default,
            height,
            weight,
            abilities,
            stats
        );

    } catch (error) {
        console.error(error);
        return null;
    }
}