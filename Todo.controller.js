const Todo = require('../models/todo.model')

const getAllTodos = async (req, res, next) => {
  try {
    const { filter } = req.query
    let query = {}
    if (filter === 'active') query.completed = false
    if (filter === 'completed') query.completed = true
    const todos = await Todo.find(query).sort({ createdAt: -1 })
    res.status(200).json({ success: true, count: todos.length, data: todos })
  } catch (err) { next(err) }
}

const getTodoById = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id)
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' })
    res.status(200).json({ success: true, data: todo })
  } catch (err) { next(err) }
}

const createTodo = async (req, res, next) => {
  try {
    const { text } = req.body
    if (!text?.trim()) return res.status(400).json({ success: false, message: 'Text is required' })
    const todo = await Todo.create({ text: text.trim() })
    res.status(201).json({ success: true, data: todo })
  } catch (err) { next(err) }
}

const updateTodo = async (req, res, next) => {
  try {
    const { text, completed } = req.body
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { ...(text !== undefined && { text: text.trim() }), ...(completed !== undefined && { completed }) },
      { new: true, runValidators: true }
    )
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' })
    res.status(200).json({ success: true, data: todo })
  } catch (err) { next(err) }
}

const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id)
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' })
    res.status(200).json({ success: true, message: 'Deleted successfully' })
  } catch (err) { next(err) }
}

const clearCompleted = async (req, res, next) => {
  try {
    const result = await Todo.deleteMany({ completed: true })
    res.status(200).json({ success: true, message: `${result.deletedCount} deleted` })
  } catch (err) { next(err) }
}

module.exports = { getAllTodos, getTodoById, createTodo, updateTodo, deleteTodo, clearCompleted }