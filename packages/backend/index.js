import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import { Server } from "../../server.js";
import routes from "./routes/routes.js";
import { ProductoController } from "./controllers/productoController.js";
import { ProductoService } from "./services/productoService.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";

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

app.get("/health", (req, res) => {
  res.json({ message: "OK" });
});


const port = process.env.SERVER_PORT || 3001;
const server = new Server(app, port);

const productoRepository = new ProductoRepository();
const productoService = new ProductoService(productoRepository); 
const productoController = new ProductoController(productoService);

server.setController(ProductoController, productoController);

routes.forEach(route => server.addRoute(route));
server.configureRoutes();
server.launch();