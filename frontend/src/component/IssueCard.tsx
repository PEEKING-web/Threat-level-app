// src/components/IssueCard.tsx
import React from 'react';

// Props bata rahe hain ki isko ek issue object aur ek delete function chahiye
interface IssueCardProps {
  issue: any;
  onDelete: (id: string) => void;
}

const IssueCard: React.FC<IssueCardProps> = ({ issue, onDelete }) => {
  // Severity ke hisaab se color
  const getSeverityColor = (level: string) => {
    switch (level) {
      case 'God': return '#ff0000';
      case 'Dragon': return '#ff8c00';
      case 'Demon': return '#ffcc00';
      case 'Tiger': return '#00ccff';
      default: return '#aaaaaa';
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#16161a', 
      borderLeft: `4px solid ${getSeverityColor(issue?.severity)}`, 
      padding: '15px 20px', 
      borderRadius: '4px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '15px'
    }}>
      <div>
        <h3 style={{ margin: '0 0 5px 0', color: '#fff' }}>{issue?.title}</h3>
        <p style={{ margin: '0', color: '#888', fontSize: '14px' }}>{issue?.description}</p>
      </div>
      
      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
        <div style={{ color: getSeverityColor(issue?.severity), fontWeight: 'bold', fontSize: '14px' }}>
          [{issue?.severity}]
        </div>
        
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ 
            color: issue?.status === 'Resolved' ? '#888' : '#fff',
            backgroundColor: issue?.status === 'Resolved' ? '#222' : '#333',
            padding: '3px 8px', borderRadius: '4px', fontSize: '12px'
          }}>
            {issue?.status}
          </span>

          {/* Delete Button */}
          <button 
            onClick={() => onDelete(issue?._id)}
            style={{
              backgroundColor: 'transparent', color: '#ff4444', border: '1px solid #ff4444',
              padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold'
            }}
          >
            ELIMINATE
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueCard;