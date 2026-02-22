import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Monitor,
  Table,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import Loading from "../../components/Loading";
import axiosInstance from "../../api/axios";
import Calendar from "../../components/Calendar";
import { buildDateMap } from "../../utils/helper";

const ExamCalendar = () => {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedSanitizeFile, setSelectedSanitizeFile] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  async function getAllUploadedExcels() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/admin/exam-sheets");
      setFiles(response.data.files);
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function sanitizeExcelFile(fileName) {
    try {
      const response = await axiosInstance.post(`/admin/sanitize-excel`, {
        fileName: fileName,
      });
      const data = buildDateMap(response.data);
      setSelectedSanitizeFile(data);
      setShowCalendar(true);
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    }
  }

  useEffect(() => {
    getAllUploadedExcels();
  }, []);

  const getFileDate = (file) => {
    return new Date(file.uploadedAt || file.createdAt);
  };

  const filteredFiles = files.filter((f) => {
    const d = getFileDate(f);
    return d.getFullYear() === selectedYear && d.getMonth() === selectedMonth;
  });

  if (loading) return <Loading />;

  return (
    <>
      <div className="h-screen flex flex-col gap-6 p-6">
        <style>
          {`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}
        </style>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">
              Exam <span className="text-blue-600">Calendar</span>
            </h1>
          </div>

          <div className="flex items-center bg-white shadow-sm rounded-2xl p-2 border border-slate-200">
            <button
              onClick={() => setSelectedYear((prev) => prev - 1)}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              <ChevronLeft size={20} className="text-slate-600" />
            </button>
            <span className="px-8 font-black text-xl text-slate-800 tabular-nums">
              {selectedYear}
            </span>
            <button
              onClick={() => setSelectedYear((prev) => prev + 1)}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              <ChevronRight size={20} className="text-slate-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 p-4 bg-white rounded-3xl shadow-sm border border-slate-100">
          {months.map((month, index) => {
            const monthFiles = files.filter((f) => {
              const d = getFileDate(f);
              return d.getFullYear() === selectedYear && d.getMonth() === index;
            });
            const hasFiles = monthFiles.length > 0;

            return (
              <button
                key={month}
                onClick={() => setSelectedMonth(index)}
                className={`relative h-20 rounded-2xl p-3 border-2 transition-all flex flex-col items-center justify-center group ${
                  selectedMonth === index
                    ? "bg-blue-600 border-blue-600 shadow-xl shadow-blue-100 -translate-y-1"
                    : hasFiles
                      ? "bg-white border-blue-50 hover:border-blue-400"
                      : "bg-slate-50 border-transparent opacity-40 grayscale"
                }`}
              >
                <span
                  className={`text-xs font-black uppercase tracking-widest ${selectedMonth === index ? "text-white" : "text-slate-500"}`}
                >
                  {month}
                </span>

                {hasFiles && (
                  <div
                    className={`mt-2 text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                      selectedMonth === index
                        ? "bg-white/20 text-white"
                        : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
                    }`}
                  >
                    {monthFiles.length}{" "}
                    {monthFiles.length === 1 ? "FILE" : "FILES"}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto hide-scrollbar pb-10">
          {filteredFiles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
              {filteredFiles.map((file, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-4 border border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <FileText size={24} />
                    </div>

                    <div className="flex gap-2">
                      <button
                        className="p-2 rounded-xl text-slate-400 hover:text-purple-600 hover:bg-purple-50 bg-slate-50 transition-all"
                        onClick={() => sanitizeExcelFile(file.storedName)}
                      >
                        <CalendarDays size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-800 truncate leading-none">
                      {file.name}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400 pt-2">
                      <Clock size={12} className="text-blue-500" />
                      {new Date(file.uploadedAt).toLocaleDateString()} •{" "}
                      {file.uploadedBy}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-12 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Table size={40} className="text-slate-200" />
              </div>
              <p className="text-slate-400 text-sm font-semibold italic">
                No exam sheets found for {months[selectedMonth]} {selectedYear}
              </p>
            </div>
          )}
        </div>
      </div>

      {showCalendar && (
        <Calendar
          dateMap={selectedSanitizeFile}
          onClose={() => setShowCalendar(false)}
        />
      )}
    </>
  );
};

export default ExamCalendar;
