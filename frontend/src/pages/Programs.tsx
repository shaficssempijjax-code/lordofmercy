import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { programsApi } from '../utils/api';
import { Program } from '../types';

export default function Programs() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Program>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState<Partial<Program>>({ features: [] });

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      const response = await programsApi.getAll();
      setPrograms(response.data.data.programs);
    } catch (error) {
      console.error('Failed to fetch programs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      await programsApi.create(createForm);
      setIsCreating(false);
      setCreateForm({ features: [] });
      fetchPrograms();
    } catch (error) {
      console.error('Failed to create program:', error);
    }
  };

  const handleUpdate = async (id: string) => {
    try {
      await programsApi.update(id, editForm);
      setEditingId(null);
      fetchPrograms();
    } catch (error) {
      console.error('Failed to update program:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this program?')) return;
    try {
      await programsApi.delete(id);
      fetchPrograms();
    } catch (error) {
      console.error('Failed to delete program:', error);
    }
  };

  const startEdit = (program: Program) => {
    setEditingId(program.id);
    setEditForm(program);
  };

  const updateFeatures = (featuresString: string, isEdit: boolean) => {
    const features = featuresString.split('\n').filter(f => f.trim());
    if (isEdit) {
      setEditForm(prev => ({ ...prev, features }));
    } else {
      setCreateForm(prev => ({ ...prev, features }));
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Programs</h1>
          <p className="text-gray-600">Manage your academic programs</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Program
        </button>
      </div>

      {isCreating && (
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Add New Program</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Title"
              value={createForm.title || ''}
              onChange={(e) => setCreateForm(prev => ({ ...prev, title: e.target.value }))}
              className="input"
            />
            <input
              type="text"
              placeholder="Subtitle"
              value={createForm.subtitle || ''}
              onChange={(e) => setCreateForm(prev => ({ ...prev, subtitle: e.target.value }))}
              className="input"
            />
          </div>
          <textarea
            placeholder="Description"
            value={createForm.description || ''}
            onChange={(e) => setCreateForm(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
            className="input"
          />
          <textarea
            placeholder="Features (one per line)"
            value={createForm.features?.join('\n') || ''}
            onChange={(e) => updateFeatures(e.target.value, false)}
            rows={4}
            className="input"
          />
          <div className="flex gap-2">
            <button onClick={handleCreate} className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save
            </button>
            <button onClick={() => setIsCreating(false)} className="btn-secondary flex items-center gap-2">
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {programs.map((program) => (
          <div key={program.id} className="card p-6">
            {editingId === program.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Title"
                    value={editForm.title || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                    className="input"
                  />
                  <input
                    type="text"
                    placeholder="Subtitle"
                    value={editForm.subtitle || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, subtitle: e.target.value }))}
                    className="input"
                  />
                </div>
                <textarea
                  placeholder="Description"
                  value={editForm.description || ''}
                  onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="input"
                />
                <textarea
                  placeholder="Features (one per line)"
                  value={editForm.features?.join('\n') || ''}
                  onChange={(e) => updateFeatures(e.target.value, true)}
                  rows={4}
                  className="input"
                />
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(program.id)} className="btn-primary flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button onClick={() => setEditingId(null)} className="btn-secondary flex items-center gap-2">
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-sm text-primary-600 font-medium">{program.subtitle}</span>
                    <h3 className="font-semibold text-gray-900 text-lg">{program.title}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(program)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(program.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <ul className="space-y-2">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
