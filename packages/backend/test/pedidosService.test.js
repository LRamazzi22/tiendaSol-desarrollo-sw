import { PedidoService } from "../services/PedidoService.js";
import { Usuario } from "../models/domain/usuarios/usuario.js";
import { Producto } from "../models/domain/productos/producto.js";
import { Pedido } from "../models/domain/pedidos/pedido.js";
import { Moneda } from "../models/domain/productos/moneda.js";
import { EstadoPedido } from "../models/domain/pedidos/estadoPedido.js";
import { DireccionEntrega } from "../models/domain/pedidos/direccionEntrega.js";
import { jest } from "@jest/globals";

describe("PedidoService.crearPedido", () => {

    const mockPedidoRepository = {
        findById: jest.fn(),
        save: jest.fn()
    }

    const mockUsuarioRepository = {
        findById: jest.fn(),
        save: jest.fn()
    }

    const mockProductoRepository = {
        findById: jest.fn(),
        save: jest.fn()
    }

    const pedidoService = new PedidoService(
        mockPedidoRepository,
        mockUsuarioRepository,
        mockProductoRepository
    );

    const sampleData = {
        calle: "Calle Falsa",
        altura: "123",
        departamento: "1A",
        codigoPostal: "1000",
        ciudad: "Ciudad",
        provincia: "Provincia",
        pais: "País",
        compradorId: "U001",
        monedaCodigo: "DOLAR_USA",
        items: [
            { idProducto: "P001", cantidad: 2 }
        ]
    }

    mockUsuarioRepository.findById.mockImplementation(async(id) => {
        if (id === "U001") {
            return new Usuario("Juan Pérez", "juanp@gmail.com", "1234567890", "COMPRADOR");
        }
        return null;
    });

    const productoMock = new Producto("P001", "IPhone 17", "Descripción del producto 1", 100, "DOLAR_USA", 2);
    productoMock.setStock(2);
    mockProductoRepository.findById.mockImplementation(async(id) => {
        if (id === "P001") return productoMock;
        return null;
    });

    test("Se crea un pedido con un item correctamente", async() => {

        const resultado = await pedidoService.crearPedido(sampleData);

        expect(mockUsuarioRepository.findById).toHaveBeenCalledWith("U001");
        expect(mockProductoRepository.findById).toHaveBeenCalledWith("P001");
        expect(mockPedidoRepository.save).toHaveBeenCalled();

        // Validaciones del pedido creado
        expect(resultado).toBeInstanceOf(Pedido);
        expect(resultado.items).toHaveLength(1);
        expect(resultado.items[0].producto.titulo).toBe("IPhone 17");
        expect(resultado.items[0].cantidad).toBe(2);

        // Stock actualizado
        expect(productoMock.stock).toBe(0);

        // Validaciones adicionales si tu Pedido devuelve objetos completos
        expect(resultado.moneda).toBe(Moneda.DOLAR_USA);
        expect(resultado.estado).toBe(EstadoPedido.PENDIENTE);
        expect(resultado.direccionEntrega).toBeInstanceOf(DireccionEntrega);
    });
});