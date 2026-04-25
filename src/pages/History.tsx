export function History(): JSX.Element {
  const mockSessions = [
    { id: 1, task: 'Project Planning', duration: '25:00', date: 'Today, 2:30 PM', type: 'focus' },
    { id: 2, task: 'Code Review', duration: '25:00', date: 'Today, 1:00 PM', type: 'focus' },
    { id: 3, task: 'Break Time', duration: '5:00', date: 'Today, 12:55 PM', type: 'break' },
    { id: 4, task: 'Design Mockups', duration: '25:00', date: 'Today, 12:30 PM', type: 'focus' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Session History</h2>
        <p className="text-gray-600">Track your productivity journey</p>
      </div>
      
      <div className="bg-gradient-to-r from-rose-100 to-orange-100 rounded-2xl p-6 shadow-lg">
        <h3 className="font-semibold text-gray-800 mb-4">Today's Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-rose-600">3</div>
            <div className="text-sm text-gray-600">Focus Sessions</div>
          </div>
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">75</div>
            <div className="text-sm text-gray-600">Minutes Focused</div>
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-800">Recent Sessions</h3>
        {mockSessions.map((session) => (
          <div
            key={session.id}
            className="bg-white/60 rounded-xl p-4 shadow-md flex items-center justify-between"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                session.type === 'focus' ? 'bg-rose-500' : 'bg-green-500'
              }`} />
              <div>
                <div className="font-medium text-gray-800">{session.task}</div>
                <div className="text-sm text-gray-600">{session.date}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-gray-800">{session.duration}</div>
              <div className="text-xs text-gray-500 capitalize">{session.type}</div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors">
        View All History
      </button>
    </div>
  );
}