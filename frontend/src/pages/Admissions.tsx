import { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { admissionsApi } from '../utils/api';
import { Admission } from '../types';

export default function Admissions() {
  const [admission, setAdmission] = useState<Partial<Admission>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchAdmission();
  }, []);

  const fetchAdmission = async () => {
    try {
      const response = await admissionsApi.get();
      setAdmission(response.data.data.admission);
    } catch (error) {
      console.error('Failed to fetch admission info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      await admissionsApi.update(admission);
      setMessage({ type: 'success', text: 'Admission info updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update admission info.' });
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAdmission(prev => ({ ...prev, [name]: value }));
  };

  const updateSteps = (stepsString: string) => {
    const steps = stepsString.split('\n').filter(s => s.trim());
    setAdmission(prev => ({ ...prev, steps }));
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
        <h1 className="text-2xl font-bold text-gray-900">Admissions</h1>
        <p className="text-gray-600">Manage admission information and process</p>
      </div>

      {message.text && (
        <div className={`p-4 rounded-lg ${
          message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={admission.title || ''}
              onChange={handleChange}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Help Text</label>
            <input
              type="text"
              name="helpText"
              value={admission.helpText || ''}
              onChange={handleChange}
              className="input"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
          <textarea
            name="subtitle"
            value={admission.subtitle || ''}
            onChange={handleChange}
            rows={2}
            className="input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Steps (one per line)</label>
          <textarea
            value={admission.steps?.join('\n') || ''}
            onChange={(e) => updateSteps(e.target.value)}
            rows={6}
            className="input"
            placeholder="Step 1: Description&#10;Step 2: Description&#10;Step 3: Description"
          />
        </div>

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
