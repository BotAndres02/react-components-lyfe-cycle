import { useState } from "react";
import { SiblingComponent } from "./SiblingComponent";
import { ChildComponent } from "./ChildComponent";
import { BrotherComponent } from "./BrotherComponent";
import { data } from "../constants/concepts";
const FatherComponent = () => {
  const [showChild, setShowChild] = useState(false);
  const [counter, setCounter] = useState(0);
  const [childName, setChildName] = useState("Demo Child");

  return (
    <div className="max-w-4xl mx-auto p-6 gb-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          React Component Lifecycle Demo
        </h1>

        {/* Control Panel */}
        <div className="bg-gray-100 rounded-lg p-4 mb-6">
          <h2 className="text-xl font-semibold mb-4">Control Panel</h2>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <div>
              <label htmlFor="" className="block text-sm font-medium mb-2">
                Component name:
              </label>
              <input
                type="text"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                className="w-full p-2 border rounded"
                placeholder="Enter component name"
              />
            </div>

            <div>
              <label htmlFor="" className="block text-sm font-medium mb-2">
                Mount/Unmount":
              </label>
              <button
                onClick={() => {
                  setShowChild(!showChild);
                  setCounter(0);
                }}
                className={`w-full p-2 rounded font-medium ${
                  showChild
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {showChild ? "🗑️ Unmount Component" : "🚀 Mount Component"}
              </button>
            </div>

            <div>
              <label htmlFor="" className="block text-sm font-medium mb-2">
                Update Props (Counter: {counter}):
              </label>
              <button
                onClick={() => setCounter((prev) => prev + 1)}
                disabled={!showChild}
                className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                🔄 Update Counter Prop
              </button>
            </div>

            <SiblingComponent />

            {/* Component Display Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 min-h-32">
              {showChild ? (
                <ChildComponent name={childName} counter={counter} />
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <p className="text-lg">Component is not mounted</p>
                  <p className="text-sm">
                    Click "Mount Component" to see it in action!
                  </p>
                </div>
              )}
            </div>

            {/* Key Concepts */}
            <BrotherComponent data={data} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FatherComponent;
