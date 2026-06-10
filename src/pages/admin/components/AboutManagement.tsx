import { useState } from 'react';

interface AboutSection {
  id: string;
  type: 'hero' | 'mission' | 'values' | 'team' | 'history';
  title: string;
  content: string;
  image?: string;
  order: number;
}

export default function AboutManagement() {
  const [sections, setSections] = useState<AboutSection[]>([
    {
      id: '1',
      type: 'hero',
      title: 'About MarinebioGroup',
      content: 'Leading innovation in marine biotechnology and sustainable solutions for a better future.',
      image: 'https://readdy.ai/api/search-image?query=modern%20marine%20biotechnology%20company%20headquarters%20with%20ocean%20view%20and%20sustainable%20architecture%20design&width=800&height=400&seq=9&orientation=landscape',
      order: 1
    },
    {
      id: '2',
      type: 'mission',
      title: 'Our Mission',
      content: 'To harness the power of marine biotechnology to create innovative solutions that benefit humanity while preserving our oceans.',
      order: 2
    },
    {
      id: '3',
      type: 'values',
      title: 'Our Values',
      content: 'Innovation, Sustainability, Excellence, Integrity, and Collaboration drive everything we do.',
      order: 3
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<AboutSection | null>(null);
  const [formData, setFormData] = useState({
    type: 'mission' as AboutSection['type'],
    title: '',
    content: '',
    image: '',
    order: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSection) {
      setSections(sections.map(section => 
        section.id === editingSection.id 
          ? { ...formData, id: editingSection.id }
          : section
      ));
    } else {
      const newSection: AboutSection = {
        ...formData,
        id: Date.now().toString()
      };
      setSections([...sections, newSection]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      type: 'mission',
      title: '',
      content: '',
      image: '',
      order: 1
    });
    setEditingSection(null);
    setIsModalOpen(false);
  };

  const handleEdit = (section: AboutSection) => {
    setEditingSection(section);
    setFormData({
      type: section.type,
      title: section.title,
      content: section.content,
      image: section.image || '',
      order: section.order
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this section?')) {
      setSections(sections.filter(section => section.id !== id));
    }
  };

  const getTypeLabel = (type: AboutSection['type']) => {
    switch (type) {
      case 'hero': return 'Hero Section';
      case 'mission': return 'Mission';
      case 'values': return 'Values';
      case 'team': return 'Team';
      case 'history': return 'History';
      default: return type;
    }
  };

  const getTypeColor = (type: AboutSection['type']) => {
    switch (type) {
      case 'hero': return 'bg-purple-100 text-purple-800';
      case 'mission': return 'bg-blue-100 text-blue-800';
      case 'values': return 'bg-green-100 text-green-800';
      case 'team': return 'bg-orange-100 text-orange-800';
      case 'history': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">About Page Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 whitespace-nowrap cursor-pointer"
        >
          <i className="ri-add-line mr-2"></i>
          Add Section
        </button>
      </div>

      {/* Sections List */}
      <div className="space-y-4">
        {sortedSections.map((section) => (
          <div key={section.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className={`text-xs px-2 py-1 rounded ${getTypeColor(section.type)}`}>
                    {getTypeLabel(section.type)}
                  </span>
                  <span className="text-sm text-gray-500">Order: {section.order}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(section)}
                    className="text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => handleDelete(section.id)}
                    className="text-red-600 hover:text-red-800 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{section.title}</h3>
              
              {section.image && (
                <div className="mb-4">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-48 object-cover rounded-md"
                  />
                </div>
              )}
              
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingSection ? 'Edit Section' : 'Add New Section'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Section Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as AboutSection['type'] })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8"
                  >
                    <option value="hero">Hero Section</option>
                    <option value="mission">Mission</option>
                    <option value="values">Values</option>
                    <option value="team">Team</option>
                    <option value="history">History</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Section Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content
                </label>
                <textarea
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Enter the section content..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Image URL (Optional)
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://..."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 whitespace-nowrap cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 whitespace-nowrap cursor-pointer"
                >
                  {editingSection ? 'Update' : 'Add'} Section
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}