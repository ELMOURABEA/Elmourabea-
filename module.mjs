import { appRoot } from '@prisma/composer';
import { rawPostgres } from '@prisma/composer-prisma-cloud';
import web from './service.mjs';

export default appRoot('prisma-postgres-chestnut-kettle', ({ provision }) => {
  const db = provision(rawPostgres({ name: 'db' }));
  provision(web, { deps: { db } });
});
