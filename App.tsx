
import React from 'react';
import { InvitationCard } from './components/InvitationCard';
import { RSVPFooter } from './components/RSVPFooter';
import { BrandingFooter } from './components/BrandingFooter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center selection:bg-amber-100">
      <main className="w-full max-w-lg bg-white shadow-sm flex-grow pb-32">
        <InvitationCard />
        <BrandingFooter />
      </main>
      
      {/* Sticky RSVP buttons */}
      <RSVPFooter 
        phoneNumber="5561992335526" 
        childName="Theo" 
      />
    </div>
  );
};

export default App;
