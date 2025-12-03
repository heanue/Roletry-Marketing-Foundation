import React, { useState } from 'react';
import { Task, TaskType } from '../types';
import { Check, ChevronDown, ChevronUp, HelpCircle, AlertCircle, ExternalLink } from 'lucide-react';

interface Props {
  task: Task;
  onComplete: (id: string) => void;
}

const TaskCard: React.FC<Props> = ({ task, onComplete }) => {
  const [expanded, setExpanded] = useState(!task.completed);
  const [inputValue, setInputValue] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  const handleAction = () => {
    setFeedbackMsg({ text: "Great! Confirmed.", type: 'success' });
    setTimeout(() => onComplete(task.id), 800);
  };

  const handleQuizSelect = (optionId: string) => {
    const selected = task.options?.find(o => o.id === optionId);
    if (!selected) return;

    if (selected.isCorrect) {
      setFeedbackMsg({ text: selected.feedback || "Correct!", type: 'success' });
      setTimeout(() => onComplete(task.id), 1000);
    } else {
      setFeedbackMsg({ text: selected.feedback || "Try again.", type: 'error' });
    }
  };

  const handleInputSubmit = () => {
    if (inputValue.length < 10) {
      setFeedbackMsg({ text: "That seems a bit short. Try to add more detail.", type: 'error' });
      return;
    }
    // Removed strict max length check to allow for reasoning explanations
    setFeedbackMsg({ text: "Strong thought process! Make sure to include this in your slides.", type: 'success' });
    setTimeout(() => onComplete(task.id), 1000);
  };

  return (
    <div className={`border rounded-lg mb-4 transition-all duration-300 ${task.completed ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-300 shadow-sm'}`}>
      <div 
        className="flex items-center justify-between p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center space-x-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-slate-300'}`}>
            {task.completed ? <Check size={16} /> : <div className="w-2 h-2 bg-slate-300 rounded-full" />}
          </div>
          <div>
            <h3 className={`font-semibold ${task.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
              {task.title}
            </h3>
          </div>
        </div>
        {expanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
      </div>

      {expanded && (
        <div className="px-4 pb-6 ml-12">
          <p className="text-slate-600 mb-4 text-sm whitespace-pre-line">{task.description}</p>
          
          {task.link && (
            <a 
              href={task.link} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-medium rounded border border-indigo-200 hover:bg-indigo-100 transition mb-4"
            >
              <ExternalLink size={14} className="mr-2" />
              {task.linkLabel || "Open Resource"}
            </a>
          )}

          {task.hint && (
            <div className="flex items-start text-xs text-indigo-600 bg-indigo-50 p-2 rounded mb-4">
              <HelpCircle size={14} className="mr-1.5 mt-0.5 flex-shrink-0" />
              <span>Hint: {task.hint}</span>
            </div>
          )}

          <div className="mt-4">
            {task.type === TaskType.ACTION && !task.completed && (
              <button 
                onClick={handleAction}
                className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded hover:bg-slate-800 transition"
              >
                Mark as Done
              </button>
            )}

            {(task.type === TaskType.QUIZ || task.type === TaskType.SELECT) && !task.completed && (
              <div className="space-y-2">
                {task.options?.map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => handleQuizSelect(opt.id)}
                    className="w-full text-left p-3 border border-slate-200 rounded hover:bg-slate-50 hover:border-indigo-300 transition text-sm text-slate-700"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {task.type === TaskType.INPUT && !task.completed && (
              <div className="space-y-3">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                  rows={4}
                  placeholder="Type your reasoning here..."
                />
                <div className="flex justify-end items-center text-xs text-slate-400">
                  <button 
                    onClick={handleInputSubmit}
                    className="px-4 py-2 bg-indigo-600 text-white rounded font-medium hover:bg-indigo-700 transition"
                  >
                    Submit Draft
                  </button>
                </div>
              </div>
            )}
          </div>

          {feedbackMsg && (
            <div className={`mt-4 p-3 rounded flex items-start text-sm ${feedbackMsg.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
              <AlertCircle size={16} className="mr-2 mt-0.5" />
              {feedbackMsg.text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskCard;