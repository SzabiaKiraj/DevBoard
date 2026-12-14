const express = require('express');
const app = express();
const healthRoutes = require('./routes/health');
const projectRoutes = require('./routes/projects');

app.use(express.json());
app.use('/api/health', healthRoutes);
app.use('/api/projects', projectRoutes);
app.use('./database/database');

app.listen(3000, () => {
    console.log('Server started on port 3000!');
    console.log('And is running at http://localhost:3000');
});

