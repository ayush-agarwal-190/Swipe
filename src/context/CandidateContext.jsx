// src/context/CandidateContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { message } from 'antd';

const CandidateContext = createContext();

const initialState = {
  candidates: [],
  currentCandidate: null,
  interviewInProgress: false,
  currentQuestionIndex: 0,
  interviewStartTime: null,
  showWelcomeModal: false,
  pausedTime: null
};

const candidateReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_CANDIDATES':
      return { ...state, candidates: action.payload };
    
    case 'SET_CURRENT_CANDIDATE':
      return { ...state, currentCandidate: action.payload };
    
    case 'START_INTERVIEW':
      return {
        ...state,
        interviewInProgress: true,
        currentQuestionIndex: 0,
        interviewStartTime: Date.now(),
        showWelcomeModal: false
      };
    
    case 'NEXT_QUESTION':
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex + 1
      };
    
    case 'SAVE_ANSWER':
      const updatedCandidate = {
        ...state.currentCandidate,
        answers: [
          ...(state.currentCandidate.answers || []),
          {
            questionIndex: state.currentQuestionIndex,
            answer: action.payload.answer,
            score: action.payload.score,
            feedback: action.payload.feedback
          }
        ]
      };
      
      const updatedCandidates = state.candidates.map(candidate =>
        candidate.id === updatedCandidate.id ? updatedCandidate : candidate
      );
      
      return {
        ...state,
        currentCandidate: updatedCandidate,
        candidates: updatedCandidates
      };
    
    case 'COMPLETE_INTERVIEW':
      const completedCandidate = {
        ...state.currentCandidate,
        completed: true,
        finalScore: action.payload.finalScore,
        summary: action.payload.summary,
        completedAt: Date.now()
      };
      
      const finalCandidates = state.candidates.map(candidate =>
        candidate.id === completedCandidate.id ? completedCandidate : candidate
      ).sort((a, b) => (b.finalScore || 0) - (a.finalScore || 0));
      
      return {
        ...initialState,
        candidates: finalCandidates,
        showWelcomeModal: false
      };
    
    case 'PAUSE_INTERVIEW':
      return {
        ...state,
        interviewInProgress: false,
        pausedTime: Date.now(),
        showWelcomeModal: true
      };
    
    case 'RESUME_INTERVIEW':
      return {
        ...state,
        interviewInProgress: true,
        showWelcomeModal: false,
        pausedTime: null
      };
    
    default:
      return state;
  }
};

export const CandidateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(candidateReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('interviewData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      dispatch({ type: 'LOAD_CANDIDATES', payload: parsedData.candidates || [] });
      
      // Check if there's an interview in progress
      if (parsedData.interviewInProgress && parsedData.currentCandidate) {
        dispatch({ type: 'SET_CURRENT_CANDIDATE', payload: parsedData.currentCandidate });
        dispatch({ type: 'PAUSE_INTERVIEW' });
      }
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    const dataToSave = {
      candidates: state.candidates,
      currentCandidate: state.currentCandidate,
      interviewInProgress: state.interviewInProgress,
      currentQuestionIndex: state.currentQuestionIndex
    };
    
    localStorage.setItem('interviewData', JSON.stringify(dataToSave));
  }, [state]);

  return (
    <CandidateContext.Provider value={{ ...state, dispatch }}>
      {children}
    </CandidateContext.Provider>
  );
};

export const useCandidate = () => {
  const context = useContext(CandidateContext);
  if (!context) {
    throw new Error('useCandidate must be used within a CandidateProvider');
  }
  return context;
};