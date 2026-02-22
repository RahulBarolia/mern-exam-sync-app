import jsPDF from "jspdf";
import dayjs from "dayjs";
import PptxGenJS from "pptxgenjs";
export function buildDateMap(exams) {
  const map = {};

  exams.forEach((exam) => {
    exam.examDate.forEach((d) => {
      const date = d.date;

      if (!map[date]) {
        map[date] = [];
      }

      map[date].push({
        examBody: exam.examinationBody,
        status: d.status,
        totalCandidates: exam.totalCandidates,
        shifts: exam.noOfShifts,
        responsible: exam.personResponsible,
        saleOrder: exam.saleOrder,
      });
    });
  });

  return map;
}

export const generateCalendarPPT = (dateMap, currentMonth) => {
  const pptx = new PptxGenJS();
  const monthName = dayjs(currentMonth).format("MMMM YYYY");

  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: "F1F5F9" };

  titleSlide.addText("EXAM EXECUTION ROADMAP", {
    x: 0,
    y: 1.8,
    w: "100%",
    align: "center",
    fontSize: 44,
    bold: true,
    color: "1E293B",
    fontFace: "Arial",
  });

  titleSlide.addText(monthName, {
    x: 0,
    y: 2.6,
    w: "100%",
    align: "center",
    fontSize: 24,
    color: "64748B",
    italic: true,
  });

  const dates = Object.keys(dateMap)
    .filter((date) => dayjs(date).format("MMMM YYYY") === monthName)
    .sort();

  dates.forEach((date) => {
    const exams = dateMap[date];
    const slide = pptx.addSlide();

    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: "100%",
      h: 0.8,
      fill: { color: "1E293B" },
    });

    slide.addText(dayjs(date).format("DD MMMM YYYY (dddd)"), {
      x: 0.5,
      y: 0.4,
      fontSize: 22,
      bold: true,
      color: "FFFFFF",
    });

    const tableHeader = [
      {
        text: "Exam Body",
        options: {
          fill: "334155",
          color: "FFFFFF",
          bold: true,
          align: "center",
        },
      },
      {
        text: "Candidates",
        options: {
          fill: "334155",
          color: "FFFFFF",
          bold: true,
          align: "center",
        },
      },
      {
        text: "Shifts",
        options: {
          fill: "334155",
          color: "FFFFFF",
          bold: true,
          align: "center",
        },
      },
      {
        text: "Person Responsible",
        options: {
          fill: "334155",
          color: "FFFFFF",
          bold: true,
          align: "center",
        },
      },
      {
        text: "Status",
        options: {
          fill: "334155",
          color: "FFFFFF",
          bold: true,
          align: "center",
        },
      },
    ];

    const tableRows = [tableHeader];

    exams.forEach((ex, idx) => {
      let statusColor = "64748B";
      if (ex.status?.toLowerCase() === "completed") statusColor = "059669";
      if (ex.status?.toLowerCase() === "pending") statusColor = "D97706";

      tableRows.push([
        { text: ex.examBody, options: { fontFace: "Arial" } },
        {
          text: Number(ex.totalCandidates).toLocaleString(),
          options: { align: "center", fontFace: "Arial" },
        },
        {
          text: String(ex.shifts),
          options: { align: "center", fontFace: "Arial" },
        },
        {
          text: ex.responsible || "N/A",
          options: { align: "center", fontFace: "Arial" },
        },
        {
          text: ex.status || "-",
          options: {
            color: statusColor,
            bold: true,
            align: "center",
            fontFace: "Arial",
          },
        },
      ]);
    });

    slide.addTable(tableRows, {
      x: 0.5,
      y: 1.2,
      w: 9.0,
      colW: [2.5, 1.5, 1.0, 2.5, 1.5],
      border: { pt: 0.5, color: "E2E8F0" },
      fill: { color: "F8FAFC" },
      fontSize: 12,
      autoPage: true,
      newTab: false,
      valign: "middle",
    });
  });

  pptx.writeFile({
    fileName: `Exam_Schedule_${monthName.replace(" ", "_")}.pptx`,
  });
};

function drawHeader(pdf, monthStart, pageWidth, margin) {
  let y = margin;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(15);
  pdf.text(
    `Upcoming Exams to be held in – ${monthStart.format("MMMM YYYY")}`,
    pageWidth / 2,
    y,
    { align: "center" },
  );

  y += 16;

  pdf.setFontSize(10);
  const cols = 7;
  const cellWidth = (pageWidth - margin * 2) / cols;

  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day, i) => {
    const x = margin + i * cellWidth + cellWidth / 2;
    pdf.text(day, x, y, { align: "center" });
  });

  return y + 8;
}

export function generateCalendarPDF(exams, monthDate, mode = "download") {
  const pdf = new jsPDF("landscape", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const margin = 12;
  const cols = 7;
  const lineHeight = 4;
  const cellPadding = 2;

  const monthStart = dayjs(monthDate).startOf("month");
  const startDay = monthStart.day();
  const daysInMonth = monthStart.daysInMonth();

  let cursorY = drawHeader(pdf, monthStart, pageWidth, margin);

  const cellWidth = (pageWidth - margin * 2) / cols;
  let day = 1;

  while (day <= daysInMonth) {
    const rowDays = [];
    const rowHeights = [];

    for (let c = 0; c < cols; c++) {
      if ((day === 1 && c < startDay) || day > daysInMonth) {
        rowDays.push(null);
        rowHeights.push(10);
      } else {
        const dateStr = monthStart.date(day).format("YYYY-MM-DD");
        const examsForDate = exams[dateStr] || [];

        let height = 10;

        examsForDate.forEach((ex) => {
          const text = `${ex.examinationBody}, ${ex.noOfShifts}, ${ex.totalCandidates}`;
          const wrapped = pdf.splitTextToSize(
            text,
            cellWidth - cellPadding * 2,
          );
          height += wrapped.length * lineHeight;
        });

        rowDays.push(day);
        rowHeights.push(height);
        day++;
      }
    }

    const maxRowHeight = Math.max(...rowHeights);

    if (cursorY + maxRowHeight > pageHeight - margin) {
      pdf.addPage();
      cursorY = drawHeader(pdf, monthStart, pageWidth, margin);
    }

    for (let c = 0; c < cols; c++) {
      const x = margin + c * cellWidth;
      let y = cursorY;

      pdf.rect(x, y, cellWidth, maxRowHeight);

      const currentDay = rowDays[c];
      if (!currentDay) continue;

      const dateStr = monthStart.date(currentDay).format("YYYY-MM-DD");
      const examsForDate = exams[dateStr] || [];

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.text(String(currentDay), x + cellPadding, y + 6);

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(6);

      let textY = y + 10;

      examsForDate.forEach((ex) => {
        const text = `${ex.examBody}, ${ex.shifts}, ${ex.totalCandidates}`;
        const wrapped = pdf.splitTextToSize(text, cellWidth - cellPadding * 2);

        wrapped.forEach((line) => {
          if (textY + lineHeight > pageHeight - margin) {
            pdf.addPage();
            cursorY = drawHeader(pdf, monthStart, pageWidth, margin);

            pdf.rect(x, cursorY, cellWidth, maxRowHeight);
            textY = cursorY + 10;
          }

          pdf.text(line, x + cellPadding, textY);
          textY += lineHeight;
        });
      });
    }

    cursorY += maxRowHeight;
  }

  const fileName = `exam-calendar-${monthStart.format("MM-YYYY")}.pdf`;

  if (mode === "preview") {
    return pdf.output("bloburl");
  } else {
    pdf.save(fileName);
  }
}
