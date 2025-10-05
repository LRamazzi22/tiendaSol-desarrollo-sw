import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import routes from "./routes/routes.js"
import { errorHandler } from "./middleware/errorHandler.js";
import dotenv from "dotenv"
import { Server } from "./server.js"
import { UsuarioRepository } from "./models/repositories/UsuarioRepository.js";
import { PedidoRepository } from "./models/repositories/PedidoRepository.js";
import { ProductoRepository } from "./models/repositories/ProductoRepository.js";
import { CategoriaRepository } from "./models/repositories/CategoriaRepository.js";
import { PedidoService } from "./services/PedidoService.js";
import { PedidoController } from "./controllers/PedidoController.js";
import { ProductoController } from "./controllers/ProductoController.js";
import { ProductoService } from "./services/ProductoService.js";
import { MongoDBCliente } from "./config/database.js";
import { Server } from "../../server.js";
import routes from "./routes/routes.js";
import { NotificacionController } from "./controllers/notificacionController.js";
import { NotificacionService } from "./services/notificacionService.js";
import { NotificacionRepository } from "./models/repositories/notificacionRepository.js";
import { ProductoController } from "./controllers/productoController.js";
import { ProductoService } from "./services/productoService.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";
import { MongoDBClient } from "./config/database.js";
import { UsuarioController } from "./controllers/usuarioController.js";
import { UsuarioService } from "./services/usuarioService.js";
import { UsuarioRepository } from "./models/repositories/usuarioRepository.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(
    cors({
        origin: process.env.ALLOWED_ORIGINS ?
            process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim()) : true,
    }),
);

// Endpoint de healthcheck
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

//Instancias de Services
const pedidoService = new PedidoService(pedidoRepository, usuarioRepository, productoRepository)
const productoService = new ProductoService(productoRepository, usuarioRepository, categoriaRepository);

//Instancias de Controladores
const pedidoController = new PedidoController(pedidoService)
const productoController = new ProductoController(productoService)

// Registrar el controlador correctamente (instancia, no clase)
server.setController(PedidoController, pedidoController);
server.setController(ProductoController, productoController);

// Agregar rutas del array routes
routes.forEach(route => server.addRoute(route));

// Lanzar el servidor usando la clase Server
server.configureRoutes();
server.launch();

// Conexión a la base de datos MongoDB
MongoDBCliente.connect()

// ✅ Orden correcto
app.get("/health", (req, res) => {
    res.json({ message: "OK" });
});

// Configurar rutas
routes.forEach(route => server.addRoute(route));
server.configureRoutes();

// ✅ Error handler AL FINAL
app.use(errorHandler);
console.log(`API de Tienda Sol - ☀️`);
console.log(`⏰ ${new Date().toLocaleString()}`);

const port = process.env.SERVER_PORT || 3001;
const server = new Server(app, port);

//Repositories
const productoRepository = new ProductoRepository();
const usuarioRepository = new UsuarioRepository();
const notificacionRepository = new NotificacionRepository();

//Services
const productoService = new ProductoService(productoRepository); 
const usuarioService = new UsuarioService(usuarioRepository);
const notificacionService = new NotificacionService(notificacionRepository);

//Controllers
const productoController = new ProductoController(productoService);
const usuarioController = new UsuarioController(usuarioService);
const notificacionController = new NotificacionController(notificacionService);

//Registro de controllers
server.setController(ProductoController, productoController);
server.setController(UsuarioController, usuarioController);
server.setController(NotificacionController, notificacionController);


routes.forEach(route => server.addRoute(route));
server.configureRoutes();
server.launch();

//Conexion a la base de mongo
MongoDBClient.connect();
