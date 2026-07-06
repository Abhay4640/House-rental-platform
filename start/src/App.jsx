import React from "react";
import Button from "./components/ui/Button";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-5">
      <Button>Primary Button</Button>

      <Button variant="secondary">Secondary Button</Button>

      <Button variant="outline">Outline Button</Button>
    </div>
  );
};

export default App;
