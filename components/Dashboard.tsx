import React from 'react';
import { ProjectSummary } from '../types';
import { Clock, ExternalLink, CheckCircle, Lock } from 'lucide-react';

interface Props {
  projects: ProjectSummary[];
  onSelectProject: (id: string) => void;
}

const Dashboard: React.FC<Props> = ({ projects, onSelectProject }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Digital Marketing Foundation</h1>
        <p className="text-slate-500 mt-2">Complete these 6 projects to master the basics of EcoThreads' marketing strategy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const isLocked = project.status === 'LOCKED';
          return (
            <div 
              key={project.id}
              onClick={() => !isLocked && onSelectProject(project.id)}
              className={`bg-white rounded-xl border transition-all duration-300 relative group flex flex-col
                ${isLocked 
                  ? 'border-slate-200 opacity-75 cursor-not-allowed' 
                  : 'border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-300 cursor-pointer'
                }`}
            >
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-slate-800 leading-snug mb-1 group-hover:text-indigo-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500">{project.subtitle}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center whitespace-nowrap
                    ${project.status === 'REVIEWED' ? 'bg-green-100 text-green-700' : 
                      project.status === 'OPEN' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                    {project.status === 'REVIEWED' && <CheckCircle size={12} className="mr-1.5" />}
                    {project.status === 'LOCKED' && <Lock size={12} className="mr-1.5" />}
                    {project.status === 'OPEN' && <Clock size={12} className="mr-1.5" />}
                    {project.status}
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-4">
                  {project.description}
                </p>
              </div>

              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50 rounded-b-xl">
                <div className="flex items-center">
                  <ExternalLink size={14} className="mr-1.5" />
                  {project.linksCount} links
                </div>
                <div>
                  {project.dueDate}
                </div>
              </div>
              
              {!isLocked && (
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center pointer-events-none">
                  <span className="bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                    Click to view details
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;