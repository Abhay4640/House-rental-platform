import Button from "./components/ui/button";

function App() {
  return (
    <div className="p-6 bg-neutral-50 dark:bg-neutral-900 min-h-screen space-y-4">
      <h1 className="font-display text-4xl text-brand-600">Test Heading</h1>
      <p className="font-sans text-neutral-700">
        Body text in Plus Jakarta Sans.
      </p>

      <div className="flex gap-4">
        <Button variant="primary">Primary Button</Button>
        <Button variant="secondary">Secondary Button</Button>
        <Button variant="outline">Outline Button</Button>
        <Button variant="primary" disabled>
          Disabled Button
        </Button>
      </div>
    </div>
  );
}

export default App;
