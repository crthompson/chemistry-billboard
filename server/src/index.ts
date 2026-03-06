import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());

app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true, service: 'chemistry-billboard-server' });
});

app.get('/', (_req, res) => {
  res.status(200).send('Chemistry Billboard server is running.');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on ${port}`);
});
