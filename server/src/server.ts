import dotenv from 'dotenv';
dotenv.config();

import { pinoLogger } from './utils/logger';
import { buildApp } from './app';

const PORT = process.env.PORT || 3001;
const logger = pinoLogger.child({ context: 'generic' });

main();

function main() {
  const app = buildApp();

  app.listen(PORT, (err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    logger.info(`Server started on port ${PORT}`);
  });
}
