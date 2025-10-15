// src/index.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'; // <-- 1. IMPORTAR CORS
import connectDB from './config/db.js';
import employeeRoutes from './routes/employeeRoutes.js'; // <-- 1. IMPORTAR RUTAS
import authRoutes from './routes/authRoutes.js'; // <-- IMPORTAR RUTAS AUTH
import reportRoutes from './routes/reportRoutes.js'; // <-- 1. IMPORTAR RUTAS DE REPORTES


dotenv.config();
connectDB();

const app = express();
// <-- 2. USAR CORS COMO MIDDLEWARE
// Esto permitirá peticiones desde cualquier origen. Para producción, se puede configurar
// para que solo acepte peticiones de tu dominio del frontend.
app.use(cors()); 
app.use(express.json()); // <-- 2. MIDDLEWARE para que Express entienda JSON

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API del SIRH del Molino de Arroz está funcionando!');
});

// <-- 3. USAR RUTAS
app.use('/api/auth', authRoutes); // <-- AÑADIR RUTAS AUTH
app.use('/api/employees', employeeRoutes);
app.use('/api/reports', reportRoutes); // <-- 2. AÑADIR RUTAS DE REPORTES


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});