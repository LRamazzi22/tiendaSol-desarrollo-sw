import { z } from "zod";

export class PedidoController {

    constructor(pedidoService) {
        this.pedidoService = pedidoService;
    }

    async crearPedido(req, res, next) {
        try {
            const pedidoCreado = await this.pedidoService.crearPedido(req.body);

            if (pedidoCreado === null) {
                return res.status(400).json({ error: "No se pudo crear el pedido" });
            }
            return res.status(201).json(pedidoCreado);
        } catch (err) {
            next(err); // propaga el error al middleware
        }
    }


    async modificarEstadoPedido(req, res, next) {
        try {
            console.log(req.params);
            console.log(req.body);
            const pedidoModificado = await this.pedidoService.modificarEstadoPedido(req.params.id, req.body.motivo, req.params.estadoNuevo, req.body.usuarioId);

            if (pedidoModificado === null) {
                return res.status(400).json({ error: "No se pudo cancelar el pedido" });
            }

            res.status(200).json(pedidoModificado)
        } catch (err) {
            next(err); // propaga el error al middleware
        }
    }


    async obtenerHistorialPedidos(req, res, next) {
        try {

            const idUsuario = req.params.id;

            const historialPedidos = await this.pedidoService.obtenerHistorialPedidos(idUsuario);

            if (historialPedidos === null) {
                return res.status(400).json({ error: "El usuario no tiene pedidos en su historial" });
            }

            return res.status(200).json(historialPedidos);
        } catch (err) {
            next(err);
        }
    }
}

const idTransform = z.string().transform((val, ctx) => {
    const num = Number(val);
    if (isNaN(num)) {
        ctx.addIssue({
            code: "INVALID_ID",
            message: "id must be a number",
        });
        return z.NEVER;
    }
    return num;
});