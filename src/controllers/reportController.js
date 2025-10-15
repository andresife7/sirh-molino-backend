// src/controllers/reportController.js
import Employee from '../models/Employee.js';
import PDFDocument from 'pdfkit';
import ExcelJS from 'exceljs';

// @desc    Generar reporte PDF de contratos de un empleado
// @route   GET /api/reports/employee/:id/pdf
export const generatePdfReport = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }

        const doc = new PDFDocument({ margin: 50 });

        // Definir el nombre del archivo para la descarga
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=reporte_${employee.nro_documento}.pdf`);

        // "Pipe" el contenido del PDF directamente a la respuesta
        doc.pipe(res);

        // --- Contenido del PDF ---
        doc.fontSize(18).text(`Reporte de Contratos - ${employee.nombre} ${employee.apellido}`, { align: 'center' });
        doc.fontSize(12).text(`Documento: ${employee.nro_documento}`);
        doc.moveDown(2);

        // Crear la tabla de contratos
        doc.fontSize(14).text('Historial de Contratos', { underline: true });
        doc.moveDown();

        employee.contratos.forEach((contract, index) => {
            doc.fontSize(12).text(`Contrato #${index + 1}`);
            doc.text(`   - Fecha de Inicio: ${new Date(contract.fecha_inicio).toLocaleDateString()}`);
            doc.text(`   - Fecha de Fin: ${new Date(contract.fecha_fin).toLocaleDateString()}`);
            doc.text(`   - Valor: $${contract.valor_contrato.toLocaleString('es-CO')}`);
            doc.moveDown();
        });
        // --- Fin del Contenido ---

        doc.end();

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Generar reporte XLSX (Excel) de contratos de un empleado
// @route   GET /api/reports/employee/:id/xlsx
export const generateXlsxReport = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet(`Contratos ${employee.nombre}`);

        // Definir las columnas
        worksheet.columns = [
            { header: 'Fecha de Inicio', key: 'fecha_inicio', width: 20 },
            { header: 'Fecha de Fin', key: 'fecha_fin', width: 20 },
            { header: 'Valor del Contrato', key: 'valor_contrato', width: 25 },
        ];

        // Formato de la cabecera
        worksheet.getRow(1).font = { bold: true };
        worksheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDDDDDD' } };


        // Añadir los datos de los contratos
        employee.contratos.forEach(contract => {
            worksheet.addRow({
                fecha_inicio: new Date(contract.fecha_inicio),
                fecha_fin: new Date(contract.fecha_fin),
                valor_contrato: contract.valor_contrato,
            });
        });

        // Formato de la columna de valor
        worksheet.getColumn('valor_contrato').numFmt = '"$"#,##0.00;[Red]\-"$"#,##0.00';


        // Definir el nombre del archivo para la descarga
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', `attachment; filename=reporte_${employee.nro_documento}.xlsx`);

        // Escribir el libro de trabajo en la respuesta
        await workbook.xlsx.write(res);
        res.end();

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};