import React, { useState, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MosaicBackground from '@/components/iready/MosaicBackground';
import IReadyHeader from '@/components/iready/IReadyHeader';
import ProgressBar from '@/components/iready/ProgressBar';
import QuestionCard from '@/components/iready/QuestionCard';
import ResultsDisplay from '@/components/iready/ResultsDisplay';
import { createAdaptiveState, selectQuestion, processAnswer, calculateScaleScore } from '@/lib/adaptiveEngine';
import mathQuestions from '@/lib/mathQuestions';
import readingQuestions from '@/lib/readingQuestions';

export default function Diagnostic() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const gradeLevel = parseInt(urlParams.get('grade') || '3');
  const totalQuestions = parseInt(urlParams.get('questions') || '20');
  
  const userName = localStorage.getItem('iready_name') || 'Student';
  const coins = 0;
  
  const isMath = subject === 'math';
  const color = isMath ? 'blue' : 'green';
  const questionBank = isMath ? mathQuestions : readingQuestions;

  const [state, setState] = useState(() => createAdaptiveState(gradeLevel, totalQuestions));
  const [currentQuestion, setCurrentQuestion] = useState(() => {
    const initial = createAdaptiveState(gradeLevel, totalQuestions);
    return selectQuestion(initial, questionBank);
  });
  const [showResults, setShowResults] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [answerHistory, setAnswerHistory] = useState([]);

  const handleAnswer = useCallback((selectedIndex) => {
    const isCorrect = selectedIndex === currentQuestion.question.correct;
    const newState = processAnswer(state, isCorrect, currentQuestion.gradeKey, currentQuestion.question.domain);
    
    const record = {
      question: currentQuestion.question,
      gradeKey: currentQuestion.gradeKey,
      selectedIndex,
      correct: isCorrect,
    };
    const newHistory = [...answerHistory, record];
    setAnswerHistory(newHistory);
    setState(newState);

    if (newState.questionsAnswered >= totalQuestions) {
      const score = calculateScaleScore(newState);
      setFinalScore(score);
      setShowResults(true);
    } else {
      const next = selectQuestion(newState, questionBank);
      setCurrentQuestion(next);
    }
  }, [state, currentQuestion, totalQuestions, questionBank, answerHistory]);

  if (showResults) {
    return (
      <MosaicBackground color={color}>
        <IReadyHeader userName={userName} subject={subject} />
        <ResultsDisplay
          score={finalScore}
          gradeLevel={gradeLevel}
          subject={subject}
          totalCorrect={state.totalCorrect}
          totalQuestions={state.questionsAnswered}
          answerHistory={answerHistory}
          onBackHome={() => navigate('/')}
        />
      </MosaicBackground>
    );
  }

  const q = currentQuestion.question;
  const gradeLabel = currentQuestion.gradeKey === 'K' ? 'K' : currentQuestion.gradeKey;

  return (
    <MosaicBackground color={color}>
      <IReadyHeader userName={userName} subject={subject} />
      
      <div className="px-4 pt-4 pb-2 max-w-4xl mx-auto">
        <ProgressBar
          current={state.questionsAnswered + 1}
          total={totalQuestions}
          color={color}
        />
        <div className="flex justify-end mt-2">
          <span className="text-white/60 text-xs font-semibold">
            {q.domain}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 pb-8 pt-4" style={{ minHeight: 'calc(100vh - 140px)' }}>
        <QuestionCard
          question={q.question}
          passage={q.passage}
          options={q.options}
          onAnswer={handleAnswer}
          color={color}
          questionNumber={state.questionsAnswered}
        />
      </div>
    </MosaicBackground>
  );
}