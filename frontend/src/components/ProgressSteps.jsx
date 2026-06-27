const ProgressSteps = ({ step1, step2, step3 }) => {
  const steps = [
    { label: "Login", done: step1 },
    { label: "Shipping", done: step2 },
    { label: "Summary", done: step3 },
  ];

  return (
    <div className="flex items-center justify-center py-4 sm:py-6 px-4">
      {steps.map((step, idx) => (
        <div key={step.label} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300
                ${step.done
                  ? "bg-gradient-to-br from-pink-500 to-pink-700 text-white shadow-lg shadow-pink-500/30"
                  : "bg-[#1e1e2a] text-gray-500 border border-[#2a2a3a]"
                }`}
            >
              {step.done ? "✓" : idx + 1}
            </div>
            <span className={`text-xs mt-1.5 font-medium whitespace-nowrap ${step.done ? "text-pink-400" : "text-gray-600"}`}>
              {step.label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div
              className={`h-0.5 w-10 sm:w-20 mx-1.5 sm:mx-2 mb-4 rounded transition-all duration-300
                ${steps[idx + 1].done ? "bg-gradient-to-r from-pink-600 to-pink-400" : "bg-[#2a2a3a]"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default ProgressSteps;
