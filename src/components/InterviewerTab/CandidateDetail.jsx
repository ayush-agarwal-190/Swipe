// src/components/InterviewerTab/CandidateDetail.jsx
import React from 'react';
import { Modal, Descriptions, List, Tag, Typography } from 'antd';

const { Title, Text } = Typography;

const CandidateDetail = ({ candidate, visible, onClose }) => {
  if (!candidate) return null;

  return (
    <Modal
      title={`Candidate Details: ${candidate.name}`}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <Descriptions bordered column={2}>
        <Descriptions.Item label="Name">{candidate.name}</Descriptions.Item>
        <Descriptions.Item label="Email">{candidate.email}</Descriptions.Item>
        <Descriptions.Item label="Phone">{candidate.phone}</Descriptions.Item>
        <Descriptions.Item label="Final Score">
          <Tag color={candidate.finalScore >= 8 ? 'green' : candidate.finalScore >= 6 ? 'orange' : 'red'}>
            {candidate.finalScore ? `${candidate.finalScore.toFixed(1)}/10` : 'N/A'}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Status" span={2}>
          <Tag color={candidate.completed ? 'blue' : 'yellow'}>
            {candidate.completed ? 'Completed' : 'In Progress'}
          </Tag>
        </Descriptions.Item>
      </Descriptions>

      <Title level={4} style={{ marginTop: 24 }}>Interview Q&A</Title>
      <List
        dataSource={candidate.answers || []}
        renderItem={(item, index) => (
          <List.Item>
            <div style={{ width: '100%' }}>
              <Text strong>Question {index + 1}:</Text>
              <p>{item.question}</p>
              <Text strong>Answer:</Text>
              <p>{item.answer}</p>
              <div>
                <Tag color={item.score >= 8 ? 'green' : item.score >= 6 ? 'orange' : 'red'}>
                  Score: {item.score}/10
                </Tag>
                <Text type="secondary">Feedback: {item.feedback}</Text>
              </div>
            </div>
          </List.Item>
        )}
      />

      {candidate.summary && (
        <>
          <Title level={4}>AI Summary</Title>
          <Text>{candidate.summary}</Text>
        </>
      )}
    </Modal>
  );
};

export default CandidateDetail;