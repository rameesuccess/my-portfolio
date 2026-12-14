import { useEffect, useState } from "react";
import { Download, X, Check } from "lucide-react";
import { downloadCVFile } from "../utils/cvDownload";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = async () => {
    if (downloading) return;

    setDownloading(true);

    try {
      await downloadCVFile();
      setDownloadSuccess(true);

      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (error) {
      console.error("CV download failed:", error);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5">
      {/* Background */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
        className="relative z-10 flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0d1322] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-5">
          <div>
            <h2
              id="cv-modal-title"
              className="text-sm font-bold text-white sm:text-base"
            >
              Remedan Usleyman — CV
            </h2>

            <p className="text-xs text-slate-400">
              Computer Science Student · Haramaya University
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Download Button */}
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-400 disabled:opacity-50"
            >
              {downloadSuccess ? (
                <>
                  <Check size={16} />
                  Downloaded
                </>
              ) : (
                <>
                  <Download size={16} />
                  {downloading ? "Downloading..." : "Download CV"}
                </>
              )}
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X size={19} />
            </button>
          </div>
        </div>

        {/* PDF Preview */}
        <div className="flex-1 overflow-hidden bg-[#080c15]">
          <iframe
            src={`${import.meta.env.BASE_URL}Remedan_Usleyman_CV.pdf#toolbar=0&navpanes=0`}
            title="Remedan Usleyman CV"
            className="h-full min-h-[70vh] w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
