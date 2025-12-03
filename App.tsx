import React, { useState } from 'react';
import { PROJECT_SUMMARIES, PROJECT_CONTENT_MAP } from './constants';
import Dashboard from './components/Dashboard';
import ProjectWorkspace from './components/ProjectWorkspace';

const App: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    window.scrollTo(0, 0);
  };

  const handleBackToDashboard = () => {
    setSelectedProjectId(null);
    window.scrollTo(0, 0);
  };

  if (selectedProjectId) {
    const projectContent = PROJECT_CONTENT_MAP[selectedProjectId];
    if (projectContent) {
      return (
        <ProjectWorkspace 
          projectContent={projectContent} 
          onBack={handleBackToDashboard} 
        />
      );
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-0">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Roletry</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
               <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>

      <Dashboard 
        projects={PROJECT_SUMMARIES} 
        onSelectProject={handleSelectProject} 
      />
    </div>
  );
};

export default App;