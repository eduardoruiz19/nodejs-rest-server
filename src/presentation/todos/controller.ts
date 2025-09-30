import { create } from "domain";
import { Request, Response } from "express";


const todos = [
    { id: 1, text: 'buy milk', completedAt: new Date() },
    { id: 2, text: 'buy bread', completedAt: null },
    { id: 3, text: 'buy butter', completedAt: new Date() },

]



export class TodosController {

    //* Dependecy injection
    constructor() { }

    public createTodo = (req: Request, res: Response) => {
        console.log('Llega a create Todo')
        const { text } = req.body;
        if (!text) res.status(400).json({ error: 'Text Property is required' });

        const newTodo = {
            id: todos.length + 1,
            text: text,
            completedAt: null,
        }

        todos.push(newTodo);

        res.json(req.body);
    }

    public updateTodo = (req: Request, res: Response) => {
        const id = +req.params.id;
        const { text, completedAt } = req.body;
        if (isNaN(id)) return res.status(400).json({ error: 'ID argument is not a number' })
        const todo = todos.find(todo => todo.id === id);
        if (!todo) return res.status(404).json({ error: `TODO with id ${id} not found` })

        if (!text) return res.status(404).json({ error: `Text Property is required` })

        todo.text = text || todo.text;
        (completedAt === 'null')
            ? todo.completedAt = null
            : todo.completedAt = new Date(completedAt || todo.completedAt)

        res.json(todo)



    }

    public deleteTodo = (req: Request, res: Response) => {

        const id = +req.params.id;
        if (isNaN(id)) return res.status(400).json({ error: 'ID argument is not a number' })
        const todo = todos.find(todo => todo.id === id);
        if (!todo) return res.status(404).json({ error: `TODO with id ${id} not found` })

        todos.splice(todos.indexOf(todo), 1);

        res.json(todo);


    }

    public getTodos = (req: Request, res: Response) => {
        console.log('Llega a getTodos')
        res.json(todos);
    }

    public getTodoById = (req: Request, res: Response) => {
        console.log('Llega a getTodo By ID')
        const id = +req.params.id;
        if (isNaN(id)) return res.status(400).json({ error: 'ID argument is not a number' })
        const todo = todos.find(todo => todo.id === id);
        (todo)
            ? res.json(todo)
            : res.status(404).json({ error: `TODO with id ${id} not found` })
    }

}



