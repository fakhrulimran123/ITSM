import React from 'react';
import AssetList from '../components/AssetList';
import Header from '../components/Header';

const AssetsPage: React.FC = () => {
  return (
    <div>
      <Header title="Asset List" />
      <div style={{ padding: '20px' }}>
        <AssetList />
      </div>
    </div>
  );
};

export default AssetsPage;