// src/routes/employeeRoutes.js
import express from 'express';
import {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
    searchEmployees, // <-- 1. IMPORTAR la nueva función
} from '../controllers/employeeController.js'; // Importaremos esto en el siguiente paso
import protect from '../middleware/authMiddleware.js'; // <-- 1. IMPORTAR MIDDLEWARE

const router = express.Router();

// 2. APLICAR EL MIDDLEWARE A TODAS LAS RUTAS DE ESTE ARCHIVO
router.use(protect);


// Rutas para el CRUD de Empleados
router.post('/', createEmployee);       // CREAR un nuevo empleado
router.get('/', getAllEmployees);       // LEER todos los empleados
router.get('/search', searchEmployees); // <-- 2. AÑADIR la nueva ruta para buscar empleados
router.get('/:id', getEmployeeById);    // LEER un solo empleado por su ID
router.put('/:id', updateEmployee);       // ACTUALIZAR un empleado por su ID
router.delete('/:id', deleteEmployee); // BORRAR un empleado por su ID

export default router;