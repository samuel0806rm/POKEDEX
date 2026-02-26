export default class Pokemon {
    constructor(id, name, types, sprite, height, weight, abilities, stats) {
        this.id = id;
        this.name = name;
        this.types = types;
        this.sprite = sprite;
        this.height = height;   // Nuevo 
        this.weight = weight;   // Nuevo 
        this.abilities = abilities; // Nuevo 
        this.stats = stats;     // Nuevo 
    }
}