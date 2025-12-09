// src/utils/pdfGenerator.js
import jsPDF from "jspdf";

export const generarComprobante = (turno) => {
  // 1. Crear documento (Orientación vertical, unidad mm, formato A4)
  const doc = new jsPDF("p", "mm", "a4");

  // Colores de tu marca
  const verdePrincipal = "#00d3a6";
  const grisTexto = "#333333";
  const grisClaro = "#777777";

  // --- ENCABEZADO ---
  doc.setFillColor(verdePrincipal);
  doc.rect(0, 0, 210, 40, "F"); // Rectángulo verde superior

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("COMPROBANTE DE TURNO", 105, 20, null, null, "center");
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("TurnosMedicos - Sistema de Salud", 105, 30, null, null, "center");

  // --- ID DEL TURNO ---
  doc.setTextColor(grisClaro);
  doc.setFontSize(10);
  doc.text(`ID de referencia: ${turno.id}`, 20, 50);
  doc.text(`Fecha de emisión: ${new Date().toLocaleDateString()}`, 190, 50, null, null, "right");

  // --- LÍNEA SEPARADORA ---
  doc.setDrawColor(200, 200, 200);
  doc.line(20, 55, 190, 55);

  // --- DATOS DEL TURNO (Cuerpo Principal) ---
  let y = 70; // Posición vertical inicial

  // Título Sección
  doc.setFontSize(14);
  doc.setTextColor(verdePrincipal);
  doc.setFont("helvetica", "bold");
  doc.text("DETALLES DE LA CITA", 20, y);
  
  y += 15;

  // Función auxiliar para filas de datos
  const agregarFila = (label, valor) => {
    doc.setFontSize(12);
    doc.setTextColor(grisClaro);
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y);

    doc.setTextColor(grisTexto);
    doc.setFont("helvetica", "normal");
    doc.text(valor, 80, y);
    y += 10;
  };

  agregarFila("Profesional:", turno.medico.nombre);
  agregarFila("Especialidad:", turno.medico.especialidad.toUpperCase());
  agregarFila("Matrícula:", turno.medico.matricula);
  
  y += 5; // Espacio extra
  
  // RESALTAR EL HORARIO
  doc.setFillColor(240, 255, 250); // Fondo muy clarito
  doc.rect(20, y-5, 170, 20, "F");
  doc.setFontSize(16);
  doc.setTextColor(verdePrincipal);
  doc.setFont("helvetica", "bold");
  doc.text("HORARIO:", 30, y+8);
  doc.setTextColor(grisTexto);
  doc.text(`${turno.horario} hs`, 80, y+8);
  
  y += 25;

  // --- DATOS DEL PACIENTE ---
  doc.setFontSize(14);
  doc.setTextColor(verdePrincipal);
  doc.setFont("helvetica", "bold");
  doc.text("DATOS DEL PACIENTE", 20, y);
  
  y += 15;

  agregarFila("Nombre:", turno.paciente.nombre);
  agregarFila("Email:", turno.paciente.email);

  // --- PIE DE PÁGINA ---
  y = 250;
  doc.setDrawColor(verdePrincipal);
  doc.setLineWidth(1);
  doc.line(20, y, 190, y);

  doc.setFontSize(10);
  doc.setTextColor(grisClaro);
  doc.setFont("helvetica", "italic");
  doc.text("Por favor, preséntese 10 minutos antes del horario indicado.", 105, y + 10, null, null, "center");
  doc.text("Si no puede asistir, recuerde cancelar su turno desde el panel.", 105, y + 15, null, null, "center");

  // 2. Guardar el PDF
  doc.save(`Turno_${turno.medico.nombre}_${turno.horario}.pdf`);
};
