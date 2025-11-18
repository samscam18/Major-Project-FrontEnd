import React, { useState, useEffect } from 'react';
import { Activity, AlertCircle, CheckCircle, Shield, BarChart3, TrendingUp, Download, RefreshCw, Sparkles, Award } from 'lucide-react';

const ModernDetectionPage = ({ uploadedImage, detectionResult, setCurrentPage }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [confidenceProgress, setConfidenceProgress] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    if (detectionResult) {
      // Animate confidence bar
      let progress = 0;
      const target = detectionResult.confidence;
      const interval = setInterval(() => {
        progress += 2;
        if (progress >= target) {
          setConfidenceProgress(target);
          clearInterval(interval);
        } else {
          setConfidenceProgress(progress);
        }
      }, 20);
      
      return () => clearInterval(interval);
    }
  }, [detectionResult]);

  if (!detectionResult) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20 animate-fade-in">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-r from-gray-400 to-gray-300 p-6 rounded-full">
                <Activity className="text-white" size={64} />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">No Detection Results Yet</h2>
            <p className="text-xl text-gray-600 mb-8">Upload an image to get started with AI-powered analysis</p>
            <button
              onClick={() => setCurrentPage('upload')}
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-bold shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Upload Image Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High':
        return {
          bg: 'bg-red-100',
          text: 'text-red-800',
          border: 'border-red-300',
          gradient: 'from-red-500 to-orange-500'
        };
      case 'Medium':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-800',
          border: 'border-yellow-300',
          gradient: 'from-yellow-500 to-orange-500'
        };
      default:
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          border: 'border-green-300',
          gradient: 'from-green-500 to-emerald-500'
        };
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence > 90) return 'from-green-500 to-emerald-500';
    if (confidence > 70) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  const severity = getSeverityColor(detectionResult.severity);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-6 border border-green-200">
            <Award className="text-green-600" size={18} />
            <span className="text-sm font-semibold text-gray-700">AI Analysis Complete</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
            Detection
            <span className="block mt-2 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Results
            </span>
          </h1>
          <p className="text-xl text-gray-600">Comprehensive AI-powered crop health analysis</p>
        </div>

        <div className="space-y-8">
          {/* Main Results Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Image Card */}
            <div className="animate-fade-in-left">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <Sparkles className="text-green-600" size={24} />
                  <span>Analyzed Image</span>
                </h3>
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img 
                    src={uploadedImage} 
                    alt="Analyzed crop" 
                    className="w-full h-auto"
                  />
                  {/* Overlay badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-green-200">
                    <span className="text-sm font-bold text-green-600">✓ Scanned</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Summary */}
            <div className="space-y-6 animate-fade-in-right">
              {/* Detection Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Detection Summary</h3>
                
                {/* Disease Name */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-600 mb-2 block">Detected Condition</label>
                  <div className="flex items-center space-x-3">
                    <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${severity.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <AlertCircle className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-3xl font-extrabold text-gray-900">{detectionResult.name}</p>
                    </div>
                  </div>
                </div>

                {/* Confidence Level */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-medium text-gray-600">Confidence Level</label>
                    <span className="text-2xl font-extrabold text-gray-900">{Math.round(confidenceProgress)}%</span>
                  </div>
                  <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getConfidenceColor(detectionResult.confidence)} rounded-full transition-all duration-1000 shadow-lg`}
                      style={{ width: `${confidenceProgress}%` }}
                    >
                      <div className="absolute inset-0 bg-white/30 animate-shimmer"></div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {detectionResult.confidence > 90 ? 'Excellent accuracy' : detectionResult.confidence > 70 ? 'Good accuracy' : 'Moderate accuracy'}
                  </p>
                </div>

                {/* Severity Badge */}
                <div>
                  <label className="text-sm font-medium text-gray-600 mb-2 block">Severity Level</label>
                  <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold border-2 ${severity.bg} ${severity.text} ${severity.border} shadow-lg`}>
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${severity.gradient} animate-pulse`}></div>
                    <span>{detectionResult.severity}</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-3xl shadow-2xl p-6 text-white">
                <div className="flex items-center space-x-3 mb-4">
                  <BarChart3 size={32} />
                  <h4 className="text-xl font-bold">Analysis Complete</h4>
                </div>
                <p className="text-green-100 leading-relaxed">
                  Our advanced AI model has successfully analyzed your crop image using deep learning algorithms trained on thousands of plant diseases.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                    <div className="text-2xl font-bold">2.3s</div>
                    <div className="text-sm text-green-100">Analysis Time</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-sm text-green-100">Diseases Checked</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Information Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Description */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <AlertCircle className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Description</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{detectionResult.description}</p>
            </div>

            {/* Treatment */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <CheckCircle className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Treatment</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{detectionResult.treatment}</p>
            </div>
          </div>

          {/* Prevention Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Prevention Measures</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">{detectionResult.prevention}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
            <button
              onClick={() => setCurrentPage('upload')}
              className="flex-1 group relative px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-bold shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center justify-center space-x-2">
                <RefreshCw size={20} />
                <span>Analyze Another Image</span>
              </span>
            </button>
            
            <button
              onClick={() => window.print()}
              className="group px-8 py-4 bg-white text-gray-700 rounded-2xl font-bold border-2 border-gray-300 hover:border-green-500 hover:bg-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center justify-center space-x-2">
                <Download size={20} className="group-hover:text-green-600 transition-colors" />
                <span>Download Report</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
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
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-fade-in-left {
          animation: fade-in-left 0.8s ease-out;
        }
        .animate-fade-in-right {
          animation: fade-in-right 0.8s ease-out;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default ModernDetectionPage;