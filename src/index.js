const express = require("express");
const dotenv = require("dotenv");
const weatherRoutes = require("./routes/weatherRoutes");
const rateLimiter = require("./middlewares/rateLimiter");
const errorHandler = require("./middlewares/errorHandler");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//1. Middleware para parsear JSON (viene con Express)
app.use(express.json());

//2. Middleware de rate limiting (aplica a todas las rutas)
app.use(rateLimiter);

//3.Health check (no es middleware, pero es un endpoint)
app.get('/health', (req,res) => {
    res.json({status: 'ok'});
});

//4. Rutas (también son middlewares especializados)
app.use ('/weather', weatherRoutes);

//5. Middleware de manejo de errores (siempre al final)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});