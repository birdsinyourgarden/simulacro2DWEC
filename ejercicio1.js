/*
 * Crea una función constructora House que:
 * - Reciba address, size y rooms como parámetros
 * - Tenga un método description() que retorne un string descriptivo
 * - Tenga un método addRoom() que incremente el número de habitaciones
 * 
 * Ejemplo de uso:
 * const house1 = new House("Calle Falsa 123", 120, 3);
 * console.log(house1.description());
 * // "La casa ubicada en Calle Falsa 123 tiene 120 metros cuadrados y 3 habitaciones."
 *
 * house1.addRoom();
 * console.log(house1.description());
 * // "La casa ubicada en Calle Falsa 123 tiene 120 metros cuadrados y 4 habitaciones."
 *
 * const house2 = new House("Avenida Siempre Viva 742", 85, 2);
 * console.log(house2.description());
 * // "La casa ubicada en Avenida Siempre Viva 742 tiene 85 metros cuadrados y 2 habitaciones."
 */

class House {
    constructor(address, size, rooms) {
        this.address = address;
        this.size = size;
        this.rooms = rooms;
    }

    description() {
        return `La casa ubicada en ${this.address} tiene ${this.size} metros cuadrados y ${this.rooms} habitaciones.`;
    }

    addRoom() {
        this.rooms++;
    }
}

const house1 = new House("Calle Falsa 123", 120, 3);
console.log(house1.description());

house1.addRoom();
console.log(house1.description());

const house2 = new House("Avenida Siempre Viva 742", 85, 2);
console.log(house2.description());