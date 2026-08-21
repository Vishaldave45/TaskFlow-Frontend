import React from 'react';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTask: (taskId: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  onSelectTask,
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 'notif-1',
      title: 'Sarah Connor mentioned you in TSK-8192',
      snippet: 'Safe to proceed with the frontend WebSocket integration.',
      time: '10 mins ago',
      taskId: 'TSK-8192',
      unread: true,
    },
    {
      id: 'notif-2',
      title: 'System Alert: High Latency Warning',
      snippet: 'API endpoint /v1/transactions exceeded 450ms p99 SLA.',
      time: '1 hour ago',
      taskId: 'TSK-895',
      unread: true,
    },
    {
      id: 'notif-3',
      title: 'PR #452 Merged by Sarah Chen',
      snippet: 'feature/auth-update merged cleanly into main.',
      time: '2 hours ago',
      unread: false,
    },
  ];

  return (
    <div
      id="notification-drawer-backdrop"
      className="fixed inset-0 z-40"
      onClick={onClose}
    >
      <div
        id="notification-drawer-panel"
        onClick={(e) => e.stopPropagation()}
        className="absolute top-14 right-4 md:right-16 w-80 md:w-96 bg-[#0E0E0E] border border-white/15 shadow-2xl overflow-hidden animate-fade-in font-sans"
      >
        <div className="p-3.5 border-b border-white/10 bg-[#090909] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
            <span className="text-[11px] font-mono font-bold text-white uppercase tracking-[0.2em]">Notifications</span>
          </div>
          <span className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-widest bg-[#FF4D00]/10 px-2 py-0.5 border border-[#FF4D00]/30">2 new</span>
        </div>

        <div className="divide-y divide-white/10 max-h-80 overflow-y-auto">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                if (n.taskId) onSelectTask(n.taskId);
                onClose();
              }}
              className={`p-3.5 hover:bg-white/5 cursor-pointer transition-colors ${
                n.unread ? 'bg-white/[0.02]' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[12px] font-semibold text-white/90">{n.title}</span>
                {n.unread && <span className="w-1.5 h-1.5 bg-[#FF4D00] shrink-0 mt-1" />}
              </div>
              <p className="text-[11px] text-white/50 mt-1 leading-relaxed">{n.snippet}</p>
              <span className="text-[9px] font-mono text-white/40 block mt-2 tracking-wider uppercase">{n.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

