
import React, { useState, useCallback } from 'react';
import { AppView, Pet, ApplicationData } from './types';
import { PETS } from './constants';
import Home from './views/Home';
import PetDetail from './views/PetDetail';
import ApplicationWizard from './views/ApplicationWizard';
import Profile from './views/Profile';
import Messages from './views/Messages';
import Favorites from './views/Favorites';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    fullName: '',
    phone: '',
    livingSituation: 'Apartment',
    ownership: 'Own',
    hoursAlone: 4,
    hasOtherPets: false,
    hasChildren: false,
    experience: '',
    terms: {
      checkins: false,
      medical: false,
      fees: false
    }
  });

  const navigateTo = useCallback((view: AppView, pet?: Pet) => {
    if (pet) setSelectedPet(pet);
    setCurrentView(view);
    window.scrollTo(0, 0);
  }, []);

  const handleAdoptClick = (pet: Pet) => {
    setSelectedPet(pet);
    navigateTo(AppView.WIZARD);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Home onSelectPet={(pet) => navigateTo(AppView.PET_DETAIL, pet)} />;
      case AppView.PET_DETAIL:
        return selectedPet ? (
          <PetDetail 
            pet={selectedPet} 
            onBack={() => navigateTo(AppView.HOME)} 
            onAdopt={() => handleAdoptClick(selectedPet)} 
          />
        ) : null;
      case AppView.WIZARD:
        return selectedPet ? (
          <ApplicationWizard 
            pet={selectedPet} 
            data={applicationData} 
            setData={setApplicationData} 
            onCancel={() => navigateTo(AppView.PET_DETAIL, selectedPet)}
            onComplete={() => navigateTo(AppView.PROFILE)}
          />
        ) : null;
      case AppView.MESSAGES:
        return <Messages />;
      case AppView.FAVORITES:
        return <Favorites onSelectPet={(pet) => navigateTo(AppView.PET_DETAIL, pet)} />;
      case AppView.PROFILE:
        return <Profile onSelectPet={(pet) => navigateTo(AppView.PET_DETAIL, pet)} />;
      default:
        return <Home onSelectPet={(pet) => navigateTo(AppView.PET_DETAIL, pet)} />;
    }
  };

  // 仅在主导航视图下显示底部导航栏
  const showNavbar = [AppView.HOME, AppView.MESSAGES, AppView.FAVORITES, AppView.PROFILE].includes(currentView);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark max-w-[480px] mx-auto relative shadow-2xl overflow-hidden flex flex-col">
      <main className="flex-1">
        {renderView()}
      </main>

      {/* Persistent Bottom Navbar */}
      {showNavbar && (
        <nav className="fixed bottom-0 w-full max-w-[480px] bg-white/95 dark:bg-[#3a3530]/95 backdrop-blur-xl border-t border-[#f0eeeb] dark:border-gray-700 px-8 pt-4 pb-8 flex justify-between items-center z-50 rounded-t-[32px]">
          <button 
            onClick={() => navigateTo(AppView.HOME)}
            className={`flex flex-col items-center gap-1 transition-colors ${currentView === AppView.HOME ? 'text-primary' : 'text-[#867365] dark:text-gray-400'}`}
          >
            <span className={`material-symbols-outlined text-[28px] ${currentView === AppView.HOME ? 'fill-1' : ''}`}>home</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">HOME</span>
          </button>
          <button 
            onClick={() => navigateTo(AppView.FAVORITES)}
            className={`flex flex-col items-center gap-1 transition-colors ${currentView === AppView.FAVORITES ? 'text-primary' : 'text-[#867365] dark:text-gray-400'}`}
          >
            <span className={`material-symbols-outlined text-[28px] ${currentView === AppView.FAVORITES ? 'fill-1' : ''}`}>favorite</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">LIKE</span>
          </button>
          <button 
            onClick={() => navigateTo(AppView.MESSAGES)}
            className={`flex flex-col items-center gap-1 relative transition-colors ${currentView === AppView.MESSAGES ? 'text-primary' : 'text-[#867365] dark:text-gray-400'}`}
          >
            <span className={`material-symbols-outlined text-[28px] ${currentView === AppView.MESSAGES ? 'fill-1' : ''}`}>chat_bubble</span>
            <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#3a3530]"></div>
            <span className="text-[10px] font-bold uppercase tracking-wider">MESSAGES</span>
          </button>
          <button 
            onClick={() => navigateTo(AppView.PROFILE)}
            className={`flex flex-col items-center gap-1 transition-colors ${currentView === AppView.PROFILE ? 'text-primary' : 'text-[#867365] dark:text-gray-400'}`}
          >
            <span className={`material-symbols-outlined text-[28px] ${currentView === AppView.PROFILE ? 'fill-1' : ''}`}>person</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">PROFILE</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
