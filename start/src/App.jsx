import React from "react";

const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-blue-600 text-white p-8 rounded-xl shadow-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">Tailwind CSS is Working! 🎉</h1>

        <p className="text-lg">Welcome to the House Rental Platform</p>

        <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-200 transition duration-300">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default App;
