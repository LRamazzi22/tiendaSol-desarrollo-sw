import { PedidoService } from "../../services/PedidoService.js";
import { Usuario } from "../../models/domain/usuarios/usuario.js";
import { Producto } from "../../models/domain/productos/producto.js";
import { Pedido } from "../../models/domain/pedidos/pedido.js";
import { Moneda } from "../../models/domain/productos/moneda.js";
import { EstadoPedido } from "../../models/domain/pedidos/estadoPedido.js";
import { DireccionEntrega } from "../../models/domain/pedidos/direccionEntrega.js";
import { jest } from "@jest/globals";
import { ItemPedido } from "../../models/domain/pedidos/itemPedido.js";
import { PedidoMapper } from "../../models/domain/pedidos/pedidoMapper.js";


describe("PedidoService.crearPedido", () => {

    const mockPedidoRepository = {
        findById: jest.fn(),
        save: jest.fn()
    }

    // simulamos que el repositorio asigna un id al guardar
    mockPedidoRepository.save.mockImplementation(async (pedido) => {
    pedido.id = pedido.id || "ID_MOCK";
    return pedido;
    });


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
        if (id === "U002") {
            return new Usuario("Ana Gómez", "ana.gomez@example.com", "0987654321", "VENDEDOR");
        }
            return null;
    });

    const usuarioVendedorMock =  new Usuario("Ana Gómez", "ana.gomez@example.com", "0987654321", "VENDEDOR");

    const productoMock = new Producto(usuarioVendedorMock,"IPhone 17", "abcd", 999, "PESO_ARG");
    productoMock.setStock(2);
    productoMock.setId("P001");
    mockProductoRepository.findById.mockImplementation(async(id) => {
        if (id === "P001") return productoMock;
        return null;
    });

    test("Se crea un pedido con un item correctamente", async() => {

        const resultado = await pedidoService.crearPedido(sampleData);

        expect(mockUsuarioRepository.findById).toHaveBeenCalledWith("U001");
        expect(mockProductoRepository.findById).toHaveBeenCalledWith("P001");
        expect(mockPedidoRepository.save).toHaveBeenCalled();

        
        expect(resultado).toBeInstanceOf(Object); // instancia de object, dado que estamos devolviendo un dto
        expect(resultado.items).toHaveLength(1);
        expect(resultado.items[0].producto).toBe("P001");
        expect(resultado.items[0].cantidad).toBe(2);

        
        expect(productoMock.stock).toBe(2);

        
        expect(resultado.moneda).toBe(Moneda.DOLAR_USA);
        expect(resultado.estado).toBe(EstadoPedido.PENDIENTE);
        expect(resultado.direccionEntrega).toBeInstanceOf(Object); // estamos devolviendo un dto
    });



    test("Falla crear un pedido cuando no hay stock suficiente", async() => {
        const pedidoDataInsuficienteStock = {
            ...sampleData,
            items: [
                { idProducto: "P001", cantidad: 3 } 
            ]
        };
        await expect(pedidoService.crearPedido(pedidoDataInsuficienteStock))
            .rejects
            .toThrow("El producto IPhone 17 no tiene stock suficiente");
    });

    test("Falla crear un pedido cuando el usuario no existe", async() => {
        const pedidoDataUsuarioInexistente = {
            ...sampleData,
            compradorId: "U999" 
        };
        await expect(pedidoService.crearPedido(pedidoDataUsuarioInexistente))
            .rejects
            .toThrow(`Usuario de id: U999 no se ha encontrado`);
    });


    test("Falla crear un pedido cuando el producto no existe", async() => {
        const pedidoDataProductoInexistente = {
            ...sampleData,
            items: [
                { idProducto: "P999", cantidad: 1 } 
            ]
        };
        await expect(pedidoService.crearPedido(pedidoDataProductoInexistente))
            .rejects
            .toThrow(`Producto de id: P999 no se ha encontrado`);
    });


    test("Falla crear un pedido cuando el usuario no es comprador", async() => {
    
    

        await expect(pedidoService.crearPedido({
            ...sampleData,
            compradorId: "U002"
        })).rejects.toThrow("El usuario debe ser de tipo 'COMPRADOR' para crear un pedido.");

    });

    test("Falla crear un pedido cuando no hay items", async() => {
        await expect(pedidoService.crearPedido({
            ...sampleData,
            items: []
        })).rejects.toThrow("El pedido debe contener al menos un item.");        
    });

   
    test("Falla crear un pedido cuando el usuario no es comprador", async() => {
        await expect(pedidoService.crearPedido({
            ...sampleData,
            compradorId: "U002"
        })).rejects.toThrow("El usuario debe ser de tipo 'COMPRADOR' para crear un pedido.");});
    });


    describe("PedidoService.modificarEstadoPedido", () => {

    const mockPedidoRepository = {
        findById: jest.fn(),
        save: jest.fn(),
        update: jest.fn()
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

    
    const usuarioVendedorMock =  new Usuario("Juan Pérez", "juan.perez@example.com", "123456789", "VENDEDOR")
    const usuarioCompradorMock =  new Usuario("Ana Gómez", "ana.gomez@example.com", "987654321", "COMPRADOR")
    const productoMock = new Producto(usuarioVendedorMock,"IPhone 17", "abcd", 999, "PESO_ARG");
    productoMock.setStock(4);
    const pedidoMock = new Pedido(
            usuarioCompradorMock,
            Moneda.DOLAR_USA,
            new DireccionEntrega(
                "Calle Falsa",
                "123",
                "1A",
                "1000",
                "Ciudad",
                "Provincia",
                "País"
            ),
            [
                new ItemPedido(
                    productoMock,
                    2
                )
            ]
    ); 
    pedidoMock.nuevoPedido();

    mockPedidoRepository.findById.mockResolvedValue(pedidoMock);

    mockUsuarioRepository.findById.mockImplementation(async(id) => {
        if (id === "U001") {
            return usuarioCompradorMock;
        } 
        if (id === "U002") {
            return usuarioVendedorMock;
        }
            return null;
    });

        pedidoMock.id = "PED001";
        pedidoMock.estado = EstadoPedido.PENDIENTE;

    test("Un vendedor puede marcar un producto como enviado", async() => {

        const resultado = await pedidoService.modificarEstadoPedido("PED001", "Listo para enviar", EstadoPedido.ENVIADO, "U002");
        expect(resultado).toBeInstanceOf(Object);
        expect(resultado.estado).toBe(EstadoPedido.ENVIADO);
        expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED001");
        expect(mockPedidoRepository.update).toHaveBeenCalledWith("PED001", PedidoMapper.toPersitance(pedidoMock));
        });

    test("Un vendedor marca un pedido como confirmado y el stock se reduce", async() => {
         pedidoMock.estado = EstadoPedido.PENDIENTE;
         const resultado = await pedidoService.modificarEstadoPedido("PED001", "Confirmado", EstadoPedido.CONFIRMADO, "U002");
         expect(resultado).toBeInstanceOf(Object);
         expect(resultado.estado).toBe(EstadoPedido.CONFIRMADO);
         expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED001");
         expect(mockPedidoRepository.update).toHaveBeenCalledWith("PED001", PedidoMapper.toPersitance(pedidoMock));
         expect(pedidoMock.items[0].producto.stock).toBe(2); // El stock se redujo
     });

    test("Un comprador puede cancelar un pedido que no ha sido enviado", async() => {
        pedidoMock.items[0].producto.setStock(4);
        pedidoMock.estado = EstadoPedido.PENDIENTE;
        const resultado = await pedidoService.modificarEstadoPedido("PED001", "Cambio de planes", EstadoPedido.CANCELADO, "U001");
        expect(resultado).toBeInstanceOf(Object);
        expect(resultado.estado).toBe(EstadoPedido.CANCELADO);
        expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED001");
        expect(mockPedidoRepository.update).toHaveBeenCalledWith("PED001", PedidoMapper.toPersitance(pedidoMock));
        expect(pedidoMock.items[0].producto.stock).toBe(4); 
    });  
        
    test("Falla cuando un comprador intenta cancelar un pedido que ya fue enviado", async() => {
        pedidoMock.estado = EstadoPedido.ENVIADO;
        await expect(pedidoService.modificarEstadoPedido("PED001", "Cambio de planes", EstadoPedido.CANCELADO, "U001"))
            .rejects
            .toThrow("Acción no permitida para el usuario U001 con rol COMPRADOR hacia CANCELADO");
        expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED001");
     
        
    });

    test("Falla cuando un vendedor intenta cambiar el estado a un estado no permitido", async() => {
        pedidoMock.estado = EstadoPedido.PENDIENTE;
        await expect(pedidoService.modificarEstadoPedido("PED001", "Intento inválido", EstadoPedido.CANCELADO, "U002"))
            .rejects
            .toThrow("Acción no permitida para el usuario U002 con rol VENDEDOR hacia CANCELADO");
        expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED001");

    });

    test ("Falla cuando quiero cambiar un producto al mismo estado", async() => {
        pedidoMock.estado = EstadoPedido.PENDIENTE;
        await expect(pedidoService.modificarEstadoPedido("PED001", "Intento inválido", EstadoPedido.PENDIENTE, "U002"))
            .rejects
            .toThrow("El pedido ya está en estado PENDIENTE");
        expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED001");
    
    });

    test("Falla cuando el pedido no existe", async() => {
        mockPedidoRepository.findById.mockResolvedValueOnce(null);
        await expect(pedidoService.modificarEstadoPedido("PED999", "Intento inválido", EstadoPedido.ENVIADO, "U002"))
            .rejects
            .toThrow("El pedido de id: PED999 no se ha encontrado");
        expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED999");
    });

    test("Falla cuando el usuario no existe", async() => {
        mockUsuarioRepository.findById.mockResolvedValueOnce(null);
        await expect(pedidoService.modificarEstadoPedido("PED001", "Intento inválido", EstadoPedido.ENVIADO, "U999"))
            .rejects
            .toThrow("Usuario de id: U999 no se ha encontrado");
        expect(mockPedidoRepository.findById).toHaveBeenCalledWith("PED001");
        expect(mockUsuarioRepository.findById).toHaveBeenCalledWith("U999");
    });

});

describe("PedidoService.obtenerHistorialPedidos", () => {



    const mockPedidoRepository = {
        findById: jest.fn(),
        save: jest.fn(),
        obtenerHistorialPedidos: jest.fn()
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

    const usuarioCompradorMock =  new Usuario("Ana Gómez", "ana.gomez@example.com", "987654321", "COMPRADOR");
    usuarioCompradorMock.setId("U001");
    const usuarioVendedorMock =  new Usuario("Juan Pérez", "juan.perez@example.com", "123456789", "VENDEDOR");
    usuarioCompradorMock.setId("U002");

    mockUsuarioRepository.findById.mockImplementation(async (id) => {
    if( id === "U001") return usuarioCompradorMock;
    if( id === "U002") return usuarioCompradorMock;
    });


        const pedidoMock1 = new Pedido(
            usuarioCompradorMock,
            Moneda.DOLAR_USA,
            new DireccionEntrega(
                "Calle Falsa",
                "123",
                "1A",
                "1000",
                "Ciudad",
                "Provincia",
                "País"
            ),
            [
                new ItemPedido(
                    new Producto(usuarioVendedorMock,"IPhone 17", "abcd", 999, "PESO_ARG"),
                    2
                )
            ]
        );
        pedidoMock1.nuevoPedido();

        const pedidoMock2 = new Pedido(
            usuarioCompradorMock,
            Moneda.DOLAR_USA,
            new DireccionEntrega(
                "Calle Falsa",
                "4343",
                "6A",
                "1330",
                "Ciudad",
                "Provincia",
                "País"
            ),
            [
                new ItemPedido(
                    new Producto(usuarioVendedorMock,"IPhone 17", "abcd", 999, "PESO_ARG"),
                    2
                )
            ]
        );
        pedidoMock2.nuevoPedido();
   
    

        test("Obtiene el historial de pedidos de un usuario", async() => {
            mockPedidoRepository.obtenerHistorialPedidos.mockResolvedValue([pedidoMock1, pedidoMock2]);
            const historial = await pedidoService.obtenerHistorialPedidos("U001");
            expect(historial).toEqual([pedidoService.pedidoToDTO(pedidoMock1), pedidoService.pedidoToDTO(pedidoMock2)]);
            expect(mockPedidoRepository.obtenerHistorialPedidos).toHaveBeenCalledWith("U001");
        });

        test("Obtiene un historial vacío si el usuario no tiene pedidos", async() => {  
        mockPedidoRepository.obtenerHistorialPedidos.mockResolvedValue([]);
        await expect(pedidoService.obtenerHistorialPedidos("U002")).rejects.toThrow("El usuario con id: U002 no tiene pedidos en su historial.");
        expect(mockPedidoRepository.obtenerHistorialPedidos).toHaveBeenCalledWith("U002");

        });

    });