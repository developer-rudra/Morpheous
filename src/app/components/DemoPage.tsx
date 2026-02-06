"use client";
import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Camera, CameraOff, AlertTriangle, TrendingUp, Users, Eye } from 'lucide-react';

export default function DemoPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [emotion, setEmotion] = useState('Neutral');
  const [attention, setAttention] = useState('Focused');
  const [engagement, setEngagement] = useState(85);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [engagementHistory, setEngagementHistory] = useState<number[]>([85]);

  // Mock AI analysis function
  const analyzeFrame = () => {
    // Simulate AI analysis
    const emotions = ['Happy', 'Neutral', 'Focused', 'Confused', 'Bored'];
    const attentions = ['Focused', 'Writing Notes', 'Distracted'];
    const newEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    const newAttention = attentions[Math.floor(Math.random() * attentions.length)];
    const newEngagement = Math.max(0, Math.min(100, engagement + (Math.random() - 0.5) * 20));

    setEmotion(newEmotion);
    setAttention(newAttention);
    setEngagement(Math.round(newEngagement));

    // Update history
    setEngagementHistory(prev => [...prev.slice(-19), Math.round(newEngagement)]);

    // Check for alerts
    if (newEngagement < 50) {
      setAlerts(prev => [...prev.slice(-2), `Low engagement detected: ${Math.round(newEngagement)}%`]);
    }
  };

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraOn(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraOn(false);
    }
  };

  // Send frames to backend (mock)
  useEffect(() => {
    if (isCameraOn) {
      const interval = setInterval(() => {
        if (videoRef.current && canvasRef.current) {
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
            // Here you would send the canvas data to your FastAPI backend
            // For demo purposes, we'll just analyze locally
            analyzeFrame();
          }
        }
      }, 2000); // Analyze every 2 seconds

      return () => clearInterval(interval);
    }
  }, [isCameraOn]);

  const getEmotionIcon = (emotion: string) => {
    switch (emotion.toLowerCase()) {
      case 'happy': return '😊';
      case 'neutral': return '😐';
      case 'focused': return '🎯';
      case 'confused': return '😕';
      case 'bored': return '😴';
      default: return '😐';
    }
  };

  const getAttentionColor = (attention: string) => {
    switch (attention.toLowerCase()) {
      case 'focused': return 'text-green-600';
      case 'writing notes': return 'text-blue-600';
      case 'distracted': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">AI Engagement Dashboard</h1>
            <button
              onClick={() => window.location.href = '/'}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Camera View */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Live Camera Feed</h2>
                <button
                  onClick={isCameraOn ? stopCamera : startCamera}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    isCameraOn
                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  {isCameraOn ? <CameraOff className="w-5 h-5 inline mr-2" /> : <Camera className="w-5 h-5 inline mr-2" />}
                  {isCameraOn ? 'Stop Camera' : 'Start Camera'}
                </button>
              </div>

              <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <canvas
                  ref={canvasRef}
                  className="hidden"
                  width="640"
                  height="480"
                />
                {!isCameraOn && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Camera is off</p>
                      <p className="text-sm opacity-75">Click "Start Camera" to begin monitoring</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* AI Insights Cards */}
          <div className="space-y-6">
            {/* Emotion Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Emotion</h3>
                <span className="text-2xl">{getEmotionIcon(emotion)}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{emotion}</p>
            </motion.div>

            {/* Attention Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Attention Status</h3>
                <Eye className={`w-6 h-6 ${getAttentionColor(attention)}`} />
              </div>
              <p className={`text-2xl font-bold ${getAttentionColor(attention)}`}>{attention}</p>
            </motion.div>

            {/* Engagement Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Engagement Score</h3>
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex items-center space-x-2">
                <p className="text-3xl font-bold text-blue-600">{engagement}%</p>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="bg-blue-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${engagement}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Engagement Visualization */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Engagement Over Time</h2>
          <div className="h-64 flex items-end space-x-2">
            {engagementHistory.map((value, index) => (
              <motion.div
                key={index}
                className="bg-blue-500 rounded-t"
                initial={{ height: 0 }}
                animate={{ height: `${value * 2.4}px` }}
                transition={{ duration: 0.5 }}
                style={{ width: `${100 / engagementHistory.length}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>Now</span>
            <span>20s ago</span>
          </div>
        </div>

        {/* Alert System */}
        {alerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6"
          >
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600 mr-2" />
              <h2 className="text-xl font-semibold text-red-900">Alerts</h2>
            </div>
            <ul className="space-y-2">
              {alerts.map((alert, index) => (
                <li key={index} className="text-red-800">{alert}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}
