const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

const corridas = [
  {
    origen: "Tuxtla",
    destino: "CDMX",
    hora: "08:00 PM",
    precio: 950
  },
  {
    origen: "Tuxtla",
    destino: "Puebla",
    hora: "10:00 PM",
    precio: 700
  },
  {
    origen: "San Cristobal",
    destino: "CDMX",
    hora: "09:00 PM",
    precio: 1200
  }
];

app.get('/api/corridas', (req, res) => {

    const { origen, destino } = req.query;

    const resultados = corridas.filter(c =>

        c.origen.toLowerCase().trim() === origen.toLowerCase().trim() &&

        c.destino.toLowerCase().trim() === destino.toLowerCase().trim()
    );

    res.json(resultados);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});