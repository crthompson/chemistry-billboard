import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import routes from './routes';
import errorHandler from './middleware/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true, service: 'chemistry-billboard-server' });
});

app.use('/api', routes);

const clientBuildPath = path.resolve(process.cwd(), '../client/build');
const clientIndexPath = path.join(clientBuildPath, 'index.html');
const hasClientBuild = fs.existsSync(clientIndexPath);

if (hasClientBuild) {
  app.use(express.static(clientBuildPath));
  app.get('*', (_req, res) => {
    res.sendFile(clientIndexPath);
  });
} else {
  app.get('/', (_req, res) => {
    res.status(200).send('Chemistry Billboard API is running. Frontend build not found yet.');
  });
}

app.use(errorHandler);

export default app;
