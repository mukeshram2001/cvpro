import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Loader2, FileText, X, Briefcase, Sparkles, CheckCircle } from 'lucide-react';
import { extractTextFromFile } from '@/lib/parsers';
import ModernCard from './ui/ModernCard';
import ModernButton from './ui/ModernButton';
import { Textarea } from './ui/textarea';

interface InputSectionProps {
  onAnalyze: (resumeText: string, jobDescText: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescText, setJobDescText] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setFileName(file.name);
      setParseError(null);
      try {
        const text = await extractTextFromFile(file);
        setResumeText(text);
      } catch (error: any) {
        setParseError(error.toString());
        setFileName(null);
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
  });
  
  const handleClearResume = () => {
    setResumeText('');
    setFileName(null);
    setParseError(null);
  }

  const isReadyToAnalyze = resumeText.trim() && jobDescText.trim();

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full">
          <Sparkles className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-700">AI-Powered Analysis</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Optimize Your Resume with <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">AI Precision</span>
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
          Get instant feedback on your resume's compatibility and build a version optimized for any job description.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <ModernCard variant="floating" className="p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Your Resume</h2>
              <p className="text-sm sm:text-base text-gray-500">Upload or paste your current resume</p>
            </div>
          </div>

          {fileName ? (
            <div className="relative flex items-center p-3 sm:p-4 border border-green-200 rounded-xl bg-green-50 mb-4">
              <CheckCircle className="h-5 w-5 mr-3 text-green-600 flex-shrink-0"/>
              <span className="truncate font-medium text-green-800 flex-1 text-sm sm:text-base">{fileName}</span>
              <button 
                onClick={handleClearResume} 
                className="ml-2 p-1 rounded-full text-gray-400 hover:bg-red-100 hover:text-red-600 transition-colors"
              >
                <X className="h-4 w-4"/>
              </button>
            </div>
          ) : (
            <div {...getRootProps()} className={`relative p-6 sm:p-8 text-center border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 group mb-4 ${isDragActive ? 'border-blue-400 bg-blue-50 scale-105' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'}`}>
              <input {...getInputProps()} />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              <UploadCloud className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-gray-400 group-hover:text-blue-600 transition-colors duration-300 mb-4"/>
              <p className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Drop your resume here</p>
              <p className="text-xs sm:text-sm text-gray-500">Supports PDF, DOCX, and TXT files</p>
            </div>
          )}

          <Textarea
            placeholder="Or paste your resume content here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="min-h-[150px] sm:min-h-[200px] bg-gray-50 border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded-xl resize-none text-sm sm:text-base"
          />
          {parseError && <p className="text-sm text-red-600 mt-2">{parseError}</p>}
        </ModernCard>

        <ModernCard variant="floating" className="p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
              <Briefcase className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Job Description</h2>
              <p className="text-sm sm:text-base text-gray-500">Paste the target job posting</p>
            </div>
          </div>
          <Textarea
            placeholder="Paste the complete job description here..."
            value={jobDescText}
            onChange={(e) => setJobDescText(e.target.value)}
            className="min-h-[230px] sm:min-h-[280px] bg-gray-50 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 rounded-xl resize-none text-sm sm:text-base"
          />
        </ModernCard>
      </div>

      <div className="text-center">
        <div className="flex justify-center">
          <ModernButton
            size="lg"
            variant="glow"
            onClick={() => onAnalyze(resumeText, jobDescText)}
            disabled={isLoading || !isReadyToAnalyze}
            loading={isLoading}
            className="sm:w-auto w-full"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Analyze Resume Match
          </ModernButton>
        </div>
        
        {!isReadyToAnalyze && (
          <p className="text-gray-500 mt-4 text-sm sm:text-base">Please provide both your resume and job description to continue</p>
        )}
      </div>
    </div>
  );
};

export default InputSection;
