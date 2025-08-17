import { useEffect, useState } from "react";

export default function Timer() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setCount(0);
    setIsRunning(false);
  };

  return (
    <div className="h-screen mx-auto flex justify-center items-center">
      <div className="bg-gray-200 p-25 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">Timer: {count}s</h2>
        <div className="flex space-x-4 items-center justify-center">
          <button
            onClick={handleStart}
            className="bg-green-500 text-white rounded-md shadow hover:bg-green-600 px-4 py-2"
          >
            Start
          </button>
          <button
            onClick={handleStop}
            className="bg-red-500 text-white rounded-md shadow hover:bg-red-600 px-4 py-2"
          >
            Stop
          </button>
          <button
            onClick={handleReset}
            className="bg-blue-500 text-white rounded-md shadow hover:bg-blue-600 px-4 py-2"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
