const express = require("express");
const app = express();
const port = 5000;
const cors = require("cors");
const pool = require("./db");

//middleware
app.use(cors());
app.use(express.json());


//ROUTUES//

// create a todo
app.post('/todos', async (req, res) => {
    try {
        const {description} = req.body;
        const newTodo = await pool.query(
            "INSERT INTO todo (description) VALUES($1) RETURNING *",
            [description]);
        res.json(newTodo.rows);
    } catch (error) {
       console.log(error.message);
    }
})


// get all todos

app.get('/todos', async (req, res) => {
    try{
        const allTodos = await pool.query("SELECT * FROM todo");
        res.json(allTodos.rows);
    }
    catch (error) {
        console.error(error.message);
    }
});

// get a todo
app.get('/todos/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const getTodo = await pool.query("SELECT * FROM todo where todo_id = $1",[id]);
        res.json(getTodo.rows);
    } catch (error) {
        console.error(error.message);
    }
})

// update a todo
app.put('/todos/:id', async (req, res) =>{
    try {
        const {id} = req.params;
        const {description} = req.body;
        const updateTodo = await pool.query("UPDATE todo SET description=$1 WHERE todo_id=$2 RETURNING *",[description, id]);
        res.json(updateTodo.rows);
    } catch (error) {
        console.error(error.message);
    }
})

// delete a todo
app.delete('/todos/:id', async (req, res)=>{
    try {
        const {id} = req.params;
        const deleteTodo = await pool.query("DELETE FROM todo WHERE todo_id=$1 RETURNING *",[id]);
        res.json(deleteTodo.rows);
    } catch (error) {
        console.error(error.message);
    }
})



app.listen(port,()=>{
    console.log(`server has started on http://localhost:${port}`);
});