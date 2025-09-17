import { useCounterStore } from './stores/counterStore';

function App() {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Counter App</h1>
      <p className="text-6xl font-extrabold text-blue-600 mb-12" data-testid="count-value">{count}</p>
      <div className="flex space-x-4">
        <button
          onClick={increment}
          className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition duration-150 ease-in-out"
          data-testid="increment-button"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 transition duration-150 ease-in-out"
          data-testid="decrement-button"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition duration-150 ease-in-out"
          data-testid="reset-button"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;