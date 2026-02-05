import { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { schoolInfoApi } from '../utils/api';
import { SchoolInfo as SchoolInfoType } from '../types';

export default function SchoolInfo() {
  const [schoolInfo, setSchoolInfo] = useState<Partial<SchoolInfoType>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchSchoolInfo();
  }, []);

  const fetchSchoolInfo = async () => {
    try {
      const response = await schoolInfoApi.get();
      setSchoolInfo(response.data.data.schoolInfo);
    } catch (error) {
      console.error('Failed to fetch school info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      await schoolInfoApi.update(schoolInfo);
      setMessage({ type: 'success', text: 'School information updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update school information.' });
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSchoolInfo(prev => ({ ...prev, [name]: value }));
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
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">School Information</h1>
        <p className="text-gray-600">Manage your school's basic information and contact details</p>
      </div>

      {/* Message */}
      {message.text && (
        <div className={`p-4 rounded-lg ${
          message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          {message.text}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="card p-6 space-y-6">
        {/* Basic Info */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
              <input
                type="text"
                name="name"
                value={schoolInfo.name || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Motto</label>
              <input
                type="text"
                name="motto"
                value={schoolInfo.motto || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={schoolInfo.description || ''}
                onChange={handleChange}
                rows={3}
                className="input"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={schoolInfo.address || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                name="city"
                value={schoolInfo.city || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Primary Phone</label>
              <input
                type="text"
                name="phone1"
                value={schoolInfo.phone1 || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Phone</label>
              <input
                type="text"
                name="phone2"
                value={schoolInfo.phone2 || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Primary Email</label>
              <input
                type="email"
                name="email1"
                value={schoolInfo.email1 || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Email</label>
              <input
                type="email"
                name="email2"
                value={schoolInfo.email2 || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
          </div>
        </div>

        {/* Office Hours */}
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Office Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Weekday Hours</label>
              <input
                type="text"
                name="weekdayHours"
                value={schoolInfo.weekdayHours || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Saturday Hours</label>
              <input
                type="text"
                name="saturdayHours"
                value={schoolInfo.saturdayHours || ''}
                onChange={handleChange}
                className="input"
              />
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Social Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Facebook</label>
              <input
                type="text"
                name="facebook"
                value={schoolInfo.facebook || ''}
                onChange={handleChange}
                className="input"
                placeholder="https://facebook.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Twitter</label>
              <input
                type="text"
                name="twitter"
                value={schoolInfo.twitter || ''}
                onChange={handleChange}
                className="input"
                placeholder="https://twitter.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Instagram</label>
              <input
                type="text"
                name="instagram"
                value={schoolInfo.instagram || ''}
                onChange={handleChange}
                className="input"
                placeholder="https://instagram.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">YouTube</label>
              <input
                type="text"
                name="youtube"
                value={schoolInfo.youtube || ''}
                onChange={handleChange}
                className="input"
                placeholder="https://youtube.com/..."
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Students Count</label>
              <input
                type="text"
                name="studentsCount"
                value={schoolInfo.studentsCount || ''}
                onChange={handleChange}
                className="input"
                placeholder="500+"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teachers Count</label>
              <input
                type="text"
                name="teachersCount"
                value={schoolInfo.teachersCount || ''}
                onChange={handleChange}
                className="input"
                placeholder="30+"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Years Count</label>
              <input
                type="text"
                name="yearsCount"
                value={schoolInfo.yearsCount || ''}
                onChange={handleChange}
                className="input"
                placeholder="15+"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pass Rate</label>
              <input
                type="text"
                name="passRate"
                value={schoolInfo.passRate || ''}
                onChange={handleChange}
                className="input"
                placeholder="98%"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="border-t border-gray-200 pt-6">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary flex items-center gap-2"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
