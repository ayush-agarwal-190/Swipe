// src/components/IntervieweeTab/Timer.jsx
import React, { useState, useEffect } from 'react';
import { Progress, Typography } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

const { Text } = Typography;

const Timer = ({ duration, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [duration, onTimeUp]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = (timeLeft / duration) * 100;

  return (
    <div className="timer">
      <ClockCircleOutlined />
      <Text strong className="time-text">{formatTime(timeLeft)}</Text>
      <Progress 
        percent={progressPercent} 
        showInfo={false}
        size="small"
        strokeColor={
          progressPercent > 50 ? '#52c41a' : 
          progressPercent > 25 ? '#faad14' : '#ff4d4f'
        }
      />
    </div>
  );
};

export default Timer;