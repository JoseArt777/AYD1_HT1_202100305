const express = require('express');
const app = express();
const PORT = 3000;

app.get('/api/info', (req, res) => {
    res.json({
        estudiante: 'José Alexander López',
        carnet: '202100305',
        cancionFavorita: 'BYE BYE',
        version: 'v1.0.0'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}/api/info`);
});