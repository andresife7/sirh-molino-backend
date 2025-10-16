// src/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    // --- AÑADIR ESTOS DOS CAMPOS ---
    resetPasswordToken: String,
    resetPasswordExpire: Date,
});

// Middleware que se ejecuta ANTES de guardar un usuario
// Su función es hashear la contraseña
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

const User = mongoose.model('User', UserSchema);
export default User;