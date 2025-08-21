import React, { useState } from "react";

export const ParametersPanel: React.FC = () => {
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(150);

  return (
    <div className="space-y-4">
      <h2 className="font-semibold">Parameters</h2>

      {/* Temperature slider */}
      <div className="flex flex-col space-y-1">
        <label htmlFor="temperature" className="font-medium">
          Temperature: {temperature}
        </label>
        <input
          id="temperature"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full"
          aria-label="Temperature"
        />
      </div>

      {/* Max tokens slider */}
      <div className="flex flex-col space-y-1">
        <label htmlFor="maxTokens" className="font-medium">
          Max Tokens: {maxTokens}
        </label>
        <input
          id="maxTokens"
          type="range"
          min={10}
          max={500}
          step={10}
          value={maxTokens}
          onChange={(e) => setMaxTokens(parseInt(e.target.value))}
          className="w-full"
          aria-label="Max Tokens"
        />
      </div>
    </div>
  );
};
