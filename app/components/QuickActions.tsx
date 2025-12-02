'use client';

interface QuickAction {
  id: string;
  label: string;
  icon: string;
  description: string;
  color: string;
  action: () => void;
}

interface QuickActionsProps {
  onNavigate: (tab: string) => void;
}

export default function QuickActions({ onNavigate }: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      id: 'new-query',
      label: 'New Query',
      icon: '⚡',
      description: 'Execute a database query',
      color: 'from-blue-500 to-blue-600',
      action: () => onNavigate('query'),
    },
    {
      id: 'api-test',
      label: 'Test API',
      icon: '🚀',
      description: 'Try API endpoints',
      color: 'from-purple-500 to-purple-600',
      action: () => onNavigate('api'),
    },
    {
      id: 'design-schema',
      label: 'Design Schema',
      icon: '🏗️',
      description: 'Create database schema',
      color: 'from-green-500 to-green-600',
      action: () => onNavigate('schema'),
    },
    {
      id: 'generate-code',
      label: 'Generate Code',
      icon: '💻',
      description: 'Convert to code',
      color: 'from-orange-500 to-orange-600',
      action: () => onNavigate('codegen'),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={action.action}
          className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 text-left transition-all hover:scale-105 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
        >
          <div className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity group-hover:opacity-10 ${action.color}`}></div>
          <div className="relative">
            <div className="mb-3 text-4xl">{action.icon}</div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{action.label}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{action.description}</p>
          </div>
          <div className="absolute bottom-2 right-2 opacity-0 transition-opacity group-hover:opacity-100">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
}
