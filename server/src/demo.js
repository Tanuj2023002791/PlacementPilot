// Optional local demo: real MongoDB in a temporary directory, not a mock database.
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import app from './app.js';
import Application from './models/Application.js';
import { samples } from './sampleData.js';

let mongo;
let server;
async function cleanup() {
  if (server) await new Promise(resolve => server.close(resolve));
  await mongoose.disconnect();
  if (mongo) await mongo.stop();
}
try {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await Application.insertMany(samples);
  server = app.listen(5000, () => console.log('Demo running at http://localhost:5000 (temporary database)'));
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => {
    await cleanup();
    process.exit(0);
  });
} catch (error) {
  console.error('Demo failed:', error.message);
  await cleanup();
  process.exitCode = 1;
}
