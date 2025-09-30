import { Router } from "express";
import { TodosController } from "./controller";

export class TodoRoutes {

    static get routes(): Router {

        const router = Router();
        const todoController = new TodosController();

        //* API ROutes
        router.post('/', todoController.createTodo);
        router.get('/', todoController.getTodos);
        router.get('/:id', todoController.getTodoById);
        router.put('/:id', todoController.updateTodo);
        router.delete('/:id', todoController.deleteTodo);
        //router.get('/api/todos', getTodos);



        return router;
    }
}