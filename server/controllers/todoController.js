const Todo = require("../models/todoModel");


const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch todos" });
  }
};

const addTodo = async (req, res) => {
  try {
    const newTodo = new Todo(req.body);
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ error: "Failed to add todo" });
  }
};


const updateTodo = async (req, res) => {
  try {
    const updatedData = {
      ...req.body,
      updatedAt: new Date(), 
    };
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true, runValidators: true }
    );
    if (!updatedTodo) return res.status(404).json({ error: "Todo not found" });
    res.status(200).json(updatedTodo);
  } catch (err) {
    res.status(400).json({ error: "Failed to update todo" });
  }
};


const deleteTodo = async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
    if (!deletedTodo) return res.status(404).json({ error: "Todo not found" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete todo" });
  }
};


const clearAllTodos = async (req, res) => {
  try {
    await Todo.deleteMany();
    res.status(200).json({ message: "All todos cleared" });
  } catch (err) {
    res.status(400).json({ error: "Failed to clear todos" });
  }
};

module.exports = { getTodos, addTodo, updateTodo, deleteTodo, clearAllTodos };
