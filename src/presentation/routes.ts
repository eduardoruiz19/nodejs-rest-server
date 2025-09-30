import { Router } from "express";
import { TodoRoutes } from "./todos/TodoRoutes";

export class AppRoutes {

    static get routes(): Router {

        const router = Router();

        //* API ROutes
        router.use('/api/todos', TodoRoutes.routes);
        //router.get('/api/todos', getTodos);



        return router;
    }
}