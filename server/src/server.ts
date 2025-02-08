import 'reflect-metadata';

import dotenv from 'dotenv';
dotenv.config();

import { dataSource } from './data-source';
import { pinoLogger } from './utils/logger';
import { buildApp } from './app';

const port = parseInt(process.env.PORT || '3000');
const logger = pinoLogger.child({ context: 'generic' });

main();

async function main() {
  const app = await buildApp({ dataSource });

  app.listen(port, (err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    logger.info(`Server started on port ${port}`);
  });
}
