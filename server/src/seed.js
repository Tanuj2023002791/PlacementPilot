import 'dotenv/config';
import mongoose from 'mongoose';
import Application from './models/Application.js';
import { samples } from './sampleData.js';

const uri = process.env.MONGODB_URI;
if (!uri) { console.error('Set MONGODB_URI in server/.env first.'); process.exit(1); }
try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  // Avoid overwriting or deleting any records the user already created.
  if (await Application.countDocuments()) console.log('Seed skipped: applications already exist.');
  else { await Application.insertMany(samples); console.log('Inserted 6 fictional demo applications.'); }
} catch (error) { console.error(error.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
