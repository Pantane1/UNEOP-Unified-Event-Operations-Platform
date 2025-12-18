
import React, { useState, useEffect, useRef } from 'react';
import { Camera, Scan, CheckCircle2, XCircle, RefreshCcw, User } from 'lucide-react';

const CheckInScanner: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [lastScan, setLastScan] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleScanner = () => {
    if (scanning) {
      setScanning(false);
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    } else {
      setScanning(true);
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.error("Camera access denied", err);
          setScanning(false);
        });
    }
  };

  const simulateScan = () => {
    setLastScan({
      name: 'John Doe',
      ticket: 'VIP Access - #8291',
      event: 'Global Tech Summit 2024',
      status: 'success'
    });
    setTimeout(() => setLastScan(null), 5000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Event Check-In</h2>
          <p className="text-slate-500">Scan QR codes to admit attendees.</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Live Sync
        </div>
      </div>

      <div className="relative aspect-video bg-slate-900 rounded-3xl overflow-hidden border-4 border-slate-200 shadow-2xl flex items-center justify-center">
        {scanning ? (
           <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 pointer-events-none border-[40px] border-slate-900/40">
                <div className="w-full h-full relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-indigo-400 rounded-2xl animate-pulse shadow-[0_0_20px_rgba(99,102,241,0.5)]">
                        <div className="absolute top-1/2 w-full h-0.5 bg-indigo-400 animate-[scan_2s_infinite]" />
                    </div>
                </div>
            </div>
           </>
        ) : (
          <div className="text-center p-8">
            <div className="bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="w-10 h-10 text-slate-500" />
            </div>
            <p className="text-slate-400 mb-6">Camera is currently disabled</p>
            <button 
              onClick={toggleScanner}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/30"
            >
              Start Scanner
            </button>
          </div>
        )}

        {lastScan && (
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white animate-[bounceIn_0.5s_ease-out]">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-100 p-2 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-500 font-medium">Verified Attendee</p>
                <p className="font-bold text-slate-900">{lastScan.name}</p>
                <p className="text-xs text-indigo-600 font-semibold uppercase">{lastScan.ticket}</p>
              </div>
              <button onClick={() => setLastScan(null)} className="p-2 hover:bg-slate-100 rounded-lg">
                <XCircle className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-sm font-semibold text-slate-500 uppercase mb-4">Manual Entry</h4>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Enter Ticket ID..." 
              className="flex-1 px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <button className="px-4 py-2 bg-slate-900 text-white rounded-xl font-medium">Admit</button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center gap-2">
          <p className="text-slate-500 text-sm font-medium">Recent Sessions</p>
          <div className="flex -space-x-2">
            {[1,2,3,4].map(i => (
              <img key={i} src={`https://picsum.photos/seed/${i+10}/50/50`} className="w-8 h-8 rounded-full border-2 border-white" alt="" />
            ))}
            <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">+12</div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button 
          onClick={simulateScan}
          className="text-slate-400 hover:text-indigo-600 text-sm font-medium flex items-center gap-2 mx-auto"
        >
          <RefreshCcw className="w-4 h-4" />
          Test Scan Simulation
        </button>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        @keyframes bounceIn {
          0% { transform: scale(0.9); opacity: 0; }
          60% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default CheckInScanner;
