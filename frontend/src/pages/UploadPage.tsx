import React, { useState, useRef, useEffect } from 'react';
import { 
  UploadCloud, FileText, CheckCircle2, AlertCircle, 
  Trash2, ArrowRight, Sparkles, Briefcase, FileCode2,
  RefreshCw, Layers
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { api } from '../services/api';

interface UploadPageProps {
  setActivePage: (page: string) => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({ setActivePage }) => {
  const { 
    fileName, setFileName, 
    setResumeContent, setRawText, 
    targetJob, setTargetJob,
    runAnalysis, isAnalyzing,
    loadSampleResume
  } = useResume();

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState('');
  const [samples, setSamples] = useState<any[]>([]);
  const [loadingSamples, setLoadingSamples] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function fetchSamples() {
      setLoadingSamples(true);
      try {
        const data = await api.getSamples();
        setSamples(data);
      } catch (err) {
        console.warn('Could not load samples', err);
      } finally {
        setLoadingSamples(false);
      }
    }
    fetchSamples();
  }, []);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndProcessFile = async (file: File) => {
    setUploadError('');
    const validExtensions = ['.pdf', '.docx'];
    const isDoc = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
    if (!isDoc) {
      setUploadError('Unsupported file type. Please upload a PDF or DOCX file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File exceeds 5 MB limit. Please upload a smaller file.');
      return;
    }

    setSelectedFile(file);
    setFileName(file.name);

    try {
      const res = await api.uploadResume(file, targetJob);
      setResumeContent(res.content);
      setRawText(res.raw_text);
    } catch (err: any) {
      setUploadError(err.message || 'Error processing resume file.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStartAnalysis = async () => {
    try {
      await runAnalysis();
      setActivePage('analysis');
    } catch (err: any) {
      setUploadError(err.message || 'Analysis failed. Please check inputs.');
    }
  };

  const handlePickSample = (sample: any) => {
    loadSampleResume(sample);
    setSelectedFile(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-100">
          <UploadCloud className="w-4 h-4" /> Step 1: Upload & Provide Target Role
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
          Upload Your Resume
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          Upload your existing PDF or DOCX file (up to 5 MB) or test instantly with a pre-configured sample profile.
        </p>
      </div>

      {/* Main Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
        
        {/* Upload Zone */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Resume Document (PDF or DOCX, max 5 MB)
          </label>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          {!fileName && !selectedFile ? (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer ${
                dragActive 
                  ? 'border-sky-500 bg-sky-50/60 scale-[1.01]' 
                  : 'border-slate-300 hover:border-sky-400 hover:bg-slate-50/80 bg-slate-50/40'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4 shadow-xs">
                <UploadCloud className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-base mb-1">
                Drag and drop your resume file here
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Supports PDF and DOCX formats up to 5 MB
              </p>
              <button
                type="button"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-xs transition-colors"
              >
                Browse Files
              </button>
            </div>
          ) : (
            <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{fileName || selectedFile?.name}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Ready for AI Analysis
                    </span>
                    {selectedFile && <span>• {(selectedFile.size / 1024).toFixed(1)} KB</span>}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 text-xs font-semibold text-sky-700 bg-white border border-sky-200 rounded-lg hover:bg-sky-50 transition-colors"
                >
                  Replace File
                </button>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  title="Remove file"
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {uploadError && (
            <div className="flex items-center gap-2 mt-2 text-rose-600 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{uploadError}</span>
            </div>
          )}
        </div>

        {/* 1-Click Sample Resumes Option */}
        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Or Test Instantly with a Pre-built Sample Resume
            </span>
            <span className="text-[10px] text-slate-500">1-Click Load</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handlePickSample(s)}
                className="p-3 text-left bg-white border border-slate-200 rounded-xl hover:border-sky-400 hover:shadow-xs transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="font-bold text-slate-900 text-xs group-hover:text-sky-600 transition-colors">
                    {s.title}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1 leading-snug line-clamp-2">
                    {s.description}
                  </div>
                </div>
                <div className="text-[10px] font-bold text-sky-600 mt-2 flex items-center gap-1">
                  <span>Load this profile</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Target Job Description Field */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-sky-600" />
              Target Job Description (Recommended)
            </label>
            <span className="text-[11px] text-slate-500">Used for ATS Keyword Matching</span>
          </div>
          
          <textarea
            rows={4}
            value={targetJob}
            onChange={(e) => setTargetJob(e.target.value)}
            placeholder="Paste the target job description or requirements here (e.g. Junior Software Engineer: Proficiency in Python, React, RESTful microservices, Docker, Git...)"
            className="w-full p-3.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all text-slate-800 leading-relaxed font-sans"
          />

          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="text-[10px] text-slate-600 font-bold self-center">Quick Presets:</span>
            <button
              type="button"
              onClick={() => setTargetJob("Full Stack Software Engineer: Experience with React, TypeScript, Python FastAPI, PostgreSQL, Docker, unit testing, and agile team collaboration.")}
              className="px-2 py-1 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium"
            >
              Full-Stack Role
            </button>
            <button
              type="button"
              onClick={() => setTargetJob("Junior Web Developer: Solid foundations in HTML5, CSS3, JavaScript/TypeScript, React basics, Git version control, and problem solving.")}
              className="px-2 py-1 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium"
            >
              Junior / Fresher Role
            </button>
            <button
              type="button"
              onClick={() => setTargetJob("Data Analyst & Python Developer: SQL data modeling, Python pandas/numpy, visualization dashboards, and metric storytelling.")}
              className="px-2 py-1 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium"
            >
              Data Analyst Role
            </button>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="button"
            disabled={isAnalyzing || !fileName}
            onClick={handleStartAnalysis}
            className="w-full py-4 rounded-2xl font-extrabold text-sm sm:text-base bg-sky-600 text-white hover:bg-sky-700 shadow-lg shadow-sky-600/25 hover:shadow-sky-600/35 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Running AI Resume Diagnostics...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-sky-200" />
                <span>Analyse Resume with AI</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
