export function Settings(): JSX.Element {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Settings</h2>
        <p className="text-gray-600">Customize your Pomodoro experience</p>
      </div>
      
      <div className="space-y-4">
        <div className="bg-white/60 rounded-2xl p-6 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-4">Timer Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Focus Duration
              </label>
              <select className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                <option value="25">25 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Short Break Duration
              </label>
              <select className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                <option value="5">5 minutes</option>
                <option value="10">10 minutes</option>
                <option value="15">15 minutes</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Long Break Duration
              </label>
              <select className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                <option value="15">15 minutes</option>
                <option value="20">20 minutes</option>
                <option value="30">30 minutes</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="bg-white/60 rounded-2xl p-6 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-4">Notifications</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Sound Alerts</span>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Desktop Notifications</span>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Auto-start Breaks</span>
              <input
                type="checkbox"
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
              />
            </label>
          </div>
        </div>
        
        <div className="bg-white/60 rounded-2xl p-6 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-4">Data</h3>
          <div className="space-y-3">
            <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors text-left">
              Export History
            </button>
            <button className="w-full bg-red-100 text-red-700 py-3 px-4 rounded-xl font-medium hover:bg-red-200 transition-colors text-left">
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}