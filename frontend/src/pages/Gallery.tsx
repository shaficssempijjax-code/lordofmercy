import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Image } from 'lucide-react';
import { galleryApi } from '../utils/api';
import { GalleryImage } from '../types';

const categories = ['CLASSROOM', 'STAFF', 'STEM', 'ARTS', 'ACTIVITIES', 'SPORTS'];

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<GalleryImage>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState<Partial<GalleryImage>>({ category: 'CLASSROOM' });

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await galleryApi.getAll();
      setImages(response.data.data.images);
    } catch (error) {
      console.error('Failed to fetch gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      await galleryApi.create(createForm);
      setIsCreating(false);
      setCreateForm({ category: 'CLASSROOM' });
      fetchImages();
    } catch (error) {
      console.error('Failed to create image:', error);
    }
  };

  const handleUpdate = async (id: string) => {
    try {
      await galleryApi.update(id, editForm);
      setEditingId(null);
      fetchImages();
    } catch (error) {
      console.error('Failed to update image:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    try {
      await galleryApi.delete(id);
      fetchImages();
    } catch (error) {
      console.error('Failed to delete image:', error);
    }
  };

  const startEdit = (image: GalleryImage) => {
    setEditingId(image.id);
    setEditForm(image);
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
          <h1 className="text-2xl font-bold text-gray-900">Gallery</h1>
          <p className="text-gray-600">Manage your school gallery images</p>
        </div>
        <button onClick={() => setIsCreating(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Image
        </button>
      </div>

      {isCreating && (
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Add New Image</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Title"
              value={createForm.title || ''}
              onChange={(e) => setCreateForm(prev => ({ ...prev, title: e.target.value }))}
              className="input"
            />
            <select
              value={createForm.category || 'CLASSROOM'}
              onChange={(e) => setCreateForm(prev => ({ ...prev, category: e.target.value as any }))}
              className="input"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Order"
              value={createForm.order || 0}
              onChange={(e) => setCreateForm(prev => ({ ...prev, order: parseInt(e.target.value) }))}
              className="input"
            />
          </div>
          <input
            type="text"
            placeholder="Image URL"
            value={createForm.image || ''}
            onChange={(e) => setCreateForm(prev => ({ ...prev, image: e.target.value }))}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {images.map((image) => (
          <div key={image.id} className="card overflow-hidden">
            {editingId === image.id ? (
              <div className="p-4 space-y-4">
                <input
                  type="text"
                  placeholder="Title"
                  value={editForm.title || ''}
                  onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                  className="input"
                />
                <select
                  value={editForm.category || 'CLASSROOM'}
                  onChange={(e) => setEditForm(prev => ({ ...prev, category: e.target.value as any }))}
                  className="input"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Image URL"
                  value={editForm.image || ''}
                  onChange={(e) => setEditForm(prev => ({ ...prev, image: e.target.value }))}
                  className="input"
                />
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(image.id)} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button onClick={() => setEditingId(null)} className="btn-secondary flex items-center justify-center gap-2">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  {image.image ? (
                    <img src={image.image} alt={image.title} className="w-full h-full object-cover" />
                  ) : (
                    <Image className="w-12 h-12 text-gray-400" />
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs text-primary-600 font-medium uppercase">{image.category}</span>
                      <h3 className="font-medium text-gray-900">{image.title}</h3>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => startEdit(image)} className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(image.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
