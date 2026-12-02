import { createAppServer } from './server.ts';

const port = Number(process.env.PORT ?? 3000);

createAppServer().listen(port, () => {
  console.log(`Nike builder running at http://localhost:${port}`);
});
