import 'dotenv/config';
import app from './app.js';
import { connectToDatabase } from './config/dbConfig.js';

const startServer = async () => {
  const PORT = process.env.PORT;
  await connectToDatabase();
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
