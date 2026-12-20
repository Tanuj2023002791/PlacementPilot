import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import applications from './routes/applications.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const clientDist = fileURLToPath(new URL('../../client/dist', import.meta.url));
app.use(helmet());
app.use(express.json({ limit: '32kb' }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ status: connected ? 'ok' : 'unavailable', database: connected ? 'connected' : 'disconnected' });
});
app.use('/api/applications', applications);
app.use('/api', (req, res) => res.status(404).json({ message: 'API route not found.' }));

// One-origin production deployment: Express serves the compiled React build.
if (existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/.*/, (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use(errorHandler);
export default app;
