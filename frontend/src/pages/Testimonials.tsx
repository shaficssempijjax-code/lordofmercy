import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Star, User } from 'lucide-react';
import { testimonialsApi } from '../utils/api';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Testimonial>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState<Partial<Testimonial>>({ rating: 5, role: 'Parent' });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await testimonialsApi.getAll();
      setTestimonials(response.data.data.testimonials);
    } catch (error) {
      console.error('Failed to fetch testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      await testimonialsApi.create(createForm);
      setIsCreating(false);
      setCreateForm({ rating: 5, role: 'Parent' });
      fetchTestimonials();
    } catch (error) {
      console.error('Failed to create testimonial:', error);
    }
  };

  const handleUpdate = async (id: string) => {
    try {
      await testimonialsApi.update(id, editForm);
      setEditingId(null);
      fetchTestimonials();
    } catch (error) {
      console.error('Failed to update testimonial:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      await testimonialsApi.delete(id);
      fetchTestimonials();
    } catch (error) {
      console.error('Failed to delete testimonial:', error);
    }
  };

  const startEdit = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setEditForm(testimonial);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ));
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
          <h1 className="text-2xl font-bold text-gray-900">Testimonials</h1>
          <p className="text-gray-600">Manage parent testimonials</p>
        </div>
        <button onClick={() => setIsCreating(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Testimonial
        </button>
      </div>

      {isCreating && (
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Add New Testimonial</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Name"
              value={createForm.name || ''}
              onChange={(e) => setCreateForm(prev => ({ ...prev, name: e.target.value }))}
              className="input"
            />
            <input
              type="text"
              placeholder="Role (e.g., Parent)"
              value={createForm.role || ''}
              onChange={(e) => setCreateForm(prev => ({ ...prev, role: e.target.value }))}
              className="input"
            />
            <select
              value={createForm.rating || 5}
              onChange={(e) => setCreateForm(prev => ({ ...prev, rating: parseInt(e.target.value) }))}
              className="input"
            >
              {[5, 4, 3, 2, 1].map(r => (
                <option key={r} value={r}>{r} Stars</option>
              ))}
            </select>
          </div>
          <textarea
            placeholder="Testimonial content"
            value={createForm.content || ''}
            onChange={(e) => setCreateForm(prev => ({ ...prev, content: e.target.value }))}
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
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="card p-6">
            {editingId === testimonial.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    className="input"
                  />
                  <input
                    type="text"
                    placeholder="Role"
                    value={editForm.role || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, role: e.target.value }))}
                    className="input"
                  />
                  <select
                    value={editForm.rating || 5}
                    onChange={(e) => setEditForm(prev => ({ ...prev, rating: parseInt(e.target.value) }))}
                    className="input"
                  >
                    {[5, 4, 3, 2, 1].map(r => (
                      <option key={r} value={r}>{r} Stars</option>
                    ))}
                  </select>
                </div>
                <textarea
                  placeholder="Content"
                  value={editForm.content || ''}
                  onChange={(e) => setEditForm(prev => ({ ...prev, content: e.target.value }))}
                  rows={4}
                  className="input"
                />
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(testimonial.id)} className="btn-primary flex items-center gap-2">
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
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(testimonial)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(testimonial.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">{renderStars(testimonial.rating)}</div>
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
