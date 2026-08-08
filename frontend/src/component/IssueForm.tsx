// src/components/IssueForm.tsx
import React, { useState } from 'react';

interface IssueFormProps {
  onAddThreat: (threatData: any) => void;
}

const IssueForm: React.FC<IssueFormProps> = ({ onAddThreat }) => {
  const [title, setTitle] = useState('');
  const [severity, setSeverity] = useState('Tiger');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Open');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Parent component ko data bhej rahe hain
    onAddThreat({ title, severity, description, status });
    
    // Form clear kar do
    setTitle('');
    setSeverity('Tiger');
    setDescription('');
    setStatus('Open');
  };

  const inputStyle = { padding: '12px', backgroundColor: '#0f0f13', color: '#fff', border: '1px solid #333', borderRadius: '4px', outline: 'none', width: '100%', boxSizing: 'border-box' as const };

  return (
    <div style={{ backgroundColor: '#16161a', padding: '25px', borderRadius: '8px', border: '1px solid #333', marginBottom: '40px' }}>
      <h2 style={{ marginTop: 0, color: '#4ade80', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
        [+] Register New Threat
      </h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Monster / Threat Name" value={title} onChange={(e) => setTitle(e.target.value)} required style={inputStyle} />
        <input type="text" placeholder="Threat Description & Location" value={description} onChange={(e) => setDescription(e.target.value)} required style={inputStyle} />

        <div style={{ display: 'flex', gap: '15px' }}>
          <select value={severity} onChange={(e) => setSeverity(e.target.value)} style={inputStyle}>
            <option value="Wolf">Class: Wolf</option>
            <option value="Tiger">Class: Tiger</option>
            <option value="Demon">Class: Demon</option>
            <option value="Dragon">Class: Dragon</option>
            <option value="God">Class: God</option>
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={inputStyle}>
            <option value="Open">Status: Open</option>
            <option value="In Progress">Status: Engaging</option>
            <option value="Resolved">Status: Eliminated</option>
          </select>
        </div>

        <button type="submit" style={{ padding: '12px', backgroundColor: '#4ade80', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          INITIALIZE THREAT PROTOCOL
        </button>
      </form>
    </div>
  );
};

export default IssueForm;