// src/models/Employee.js
import mongoose from 'mongoose';

// Primero, definimos el schema para los contratos embebidos
const ContractSchema = new mongoose.Schema({
    fecha_inicio: { type: Date, required: true },
    fecha_fin: { type: Date, required: true },
    valor_contrato: { type: Number, required: true },
});

// Ahora, definimos el schema principal para los empleados
const EmployeeSchema = new mongoose.Schema({
    nro_documento: { type: String, required: true, unique: true, trim: true },
    nombre: { type: String, required: true, trim: true },
    apellido: { type: String, required: true, trim: true },
    edad: { type: Number, required: true },
    genero: { type: String, required: true, enum: ['Masculino', 'Femenino', 'Otro'] },
    cargo: { type: String, required: true, trim: true },
    correo: { type: String, required: true, unique: true, trim: true, lowercase: true },
    nro_contacto: { type: String, required: true, trim: true },
    estado: { type: String, required: true, enum: ['activo', 'retirado'], default: 'activo' },
    observaciones: { type: String, trim: true },
    contratos: [ContractSchema], // Aquí embebemos el array de contratos
}, {
    timestamps: true // Esto añade automáticamente los campos createdAt y updatedAt
});

const Employee = mongoose.model('Employee', EmployeeSchema);

export default Employee;