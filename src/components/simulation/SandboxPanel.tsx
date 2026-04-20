import { useState } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';
import { useWorkflow } from '../../context/WorkflowContext';
import { MockAPI } from '../../services/api';

export const SandboxPanel = ({ onClose }: { onClose: () => void }) => {
  const { nodes, edges } = useWorkflow();
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runSimulation = async () => {
    setIsRunning(true);
    setLogs(['Initializing Sandbox Environment...']);
    
    // Call mock API for simulation execution
    const result = await MockAPI.simulateWorkflow({ nodes, edges });
    
    setLogs((prev) => [...prev, ...result.log]);
    setIsRunning(false);
  };

  return (
    <div style={{
      position: 'absolute',
      bottom: '24px',
      right: '24px',
      width: '400px',
      background: 'var(--bg-surface)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      border: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10,
      maxHeight: '60%',
      overflow: 'hidden'
    }}>
      <div className="flex-between" style={{ padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Workflow Simulator</h3>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={onClose}>
          <X size={20} color="var(--text-secondary)" />
        </button>
      </div>
      
      <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
          Simulates an employee record traversing the connected nodes to validate logic flow.
        </p>
        <button className="btn-base btn-primary" style={{ width: '100%' }} onClick={runSimulation} disabled={isRunning}>
          {isRunning ? 'Running Setup...' : 'Run Simulation'}
        </button>
      </div>

      <div style={{ padding: '16px', overflowY: 'auto', flexGrow: 1, background: '#1e293b', color: '#f8fafc', fontFamily: 'monospace', fontSize: '12px', minHeight: '200px' }}>
        {logs.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '40px' }}>Ready.</p>
        ) : (
          logs.map((log, i) => (
            <div key={i} style={{ marginBottom: '8px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
               {log.includes('Error') || log.includes('WARNING') ? <AlertCircle size={14} color="var(--warning)" style={{flexShrink: 0, marginTop: '2px'}}/> : <CheckCircle size={14} color="var(--success)" style={{flexShrink: 0, marginTop: '2px'}}/>}
               <span style={{color: log.includes('Error') ? 'var(--danger)' : 'inherit'}}>{log}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
