import { Pedido } from "../../models/domain/pedidos/pedido.js";
import { ItemPedido } from "../../models/domain/pedidos/itemPedido.js";
import { Usuario } from "../../models/domain/usuarios/usuario.js";
import { CambioEstadoPedido } from "../../models/domain/pedidos/cambioEstadoPedido.js";
import { Producto } from "../../models/domain/productos/producto.js";
import { DireccionEntrega } from "../../models/domain/pedidos/direccionEntrega.js";

describe("Pedido", () => {



    const comprador = new Usuario("Juan", "juan@example.com", "1138997776", "COMPRADOR");

    const vendedor = new Usuario("Pedro", "pedro@example.com", "1138997777", "VENDEDOR");

    const producto1 = new Producto(vendedor, "Producto 1", "Descripción 1", 50, "PESO_ARG");
    const producto2 = new Producto(vendedor, "Producto 2", "Descripción 2", 30, "PESO_ARG");
    
    const item1 = new ItemPedido(producto1, 2, producto1.precio); // subtotal 100
    const item2 = new ItemPedido(producto2, 1, producto2.precio); // subtotal 30

    const pedido = new Pedido(comprador, "PESO_ARG", new DireccionEntrega("Calle Falsa", 123, "1A", "1000", "Ciudad", "Provincia", "País"), [item1, item2]);
    pedido.nuevoPedido();

  describe("calcularTotal", () => {
    test("debería calcular la suma de los subtotales de los items", () => {
      pedido.calcularTotal();
      expect(pedido.total).toBe(130); // 100 + 30
    });
  });

  describe("actualizarEstado", () => {
    test("debería actualizar el estado y agregar un cambio al historial", () => {
      // Estado inicial
    expect(pedido.estado).toBe("PENDIENTE");
    expect(pedido.historialEstados.length).toBe(1);
    expect(pedido.historialEstados[0].estadoPedido).toBe("PENDIENTE");
    expect(pedido.historialEstados[0].usuario).toBe(comprador);
    expect(pedido.historialEstados[0].motivo).toBe("Pedido creado");

    // Actualizamos
    pedido.actualizarEstado("CANCELADO", comprador, "Pedido cancelado");

    expect(pedido.estado).toBe("CANCELADO");
    expect(pedido.historialEstados.length).toBe(2);
    expect(pedido.historialEstados[1].estadoPedido).toBe("CANCELADO");
    expect(pedido.historialEstados[1].usuario).toBe(comprador);
    expect(pedido.historialEstados[1].motivo).toBe("Pedido cancelado");
    });
  }); 


});
