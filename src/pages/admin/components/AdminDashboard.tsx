import { useState } from 'react';
import VideoManagement from './VideoManagement';
import TechnologyManagement from './TechnologyManagement';
import ProductsManagement from './ProductsManagement';
import ResearchManagement from './ResearchManagement';
import AboutManagement from './AboutManagement';

type TabType = 'videos' | 'technology' | 'products' | 'research' | 'about';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('videos');

  const tabs = [
    { id: 'videos', label: 'Videos', icon: 'ri-video-line' },
    { id: 'technology', label: 'Technology', icon: 'ri-cpu-line' },
    { id: 'products', label: 'Products', icon: 'ri-product-hunt-line' },
    { id: 'research', label: 'Research', icon: 'ri-microscope-line' },
    { id: 'about', label: 'About', icon: 'ri-information-line' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'videos':
        return <VideoManagement />;
      case 'technology':
        return <TechnologyManagement />;
      case 'products':
        return <ProductsManagement />;
      case 'research':
        return <ResearchManagement />;
      case 'about':
        return <AboutManagement />;
      default:
        return <VideoManagement />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your website content</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <i className={`${tab.icon} mr-2`}></i>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow">
        {renderContent()}
      </div>
    </div>
  );
}