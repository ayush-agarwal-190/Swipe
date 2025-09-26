// src/components/IntervieweeTab/ResumeUpload.jsx
import React, { useState } from 'react';
import { Upload, Button, Form, Input, Card, message, Steps } from 'antd';
import { UploadOutlined, FileTextOutlined } from '@ant-design/icons';
import { parseResume } from '../../utils/resumeParser';

const { Step } = Steps;
const { TextArea } = Input;

const ResumeUpload = ({ onResumeProcessed }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [resumeData, setResumeData] = useState(null);
  const [missingFields, setMissingFields] = useState([]);
  const [form] = Form.useForm();

  const handleFileUpload = async (file) => {
    try {
      const data = await parseResume(file);
      setResumeData(data);
      
      // Check for missing fields
      const missing = [];
      if (!data.name) missing.push('name');
      if (!data.email) missing.push('email');
      if (!data.phone) missing.push('phone');
      
      setMissingFields(missing);
      
      if (missing.length === 0) {
        onResumeProcessed(data);
      } else {
        setCurrentStep(1);
        form.setFieldsValue(data);
      }
      
      return false; // Prevent default upload
    } catch (error) {
      message.error('Failed to parse resume. Please try another file.');
      return false;
    }
  };

  const handleMissingInfoSubmit = (values) => {
    const completeData = { ...resumeData, ...values };
    onResumeProcessed(completeData);
    setCurrentStep(2);
  };

  const uploadProps = {
    beforeUpload: handleFileUpload,
    accept: '.pdf,.docx',
    showUploadList: false,
  };

  return (
    <Card className="resume-upload-card">
      <Steps current={currentStep} className="resume-steps">
        <Step title="Upload Resume" />
        <Step title="Complete Info" />
        <Step title="Ready" />
      </Steps>

      {currentStep === 0 && (
        <div className="upload-section">
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />} size="large" type="primary">
              Upload Resume (PDF/DOCX)
            </Button>
          </Upload>
          <p className="upload-hint">Supported formats: PDF, DOCX</p>
        </div>
      )}

      {currentStep === 1 && (
        <Form
          form={form}
          layout="vertical"
          onFinish={handleMissingInfoSubmit}
          className="missing-info-form"
        >
          {missingFields.includes('name') && (
            <Form.Item
              label="Full Name"
              name="name"
              rules={[{ required: true, message: 'Please enter your name' }]}
            >
              <Input placeholder="Enter your full name" />
            </Form.Item>
          )}
          
          {missingFields.includes('email') && (
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' }
              ]}
            >
              <Input placeholder="Enter your email address" />
            </Form.Item>
          )}
          
          {missingFields.includes('phone') && (
            <Form.Item
              label="Phone Number"
              name="phone"
              rules={[{ required: true, message: 'Please enter your phone number' }]}
            >
              <Input placeholder="Enter your phone number" />
            </Form.Item>
          )}
          
          <Button type="primary" htmlType="submit">
            Start Interview
          </Button>
        </Form>
      )}

      {currentStep === 2 && (
        <div className="ready-section">
          <FileTextOutlined className="success-icon" />
          <h3>Ready to Start Interview!</h3>
          <p>Your resume has been processed successfully.</p>
        </div>
      )}
    </Card>
  );
};

export default ResumeUpload;