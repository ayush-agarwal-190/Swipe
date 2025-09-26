// src/components/IntervieweeTab/IntervieweeTab.jsx
import React, { useState, useEffect } from 'react';
import { Card, Button, Space } from 'antd';
import { PauseCircleOutlined, PlayCircleOutlined } from '@ant-design/icons';
import ResumeUpload from './ResumeUpload';
import ChatInterface from './ChatInterface';
import { useCandidate } from '../../context/CandidateContext';

const IntervieweeTab = () => {
  const { 
    currentCandidate, 
    interviewInProgress, 
    dispatch 
  } = useCandidate();
  const [resumeProcessed, setResumeProcessed] = useState(false);

  const handleResumeProcessed = (data) => {
    const candidate = {
      id: Date.now().toString(),
      ...data,
      startedAt: new Date().toISOString(),
      answers: []
    };
    
    dispatch({ type: 'SET_CURRENT_CANDIDATE', payload: candidate });
    setResumeProcessed(true);
    
    // Start interview after a brief delay
    setTimeout(() => {
      dispatch({ type: 'START_INTERVIEW' });
    }, 1000);
  };

  const handleAnswerSubmit = (answerData) => {
    dispatch({ type: 'SAVE_ANSWER', payload: answerData });
  };

  const handleInterviewComplete = (finalScore, summary) => {
    dispatch({ 
      type: 'COMPLETE_INTERVIEW', 
      payload: { finalScore, summary } 
    });
    setResumeProcessed(false);
  };

  const handlePauseResume = () => {
    if (interviewInProgress) {
      dispatch({ type: 'PAUSE_INTERVIEW' });
    } else {
      dispatch({ type: 'RESUME_INTERVIEW' });
    }
  };

  if (!resumeProcessed && !currentCandidate) {
    return <ResumeUpload onResumeProcessed={handleResumeProcessed} />;
  }

  return (
    <div className="interviewee-tab">
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        {interviewInProgress && (
          <Card size="small">
            <Space>
              <Button 
                icon={interviewInProgress ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                onClick={handlePauseResume}
              >
                {interviewInProgress ? 'Pause' : 'Resume'} Interview
              </Button>
              <span>Candidate: {currentCandidate?.name}</span>
              <span>Email: {currentCandidate?.email}</span>
            </Space>
          </Card>
        )}
        
        {currentCandidate && (
          <ChatInterface
            candidate={currentCandidate}
            onAnswerSubmit={handleAnswerSubmit}
            onInterviewComplete={handleInterviewComplete}
          />
        )}
      </Space>
    </div>
  );
};

export default IntervieweeTab;