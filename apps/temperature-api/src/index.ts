import { createApp } from './app';

const PORT = process.env.PORT || 8081;
const app = createApp();

app.listen(PORT, () => {
  console.log(`Temperature API server is running on port ${PORT}`);
});
