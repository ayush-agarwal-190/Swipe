// src/components/IntervieweeTab/WelcomeBackModal.jsx
import React from 'react';
import { Modal, Button, Space, Typography } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

const { Text } = Typography;

const WelcomeBackModal = ({ open, onContinue, onRestart }) => {
  return (
    <Modal
      title={
        <Space>
          <ClockCircleOutlined />
          Welcome Back!
        </Space>
      }
      open={open}
      onCancel={onContinue}
      footer={[
        <Button key="restart" onClick={onRestart}>
          Start New Interview
        </Button>,
        <Button key="continue" type="primary" onClick={onContinue}>
          Continue Previous Interview
        </Button>,
      ]}
    >
      <Text>
        We found an interview in progress. Would you like to continue where you left off 
        or start a new interview?
      </Text>
    </Modal>
  );
};

export default WelcomeBackModal;