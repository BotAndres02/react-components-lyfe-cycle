import { useState, useEffect } from "react";

interface Props {
  name: string;
  counter: number;
}

interface LogProps {
  id: number;
  message: string;
  phase?: string;
  timestamp: string;
}

const getPhaseColor = (phase: string) => {
  switch (phase) {
    case "mount":
      return "bg-green-100 border-green-300 text-green-800";
    case "update":
      return "bg-blue-100 border-blue-300 text-blue-800";
    case "unmount":
      return "bg-red-100 border-red-300 text-red-800";
    default:
      return "bg-gray-100 border-gray-300 text-gray-800";
  }
};

export const ChildComponent = ({ name, counter }: Props) => {
  const [childState, setChildState] = useState(0);
  const [logs, setLogs] = useState<LogProps[]>([]);

  const addLog = (message: string, phase?: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const newLog = { message, phase, timestamp, id: Date.now() };
    setLogs(prev => [...prev, newLog]);
  };

  //Mounting phase
  useEffect(() => {
    addLog(`🚀 Component "${name}" mounted!`, "mount");

    // Cleanup function runs during unmounting phase
    return () => {
      console.log(`🗑️ Component "${name}" is unmounting - cleanup time!`);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // UPDATING PHASE - triggered by prop changes
  useEffect(() => {
    if (counter > 0) {
      // Skip the initial render
      addLog(`🔄 Props updated! Counter is now: ${counter}`, "update");
    }
  }, [counter]); // Runs when counter prop changes

  // UPDATING PHASE - triggered by state changes
  useEffect(() => {
    if (childState > 0) {
      // Skip the initial render
      addLog(`🔄 State updated! Child state is now: ${childState}`, "update");
    }
  }, [childState]); // Runs when childState changes

  return (
    <div className="border-2 border-purple-300 rounded-lg p-4 bg-purple-50">
      <h3 className="text-large font-bold text-purple mb-3">
        Child Component: {name}
      </h3>

      <div className="space-y-2 mb-4">
        <p>
          <strong>Props counter: </strong>
          {counter}
        </p>
        <p>
          <strong>Child state: </strong>
          {childState}
        </p>
      </div>

      <button
        className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 mb-4"
        onClick={() => setChildState((prev) => prev + 1)}
      >
        Update Child State
      </button>

      <div className="bg-white rounded p-3 max-h-40 overflow-y-auto">
        <h4 className="font-semibold mb-2">Lifecycle Logs:</h4>
        {logs.length === 0 ? (
          <p className="text-gray-500 italic">No logs yet...</p>
        ) : (
          <div className="space-y-1">
            {logs.map((log) => (
              <div
                key={log.id}
                className={`p-2 rounded text-sm ${getPhaseColor(
                  log.phase || ""
                )}`}
              >
                <span className="font-mono text-xs">{log.timestamp}</span>
                <br />
                {log.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
