import express from 'express';
import { connectToDatabase } from './db/client';
import { setAssetsRoutes } from './routes/assets';
import cors from 'cors';

const app = express();  // ✅ declare only once
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); 
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the IT Management System API');
});

connectToDatabase()
  .then(() => {
    console.log('Database connected successfully');
    setAssetsRoutes(app);
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Database connection failed:', err);
  });
