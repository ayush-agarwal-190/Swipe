// src/components/common/Tabs.jsx
import React from 'react';
import { Tabs as AntTabs } from 'antd';

const Tabs = ({ activeKey, items, onChange }) => {
  return (
    <AntTabs
      activeKey={activeKey}
      items={items}
      onChange={onChange}
      className="main-tabs"
    />
  );
};

export default Tabs;