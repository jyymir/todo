import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';



dotenv.config();
connectDB();
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());
app.use('/api', taskRoutes);

app.get('/', (req, res) => {
  res.send('Working on here!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port localhost:${PORT}`);
});