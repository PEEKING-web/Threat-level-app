
import IssueDashboard from './component/IssueDashboard';

function App() {
  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', margin: 0, padding: '20px' }}>
      <h1 style={{ fontFamily: 'monospace', textAlign: 'center', color: '#4ade80', borderBottom: '2px solid #4ade80', paddingBottom: '10px' }}>
        🚨 Hero Association: Threat Level Tracker
      </h1>
      
      <IssueDashboard />
      
    </div>
  );
}

export default App;