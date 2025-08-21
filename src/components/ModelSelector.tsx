import { useState, useEffect } from "react";

type Model = {
  id: string;
  name: string;
};

export const ModelSelector = () => {
  const [models, setModels] = useState<Model[]>([]);
  const [selected, setSelected] = useState<string>("");

  useEffect(() => {
    // Mock API call
    fetch("/api/models")
      .then((res) => res.json())
      .then((data) => {
        setModels(data);
        if (data.length > 0) setSelected(data[0].id);
      });
  }, []);

  return (
    <div className="space-y-2">
      <h2 className="font-semibold">Select Model</h2>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="w-full rounded-md border p-2 bg-white dark:bg-gray-800 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1"
        aria-label="Select AI model"
      >
        {models.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>
    </div>
  );
};
