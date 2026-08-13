import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

app.use(requestLogger);

let tasks = [
  { id: 1, title: 'Complete Practical 1 & 2', description: 'Build component tree and React Router navigation', completed: true },
  { id: 2, title: 'Complete Practical 3', description: 'Consume GitHub REST API with loading and error states', completed: true },
  { id: 3, title: 'Complete Practical 4', description: 'Build Node.js and Express RESTful API backend', completed: false }
];

const getAllTasks = (req, res) => {
  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
};

const getTaskById = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: `Task with id ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (err) {
    next(err);
  }
};

const createTask = (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Task title is required.'
      });
    }

    const newTask = {
      id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      data: newTask
    });
  } catch (err) {
    next(err);
  }
};

const updateTask = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const taskIndex = tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        error: `Task with id ${id} not found.`
      });
    }

    const { title, description, completed } = req.body;

    tasks[taskIndex] = {
      ...tasks[taskIndex],
      title: title !== undefined ? title.trim() : tasks[taskIndex].title,
      description: description !== undefined ? description.trim() : tasks[taskIndex].description,
      completed: completed !== undefined ? Boolean(completed) : tasks[taskIndex].completed,
      updatedAt: new Date().toISOString()
    };

    res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      data: tasks[taskIndex]
    });
  } catch (err) {
    next(err);
  }
};

const deleteTask = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const taskIndex = tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        error: `Task with id ${id} not found.`
      });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully.',
      data: deletedTask
    });
  } catch (err) {
    next(err);
  }
};

const taskRouter = express.Router();

taskRouter.get('/tasks', getAllTasks);
taskRouter.get('/tasks/:id', getTaskById);
taskRouter.post('/tasks', createTask);
taskRouter.put('/tasks/:id', updateTask);
taskRouter.delete('/tasks/:id', deleteTask);

app.use('/', taskRouter);

app.post('/contact', (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required.'
      });
    }

    console.log(`📩 New Contact Form Message from ${name} (${email}): ${subject || 'No Subject'} - ${message}`);

    res.status(200).json({
      success: true,
      message: 'Contact message received successfully on server.',
      receivedData: { name, email, subject, message, timestamp: new Date().toISOString() }
    });
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.url} not found.`
  });
});

const globalErrorHandler = (err, req, res, next) => {
  console.error('Global Error Handler:', err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: err.message
  });
};

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Task Management API server running on http://localhost:${PORT}`);
});

