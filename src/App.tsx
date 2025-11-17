import { useState } from 'react';
import { BlastHome } from './components/BlastHome';
import { BlastSearchForm } from './components/BlastSearchForm';
import { BlastSearchStatus } from './components/BlastSearchStatus';
import { BlastResults } from './components/BlastResults';

type ViewState = 'home' | 'form' | 'searching' | 'results';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [searchData, setSearchData] = useState<any>(null);

  const handleSelectProgram = (program: string) => {
    setCurrentView('form');
  };

  const handleStartSearch = (data: any) => {
    setSearchData(data);
    setCurrentView('searching');
    
    // Simulate search completion
    setTimeout(() => {
      setCurrentView('results');
    }, 3000);
  };

  const handleNewSearch = () => {
    setCurrentView('form');
    setSearchData(null);
  };

  const handleCancelSearch = () => {
    setCurrentView('form');
  };

  return (
    <div className="bg-white relative w-full min-h-screen">
      {currentView === 'home' && (
        <BlastHome onSelectProgram={handleSelectProgram} />
      )}
      {currentView === 'form' && (
        <BlastSearchForm onStartSearch={handleStartSearch} />
      )}
      {currentView === 'searching' && (
        <BlastSearchStatus
          searchData={searchData}
          onCancel={handleCancelSearch}
          onNewSearch={handleNewSearch}
        />
      )}
      {currentView === 'results' && (
        <BlastResults
          searchData={searchData}
          onNewSearch={handleNewSearch}
        />
      )}
    </div>
  );
}
