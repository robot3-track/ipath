import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import MosaicBackground from '@/components/iready/MosaicBackground';
import IReadyHeader from '@/components/iready/IReadyHeader';
import SubjectCard from '@/components/iready/SubjectCard';
import NameEntryModal from '@/components/iready/NameEntryModal';
import IPathLogo from '@/components/iready/IReadyLogo';

export default function Home() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState(() => localStorage.getItem('iready_name') || '');
  const [showNameModal, setShowNameModal] = useState(!userName);

  const handleNameSubmit = (name) => {
    localStorage.setItem('iready_name', name);
    setUserName(name);
    setShowNameModal(false);
  };

  const handleSubjectSelect = (subject) => {
    navigate(`/setup/${subject}`);
  };

  return (
    <MosaicBackground color="green">
      <IReadyHeader userName={userName} />
      
      {showNameModal && <NameEntryModal onSubmit={handleNameSubmit} />}
      
      <div className="flex items-center justify-center min-h-[calc(100vh-48px)] px-4 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center max-w-md w-full flex flex-col items-center justify-between"
        >
          <div>
            <div className="flex justify-center mb-6">
              <IPathLogo size="lg" />
            </div>
            
            <h2 className="text-xl font-bold text-gray-800 mb-2">Choose a subject</h2>
            <p className="text-gray-500 text-sm mb-8">Select a diagnostic to begin</p>
            
            <div className="flex justify-center gap-6">
              <SubjectCard
                subject="reading"
                icon="📖"
                label="Reading"
                color="green"
                onClick={() => handleSubjectSelect('reading')}
              />
              <SubjectCard
                subject="math"
                icon={
                  <span className="inline-flex items-center justify-center w-10 h-6 bg-pink-500 rounded-full text-white text-sm font-bold">
                    +−
                  </span>
                }
                label="Math"
                color="blue"
                onClick={() => handleSubjectSelect('math')}
              />
            </div>

            {userName && (
              <button
                onClick={() => setShowNameModal(true)}
                className="mt-6 text-xs text-gray-400 hover:text-gray-600 underline block mx-auto"
              >
                Change name ({userName})
              </button>
            )}
          </div>

          {/* Powered by Cognita Study Footer */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-400 font-medium">
            <span>Powered by Cognita Study</span>
            <img 
              src="https://media.base44.com/images/public/69b097f35579053a78af47a3/43f8b728d_9e9c4097b_logo1.png" 
              alt="Cognita Study Logo" 
              className="h-4 w-auto object-contain"
            />
          </div>
        </motion.div>
      </div>
    </MosaicBackground>
  );
}