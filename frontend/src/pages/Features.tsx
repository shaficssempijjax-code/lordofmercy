import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Loader2, GripVertical } from 'lucide-react';
import { featuresApi } from '../utils/api';
import { Feature } from '../types';

export default function Features() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Feature>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState<Partial<Feature>>({ icon: 'star' });

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    try {
      const response = await featuresApi.getAll();
      setFeatures(response.data.data.features);
    } catch (error) {
      console.error('Failed to fetch features:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      await featuresApi.create(createForm);
      setIsCreating(false);
      setCreateForm({ icon: 'star' });
      fetchFeatures();
    } catch (error) {
      console.error('Failed to create feature:', error);
    }
  };

  const handleUpdate = async (id: string) => {
    try {
      await featuresApi.update(id, editForm);
      setEditingId(null);
      fetchFeatures();
    } catch (error) {
      console.error('Failed to update feature:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this feature?')) return;
    try {
      await featuresApi.delete(id);
      fetchFeatures();
    } catch (error) {
      console.error('Failed to delete feature:', error);
    }
  };

  const startEdit = (feature: Feature) => {
    setEditingId(feature.id);
    setEditForm(feature);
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
          <h1 className="text-2xl font-bold text-gray-900">Features</h1>
          <p className="text-gray-600">Manage what makes your school different</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Feature
        </button>
      </div>

      {/* Create Form */}
      {isCreating && (
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Add New Feature</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Title"
              value={createForm.title || ''}
              onChange={(e) => setCreateForm(prev => ({ ...prev, title: e.target.value }))}
              className="input"
            />
            <input
              type="text"
              placeholder="Icon (e.g., star, heart, book)"
              value={createForm.icon || ''}
              onChange={(e) => setCreateForm(prev => ({ ...prev, icon: e.target.value }))}
              className="input"
            />
            <input
              type="number"
              placeholder="Order"
              value={createForm.order || 0}
              onChange={(e) => setCreateForm(prev => ({ ...prev, order: parseInt(e.target.value) }))}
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
          <div className="flex gap-2">
            <button onClick={handleCreate} className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={() => setIsCreating(false)}
              className="btn-secondary flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Features List */}
      <div className="space-y-4">
        {features.map((feature) => (
          <div key={feature.id} className="card p-6">
            {editingId === feature.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Title"
                    value={editForm.title || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                    className="input"
                  />
                  <input
                    type="text"
                    placeholder="Icon"
                    value={editForm.icon || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, icon: e.target.value }))}
                    className="input"
                  />
                  <input
                    type="number"
                    placeholder="Order"
                    value={editForm.order || 0}
                    onChange={(e) => setEditForm(prev => ({ ...prev, order: parseInt(e.target.value) }))}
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
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdate(feature.id)}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 font-medium">{feature.order}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">Icon: {feature.icon}</p>
                    <p className="text-gray-600 mt-2">{feature.description}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(feature)}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(feature.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
