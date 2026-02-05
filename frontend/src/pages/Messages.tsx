import { useEffect, useState } from 'react';
import { Eye, Trash2, Mail, CheckCircle, XCircle } from 'lucide-react';
import { contactApi } from '../utils/api';
import { ContactMessage } from '../types';

export default function Messages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [stats, setStats] = useState({ total: 0, unread: 0, read: 0 });
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [messagesRes, statsRes] = await Promise.all([
        contactApi.getAll(),
        contactApi.getStats()
      ]);
      setMessages(messagesRes.data.data.messages);
      setStats(statsRes.data.data.stats);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string, isRead: boolean) => {
    try {
      await contactApi.markAsRead(id, isRead);
      fetchData();
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      await contactApi.delete(id);
      fetchData();
    } catch (error) {
      console.error('Failed to delete message:', error);
    }
  };

  const openMessage = (message: ContactMessage) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      markAsRead(message.id, true);
    }
  };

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
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <p className="text-gray-600">Manage contact form messages</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4">
          <p className="text-sm font-medium text-gray-600">Total</p>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="card p-4 bg-yellow-50">
          <p className="text-sm font-medium text-yellow-700">Unread</p>
          <p className="text-2xl font-bold text-yellow-700">{stats.unread}</p>
        </div>
        <div className="card p-4 bg-green-50">
          <p className="text-sm font-medium text-green-700">Read</p>
          <p className="text-2xl font-bold text-green-700">{stats.read}</p>
        </div>
      </div>

      {/* Messages List */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">From</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Subject</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Date</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {messages.map((message) => (
                <tr key={message.id} className={`hover:bg-gray-50 ${!message.isRead ? 'bg-blue-50/50' : ''}`}>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{message.name}</p>
                      <p className="text-sm text-gray-500">{message.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-900">{message.subject}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      message.isRead ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {message.isRead ? 'Read' : 'Unread'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(message.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openMessage(message)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {!message.isRead && (
                        <button
                          onClick={() => markAsRead(message.id, true)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                          title="Mark as Read"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      {message.isRead && (
                        <button
                          onClick={() => markAsRead(message.id, false)}
                          className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg"
                          title="Mark as Unread"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteMessage(message.id)}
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

      {/* Message Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Message</h2>
              <button onClick={() => setSelectedMessage(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500">From</p>
                <p className="font-medium text-gray-900">{selectedMessage.name}</p>
                <p className="text-gray-600">{selectedMessage.email}</p>
                {selectedMessage.phone && <p className="text-gray-600">{selectedMessage.phone}</p>}
              </div>
              <div>
                <p className="text-sm text-gray-500">Subject</p>
                <p className="font-medium text-gray-900">{selectedMessage.subject}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Message</p>
                <p className="text-gray-600 whitespace-pre-wrap">{selectedMessage.message}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Received</p>
                <p className="text-gray-600">{new Date(selectedMessage.createdAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
