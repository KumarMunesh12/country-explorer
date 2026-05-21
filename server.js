import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Serve public directory as root
app.use(express.static(path.join(__dirname, 'public')));
// Serve src directory so modules can be imported
app.use('/src', express.static(path.join(__dirname, 'src')));

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
