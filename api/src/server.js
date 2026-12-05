import { createApp } from './app.js';
import { migrate } from './db.js';

await migrate();
const port = process.env.PORT || 3001;
createApp().listen(port, () => console.log(`API escuchando en :${port}`));
