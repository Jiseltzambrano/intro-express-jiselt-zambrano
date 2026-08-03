import express from 'express'; 
import {configDotenv} from "dotenv"
configDotenv()

const app = express();
const port = process.env.PUERTO || 3000;

app.get("/", (_, res) => {
    res.send('Aprendicez ficha 3407182 - Tecnologo ADSO - 03/08/2026');
});

app.get("/ruta1", (req, res) => {
    res.send(`<h1> Pagina web </h1>`)
});

app.get("/ruta2", (req, res) => {
    res.json({"institucion":"SENA"})
});

app.get("/ruta3", (req, res) => {
    res.json({"datos personales": {name:"jiset", lastname:"zambrano", age:"17"}, "programa de formacion":{nombre:"ADSO", ficha:"3407182"}
       

    })
});
app.listen(port, () => {
console.log( `Servidor en funcionamiento en el puerto: ${port}`);
});

