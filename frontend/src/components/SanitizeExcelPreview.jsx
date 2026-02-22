import React from "react";
import { X } from "lucide-react";

const SanitizeExcelPreview = ({ records, onClose }) => {
  console.log("records", records);
  return (
    <div className="absolute inset-0 bg-black/70 p-2 flex items-center justify-center z-50">
      <style>
        {`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      <div className="w-[90%] h-[90%] relative mx-auto bg-white p-4 shadow-lg rounded-lg border border-slate-100 flex flex-col">
        <div
          className="absolute -right-5 -top-5 p-2 bg-white shadow-md rounded-full cursor-pointer z-[60]"
          onClick={() => onClose()}
        >
          <X />
        </div>

        <div className="flex-1 overflow-auto hide-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
                <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2">S. No.</div>
                </th>
                <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2">
                    Examination Body
                  </div>
                </th>
                <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Exam Date
                </th>
                <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Total Candidates
                </th>
                <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">
                  Sale Order
                </th>
                <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">
                  No. of Shifts
                </th>
                <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center ">
                  Person Responsible
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {records &&
                records.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-2 text-sm font-medium text-slate-700">
                      {index + 1}
                    </td>
                    <td className="px-6 py-2 text-sm font-medium text-slate-700">
                      {item.examinationBody}
                    </td>
                    <td className="px-6 py-2 text-sm font-medium text-slate-700">
                      {item.examDate && item.examDate.length > 0 ? (
                        <span className="cursor-default">
                          {item.examDate[0].date}

                          {item.examDate.length > 1 && (
                            <span className="ml-1 text-slate-400 font-lightbold">
                              +{item.examDate.length - 1}
                            </span>
                          )}
                        </span>
                      ) : (
                        <span className="text-slate-400 font-normal italic">
                          No dates
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-2 text-sm font-medium text-slate-700">
                      {item.totalCandidates}
                    </td>
                    <td className="px-6 py-2 text-sm font-medium text-slate-700 text-center">
                      {item.saleOrder}
                    </td>
                    <td className="px-6 py-2 text-sm font-medium text-slate-700 text-center">
                      {item.noOfShifts}
                    </td>
                    <td className="px-6 py-2 text-sm font-medium text-slate-700 text-center">
                      {item.personResponsible}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SanitizeExcelPreview;
