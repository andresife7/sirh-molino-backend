// src/routes/authRoutes.js
console.log('✅ authRoutes.js cargado correctamente'); // <--- AÑADE ESTA LÍNEA
import express from 'express';
import { registerUser, loginUser, forgotPassword, resetPassword } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword); // <-- Añadir ruta
router.post('/reset-password/:token', resetPassword); // <-- Añadir ruta

export default router;