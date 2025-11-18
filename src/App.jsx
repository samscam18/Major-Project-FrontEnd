import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import UploadPage from './components/UploadPage';
import DetectionPage from './components/DetectionPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [detectionResult, setDetectionResult] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
      {currentPage === 'upload' && (
        <UploadPage 
          setUploadedImage={setUploadedImage}
          setDetectionResult={setDetectionResult}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentPage === 'detection' && (
        <DetectionPage 
          uploadedImage={uploadedImage}
          detectionResult={detectionResult}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
    </div>
  );
}

export default App;