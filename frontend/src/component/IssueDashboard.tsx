// src/components/IssueDashboard.tsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import IssueForm from './IssueForm'; 
import IssueCard from './IssueCard'; 

const IssueDashboard = () => {
  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. DATA LAANA (GET)
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/issues');
        setIssues(response.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchIssues();
  }, []);

  // 2. NAYA DATA DAALNA (POST) - Ye function IssueForm ko denge
  const handleAddThreat = async (newThreatData: any) => {
    try {
      const response = await axios.post('http://localhost:5000/api/issues', newThreatData);
      const newIssue = response.data.data || response.data;
      if (newIssue && newIssue._id) {
        setIssues([...issues, newIssue]); 
      }
    } catch (error) {
      console.error("Error adding threat:", error);
    }
  };

  // 3. DATA DELETE KARNA (DELETE) - Ye function IssueCard ko denge
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to eliminate this threat?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/issues/${id}`);
      setIssues(issues.filter((issue) => issue._id !== id));
    } catch (error) {
      console.error("Error eliminating threat:", error);
    }
  };

  if (loading) return <h2 style={{ color: '#4ade80', textAlign: 'center' }}>Loading Terminal...</h2>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: '"Fira Code", monospace' }}>
      
      {/* FORM COMPONENT BULAYA AUR USKO ADD WALA FUNCTION DE DIYA */}
      <IssueForm onAddThreat={handleAddThreat} />

      {/* LIST DIKHANE KA LOGIC */}
      <h3 style={{ color: '#888', textTransform: 'uppercase' }}>Active Database Logs</h3>
      
      {issues.length === 0 ? (
        <p style={{ color: '#4ade80', textAlign: 'center' }}>No active threats detected.</p>
      ) : (
        issues.map((issue) => (
          // CARD COMPONENT BULAYA AUR USKO EK ISSUE AUR DELETE WALA FUNCTION DE DIYA
          <IssueCard key={issue?._id} issue={issue} onDelete={handleDelete} />
        ))
      )}
    </div>
  );
};

export default IssueDashboard;