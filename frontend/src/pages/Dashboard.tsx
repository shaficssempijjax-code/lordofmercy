import { useEffect, useState } from 'react';
import {
  Users,
  ClipboardList,
  Mail,
  UserPlus,
  BookOpen,
  Images,
  MessageSquare,
  TrendingUp,
  Clock
} from 'lucide-react';
import { dashboardApi } from '../utils/api';
import { DashboardStats } from '../types';

interface Activity {
  type: string;
  id: string;
  title: string;
  description: string;
  status: string;
  date: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, activityRes] = await Promise.all([
        dashboardApi.getStats(),
        dashboardApi.getActivity()
      ]);
      setStats(statsRes.data.data.stats);
      setActivities(activityRes.data.data.activities);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.users || 0,
      icon: Users,
      color: 'bg-blue-500',
      link: '/users'
    },
    {
      title: 'Applications',
      value: stats?.applications.total || 0,
      subValue: `${stats?.applications.pending || 0} pending`,
      icon: ClipboardList,
      color: 'bg-green-500',
      link: '/applications'
    },
    {
      title: 'Messages',
      value: stats?.messages.total || 0,
      subValue: `${stats?.messages.unread || 0} unread`,
      icon: Mail,
      color: 'bg-yellow-500',
      link: '/messages'
    },
    {
      title: 'Subscribers',
      value: stats?.subscribers.total || 0,
      subValue: `${stats?.subscribers.active || 0} active`,
      icon: UserPlus,
      color: 'bg-purple-500',
      link: '/newsletter'
    },
    {
      title: 'Programs',
      value: stats?.programs || 0,
      icon: BookOpen,
      color: 'bg-pink-500',
      link: '/programs'
    },
    {
      title: 'Gallery Images',
      value: stats?.galleryImages || 0,
      icon: Images,
      color: 'bg-indigo-500',
      link: '/gallery'
    },
    {
      title: 'Testimonials',
      value: stats?.testimonials || 0,
      icon: MessageSquare,
      color: 'bg-orange-500',
      link: '/testimonials'
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'application':
        return <ClipboardList className="w-5 h-5 text-blue-500" />;
      case 'message':
        return <Mail className="w-5 h-5 text-yellow-500" />;
      case 'subscriber':
        return <UserPlus className="w-5 h-5 text-purple-500" />;
      default:
        return <TrendingUp className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your admin dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <a
            key={card.title}
            href={card.link}
            className="card p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                {card.subValue && (
                  <p className="text-sm text-gray-500 mt-1">{card.subValue}</p>
                )}
              </div>
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {activities.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No recent activity
            </div>
          ) : (
            activities.map((activity) => (
              <div key={`${activity.type}-${activity.id}`} className="p-4 flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-500">{formatDate(activity.date)}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      activity.status === 'pending' || activity.status === 'unread'
                        ? 'bg-yellow-100 text-yellow-700'
                        : activity.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
