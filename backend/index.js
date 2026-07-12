const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const {createTodo} = require('./controllers/todoControllers');
const Todo = require('./models/todoModel');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Multer setup
const storage = multer.diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => {
    cb(null, 'img-' + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

mongoose.connect('mongodb+srv://anamikaaust47_db_user:nobodylovesanu@cluster0.3zkg175.mongodb.net/todo?appName=Cluster0')
  .then(() => console.log('Database Connected'))
  .catch((err) => console.error(err));

app.post('/create/todo', upload.single('image'), createTodo);

app.get('/todos', async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

app.delete('/todos/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

app.put('/todos/:id', async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { returnDocument: 'after' }
  );
  res.json(todo);
});

app.listen(8000, () => {
  console.log('Server is running on port 8000');
});