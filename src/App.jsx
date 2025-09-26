// src/App.jsx
import React, { useState, useEffect } from 'react';
import { ConfigProvider, theme, Layout, message } from 'antd';
import { CandidateProvider, useCandidate } from './context/CandidateContext';
import Tabs from './components/common/Tabs';
import IntervieweeTab from './components/IntervieweeTab/IntervieweeTab';
import InterviewerTab from './components/InterviewerTab/InterviewerTab';
import WelcomeBackModal from './components/IntervieweeTab/WelcomeBackModal';
import 'antd/dist/reset.css';
import './App.css';

const { Header, Content } = Layout;

const AppContent = () => {
  const { 
    candidates, 
    currentCandidate, 
    interviewInProgress,
    showWelcomeModal,
    setShowWelcomeModal
  } = useCandidate();
  
  const [activeTab, setActiveTab] = useState('interviewee');

  const tabs = [
    {
      key: 'interviewee',
      label: 'Interviewee',
      children: <IntervieweeTab />
    },
    {
      key: 'interviewer',
      label: 'Interviewer',
      children: <InterviewerTab />
    }
  ];

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <h1>AI-Powered Interview Assistant</h1>
        <span>Full Stack React/Node.js Role</span>
      </Header>
      
      <Content className="app-content">
        <Tabs 
          activeKey={activeTab} 
          items={tabs}
          onChange={setActiveTab}
        />
        
        <WelcomeBackModal
          open={showWelcomeModal}
          onContinue={() => setShowWelcomeModal(false)}
          onRestart={() => {
            // Handle restart logic
            setShowWelcomeModal(false);
          }}
        />
      </Content>
    </Layout>
  );
};

const App = () => {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
        },
      }}
    >
      <CandidateProvider>
        <AppContent />
      </CandidateProvider>
    </ConfigProvider>
  );
};

export default App;