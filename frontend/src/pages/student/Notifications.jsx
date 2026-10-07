import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { Bell, CheckCheck, Clock, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';

const StudentNotifications = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500 max-w-4xl">
      <PageHeader
        title="Notification Center"
        subtitle="Institutional announcements, published assessment marks, and schedule updates"
        action={
          unreadCount > 0 && (
            <Button variant="secondary" size="sm" onClick={markAllAsRead} className="gap-2">
              <CheckCheck className="w-4 h-4" /> Mark All as Read
            </Button>
          )
        }
      />

      <Card glass className="p-0 overflow-hidden divide-y divide-slate-100">
        {notifications.length > 0 ? (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markAsRead(n.id)}
              className={`p-5 transition-colors cursor-pointer hover:bg-slate-50/70 flex items-start justify-between gap-4 ${
                !n.isRead ? 'bg-indigo-50/20' : ''
              }`}
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <Badge variant={n.type === 'MARKS' ? 'mint' : n.type === 'ASSESSMENT' ? 'purple' : 'blue'} size="xs">
                    {n.type}
                  </Badge>
                  <h4 className={`text-sm ${!n.isRead ? 'font-bold text-slate-800' : 'font-medium text-slate-700'}`}>
                    {n.title}
                  </h4>
                  {!n.isRead && (
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  {n.message}
                </p>
                <span className="text-[10px] text-slate-400 flex items-center gap-1 pt-1">
                  <Clock className="w-3 h-3" />
                  {new Date(n.createdAt).toLocaleDateString([], {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>

              {!n.isRead && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    markAsRead(n.id);
                  }}
                  title="Mark as read"
                  className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-white"
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="p-8">
            <EmptyState
              icon={Bell}
              title="No Notifications"
              description="You have no notifications or academic alerts in your inbox."
            />
          </div>
        )}
      </Card>
    </div>
  );
};

export default StudentNotifications;
