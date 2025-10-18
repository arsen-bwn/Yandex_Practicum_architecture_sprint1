import { createApp } from './app';

const port = process.env.PORT || 8081;

const app = createApp();

app.listen(port, () => {
  console.log(`Temperature API server is running on port ${port}`);
  console.log(`Health check available at http://localhost:${port}/health`);
  console.log(`Temperature endpoint available at http://localhost:${port}/temperature`);
  console.log(`Sensors API available at http://localhost:${port}/sensors`);
});

export default app;
