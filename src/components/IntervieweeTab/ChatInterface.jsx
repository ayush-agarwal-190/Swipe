// src/components/IntervieweeTab/ChatInterface.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Card, Input, Button, List, Avatar, Typography, Space } from 'antd';
import { UserOutlined, RobotOutlined, SendOutlined } from '@ant-design/icons';
import Timer from './Timer';
import { generateQuestion, evaluateAnswer } from '../../utils/aiService';
import { questions } from '../../data/questions';

const { TextArea } = Input;
const { Text } = Typography;

const ChatInterface = ({ candidate, onAnswerSubmit, onInterviewComplete }) => {
  const [messages, setMessages] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (candidate && !currentQuestion) {
      startInterview();
    }
  }, [candidate]);

  const startInterview = async () => {
    const firstQuestion = await getQuestion(0);
    setCurrentQuestion(firstQuestion);
    setMessages([{
      type: 'ai',
      content: `Hello ${candidate.name}! Let's start the interview.`,
      timestamp: new Date()
    }, {
      type: 'ai',
      content: firstQuestion.text,
      question: firstQuestion,
      timestamp: new Date()
    }]);
  };

  const getQuestion = async (index) => {
    if (index < questions.length) {
      return questions[index];
    }
    // Generate AI question if beyond predefined ones
    const difficulty = index < 2 ? 'easy' : index < 4 ? 'medium' : 'hard';
    return await generateQuestion(difficulty);
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim() || isLoading) return;

    setIsLoading(true);
    
    // Add user message
    const userMessage = {
      type: 'user',
      content: currentAnswer,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setCurrentAnswer('');

    // Evaluate answer
    const evaluation = await evaluateAnswer(currentQuestion.text, currentAnswer);
    
    // Add AI feedback
    const feedbackMessage = {
      type: 'ai',
      content: evaluation.feedback,
      timestamp: new Date(),
      isFeedback: true
    };
    
    setMessages(prev => [...prev, feedbackMessage]);

    // Submit answer
    onAnswerSubmit({
      question: currentQuestion.text,
      answer: currentAnswer,
      score: evaluation.score,
      feedback: evaluation.feedback
    });

    // Move to next question or complete
    const nextIndex = candidate.answers ? candidate.answers.length + 1 : 1;
    
    if (nextIndex < 6) {
      const nextQuestion = await getQuestion(nextIndex);
      setCurrentQuestion(nextQuestion);
      
      setTimeout(() => {
        setMessages(prev => [...prev, {
          type: 'ai',
          content: nextQuestion.text,
          question: nextQuestion,
          timestamp: new Date()
        }]);
        setIsLoading(false);
      }, 1000);
    } else {
      // Interview complete
      const finalScore = calculateFinalScore();
      const summary = await generateSummary();
      onInterviewComplete(finalScore, summary);
      setIsLoading(false);
    }
  };

  const calculateFinalScore = () => {
    const scores = candidate.answers?.map(a => a.score) || [];
    return scores.length > 0 ? scores.reduce((a, b) => a + b) / scores.length : 0;
  };

  const generateSummary = async () => {
    // This would call an AI service to generate summary
    return "Candidate showed strong understanding of core concepts...";
  };

  const handleTimeUp = () => {
    if (currentAnswer.trim()) {
      handleSubmitAnswer();
    } else {
      // Auto-submit empty answer when time's up
      handleSubmitAnswer();
    }
  };

  return (
    <Card 
      className="chat-interface"
      title={
        <Space>
          <span>Interview in Progress</span>
          {currentQuestion && (
            <Timer 
              duration={currentQuestion.duration} 
              onTimeUp={handleTimeUp}
              key={currentQuestion.index}
            />
          )}
        </Space>
      }
    >
      <div className="chat-messages">
        <List
          dataSource={messages}
          renderItem={message => (
            <List.Item className={message.type === 'user' ? 'user-message' : 'ai-message'}>
              <List.Item.Meta
                avatar={
                  <Avatar 
                    icon={message.type === 'user' ? <UserOutlined /> : <RobotOutlined />}
                    style={{ 
                      backgroundColor: message.type === 'user' ? '#1890ff' : '#52c41a' 
                    }}
                  />
                }
                title={
                  <Text strong>
                    {message.type === 'user' ? candidate.name : 'AI Interviewer'}
                  </Text>
                }
                description={
                  <div>
                    <div>{message.content}</div>
                    {message.isFeedback && (
                      <div className="feedback-section">
                        <Text type="secondary">Score: {message.score}/10</Text>
                      </div>
                    )}
                  </div>
                }
              />
            </List.Item>
          )}
        />
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input">
        <TextArea
          rows={3}
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Type your answer here..."
          disabled={isLoading}
          onPressEnter={(e) => {
            if (!e.shiftKey) {
              e.preventDefault();
              handleSubmitAnswer();
            }
          }}
        />
        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSubmitAnswer}
          loading={isLoading}
          disabled={!currentAnswer.trim()}
          className="send-button"
        >
          Send
        </Button>
      </div>
    </Card>
  );
};

export default ChatInterface;