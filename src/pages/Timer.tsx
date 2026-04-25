export function Timer(): JSX.Element {
  return (
    <div className="text-center space-y-8">
      <div className="bg-gradient-to-br from-rose-100 to-orange-100 rounded-3xl p-8 shadow-lg">
        <div className="w-48 h-48 mx-auto bg-white rounded-full shadow-inner flex items-center justify-center mb-6">
          <div className="text-4xl font-bold text-gray-800">25:00</div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Focus Session</h2>
        <p className="text-gray-600 mb-6">Ready to start your productive session?</p>
        
        <div className="space-y-3">
          <button className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-4 px-6 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
            Start Timer
          </button>
          
          <div className="flex gap-3">
            <button className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors">
              Pause
            </button>
            <button className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors">
              Reset
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white/60 rounded-2xl p-6 shadow-md">
        <h3 className="font-semibold text-gray-800 mb-3">Current Task</h3>
        <input
          type="text"
          placeholder="What are you working on?"
          className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </div>
    </div>
  );
}