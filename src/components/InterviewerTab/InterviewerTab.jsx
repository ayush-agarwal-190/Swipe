// src/components/InterviewerTab/InterviewerTab.jsx
import React, { useState } from 'react';
import { Card, Table, Tag, Space, Button, Input, Select } from 'antd';
import { SearchOutlined, EyeOutlined } from '@ant-design/icons';
import CandidateDetail from './CandidateDetail';
import { useCandidate } from '../../context/CandidateContext';

const { Search } = Input;
const { Option } = Select;

const InterviewerTab = () => {
  const { candidates } = useCandidate();
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('score');

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Score',
      dataIndex: 'finalScore',
      key: 'score',
      sorter: (a, b) => (a.finalScore || 0) - (b.finalScore || 0),
      render: (score) => (
        <Tag color={score >= 8 ? 'green' : score >= 6 ? 'orange' : 'red'}>
          {score ? `${score.toFixed(1)}/10` : 'N/A'}
        </Tag>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'completed',
      key: 'status',
      render: (completed) => (
        <Tag color={completed ? 'blue' : 'yellow'}>
          {completed ? 'Completed' : 'In Progress'}
        </Tag>
      ),
    },
    {
      title: 'Completed At',
      dataIndex: 'completedAt',
      key: 'completedAt',
      render: (time) => time ? new Date(time).toLocaleString() : 'N/A',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button 
            icon={<EyeOutlined />} 
            onClick={() => setSelectedCandidate(record)}
          >
            View Details
          </Button>
        </Space>
      ),
    },
  ];

  const filteredCandidates = candidates.filter(candidate =>
    candidate.name.toLowerCase().includes(searchText.toLowerCase()) ||
    candidate.email.toLowerCase().includes(searchText.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'score') {
      return (b.finalScore || 0) - (a.finalScore || 0);
    } else if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  return (
    <div className="interviewer-tab">
      <Card>
        <div className="dashboard-controls">
          <Search
            placeholder="Search candidates..."
            allowClear
            style={{ width: 300 }}
            onSearch={setSearchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          
          <Select 
            value={sortBy} 
            onChange={setSortBy}
            style={{ width: 200 }}
          >
            <Option value="score">Sort by Score</Option>
            <Option value="name">Sort by Name</Option>
            <Option value="date">Sort by Date</Option>
          </Select>
        </div>

        <Table 
          columns={columns}
          dataSource={filteredCandidates}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <CandidateDetail
        candidate={selectedCandidate}
        visible={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
};

export default InterviewerTab;