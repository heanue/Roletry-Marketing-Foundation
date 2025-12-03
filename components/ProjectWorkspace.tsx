import React, { useState, useEffect } from 'react';
import { ProjectContent } from '../types';
import ProjectBrief from './ProjectBrief';
import TaskCard from './TaskCard';
import AIChat from './AIChat';
import { BookOpen, Wrench, CheckSquare, ExternalLink, PlayCircle, FileText, BarChart2, LayoutTemplate, ArrowLeft } from 'lucide-react';

// Icon mapping for Tools
const ToolIcons: Record<string, any> = {
  BarChart2,
  LayoutTemplate,
  FileText
};

interface Props {
  projectContent: ProjectContent;
  onBack: () => void;
}

const ProjectWorkspace: React.FC<Props> = ({ projectContent, onBack }) => {
  const [tasks, setTasks] = useState(projectContent.tasks);
  const [activeTab, setActiveTab] = useState<'tasks' | 'learn' | 'tools'>('tasks');
  const [progress, setProgress] = useState(0);

  // Reset state when project changes
  useEffect(() => {
    setTasks(projectContent.tasks);
    setActiveTab('tasks');
  }, [projectContent.id]);

  useEffect(() => {
    const completedCount = tasks.filter(t => t.completed).length;
    setProgress(Math.round((completedCount / tasks.length) * 100));
  }, [tasks]);

  const handleTaskComplete = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, completed: true } : t
    ));
  };

  const currentContext = `
    Project Title: ${projectContent.data.title}
    Completed Tasks: ${tasks.filter(t => t.completed).map(t => t.title).join(', ')}
    Pending Tasks: ${tasks.filter(t => !t.completed).map(t => t.title).join(', ')}
    Current User Progress: ${progress}%
  `;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-0 animate-fade-in">
      
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onBack}
              className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-500 transition"
              title="Back to Dashboard"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-sm text-slate-800 leading-tight">{projectContent.data.title}</span>
              <span className="text-xs text-slate-500">{projectContent.data.subtitle}</span>
            </div>
            <span className="sm:hidden font-bold text-sm text-slate-800 truncate max-w-[200px]">{projectContent.data.title}</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
               <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar (Desktop) / Top Nav (Mobile) */}
        <aside className="lg:w-64 flex-shrink-0">
           <div className="lg:sticky lg:top-24 space-y-8">
             {/* Progress Card */}
             <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Your Progress</h3>
                <div className="flex items-end justify-between mb-2">
                  <span className="text-3xl font-bold text-slate-800">{progress}%</span>
                  <span className="text-sm text-slate-500 mb-1">{tasks.filter(t => t.completed).length}/{tasks.length} tasks</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
             </div>

             {/* Navigation Tabs (Desktop) */}
             <nav className="hidden lg:flex flex-col space-y-1">
                <button 
                  onClick={() => setActiveTab('tasks')}
                  className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'tasks' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <CheckSquare size={18} className="mr-3" />
                  Tasks & Actions
                </button>
                <button 
                  onClick={() => setActiveTab('learn')}
                  className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'learn' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <BookOpen size={18} className="mr-3" />
                  Learning Materials
                </button>
                <button 
                  onClick={() => setActiveTab('tools')}
                  className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'tools' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <Wrench size={18} className="mr-3" />
                  Tools & Resources
                </button>
             </nav>
           </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <ProjectBrief data={projectContent.data} />

          {/* Mobile Tabs */}
          <div className="lg:hidden flex space-x-2 mb-6 overflow-x-auto pb-2">
             <button 
                onClick={() => setActiveTab('tasks')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border ${activeTab === 'tasks' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
              >
                Tasks
              </button>
              <button 
                onClick={() => setActiveTab('learn')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border ${activeTab === 'learn' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
              >
                Learning
              </button>
              <button 
                onClick={() => setActiveTab('tools')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border ${activeTab === 'tools' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
              >
                Tools
              </button>
          </div>

          {/* Content Switching */}
          <div className="space-y-6">
            
            {activeTab === 'tasks' && (
              <div className="animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                   <h2 className="text-xl font-bold text-slate-800">Action Items</h2>
                   <span className="text-sm text-slate-500">Step-by-step guidance</span>
                </div>
                {tasks.map(task => (
                  <TaskCard key={task.id} task={task} onComplete={handleTaskComplete} />
                ))}
                {progress === 100 && (
                   <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg text-center mt-8 animate-bounce-short">
                      <h3 className="text-2xl font-bold mb-2">🎉 Project Complete!</h3>
                      <p>You've successfully audited the brand and defined the persona. Ready for the next project?</p>
                   </div>
                )}
              </div>
            )}

            {activeTab === 'learn' && (
              <div className="animate-fade-in grid gap-4">
                <h2 className="text-xl font-bold text-slate-800 mb-2">Learning Hub</h2>
                {projectContent.resources.map(res => (
                  <a key={res.id} href={res.url} className="group block bg-white border border-slate-200 rounded-lg p-5 hover:border-indigo-400 hover:shadow-md transition">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3 mb-2">
                        {res.type === 'VIDEO' ? <PlayCircle className="text-red-500" size={20} /> : <FileText className="text-blue-500" size={20} />}
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{res.type}</span>
                      </div>
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">{res.duration}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 group-hover:text-indigo-600 transition mb-2">{res.title}</h3>
                    <div className="flex gap-2">
                      {res.tags.map(tag => (
                        <span key={tag} className="text-xs text-slate-500">#{tag}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            )}

            {activeTab === 'tools' && (
              <div className="animate-fade-in grid sm:grid-cols-2 gap-4">
                <h2 className="col-span-full text-xl font-bold text-slate-800 mb-2">Tools & Templates</h2>
                {projectContent.tools.map(tool => {
                   const Icon = ToolIcons[tool.icon] || ExternalLink;
                   return (
                    <a key={tool.id} href={tool.url} target="_blank" rel="noreferrer" className="flex flex-col items-center text-center bg-white border border-slate-200 rounded-xl p-6 hover:border-indigo-400 hover:shadow-md transition group">
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                        <Icon size={24} />
                      </div>
                      <h3 className="font-semibold text-slate-800 mb-2">{tool.name}</h3>
                      <p className="text-sm text-slate-500">{tool.description}</p>
                    </a>
                   );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <AIChat context={currentContext} />
    </div>
  );
};

export default ProjectWorkspace;