import dotenv from 'dotenv';
import app from './app';
import { ensureAdminUser } from './controllers/authController';
import { initSqlite } from './store/sqlite';

dotenv.config();

const port = Number(process.env.PORT || 3000);

const start = async () => {
  try {
    await initSqlite();
    await ensureAdminUser();
    console.log('SQLite initialized');

    app.listen(port, '0.0.0.0', () => {
      console.log(`Server listening on ${port}`);
    });
  } catch (error) {
    console.error('Startup error:', error);
    process.exit(1);
  }
};

start();
