import { useState } from 'react';

interface Technology {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

export default function TechnologyManagement() {
  const [technologies, setTechnologies] = useState<Technology[]>([
    {
      id: '1',
      title: 'Nanofiber Technology',
      description: 'Revolutionary nanofiber production technology for various industrial applications',
      features: ['Ultra-fine fiber production', 'High surface area', 'Superior filtration', 'Biocompatible materials'],
      image: 'https://readdy.ai/api/search-image?query=advanced%20nanofiber%20technology%20laboratory%20with%20microscopic%20fiber%20structures%20and%20scientific%20equipment%20in%20clean%20modern%20facility&width=400&height=300&seq=3&orientation=landscape'
    },
    {
      id: '2',
      title: 'Marine Biotechnology',
      description: 'Cutting-edge marine biotechnology for sustainable solutions',
      features: ['Marine organism research', 'Bioactive compounds', 'Sustainable extraction', 'Environmental protection'],
      image: 'https://readdy.ai/api/search-image?query=marine%20biotechnology%20research%20laboratory%20with%20ocean%20samples%20and%20advanced%20scientific%20instruments%20for%20studying%20marine%20organisms&width=400&height=300&seq=4&orientation=landscape'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTech, setEditingTech] = useState<Technology | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    features: [''],
    image: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const filteredFeatures = formData.features.filter(feature => feature.trim() !== '');
    
    if (editingTech) {
      setTechnologies(technologies.map(tech => 
        tech.id === editingTech.id 
          ? { ...formData, features: filteredFeatures, id: editingTech.id }
          : tech
      ));
    } else {
      const newTech: Technology = {
        ...formData,
        features: filteredFeatures,
        id: Date.now().toString()
      };
      setTechnologies([...technologies, newTech]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      features: [''],
      image: ''
    });
    setEditingTech(null);
    setIsModalOpen(false);
  };

  const handleEdit = (tech: Technology) => {
    setEditingTech(tech);
    setFormData({
      title: tech.title,
      description: tech.description,
      features: [...tech.features, ''],
      image: tech.image
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this technology?')) {
      setTechnologies(technologies.filter(tech => tech.id !== id));
    }
  };

  const addFeature = () => {
    setFormData({
      ...formData,
      features: [...formData.features, '']
    });
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index)
    });
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({
      ...formData,
      features: newFeatures
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Technology Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 whitespace-nowrap cursor-pointer"
        >
          <i className="ri-add-line mr-2"></i>
          Add Technology
        </button>
      </div>

      {/* Technology List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {technologies.map((tech) => (
          <div key={tech.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
            <img
              src={tech.image}
              alt={tech.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{tech.title}</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(tech)}
                    className="text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => handleDelete(tech.id)}
                    className="text-red-600 hover:text-red-800 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{tech.description}</p>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Key Features:</h4>
                <ul className="space-y-1">
                  {tech.features.map((feature, index) => (
                    <li key={index} className="text-gray-600 text-sm flex items-center">
                      <i className="ri-check-line text-green-500 mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingTech ? 'Edit Technology' : 'Add New Technology'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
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
                  Description
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Features
                  </label>
                  <button
                    type="button"
                    onClick={addFeature}
                    className="text-blue-600 hover:text-blue-800 text-sm cursor-pointer"
                  >
                    <i className="ri-add-line mr-1"></i>
                    Add Feature
                  </button>
                </div>
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter feature"
                    />
                    {formData.features.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="text-red-600 hover:text-red-800 cursor-pointer"
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    )}
                  </div>
                ))}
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
                  {editingTech ? 'Update' : 'Add'} Technology
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}