import { useState } from 'react';

interface Research {
  id: string;
  title: string;
  description: string;
  status: 'ongoing' | 'completed' | 'planned';
  startDate: string;
  endDate?: string;
  team: string[];
  publications: string[];
  image: string;
}

export default function ResearchManagement() {
  const [researches, setResearches] = useState<Research[]>([
    {
      id: '1',
      title: 'Marine Nanofiber Applications',
      description: 'Research on advanced applications of marine-derived nanofibers in medical and industrial fields',
      status: 'ongoing',
      startDate: '2024-01-15',
      team: ['Dr. Kim Min-jun', 'Dr. Lee So-young', 'Dr. Park Jae-ho'],
      publications: ['Nature Biotechnology 2024', 'Marine Science Journal 2023'],
      image: 'https://readdy.ai/api/search-image?query=marine%20research%20laboratory%20with%20nanofiber%20samples%20and%20advanced%20microscopy%20equipment%20for%20biotechnology%20studies&width=400&height=300&seq=7&orientation=landscape'
    },
    {
      id: '2',
      title: 'Sustainable Marine Biotechnology',
      description: 'Development of sustainable biotechnology processes using marine organisms',
      status: 'completed',
      startDate: '2023-03-01',
      endDate: '2024-02-28',
      team: ['Dr. Choi Hyun-woo', 'Dr. Jung Mi-kyung'],
      publications: ['Science 2024', 'Biotechnology Advances 2023'],
      image: 'https://readdy.ai/api/search-image?query=sustainable%20marine%20biotechnology%20research%20with%20ocean%20samples%20and%20green%20technology%20equipment%20in%20modern%20laboratory&width=400&height=300&seq=8&orientation=landscape'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResearch, setEditingResearch] = useState<Research | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'ongoing' as Research['status'],
    startDate: '',
    endDate: '',
    team: [''],
    publications: [''],
    image: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const filteredTeam = formData.team.filter(member => member.trim() !== '');
    const filteredPublications = formData.publications.filter(pub => pub.trim() !== '');
    
    if (editingResearch) {
      setResearches(researches.map(research => 
        research.id === editingResearch.id 
          ? { 
              ...formData, 
              team: filteredTeam, 
              publications: filteredPublications,
              endDate: formData.endDate || undefined,
              id: editingResearch.id 
            }
          : research
      ));
    } else {
      const newResearch: Research = {
        ...formData,
        team: filteredTeam,
        publications: filteredPublications,
        endDate: formData.endDate || undefined,
        id: Date.now().toString()
      };
      setResearches([...researches, newResearch]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'ongoing',
      startDate: '',
      endDate: '',
      team: [''],
      publications: [''],
      image: ''
    });
    setEditingResearch(null);
    setIsModalOpen(false);
  };

  const handleEdit = (research: Research) => {
    setEditingResearch(research);
    setFormData({
      title: research.title,
      description: research.description,
      status: research.status,
      startDate: research.startDate,
      endDate: research.endDate || '',
      team: [...research.team, ''],
      publications: [...research.publications, ''],
      image: research.image
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this research?')) {
      setResearches(researches.filter(research => research.id !== id));
    }
  };

  const addTeamMember = () => {
    setFormData({
      ...formData,
      team: [...formData.team, '']
    });
  };

  const removeTeamMember = (index: number) => {
    setFormData({
      ...formData,
      team: formData.team.filter((_, i) => i !== index)
    });
  };

  const updateTeamMember = (index: number, value: string) => {
    const newTeam = [...formData.team];
    newTeam[index] = value;
    setFormData({
      ...formData,
      team: newTeam
    });
  };

  const addPublication = () => {
    setFormData({
      ...formData,
      publications: [...formData.publications, '']
    });
  };

  const removePublication = (index: number) => {
    setFormData({
      ...formData,
      publications: formData.publications.filter((_, i) => i !== index)
    });
  };

  const updatePublication = (index: number, value: string) => {
    const newPublications = [...formData.publications];
    newPublications[index] = value;
    setFormData({
      ...formData,
      publications: newPublications
    });
  };

  const getStatusColor = (status: Research['status']) => {
    switch (status) {
      case 'ongoing': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'planned': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: Research['status']) => {
    switch (status) {
      case 'ongoing': return 'Ongoing';
      case 'completed': return 'Completed';
      case 'planned': return 'Planned';
      default: return status;
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Research Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 whitespace-nowrap cursor-pointer"
        >
          <i className="ri-add-line mr-2"></i>
          Add Research
        </button>
      </div>

      {/* Research List */}
      <div className="space-y-6">
        {researches.map((research) => (
          <div key={research.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src={research.image}
                  alt={research.title}
                  className="w-full h-48 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-xl font-semibold text-gray-900">{research.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${getStatusColor(research.status)}`}>
                      {getStatusLabel(research.status)}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(research)}
                      className="text-blue-600 hover:text-blue-800 cursor-pointer"
                    >
                      <i className="ri-edit-line"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(research.id)}
                      className="text-red-600 hover:text-red-800 cursor-pointer"
                    >
                      <i className="ri-delete-bin-line"></i>
                    </button>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{research.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Timeline:</h4>
                    <p className="text-sm text-gray-600">
                      Start: {new Date(research.startDate).toLocaleDateString()}
                    </p>
                    {research.endDate && (
                      <p className="text-sm text-gray-600">
                        End: {new Date(research.endDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Research Team:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {research.team.map((member, index) => (
                        <li key={index}>{member}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {research.publications.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Publications:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {research.publications.map((publication, index) => (
                        <li key={index} className="flex items-center">
                          <i className="ri-file-text-line mr-2"></i>
                          {publication}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingResearch ? 'Edit Research' : 'Add New Research'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Research Title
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
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as Research['status'] })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8"
                  >
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                    <option value="planned">Planned</option>
                  </select>
                </div>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Research Team
                    </label>
                    <button
                      type="button"
                      onClick={addTeamMember}
                      className="text-blue-600 hover:text-blue-800 text-sm cursor-pointer"
                    >
                      <i className="ri-add-line mr-1"></i>
                      Add Member
                    </button>
                  </div>
                  {formData.team.map((member, index) => (
                    <div key={index} className="flex items-center space-x-2 mb-2">
                      <input
                        type="text"
                        value={member}
                        onChange={(e) => updateTeamMember(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter team member name"
                      />
                      {formData.team.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTeamMember(index)}
                          className="text-red-600 hover:text-red-800 cursor-pointer"
                        >
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Publications
                    </label>
                    <button
                      type="button"
                      onClick={addPublication}
                      className="text-blue-600 hover:text-blue-800 text-sm cursor-pointer"
                    >
                      <i className="ri-add-line mr-1"></i>
                      Add Publication
                    </button>
                  </div>
                  {formData.publications.map((publication, index) => (
                    <div key={index} className="flex items-center space-x-2 mb-2">
                      <input
                        type="text"
                        value={publication}
                        onChange={(e) => updatePublication(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter publication"
                      />
                      {formData.publications.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePublication(index)}
                          className="text-red-600 hover:text-red-800 cursor-pointer"
                        >
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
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
                  {editingResearch ? 'Update' : 'Add'} Research
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}