import React, { useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import dayjs from "dayjs";
import { generateCalendarPPT, generateCalendarPDF } from "../utils/helper";
import { X } from "lucide-react";

const Calendar = ({ dateMap, onClose }) => {
  const calendarRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const downloadPDF = () => {
    const api = calendarRef.current.getApi();
    const currentMonth = api.getDate();
    generateCalendarPDF(dateMap, currentMonth);
  };

  const downloadPPT = () => {
    const api = calendarRef.current.getApi();
    const currentMonth = api.getDate();
    generateCalendarPPT(dateMap, currentMonth);
  };

  const previewPDF = () => {
    const api = calendarRef.current.getApi();
    const currentMonth = api.getDate();
    const url = generateCalendarPDF(dateMap, currentMonth, "preview");
    setPreviewUrl(url);
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white w-[90vw] h-[90vh] rounded-2xl shadow-2xl border border-slate-200 flex flex-col relative">
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 z-[110] bg-slate-100 hover:bg-red-100 hover:text-red-600 p-2 rounded-full transition-all shadow-md"
        >
          <X size={20} />
        </button>

        {/* Added 'hide-scrollbar' class here */}
        <div className="flex-1 p-6 overflow-y-auto hide-scrollbar">
          <style>{`
            /* Hide scrollbar for Chrome, Safari and Opera */
            .hide-scrollbar::-webkit-scrollbar,
            .fc-scroller::-webkit-scrollbar {
              display: none !important;
            }

            /* Hide scrollbar for IE, Edge and Firefox */
            .hide-scrollbar,
            .fc-scroller {
              -ms-overflow-style: none !important;
              scrollbar-width: none !important;
            }

            .fc-daygrid-day-frame {
              min-height: 80px !important;
              height: auto !important;
            }

            /* Ensure table fits perfectly */
            .fc-scrollgrid {
              border: none !important;
            }
          `}</style>

          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin]}
            initialView="dayGridMonth"
            height="100%"
            contentHeight="auto"
            dayHeaderClassNames="text-slate-500 font-bold uppercase text-[11px] py-3"
            dayCellClassNames="hover:bg-slate-50 transition-colors border-slate-100"
            customButtons={{
              downloadPdf: { text: "Download PDF", click: downloadPDF },
              previewPdf: { text: "Preview PDF", click: previewPDF },
              downloadPpt: { text: "Download PPT", click: downloadPPT },
            }}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "previewPdf downloadPdf downloadPpt",
            }}
            dayCellDidMount={(info) => {
              const date = dayjs(info.date).format("YYYY-MM-DD");
              const data = dateMap[date];
              if (!data) return;

              const old = info.el.querySelector(".data-dots");
              if (old) old.remove();

              const dotWrap = document.createElement("div");
              dotWrap.className =
                "data-dots flex flex-wrap justify-center gap-1 mt-6 px-1";

              data.forEach(() => {
                const dot = document.createElement("span");
                dot.className = "w-2 h-2 rounded-full bg-indigo-500 shadow-sm";
                dotWrap.appendChild(dot);
              });

              info.el.appendChild(dotWrap);

              let tooltip;
              info.el.onmouseenter = (e) => {
                tooltip = document.createElement("div");
                tooltip.className =
                  "fixed z-[999] bg-white border border-slate-200 rounded-xl shadow-2xl text-[11px] text-slate-700 min-w-[300px] overflow-hidden";
                tooltip.innerHTML = `
                  <div class="px-3 py-2 bg-slate-800 text-white font-bold flex justify-between">
                    <span>${dayjs(date).format("DD MMMM YYYY")}</span>
                    <span>${data.length} Exams</span>
                  </div>
                  <div class="max-h-[300px] overflow-y-auto p-2">
                     <table class="w-full text-left">
                        <thead class="bg-slate-50 text-slate-500 italic">
                          <tr><th class="p-1">Exam Body</th><th class="p-1">Shifts</th><th class="p-1 text-right">Cand.</th></tr>
                        </thead>
                        <tbody>
                          ${data.map((ex) => `<tr class="border-b border-slate-50"><td class="p-1 font-medium">${ex.examBody}</td><td class="p-1">${ex.shifts}</td><td class="p-1 text-right">${ex.totalCandidates}</td></tr>`).join("")}
                        </tbody>
                     </table>
                  </div>
                `;
                document.body.appendChild(tooltip);
                const moveTooltip = (ev) => {
                  let x = ev.clientX + 15;
                  let y = ev.clientY + 15;
                  const rect = tooltip.getBoundingClientRect();
                  if (x + rect.width > window.innerWidth)
                    x = ev.clientX - rect.width - 15;
                  if (y + rect.height > window.innerHeight)
                    y = ev.clientY - rect.height - 15;
                  tooltip.style.left = `${x}px`;
                  tooltip.style.top = `${y}px`;
                };
                info.el.onmousemove = moveTooltip;
              };
              info.el.onmouseleave = () => {
                tooltip?.remove();
                info.el.onmousemove = null;
              };
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Calendar;
