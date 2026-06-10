
import { useState } from 'react';

interface Video {
  id: string;
  title: string;
  category: 'company' | 'media' | 'product';
  youtubeUrl: string;
  description: string;
  thumbnail: string;
}

export default function VideoManagement() {
  const [videos, setVideos] = useState<Video[]>([
    {
      id: '1',
      title: 'Company Overview 2024',
      category: 'company',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'MarinebioGroup company introduction video',
      thumbnail: 'https://readdy.ai/api/search-image?query=modern%20biotechnology%20company%20office%20building%20with%20marine%20blue%20corporate%20colors%20and%20professional%20atmosphere&width=320&height=180&seq=1&orientation=landscape'
    },
    {
      id: '2',
      title: 'KBS News Coverage',
      category: 'media',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'KBS news report on our breakthrough technology',
      thumbnail: 'https://readdy.ai/api/search-image?query=KBS%20news%20studio%20with%20reporter%20discussing%20biotechnology%20innovation%20and%20marine%20research%20breakthrough&width=320&height=180&seq=2&orientation=landscape'
    },
    {
      id: '3',
      title: 'Nanofiber Technology Demo',
      category: 'product',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'Demonstration of our advanced nanofiber technology',
      thumbnail: 'https://readdy.ai/api/search-image?query=advanced%20nanofiber%20technology%20laboratory%20demonstration%20with%20microscopic%20fibers%20and%20scientific%20equipment&width=320&height=180&seq=3&orientation=landscape'
    },
    {
      id: '4',
      title: 'Cosmetics Product Line',
      category: 'product',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'Introduction to our natural cosmetics product line',
      thumbnail: 'https://readdy.ai/api/search-image?query=natural%20cosmetics%20products%20display%20with%20elegant%20packaging%20and%20marine-inspired%20ingredients&width=320&height=180&seq=4&orientation=landscape'
    },
    {
      id: '5',
      title: 'SBS Technology Report',
      category: 'media',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'SBS special report on marine biotechnology innovation',
      thumbnail: 'https://readdy.ai/api/search-image?query=SBS%20news%20broadcast%20studio%20with%20technology%20reporter%20discussing%20marine%20biotechnology%20breakthrough&width=320&height=180&seq=5&orientation=landscape'
    },
    {
      id: '6',
      title: 'CEO Interview 2024',
      category: 'company',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'CEO discussing company vision and future plans',
      thumbnail: 'https://readdy.ai/api/search-image?query=professional%20CEO%20interview%20setting%20with%20modern%20office%20background%20and%20corporate%20atmosphere&width=320&height=180&seq=6&orientation=landscape'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'company' as Video['category'],
    youtubeUrl: '',
    description: '',
    thumbnail: ''
  });
  const [thumbnailMethod, setThumbnailMethod] = useState<'upload' | 'url'>('url');
  const [uploadedImage, setUploadedImage] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const thumbnailUrl = thumbnailMethod === 'upload' ? uploadedImage : formData.thumbnail;
    
    if (editingVideo) {
      setVideos(videos.map(video => 
        video.id === editingVideo.id 
          ? { ...formData, id: editingVideo.id, thumbnail: thumbnailUrl }
          : video
      ));
    } else {
      const newVideo: Video = {
        ...formData,
        id: Date.now().toString(),
        thumbnail: thumbnailUrl
      };
      setVideos([...videos, newVideo]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'company',
      youtubeUrl: '',
      description: '',
      thumbnail: ''
    });
    setEditingVideo(null);
    setIsModalOpen(false);
    setThumbnailMethod('url');
    setUploadedImage('');
  };

  const handleEdit = (video: Video) => {
    setEditingVideo(video);
    setFormData({
      title: video.title,
      category: video.category,
      youtubeUrl: video.youtubeUrl,
      description: video.description,
      thumbnail: video.thumbnail
    });
    setThumbnailMethod('url');
    setUploadedImage('');
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this video?')) {
      setVideos(videos.filter(video => video.id !== id));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getCategoryLabel = (category: Video['category']) => {
    switch (category) {
      case 'company': return 'Company Introduction';
      case 'media': return 'Media Coverage';
      case 'product': return 'Product Showcase';
      default: return category;
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Video Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 whitespace-nowrap cursor-pointer"
        >
          <i className="ri-add-line mr-2"></i>
          Add Video
        </button>
      </div>

      {/* Video List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {getCategoryLabel(video.category)}
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(video)}
                    className="text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    <i className="ri-edit-line"></i>
                  </button>
                  <button
                    onClick={() => handleDelete(video.id)}
                    className="text-red-600 hover:text-red-800 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{video.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{video.description}</p>
              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 text-sm cursor-pointer"
              >
                <i className="ri-external-link-line mr-1"></i>
                View on YouTube
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingVideo ? 'Edit Video' : 'Add New Video'}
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
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as Video['category'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8"
                >
                  <option value="company">Company Introduction</option>
                  <option value="media">Media Coverage</option>
                  <option value="product">Product Showcase</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  YouTube URL
                </label>
                <input
                  type="url"
                  required
                  value={formData.youtubeUrl}
                  onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Thumbnail Method
                </label>
                <div className="flex space-x-4 mb-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="url"
                      checked={thumbnailMethod === 'url'}
                      onChange={(e) => setThumbnailMethod(e.target.value as 'upload' | 'url')}
                      className="mr-2"
                    />
                    URL Link
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="upload"
                      checked={thumbnailMethod === 'upload'}
                      onChange={(e) => setThumbnailMethod(e.target.value as 'upload' | 'url')}
                      className="mr-2"
                    />
                    Upload Image
                  </label>
                </div>

                {thumbnailMethod === 'url' ? (
                  <input
                    type="url"
                    required
                    value={formData.thumbnail}
                    onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://..."
                  />
                ) : (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required={!uploadedImage}
                    />
                    {uploadedImage && (
                      <div className="mt-2">
                        <img
                          src={uploadedImage}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-md border"
                        />
                      </div>
                    )}
                  </div>
                )}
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
                  {editingVideo ? 'Update' : 'Add'} Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
