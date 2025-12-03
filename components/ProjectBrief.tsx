import React from 'react';
import { ProjectData } from '../types';
import { Target, CheckCircle, Info } from 'lucide-react';

interface Props {
  data: ProjectData;
}

const ProjectBrief: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 mb-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wide mb-1">{data.subtitle}</h2>
          <h1 className="text-3xl font-extrabold text-slate-900">{data.title}</h1>
        </div>
        <div className="mt-4 md:mt-0 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium flex items-center">
          <Info className="w-4 h-4 mr-2" />
          Est. Time: 2 Hours
        </div>
      </div>

      <p className="text-slate-600 text-lg leading-relaxed mb-8">
        {data.description}
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-50 p-5 rounded-lg border border-slate-100">
          <h3 className="flex items-center text-lg font-bold text-slate-800 mb-4">
            <Target className="w-5 h-5 mr-2 text-indigo-500" />
            Project Goals
          </h3>
          <ul className="space-y-3">
            {data.goals.map((goal, idx) => (
              <li key={idx} className="flex items-start text-slate-600 text-sm">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                {goal}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-emerald-50 p-5 rounded-lg border border-emerald-100">
          <h3 className="flex items-center text-lg font-bold text-emerald-800 mb-4">
            <CheckCircle className="w-5 h-5 mr-2 text-emerald-500" />
            Success Criteria
          </h3>
          <ul className="space-y-3">
            {data.successCriteria.map((criteria, idx) => (
              <li key={idx} className="flex items-start text-emerald-700 text-sm">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                {criteria}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectBrief;
