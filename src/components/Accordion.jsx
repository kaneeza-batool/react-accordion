import { useState } from "react";
import data from "./data";

const Accordion = () => {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  const handleSingleSelection = (id) => {
    setSelected((prev) => (prev === id ? null : id));
  };

  const handleMultiSelection = (id) => {
    setMultiple((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Toggle Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setEnableMultiSelection(!enableMultiSelection)}
            className={`px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 ${
              enableMultiSelection
                ? "bg-green-500 hover:bg-green-600"
                : "bg-cyan-500 hover:bg-cyan-600"
            }`}
          >
            {enableMultiSelection
              ? "✓ Multi Selection Enabled"
              : "Enable Multi Selection"}
          </button>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-10">
          Frequently Asked Questions
        </h1>

        {/* Accordion */}
        <div className="space-y-4">
          {data?.length > 0 ? (
            data.map((item) => {
              const isOpen = enableMultiSelection
                ? multiple.includes(item.id)
                : selected === item.id;

              return (
                <div
                  key={item.id}
                  className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:bg-white/15 transition-all duration-300"
                >
                  <button
                    onClick={() =>
                      enableMultiSelection
                        ? handleMultiSelection(item.id)
                        : handleSingleSelection(item.id)
                    }
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <h3 className="text-lg md:text-xl font-semibold text-white">
                      {item.question}
                    </h3>

                    <span
                      className={`text-3xl font-bold text-cyan-400 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-gray-200 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center text-white text-xl">No data found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
