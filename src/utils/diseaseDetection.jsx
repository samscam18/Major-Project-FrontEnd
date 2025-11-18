export const simulateDetection = (image) => {
    const diseases = [
      { 
        name: 'Late Blight', 
        confidence: 94, 
        severity: 'High', 
        description: 'A serious fungal disease affecting leaves and stems causing dark brown spots and white mold growth in humid conditions.',
        treatment: 'Apply copper-based fungicides immediately, remove and destroy infected plant parts, improve air circulation around plants, and avoid overhead watering.',
        prevention: 'Use resistant varieties, maintain proper plant spacing (24-36 inches), apply preventive fungicide sprays during wet weather, and practice crop rotation with non-susceptible crops.'
      },
      { 
        name: 'Early Blight', 
        confidence: 87, 
        severity: 'Medium', 
        description: 'Fungal disease causing concentric ring patterns and dark spots on older leaves, gradually moving up the plant.',
        treatment: 'Use fungicides containing chlorothalonil or copper compounds, remove affected leaves promptly, and ensure adequate plant nutrition.',
        prevention: 'Implement crop rotation (3-4 year cycle), proper spacing for air circulation, mulching to prevent soil splash, and regular monitoring of lower leaves.'
      },
      { 
        name: 'Powdery Mildew', 
        confidence: 91, 
        severity: 'Medium', 
        description: 'White powdery coating on leaves and stems caused by fungal infection, typically in warm, dry conditions with high humidity.',
        treatment: 'Apply sulfur-based fungicides or neem oil spray weekly, prune infected areas, and increase air circulation.',
        prevention: 'Ensure good air circulation, avoid excess nitrogen fertilizer, water at soil level rather than overhead, and plant in sunny locations.'
      },
      { 
        name: 'Septoria Leaf Spot', 
        confidence: 89, 
        severity: 'Medium', 
        description: 'Fungal disease causing small circular spots with gray centers and dark borders on lower leaves.',
        treatment: 'Apply fungicides containing chlorothalonil, remove infected leaves, and avoid working with wet plants.',
        prevention: 'Use disease-free seeds, maintain plant spacing, mulch to reduce soil splash, and practice crop rotation.'
      },
      { 
        name: 'Bacterial Spot', 
        confidence: 85, 
        severity: 'High', 
        description: 'Bacterial infection causing small brown spots with yellow halos on leaves, stems, and fruit.',
        treatment: 'Apply copper-based bactericides, remove severely infected plants, and sanitize tools between uses.',
        prevention: 'Use certified disease-free seeds, avoid overhead irrigation, maintain proper spacing, and practice crop rotation.'
      },
      { 
        name: 'Healthy', 
        confidence: 96, 
        severity: 'None', 
        description: 'No disease detected - plant appears healthy with vibrant green color and no visible symptoms of infection.',
        treatment: 'Continue regular care and monitoring. Maintain consistent watering and fertilization schedule.',
        prevention: 'Maintain good agricultural practices including proper spacing, adequate nutrition, regular monitoring for early disease signs, and prompt removal of any diseased plant material.'
      }
    ];
    
    return diseases[Math.floor(Math.random() * diseases.length)];
  };