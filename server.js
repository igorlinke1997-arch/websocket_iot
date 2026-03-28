const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

let nivelSimulado = 0;

wss.on('connection', (ws) => {
    console.log("Cliente conectado");
});

setInterval(() => {
    nivelSimulado = (Math.random() * 6).toFixed(2);

    console.log("Nível:", nivelSimulado);

    if (nivelSimulado > 4.0) {
        const alerta = {
            tipo: "ALERTA",
            nivel: nivelSimulado
        };

        console.log("🚨 ALERTA!");

        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify(alerta));
            }
        });
    }

}, 3000);

app.post('/telemetria-leve', (req, res) => {
    const json = JSON.stringify(req.body);

    const bin = `${req.body.v}|${req.body.t.replace(/-/g, '')}|${req.body.s === "OK" ? 1 : 0}`;

    console.log("JSON:", json.length);
    console.log("BIN:", bin.length);

    res.send({
        json_size: json.length,
        bin_size: bin.length
    });
});

server.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});