
import React, { useState, useCallback, useRef } from 'react';
import { Upload, CheckCircle, AlertCircle, Image as ImageIcon, X, Sparkles, Zap } from 'lucide-react';

const ModernUploadPage = ({ setUploadedImage, setDetectionResult, setCurrentPage }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showUploadSuccess, setShowUploadSuccess] = useState(false);
  const [localImage, setLocalImage] = useState(null);
  const [error, setError] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef(null);

  const simulateDetection = (image) => {
    const diseases = [
      { 
        name: 'Late Blight', 
        confidence: 94, 
        severity: 'High', 
        description: 'A serious fungal disease affecting leaves and stems',
        treatment: 'Apply copper-based fungicides, remove infected parts, improve air circulation',
        prevention: 'Use resistant varieties, avoid overhead watering, maintain plant spacing'
      },
      { 
        name: 'Early Blight', 
        confidence: 87, 
        severity: 'Medium', 
        description: 'Fungal disease causing dark spots on older leaves',
        treatment: 'Use fungicides containing chlorothalonil, remove affected leaves',
        prevention: 'Crop rotation, proper spacing, mulching'
      },
      { 
        name: 'Healthy', 
        confidence: 96, 
        severity: 'None', 
        description: 'No disease detected - plant appears healthy',
        treatment: 'Continue regular care and monitoring',
        prevention: 'Maintain good agricultural practices'
      }
    ];
    
    return diseases[Math.floor(Math.random() * diseases.length)];
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileUpload = (file) => {
    setError('');
    
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPG, PNG, WEBP)');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadstart = () => setUploadProgress(0);
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        setUploadProgress((e.loaded / e.total) * 100);
      }
    };
    reader.onload = (e) => {
      const imageData = e.target.result;
      setLocalImage(imageData);
      setUploadedImage(imageData);
      setUploadProgress(100);
      setShowUploadSuccess(true);
      
      // Simulate AI analysis
      setIsAnalyzing(true);
      setTimeout(() => {
        const result = simulateDetection(imageData);
        setDetectionResult(result);
        setIsAnalyzing(false);
        setShowUploadSuccess(false);
      }, 2000);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setLocalImage(null);
    setUploadedImage(null);
    setUploadProgress(0);
    setError('');
    setIsAnalyzing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-6 border border-green-200">
            <Sparkles className="text-green-600" size={18} />
            <span className="text-sm font-semibold text-gray-700">AI-Powered Analysis</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
            Upload Your
            <span className="block mt-2 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Crop Image
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get instant AI-powered disease detection with treatment recommendations in seconds
          </p>
        </div>

        {!localImage ? (
          /* Upload Zone */
          <div className="animate-fade-in-up">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative border-4 border-dashed rounded-3xl p-12 md:p-16 text-center transition-all duration-300 bg-white/70 backdrop-blur-sm ${
                isDragging 
                  ? 'border-green-500 bg-green-50/80 scale-105 shadow-2xl shadow-green-500/30' 
                  : 'border-gray-300 hover:border-green-400 shadow-xl'
              }`}
            >
              {/* Decorative corner elements */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-green-500 rounded-tl-xl"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-green-500 rounded-tr-xl"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-green-500 rounded-bl-xl"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-green-500 rounded-br-xl"></div>

              <div className={`transform transition-all duration-300 ${isDragging ? 'scale-110' : 'scale-100'}`}>
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full blur-xl opacity-50"></div>
                  <div className="relative bg-gradient-to-r from-green-600 to-emerald-500 p-6 rounded-full">
                    <Upload className="text-white" size={48} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {isDragging ? 'Drop it here!' : 'Drag & Drop Your Image'}
                </h3>
                <p className="text-gray-600 mb-6 text-lg">or click to browse from your device</p>
                
                <label className="group relative inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-bold cursor-pointer shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <ImageIcon size={24} className="relative z-10" />
                  <span className="relative z-10">Browse Files</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
                  />
                </label>

                <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                    <CheckCircle className="text-green-600" size={16} />
                    <span>JPG, PNG, WEBP</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                    <CheckCircle className="text-green-600" size={16} />
                    <span>Max 10MB</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                    <Zap className="text-yellow-500" size={16} />
                    <span>Instant Results</span>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl flex items-center space-x-3 animate-shake">
                <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
                <span className="text-red-800 font-medium">{error}</span>
              </div>
            )}
          </div>
        ) : (
          /* Image Preview and Progress */
          <div className="space-y-6 animate-fade-in-up">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-200">
              {/* Image with overlay */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={localImage} 
                  alt="Uploaded crop" 
                  className="w-full h-auto"
                />
                
                {/* Remove button */}
                {!isAnalyzing && (
                  <button
                    onClick={handleRemoveImage}
                    className="absolute top-4 right-4 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
                  >
                    <X size={20} />
                  </button>
                )}

                {/* Analyzing overlay */}
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="relative inline-block mb-4">
                        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <Sparkles className="absolute inset-0 m-auto text-white animate-pulse" size={32} />
                      </div>
                      <p className="text-white text-xl font-bold">Analyzing with AI...</p>
                      <p className="text-white/80 text-sm mt-2">This will only take a moment</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Progress bar */}
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="mt-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span className="font-medium">Uploading...</span>
                    <span className="font-bold">{Math.round(uploadProgress)}%</span>
                  </div>
                  <div className="relative bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-500 to-green-600 bg-size-200 animate-shimmer transition-all duration-300 rounded-full"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Success message */}
              {showUploadSuccess && !isAnalyzing && (
                <div className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-2xl flex items-center space-x-3 animate-bounce-in">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="text-green-800 font-bold">Upload Successful!</p>
                    <p className="text-green-600 text-sm">Starting AI analysis...</p>
                  </div>
                </div>
              )}

              {/* View Results button */}
              {!isAnalyzing && uploadProgress === 100 && (
                <button
                  onClick={() => setCurrentPage('detection')}
                  className="mt-6 w-full px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-bold shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>View Detection Results</span>
                  <CheckCircle size={20} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 animate-fade-in">
          {[
            { icon: '📸', title: 'Clear Photo', desc: 'Ensure good lighting and focus' },
            { icon: '🌿', title: 'Close-up', desc: 'Capture affected areas clearly' },
            { icon: '⚡', title: 'Quick Results', desc: 'Get analysis in 2-3 seconds' }
          ].map((tip, idx) => (
            <div 
              key={idx}
              style={{ animationDelay: `${idx * 100}ms` }}
              className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-200"
            >
              <div className="text-4xl mb-3">{tip.icon}</div>
              <h4 className="font-bold text-gray-900 mb-1">{tip.title}</h4>
              <p className="text-gray-600 text-sm">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        @keyframes bounce-in {
          0% { transform: scale(0.8); opacity: 0; }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        .animate-shake {
          animation: shake 0.5s ease-out;
        }
        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out;
        }
        .animate-shimmer {
          animation: shimmer 2s linear infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .bg-size-200 {
          background-size: 200% 200%;
        }
      `}</style>
    </div>
  );
};

export default ModernUploadPage;