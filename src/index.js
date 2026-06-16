require('dotenv').config();
const express = require('express');
const connectDB = require('./config/bd');

const app = express();

// Conectar MongoDB
connectDB();

// Middlewares
app.use(express.json()); // para leer req.body

// Rutas
const productoRoutes = require('./routes/productRouters');
app.use('/api/productos', productoRoutes);

// Arrancar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));