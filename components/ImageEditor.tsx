
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      setCapturing(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Camera access denied.");
      setCapturing(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setImage(dataUrl);
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCapturing(false);
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = image.split(',')[1];
      const mimeType = image.split(',')[0].split(':')[1].split(';')[0];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            setImage(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
            setPrompt('');
            break;
          }
        }
      }
    } catch (error) {
      console.error("AI Editing Error:", error);
      alert("Transformation failed. Try a different prompt.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-studio" className="py-32 px-6 bg-white overflow-hidden border-t border-foudre-green/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-heading text-xs text-foudre-pink uppercase tracking-[0.4em] block mb-4">CREATIVE INTELLIGENCE LAB</span>
          <h2 className="font-body text-6xl md:text-8xl text-foudre-green uppercase leading-none tracking-tighter">
            THE NANO <span className="text-foudre-pink italic">BANANA</span> EDIT
          </h2>
          <p className="font-text text-xl text-foudre-green/60 mt-6 max-w-2xl mx-auto">
            Experience our vision in real-time. Upload an image and use our AI to transform your content instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Preview Area */}
          <div className="relative group">
            <div className="aspect-square md:aspect-auto md:h-[600px] rounded-[2.5rem] bg-[#f8f8f8] overflow-hidden shadow-2xl border-2 border-foudre-green/5 flex items-center justify-center relative">
              {capturing ? (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              ) : image ? (
                <img src={image} alt="Workspace" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-12">
                  <div className="w-24 h-24 bg-foudre-green/5 rounded-full flex items-center justify-center mx-auto mb-8">
                    <svg className="w-12 h-12 text-foudre-green/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-heading text-foudre-green/30 uppercase tracking-[0.2em] text-sm">Source Image Required</p>
                </div>
              )}
              
              {loading && (
                <div className="absolute inset-0 bg-foudre-green/80 backdrop-blur-md flex flex-col items-center justify-center text-white z-20">
                  <div className="w-20 h-20 border-4 border-foudre-pink border-t-transparent rounded-full animate-spin mb-8"></div>
                  <p className="font-heading uppercase tracking-[0.3em] text-sm">ELECTRIFYING ASSETS...</p>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-4 mt-8">
              {!capturing ? (
                <>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-foudre-green text-white px-8 py-4 rounded-full font-heading text-xs uppercase tracking-widest hover:bg-foudre-pink transition-all shadow-xl"
                  >
                    UPLOAD
                  </button>
                  <button 
                    onClick={startCamera}
                    className="bg-white border-2 border-foudre-green text-foudre-green px-8 py-4 rounded-full font-heading text-xs uppercase tracking-widest hover:bg-foudre-green hover:text-white transition-all shadow-xl"
                  >
                    LIVE CAMERA
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={capturePhoto}
                    className="bg-foudre-pink text-white px-12 py-4 rounded-full font-heading text-xs uppercase tracking-widest hover:bg-foudre-green transition-all shadow-xl animate-pulse"
                  >
                    SNAP
                  </button>
                  <button 
                    onClick={stopCamera}
                    className="bg-gray-100 text-gray-500 px-8 py-4 rounded-full font-heading text-xs uppercase tracking-widest hover:bg-gray-200 transition-all"
                  >
                    EXIT
                  </button>
                </>
              )}
            </div>
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Prompt Area */}
          <div className="bg-foudre-light-pink/10 rounded-[2.5rem] p-12 flex flex-col h-full">
            <div className="flex-1">
              <label className="font-heading text-xs text-foudre-green uppercase tracking-widest mb-6 block opacity-50">Transformation Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Add a vintage neon filter', 'Make it look like a rainy evening', 'Change the background to a minimalist studio'..."
                className="w-full bg-white border border-foudre-green/10 rounded-3xl px-8 py-6 font-text text-xl focus:outline-none focus:border-foudre-pink transition-all placeholder:text-foudre-green/10 min-h-[250px] resize-none shadow-inner"
              />
            </div>

            <div className="mt-12 space-y-8">
              <div className="bg-white/50 p-6 rounded-2xl border border-foudre-green/5">
                <p className="font-text text-sm text-foudre-green/60 leading-relaxed italic">
                  Tip: Be specific about colors, mood, and lighting for the best results with Gemini.
                </p>
              </div>
              
              <button
                disabled={!image || !prompt || loading}
                onClick={handleEdit}
                className={`w-full py-8 rounded-full font-heading text-2xl uppercase tracking-[0.2em] transition-all duration-700 shadow-2xl ${
                  !image || !prompt || loading
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-foudre-pink text-white hover:bg-foudre-green hover:-translate-y-2"
                }`}
              >
                {loading ? "PROCESSING..." : "TRANSFORM"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageEditor;
