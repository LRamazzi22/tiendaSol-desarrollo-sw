import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { Server } from "../../server.js";
import routes from "./routes/routes.js";
import { NotificacionController } from "./controllers/notificacionController.js";
import { NotificacionService } from "./services/notificacionService.js";
import { NotificacionRepository } from "./models/repositories/notificacionRepository.js";
import { Notificacion } from "./models/domain/notificaciones/notificacion.js"; // Modelo real

dotenv.config();

const app = express();
app.use(express.json());
app.use(
    cors({
        origin: process.env.ALLOWED_ORIGINS
            ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
            : true,
    }),
);

// Endpoint de healthcheck
app.get("/health", (req, res) => {
    res.json({ message: "OK" });
});

const port = process.env.SERVER_PORT || 3001;
const server = new Server(app, port);

// Instancia el repositorio, servicio y controlador
const notificacionRepository = new NotificacionRepository(Notificacion); // Pasa el modelo real
const notificacionService = new NotificacionService(notificacionRepository);
const notificacionController = new NotificacionController(notificacionService);

server.setController(NotificacionController, notificacionController);

routes.forEach(route => server.addRoute(route));
server.configureRoutes();
server.launch();