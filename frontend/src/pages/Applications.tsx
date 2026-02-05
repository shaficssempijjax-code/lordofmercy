import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Clock, Eye, Trash2, Filter } from 'lucide-react';
import { applicationsApi } from '../utils/api';
import { Application } from '../types';

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  REVIEWING: 'bg-blue-100 text-blue-700',
  ACCEPTED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
};

export default function Applications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, reviewing: 0, accepted: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appsRes, statsRes] = await Promise.all([
        applicationsApi.getAll(),
        applicationsApi.getStats()
      ]);
      setApplications(appsRes.data.data.applications);
      setStats(statsRes.data.data.stats);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await applicationsApi.updateStatus(id, status);
      fetchData();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const deleteApplication = async (id: string) => {
    if (!confirm('Are you sure you want to delete this application?')) return;
    try {
      await applicationsApi.delete(id);
      fetchData();
    } catch (error) {
      console.error('Failed to delete application:', error);
    }
  };

  const filteredApps = filter
    ? applications.filter(app => app.status === filter)
    : applications;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
        <p className="text-gray-600">Manage student applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'bg-gray-100' },
          { label: 'Pending', value: stats.pending, color: 'bg-yellow-100 text-yellow-700' },
          { label: 'Reviewing', value: stats.reviewing, color: 'bg-blue-100 text-blue-700' },
          { label: 'Accepted', value: stats.accepted, color: 'bg-green-100 text-green-700' },
          { label: 'Rejected', value: stats.rejected, color: 'bg-red-100 text-red-700' },
        ].map((stat) => (
          <div key={stat.label} className={`card p-4 ${stat.color}`}>
            <p className="text-sm font-medium">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <Filter className="w-5 h-5 text-gray-500" />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="input w-auto"
        >
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="REVIEWING">Reviewing</option>
          <option value="ACCEPTED">Accepted</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {/* Applications List */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Parent</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Child</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Grade</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Date</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredApps.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{app.parentName}</p>
                      <p className="text-sm text-gray-500">{app.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{app.childName}</p>
                      <p className="text-sm text-gray-500">Age: {app.childAge}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-900">{app.grade}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(app.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedApp(app)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {app.status === 'PENDING' && (
                        <button
                          onClick={() => updateStatus(app.id, 'REVIEWING')}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Start Review"
                        >
                          <Clock className="w-4 h-4" />
                        </button>
                      )}
                      {app.status !== 'ACCEPTED' && (
                        <button
                          onClick={() => updateStatus(app.id, 'ACCEPTED')}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                          title="Accept"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      {app.status !== 'REJECTED' && (
                        <button
                          onClick={() => updateStatus(app.id, 'REJECTED')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          title="Reject"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteApplication(app.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Application Details</h2>
              <button onClick={() => setSelectedApp(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500">Parent/Guardian</p>
                <p className="font-medium text-gray-900">{selectedApp.parentName}</p>
                <p className="text-gray-600">{selectedApp.email}</p>
                <p className="text-gray-600">{selectedApp.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Child</p>
                <p className="font-medium text-gray-900">{selectedApp.childName}</p>
                <p className="text-gray-600">Age: {selectedApp.childAge}</p>
                <p className="text-gray-600">Grade: {selectedApp.grade}</p>
              </div>
              {selectedApp.message && (
                <div>
                  <p className="text-sm text-gray-500">Message</p>
                  <p className="text-gray-600">{selectedApp.message}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[selectedApp.status]}`}>
                  {selectedApp.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Submitted</p>
                <p className="text-gray-600">{new Date(selectedApp.createdAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
