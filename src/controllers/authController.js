// src/controllers/authController.js
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import crypto from 'crypto'; // <-- 1. Importar crypto
import nodemailer from 'nodemailer'; // <-- 2. Importar nodemailer

dotenv.config();

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '1d', // El token expira en 1 día
    });
};

// @desc    Registrar un nuevo usuario (solo para desarrollo/admin)
// @route   POST /api/auth/register
export const registerUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'El usuario ya existe' });
        }
        const user = await User.create({ email, password });
        res.status(201).json({
            _id: user._id,
            email: user.email,
            token: generateToken(user._id),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Autenticar (login) un usuario
// @route   POST /api/auth/login
export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user._id,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Credenciales inválidas' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- 3. AÑADIR NUEVAS FUNCIONES ---

// @desc    Solicitar reseteo de contraseña
// @route   POST /api/auth/forgot-password
export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'No se encontró un usuario con ese correo.' });
    }

    // Generar token de reseteo
    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // Válido por 10 minutos

    await user.save();

    // Crear URL de reseteo
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    // Configurar el transportador de correo
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `SIRH Molino <${process.env.EMAIL_FROM}>`,
      to: user.email,
      subject: 'Recuperación de Contraseña',
      html: `
        <h1>Solicitud de Recuperación de Contraseña</h1>
        <p>Recibimos una solicitud para restablecer la contraseña de tu cuenta.</p>
        <p>Por favor, haz clic en el siguiente enlace para continuar. El enlace es válido por 10 minutos:</p>
        <a href="${resetUrl}" target="_blank">Restablecer Contraseña</a>
        <p>Si no solicitaste esto, por favor ignora este correo.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Correo de recuperación enviado.' });

  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    console.error(error);
    res.status(500).json({ message: 'Error al enviar el correo.' });
  }
};

// @desc    Resetear la contraseña
// @route   POST /api/auth/reset-password/:token
export const resetPassword = async (req, res) => {
    // Hashear el token que viene de la URL
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

    try {
        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() }, // Token no ha expirado
        });

        if (!user) {
            return res.status(400).json({ message: 'Token inválido o expirado.' });
        }

        // Establecer la nueva contraseña
        user.password = req.body.password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        res.status(200).json({ message: 'Contraseña actualizada exitosamente.' });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la contraseña.' });
    }
};