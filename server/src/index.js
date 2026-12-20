import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const port = process.env.PORT || 5000;
const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI is missing. Copy server/.env.example to server/.env and configure it.');
  process.exit(1);
}

try {
  mongoose.set('bufferCommands', false);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log('MongoDB connected');
  const server = app.listen(port, () => console.log(`PlacementPilot running on http://localhost:${port}`));
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    }));
  }
} catch (error) {
  console.error('Could not start the server:', error.message);
  process.exit(1);
}
