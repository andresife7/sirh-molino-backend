// test-email.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const sendTestEmail = async () => {
  console.log('--- Iniciando prueba de envío de correo ---');
  console.log('Host:', process.env.EMAIL_HOST);
  console.log('Usuario:', process.env.EMAIL_USER);
  // No mostramos la contraseña por seguridad, pero confirmamos que se cargó.
  console.log('Contraseña cargada:', !!process.env.EMAIL_PASS);

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // El puerto 587 usa STARTTLS, no SSL directo.
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `Prueba SIRH <${process.env.EMAIL_FROM}>`,
    to: process.env.EMAIL_USER, // Enviaremos el correo a tu propia dirección para la prueba.
    subject: 'Prueba de Conexión SMTP - Parcial Molino',
    text: 'Si recibes este correo, tus credenciales SMTP y la conexión con Brevo funcionan perfectamente.',
  };

  try {
    console.log('Intentando enviar correo...');
    let info = await transporter.sendMail(mailOptions);
    console.log('✅ ¡Correo de prueba enviado con éxito!');
    console.log('Message ID:', info.messageId);
  } catch (error) {
    console.error('❌ Error al intentar enviar el correo de prueba:');
    console.error(error);
  }
};

sendTestEmail();