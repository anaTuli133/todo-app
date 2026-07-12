const Todo = require('../models/todoModel');

const createTodo = async (req, res) => {
  const { task, priority } = req.body;

  console.log(req.file)   

  if (!task || !priority) {
    return res.send({ success: false, message: 'Please fill all fields' });
  }

const todo = new Todo({
    task,
    priority,
    path: req.file ? req.file.path.replace(/\\/g, '/') : ''
});

  await todo.save();

  res.send({ success: true, message: 'Todo created' });
};

module.exports = { createTodo };