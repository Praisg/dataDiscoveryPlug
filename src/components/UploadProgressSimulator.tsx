import { useEffect, useRef, useState } from 'react';

const UploadProgressSimulator = () => {
  const [progressPercent, setProgressPercent] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const clearExistingInterval = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startUpload = () => {
    if (isUploading) return;
    setIsUploading(true);
    setProgressPercent(0);

    clearExistingInterval();
    intervalRef.current = window.setInterval(() => {
      setProgressPercent((previous) => {
        const randomChunk = Math.random() * 15 + 5; // 5-20%
        const next = Math.min(100, previous + randomChunk);
        if (next >= 100) {
          clearExistingInterval();
          setIsUploading(false);
        }
        return next;
      });
    }, 300);
  };

  const resetUpload = () => {
    clearExistingInterval();
    setIsUploading(false);
    setProgressPercent(0);
  };

  useEffect(() => {
    return () => {
      clearExistingInterval();
    };
  }, []);

  return (
    <div className="p-6 bg-white/90 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6">File Upload Simulator</h2>

      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="text-center mb-6">
        <span className="text-3xl font-bold text-blue-600">{Math.round(progressPercent)}%</span>
        <div className="text-sm text-gray-600 mt-2">
          {isUploading && '📤 Uploading file...'}
          {!isUploading && progressPercent === 0 && '📁 Ready to upload'}
          {!isUploading && progressPercent > 0 && progressPercent < 100 && '⏸️ Upload paused'}
          {!isUploading && progressPercent === 100 && '✅ Upload complete!'}
        </div>
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={startUpload}
          disabled={isUploading || progressPercent === 100}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isUploading ? 'Uploading...' : 'Start Upload'}
        </button>
        <button
          onClick={resetUpload}
          disabled={isUploading}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default UploadProgressSimulator;

