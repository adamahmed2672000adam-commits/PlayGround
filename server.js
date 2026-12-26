const express = require('express');
const path = require('node:path');
const app = express();
const staticDir = path.join(__dirname, 'dist');
const port = Number(process.env.PORT || 3000);
app.use(express.static(staticDir));
app.listen(port, '0.0.0.0', () => console.log(`Night Run serving ${staticDir} on port ${port}`));