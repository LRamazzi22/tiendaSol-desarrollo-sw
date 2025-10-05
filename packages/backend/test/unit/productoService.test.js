import { ProductoService } from "../../services/ProductoService.js";
import { Usuario } from "../../models/domain/usuarios/usuario.js";
import { Producto } from "../../models/domain/productos/producto.js";
import { jest } from "@jest/globals";
import { TipoUsuario } from "../../models/domain/usuarios/tipoUsuario.js";




describe("ProductoService.crearProducto", () => {



    const mockUsuarioRepository = {
        findById: jest.fn(),
        save: jest.fn()
    }

    const mockProductoRepository = {
        findById: jest.fn(),
        save: jest.fn()
    }

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);

    const usuarioVendedorMock = new Usuario("Ana Gómez", "ana@example.com", "password123", TipoUsuario.VENDEDOR);

    const sampleData = {
        idUsuario: "U001",
        titulo: "Smartphone XYZ",
        descripcion: "Un smartphone de última generación",
        precio: 699.99,
        monedaCodigo: "PESO_ARG",
        stock: 50
    };

    // Hay que mockear la devolución
    mockProductoRepository.save.mockImplementation(async (producto) => {
    const nuevoProducto = new Producto(usuarioVendedorMock, sampleData.titulo, sampleData.descripcion, sampleData.precio, sampleData.monedaCodigo);
    nuevoProducto.setStock(sampleData.stock);
    return nuevoProducto;
    });
    

    test("Crea un producto exitosamente", async() => {
        mockUsuarioRepository.findById.mockImplementation(async(id) => {
            if (id === "U001") return usuarioVendedorMock;
            return null;
        });
        const productoCreado = await productoService.crearProducto(sampleData);
        
        expect(productoCreado).toBeInstanceOf(Producto);
        expect(productoCreado.titulo).toBe(sampleData.titulo);
        expect(productoCreado.descripcion).toBe(sampleData.descripcion);
        expect(productoCreado.precio).toBe(sampleData.precio);
        expect(productoCreado.moneda).toBe(sampleData.monedaCodigo);
        expect(productoCreado.stock).toBe(sampleData.stock);
        expect(productoCreado.vendedor).toBe(usuarioVendedorMock);
        expect(mockProductoRepository.save).toHaveBeenCalledWith(productoCreado);
    });

    test("Falla al crear un producto si el usuario no existe", async() => {
        mockUsuarioRepository.findById.mockImplementation(async(id) => {
            return null;
        });
        await expect(productoService.crearProducto(sampleData)).rejects.toThrow(`Usuario de id: U001 no se ha encontrado`);
    });

    test("Falla al crear un producto si el usuario no es vendedor", async() => {
        const usuarioNoVendedorMock = new Usuario("Juan Pérez", "juan@example.com", "password123", TipoUsuario.COMPRADOR);
        mockUsuarioRepository.findById.mockImplementation(async(id) => {
            if (id === "U001") return usuarioNoVendedorMock;
            return null;
        });
        await expect(productoService.crearProducto(sampleData)).rejects.toThrow("El usuario debe ser de tipo 'VENDEDOR' para crear un producto.");
    });



});


describe("ProductoService.agregarStock", () => {    


    const mockUsuarioRepository = {
        findById: jest.fn(),
        save: jest.fn()
    }

    const mockProductoRepository = {
        findById: jest.fn(),
        save: jest.fn(),
        update: jest.fn()
    }

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);
    const usuarioVendedorMock = new Usuario("Ana Gómez", "ana@example.com", "password123", TipoUsuario.VENDEDOR);

   const sampleData = {
       idUsuario: "U001",
       titulo: "Smartphone XYZ",
       descripcion: "Un smartphone de última generación",
       precio: 699.99,
       monedaCodigo: "PESO_ARG",
   };
    const productoMock = new Producto(usuarioVendedorMock, sampleData.titulo, sampleData.descripcion, sampleData.precio, sampleData.monedaCodigo);  

    test("Agrega stock exitosamente", async() => {
        mockProductoRepository.findById.mockImplementation(async(id) => {
            if (id === "P001") return productoMock;
            return null;
        });
        productoMock.setStock(50); 
        await productoService.agregarStock("P001", 20);
        expect(productoMock.stock).toBe(70);
    });



})

test("findByIdVendedor lanza error si id invalido", async () => {
    await expect(productoService.findByIdVendedor("abc")).rejects.toThrow("El id es invalido");
  });

  test("findByIdVendedor lanza error si usuario no existe", async () => {
    jest.spyOn(mongoose.Types.ObjectId, "isValid").mockReturnValue(true);
    jest.spyOn(UsuarioModel, "findById").mockResolvedValue(null);

    await expect(productoService.findByIdVendedor("64a0f3f6a0b5d")).rejects.toThrow("No existe el usuario con ese id");

    UsuarioModel.findById.mockRestore();
  });

  test("findByIdVendedor lanza error si usuario no es vendedor", async () => {
    jest.spyOn(mongoose.Types.ObjectId, "isValid").mockReturnValue(true);
    jest.spyOn(UsuarioModel, "findById").mockResolvedValue({ tipo: "COMPRADOR" });

    await expect(productoService.findByIdVendedor("64a0f3f6a0b5d")).rejects.toThrow("El usuario seleccionado no es un vendedor");

    UsuarioModel.findById.mockRestore();
  });


}
