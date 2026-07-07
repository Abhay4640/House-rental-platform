import React from "react";
import Button from "./components/ui/Button";

const App = () => {
  return (
    <div className="p-6 bg-neutral-50 dark:bg-neutral-900">
      <h1 className="font-display text-4xl text-brand-600">Test Heading</h1>
      <p className="font-sans text-neutral-700">
        Body text in Plus Jakarta Sans.
      </p>
      <div className="mt-4 p-4 rounded-2xl shadow-glass backdrop-blur-glass bg-white/40">
        Glass card test
      </div>
    </div>
  );
};

export default App;
