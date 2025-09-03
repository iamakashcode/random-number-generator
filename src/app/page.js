"use client";
import { useState } from "react";

export default function Home() {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [results, setResults] = useState([]);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    const minNum = parseInt(min, 10);
    const maxNum = parseInt(max, 10);
    const qty = parseInt(quantity, 10);

    if (
      isNaN(minNum) ||
      isNaN(maxNum) ||
      isNaN(qty) ||
      minNum > maxNum ||
      qty < 1 ||
      qty > 100
    ) {
      setToast("Please enter valid numbers.");
      setTimeout(() => setToast(""), 2000);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const nums = [];
      for (let i = 0; i < qty; i++) {
        nums.push(
          Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum
        );
      }
      setResults(nums);
      setLoading(false);
    }, 300);
  };

  const handleCopy = async () => {
    if (results.length === 0) return;
    await navigator.clipboard.writeText(results.join(", "));
    setToast("Copied to clipboard!");
    setTimeout(() => setToast(""), 2000);
  };

  const handleClear = () => {
    setResults([]);
    setToast("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 flex flex-col items-center justify-start py-8 md:pt-12 px-2">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 tracking-tight text-center drop-shadow-sm">
          Random Number Generator
        </h1>
      </header>

      {/* Card Container */}
      <section className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col gap-6">
        {/* Inputs */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">
                Minimum
              </label>
              <input
                type="number"
                className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none px-3 py-2 text-gray-800 transition"
                value={min}
                onChange={(e) => setMin(e.target.value)}
                placeholder="e.g. 1"
                min="0"
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">
                Maximum
              </label>
              <input
                type="number"
                className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none px-3 py-2 text-gray-800 transition"
                value={max}
                onChange={(e) => setMax(e.target.value)}
                placeholder="e.g. 100"
                min="0"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Quantity
            </label>
            <input
              type="number"
              className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none px-3 py-2 text-gray-800 transition"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="1"
              max="100"
              placeholder="e.g. 1"
            />
            <span className="text-xs text-gray-400 mt-1 block">
              (Max 100 numbers)
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-3">
          <button
            onClick={handleGenerate}
            className={`flex-1 bg-blue-600 text-white font-semibold py-2 rounded-lg shadow transition-all duration-150 hover:bg-blue-700 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
          <button
            onClick={handleClear}
            className="flex-1 bg-gray-100 text-gray-700 font-semibold py-2 rounded-lg shadow transition-all duration-150 hover:bg-gray-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-200"
            type="button"
          >
            Clear Results
          </button>
        </div>

        {/* Results */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Result{results.length !== 1 ? "s" : ""}
          </label>
          <div
            className={`min-h-[48px] bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-lg font-mono text-blue-700 flex items-center transition shadow-inner ${
              results.length === 0 ? "text-gray-400" : ""
            }`}
          >
            {results.length === 0 ? (
              <span>No numbers generated yet.</span>
            ) : (
              <span>{results.join(", ")}</span>
            )}
          </div>
          <div className="flex justify-end mt-2">
            <button
              onClick={handleCopy}
              className={`flex items-center gap-2 bg-blue-50 text-blue-700 font-medium px-4 py-1.5 rounded-lg shadow-sm transition-all duration-150 hover:bg-blue-100 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-200 ${
                results.length === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={results.length === 0}
              type="button"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <rect
                  x="9"
                  y="9"
                  width="13"
                  height="13"
                  rx="2"
                  ry="2"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <rect
                  x="3"
                  y="3"
                  width="13"
                  height="13"
                  rx="2"
                  ry="2"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
              Copy
            </button>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg text-base font-medium z-50 animate-fade-in">
          {toast}
        </div>
      )}

      {/* Animation for toast */}
      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s;
        }
      `}</style>
    </main>
  );
}
