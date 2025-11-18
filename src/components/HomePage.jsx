import React, { useEffect, useState } from 'react';
import { ChevronRight, Zap, Shield, TrendingUp, Sparkles, ArrowRight, CheckCircle2, Star } from 'lucide-react';

const ModernHomePage = ({ setCurrentPage }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [countUp, setCountUp] = useState({ images: 0, accuracy: 0, diseases: 0, farmers: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    // Animated counter
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    
    const targets = { images: 10000, accuracy: 95, diseases: 50, farmers: 5000 };
    let step = 0;
    
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCountUp({
        images: Math.floor(targets.images * progress),
        accuracy: Math.floor(targets.accuracy * progress),
        diseases: Math.floor(targets.diseases * progress),
        farmers: Math.floor(targets.farmers * progress)
      });
      
      if (step >= steps) clearInterval(timer);
    }, interval);
    
    return () => clearInterval(timer);
  }, []);

  const features = [
    { 
      icon: Zap, 
      title: 'Lightning Fast', 
      description: 'Get AI-powered results in under 3 seconds with our optimized neural networks', 
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'bg-gradient-to-br from-yellow-50 to-orange-50'
    },
    { 
      icon: Shield, 
      title: 'Medical Grade Accuracy', 
      description: 'Validated by agricultural experts with 95%+ accuracy across 50+ diseases', 
      color: 'from-green-400 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50'
    },
    { 
      icon: TrendingUp, 
      title: 'Boost Your Yield', 
      description: 'Early detection prevents 80% of crop losses, maximizing your harvest potential', 
      color: 'from-blue-400 to-indigo-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50'
    }
  ];

  const benefits = [
    'Save up to 40% on pesticide costs',
    'Reduce crop loss by early detection',
    'Get expert treatment recommendations',
    'Access 24/7 AI-powered diagnosis',
    'Track disease patterns over time',
    'Join 5000+ successful farmers'
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section with Animated Background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-8 border border-green-200">
              <Sparkles className="text-green-600" size={18} />
              <span className="text-sm font-semibold text-gray-700">Trusted by 5,000+ Farmers Worldwide</span>
              <Star className="text-yellow-500" size={16} fill="currentColor" />
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              Protect Your Crops with
              <span className="block mt-2 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent animate-gradient">
                Next-Gen AI Technology
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Experience the future of agriculture with our award-winning AI that detects crop diseases 
              <span className="font-semibold text-green-600"> in seconds</span>, helping you save crops and maximize yield.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => setCurrentPage('upload')}
                className="group relative px-8 py-4 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white rounded-2xl font-bold shadow-2xl shadow-green-500/50 hover:shadow-green-500/70 transition-all duration-500 transform hover:scale-105"
              >
                <span className="flex items-center space-x-2">
                  <span>Start Free Analysis</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
              
              <button 
                onClick={() => setCurrentPage('about')}
                className="group px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-700 rounded-2xl font-bold border-2 border-gray-300 hover:border-green-500 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="flex items-center space-x-2">
                  <span>Watch Demo</span>
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span>Free forever</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span>Instant results</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section with Modern Cards */}
      <div className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Farmers Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cutting-edge technology meets practical agriculture solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                style={{ animationDelay: `${idx * 150}ms` }}
                className={`group relative p-8 rounded-3xl ${feature.bgColor} border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              >
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`}></div>
                
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <feature.icon className="text-white" size={32} />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                
                {/* Hover arrow */}
                <div className="mt-6 flex items-center text-gray-700 font-semibold opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                  <span>Learn more</span>
                  <ArrowRight size={18} className="ml-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section with Counter Animation */}
      <div className="py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl md:text-6xl font-extrabold mb-2">
                {countUp.images >= 10000 ? '10K+' : countUp.images.toLocaleString()}
              </div>
              <div className="text-green-100 text-lg font-medium">Images Analyzed</div>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl md:text-6xl font-extrabold mb-2">{countUp.accuracy}%</div>
              <div className="text-green-100 text-lg font-medium">Accuracy Rate</div>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl md:text-6xl font-extrabold mb-2">{countUp.diseases}+</div>
              <div className="text-green-100 text-lg font-medium">Disease Types</div>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-5xl md:text-6xl font-extrabold mb-2">
                {countUp.farmers >= 5000 ? '5K+' : countUp.farmers.toLocaleString()}
              </div>
              <div className="text-green-100 text-lg font-medium">Happy Farmers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Everything You Need to Succeed
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Join thousands of farmers who are already using AI to protect their crops and increase profits.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <div 
                    key={idx}
                    style={{ animationDelay: `${idx * 100}ms` }}
                    className="flex items-center space-x-3 animate-fade-in-right"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="text-white" size={16} />
                    </div>
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setCurrentPage('upload')}
                className="mt-10 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-bold shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Start Your Free Analysis
              </button>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 shadow-2xl">
                <div className="aspect-square bg-gradient-to-br from-green-200 to-emerald-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🌱</div>
                    <p className="text-2xl font-bold text-gray-800">Your Crops</p>
                    <p className="text-gray-600">Protected by AI</p>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-xl animate-bounce-slow">
                <span className="text-4xl">⚡</span>
              </div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-400 rounded-full flex items-center justify-center shadow-xl animate-bounce-slow animation-delay-2000">
                <span className="text-4xl">🛡️</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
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
        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .animate-fade-in-right {
          animation: fade-in-right 0.6s ease-out forwards;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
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
        .bg-pos-0 {
          background-position: 0% 50%;
        }
        .bg-pos-100 {
          background-position: 100% 50%;
        }
      `}</style>
    </div>
  );
};

export default ModernHomePage;