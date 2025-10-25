import express from "express";
import cors from "cors"

// El server recibe las rutas y recibe el puerto
export class Server {
    #controllers = {}
    #app
    #routes

    constructor(app, port) {
        this.#app = app
        this.port = port
        this.#routes = []
        this.#app.use(express.json())
        this.#app.use(cors({
        origin: 'http://localhost:3000', // frontend React
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true
}));
    }

    get app() {
        return this.#app
    }

    setController(controllerClass, controller) {
        this.#controllers[controllerClass.name] = controller
    }

    getController(controllerClass) {
        const controller = this.#controllers[controllerClass.name]
        if (!controller) {
            throw new Error("Controller missing for the given route.")
        }
        return controller;
    }

    addRoute(route) {
        this.#routes.push(route)
    }

    configureRoutes() {
        this.#routes.forEach(route => this.#app.use(route(this.getController.bind(this))))
    }

    launch() {
        this.app.listen(this.port, () => {
            console.log("Server running on port " + this.port)
        });
    }
}