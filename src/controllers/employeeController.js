// src/controllers/employeeController.js
import Employee from '../models/Employee.js';

// @desc    Crear un nuevo empleado
// @route   POST /api/employees
export const createEmployee = async (req, res) => {
    try {
        const newEmployee = new Employee(req.body);
        const savedEmployee = await newEmployee.save();
        res.status(201).json(savedEmployee);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtener todos los empleados
// @route   GET /api/employees
export const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Obtener un empleado por ID
// @route   GET /api/employees/:id
export const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) return res.status(404).json({ message: 'Empleado no encontrado' });
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Actualizar un empleado
// @route   PUT /api/employees/:id
export const updateEmployee = async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedEmployee) return res.status(404).json({ message: 'Empleado no encontrado' });
        res.status(200).json(updatedEmployee);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Borrar un empleado
// @route   DELETE /api/employees/:id
export const deleteEmployee = async (req, res) => {
    try {
        const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
        if (!deletedEmployee) return res.status(404).json({ message: 'Empleado no encontrado' });
        res.status(200).json({ message: 'Empleado eliminado exitosamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Buscar empleados por nombre o número de documento
// @route   GET /api/employees/search?q=...
export const searchEmployees = async (req, res) => {
    // Obtenemos el término de búsqueda de la query string (la parte ?q= de la URL)
    const query = req.query.q;

    if (!query) {
        return res.status(400).json({ message: 'Por favor, ingrese un término de búsqueda' });
    }

    try {
        const searchRegex = new RegExp(query, 'i'); // 'i' para búsqueda case-insensitive

        const employees = await Employee.find({
            $or: [
                { nombre: searchRegex },
                { apellido: searchRegex },
                { nro_documento: searchRegex },
            ],
        });

        if (employees.length === 0) {
            return res.status(404).json({ message: 'No se encontraron empleados que coincidan con la búsqueda' });
        }

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};