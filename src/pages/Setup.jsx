import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MosaicBackground from '@/components/iready/MosaicBackground';
import IReadyHeader from '@/components/iready/IReadyHeader';
import SetupPanel from '@/components/iready/SetupPanel';

export default function Setup() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const userName = localStorage.getItem('iready_name') || 'Student';
  const handleStart = ({ grade, totalQuestions, mode }) => {
    const params = new URLSearchParams({
      grade: String(grade),
      questions: String(totalQuestions),
      mode,
    });
    navigate(`/diagnostic/${subject}?${params.toString()}`);
  };

  return (
    <MosaicBackground color={subject === 'math' ? 'blue' : 'green'}>
      <IReadyHeader userName={userName} subject={subject} />
      <SetupPanel
        subject={subject}
        onStart={handleStart}
        onBack={() => navigate('/')}
      />
    </MosaicBackground>
  );
}