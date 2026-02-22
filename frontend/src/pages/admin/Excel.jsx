import React, { useEffect, useRef, useState } from "react";
import {
  Trash2,
  Download,
  Eye,
  Filter,
  FileSpreadsheet,
  UploadCloud,
  Clock,
  User,
  Loader,
  File,
} from "lucide-react";
import axiosInstance from "../../api/axios";
import Loading from "../../components/Loading";
import OriginalExcelPreview from "../../components/OriginalExcelPreview";
import SanitizeExcelPreview from "../../components/SanitizeExcelPreview";
import { toast } from "react-toastify";
const Excel = () => {
  const fileRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showSanitizeModal, setShowSanitizeModal] = useState(false);
  const [selectedSanitizeFile, setSelectedSanitizeFile] = useState(null);
  const [iFfileUploadLoading, setFileUploadLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  async function handleFile(e) {
    try {
      const file = e.target.files[0];
      if (!file) return;
      setFileUploadLoading(true);
      const formData = new FormData();
      formData.append("examSheet", file);
      await axiosInstance.post("/admin/upload-exam-sheet", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await getAllUploadedExcels();
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    } finally {
      e.target.value = null;
      setFileUploadLoading(false);
    }
  }

  async function getAllUploadedExcels() {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get("/admin/exam-sheets");
      console.log(response);

      setFiles(response.data.files);
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function readExcelFile(fileName) {
    try {
      console.log("Reading file:", fileName);
      const response = await axiosInstance.post(`/admin/view-excel`, {
        fileName: fileName,
      });
      console.log("File data:", response);
      setSelectedFile(response.data);
      setShowModal(true);
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    }
  }

  async function sanitizeExcelFile(fileName) {
    console.log("Sanitizing file:", fileName);
    try {
      const response = await axiosInstance.post(`/admin/view-excel`, {
        fileName: fileName,
      });
      setSelectedSanitizeFile(response.data);
      setShowSanitizeModal(true);
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    }
  }

  async function deleteExcelFile(fileId) {
    try {
      setDeletingId(fileId);
      await axiosInstance.delete(`/admin/delete-exam-sheet/${fileId}`);
      await getAllUploadedExcels();
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    getAllUploadedExcels();
  }, []);

  if (isLoading) return <Loading />;

  return (
    <div className="flex flex-col h-fit max-h-[calc(100vh-2rem)] w-full max-w-4xl bg-white mt-4 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white shrink-0">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <FileSpreadsheet className="text-indigo-600" size={20} />
            Exam Sheets Repository
          </h2>
        </div>

        <button
          onClick={() => fileRef.current.click()}
          disabled={iFfileUploadLoading}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md
  ${
    iFfileUploadLoading
      ? "bg-indigo-400 cursor-not-allowed"
      : "bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white"
  }`}
        >
          {iFfileUploadLoading ? (
            <>
              <Loader size={20} className="animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <UploadCloud size={18} />
              Upload New Sheet
            </>
          )}

          <input
            type="file"
            ref={fileRef}
            accept=".xlsx, .xls"
            className="hidden"
            onChange={handleFile}
          />
        </button>
      </div>

      <div className="overflow-auto hide-scrollbar">
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>

        <table className="w-full text-left border-collapse min-w-[850px] ">
          <thead className="sticky top-0 bg-white z-10 shadow-sm">
            <tr className="bg-slate-50/80 border-b border-slate-200">
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">
                S. No.
              </th>
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">
                File Name
              </th>
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">
                Uploaded By
              </th>
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">
                Uploaded At
              </th>
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 font-medium">
            {files.map((file, index) => (
              <tr
                key={index}
                className="hover:bg-slate-50/80 transition-all group"
              >
                <td className="px-6 py-4 text-xs text-slate-400">
                  {index + 1}
                </td>

                <td className="px-6 py-4">
                  <div
                    className="text-sm font-bold text-slate-700 truncate max-w-[220px]"
                    title={file.name}
                  >
                    {file.name}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="font-semibold">{file.uploadedBy}</span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                    {file.uploadedAt}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => readExcelFile(file.storedName)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      title="View Raw Data"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      onClick={() => sanitizeExcelFile(file.storedName)}
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                      title="Sanitize Data"
                    >
                      <Filter size={18} />
                    </button>

                    <button
                      onClick={() => deleteExcelFile(file.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      title="Delete File"
                    >
                      {deletingId === file.id ? (
                        <Loader size={18} className="animate-spin" />
                      ) : (
                        <Trash2 size={18} />
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {files.length === 0 && !isLoading && (
          <div className="py-24 text-center text-slate-400 italic font-medium bg-slate-50/30">
            <FileSpreadsheet size={40} className="mx-auto mb-3 opacity-20" />
            No excel sheets uploaded yet.
          </div>
        )}
      </div>

      {showModal && (
        <OriginalExcelPreview
          file={selectedFile}
          onClose={() => setShowModal(false)}
        />
      )}

      {showSanitizeModal && (
        <SanitizeExcelPreview
          records={selectedSanitizeFile}
          onClose={() => setShowSanitizeModal(false)}
        />
      )}
    </div>
  );
};

export default Excel;
