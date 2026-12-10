import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 9999;
app.all("/", (req, res) => {
  res.send("Hello from Express");
});

const todos = [
  {
    id: 1,
    title: "Learn TypeScript",
    completed: false,
  },
  {
    id: 2,
    title: "Build a REST API",
    completed: true,
  },
];

// CREATE
app.post("/todos", (req, res) => {
  const newTodo = req.body;
  newTodo.id = todos.length + 1;
  todos.push(newTodo);
  res.status(201).json({ message: "Todo created successfully" });
});

// READ
app.get("/todos", (req, res) => {
  res.json(todos);
});

// UPDATE
app.put("/todos/:id", (req, res) => {
  const todoIndex = todos.findIndex((todo) => todo.id == Number(req.params.id));
  if (todoIndex !== -1) {
    todos[todoIndex] = { id: Number(req.params.id), ...req.body };
    res.status(200).json({ message: "Todo updated successfully" });
  } else {
    res.status(404).json({ message: "Todo id not found!!" });
  }
});

// DELETE
app.delete("/todos/:id", (req, res) => {
  const deleteIndex = todos.findIndex(
    (todo) => todo.id == Number(req.params.id),
  );
  if (deleteIndex !== -1) {
    todos.splice(deleteIndex, 1);
    res.status(200).json({ message: "Todo deleted successfully" });
  } else {
    res.status(404).json({ message: "Todo id not found!!" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
