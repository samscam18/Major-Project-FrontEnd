import React, { useState, useEffect } from 'react';
import { CheckCircle, Brain, Cpu, Cloud, Target, Users, Award, TrendingUp } from 'lucide-react';

const ModernAboutPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    'Real-time disease detection using AI',
    'Support for 50+ crop disease types',
    'Detailed treatment recommendations',
    'Prevention and best practice guidelines',
    'Mobile-responsive design',
    'Fast and accurate analysis',
    '24/7 availability worldwide',
    'Free forever for all farmers'
  ];

  const technologies = [
    { 
      icon: Brain, 
      title: 'Deep Learning', 
      description: 'Advanced CNN architectures with 95%+ accuracy',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      icon: Cpu, 
      title: 'Image Processing', 
      description: 'Optimized algorithms for crop analysis',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: Cloud, 
      title: 'Cloud Computing', 
      description: 'Fast and scalable infrastructure',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const milestones = [
    { icon: Users, number: '5,000+', label: 'Farmers Helped' },
    { icon: Award, number: '95%', label: 'Accuracy Rate' },
    { icon: TrendingUp, number: '50+', label: 'Disease Types' },
    { icon: Target, number: '10K+', label: 'Images Analyzed' }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-green-50 via-emerald-50 to-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            About
            <span className="block mt-2 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              AgriVision Pro
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Empowering farmers worldwide with cutting-edge AI technology for early disease detection and sustainable crop protection
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6 animate-fade-in-left">
            <h2 className="text-4xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              AgriVision Pro is dedicated to revolutionizing agriculture through artificial intelligence. 
              We believe that early disease detection is crucial for food security and sustainable farming practices. 
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our platform combines advanced deep learning models with user-friendly interfaces to make cutting-edge 
              technology accessible to farmers worldwide, from small family farms to large agricultural operations.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              By leveraging computer vision and machine learning, we help farmers identify crop diseases before 
              they spread, reducing crop losses by up to 80% and minimizing the need for excessive pesticide use. 
              Our goal is to contribute to a more sustainable and productive agricultural future.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 shadow-2xl animate-fade-in-right">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h3>
            <ul className="space-y-3">
              {features.map((feature, idx) => (
                <li 
                  key={idx}
                  style={{ animationDelay: `${idx * 50}ms` }}
                  className="flex items-start space-x-3 animate-slide-in"
                >
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technology Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Technology Stack</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built with state-of-the-art AI and cloud technologies for maximum performance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {technologies.map((tech, idx) => (
              <div
                key={idx}
                style={{ animationDelay: `${idx * 150}ms` }}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 animate-fade-in-up"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${tech.color} mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <tech.icon className="text-white" size={32} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">{tech.title}</h4>
                <p className="text-gray-600 leading-relaxed">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones Section */}
        <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-3xl p-12 shadow-2xl mb-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {milestones.map((milestone, idx) => (
              <div 
                key={idx}
                style={{ animationDelay: `${idx * 100}ms` }}
                className="text-center transform hover:scale-110 transition-all duration-300 animate-fade-in"
              >
                <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                  <milestone.icon className="text-white" size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  {milestone.number}
                </div>
                <div className="text-green-100 font-medium">{milestone.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Vision Section */}
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-12 shadow-xl border border-gray-200">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              We envision a future where every farmer, regardless of location or resources, has access to 
              world-class agricultural technology. By democratizing AI-powered crop health monitoring, 
              we're helping build a more sustainable and food-secure world.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Join us in our mission to protect crops, preserve livelihoods, and feed the growing global population 
              through innovation and technology.
            </p>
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
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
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
        .animate-slide-in {
          animation: slide-in 0.6s ease-out forwards;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default ModernAboutPage;