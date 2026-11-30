import nodeBuild from '@prisma/composer/node';
import { compute, rawPostgres } from '@prisma/composer-prisma-cloud';

export default compute({
  name: 'web',
  deps: { db: rawPostgres() },
  build: nodeBuild({
    module: import.meta.url,
    entry: './index.mjs',
    dependencies: 'external',
  }),
});
