import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  return (
    <button 
      onClick={handleBack} 
      className="btn-outline" 
      style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '8px', 
        marginBottom: '20px',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid var(--glass-border)',
        borderRadius: '20px',
        padding: '8px 16px',
        fontSize: '0.9rem',
        color: 'var(--text-muted)'
      }}
    >
      <ArrowLeft size={16} /> Go Back
    </button>
  );
};

export default BackButton;
