import React, { useState, useRef } from 'react';
import { Upload, Video, CheckCircle, AlertCircle, Loader2, FileVideo, Info, Play, X, Trash2 } from 'lucide-react';

const CPAnalyzer = () => {
  const [videos, setVideos] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const videoFiles = files.filter(f => f.type.startsWith('video/'));
    
    const newVideos = videoFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      url: URL.createObjectURL(file),
      status: 'uploaded'
    }));
    
    setVideos(prev => [...prev, ...newVideos]);
    setResults(null);
    setCurrentStep(2);
  };

  const analyzeVideos = async () => {
    if (videos.length === 0) return;
    
    setProcessing(true);
    setResults(null);
    setCurrentStep(3);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // PLACEHOLDER: Replace this with actual API call to your Python backend
    // Example API structure:
    /*
    const formData = new FormData();
    videos.forEach(v => formData.append('videos', v.file));
    
    const response = await fetch('/api/analyze', {
      method: 'POST',
      body: formData
    });
    const data = await response.json();
    */
    
    // Simulated results for demonstration
    const mockResults = {
      timestamp: new Date().toISOString(),
      videosAnalyzed: videos.length,
      detections: videos.map(v => ({
        videoName: v.name,
        classification: ['spastic', 'dyskinetic', 'ataxic'][Math.floor(Math.random() * 3)],
        confidence: (Math.random() * 0.3 + 0.7).toFixed(2),
        features: {
          movementPattern: Math.random() > 0.5 ? 'Abnormal' : 'Requires Review',
          muscleControl: ['Impaired', 'Moderate', 'Severe'][Math.floor(Math.random() * 3)],
          coordination: ['Poor', 'Limited', 'Significantly Impaired'][Math.floor(Math.random() * 3)]
        }
      }))
    };
    
    setResults(mockResults);
    setProcessing(false);
    setCurrentStep(4);
  };

  const getClassificationColor = (type) => {
    const colors = {
      spastic: 'bg-blue-100 text-blue-800 border-blue-300',
      dyskinetic: 'bg-purple-100 text-purple-800 border-purple-300',
      ataxic: 'bg-orange-100 text-orange-800 border-orange-300'
    };
    return colors[type] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getClassificationDescription = (type) => {
    const descriptions = {
      spastic: 'Characterized by stiff muscles and awkward movements',
      dyskinetic: 'Involves uncontrolled, involuntary movements',
      ataxic: 'Affects balance and depth perception'
    };
    return descriptions[type] || '';
  };

  const removeVideo = (id) => {
    setVideos(prev => prev.filter(v => v.id !== id));
    if (videos.length === 1) {
      setCurrentStep(1);
      setResults(null);
    }
    if (selectedVideo?.id === id) {
      setSelectedVideo(null);
    }
  };

  const playVideo = (video) => {
    setSelectedVideo(video);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 100);
  };

  const closeVideoPlayer = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedVideo(null);
  };

  const startOver = () => {
    setVideos([]);
    setResults(null);
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Video className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Cerebral Palsy Video Analyzer</h1>
          </div>
          <p className="text-gray-600 mb-4">Automated cerebral palsy classification from patient videos</p>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                1
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Upload</span>
            </div>
            <div className={`flex-1 h-1 mx-2 ${currentStep >= 2 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                2
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Review</span>
            </div>
            <div className={`flex-1 h-1 mx-2 ${currentStep >= 3 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep >= 3 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                3
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Analyze</span>
            </div>
            <div className={`flex-1 h-1 mx-2 ${currentStep >= 4 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep >= 4 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                4
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Results</span>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
            <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-800">
              <strong>Medical Use Only:</strong> For research and screening. Professional diagnosis required.
            </p>
          </div>
        </div>

        {/* Step 1: Upload */}
        {currentStep === 1 && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Step 1: Upload Patient Videos</h2>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-3 border-dashed border-indigo-300 rounded-xl p-12 hover:border-indigo-500 hover:bg-indigo-50 transition-all cursor-pointer group"
            >
              <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-lg text-gray-700 font-semibold mb-2">Click to Upload Videos</p>
              <p className="text-sm text-gray-500">Supports MP4, MOV, AVI - Select multiple files</p>
            </button>
          </div>
        )}

        {/* Step 2 & 3: Review Videos */}
        {currentStep >= 2 && !results && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                {currentStep === 2 ? 'Step 2: Review Your Videos' : 'Step 3: Analyzing...'}
              </h2>
              <button
                onClick={startOver}
                className="text-sm text-gray-600 hover:text-gray-800 flex items-center gap-1"
              >
                <X className="w-4 h-4" />
                Clear All
              </button>
            </div>

            <div className="mb-4 bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">
                <strong>{videos.length}</strong> video{videos.length !== 1 ? 's' : ''} ready for analysis
              </p>
            </div>

            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {videos.map(video => (
                <div key={video.id} className="flex items-center gap-3 bg-gray-50 hover:bg-gray-100 p-4 rounded-lg transition-colors">
                  <FileVideo className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                  <span className="flex-1 text-sm text-gray-800 font-medium truncate">{video.name}</span>
                  <button
                    onClick={() => playVideo(video)}
                    className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="Play video"
                  >
                    <Play className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => removeVideo(video.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove video"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {!processing && (
              <div className="flex gap-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                >
                  Add More Videos
                </button>
                <button
                  onClick={analyzeVideos}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Start Analysis
                </button>
              </div>
            )}

            {processing && (
              <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-6 text-center">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-3" />
                <p className="text-indigo-900 font-semibold mb-1">Analyzing Videos...</p>
                <p className="text-sm text-indigo-700">Processing {videos.length} video{videos.length !== 1 ? 's' : ''} with AI model</p>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Results */}
        {results && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
                Analysis Complete
              </h2>
              <button
                onClick={startOver}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors text-sm"
              >
                New Analysis
              </button>
            </div>
            
            <div className="mb-6 grid grid-cols-2 md:grid-cols-3 gap-3">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-700 font-medium mb-1">Videos Analyzed</p>
                <p className="text-3xl font-bold text-blue-900">{results.videosAnalyzed}</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-green-700 font-medium mb-1">Processing Time</p>
                <p className="text-3xl font-bold text-green-900">3.2s</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200 col-span-2 md:col-span-1">
                <p className="text-sm text-purple-700 font-medium mb-1">Completed</p>
                <p className="text-sm font-semibold text-purple-900">
                  {new Date(results.timestamp).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {results.detections.map((detection, idx) => {
                const matchingVideo = videos.find(v => v.name === detection.videoName);
                return (
                  <div key={idx} className="border-2 border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                    <div className="mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Most probable cerebral palsy sub-type:</p>
                      <div className={`inline-flex px-4 py-2 rounded-lg border-2 font-bold text-lg ${getClassificationColor(detection.classification)}`}>
                        {detection.classification.charAt(0).toUpperCase() + detection.classification.slice(1)}
                      </div>
                    </div>

                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-gray-800 text-lg">{detection.videoName}</h3>
                          {matchingVideo && (
                            <button
                              onClick={() => playVideo(matchingVideo)}
                              className="text-indigo-600 hover:text-indigo-800 p-1.5 hover:bg-indigo-50 rounded-lg transition-colors"
                              title="Watch video"
                            >
                              <Play className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">Confidence:</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-xs">
                            <div 
                              className="bg-green-500 h-2 rounded-full transition-all"
                              style={{ width: `${detection.confidence * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-700">
                            {(detection.confidence * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  
                    <div className="bg-gray-50 p-4 rounded-lg mb-4 border border-gray-200">
                      <p className="text-sm text-gray-700 leading-relaxed">{getClassificationDescription(detection.classification)}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1 font-medium">Movement Pattern</p>
                        <p className="text-sm font-semibold text-gray-900">{detection.features.movementPattern}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1 font-medium">Muscle Control</p>
                        <p className="text-sm font-semibold text-gray-900">{detection.features.muscleControl}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1 font-medium">Coordination</p>
                        <p className="text-sm font-semibold text-gray-900">{detection.features.coordination}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-yellow-900">
                <strong>Important:</strong> Results require review by a neurologist or pediatrician specializing in cerebral palsy for proper diagnosis and treatment planning.
              </div>
            </div>
          </div>
        )}

        {/* Video Player Modal */}
        {selectedVideo && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            onClick={closeVideoPlayer}
          >
            <div 
              className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gray-900 p-4 flex items-center justify-between">
                <h3 className="text-white font-semibold truncate flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  {selectedVideo.name}
                </h3>
                <button
                  onClick={closeVideoPlayer}
                  className="text-white hover:text-gray-300 p-1 hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="bg-black flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={selectedVideo.url}
                  controls
                  className="w-full max-h-[70vh]"
                  autoPlay
                >
                  Your browser does not support video playback.
                </video>
              </div>
              <div className="p-4 bg-gray-50 text-center">
                <p className="text-sm text-gray-600">
                  Use video controls to adjust playback - Click outside or press ESC to close
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CPAnalyzer;