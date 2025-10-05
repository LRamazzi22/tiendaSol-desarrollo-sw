
import { Usuario } from "../../models/domain/usuarios/usuario.js";
import { Producto } from "../../models/domain/productos/producto.js";

describe("Producto.estarDisponible", () => {

    test("Debería retornar true si la cantidad solicitada es menor o igual al stock disponible", () => {
        const producto = new Producto(
            new Usuario("Juan", "vendedor1@example.com", "1138997776", "VENDEDOR"),
            "Producto 1",
            "Descripción del producto 1",
            100,
            "USD"
        );
        producto.setStock(10);
        expect(producto.estaDisponible(5)).toBe(true);
        expect(producto.estaDisponible(10)).toBe(true);
        expect(producto.estaDisponible(15)).toBe(false);
    });


});

describe("Producto.reducirStock", () => {

        const producto = new Producto(
        new Usuario("Juan", "vendedor1@example.com", "1138997776", "VENDEDOR"),
        "Producto 1",
        "Descripción del producto 1",
        100,
        "USD"
        );

    test("Debería reducir el stock correctamente si la cantidad es válida", () => {
        const producto = new Producto(
            new Usuario("Juan", "vendedor1@example.com", "1138997776", "VENDEDOR"),
            "Producto 1",
            "Descripción del producto 1",
            100,
            "USD"
        );
        producto.setStock(10);
        producto.reducirStock(5);
        expect(producto.stock).toBe(5);

    });    

    test("Debería lanzar un error si la cantidad a reducir es negativa", () => {
        producto.setStock(10);
        expect(() => producto.reducirStock(-5)).toThrow("La cantidad a reducir no puede ser negativa");
    });

    test("Debería lanzar un error si la cantidad a reducir excede el stock disponible", () => {
        producto.setStock(10);
        expect(() => producto.reducirStock(15)).toThrow("La cantidad solicitada excede el stock disponible");
    });


});

