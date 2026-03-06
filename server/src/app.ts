import express from 'express';
import cors from 'cors';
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
app.use(errorHandler);

export default app;
