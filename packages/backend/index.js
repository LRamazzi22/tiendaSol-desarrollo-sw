import "dotenv/config";
import express from "express";
import cors from "cors";
import routes from "./routes/routes.js"
import { ErrorHandler } from "./middleware/ErrorHandler.js";
import dotenv from "dotenv"
import { Server } from "./server.js"
import { UsuarioRepository } from "./models/repositories/UsuarioRepository.js";
import { PedidoRepository } from "./models/repositories/PedidoRepository.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";
import { CategoriaRepository } from "./models/repositories/CategoriaRepository.js";
import { NotificacionRepository } from "./models/repositories/notificacionRepository.js";
import { PedidoService } from "./services/PedidoService.js";
import { PedidoController } from "./controllers/PedidoController.js";
import { ProductoController } from "./controllers/productoController.js";
import { NotificacionController } from "./controllers/notificacionController.js";
import { ProductoService } from "./services/ProductoService.js";
import { NotificacionService } from "./services/notificacionService.js";
import { MongoDBClient } from "./config/database.js"
import { UsuarioController } from "./controllers/usuarioController.js";
import { UsuarioService } from "./services/usuarioService.js";
import { CategoriaService } from "./services/categoriaService.js";
import { CategoriaController } from "./controllers/categoriaController.js";
import { mediaController } from "./controllers/mediaController.js";

const app = express();
app.use(express.json());

app.use(
    cors({
        origin: process.env.ALLOWED_ORIGINS ?
            process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim()) : true,
    }),
);

app.get("/health", (req, res) => {
    res.json({ message: "OK" });
});

const port = process.env.SERVER_PORT || 3000
dotenv.config();

const server = new Server(app, port)

//Instancias de Repositorios
const usuarioRepository = new UsuarioRepository()
const pedidoRepository = new PedidoRepository()
const productoRepository = new ProductoRepository();
const categoriaRepository = new CategoriaRepository();
const notificacionRepository = new NotificacionRepository();

//Instancias de Services
const categoriaService = new CategoriaService(categoriaRepository);
const productoService = new ProductoService(productoRepository, usuarioRepository, categoriaRepository, categoriaService);
const notificacionService = new NotificacionService(notificacionRepository);
const usuarioService = new UsuarioService(usuarioRepository);
const pedidoService = new PedidoService(pedidoRepository, usuarioRepository, productoRepository, notificacionService)

//Instancias de Controladores
const categoriaController = new CategoriaController(categoriaService)
const pedidoController = new PedidoController(pedidoService)
const productoController = new ProductoController(productoService)
const notificacionController = new NotificacionController(notificacionService);
const usuarioController = new UsuarioController(usuarioService);
const media = new mediaController();

// Registrar el controlador correctamente (instancia, no clase)
server.setController(CategoriaController,categoriaController);
server.setController(PedidoController, pedidoController);
server.setController(ProductoController, productoController);
server.setController(NotificacionController, notificacionController);
server.setController(UsuarioController, usuarioController);
server.setController(mediaController, media);

// Agregar rutas del array routes
routes.forEach(route => server.addRoute(route));

// Lanzar el servidor usando la clase Server
server.configureRoutes();
server.launch();

// Conexión a la base de datos MongoDB
MongoDBClient.connect()

// ✅ Orden correcto
app.get("/health", (req, res) => {
    res.json({ message: "OK" });
});

// Configurar rutas
routes.forEach(route => server.addRoute(route));
server.configureRoutes();

// ✅ Error handler AL FINAL
app.use(ErrorHandler);
console.log(`API de Tienda Sol - ☀️`);
console.log(`⏰ ${new Date().toLocaleString()}`);
