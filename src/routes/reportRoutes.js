// src/routes/reportRoutes.js
import express from 'express';
import { generatePdfReport, generateXlsxReport } from '../controllers/reportController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// Todas las rutas de reportes estarán protegidas
router.use(protect);

router.get('/employee/:id/pdf', generatePdfReport);
router.get('/employee/:id/xlsx', generateXlsxReport);

export default router;