const Todo = require("../models/todoModel");

const getTodos = async () => {
  return await Todo.find().sort({ createdAt: -1 });
};

const addTodo = async (data) => {
  const todo = new Todo(data);
  return await todo.save();
};

const updateTodo = async (id, data) => {
  return await Todo.findByIdAndUpdate(id, data, { new: true });
};

const deleteTodo = async (id) => {
  return await Todo.findByIdAndDelete(id);
};

const clearAllTodos = async () => {
  return await Todo.deleteMany({});
};

module.exports = { getTodos, addTodo, updateTodo, deleteTodo, clearAllTodos };
