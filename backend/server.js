const express = require('express');
const app = express();
const healthRoutes = require('./routes/health');


app.use(express.json());
app.use('/api/health', healthRoutes);


app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "DevBoard API is running"
    })
});

app.get('/api/projects', (req, res) => {
    res.status(200).json(
        []
    )
})

app.listen(3000, () => {
    console.log('Server started on port 3000!');
    console.log('And is running at http://localhost:3000');
});

