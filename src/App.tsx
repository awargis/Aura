import React, { useState } from 'react';
import { NavigationTab } from './types';
import { 
  initialPassport, 
  initialOpportunities, 
  initialMentors, 
  initialProjects, 
  careerRolesList 
} from './data/mockData';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeTab } from './components/HomeTab';
import { PassportTab } from './components/PassportTab';
import { OpportunitiesTab } from './components/OpportunitiesTab';
import { CareerExplorerTab } from './components/CareerExplorerTab';
import { HumanLibraryTab } from './components/HumanLibraryTab';
import { CoLabTab } from './components/CoLabTab';
import { NextStepTab } from './components/NextStepTab';
import { JourneyTab } from './components/JourneyTab';
import { RealJourneysTab } from './components/RealJourneysTab';
import { AskAuraTab } from './components/AskAuraTab';
import { CommunityTab } from './components/CommunityTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [passport, setPassport] = useState(initialPassport);
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [mentors, setMentors] = useState(initialMentors);
  const [projects, setProjects] = useState(initialProjects);

  // Scroll to top when changing tabs
  const handleTabChange = (tab: NavigationTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-aura-dark text-gray-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Top Persistent Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        passport={passport} 
      />

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <HomeTab 
            setActiveTab={handleTabChange} 
            passport={passport} 
            opportunities={opportunities} 
            mentors={mentors} 
          />
        )}

        {activeTab === 'community' && (
          <CommunityTab passport={passport} setActiveTab={handleTabChange} />
        )}

        {activeTab === 'ask_aura' && (
          <AskAuraTab setActiveTab={handleTabChange} userProfile={passport} />
        )}

        {activeTab === 'passport' && (
          <PassportTab passport={passport} />
        )}

        {activeTab === 'opportunities' && (
          <OpportunitiesTab opportunities={opportunities} passport={passport} setActiveTab={handleTabChange} />
        )}

        {activeTab === 'career' && (
          <CareerExplorerTab careerRoles={careerRolesList} />
        )}

        {activeTab === 'human_library' && (
          <HumanLibraryTab mentors={mentors} passport={passport} />
        )}

        {activeTab === 'colab' && (
          <CoLabTab projects={projects} passport={passport} />
        )}

        {activeTab === 'next_step' && (
          <NextStepTab passport={passport} />
        )}

        {activeTab === 'real_journeys' && (
          <RealJourneysTab setActiveTab={handleTabChange} />
        )}

        {activeTab === 'journey' && (
          <JourneyTab 
            passport={passport} 
            setActiveTab={handleTabChange}
            opportunities={opportunities}
            mentors={mentors}
          />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={handleTabChange} />

    </div>
  );
}
