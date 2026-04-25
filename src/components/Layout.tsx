import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';

export function Layout(): JSX.Element {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
      <div className="max-w-md mx-auto bg-white/80 backdrop-blur-sm shadow-2xl min-h-screen flex flex-col">
        <header className="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 p-6 text-white">
          <h1 className="text-2xl font-bold tracking-tight text-center">
            PomodoroFlow
          </h1>
          <p className="text-rose-100 text-sm text-center mt-1 font-medium">
            Focus • Flow • Achieve
          </p>
        </header>
        
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        
        <Navigation />
      </div>
    </div>
  );
}